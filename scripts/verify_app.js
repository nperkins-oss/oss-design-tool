#!/usr/bin/env node
/**
 * scripts/verify_app.js
 * Zero-dependency Pre-Deploy & Engineering Regression Suite for OSS Design Tool.
 * Runs locally (`npm run verify`) and in GitHub Actions CI before deploying to Azure Static Web Apps.
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');

const ROOT = path.resolve(__dirname, '..');
const readUtf8 = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const existsRel = (rel) => fs.existsSync(path.join(ROOT, rel));

console.log('==================================================================');
console.log('OSS Design Tool — Pre-Deploy Integrity & Engineering Audit Suite');
console.log('==================================================================');

// ---------------------------------------------------------------------------
// 1. Version Synchronization & Cache-Busting Audit
// ---------------------------------------------------------------------------
const verJson = JSON.parse(readUtf8('VERSION.json'));
const expectedVersion = verJson.version;
assert(expectedVersion, 'VERSION.json must define "version"');

if (existsRel('package.json')) {
  const pkgJson = JSON.parse(readUtf8('package.json'));
  assert.strictEqual(
    pkgJson.version,
    expectedVersion,
    `package.json version (${pkgJson.version}) !== VERSION.json (${expectedVersion}). Run: python scripts/bump_version.py --set ${expectedVersion}`
  );
}

const appJsSrc = readUtf8('js/core/app.js');
const appVerMatch = appJsSrc.match(/const APP_VERSION\s*=\s*"([^"]+)";/);
assert(appVerMatch && appVerMatch[1] === expectedVersion, `js/core/app.js APP_VERSION (${appVerMatch?.[1]}) !== VERSION.json (${expectedVersion})`);

const indexHtml = readUtf8('index.html');
const badgeRe = new RegExp(`id="appVersionBadge"[^>]*>v${expectedVersion.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}</(?:span|button)>`);
assert(badgeRe.test(indexHtml), `index.html #appVersionBadge does not match v${expectedVersion}`);

// Verify CHANGELOG.md documents the active VERSION.json version without placeholder TODOs
assert(existsRel('CHANGELOG.md'), 'CHANGELOG.md must exist at repository root');
const changelogMd = readUtf8('CHANGELOG.md').replace(/\r\n/g, '\n');
const escapedExpectedVer = expectedVersion.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const clHeaderMatch = changelogMd.match(new RegExp(`^## \\[${escapedExpectedVer}\\]\\s+-\\s+\\d{4}-\\d{2}-\\d{2}\\s*$`, 'm'));
assert(
  clHeaderMatch,
  `CHANGELOG.md is missing a dated release header "## [${expectedVersion}] - YYYY-MM-DD". Update CHANGELOG.md before deploying.`
);
const clBodyStart = clHeaderMatch.index + clHeaderMatch[0].length;
const clRest = changelogMd.slice(clBodyStart);
const nextHeaderIdx = clRest.search(/^## \[/m);
const clSectionBody = nextHeaderIdx >= 0 ? clRest.slice(0, nextHeaderIdx) : clRest;
assert(
  /^-\s+\S+/m.test(clSectionBody) && !clSectionBody.includes('_TODO: Document release notes'),
  `CHANGELOG.md section for [${expectedVersion}] contains an unedited TODO placeholder or has no bullet items.`
);

// Extract all local CSS and JS asset references from index.html
const localAssetRegex = /(?:src|href)="((?:js|data|assets\/css|assets\/vendor)\/[^"?]+\.(?:js|css))(?:\?v=([^"]*))?"/g;
const localScripts = [];
const localVendorScripts = [];
const localCssFiles = [];
const staleVersionTags = [];
let assetMatch;
while ((assetMatch = localAssetRegex.exec(indexHtml)) !== null) {
  const relPath = assetMatch[1];
  const tagVer = assetMatch[2];
  assert(existsRel(relPath), `index.html references missing local file: ${relPath}`);
  if (tagVer !== expectedVersion) {
    staleVersionTags.push(`${relPath}?v=${tagVer || 'MISSING'}`);
  }
  if (relPath.startsWith('assets/vendor/')) {
    localVendorScripts.push(relPath);
  } else if (relPath.endsWith('.js')) {
    localScripts.push(relPath);
  } else if (relPath.endsWith('.css')) {
    localCssFiles.push(relPath);
  }
}
assert(existsRel('assets/vendor/pdf.worker.min.js'), 'Missing self-hosted assets/vendor/pdf.worker.min.js');
assert(!/https?:\/\/(?:unpkg\.com|cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net)/i.test(indexHtml), 'External JS CDN found in index.html; all JS libraries must be self-hosted.');
assert.strictEqual(
  staleVersionTags.length,
  0,
  `Stale or missing ?v=${expectedVersion} cache-bust params in index.html:\n  ` + staleVersionTags.join('\n  ')
);
console.log(`✓ [1/5] Version Sync Verified: v${expectedVersion} across VERSION.json, package.json, app.js & ${localScripts.length + localVendorScripts.length + localCssFiles.length} HTML asset tags (0 external JS CDNs).`);

// ---------------------------------------------------------------------------
// 2. HTML Structure, Modals & 5-Step Project Wizard Audit
// ---------------------------------------------------------------------------
for (let s = 1; s <= 5; s++) {
  assert(indexHtml.includes(`id="wizStepPill-${s}"`), `index.html missing #wizStepPill-${s}`);
  assert(indexHtml.includes(`id="wizStepContent-${s}"`), `index.html missing #wizStepContent-${s}`);
}
for (const modalId of ['bomModal', 'bomItemAccessoriesModal', 'bomReplaceItemModal', 'changelogModal', 'returningUserModal', 'newProjectModal', 'projectDefaultConfirmModal']) {
  assert(indexHtml.includes(`id="${modalId}"`), `index.html missing required modal #${modalId}`);
}
const modalSlice = indexHtml.slice(indexHtml.indexOf('id="newProjectModal"'), indexHtml.indexOf('id="projectDefaultConfirmModal"'));
assert(!modalSlice.includes('peer-checked:bg-indigo-600') && !modalSlice.includes('peer-checked:bg-amber-600'), 'Uncompiled peer-checked:bg-* utility found in #newProjectModal');
console.log('✓ [2/5] HTML Structure Verified: 5-Step Project Wizard & BOM Configurator / Swap modals present.');

// ---------------------------------------------------------------------------
// 3. JavaScript Syntax & Cross-Module Symbol Integrity Check
// ---------------------------------------------------------------------------
for (const relScript of localScripts) {
  const code = readUtf8(relScript);
  new vm.Script(code, { filename: relScript });
}
const { runCrossModuleAudit } = require('./code_index');
const moduleAudit = runCrossModuleAudit();
assert.strictEqual(
  moduleAudit.duplicateFns.length,
  0,
  `Duplicate top-level functions across browser scripts:\n  ` +
    moduleAudit.duplicateFns.map(d => `${d.name}: ${d.first} vs ${d.second}`).join('\n  ')
);
assert.strictEqual(
  moduleAudit.missingHandlers.length,
  0,
  `Unresolved HTML inline event handlers in index.html:\n  ` +
    moduleAudit.missingHandlers.map(m => `L${m.line}: ${m.identifier} in "${m.handler}"`).join('\n  ')
);
assert.strictEqual(
  moduleAudit.nativeDialogViolations.length,
  0,
  `Native browser prompt/alert/confirm calls found (use OSSDialog instead):\n  ` +
    moduleAudit.nativeDialogViolations.map(v => `${v.file}#L${v.line}: ${v.call}() -> ${v.snippet}`).join('\n  ')
);
console.log(`✓ [3/5] JS Syntax & Cross-Module Integrity Verified: ${localScripts.length} scripts, ${moduleAudit.uniqueTopLevelFunctions} unique top-level functions (0 collisions, 0 native dialogs, 100% HTML handlers resolved).`);

// ---------------------------------------------------------------------------
// 4. Headless VM Boot, CatalogRegistry & Asset File Existence Audit
// ---------------------------------------------------------------------------
const elementsById = new Map();
function makeEl(id, tag = 'div') {
  const el = {
    id,
    tagName: tag.toUpperCase(),
    innerHTML: '',
    innerText: '',
    textContent: '',
    value: '',
    checked: false,
    style: {},
    dataset: {},
    className: '',
    classList: {
      _set: new Set(['hidden']),
      add(...cls) { cls.forEach(c => this._set.add(c)); },
      remove(...cls) { cls.forEach(c => this._set.delete(c)); },
      contains(c) { return this._set.has(c); },
      toggle(c, force) {
        if (force !== undefined) {
          if (force) this._set.add(c); else this._set.delete(c);
          return Boolean(force);
        }
        if (this._set.has(c)) { this._set.delete(c); return false; }
        this._set.add(c);
        return true;
      }
    },
    appendChild(child) { if (child && child.id) elementsById.set(child.id, child); return child; },
    querySelector() { return null; },
    querySelectorAll() { return []; },
    addEventListener() {},
    removeEventListener() {},
    setAttribute(k, v) { this[k] = v; },
    getAttribute(k) { return this[k] || null; }
  };
  if (id) elementsById.set(id, el);
  return el;
}

['bomModal', 'bomItemsList', 'bomLocationFilter', 'bomCountBadge', 'bomItemAccessoriesModal', 'bomReplaceItemModal', 'returningUserModal', 'returningUserActiveProjectSummary', 'returningUserContinueActiveLabel', 'returningUserSavedCountBadge', 'returningUserSavedProjectsList', 'newProjectModal', 'wizProjectName', 'wizStepPill-3', 'projectModal'].forEach(id => makeEl(id));
elementsById.get('bomModal').classList.remove('hidden');

const sandbox = {
  console,
  setTimeout: () => 0,
  clearTimeout: () => {},
  setInterval: () => 0,
  clearInterval: () => {},
  Math, Date, JSON, Array, Object, Map, Set, Number, String, Boolean, RegExp,
  parseInt, parseFloat, isNaN, encodeURIComponent, decodeURIComponent,
  localStorage: {
    _s: {},
    getItem(k) { return this._s[k] || null; },
    setItem(k, v) { this._s[k] = String(v); },
    removeItem(k) { delete this._s[k]; }
  },
  document: {
    body: makeEl('body', 'body'),
    getElementById(id) { return elementsById.get(id) || null; },
    createElement(tag) { return makeEl('', tag); },
    querySelector() { return null; },
    querySelectorAll() { return []; },
    addEventListener() {}
  },
  escapeHTML: (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'),
  escapeJSAttr: (s) => String(s ?? '').replace(/\\/g, '\\\\').replace(/'/g, "\\'"),
  showToast: (msg) => { sandbox._lastToast = msg; },
  updateProjectHealthUI: () => {},
  globalSelectedTerm: '3YR',
  comparisonList: [],
  checkSwitchMultiGig: (sw) => /2\.5G|5G|mGig/i.test(`${sw?.portSpeed || ''} ${sw?.portFormFactorSummary || ''}`),
  projectBOM: [],
  topologyLinks: [],
  facilityFloors: [{ id: 'fl-1', name: 'Floor 1', nodes: [] }]
};
sandbox.window = sandbox;
sandbox.globalThis = sandbox;
const ctx = vm.createContext(sandbox);

// Boot data, core, engine, renderer & core engineering subsystems in exact load order
const bootScripts = localScripts.filter(s =>
  s.startsWith('data/') ||
  s === 'js/core/namespace.js' ||
  s === 'js/core/dialogs.js' ||
  s === 'js/core/storage.js' ||
  s === 'js/core/facility.js' ||
  s === 'js/core/facility_ui.js' ||
  s === 'js/engines/device_taxonomy.js' ||
  s === 'js/engines/port_engine.js' ||
  s === 'js/engines/sizer_network.js' ||
  (s.startsWith('js/sizers/') && !s.startsWith('js/sizers/ui/')) ||
  s === 'js/engines/search_filter.js' ||
  s === 'js/renderers/render_cards.js' ||
  s.startsWith('js/tools/topology') ||
  s.startsWith('js/studios/topology/') ||
  s.startsWith('js/tools/rack') ||
  s.startsWith('js/studios/power/') ||
  s.startsWith('js/studios/rack/') ||
  s.startsWith('js/tools/bom') ||
  s.startsWith('js/bom/') ||
  s === 'js/tools/revisions.js' ||
  s === 'js/tools/project_wizard.js' ||
  s === 'js/tools/physical_layout.js' ||
  s === 'js/tools/physical_layout_routing.js' ||
  s === 'js/tools/cable_schedule.js' ||
  s === 'js/tools/project_health.js' ||
  s === 'js/sizers/ui/door_schedule_ui.js' ||
  s === 'js/core/auth.js'
);

for (const rel of bootScripts) {
  vm.runInContext(readUtf8(rel), ctx, { filename: rel });
}
vm.runInContext('CatalogRegistry.init();', ctx);

const catalogAssets = ctx.window.CATALOG_ASSETS || {};
const hasDatasheetsDir = existsRel('Datasheets');
const missingImages = [];
const missingDatasheets = [];
for (const [key, entry] of Object.entries(catalogAssets)) {
  if (!entry) continue;
  if (entry.image && !existsRel(entry.image)) {
    missingImages.push(`${key} -> ${entry.image}`);
  }
  if (hasDatasheetsDir && entry.datasheetPath && !existsRel(entry.datasheetPath)) {
    missingDatasheets.push(`${key} -> ${entry.datasheetPath}`);
  }
}
assert.strictEqual(missingImages.length, 0, `Missing WebP product images (${missingImages.length}):\n  ` + missingImages.slice(0, 15).join('\n  '));
assert.strictEqual(missingDatasheets.length, 0, `Missing PDF datasheets (${missingDatasheets.length}):\n  ` + missingDatasheets.slice(0, 15).join('\n  '));
console.log(`✓ [4/5] Catalog & Assets Verified: ${Object.keys(catalogAssets).length} CATALOG_ASSETS entries (${hasDatasheetsDir ? 'WebP + PDF' : 'WebP'} 100% present on disk).`);

// ---------------------------------------------------------------------------
// 5. Core Engineering Regression Suite (Stacking, StackPower, 48P, PSUs, Swap)
// ---------------------------------------------------------------------------
vm.runInContext(`
  const assert = (cond, msg) => { if (!cond) throw new Error('REGRESSION FAILURE: ' + msg); };

  // 5A. Zero unvendored networking accessories & Cisco/Meraki shared accessory filtering
  const netAccs = CatalogRegistry.networking.accessories;
  const unvendored = netAccs.filter(a => !a.vendor);
  assert(unvendored.length === 0, 'Expected 0 unvendored networking accessories, found ' + unvendored.length);

  const ciscoFiltered = FilterEngine.apply('accessories', netAccs, { selectedAccVendors: ['Cisco'], searchQuery: '' });
  const ciscoSkus = new Set(ciscoFiltered.map(a => a.sku));
  for (const sku of ['PWR-C1-1100WAC-P-M-O', 'PWR-C1-1900WAC-P-M-O', 'PWR-C1-1100WAC-P-M', 'PWR-C1-1900WAC-P-M', 'C9300-NM-8X-M', 'C9300-NM-2Q-M', 'CAB-SPWR-30CM-M', '4PT-KIT-T1-M', 'C9300-NM-BLANK=']) {
    assert(ciscoSkus.has(sku), 'Cisco FilterEngine missing accessory ' + sku);
  }

  // 5B. Stacking > 2 Switches -> 1st & Last Only Uplink Modules + Dual-LAG Diversity
  projectBOM.length = 0;
  addToProjectBOM('meraki-ms450-12', 'MDF • Rack-1', 1, true);
  const coreSw = projectBOM.find(i => !i.parentInstanceId && i.sku === 'MS450-12-HW');
  addToProjectBOM('c9300-48p-m', 'IDF-1 • Rack-1', 1, true);
  const accSw = projectBOM.find(i => !i.parentInstanceId && i.sku === 'C9300-48P-M');
  changeBomUplinkModule(accSw.instanceId, 'C9300-NM-8X-M');
  updateStackedCount(accSw.instanceId, 4);

  const sled = projectBOM.find(i => i.parentInstanceId === accSw.instanceId && i.role === 'Uplink Module');
  assert(sled && sled.qty === 2, '4-switch stack must quote 2x Uplink Modules (1st & Last), got ' + (sled && sled.qty));
  const modUnits = Array.from(new Set(accSw.physicalPorts.filter(p => p.isUplink && p.isModular).map(p => p.unitIndex))).sort();
  assert(JSON.stringify(modUnits) === '[1,4]', 'Modular uplink ports must populate on Unit 1 & Unit 4 only');

  accSw.uplinkTargetId = coreSw.instanceId;
  accSw.customLinkMultiplier = 2;
  PortEngine.syncAllSwitchPorts();
  const activeUpUnits = accSw.physicalPorts.filter(p => p.isUplink && p.linkStatus === 'up').map(p => p.unitIndex).sort();
  assert(JSON.stringify(activeUpUnits) === '[1,4]', 'Dual-LAG uplinks must land on Unit 1 & Unit 4');

  // 5C. Cisco StackPower Closed-Ring Sizing (4-switch single ring & 6-switch dual 3+3 rings)
  const spwr4 = projectBOM.filter(i => i.parentInstanceId === accSw.instanceId && i.role === 'StackPower Cable');
  assert(spwr4.reduce((s, r) => s + r.qty, 0) === 4, '4-switch C9300 stack must quote 4 StackPower cables');
  updateStackedCount(accSw.instanceId, 6);
  const spwr6 = projectBOM.filter(i => i.parentInstanceId === accSw.instanceId && i.role === 'StackPower Cable');
  assert(spwr6.reduce((s, r) => s + r.qty, 0) === 6 && spwr6.find(r => r.sku === 'CAB-SPWR-150CM-M')?.qty === 2, '6-switch stack must split into 2 closed 3-switch StackPower rings');
  updateStackedCount(accSw.instanceId, 4);

  // 5D. 48P Sandwich Patch Panels (2x 24P Outer Caps + (N-1)x 48P In-Between) & 24P Offset Port Handling
  setBomItemPatchPanelOptions(accSw.instanceId, 'between_stack', 'auto');
  const btwnPP = projectBOM.find(i => i.parentInstanceId === accSw.instanceId && i.source === 'stack_patch_panel');
  assert(btwnPP && btwnPP.sku === 'PP-1U-48P-MOD' && btwnPP.qty === 3 && getRackItemHeight(accSw) === 7, 'Between-stack 48P panels must be 3x PP-1U-48P-MOD (7U)');

  setBomItemPatchPanelOptions(accSw.instanceId, 'standard_pod', 'auto');
  const podOuter24 = projectBOM.find(i => i.parentInstanceId === accSw.instanceId && i.source === 'switch_standard_pod' && i.sku === 'PP-1U-24P-MOD');
  const podInner48 = projectBOM.find(i => i.parentInstanceId === accSw.instanceId && i.source === 'switch_standard_pod' && i.sku === 'PP-1U-48P-MOD');
  assert(podOuter24 && podOuter24.qty === 2 && podInner48 && podInner48.qty === 3 && getRackItemHeight(accSw) === 9, '4-stack 48P Sandwich Pod must quote 2x 24P outer + 3x 48P in-between (9U)');

  // Standalone 48P -> 2x 24P (Above & Below = 3U)
  addToProjectBOM('c9350-48p', 'IDF-1 • Rack-1', 1, true);
  const solo48 = projectBOM.find(i => !i.parentInstanceId && i.sku === 'C9350-48P');
  setBomItemPatchPanelOptions(solo48.instanceId, 'standard_pod', 'auto');
  const solo24 = projectBOM.find(i => i.parentInstanceId === solo48.instanceId && i.source === 'switch_standard_pod' && i.sku === 'PP-1U-24P-MOD');
  const solo48PP = projectBOM.find(i => i.parentInstanceId === solo48.instanceId && i.source === 'switch_standard_pod' && i.sku === 'PP-1U-48P-MOD');
  assert(solo24 && solo24.qty === 2 && !solo48PP && getRackItemHeight(solo48) === 3, 'Standalone 48P Sandwich Pod must quote 2x 24P above & below (3U)');
  projectBOM = projectBOM.filter(i => i.instanceId !== solo48.instanceId && i.parentInstanceId !== solo48.instanceId);

  // 24P Offset Switch (Cisco 24P Left-Offset -> 12x 6in + 12x 1ft; Half-Frame -> 1x 48P + 24x 6in)
  addToProjectBOM('c9300-24p-m', 'IDF-1 • Rack-1', 1, true);
  const sw24 = projectBOM.find(i => !i.parentInstanceId && i.sku === 'C9300-24P-M');
  assert(resolveSwitch24PortOffset(sw24).side === 'left', 'Cisco 24P must auto-detect left port offset');
  setBomItemPatchPanelOptions(sw24.instanceId, 'standard_pod', 'auto');
  const c6in = projectBOM.find(i => i.parentInstanceId === sw24.instanceId && i.source === 'switch_standard_pod' && i.lengthFt === 0.5);
  const c1ft = projectBOM.find(i => i.parentInstanceId === sw24.instanceId && i.source === 'switch_standard_pod' && i.lengthFt === 1);
  assert(c6in && c6in.qty === 12 && c1ft && c1ft.qty === 12, 'Left-offset 24P pod must split into 12x 6-inch + 12x 1-foot cords');
  setBomItem24PortOffsetOptions(sw24.instanceId, undefined, 'offset_48p_frame');
  const hf48 = projectBOM.find(i => i.parentInstanceId === sw24.instanceId && i.source === 'switch_standard_pod' && i.sku === 'PP-1U-48P-MOD');
  const hfCords = projectBOM.find(i => i.parentInstanceId === sw24.instanceId && i.source === 'switch_standard_pod' && i.lengthFt === 0.5);
  assert(hf48 && hf48.qty === 1 && hfCords && hfCords.qty === 24, '24P offset_48p_frame must quote 1x PP-1U-48P-MOD + 24x 6-inch cords');
  projectBOM = projectBOM.filter(i => i.instanceId !== sw24.instanceId && i.parentInstanceId !== sw24.instanceId);

  // 5E. Multi-PSU PoE Budget Matrix & In-Place Hardware Swap
  applyBomItemPsuConfig(accSw.instanceId, { primaryPsuSku: 'PWR-C1-1100WAC-P-M-O', secondaryPsuSku: 'none', silent: true });
  assert(accSw.poeBudget === 822, 'C9300-48P-M w/ 1100W -O must yield 822W PoE');
  applyBomItemPsuConfig(accSw.instanceId, { primaryPsuSku: 'PWR-C1-715WAC-P-M', secondaryPsuSku: 'PWR-C1-1100WAC-P-M', silent: true });
  assert(accSw.poeBudget === 1440, 'C9300-48P-M w/ 715W + 1100W must yield 1440W PoE');

  accSw.rackSlot = 10;
  DeviceTaxonomy.setFriendlyName(accSw, 'IDF-1 Main Access Stack');
  const origId = accSw.instanceId;
  projectBOM.push({
    instanceId: 'cam-verify-1',
    id: CAMERAS_DATABASE[0].id,
    sku: CAMERAS_DATABASE[0].sku,
    model: CAMERAS_DATABASE[0].model,
    vendor: CAMERAS_DATABASE[0].vendor,
    role: 'Camera',
    category: 'cameras',
    msrp: 500,
    powerConsumptionWatts: 12,
    poeStandard: '802.3af',
    qty: 1,
    closetName: 'IDF-1 • Rack-1',
    rackId: 'IDF-1 • Rack-1',
    uplinkTargetId: origId,
    assignedSwitchPort: 35
  });
  PortEngine.syncAllSwitchPorts();

  replaceBomHardwareItem(origId, 'c9350-48p');
  const swapped = projectBOM.find(i => i.instanceId === origId);
  assert(swapped && swapped.sku === 'C9350-48P' && swapped.rackSlot === 10 && swapped.stackedUnits === 4, 'In-place swap must preserve instanceId, rackSlot & stack size');
  assert(swapped.friendlyName === 'IDF-1-Main-Access-Stack', 'In-place swap must preserve custom friendly name');
  const port35 = swapped.physicalPorts.find(p => p.portNumber === 35 && !p.isUplink);
  assert(port35 && port35.connectedDeviceId === 'cam-verify-1', 'In-place swap must preserve connected camera on Port 35');

  // 5E-2. First-Time User vs. Returning User Startup Project Prompt Flow
  localStorage._s = {};
  projectBOM.length = 0;
  StorageService._isReturningUserOnBoot = null;
  document.getElementById('newProjectModal').classList.add('hidden');
  document.getElementById('returningUserModal').classList.add('hidden');

  StorageService.restoreStateFromLocalStorage();
  StorageService.initStartupProjectPrompt();
  assert(!document.getElementById('newProjectModal').classList.contains('hidden'), 'First-time visit must automatically open #newProjectModal');
  assert(document.getElementById('returningUserModal').classList.contains('hidden'), 'First-time visit must keep #returningUserModal hidden');
  assert(localStorage.getItem('netselect_has_visited') === 'true', 'First-time visit must persist netselect_has_visited');

  // Create a saved project and simulate returning user visit
  StorageService.createNewBlankProject('Campus Expansion Phase 1');
  closeProjectWizardModal();
  StorageService._isReturningUserOnBoot = null;
  StorageService.restoreStateFromLocalStorage();
  StorageService.initStartupProjectPrompt();
  assert(!document.getElementById('returningUserModal').classList.contains('hidden'), 'Returning user visit must open #returningUserModal');
  assert(document.getElementById('newProjectModal').classList.contains('hidden'), 'Returning user visit must not auto-open #newProjectModal before user chooses');
  assert(document.getElementById('returningUserSavedProjectsList').innerHTML.includes('Campus Expansion Phase 1'), 'Returning user modal must list existing saved projects');

  // Returning user chooses to start a new project
  StorageService.startNewProjectFromStartup('blank');
  assert(document.getElementById('returningUserModal').classList.contains('hidden'), 'startNewProjectFromStartup must close #returningUserModal');
  assert(!document.getElementById('newProjectModal').classList.contains('hidden'), 'startNewProjectFromStartup must open #newProjectModal');

  // Returning user chooses to load an existing project
  StorageService.openReturningUserModal();
  const savedIdx = StorageService._getSavedProjectsIndex();
  StorageService.loadProjectFromStartup(savedIdx[0].id);
  assert(document.getElementById('returningUserModal').classList.contains('hidden'), 'loadProjectFromStartup must close #returningUserModal');
  assert(StorageService.getActiveProjectName() === 'Campus Expansion Phase 1', 'loadProjectFromStartup must load the selected project');

  // 5E-3. Entra ID App Role Claims & Private-by-Default Project Permissions
  assert(AuthManager.extractOrgRoleFromPrincipal({ claims: [{ typ: 'roles', val: 'OSS.LeadEngineer' }] }, 'jsmith@orionsecuritysolutions.com') === 'lead_engineer', 'Entra OSS.LeadEngineer claim must resolve to lead_engineer');
  assert(AuthManager.extractOrgRoleFromPrincipal({ claims: [{ typ: 'roles', val: 'OSS.Viewer' }] }, 'tech@orionsecuritysolutions.com') === 'viewer', 'Entra OSS.Viewer claim must resolve to viewer');
  assert(AuthManager.extractOrgRoleFromPrincipal({ claims: [{ typ: 'roles', val: 'OSS.Designer' }, { typ: 'roles', val: 'OSS.Admin' }] }, 'admin@orionsecuritysolutions.com') === 'admin', 'Multiple Entra role claims must resolve to highest privilege (admin)');

  const activePerms = StorageService.getActiveProjectPermissions();
  assert(activePerms.visibility === 'private', 'New projects must default to visibility === "private"');
  assert(activePerms.ownerEmail === 'nperkins@orionsecuritysolutions.com', 'Project ownerEmail must default to creator email');

  // Simulate another Designer who has NOT been invited to the private project
  const uninvitedCheck = AuthManager.getEffectiveProjectPermission(activePerms, 'jsmith@orionsecuritysolutions.com', 'designer');
  assert(uninvitedCheck.canView === false && uninvitedCheck.level === 'none', 'Private project must deny view access to uninvited Designer');

  // Admin can view private projects for continuity
  const adminCheck = AuthManager.getEffectiveProjectPermission(activePerms, 'itadmin@orionsecuritysolutions.com', 'admin');
  assert(adminCheck.canView === true && adminCheck.canEdit === true, 'OSS.Admin must have continuity access to private projects');

  // Share private project with jsmith@ as Reviewer (viewer) -> canView: true, isReadOnly: true
  StorageService.shareProjectWithUser('jsmith@orionsecuritysolutions.com', 'viewer');
  const updatedPerms = StorageService.getActiveProjectPermissions();
  const reviewerCheck = AuthManager.getEffectiveProjectPermission(updatedPerms, 'jsmith@orionsecuritysolutions.com', 'designer');
  assert(reviewerCheck.canView === true && reviewerCheck.isReadOnly === true && reviewerCheck.canEdit === false, 'Invited viewer collaborator must open in Read-Only mode');

  // Upgrade jsmith@ to Co-Editor -> canEdit: true, unless jsmith@ has OSS.Viewer Entra role (hard Read-Only cap)
  StorageService.shareProjectWithUser('jsmith@orionsecuritysolutions.com', 'editor');
  const editorPerms = StorageService.getActiveProjectPermissions();
  const coEditorCheck = AuthManager.getEffectiveProjectPermission(editorPerms, 'jsmith@orionsecuritysolutions.com', 'designer');
  assert(coEditorCheck.canView === true && coEditorCheck.canEdit === true && coEditorCheck.isReadOnly === false, 'Invited editor collaborator with Designer Entra role must have full edit access');
  const cappedViewerCheck = AuthManager.getEffectiveProjectPermission(editorPerms, 'jsmith@orionsecuritysolutions.com', 'viewer');
  assert(cappedViewerCheck.canView === true && cappedViewerCheck.isReadOnly === true && cappedViewerCheck.canEdit === false, 'Entra OSS.Viewer role must enforce hard Read-Only ceiling even when shared as editor');

  // 5E-4. Strict Read-Only & Submittal-Lock Mutation Guard Verification across BOM, Facility & Rack
  window.__OSS_HEADLESS_TEST__ = true;
  const bomCountBeforeLock = projectBOM.length;
  const floorsCountBeforeLock = FacilityStore.getFloors().length;
  StorageService.toggleProjectSubmittalLock();
  assert(StorageService.isActiveProjectReadOnly() === true, 'Submittal Lock must put active project into Read-Only mode');

  addToProjectBOM('c9300-24p-m', 'MDF • Rack-1', 1, true);
  assert(projectBOM.length === bomCountBeforeLock, 'Read-Only Guard must block addToProjectBOM when Submittal Locked');
  const blockedFloor = FacilityStore.addFloor('Unauthorized Floor');
  assert(blockedFloor === null && FacilityStore.getFloors().length === floorsCountBeforeLock, 'Read-Only Guard must block FacilityStore.addFloor when Submittal Locked');
  assert(StorageService.saveCurrentProject(false) === false, 'Read-Only Guard must block overwriting locked project snapshot');

  // Unlock Submittal Freeze and test OSS.Viewer simulated role hard block
  StorageService.toggleProjectSubmittalLock();
  assert(StorageService.isActiveProjectReadOnly() === false, 'Unlocking Submittal Lock must restore edit mode for Owner');
  AuthManager.setSimulatedIdentity('viewer');
  assert(StorageService.isActiveProjectReadOnly() === true, 'Simulated OSS.Viewer role must activate Read-Only mode');
  addToProjectBOM('c9300-24p-m', 'MDF • Rack-1', 1, true);
  assert(projectBOM.length === bomCountBeforeLock, 'OSS.Viewer role must block BOM mutations');
  assert(StorageService.createNewBlankProject('Blocked Viewer Project') === null, 'OSS.Viewer role must block project creation');
  AuthManager.setSimulatedIdentity('reset');

  // 5E-5. Per-Project Rack PDU Isolation & Schema v2.2 Sizer/Revision Bundling
  const projAId = StorageService.getActiveProjectId();
  activeRackId = 'MDF • Rack-1';
  setRackPduConfig('quad_pdu');
  setRackPduCatalogSku('PDU-A', 'PDUMNV20');
  VideoStorageSizer.state.retentionDays = 90;
  ClientWorkstationSizer.state.monitorCount = 4;
  RevisionEngine.captureCurrentSnapshot('Rev A', '90-Day Security Baseline', 'Enterprise test', 'nperkins@orionsecuritysolutions.com');
  StorageService.saveCurrentProject(false);

  // Switch to a brand-new Project B -> must NOT inherit Project A's quad_pdu or 90-day retention
  StorageService.createNewBlankProject('Project B Clean Isolation');
  closeProjectWizardModal();
  activeRackId = 'MDF • Rack-1';
  assert(getRackPduConfig('MDF • Rack-1') !== 'quad_pdu', 'Project B must not suffer cross-project rack PDU config bleed from Project A');
  assert(VideoStorageSizer.state.retentionDays === 30, 'Project B must reset VideoStorageSizer retentionDays to clean 30-day default');
  assert(ClientWorkstationSizer.state.monitorCount === 2, 'Project B must reset ClientWorkstationSizer monitorCount to clean 2-monitor default');
  assert(RevisionEngine.getRevisions().length === 0, 'Project B must start with 0 revisions');

  // Switch back to Project A -> must restore quad_pdu, 90-day retention, 4 monitors & Rev A milestone!
  StorageService.loadProjectSnapshot(projAId, { suppressToast: true });
  activeRackId = 'MDF • Rack-1';
  assert(getRackPduConfig('MDF • Rack-1') === 'quad_pdu', 'Reloading Project A must restore its isolated quad_pdu rack config');
  assert(VideoStorageSizer.state.retentionDays === 90, 'Reloading Project A must restore VideoStorageSizer 90-day retention');
  assert(ClientWorkstationSizer.state.monitorCount === 4, 'Reloading Project A must restore ClientWorkstationSizer 4-monitor state');
  assert(RevisionEngine.getRevisions().length === 1 && RevisionEngine.getRevisions()[0].code === 'Rev A', 'Reloading Project A must restore its Rev A milestone');

  // 5E-6. Deep JSON Import Sanitization Check
  const dirtyTree = StorageService._sanitizeImportedValue({
    name: '<script>evil()</script>HQ',
    image: 'javascript:alert(1)',
    validImg: 'data:image/webp;base64,AAAA'
  });
  assert(!dirtyTree.name.includes('<') && dirtyTree.image === '' && dirtyTree.validImg === 'data:image/webp;base64,AAAA', 'Import sanitizer must strip angle brackets and reject non-image javascript: URLs');

  // 5E-7. Custom Write-In BOM Items, Unit Price Editing, Generic Camera ROM Pricing & Sealed Beta Feature Flags
  // (a) Verify all 11 generic camera templates carry realistic non-zero budgetaryMsrp baselines
  assert(Array.isArray(GENERIC_CAMERA_TYPES) && GENERIC_CAMERA_TYPES.length === 11, 'Expected 11 GENERIC_CAMERA_TYPES templates');
  GENERIC_CAMERA_TYPES.forEach(g => {
    assert(Number(g.budgetaryMsrp) > 0, 'Generic camera ' + g.id + ' must have a positive budgetaryMsrp baseline');
  });

  // (b) Custom Write-In BOM line item creation, unit price override & Read-Only guard
  const customItem = addCustomWriteInToBOM({
    sku: 'CUST-POLE-BRKT',
    model: 'Custom Stainless Pole Adapter Bracket',
    vendor: 'Orion Fabrication',
    category: 'surveillance',
    location: 'IDF-1 • Rack-1',
    msrp: 185,
    qty: 4,
    rackUnits: 0,
    baseWatts: 0,
    notes: 'Per quote #QF-882',
    silent: true
  });
  assert(customItem && customItem.isCustomWriteIn === true && customItem.msrp === 185 && customItem.qty === 4, 'addCustomWriteInToBOM must create custom write-in BOM entry (got ' + JSON.stringify(customItem) + ', ro=' + StorageService.isActiveProjectReadOnly() + ')');
  assert(getBomItemCategoryKey(customItem) === 'surveillance', 'Custom write-in bomCategoryOverride must map cleanly in getBomItemCategoryKey');
  assert(setBomItemUnitPrice(customItem.instanceId, 210, { silent: true }) === true && customItem.msrp === 210, 'setBomItemUnitPrice must update unit price');

  // Read-only mode must block custom write-ins and unit price mutations
  AuthManager.setSimulatedIdentity('viewer');
  assert(addCustomWriteInToBOM({ model: 'Blocked Write-In', msrp: 99, silent: true }) === null, 'OSS.Viewer role must block addCustomWriteInToBOM');
  assert(setBomItemUnitPrice(customItem.instanceId, 999, { silent: true }) === false && customItem.msrp === 210, 'OSS.Viewer role must block setBomItemUnitPrice');
  AuthManager.setSimulatedIdentity('reset');

  // (c) Generic Camera Optional Budgetary ROM Pricing: default ON, per-type override, $0 toggle, and catalog SKU upgrade
  addCameraToBOM('gen-cam-2mp-1080p', 'IDF-1 • Rack-1', null, 2, true);
  const addedGenCams = projectBOM.filter(i => i.isGenericCamera && i.genericCameraTypeId === 'gen-cam-2mp-1080p');
  assert(addedGenCams.length >= 2 && addedGenCams.every(c => c.msrp === 650), 'Generic 2MP cameras must quote at $650 budgetary baseline by default');

  setGenericCameraTypeBudgetaryPrice('gen-cam-2mp-1080p', 575, { silent: true });
  assert(addedGenCams.every(c => c.msrp === 575), 'setGenericCameraTypeBudgetaryPrice must update all matching generic cameras in projectBOM');

  toggleGenericCameraBudgetaryPricing(false);
  assert(addedGenCams.every(c => c.msrp === 0), 'Disabling ROM Budgetary Camera Pricing must set generic camera prices to $0');

  toggleGenericCameraBudgetaryPricing(true);
  assert(addedGenCams.every(c => c.msrp === 575), 'Re-enabling ROM Budgetary Camera Pricing must restore project override ($575)');

  upgradeGenericCameraTypeBulk('gen-cam-2mp-1080p', '02327-001');
  assert(addedGenCams.every(c => !c.isGenericCamera && c.sku === '02327-001' && c.msrp === 699), 'Upgrading generic cameras to Axis P3265-LVE (02327-001) must apply exact $699 catalog MSRP');

  // (d) Sealed Beta Feature Flags (enableAccessControl === false by default) & Door Preset Catalog Integrity
  window.FEATURE_FLAGS = window.FEATURE_FLAGS || { enableAccessControl: false, enableSpecificCameraDetails: false, enableWalkAudit: false, enableStorageDrivesTab: false };
  assert(window.FEATURE_FLAGS.enableAccessControl === false, 'enableAccessControl Beta flag must remain false by default');
  openProjectWizardModal('edit');
  document.getElementById('wizProjectName').value = 'HQ Security Project';
  setProjectWizardStep(2, true);
  assert(document.getElementById('wizStepPill-3').classList.contains('hidden') === true, 'wizStepPill-3 must be hidden when enableAccessControl === false');
  setProjectWizardStep(3, true); // Advancing 2 -> 3 when enableAccessControl === false must auto-skip to Step 4
  assert(currentWizardStep === 4, 'Project Wizard must auto-skip Step 3 (Access Control) when enableAccessControl === false');
  setProjectWizardStep(3, true); // Stepping back 4 -> 3 must auto-skip back to Step 2
  assert(currentWizardStep === 2, 'Project Wizard Back navigation must skip Step 3 back to Step 2 when enableAccessControl === false');
  closeProjectWizardModal();

  // Verify Door Schedule presets resolve valid catalog items with zero latent missing IDs
  Object.values(DOOR_BUILDER_PRESETS).forEach(preset => {
    ['controllerId', 'readerId', 'lockId', 'rexId', 'dpsId', 'powerId'].forEach(field => {
      if (preset[field]) {
        assert(Boolean(CatalogRegistry.get(preset[field])), 'DOOR_BUILDER_PRESETS.' + preset.label + ' field ' + field + '="' + preset[field] + '" must exist in CatalogRegistry');
      }
    });
  });

  // 5E-8. Deep Engineering Math & Cross-Tool Output Consistency Regression Checks
  // (a) Multi-PSU PoE no double-count, C9350-48HX 4320W 3-PSU cap & N+1 Redundant PSU mode
  StorageService.createNewBlankProject('Engineering Math Audit Verification');
  closeProjectWizardModal();
  addToProjectBOM('c9300-48p-m', 'MDF • Rack-1', 1, true);
  const mathSw = projectBOM.find(i => !i.parentInstanceId && i.sku === 'C9300-48P-M');
  applyBomItemPsuConfig(mathSw.instanceId, { primaryPsuSku: 'PWR-C1-715WAC-P-M', secondaryPsuSku: 'PWR-C1-715WAC-P-M', silent: true });
  const swPoeAudit = NetworkSizer.auditBOMCapacities(projectBOM)[mathSw.instanceId];
  assert(swPoeAudit && swPoeAudit.totalPoEBudget === mathSw.poeBudget, 'NetworkSizer.auditBOMCapacities must not double-count secondary PSU PoE budget (' + swPoeAudit?.totalPoEBudget + ' vs ' + mathSw.poeBudget + ')');

  const c9350 = CatalogRegistry.getSwitch('C9350-48HX') || CatalogRegistry.getSwitch('c9350-48hx');
  if (c9350) {
    assert(calculateSwitchPoeBudgetForPsus(c9350, 'PWR-C2-1600WAC', 'PWR-C2-1600WAC', 'PWR-C2-1600WAC') === 4320, 'C9350-48HX w/ 3x 1600W PSUs must deliver 4320W PoE');
  }
  const redundantC9300 = Object.assign({}, mathSw, { psuRedundancyMode: 'redundant' });
  assert(calculateSwitchPoeBudgetForPsus(redundantC9300, 'PWR-C1-715WAC-P-M', 'PWR-C1-715WAC-P-M', null) < mathSw.poeBudget, 'N+1 redundant PSU mode must hold back largest PSU from active PoE budget');

  // (b) Pure fiber switch 0 copper ports & cumulative PoE tier normalization
  const fiberAgg = CatalogRegistry.getSwitch('USW-Aggregation') || { sku: 'USW-Aggregation', ports: 8, portsBreakdown: { sfp_plus_10g: 8 } };
  assert(getSwitchCopperPortCount(fiberAgg) === 0, 'Pure optical fiber switch must report 0 RJ-45 copper ports');
  const cumSwitch = { instanceId: 'test-amg-cum', id: 'amg-test', sku: 'AMG510-8GBT-16GAT', ports: 24, poeBudget: 460, poeAfPorts: 24, poeAtPorts: 24, poeBt60Ports: 8, poeBt90Ports: 8, portsBreakdown: { rj45_1g: 24, sfp_plus_10g: 4 } };
  const cumPorts = PortEngine.initSwitchPorts(cumSwitch, true).filter(p => p.role === 'access' && !p.isUplink);
  const btPortCount = cumPorts.filter(p => p.maxPoeWatts >= 60).length;
  assert(btPortCount === 8 && cumPorts.length === 24, 'Cumulative PoE catalog counts must normalize to 8x 802.3bt + 16x 802.3at ports (got ' + btPortCount + ' bt ports)');

  // (c) Multi-UPS per-circuit breaker loading & host enclosure non-self-mounting
  const multiUpsPlan = NetworkSizer.calculateUPSPlan(6500, { preferredVoltage: 120, targetRuntimeMinutes: 15 });
  assert(multiUpsPlan.upsQty >= 2 && multiUpsPlan.feederCircuit.circuitLoadingPct <= 100, 'Multi-UPS plan must compute branch circuit loading per UPS circuit, not combined across 1 breaker');
  assert(checkDeviceHostCompatibility({ isEnclosureFrame: true, rackUnits: 42 }, 'equipment_rack').compatible === false, 'Host rack enclosure frame must never mount inside itself');

  // (d) Genetec flat-BOM auto-detection & catalogId integrity, Milestone schema & Express+ 48-cam cap, Workstation MP/s validation
  addCameraToBOM('01751-001', 'IDF-1 • Rack-1', null, 2, true); // Axis Q1700-LE LPR camera
  const genCalc = GenetecLicensingSizer.calculate(projectBOM, { enableClearId: true, clearIdIdentities: 250, enableIiot: true, iiotDevices: 10, webClients: 2 });
  assert(genCalc.effectiveLprCameras >= 2, 'GenetecLicensingSizer must auto-detect flat projectBOM LPR cameras');
  genCalc.lineItems.forEach(li => {
    if (li.catalogId && !li.isIncludedZeroCost) {
      assert(Boolean(CatalogRegistry.get(li.catalogId)), 'Genetec line item catalogId "' + li.catalogId + '" must exist in CatalogRegistry');
    }
  });

  const prevVmsVendor = VideoStorageSizer.state.vmsVendor;
  VideoStorageSizer.state.vmsVendor = 'milestone';
  VideoStorageSizer.state.encryptionCerts = 1;
  const msStorageCalc = VideoStorageSizer.calculateFromBOM(projectBOM);
  assert(Number.isFinite(msStorageCalc.milestone.recommendedArchiverServers) && Number.isFinite(msStorageCalc.milestone.effectiveMaxMbpsPerArchiver), 'Milestone storage schema must export recommendedArchiverServers and effectiveMaxMbpsPerArchiver');
  VideoStorageSizer.state.vmsVendor = prevVmsVendor;

  assert(MilestoneLicensingSizer.TIERS.express_plus.maxCameras === 48, 'Milestone XProtect Express+ maxCameras must be standardized at 48');

  const wsHeavy4k = ClientWorkstationSizer.calculate({
    vmsPlatform: 'genetec',
    workstationCount: 1,
    monitorsPerWorkstation: 2,
    displayResolution: '4k',
    viewedGroups: [{ id: 'g4k', label: '4K Grid', viewedStreams: 16, resolutionMp: 8, fps: 30, codec: 'H.265' }]
  });
  const microWs = wsHeavy4k.matchedCatalogWorkstations.find(w => w.id === 'genetec-svw-100e');
  const auroraWs = wsHeavy4k.matchedCatalogWorkstations.find(w => w.id === 'bcd-aurora-rackmount-workstation-2u');
  assert((!microWs || microWs.meetsSpec === false) && (!auroraWs || auroraWs.meetsSpec === true), 'Workstation MP/s validation must fail micro SVW-100E and pass dual-GPU BCD Aurora on 16x 4K @ 30fps');

  // (e) Multi-Sensor Quad 4x4MP DORI horizontal pixels (10,240 px) & Revision Diff pure unit-price delta identity
  addCameraToBOM('gen-cam-quad-4mp', 'IDF-1 • Rack-1', null, 1, true);
  const quadBomCam = projectBOM.find(i => i.genericCameraTypeId === 'gen-cam-quad-4mp');
  const quadDori = computeCameraDoriTelemetry({ fovApertureDeg: 270, fovDistanceFt: 60, mountHeightFt: 0 }, quadBomCam, { scaleFt: 10 });
  assert(quadDori.horizPixels === 10240, 'Quad 4x4MP camera DORI horizontal stitch must equal 10,240 px (got ' + quadDori.horizPixels + ')');

  const revSnap1 = RevisionEngine.captureCurrentSnapshot('Rev 1', 'Before Price Edit', '', 'nperkins@orionsecuritysolutions.com');
  setBomItemUnitPrice(quadBomCam.instanceId, quadBomCam.msrp + 300, { silent: true });
  const revSnap2 = RevisionEngine.captureCurrentSnapshot('Rev 2', 'After +$300 Price Edit', '', 'nperkins@orionsecuritysolutions.com');
  const revDiff = RevisionEngine.diffRevisions(revSnap1, revSnap2);
  assert(revDiff.modified.length >= 1 && Math.round(revDiff.stats.baseTotalMSRP + revDiff.stats.netMSRPDelta) === Math.round(revDiff.stats.compTotalMSRP), 'RevisionEngine.diffRevisions must track pure unit-price edits and satisfy baseTotalMSRP + netMSRPDelta === compTotalMSRP');

  // 5E-9. Universal Catalog Data Integrity & Datasheet Invariant Suite (All 1,690+ Parts)
  const allDatasets = [
    ['UNIFI_SWITCHES', UNIFI_SWITCHES],
    ['RUCKUS_SWITCHES', RUCKUS_SWITCHES],
    ['MERAKI_SWITCHES', MERAKI_SWITCHES],
    ['CISCO_SWITCHES', CISCO_SWITCHES],
    ['JUNIPER_SWITCHES', JUNIPER_SWITCHES],
    ['AMG_SWITCHES', AMG_SWITCHES],
    ['ALLIED_SWITCHES', ALLIED_SWITCHES],
    ['FIREWALL_DATABASE', FIREWALL_DATABASE],
    ['WIRELESS_DATABASE', WIRELESS_DATABASE],
    ['OPTICS_LIST', OPTICS_LIST],
    ['UPS_PDU_DATABASE', UPS_PDU_DATABASE],
    ['RACKS_MOUNTS_DATABASE', RACKS_MOUNTS_DATABASE],
    ['MEDIA_POE_DATABASE', MEDIA_POE_DATABASE],
    ['CAMERAS_DATABASE', CAMERAS_DATABASE],
    ['ACCESS_CONTROL_DATABASE', ACCESS_CONTROL_DATABASE],
    ['SERVERS_DATABASE', SERVERS_DATABASE],
    ['WORKSTATIONS_DATABASE', WORKSTATIONS_DATABASE],
    ['SOFTWARE_VMS', SOFTWARE_DATABASE.vms || []],
    ['SOFTWARE_OS', SOFTWARE_DATABASE.os || []],
    ['CABLING', Object.values(CABLING_CATALOG).flat()]
  ];

  const seenCatalogIds = new Map();
  allDatasets.forEach(([dsName, list]) => {
    list.forEach(it => {
      if (it.id) {
        assert(!seenCatalogIds.has(it.id), 'Duplicate catalog ID "' + it.id + '" in ' + dsName + ' and ' + seenCatalogIds.get(it.id));
        seenCatalogIds.set(it.id, dsName);
      }
      assert(it.msrp !== undefined && it.msrp !== null && Number.isFinite(Number(it.msrp)) && Number(it.msrp) >= 0, 'Invalid MSRP on ' + (it.id || it.sku) + ' in ' + dsName);
    });
  });

  // Switches: portsBreakdown sum, PoE bounds & 100% reference integrity
  CatalogRegistry.networking.switches.forEach(sw => {
    const pb = sw.portsBreakdown;
    assert(pb && typeof pb === 'object', 'Switch ' + sw.id + ' missing portsBreakdown');
    const pbTotal = Object.entries(pb).reduce((s, [k, v]) => (/mgmt|console/i.test(k) ? s : s + (Number(v) || 0)), 0);
    const pbCopper = Object.entries(pb).reduce((s, [k, v]) => ((/^rj45|copper|mgig/i.test(k) && !/mgmt|console/i.test(k)) ? s + (Number(v) || 0) : s), 0);
    assert(sw.ports === pbCopper || sw.ports === pbTotal, 'Switch ' + sw.id + ' ports=' + sw.ports + ' mismatches portsBreakdown (' + pbCopper + '/' + pbTotal + ')');
    [...(sw.supportedPrimaryPsus || []), ...(sw.supportedSecondaryPsus || []), ...(sw.defaultPsuSku ? [sw.defaultPsuSku] : [])].forEach(pSku => {
      assert(Boolean(POWER_SUPPLY_CATALOG[pSku] || CatalogRegistry.get(pSku)), 'Switch ' + sw.id + ' references missing PSU SKU ' + pSku);
    });
    if (sw.modularUplink && Array.isArray(sw.modularUplink.supportedModules)) {
      sw.modularUplink.supportedModules.forEach(mSku => {
        assert(Boolean(MODULAR_UPLINK_CATALOG[mSku] || CatalogRegistry.get(mSku)), 'Switch ' + sw.id + ' references missing modular uplink ' + mSku);
      });
    }
    if (sw.stackCableSku) {
      assert(Boolean(POWER_SUPPLY_CATALOG[sw.stackCableSku] || CatalogRegistry.get(sw.stackCableSku)), 'Switch ' + sw.id + ' references missing stackCableSku ' + sw.stackCableSku);
    }
    (sw.compatibleAccessories || []).forEach(acc => {
      assert(Boolean(POWER_SUPPLY_CATALOG[acc] || MOUNTING_CATALOG[acc] || MODULAR_UPLINK_CATALOG[acc] || CatalogRegistry.get(acc)), 'Switch ' + sw.id + ' references missing accessory ' + acc);
    });
  });

  // Optics Matrix: 100% of matrix cells must resolve in CatalogRegistry
  Object.entries(OPTICS_CATALOG).forEach(([vName, speeds]) => {
    Object.entries(speeds || {}).forEach(([spd, mediums]) => {
      Object.entries(mediums || {}).forEach(([med, cell]) => {
        if (cell && cell.sku) {
          assert(Boolean(CatalogRegistry.get(cell.sku)), 'OPTICS_CATALOG.' + vName + '.' + spd + '.' + med + ' SKU "' + cell.sku + '" missing from OPTICS_LIST');
        }
      });
    });
  });

  // Cameras & Generic Upgrade SKUs
  GENERIC_CAMERA_TYPES.forEach(g => {
    (g.recommendedUpgradeSkus || []).forEach(uSku => {
      assert(Boolean(CAMERAS_DATABASE.find(c => c.sku === uSku || c.id === uSku)), 'Generic camera ' + g.id + ' recommendedUpgradeSku "' + uSku + '" missing from CAMERAS_DATABASE');
    });
  });
  CatalogRegistry.physical_security.cameras.forEach(cam => {
    const nomW = Number(cam.powerConsumptionWatts || 0);
    const maxW = Number(cam.maxPowerWatts || nomW);
    assert(nomW <= maxW, 'Camera ' + cam.id + ' powerConsumptionWatts > maxPowerWatts');
    if (cam.poeStandard === '802.3af') assert(maxW <= 15.4, 'Camera ' + cam.id + ' 802.3af exceeds 15.4W');
    if (cam.poeStandard === '802.3at') assert(maxW <= 30.0, 'Camera ' + cam.id + ' 802.3at exceeds 30.0W');
  });

  // Servers, UPS & PDUs physics invariants
  CatalogRegistry.compute_storage.servers.forEach(srv => {
    if (Number(srv.rawStorageTb) > 0) {
      assert(Number(srv.usableStorageTb || 0) <= Number(srv.rawStorageTb), 'Server ' + srv.id + ' usableStorageTb exceeds rawStorageTb');
    }
  });
  CatalogRegistry.infrastructure.ups.forEach(u => {
    if (u.isEbp || u.type === 'ebp') return;
    if (Number(u.va) > 0) assert(Number(u.powerWatts || 0) <= Number(u.va), 'UPS ' + u.id + ' powerWatts (' + u.powerWatts + ') exceeds VA (' + u.va + ')');
    if (Array.isArray(u.receptacleBreakdown) && u.outletsCount) {
      const sumR = u.receptacleBreakdown.reduce((s, r) => s + (Number(r.count) || 0), 0);
      assert(sumR === Number(u.outletsCount), 'UPS ' + u.id + ' outletsCount (' + u.outletsCount + ') != receptacleBreakdown (' + sumR + ')');
    }
    if (u.ebpModel && u.ebpModel !== 'None') {
      assert(Boolean(CatalogRegistry.get(u.ebpModel)), 'UPS ' + u.id + ' ebpModel "' + u.ebpModel + '" missing from CatalogRegistry');
    }
  });
  CatalogRegistry.infrastructure.pdus.forEach(p => {
    if (Array.isArray(p.receptacleBreakdown) && p.outletsCount) {
      const sumR = p.receptacleBreakdown.reduce((s, r) => s + (Number(r.count) || 0), 0);
      assert(sumR === Number(p.outletsCount), 'PDU ' + p.id + ' outletsCount (' + p.outletsCount + ') != receptacleBreakdown (' + sumR + ')');
    }
  });

  // Inline vs CATALOG_ASSETS synchronization
  for (const [cid, cItem] of CatalogRegistry._byId.entries()) {
    const idAsset = CATALOG_ASSETS[cid];
    if (cItem.datasheetPath && idAsset && idAsset.datasheetPath) {
      assert(cItem.datasheetPath === idAsset.datasheetPath, 'Inline datasheetPath on ' + cid + ' mismatches CATALOG_ASSETS');
    }
    if (cItem.image && idAsset && idAsset.image) {
      assert(cItem.image === idAsset.image, 'Inline image on ' + cid + ' mismatches CATALOG_ASSETS');
    }
  }

  // 5E-10. Part-to-Accessory, Module, PSU, Mount, License & EBP Linking Integrity + Configurator Filtering
  // (a) Switches: zero cross-vendor PSUs, 100% dualPsu coverage, series-locked modules & feature licenses
  CatalogRegistry.networking.switches.forEach(sw => {
    const swVendor = String(sw.vendor || '').toLowerCase();
    const psuList = [...(sw.supportedPrimaryPsus || []), ...(sw.supportedSecondaryPsus || []), sw.defaultPsuSku, sw.psuSku].filter(Boolean);
    psuList.forEach(pSku => {
      const pObj = POWER_SUPPLY_CATALOG[pSku] || CatalogRegistry.get(pSku);
      assert(Boolean(pObj), 'Switch ' + sw.sku + ' PSU ' + pSku + ' missing');
      const pVendor = String(pObj.vendor || '').toLowerCase();
      const vendorOk = pVendor === swVendor || (swVendor === 'meraki' && pVendor === 'cisco') || (swVendor === 'cisco' && pVendor === 'meraki') || pVendor === 'generic' || pVendor === 'mean well';
      assert(vendorOk, 'Cross-vendor PSU ' + pSku + ' (' + pObj.vendor + ') linked to ' + sw.vendor + ' switch ' + sw.sku);
    });
    if (sw.dualPsu && !sw.dualPsusIncluded) {
      const hasSecPsu = Boolean(sw.psuSku) || (Array.isArray(sw.supportedSecondaryPsus) && sw.supportedSecondaryPsus.length > 0);
      assert(hasSecPsu, 'Dual-PSU switch ' + sw.sku + ' must specify dualPsusIncluded=true or supportedSecondaryPsus/psuSku');
    }
    if (/^MS390-/i.test(sw.sku)) {
      assert((sw.modularUplink?.supportedModules || []).every(m => /^MA-MOD-/i.test(m)), 'Meraki ' + sw.sku + ' must only link MA-MOD-* modules');
      assert(psuList.every(p => /^MA-PWR-/i.test(p)), 'Meraki ' + sw.sku + ' must only link MA-PWR-* PSUs');
    }
    if (/^C9350-/i.test(sw.sku)) {
      assert((sw.modularUplink?.supportedModules || []).every(m => /^C9350-NM-/i.test(m)), 'Cisco ' + sw.sku + ' must only link C9350-NM-* modules');
    }
    const swFeatLics = [...(sw.featureLicenses || []), ...(sw.featureLicense?.supportedLicenses || [])];
    swFeatLics.forEach(lSku => {
      assert(Boolean(FEATURE_LICENSE_CATALOG[lSku]), 'Switch ' + sw.sku + ' feature license ' + lSku + ' missing from FEATURE_LICENSE_CATALOG');
    });
  });

  // (b) Firewalls: 100% dualPsu coverage & valid accessory/mount/license links
  CatalogRegistry.networking.firewalls.forEach(fw => {
    if (fw.dualPsu && !fw.dualPsusIncluded) {
      const hasFwPsu = Boolean(fw.psuSku) || (Array.isArray(fw.supportedSecondaryPsus) && fw.supportedSecondaryPsus.length > 0);
      assert(hasFwPsu, 'Dual-PSU firewall ' + fw.sku + ' must specify dualPsusIncluded=true or supportedSecondaryPsus/psuSku');
    }
    [...(fw.compatibleAccessories || []), ...(fw.compatibleMounts || []), ...(fw.featureLicenses || []), fw.mountSku, fw.psuSku].filter(Boolean).forEach(aSku => {
      assert(Boolean(CatalogRegistry.get(aSku) || POWER_SUPPLY_CATALOG[aSku] || MOUNTING_CATALOG[aSku] || FEATURE_LICENSE_CATALOG[aSku]), 'Firewall ' + fw.sku + ' references missing accessory ' + aSku);
    });
  });

  // (c) UPS/PDU compatibleAccessories 100% SKU resolution & bidirectional UPS <-> EBP parity
  UPS_PDU_DATABASE.forEach(u => {
    (u.compatibleAccessories || []).forEach(aSku => {
      assert(Boolean(CatalogRegistry.get(aSku) || POWER_SUPPLY_CATALOG[aSku]), 'UPS/PDU ' + u.sku + ' compatibleAccessory "' + aSku + '" must resolve to an exact catalog SKU');
    });
    if (u.isEbp || u.type === 'ebp') {
      (u.compatibleUps || []).forEach(tSku => {
        const tUps = UPS_PDU_DATABASE.find(x => x.sku === tSku || x.id === tSku);
        assert(Boolean(tUps), 'EBP ' + u.sku + ' references missing compatibleUps ' + tSku);
        const matchesBack = tUps.ebpModel === u.sku || (Array.isArray(tUps.compatibleEbpModels) && tUps.compatibleEbpModels.includes(u.sku));
        assert(matchesBack, 'Bidirectional EBP mismatch: ' + u.sku + ' lists ' + tSku + ' (ebpModel=' + tUps.ebpModel + ')');
      });
    } else if (u.ebpModel && u.ebpModel !== 'None') {
      const ebpObj = UPS_PDU_DATABASE.find(x => x.sku === u.ebpModel || x.id === u.ebpModel);
      assert(Boolean(ebpObj) && Array.isArray(ebpObj.compatibleUps) && ebpObj.compatibleUps.includes(u.sku), 'UPS ' + u.sku + ' ebpModel ' + u.ebpModel + ' must reciprocally list ' + u.sku + ' in compatibleUps');
    }
  });

  // (d) Server & Workstation inline compatibleAccessories 100% indexed in CatalogRegistry
  [...CatalogRegistry.compute_storage.servers, ...CatalogRegistry.compute_storage.workstations].forEach(srv => {
    (srv.compatibleAccessories || []).forEach(acc => {
      const accSku = typeof acc === 'object' ? acc.sku : acc;
      assert(Boolean(CatalogRegistry.get(accSku)), 'Server/Workstation ' + srv.sku + ' accessory "' + accSku + '" must be indexed in CatalogRegistry');
    });
  });

  // (e) Configurator Model-Scoped Mount Filtering, Feature License Unification & Factory Dual-PSU Behavior
  const pmax48 = CatalogRegistry.getSwitch('USW-Pro-Max-48-PoE');
  const pmax16 = CatalogRegistry.getSwitch('USW-Pro-Max-16-PoE');
  const ucgInd = CatalogRegistry.get('UCG-Industrial');
  if (pmax48 && pmax16 && ucgInd) {
    const m48 = getCompatibleMountsForBomItem(pmax48, pmax48).map(m => m.sku);
    const m16 = getCompatibleMountsForBomItem(pmax16, pmax16).map(m => m.sku);
    const mUcg = getCompatibleMountsForBomItem(ucgInd, ucgInd).map(m => m.sku);
    assert(!m48.includes('UACC-Pro-Max-16-RM') && !m48.includes('USW-Flex-Utility') && !m48.includes('UACC-Flex-DIN'), '1U 48-port switch must NOT be offered 16-port desktop or USW-Flex mounts (got ' + m48.join(',') + ')');
    assert(m16.includes('UACC-Pro-Max-16-RM') && !m16.includes('UACC-Rack-Rails-Slide'), 'USW-Pro-Max-16-PoE must offer UACC-Pro-Max-16-RM and exclude 4-post sliding server rails');
    assert(mUcg.includes('UACC-UCG-Industrial-RM'), 'UCG-Industrial must offer UACC-UCG-Industrial-RM');
  }

  addToProjectBOM('at-x530-52gpx', 'IDF-1 • Rack-1', 1, true);
  const atBomSw = projectBOM.find(i => !i.parentInstanceId && i.sku === 'AT-x530-52GPX');
  assert(atBomSw && Array.isArray(atBomSw.featureLicenses) && atBomSw.featureLicenses.includes('AT-FL-X530-01'), 'Singular featureLicense.supportedLicenses must unify into BOM item featureLicenses[]');
  toggleBomItemFeatureLicense(atBomSw.instanceId, 'AT-FL-X530-01', true);
  assert(projectBOM.some(ch => ch.parentInstanceId === atBomSw.instanceId && ch.sku === 'AT-FL-X530-01'), 'toggleBomItemFeatureLicense must attach AT-FL-X530-01 child row');

  addToProjectBOM('unifi-usw-wan', 'MDF • Rack-1', 1, true);
  const wanBomSw = projectBOM.find(i => !i.parentInstanceId && i.sku === 'USW-WAN');
  assert(wanBomSw && wanBomSw.dualPsusIncluded === true && wanBomSw.hasRedundantPsu === true && getDevicePsuSpecs(wanBomSw).psusPerChassis === 2, 'Factory-dual-PSU switch USW-WAN must preserve dualPsusIncluded and 2 active PSU feeds');

  // 5E-11. End-to-End Hardware & Software Licensing Tier & Part-Number Parity
  // (a) Every switch & firewall mgmtLicenseSku / secLicenseSku must be indexed in CatalogRegistry with matching MSRP
  [...CatalogRegistry.networking.switches, ...CatalogRegistry.networking.firewalls].forEach(dev => {
    if (dev.vendor === 'Meraki') {
      assert(Boolean(dev.mgmtLicenseSku) && Number(dev.mgmtLicenseMsrp) > 0, 'Meraki device ' + dev.sku + ' missing mgmtLicenseSku/mgmtLicenseMsrp');
      if (/^MX\d+/i.test(dev.sku)) {
        assert(Boolean(dev.secLicenseSku) && Number(dev.secLicenseMsrp) > 0, 'Meraki MX firewall ' + dev.sku + ' missing secLicenseSku/secLicenseMsrp');
      }
    }
    if (dev.mgmtLicenseSku) {
      const mRec = CatalogRegistry.get(dev.mgmtLicenseSku);
      assert(Boolean(mRec) && Number(mRec.msrp) === Number(dev.mgmtLicenseMsrp), 'mgmtLicenseSku ' + dev.mgmtLicenseSku + ' on ' + dev.sku + ' missing or MSRP mismatch in CatalogRegistry');
    }
    if (dev.secLicenseSku) {
      const sRec = CatalogRegistry.get(dev.secLicenseSku);
      assert(Boolean(sRec) && Number(sRec.msrp) === Number(dev.secLicenseMsrp), 'secLicenseSku ' + dev.secLicenseSku + ' on ' + dev.sku + ' missing or MSRP mismatch in CatalogRegistry');
    }
  });

  // (b) Model-Specific Meraki Switch & Firewall Subscriptions + Hardware Swap Migration
  addToProjectBOM('MS450-12-HW', 'MDF • Rack-1', 1, true);
  const ms450Bom = projectBOM.find(i => !i.parentInstanceId && i.sku === 'MS450-12-HW');
  const ms450Lic1 = projectBOM.find(ch => ch.parentInstanceId === ms450Bom?.instanceId && ch.role === 'Mgmt License');
  assert(ms450Lic1 && ms450Lic1.sku === 'LIC-MS450-1YR' && ms450Lic1.msrp === 980, 'MS450-12-HW must attach LIC-MS450-1YR ($980), got ' + (ms450Lic1 ? ms450Lic1.sku + ' $' + ms450Lic1.msrp : 'none'));
  applyManagementSubscription(ms450Bom.instanceId, 'cloud', '3YR');
  const ms450Lic3 = projectBOM.find(ch => ch.parentInstanceId === ms450Bom.instanceId && ch.role === 'Mgmt License');
  assert(ms450Lic3 && ms450Lic3.sku === 'LIC-MS450-3YR' && ms450Lic3.msrp === 1960, 'MS450-12-HW 3YR must resolve to LIC-MS450-3YR ($1,960), got ' + (ms450Lic3 ? ms450Lic3.sku + ' $' + ms450Lic3.msrp : 'none'));

  addFirewallToBOM('MX250-HW', 'MDF • Rack-1', 1, true);
  const mxBom = projectBOM.find(i => !i.parentInstanceId && i.sku === 'MX250-HW');
  const mxSecLic = projectBOM.find(ch => ch.parentInstanceId === mxBom?.instanceId && (ch.role === 'Security License' || ch.role === 'Mgmt License'));
  assert(mxSecLic && mxSecLic.sku === 'LIC-MX250-SEC-1YR' && mxSecLic.msrp === 9900, 'MX250-HW must auto-attach LIC-MX250-SEC-1YR ($9,900), got ' + (mxSecLic ? mxSecLic.sku + ' $' + mxSecLic.msrp : 'none'));
  const preMissing = checkMerakiCompliance().missingCount;
  projectBOM = projectBOM.filter(ch => ch !== mxSecLic);
  assert(checkMerakiCompliance().missingCount === preMissing + 1, 'Removing MX250-HW Security License must increment Meraki missingCount');
  autoFixMerakiLicenses();
  const mxRestoredLic = projectBOM.find(ch => ch.parentInstanceId === mxBom.instanceId && (ch.role === 'Security License' || ch.role === 'Mgmt License'));
  assert(mxRestoredLic && mxRestoredLic.sku === 'LIC-MX250-SEC-1YR' && mxRestoredLic.msrp === 9900 && checkMerakiCompliance().compliant === true, 'autoFixMerakiLicenses must restore LIC-MX250-SEC-1YR ($9,900) rather than generic LIC-MS-1YR');
  applyManagementSubscription(mxBom.instanceId, 'cloud', '1YR');
  const mxEntLic = projectBOM.find(ch => ch.parentInstanceId === mxBom.instanceId && (ch.role === 'Security License' || ch.role === 'Mgmt License'));
  assert(mxEntLic && mxEntLic.sku === 'LIC-MX250-ENT-1YR' && mxEntLic.msrp === 4950, 'MX250-HW Enterprise profile must resolve to LIC-MX250-ENT-1YR ($4,950)');
  replaceBomHardwareItem(mxBom.instanceId, 'MX450-HW', { silent: true });
  const mx450EntLic = projectBOM.find(ch => ch.parentInstanceId === mxBom.instanceId && (ch.role === 'Security License' || ch.role === 'Mgmt License'));
  assert(mx450EntLic && mx450EntLic.sku === 'LIC-MX450-ENT-1YR' && mx450EntLic.msrp === 9950, 'In-place swap MX250 -> MX450 must migrate subscription to LIC-MX450-ENT-1YR ($9,950), got ' + (mx450EntLic ? mx450EntLic.sku : 'none'));

  addFirewallToBOM('MG51-HW', 'MDF • Rack-1', 1, true);
  const mgBom = projectBOM.find(i => !i.parentInstanceId && i.sku === 'MG51-HW');
  const mgLic = projectBOM.find(ch => ch.parentInstanceId === mgBom?.instanceId && ch.role === 'Mgmt License');
  assert(mgBom && isManageableNetworkDevice(mgBom) === true && mgLic && mgLic.sku === 'LIC-MG51-ENT-1YR' && mgLic.msrp === 240, 'Cellular WAN MG51-HW must be manageable and auto-attach LIC-MG51-ENT-1YR ($240)');

  // (c) Cisco Cloud (LIC-*) vs Catalyst Center DNA (*-DNA-A-*) Model & Port-Tier Parity
  addToProjectBOM('C9350-48P', 'IDF-1 • Rack-1', 1, true);
  const c9350Bom = projectBOM.find(i => !i.parentInstanceId && i.sku === 'C9350-48P');
  const c9350Cloud = projectBOM.find(ch => ch.parentInstanceId === c9350Bom?.instanceId && ch.role === 'Mgmt License');
  assert(c9350Cloud && c9350Cloud.sku === 'LIC-C9350-48-1YR' && c9350Cloud.msrp === 640, 'C9350-48P cloud 1YR must attach LIC-C9350-48-1YR ($640)');
  applyManagementSubscription(c9350Bom.instanceId, 'catalyst_center', '3YR');
  const c9350Dna = projectBOM.find(ch => ch.parentInstanceId === c9350Bom.instanceId && ch.role === 'Mgmt License');
  assert(c9350Dna && c9350Dna.sku === 'C9350-DNA-A-48-3Y' && c9350Dna.msrp === 1600, 'C9350-48P catalyst_center 3YR must attach C9350-DNA-A-48-3Y ($1,600), got ' + (c9350Dna ? c9350Dna.sku + ' $' + c9350Dna.msrp : 'none'));

  // (d) Juniper Downlink Port-Class Feature Licenses (C1 12P / C2 24P / C3 32-48P) & Mist Subscriptions
  CatalogRegistry.networking.switches.filter(s => s.vendor === 'Juniper' && Array.isArray(s.featureLicense?.supportedLicenses)).forEach(jsw => {
    const lics = jsw.featureLicense.supportedLicenses;
    if (/^EX.*-(12[A-Z]*|16[A-Z]*)$/i.test(jsw.sku)) {
      assert(lics.includes('JUNIPER-S-EX-A') && !lics.includes('S-EX-A-C3-P'), '12-port Juniper ' + jsw.sku + ' must link Class-1 JUNIPER-S-EX-A/P');
    } else if (/^EX\d+-(24[A-Z0-9]*)(-|$)/i.test(jsw.sku)) {
      assert(lics.includes('S-EX-A-C2-P') && !lics.includes('S-EX-A-C3-P'), '24-port Juniper ' + jsw.sku + ' must link Class-2 S-EX-*-C2-P (not 48P C3)');
    } else if (/^EX\d+-(32|48)[A-Z0-9]*(-|$)/i.test(jsw.sku)) {
      assert(lics.includes('S-EX-A-C3-P') && !lics.includes('S-EX-A-C2-P'), '32/48-port Juniper ' + jsw.sku + ' must link Class-3 S-EX-*-C3-P');
    }
  });
  addToProjectBOM('EX4400-24P', 'IDF-1 • Rack-1', 1, true);
  const ex24Bom = projectBOM.find(i => !i.parentInstanceId && i.sku === 'EX4400-24P');
  applyManagementSubscription(ex24Bom.instanceId, 'mist_wired', '3YR');
  const ex24Mist = projectBOM.find(ch => ch.parentInstanceId === ex24Bom.instanceId && ch.role === 'Mgmt License');
  assert(ex24Mist && ex24Mist.sku === 'SUB-EX24-1S-3Y', 'EX4400-24P Mist 3YR must resolve to SUB-EX24-1S-3Y, got ' + (ex24Mist ? ex24Mist.sku : 'none'));

  addFirewallToBOM('SRX345', 'MDF • Rack-1', 1, true);
  const srxBom = projectBOM.find(i => !i.parentInstanceId && i.sku === 'SRX345');
  applyManagementSubscription(srxBom.instanceId, 'mist_wired', '3YR');
  const srxMist = projectBOM.find(ch => ch.parentInstanceId === srxBom.instanceId && ch.role === 'Mgmt License');
  assert(srxMist && srxMist.sku === 'SUB-SRX345-WAN-3Y', 'SRX345 Mist WAN 3YR must resolve to SUB-SRX345-WAN-3Y, got ' + (srxMist ? srxMist.sku : 'none'));

  // (e) VMS & Wireless Software Catalog Link Integrity
  Object.values(MilestoneLicensingSizer.TIERS).forEach(t => {
    ['baseCatalogId', 'deviceCatalogId', 'carePlusCatalogId', 'carePremCatalogId'].forEach(k => {
      assert(Boolean(CatalogRegistry.get(t[k])), 'Milestone tier ' + t.label + ' ' + k + ' (' + t[k] + ') missing from CatalogRegistry');
    });
  });
  addCameraToBOM('axis-p3265-lve', 'MDF • Rack-1', 8, true);
  const msTest = MilestoneLicensingSizer.calculate(
    projectBOM,
    { retentionDays: 30 },
    { tier: 'expert', careYears: 3, carePremium: true, managementServerFailover: true, enableSmartWall: true, enableIncidentManager: true, enableAccessControl: true, accessReadersOverride: 4, enableLpr: true, lprCamerasOverride: 2, lprCountryLibs: 2, enableTransact: true, transactSources: 2, enableRapidReview: true, rapidReviewCameras: 4, enableHospitalAssist: true, hospitalAssistCameras: 2 }
  );
  (msTest.lineItems || []).forEach(li => {
    if (li.catalogId) {
      assert(Boolean(CatalogRegistry.get(li.catalogId)), 'Milestone sizer lineItem catalogId ' + li.catalogId + ' missing from CatalogRegistry');
    }
  });
  const genTest = GenetecLicensingSizer.calculate(projectBOM, { retentionDays: 30 }, { cameras: 32, doors: 8, lprCameras: 2, sipeliaDevices: 2, clientWorkstations: 2, advantageYears: 3, tier: 'Enterprise' });
  (genTest.lineItems || []).forEach(li => {
    if (li.catalogId) {
      assert(Boolean(CatalogRegistry.get(li.catalogId)), 'Genetec sizer lineItem catalogId ' + li.catalogId + ' missing from CatalogRegistry');
    }
  });
  CatalogRegistry.networking.wireless.forEach(w => {
    if (w.licenseSku) {
      assert(Boolean(WIRELESS_LICENSE_CATALOG[w.licenseSku] || CatalogRegistry.get(w.licenseSku)), 'Wireless radio ' + w.sku + ' licenseSku ' + w.licenseSku + ' missing');
    }
  });

  // 5E-12. Turnkey Camera Mounts, Brand-Isolated Server Options (Streamvault vs Husky vs OEM), Rack Dress, DIN PSUs & Expanded License Tiers
  // (a) 100% Camera OEM Mount, Junction/Pendant & Edge Storage Coverage (0 rack-shelf bleed)
  assert(Array.isArray(CAMERA_ACCESSORIES_DATABASE) && CAMERA_ACCESSORIES_DATABASE.length >= 34, 'CAMERA_ACCESSORIES_DATABASE must contain >=34 OEM mounts & edge accessories');
  CatalogRegistry.physical_security.cameras.forEach(cam => {
    assert(Array.isArray(cam.compatibleMounts) && cam.compatibleMounts.length >= 2, 'Camera ' + cam.sku + ' missing OEM compatibleMounts');
    assert(Array.isArray(cam.compatibleAccessories) && cam.compatibleAccessories.length >= 1, 'Camera ' + cam.sku + ' missing compatibleAccessories');
    [...cam.compatibleMounts, ...cam.compatibleAccessories, ...(cam.featureLicenses || [])].forEach(aSku => {
      assert(Boolean(CatalogRegistry.get(aSku) || FEATURE_LICENSE_CATALOG[aSku]), 'Camera ' + cam.sku + ' references missing accessory/license ' + aSku);
    });
    const camMounts = getCompatibleMountsForBomItem({ role: 'Camera', category: 'camera', sku: cam.sku, vendor: cam.vendor }, cam).map(m => m.sku);
    assert(camMounts.length === cam.compatibleMounts.length && !camMounts.includes('UACC-Rack-Shelf-SD'), 'Camera ' + cam.sku + ' mount dropdown must only contain OEM camera brackets');
  });
  const accPoolTest = getAllCatalogAccessoriesPool();
  assert(Array.isArray(accPoolTest) && accPoolTest.length >= 150, 'getAllCatalogAccessoriesPool() must execute cleanly and return >=150 accessories');

  // (b) 100% Server & Workstation Option Coverage + Strict Streamvault vs Milestone Husky vs OEM Brand Isolation
  const allCompute = [...CatalogRegistry.compute_storage.servers, ...CatalogRegistry.compute_storage.workstations];
  allCompute.forEach(srv => {
    assert(Array.isArray(srv.compatibleAccessories) && srv.compatibleAccessories.length >= 1, 'Server/Workstation ' + srv.sku + ' must have verified compatibleAccessories');
    srv.compatibleAccessories.forEach(acc => {
      const aSku = typeof acc === 'object' ? acc.sku : acc;
      assert(Boolean(CatalogRegistry.get(aSku)), 'Server/Workstation ' + srv.sku + ' option ' + aSku + ' missing from CatalogRegistry');
      if (srv.vendor === 'Genetec') {
        assert(!/^(HEMS-|HIVO-|HGW|HXA|HXE|HUSKY-|DELL-|BD505A|P52341|SFT-|BCD-)/i.test(aSku), 'Genetec Streamvault ' + srv.sku + ' contaminated with non-Streamvault SKU ' + aSku);
      } else if (srv.vendor === 'Milestone Systems') {
        assert(!/^(SV-|SVA-|SVR-|SVW-|DELL-|BD505A|P52341|SFT-|BCD-)/i.test(aSku), 'Milestone Husky ' + srv.sku + ' contaminated with non-Husky SKU ' + aSku);
      } else {
        assert(!/^(SV-|SVA-|SVR-|SVW-|HEMS-|HIVO-|HGW|HXA|HXE|HUSKY-)/i.test(aSku), 'OEM server ' + srv.sku + ' (' + srv.vendor + ') contaminated with Streamvault/Husky SKU ' + aSku);
      }
    });
  });

  // (c) Access Control Batteries/Modules, Rack Dress, Wireless Mounts & Media Converter DIN PSUs
  ['BT126', 'BT1212', 'AL1024ULXB2', 'ACM8', 'PD8UL', 'LSP-C8', 'LSP-D8P', 'MR50-S3', '5006PGGMN-25', 'MID-SUB-100',
   'WMPFSE', 'WMP1E', 'CMPHHF1', 'AR8136BLK', 'ACF501', 'SRFANROOF', 'CPI-30130-719', 'CPI-40153-019', 'CAGENUT-M6-50',
   '9EM-00653', '9EA-01288', 'R18-06466', 'R18-06498', '359-07120'].forEach(reqSku => {
    assert(Boolean(CatalogRegistry.get(reqSku)), 'Required turnkey accessory/license SKU ' + reqSku + ' missing from CatalogRegistry');
  });
  RACKS_MOUNTS_DATABASE.filter(r => r.type === 'equipment_rack' || r.type === 'security_cabinet').forEach(rk => {
    assert(Array.isArray(rk.compatibleAccessories) && rk.compatibleAccessories.length >= 2, 'Rack/Enclosure ' + rk.sku + ' missing compatibleAccessories');
    rk.compatibleAccessories.forEach(aSku => assert(Boolean(CatalogRegistry.get(aSku)), 'Rack/Enclosure ' + rk.sku + ' accessory ' + aSku + ' missing'));
  });
  const amgPoEMc = MEDIA_POE_DATABASE.find(m => m.sku === 'AMG250-1GAT-1S-P30');
  assert(amgPoEMc && amgPoEMc.psuSku === 'AMGPSU-I48-P60' && amgPoEMc.compatibleAccessories.includes('AMGPSU-I48-P60'), 'AMG250-1GAT-1S-P30 must link AMGPSU-I48-P60 DIN PSU');

  // (d) New Subscription Tiers: Juniper SRX Threat/ATP, Cisco DNA Essentials, Meraki MS390 Adv Switch & UniFi CyberSecure
  applyManagementSubscription(srxBom.instanceId, 'srx_standard_sec', '3YR');
  const srxThreat = projectBOM.find(ch => ch.parentInstanceId === srxBom.instanceId && ch.role === 'Security License');
  assert(srxThreat && srxThreat.sku === 'S-SRX345-A1-3' && srxThreat.msrp > 0, 'SRX345 srx_standard_sec 3YR must resolve to S-SRX345-A1-3, got ' + (srxThreat ? srxThreat.sku : 'none'));
  applyManagementSubscription(srxBom.instanceId, 'srx_adv_atp', '5YR');
  const srxAtp = projectBOM.find(ch => ch.parentInstanceId === srxBom.instanceId && ch.role === 'Security License');
  assert(srxAtp && srxAtp.sku === 'S-SRX345-P1-5' && srxAtp.msrp > srxThreat.msrp, 'SRX345 srx_adv_atp 5YR must resolve to S-SRX345-P1-5');

  applyManagementSubscription(c9350Bom.instanceId, 'catalyst_essentials', '3YR');
  const c9350Ess = projectBOM.find(ch => ch.parentInstanceId === c9350Bom.instanceId && ch.role === 'Mgmt License');
  assert(c9350Ess && c9350Ess.sku === 'C9350-DNA-E-48-3Y' && c9350Ess.msrp < 1000, 'C9350-48P catalyst_essentials 3YR must resolve to C9350-DNA-E-48-3Y (<$1,000), got ' + (c9350Ess ? c9350Ess.sku + ' $' + c9350Ess.msrp : 'none'));

  addToProjectBOM('MS390-24P-HW', 'IDF-1 • Rack-1', 1, true);
  const ms390Bom = projectBOM.find(i => !i.parentInstanceId && i.sku === 'MS390-24P-HW');
  assert(Boolean(getApplicableMgmtProfilesForDevice(ms390Bom).adv_switch), 'MS390-24P-HW must offer Meraki adv_switch Adaptive Policy profile');
  assert(!getApplicableMgmtProfilesForDevice(ms450Bom).adv_switch, 'Non-Adaptive-Policy MS450-12-HW must NOT offer adv_switch profile');
  applyManagementSubscription(ms390Bom.instanceId, 'adv_switch', '3YR');
  const ms390Adv = projectBOM.find(ch => ch.parentInstanceId === ms390Bom.instanceId && ch.role === 'Mgmt License');
  assert(ms390Adv && ms390Adv.sku === 'LIC-MS390-24A-3YR' && ms390Adv.msrp === 2030, 'MS390-24P-HW adv_switch 3YR must resolve to LIC-MS390-24A-3YR ($2,030)');

  addFirewallToBOM('EFG', 'MDF • Rack-1', 1, true);
  const efgBom = projectBOM.find(i => !i.parentInstanceId && i.sku === 'EFG');
  assert(!projectBOM.some(ch => ch.parentInstanceId === efgBom.instanceId && ch.role === 'Security License'), 'UniFi EFG must default to $0 free_central on add');
  applyManagementSubscription(efgBom.instanceId, 'cybersecure', '3YR');
  const efgCyber = projectBOM.find(ch => ch.parentInstanceId === efgBom.instanceId && ch.role === 'Security License');
  assert(efgCyber && efgCyber.sku === 'U-CYBERSECURE-ENT-3Y' && efgCyber.msrp === 1497, 'UniFi EFG cybersecure 3YR must resolve to U-CYBERSECURE-ENT-3Y ($1,497)');
`, ctx);

// 5F. Live Changelog Parser, Unread Version Badge Dot & What's New Modal Verification
(async () => {
  const appDom = new Map();
  appDom.set('appVersionBadge', makeEl('appVersionBadge', 'button'));
  appDom.set('changelogModal', makeEl('changelogModal', 'div'));
  appDom.set('changelogVersionTimeline', makeEl('changelogVersionTimeline', 'div'));
  appDom.set('changelogFeedContainer', makeEl('changelogFeedContainer', 'div'));
  appDom.set('changelogMatchCountBadge', makeEl('changelogMatchCountBadge', 'span'));
  appDom.set('changelogSearchClearBtn', makeEl('changelogSearchClearBtn', 'button'));
  const lsStore = new Map();
  const appSandbox = {
    console,
    Math,
    Date,
    JSON,
    Set,
    Map,
    Array,
    Object,
    Number,
    String,
    Boolean,
    RegExp,
    Promise,
    encodeURIComponent,
    decodeURIComponent,
    setTimeout: (fn) => { if (typeof fn === 'function') fn(); return 0; },
    clearTimeout: () => {},
    localStorage: {
      getItem: (k) => (lsStore.has(k) ? lsStore.get(k) : null),
      setItem: (k, v) => lsStore.set(k, String(v)),
      removeItem: (k) => lsStore.delete(k)
    },
    location: { hostname: 'staging.oss.azurestaticapps.net', protocol: 'https:' },
    fetch: async () => ({ ok: true, text: async () => changelogMd }),
    document: {
      readyState: 'loading',
      body: makeEl('body', 'body'),
      getElementById: (id) => appDom.get(id) || makeEl(id, 'div'),
      createElement: (tag) => makeEl('', tag),
      querySelector: () => null,
      querySelectorAll: () => [],
      addEventListener: () => {}
    }
  };
  appSandbox.window = appSandbox;
  appSandbox.globalThis = appSandbox;
  const appCtx = vm.createContext(appSandbox);
  for (const coreRel of ['js/core/namespace.js', 'js/core/ui_resizers.js', 'js/core/app.js', 'js/core/changelog.js']) {
    if (existsRel(coreRel)) {
      vm.runInContext(readUtf8(coreRel), appCtx, { filename: coreRel });
    }
  }

  // Unseen version must display pulsing cyan indicator dot on #appVersionBadge
  appCtx.renderVersionBadge();
  assert(appDom.get('appVersionBadge').innerHTML.includes('bg-cyan-400'), 'Unseen version must render pulsing cyan notification dot on #appVersionBadge');

  const parsedChangelog = appCtx.parseChangelogMarkdown(changelogMd);
  assert(Array.isArray(parsedChangelog) && parsedChangelog.length >= 45, `Expected >= 45 parsed changelog releases, got ${parsedChangelog?.length}`);
  assert.strictEqual(parsedChangelog[0].version, expectedVersion, `Top changelog release (${parsedChangelog[0].version}) must match VERSION.json (${expectedVersion})`);
  assert.strictEqual(parsedChangelog[0].isCurrent, true, 'Top changelog release must be flagged isCurrent === true');

  const wildcardHtml = appCtx.formatChangelogInlineHTML('Supports `USW-*` and `C6A-SLIM-*` SKUs');
  assert(wildcardHtml.includes('>USW-*</code>') && wildcardHtml.includes('>C6A-SLIM-*</code>'), 'Inline code wildcard asterisks must not be mangled into <em> tags');

  // Opening modal must mark version seen, clear unread dot, unhide modal, and render release cards
  await appCtx.openChangelogModal();
  assert.strictEqual(lsStore.get('oss_last_seen_changelog_version'), expectedVersion, 'openChangelogModal must store seen version in localStorage');
  assert(!appDom.get('appVersionBadge').innerHTML.includes('bg-cyan-400'), 'Opening changelog modal must clear unread dot on #appVersionBadge');
  assert(!appDom.get('changelogModal').classList.contains('hidden'), 'openChangelogModal must unhide #changelogModal');
  assert(appDom.get('changelogFeedContainer').innerHTML.includes(`v${expectedVersion}`), 'Changelog feed must render active version release card');

  appCtx.setChangelogSearchQuery('StackPower');
  assert(appDom.get('changelogFeedContainer').innerHTML.includes('0.11.0-beta.6'), 'Changelog live search for "StackPower" must match v0.11.0-beta.6');

  appCtx.closeChangelogModal();
  assert(appDom.get('changelogModal').classList.contains('hidden'), 'closeChangelogModal must hide #changelogModal');

  console.log('✓ [5/5] Engineering Regression Suite Passed: Stacking, StackPower, 48P Sandwich, 24P Offset, PSU PoE Matrix, Swap & Changelog Modal verified.');
  console.log('==================================================================');
  console.log('ALL PRE-DEPLOY CHECKS PASSED');
  console.log('==================================================================');
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
