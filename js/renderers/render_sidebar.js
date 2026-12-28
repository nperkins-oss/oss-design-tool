// ==========================================
// Global SubCategory Controller for Networking Accessories
if (typeof window.setAccSubCategory !== "function") {
  window.setAccSubCategory = function(catId) {
    if (typeof selectedAccSubCategory !== "undefined") selectedAccSubCategory = catId;
    window.selectedAccSubCategory = catId;
    if (typeof buildCalculatorStrip === "function") buildCalculatorStrip();
    if (typeof buildSidebarFilters === "function") buildSidebarFilters();
    if (typeof runActiveFilter === "function") runActiveFilter();
  };
}

function getCurrentDataset() {
  if (typeof currentMode === "undefined") return [];
  if (typeof CatalogRegistry !== "undefined" && typeof CatalogRegistry.getDatasetForMode === "function") {
    return CatalogRegistry.getDatasetForMode(currentMode);
  }
  if (currentMode === "access") {
    return (typeof SWITCH_DATABASE !== "undefined") ? SWITCH_DATABASE.filter(s => s.role === "Access") : [];
  } else if (currentMode === "backbone") {
    return (typeof SWITCH_DATABASE !== "undefined") ? SWITCH_DATABASE.filter(s => s.role === "Core" || s.role === "Aggregation") : [];
  } else if (currentMode === "firewalls") {
    return (typeof FIREWALL_DATABASE !== "undefined") ? FIREWALL_DATABASE : [];
  } else if (currentMode === "optics") {
    return (typeof OPTICS_LIST !== "undefined") ? OPTICS_LIST : [];
  } else if (currentMode === "wireless") {
    return (typeof WIRELESS_DATABASE !== "undefined") ? WIRELESS_DATABASE : [];
  } else if (currentMode === "accessories") {
    return (typeof NETWORKING_ACCESSORIES !== "undefined") ? NETWORKING_ACCESSORIES : (typeof ACCESSORY_DATABASE !== "undefined" ? ACCESSORY_DATABASE : []);
  } else if (currentMode === "enclosures") {
    return (typeof ENCLOSURES_DATABASE !== "undefined") ? ENCLOSURES_DATABASE : [];
  } else if (currentMode === "pdus") {
    return (typeof PDUS_DATABASE !== "undefined") ? PDUS_DATABASE : [];
  } else if (currentMode === "ups") {
    return (typeof UPS_DATABASE !== "undefined") ? UPS_DATABASE : [];
  } else if (currentMode === "power_cords") {
    return (typeof POWER_CORDS_DATABASE !== "undefined") ? POWER_CORDS_DATABASE : [];
  }
  return [];
}

function getActiveBaseFilteredCatalog() {
  return getCurrentDataset();
}

function buildSidebarFilters() {
  const container = document.getElementById("dynamicSidebarContent") || document.getElementById("sidebarFilters");
  if (!container) return;

  const baseSet = getActiveBaseFilteredCatalog();

  if (currentMode === "access" || currentMode === "backbone") {
    buildSwitchSidebar(container, baseSet);
  } else if (currentMode === "firewalls") {
    buildFirewallSidebar(container, baseSet);
  } else if (currentMode === "optics") {
    buildOpticsSidebar(container, baseSet);
  } else if (currentMode === "wireless") {
    buildWirelessSidebar(container, baseSet);
  } else if (currentMode === "accessories") {
    buildAccessoriesSidebar(container, baseSet);
  } else if (currentMode === "racks") {
    buildRacksSidebar(container, baseSet);
  } else if (currentMode === "enclosures") {
    buildEnclosuresSidebar(container, baseSet);
  } else if (currentMode === "ups") {
    buildUpsSidebar(container, baseSet);
  } else if (currentMode === "pdus") {
    buildPdusSidebar(container, baseSet);
  } else if (currentMode === "power_cords") {
    buildPowerCordsSidebar(container, baseSet);
  } else if (currentMode === "cabling") {
    buildCablingSidebar(container, baseSet);
  } else if (currentMode === "pathways") {
    buildPathwaysSidebar(container, baseSet);
  } else if (currentMode === "cameras") {
    buildCamerasSidebar(container, baseSet);
  } else if (currentMode === "access_control") {
    buildAccessControlSidebar(container, baseSet);
  } else if (currentMode === "power_enclosures") {
    buildEnclosuresSidebar(container, baseSet);
  } else if (currentMode === "servers" || currentMode === "storage" || currentMode === "workstations") {
    buildServersSidebar(container, baseSet);
  } else {
    buildDomainPlaceholderSidebar(container, currentMode);
  }

  safeCreateIcons(container);
}

function buildSwitchSidebar(container, baseSet) {
  const vendors = ["UniFi", "Ruckus", "Meraki", "Cisco", "Juniper", "AMG", "Allied Telesis"];
  const portCategories = [
    { label: "48-Port Density", val: 48 },
    { label: "24-Port Density", val: 24 },
    { label: "16-Port Density", val: 16 },
    { label: "Compact / DIN (8-12)", val: 8 }
  ];
  const poeClasses = [
    { id: "af", label: "PoE (802.3af - 15.4W)" },
    { id: "at", label: "PoE+ (802.3at - 30W)" },
    { id: "bt60", label: "PoE++ (802.3bt Type 3 - 60W)" },
    { id: "bt90", label: "PoE++ (802.3bt Type 4 - 90W)" }
  ];

  const formFactors = [
    { id: "rackmount", label: "19\" Rackmount (1U/2U)" },
    { id: "desktop", label: "0U Compact / Wall" },
    { id: "outdoor", label: "Outdoor Weatherproof" },
    { id: "din", label: "DIN-Rail Industrial" }
  ];

  const totalCams = (typeof calculatePoETarget === "function") ? calculatePoETarget().totalCameras : 0;

  container.innerHTML = `
    <div class="space-y-4 text-xs">
      ${currentMode === "access" && totalCams > 0 ? `
        <div class="p-2.5 rounded-xl bg-amber-950/30 border border-amber-500/40 space-y-1.5">
          <label class="flex items-center gap-2 text-xs font-bold text-amber-300 cursor-pointer">
            <input type="checkbox" ${(typeof requireDemandFit !== "undefined" && requireDemandFit) ? 'checked' : ''} onchange="requireDemandFit = this.checked; runActiveFilter();" class="rounded border-amber-600 bg-slate-950 text-amber-500" />
            <span>Only Show Capable Switches</span>
          </label>
          <p class="text-[10px] text-slate-400 leading-tight">Filters out switches that cannot fulfill ${totalCams} ports or required PoE wattage.</p>
        </div>
      ` : ''}

      <!-- Vendors -->
      <div>
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Manufacturer</span>
        <div class="space-y-1">
          ${vendors.map(v => {
            const isChecked = (typeof selectedVendors !== "undefined" && selectedVendors.includes(v));
            const count = baseSet.filter(s => s.vendor === v).length;
            return `
              <label class="flex items-center justify-between text-slate-300 hover:text-white cursor-pointer py-0.5 select-none">
                <div class="flex items-center gap-2">
                  <input type="checkbox" onchange="toggleFilterItem('vendor', '${v}')" ${isChecked ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-brand-500 focus:ring-0">
                  <span>${v}</span>
                </div>
                <span class="text-[10px] font-mono text-slate-500">${count}</span>
              </label>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Port Densities -->
      <div class="pt-3 border-t border-slate-800">
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Port Density</span>
        <div class="grid grid-cols-2 gap-1 text-xs">
          ${portCategories.map(p => {
            const isChecked = (typeof selectedPortCounts !== "undefined" && selectedPortCounts.includes(p.val));
            const count = baseSet.filter(s => (typeof checkSwitchPortCategory === "function") ? checkSwitchPortCategory(s, [p.val]) : s.ports === p.val).length;
            return `
              <label class="flex items-center gap-1.5 p-1.5 rounded-lg bg-slate-950/60 border border-slate-800 hover:border-slate-700 cursor-pointer select-none">
                <input type="checkbox" onchange="toggleFilterItem('ports', ${p.val})" ${isChecked ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-brand-500 focus:ring-0">
                <span class="font-mono text-slate-300 text-[11px]">${p.label.replace(' Density', '')}</span>
              </label>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Form Factor & Enclosure -->
      <div class="pt-3 border-t border-slate-800">
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Form Factor & Mounting</span>
        <div class="space-y-1">
          ${formFactors.map(f => {
            const isChecked = (typeof selectedFormFactors !== "undefined" && selectedFormFactors.includes(f.id));
            const count = baseSet.filter(s => (typeof checkSwitchFormFactor === "function") ? checkSwitchFormFactor(s, [f.id]) : true).length;
            return `
              <label class="flex items-center justify-between text-slate-300 hover:text-white cursor-pointer py-0.5 select-none">
                <div class="flex items-center gap-2">
                  <input type="checkbox" onchange="toggleFilterItem('formFactor', '${f.id}')" ${isChecked ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-brand-500 focus:ring-0">
                  <span>${f.label}</span>
                </div>
                <span class="text-[10px] font-mono text-slate-500">${count}</span>
              </label>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Uplink Speeds -->
      <div class="pt-3 border-t border-slate-800">
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Uplink Speed</span>
        <div class="grid grid-cols-3 gap-1 font-mono font-semibold">
          ${['all', '10G', '25G', '40G', '100G', '1G'].map(spd => `
            <button onclick="setUplinkSpeedFilter('${spd}')" class="py-1 px-1.5 rounded-lg border text-center text-[11px] transition-all ${(typeof selectedUplinkSpeed !== "undefined" && selectedUplinkSpeed === spd) ? 'bg-indigo-600 border-indigo-500 text-white shadow-sm' : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-white'}">
              ${spd === 'all' ? 'All' : spd}
            </button>
          `).join('')}
        </div>
      </div>

      <!-- Management & Switching Architecture -->
      <div class="pt-3 border-t border-slate-800">
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Management Architecture</span>
        <div class="grid grid-cols-3 gap-1 font-semibold">
          ${[
            { id: "l3", label: "Layer 3", sub: "Routing" },
            { id: "l2", label: "Layer 2", sub: "Managed" },
            { id: "unmanaged", label: "Unmanaged", sub: "Air-Gapped" }
          ].map(lay => {
            const isSel = typeof selectedSwitchLayers !== "undefined" && selectedSwitchLayers.includes(lay.id);
            const count = baseSet.filter(s => (typeof getSwitchManagementLayer === "function") && getSwitchManagementLayer(s) === lay.id).length;
            return `
              <button onclick="toggleFilterItem('switchLayer', '${lay.id}')" class="py-1 px-1 rounded-lg border text-center transition-all ${isSel ? 'bg-indigo-600 border-indigo-500 text-white font-bold shadow-sm' : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-white'}">
                <span class="block text-[11px] leading-tight">${lay.label}</span>
                <span class="block text-[9px] opacity-75">${count}</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <!-- PoE Capabilities -->
      <div class="pt-3 border-t border-slate-800">
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">PoE Standards</span>
        <div class="space-y-1">
          ${poeClasses.map(c => {
            const isChecked = (typeof selectedPoEClasses !== "undefined" && selectedPoEClasses.includes(c.id));
            return `
              <label class="flex items-center justify-between text-slate-300 hover:text-white cursor-pointer py-0.5 select-none">
                <div class="flex items-center gap-2">
                  <input type="checkbox" onchange="toggleFilterItem('poeClass', '${c.id}')" ${isChecked ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-brand-500 focus:ring-0">
                  <span>${c.label}</span>
                </div>
              </label>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Hardware Constraints -->
      <div class="pt-3 border-t border-slate-800">
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Hardware Constraints</span>
        <div class="space-y-1 text-slate-300">
          <label class="flex items-center justify-between hover:text-white cursor-pointer py-0.5 select-none">
            <div class="flex items-center gap-2">
              <input type="checkbox" onchange="requireDemandFit = this.checked; runActiveFilter();" ${(typeof requireDemandFit !== "undefined" && requireDemandFit) ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-brand-500 focus:ring-0">
              <span class="text-amber-300 font-medium">Meet PoE & Port Demand</span>
            </div>
          </label>
          <label class="flex items-center justify-between hover:text-white cursor-pointer py-0.5 select-none">
            <div class="flex items-center gap-2">
              <input type="checkbox" onchange="requireLayer3 = this.checked; runActiveFilter();" ${(typeof requireLayer3 !== "undefined" && requireLayer3) ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-brand-500 focus:ring-0">
              <span class="text-indigo-300 font-medium">Layer 3 (Inter-VLAN Routing)</span>
            </div>
          </label>
          <label class="flex items-center justify-between hover:text-white cursor-pointer py-0.5 select-none">
            <div class="flex items-center gap-2">
              <input type="checkbox" onchange="requireFanless = this.checked; runActiveFilter();" ${(typeof requireFanless !== "undefined" && requireFanless) ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-brand-500 focus:ring-0">
              <span class="text-teal-300 font-medium">Fanless / Silent (0 dB)</span>
            </div>
          </label>
          <label class="flex items-center justify-between hover:text-white cursor-pointer py-0.5 select-none">
            <div class="flex items-center gap-2">
              <input type="checkbox" onchange="requirePoEPowered = this.checked; runActiveFilter();" ${(typeof requirePoEPowered !== "undefined" && requirePoEPowered) ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-brand-500 focus:ring-0">
              <span>PoE-Powered In (Passthrough)</span>
            </div>
          </label>
          <label class="flex items-center justify-between hover:text-white cursor-pointer py-0.5 select-none">
            <div class="flex items-center gap-2">
              <input type="checkbox" onchange="requireDcPower = this.checked; runActiveFilter();" ${(typeof requireDcPower !== "undefined" && requireDcPower) ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-brand-500 focus:ring-0">
              <span>DC Terminal Power (12-48V)</span>
            </div>
          </label>
          <label class="flex items-center justify-between hover:text-white cursor-pointer py-0.5 select-none">
            <div class="flex items-center gap-2">
              <input type="checkbox" onchange="requireMultiGig = this.checked; runActiveFilter();" ${(typeof requireMultiGig !== "undefined" && requireMultiGig) ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-brand-500 focus:ring-0">
              <span>Multi-Gigabit (2.5G/5G/10G)</span>
            </div>
          </label>
          <label class="flex items-center justify-between hover:text-white cursor-pointer py-0.5 select-none">
            <div class="flex items-center gap-2">
              <input type="checkbox" onchange="requireShallowDepth = this.checked; runActiveFilter();" ${(typeof requireShallowDepth !== "undefined" && requireShallowDepth) ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-brand-500 focus:ring-0">
              <span>Shallow Depth (&le;12")</span>
            </div>
          </label>
          <label class="flex items-center justify-between hover:text-white cursor-pointer py-0.5 select-none">
            <div class="flex items-center gap-2">
              <input type="checkbox" onchange="requireStacking = this.checked; runActiveFilter();" ${(typeof requireStacking !== "undefined" && requireStacking) ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-brand-500 focus:ring-0">
              <span>Hardware Stacking</span>
            </div>
          </label>
          <label class="flex items-center justify-between hover:text-white cursor-pointer py-0.5 select-none">
            <div class="flex items-center gap-2">
              <input type="checkbox" onchange="requireDualPsu = this.checked; runActiveFilter();" ${(typeof requireDualPsu !== "undefined" && requireDualPsu) ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-brand-500 focus:ring-0">
              <span>Dual / Redundant PSUs</span>
            </div>
          </label>
          <label class="flex items-center justify-between hover:text-white cursor-pointer py-0.5 select-none">
            <div class="flex items-center gap-2">
              <input type="checkbox" onchange="if (typeof requireModularUplink !== 'undefined') requireModularUplink = this.checked; window.requireModularUplink = this.checked; runActiveFilter();" ${(typeof requireModularUplink !== 'undefined' && requireModularUplink) || (typeof window.requireModularUplink !== 'undefined' && window.requireModularUplink) ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-brand-500 focus:ring-0">
              <span>Modular Uplink Bays (Swappable Sleds)</span>
            </div>
          </label>
          <label class="flex items-center justify-between hover:text-white cursor-pointer py-0.5 select-none">
            <div class="flex items-center gap-2">
              <input type="checkbox" onchange="requireDinMount = this.checked; runActiveFilter();" ${(typeof requireDinMount !== "undefined" && requireDinMount) ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-brand-500 focus:ring-0">
              <span>DIN-Rail Mounting</span>
            </div>
          </label>
          <label class="flex items-center justify-between hover:text-white cursor-pointer py-0.5 select-none">
            <div class="flex items-center gap-2">
              <input type="checkbox" onchange="requirePerpetualPoE = this.checked; runActiveFilter();" ${(typeof requirePerpetualPoE !== "undefined" && requirePerpetualPoE) ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-brand-500 focus:ring-0">
              <span>Continuous / Perpetual PoE</span>
            </div>
          </label>
          <label class="flex items-center justify-between hover:text-white cursor-pointer py-0.5 select-none">
            <div class="flex items-center gap-2">
              <input type="checkbox" onchange="requireTAA = this.checked; runActiveFilter();" ${(typeof requireTAA !== "undefined" && requireTAA) ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-brand-500 focus:ring-0">
              <span>TAA / NDAA Compliant</span>
            </div>
          </label>
          <label class="flex items-center justify-between hover:text-white cursor-pointer py-0.5 select-none">
            <div class="flex items-center gap-2">
              <input type="checkbox" onchange="requireSubstation = this.checked; runActiveFilter();" ${(typeof requireSubstation !== "undefined" && requireSubstation) ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-brand-500 focus:ring-0">
              <span>Substation Certified (IEC 61850)</span>
            </div>
          </label>
          <label class="flex items-center justify-between hover:text-white cursor-pointer py-0.5 select-none">
            <div class="flex items-center gap-2">
              <input type="checkbox" onchange="requireIndustrialHardened = this.checked; runActiveFilter();" ${(typeof requireIndustrialHardened !== "undefined" && requireIndustrialHardened) ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-amber-400 focus:ring-0">
              <span class="text-amber-300 font-medium">Industrial Hardened (-40°C to +75°C)</span>
            </div>
          </label>
          <label class="flex items-center justify-between hover:text-white cursor-pointer py-0.5 select-none">
            <div class="flex items-center gap-2">
              <input type="checkbox" onchange="requirePoEBt90 = this.checked; runActiveFilter();" ${(typeof requirePoEBt90 !== "undefined" && requirePoEBt90) ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-rose-400 focus:ring-0">
              <span class="text-rose-300 font-medium">90W 802.3bt Type 4 / PoH</span>
            </div>
          </label>
        </div>
      </div>
    </div>
  `;
}

function buildFirewallSidebar(container, baseSet) {
  const fwVendors = [...new Set(baseSet.map(f => (f.vendor || '').trim()).filter(Boolean))];
  const fwCategories = [...new Set(baseSet.map(f => (f.category || '').toLowerCase().trim()).filter(Boolean))];

  const categoryLabels = {
    firewall: "Next-Gen Firewall / UTM",
    gateway: "Security Gateway",
    sdwan_edge: "SD-WAN / Branch Edge",
    cellular: "LTE / 5G Failover",
    specialty: "Specialty / GPS Clock"
  };

  container.innerHTML = `
    <div class="space-y-4 text-xs">
      <div>
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Manufacturer</span>
        <div class="space-y-1">
          ${fwVendors.map(v => {
            const isChecked = (typeof selectedFwVendors !== "undefined" && selectedFwVendors.includes(v));
            const count = baseSet.filter(f => (f.vendor || '').trim() === v).length;
            return `
              <label class="flex items-center justify-between text-slate-300 hover:text-white cursor-pointer py-0.5 select-none">
                <div class="flex items-center gap-2">
                  <input type="checkbox" onchange="toggleFilterItem('fwVendor', '${v}')" ${isChecked ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-rose-500 focus:ring-0">
                  <span>${v}</span>
                </div>
                <span class="text-[10px] font-mono text-slate-500">${count}</span>
              </label>
            `;
          }).join('')}
        </div>
      </div>

      <div class="pt-3 border-t border-slate-800">
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Appliance Category</span>
        <div class="space-y-1">
          ${fwCategories.map(c => {
            const isChecked = (typeof selectedFwCategories !== "undefined" && selectedFwCategories.includes(c));
            const count = baseSet.filter(f => (f.category || '').toLowerCase().trim() === c).length;
            return `
              <label class="flex items-center justify-between text-slate-300 hover:text-white cursor-pointer py-0.5 select-none">
                <div class="flex items-center gap-2">
                  <input type="checkbox" onchange="toggleFilterItem('fwCategory', '${c}')" ${isChecked ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-rose-500 focus:ring-0">
                  <span>${categoryLabels[c] || c.replace('_', ' ')}</span>
                </div>
                <span class="text-[10px] font-mono text-slate-500">${count}</span>
              </label>
            `;
          }).join('')}
        </div>
      </div>

      <div class="pt-3 border-t border-slate-800">
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Hardware Constraints & Features</span>
        <div class="space-y-1 text-slate-300">
          <label class="flex items-center justify-between hover:text-white cursor-pointer py-0.5 select-none">
            <div class="flex items-center gap-2">
              <input type="checkbox" onchange="requireFwRackmount = this.checked; runActiveFilter();" ${(typeof requireFwRackmount !== "undefined" && requireFwRackmount) ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-rose-500 focus:ring-0">
              <span>1U 19" Rackmount</span>
            </div>
          </label>
          <label class="flex items-center justify-between hover:text-white cursor-pointer py-0.5 select-none">
            <div class="flex items-center gap-2">
              <input type="checkbox" onchange="requireFwCellular = this.checked; runActiveFilter();" ${(typeof requireFwCellular !== "undefined" && requireFwCellular) ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-rose-500 focus:ring-0">
              <span>LTE / 5G Failover</span>
            </div>
          </label>
          <label class="flex items-center justify-between hover:text-white cursor-pointer py-0.5 select-none">
            <div class="flex items-center gap-2">
              <input type="checkbox" onchange="requireFwDualPsu = this.checked; runActiveFilter();" ${(typeof requireFwDualPsu !== "undefined" && requireFwDualPsu) ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-rose-500 focus:ring-0">
              <span>Dual Redundant PSUs</span>
            </div>
          </label>
          <label class="flex items-center justify-between hover:text-white cursor-pointer py-0.5 select-none">
            <div class="flex items-center gap-2">
              <input type="checkbox" onchange="requireFw10GWan = this.checked; runActiveFilter();" ${(typeof requireFw10GWan !== "undefined" && requireFw10GWan) ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-rose-500 focus:ring-0">
              <span>10G/25G SFP+ Uplinks</span>
            </div>
          </label>
          <label class="flex items-center justify-between hover:text-white cursor-pointer py-0.5 select-none">
            <div class="flex items-center gap-2">
              <input type="checkbox" onchange="requireFw25GWan = this.checked; runActiveFilter();" ${(typeof requireFw25GWan !== "undefined" && requireFw25GWan) ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-cyan-500 focus:ring-0">
              <span>25G SFP28 Enterprise WAN</span>
            </div>
          </label>
          <label class="flex items-center justify-between hover:text-white cursor-pointer py-0.5 select-none">
            <div class="flex items-center gap-2">
              <input type="checkbox" onchange="requireFwHA = this.checked; runActiveFilter();" ${(typeof requireFwHA !== "undefined" && requireFwHA) ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-indigo-500 focus:ring-0">
              <span>Shadow Mode HA (VRRP)</span>
            </div>
          </label>
          <label class="flex items-center justify-between hover:text-white cursor-pointer py-0.5 select-none">
            <div class="flex items-center gap-2">
              <input type="checkbox" onchange="requireFwStorage = this.checked; runActiveFilter();" ${(typeof requireFwStorage !== "undefined" && requireFwStorage) ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-emerald-500 focus:ring-0">
              <span>Integrated NVR HDD/SSD Bay</span>
            </div>
          </label>
          <label class="flex items-center justify-between hover:text-white cursor-pointer py-0.5 select-none">
            <div class="flex items-center gap-2">
              <input type="checkbox" onchange="requireFwPoePorts = this.checked; runActiveFilter();" ${(typeof requireFwPoePorts !== "undefined" && requireFwPoePorts) ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-rose-500 focus:ring-0">
              <span>Integrated PoE Ports</span>
            </div>
          </label>
        </div>
      </div>
    </div>
  `;
}

function buildOpticsSidebar(container, baseSet) {
  const vendors = [...new Set(baseSet.map(o => (o.vendor || '').trim()).filter(Boolean))];
  const mediums = [...new Set(baseSet.map(o => (o.medium || '').toLowerCase().trim()).filter(Boolean))];
  const speeds = ["1G", "10G", "25G", "40G", "100G"].filter(s => baseSet.some(o => o.speed === s));

  const mediumLabels = {
    dac: "Direct Attach Copper (DAC)",
    stacking: "Hardware Stacking Cable",
    mmf: "Multimode Fiber (MMF / SR)",
    smf: "Single Mode Fiber (SMF / LR)",
    copper: "RJ45 Copper Transceiver"
  };

  container.innerHTML = `
    <div class="space-y-4 text-xs">
      <div>
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Manufacturer</span>
        <div class="space-y-1">
          ${vendors.map(v => {
            const isChecked = (typeof selectedOpticVendors !== "undefined" && selectedOpticVendors.includes(v));
            const count = baseSet.filter(o => o.vendor === v).length;
            return `
              <label class="flex items-center justify-between text-slate-300 hover:text-white cursor-pointer py-0.5 select-none">
                <div class="flex items-center gap-2">
                  <input type="checkbox" onchange="toggleFilterItem('opticVendor', '${v}')" ${isChecked ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-sky-500 focus:ring-0">
                  <span>${v}</span>
                </div>
                <span class="text-[10px] font-mono text-slate-500">${count}</span>
              </label>
            `;
          }).join('')}
        </div>
      </div>

      <div class="pt-3 border-t border-slate-800">
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Medium / Type</span>
        <div class="space-y-1">
          ${mediums.map(m => {
            const isChecked = (typeof selectedOpticMediums !== "undefined" && selectedOpticMediums.includes(m));
            const count = baseSet.filter(o => (o.medium || '').toLowerCase() === m).length;
            return `
              <label class="flex items-center justify-between text-slate-300 hover:text-white cursor-pointer py-0.5 select-none">
                <div class="flex items-center gap-2">
                  <input type="checkbox" onchange="toggleFilterItem('opticMedium', '${m}')" ${isChecked ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-sky-500 focus:ring-0">
                  <span>${mediumLabels[m] || m.toUpperCase()}</span>
                </div>
                <span class="text-[10px] font-mono text-slate-500">${count}</span>
              </label>
            `;
          }).join('')}
        </div>
      </div>

      <div class="pt-3 border-t border-slate-800">
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Line Rate Speed</span>
        <div class="grid grid-cols-3 gap-1 font-mono font-semibold">
          ${speeds.map(s => {
            const isChecked = (typeof selectedOpticSpeeds !== "undefined" && selectedOpticSpeeds.includes(s));
            return `
              <button onclick="toggleFilterItem('opticSpeed', '${s}')" class="py-1 px-1.5 rounded-lg border text-center text-[11px] transition-all ${isChecked ? 'bg-sky-600 border-sky-500 text-white shadow-sm' : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-white'}">
                ${s}
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Reach & Distance -->
      <div class="pt-3 border-t border-slate-800">
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Link Reach / Distance</span>
        <div class="grid grid-cols-2 gap-1 text-[11px] font-medium">
          ${[
            { id: "all", label: "All Reaches" },
            { id: "patch", label: "Patch (≤5m DAC)" },
            { id: "short", label: "Short (≤300m MMF)" },
            { id: "long", label: "Long (10km SMF)" },
            { id: "extended", label: "Extended (≥40km)" }
          ].map(r => `
            <button onclick="selectedOpticReach = '${r.id}'; runActiveFilter();" class="py-1 px-1.5 rounded-lg border text-center transition-all ${(typeof selectedOpticReach !== "undefined" && selectedOpticReach === r.id) ? 'bg-sky-600 border-sky-500 text-white font-bold shadow-sm' : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-white'}">
              ${r.label}
            </button>
          `).join('')}
        </div>
      </div>

      <!-- DAC Cable Length -->
      <div class="pt-3 border-t border-slate-800">
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">DAC / Stacking Length</span>
        <div class="grid grid-cols-3 gap-1 text-[11px] font-medium font-mono">
          ${[
            { id: "all", label: "All Lengths" },
            { id: "0.5m", label: "0.5m (1.6')" },
            { id: "1m", label: "1m (3.3')" },
            { id: "2m", label: "2m (6.6')" },
            { id: "3m", label: "3m (9.8')" },
            { id: "5m", label: "5m (16.4')" }
          ].map(d => `
            <button onclick="selectedDacLength = '${d.id}'; runActiveFilter();" class="py-1 px-1 rounded-lg border text-center transition-all ${(typeof selectedDacLength !== "undefined" && selectedDacLength === d.id) ? 'bg-sky-600 border-sky-500 text-white font-bold shadow-sm' : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-white'}">
              ${d.label}
            </button>
          `).join('')}
        </div>
      </div>

      <div class="pt-3 border-t border-slate-800 space-y-1.5">
        <label class="flex items-center justify-between text-slate-300 hover:text-white cursor-pointer py-0.5 select-none">
          <div class="flex items-center gap-2">
            <input type="checkbox" onchange="requireOpticBiDi = this.checked; runActiveFilter();" ${(typeof requireOpticBiDi !== "undefined" && requireOpticBiDi) ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-purple-500 focus:ring-0">
            <span>BiDi (Simplex LC 1-Strand)</span>
          </div>
        </label>
        <label class="flex items-center justify-between text-slate-300 hover:text-white cursor-pointer py-0.5 select-none">
          <div class="flex items-center gap-2">
            <input type="checkbox" onchange="requireOpticIndustrial = this.checked; runActiveFilter();" ${(typeof requireOpticIndustrial !== "undefined" && requireOpticIndustrial) ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-sky-500 focus:ring-0">
            <span>Industrial Range (-40°C to +85°C)</span>
          </div>
        </label>
      </div>
    </div>
  `;
}

function buildWirelessSidebar(container, baseSet) {
  const vendors = [...new Set(baseSet.map(w => (w.vendor || '').trim()).filter(Boolean))];
  const masters = baseSet.filter(w => (w.topologyRole === "ap" || (w.maxStations || 0) > 1));
  const freqs = ["60", "70", "5", "24", "11"].filter(f => baseSet.some(w => (w.frequency || w.band || '').includes(f)));

  container.innerHTML = `
    <div class="space-y-4 text-xs">
      <div>
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Wireless Manufacturer</span>
        <div class="space-y-1">
          ${vendors.map(v => {
            const isChecked = (typeof selectedWlVendors !== "undefined" && selectedWlVendors.includes(v));
            const count = baseSet.filter(w => (w.vendor || '').trim() === v).length;
            return `
              <label class="flex items-center justify-between text-slate-300 hover:text-white cursor-pointer py-0.5 select-none">
                <div class="flex items-center gap-2">
                  <input type="checkbox" onchange="toggleFilterItem('wlVendor', '${v}')" ${isChecked ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-emerald-500 focus:ring-0">
                  <span>${v}</span>
                </div>
                <span class="text-[10px] font-mono text-slate-500">${count}</span>
              </label>
            `;
          }).join('')}
        </div>
      </div>

      <div class="pt-3 border-t border-slate-800">
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Topology & Role</span>
        <div class="space-y-2 text-xs">
          <select onchange="selectedWlTopologyRole = this.value; runActiveFilter();" class="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-2 py-1.5 text-xs focus:outline-none focus:border-emerald-500">
            <option value="all" ${(typeof selectedWlTopologyRole !== "undefined" && selectedWlTopologyRole === 'all') ? 'selected' : ''}>All Roles (PtP & PtMP)</option>
            <option value="ap" ${(typeof selectedWlTopologyRole !== "undefined" && selectedWlTopologyRole === 'ap') ? 'selected' : ''}>BaseStation AP (Master)</option>
            <option value="ptp" ${(typeof selectedWlTopologyRole !== "undefined" && selectedWlTopologyRole === 'ptp') ? 'selected' : ''}>Point-to-Point (1-to-1)</option>
            <option value="station" ${(typeof selectedWlTopologyRole !== "undefined" && selectedWlTopologyRole === 'station') ? 'selected' : ''}>Subscriber Station Only</option>
          </select>
        </div>
      </div>

      ${masters.length > 0 ? `
        <div class="pt-3 border-t border-slate-800">
          <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Station Compatibility</span>
          <select onchange="selectedCompatibleMasterSku = this.value; runActiveFilter();" class="w-full bg-slate-950 border border-slate-700 text-amber-300 font-semibold rounded-lg px-2 py-1.5 text-xs focus:outline-none focus:border-amber-500">
            <option value="all" ${(typeof selectedCompatibleMasterSku !== "undefined" && selectedCompatibleMasterSku === 'all') ? 'selected' : ''}>All Hardware</option>
            ${masters.map(m => `
              <option value="${m.sku}" ${(typeof selectedCompatibleMasterSku !== "undefined" && selectedCompatibleMasterSku === m.sku) ? 'selected' : ''}>Stations for ${m.model} (${m.sku})</option>
            `).join('')}
          </select>
        </div>
      ` : ''}

      <div class="pt-3 border-t border-slate-800">
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Frequency Band</span>
        <div class="space-y-1">
          ${freqs.map(f => {
            const isChecked = (typeof selectedWlFrequencies !== "undefined" && selectedWlFrequencies.includes(f));
            const count = baseSet.filter(w => (w.frequency || w.band || '').includes(f)).length;
            return `
              <label class="flex items-center justify-between text-slate-300 hover:text-white cursor-pointer py-0.5 select-none">
                <div class="flex items-center gap-2">
                  <input type="checkbox" onchange="toggleFilterItem('wlFreq', '${f}')" ${isChecked ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-emerald-500 focus:ring-0">
                  <span>${f} GHz Band</span>
                </div>
                <span class="text-[10px] font-mono text-slate-500">${count}</span>
              </label>
            `;
          }).join('')}
        </div>
      </div>

      <div class="pt-3 border-t border-slate-800">
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Link Distance Range</span>
        <div class="grid grid-cols-2 gap-1 text-[11px] font-medium">
          ${[
            { id: "all", label: "All Ranges" },
            { id: "short", label: "Short (≤1 km)" },
            { id: "medium", label: "Mid (1-5 km)" },
            { id: "long", label: "Long (>5 km)" }
          ].map(r => `
            <button onclick="selectedWlRangeTier = '${r.id}'; runActiveFilter();" class="py-1 px-1.5 rounded-lg border text-center transition-all ${(typeof selectedWlRangeTier !== "undefined" && selectedWlRangeTier === r.id) ? 'bg-emerald-600 border-emerald-500 text-white font-bold shadow-sm' : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-white'}">
              ${r.label}
            </button>
          `).join('')}
        </div>
      </div>

      <div class="pt-3 border-t border-slate-800 space-y-1.5">
        <label class="flex items-center justify-between text-slate-300 hover:text-white cursor-pointer py-0.5 select-none">
          <div class="flex items-center gap-2">
            <input type="checkbox" onchange="requireWl60GHz = this.checked; runActiveFilter();" ${(typeof requireWl60GHz !== "undefined" && requireWl60GHz) ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-teal-500 focus:ring-0">
            <span>60 GHz High-Capacity (Wave / airFiber)</span>
          </div>
        </label>
        <label class="flex items-center justify-between text-slate-300 hover:text-white cursor-pointer py-0.5 select-none">
          <div class="flex items-center gap-2">
            <input type="checkbox" onchange="requireWlBackup5G = this.checked; runActiveFilter();" ${(typeof requireWlBackup5G !== "undefined" && requireWlBackup5G) ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-emerald-500 focus:ring-0">
            <span>5GHz Integrated Weather Failover</span>
          </div>
        </label>
      </div>
    </div>
  `;
}

function buildAccessoriesSidebar(container, baseSet) {
  const vendors = [...new Set(baseSet.map(a => (a.vendor || '').trim()).filter(Boolean))].sort();
  const subCategories = [
    { id: "all", label: "All Network Accessories" },
    { id: "mounts", label: "Mounts & Brackets" },
    { id: "media_converters", label: "Media Converters & Extenders" },
    { id: "licenses", label: "Licenses & Subscriptions" },
    { id: "modular_uplinks", label: "Modular Uplinks & Expansion" },
    { id: "power_supplies", label: "Modular Power Supplies" },
    { id: "poe_injectors", label: "PoE Midspans & Injectors" },
    { id: "environmental", label: "Environmental Probes & Sensors" }
  ];

  const currentSubCat = typeof selectedAccSubCategory !== "undefined" ? selectedAccSubCategory : "all";

  container.innerHTML = `
    <div class="space-y-4 text-xs">
      <div>
        <span class="text-[10px] font-bold text-indigo-400 uppercase tracking-wider block mb-1.5 flex items-center justify-between">
          <span>Accessory Category</span>
          ${currentSubCat !== 'all' ? `
            <button onclick="setAccSubCategory('all')" class="text-[10px] text-rose-400 hover:text-rose-300 font-semibold lowercase">
              reset
            </button>
          ` : ''}
        </span>
        <div class="space-y-1">
          ${subCategories.map(sc => {
            const isSelected = currentSubCat === sc.id;
            let count = 0;
            if (sc.id === "all") {
              count = baseSet.length;
            } else {
              count = baseSet.filter(a => {
                if (a.subCategory === sc.id) return true;
                if (sc.id === "mounts" && (a.type === "mounting" || a.category === "mounting" || a.type === "rack_kit" || a.type === "wall_bracket" || (a.role && (a.role.toLowerCase().includes("mount") || a.role.toLowerCase().includes("rail"))))) return true;
                if (sc.id === "media_converters" && (a.type === "media_converter" || a.category === "media_converter")) return true;
                if (sc.id === "licenses" && (a.type === "license" || a.category === "licenses" || a.type === "feature_license" || a.type === "cloud_subscription" || (a.role && a.role.toLowerCase().includes("license")))) return true;
                if (sc.id === "modular_uplinks" && (a.type === "modular_uplink" || a.category === "modular_uplinks" || a.type === "network_card" || a.category === "network_card" || (a.role && (a.role.toLowerCase().includes("modular") || a.role.toLowerCase().includes("expansion") || a.role.toLowerCase().includes("network card"))))) return true;
                if (sc.id === "power_supplies" && (a.type === "power_supply" || a.category === "power_supplies" || (a.role && a.role.toLowerCase().includes("power supply")))) return true;
                if (sc.id === "poe_injectors" && (a.type === "poe_injector" || a.type === "poe_splitter" || a.category === "power_injector" || (a.role && a.role.toLowerCase().includes("injector")))) return true;
                if (sc.id === "environmental" && (a.type === "environmental_probe" || a.category === "environmental_sensor" || (a.role && (a.role.toLowerCase().includes("environmental") || a.role.toLowerCase().includes("sensor"))))) return true;
                return false;
              }).length;
            }
            if (count === 0 && sc.id !== "all") return '';
            return `
              <button onclick="setAccSubCategory('${sc.id}')" class="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg border text-left transition-all ${isSelected ? '!bg-indigo-600 !border-indigo-400 !text-white font-bold shadow-md shadow-indigo-950/50 ring-2 ring-indigo-400/60' : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'}">
                <span class="truncate">${sc.label}</span>
                <span class="text-[10px] font-mono shrink-0 ml-1.5 ${isSelected ? '!text-indigo-100 font-bold' : 'text-slate-400'}">${count}</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <div class="pt-3 border-t border-slate-800">
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Manufacturer</span>
        <div class="space-y-1 max-h-48 overflow-y-auto pr-1">
          ${vendors.map(v => {
            const isChecked = (typeof selectedAccVendors !== "undefined" && selectedAccVendors.includes(v));
            const count = baseSet.filter(a => (a.vendor || '').trim() === v).length;
            return `
              <label class="flex items-center justify-between text-slate-300 hover:text-white cursor-pointer py-0.5 select-none">
                <div class="flex items-center gap-2">
                  <input type="checkbox" onchange="toggleFilterItem('accVendor', '${v}')" ${isChecked ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-indigo-500 focus:ring-0">
                  <span class="truncate max-w-[130px]">${v}</span>
                </div>
                <span class="text-[10px] font-mono text-slate-500">${count}</span>
              </label>
            `;
          }).join('')}
        </div>
      </div>

      <div class="pt-3 border-t border-slate-800">
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Mounting Form</span>
        <select onchange="selectedAccMounting = this.value; runActiveFilter();" class="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-2 py-1.5 text-xs focus:outline-none focus:border-indigo-500">
          <option value="all" ${(typeof selectedAccMounting !== "undefined" && selectedAccMounting === 'all') ? 'selected' : ''}>All Mountings</option>
          <option value="Rack" ${(typeof selectedAccMounting !== "undefined" && selectedAccMounting === 'Rack') ? 'selected' : ''}>19" Rackmount (Ears / Tray)</option>
          <option value="DIN" ${(typeof selectedAccMounting !== "undefined" && selectedAccMounting === 'DIN') ? 'selected' : ''}>DIN-Rail Clip</option>
          <option value="Wall" ${(typeof selectedAccMounting !== "undefined" && selectedAccMounting === 'Wall') ? 'selected' : ''}>Wall / Surface Bracket</option>
          <option value="Magnetic" ${(typeof selectedAccMounting !== "undefined" && selectedAccMounting === 'Magnetic') ? 'selected' : ''}>Magnetic Mount</option>
        </select>
      </div>

      <div class="pt-3 border-t border-slate-800">
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Minimum Output Power</span>
        <select onchange="accMinPowerWatts = Number(this.value); runActiveFilter();" class="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-2 py-1.5 text-xs focus:outline-none focus:border-indigo-500">
          <option value="0" ${(typeof accMinPowerWatts !== "undefined" && accMinPowerWatts === 0) ? 'selected' : ''}>Any Capacity</option>
          <option value="30" ${(typeof accMinPowerWatts !== "undefined" && accMinPowerWatts === 30) ? 'selected' : ''}>&ge; 30W (PoE+)</option>
          <option value="60" ${(typeof accMinPowerWatts !== "undefined" && accMinPowerWatts === 60) ? 'selected' : ''}>&ge; 60W (PoE++ / bt)</option>
          <option value="90" ${(typeof accMinPowerWatts !== "undefined" && accMinPowerWatts === 90) ? 'selected' : ''}>&ge; 90W (PoE++ bt Type 4)</option>
          <option value="120" ${(typeof accMinPowerWatts !== "undefined" && accMinPowerWatts === 120) ? 'selected' : ''}>&ge; 120W (High-Power DIN)</option>
          <option value="250" ${(typeof accMinPowerWatts !== "undefined" && accMinPowerWatts === 250) ? 'selected' : ''}>&ge; 250W (Switch PSU)</option>
          <option value="500" ${(typeof accMinPowerWatts !== "undefined" && accMinPowerWatts === 500) ? 'selected' : ''}>&ge; 500W+ (RPS High-Density)</option>
        </select>
      </div>
    </div>
  `;
}

function buildRacksSidebar(container, baseSet) {
  const vendors = [...new Set(baseSet.map(a => (a.vendor || '').trim()).filter(Boolean))];

  container.innerHTML = `
    <div class="space-y-4 text-xs">
      <div>
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Manufacturer</span>
        <div class="space-y-1">
          ${vendors.map(v => {
            const isChecked = (typeof selectedAccVendors !== "undefined" && selectedAccVendors.includes(v));
            const count = baseSet.filter(a => (a.vendor || '').trim() === v).length;
            return `
              <label class="flex items-center justify-between text-slate-300 hover:text-white cursor-pointer py-0.5 select-none">
                <div class="flex items-center gap-2">
                  <input type="checkbox" onchange="toggleFilterItem('accVendor', '${v}')" ${isChecked ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-amber-500 focus:ring-0">
                  <span>${v}</span>
                </div>
                <span class="text-[10px] font-mono text-slate-500">${count}</span>
              </label>
            `;
          }).join('')}
        </div>
      </div>

      <div class="pt-3 border-t border-slate-800">
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Mounting & Form Factor</span>
        <select onchange="selectedAccMounting = this.value; runActiveFilter();" class="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-2 py-1.5 text-xs focus:outline-none focus:border-amber-500">
          <option value="all" ${(typeof selectedAccMounting !== "undefined" && selectedAccMounting === 'all') ? 'selected' : ''}>All Enclosure Types</option>
          <option value="Floor" ${(typeof selectedAccMounting !== "undefined" && selectedAccMounting === 'Floor') ? 'selected' : ''}>Floor-Standing (4-Post / 2-Post)</option>
          <option value="Wall" ${(typeof selectedAccMounting !== "undefined" && selectedAccMounting === 'Wall') ? 'selected' : ''}>Wall-Mount Hinged Cabinet</option>
          <option value="Desktop" ${(typeof selectedAccMounting !== "undefined" && selectedAccMounting === 'Desktop') ? 'selected' : ''}>Tabletop / Desk</option>
          <option value="Pole" ${(typeof selectedAccMounting !== "undefined" && selectedAccMounting === 'Pole') ? 'selected' : ''}>Pole / Outdoor Utility</option>
        </select>
      </div>
    </div>
  `;
}

function buildEnclosuresSidebar(container, baseSet) {
  const vendors = [...new Set(baseSet.map(a => (a.vendor || '').trim()).filter(Boolean))].sort();

  container.innerHTML = `
    <div class="space-y-4 text-xs">
      <div>
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Manufacturer</span>
        <div class="space-y-1">
          ${vendors.map(v => {
            const isChecked = (typeof selectedAccVendors !== "undefined" && selectedAccVendors.includes(v));
            const count = baseSet.filter(a => (a.vendor || '').trim() === v).length;
            return `
              <label class="flex items-center justify-between text-slate-300 hover:text-white cursor-pointer py-0.5 select-none">
                <div class="flex items-center gap-2">
                  <input type="checkbox" onchange="toggleFilterItem('accVendor', '${v}')" ${isChecked ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-amber-500 focus:ring-0">
                  <span>${v}</span>
                </div>
                <span class="text-[10px] font-mono text-slate-500">${count}</span>
              </label>
            `;
          }).join('')}
        </div>
      </div>

      <div class="pt-3 border-t border-slate-800">
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Enclosure Environment</span>
        <select onchange="selectedAccMounting = this.value; runActiveFilter();" class="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-2 py-1.5 text-xs focus:outline-none focus:border-amber-500">
          <option value="all" ${(typeof selectedAccMounting !== "undefined" && selectedAccMounting === 'all') ? 'selected' : ''}>All Enclosure Types</option>
          <option value="Pole" ${(typeof selectedAccMounting !== "undefined" && selectedAccMounting === 'Pole') ? 'selected' : ''}>Outdoor Pole Box (NEMA 4X)</option>
          <option value="Wall" ${(typeof selectedAccMounting !== "undefined" && selectedAccMounting === 'Wall') ? 'selected' : ''}>Wall / Security Cabinet</option>
          <option value="DIN" ${(typeof selectedAccMounting !== "undefined" && selectedAccMounting === 'DIN') ? 'selected' : ''}>DIN Rail Cabinet</option>
        </select>
      </div>
    </div>
  `;
}

function buildUpsSidebar(container, baseSet) {
  const vendors = [...new Set(baseSet.map(a => (a.vendor || '').trim()).filter(Boolean))];

  container.innerHTML = `
    <div class="space-y-4 text-xs">
      <div>
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Manufacturer</span>
        <div class="space-y-1">
          ${vendors.map(v => {
            const isChecked = (typeof selectedAccVendors !== "undefined" && selectedAccVendors.includes(v));
            const count = baseSet.filter(a => (a.vendor || '').trim() === v).length;
            return `
              <label class="flex items-center justify-between text-slate-300 hover:text-white cursor-pointer py-0.5 select-none">
                <div class="flex items-center gap-2">
                  <input type="checkbox" onchange="toggleFilterItem('accVendor', '${v}')" ${isChecked ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-amber-500 focus:ring-0">
                  <span>${v}</span>
                </div>
                <span class="text-[10px] font-mono text-slate-500">${count}</span>
              </label>
            `;
          }).join('')}
        </div>
      </div>

      <div class="pt-3 border-t border-slate-800">
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Hardware Category</span>
        <select onchange="selectedUpsCategory = this.value; runActiveFilter();" class="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-2 py-1.5 text-xs focus:outline-none focus:border-amber-500">
          <option value="all" ${(typeof selectedUpsCategory !== "undefined" && selectedUpsCategory === 'all') ? 'selected' : ''}>All Power Infrastructure</option>
          <option value="ups" ${(typeof selectedUpsCategory !== "undefined" && selectedUpsCategory === 'ups') ? 'selected' : ''}>UPS Systems (Battery Backup)</option>
          <option value="ebp" ${(typeof selectedUpsCategory !== "undefined" && selectedUpsCategory === 'ebp') ? 'selected' : ''}>Extended Battery Packs (EBP)</option>
        </select>
      </div>

      <div class="pt-3 border-t border-slate-800">
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Nominal Voltage</span>
        <select onchange="selectedUpsVoltage = this.value; runActiveFilter();" class="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-2 py-1.5 text-xs focus:outline-none focus:border-amber-500">
          <option value="all" ${(typeof selectedUpsVoltage !== "undefined" && selectedUpsVoltage === 'all') ? 'selected' : ''}>All Voltages</option>
          <option value="120" ${(typeof selectedUpsVoltage !== "undefined" && selectedUpsVoltage === '120') ? 'selected' : ''}>120V AC (Standard Utility)</option>
          <option value="240" ${(typeof selectedUpsVoltage !== "undefined" && selectedUpsVoltage === '240') ? 'selected' : ''}>208V / 240V AC (High-Density)</option>
        </select>
      </div>

      <div class="pt-3 border-t border-slate-800">
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Input Plug Type</span>
        <select onchange="selectedUpsInputPlug = this.value; runActiveFilter();" class="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-2 py-1.5 text-xs focus:outline-none focus:border-amber-500">
          <option value="all" ${(typeof selectedUpsInputPlug !== "undefined" && selectedUpsInputPlug === 'all') ? 'selected' : ''}>All Plug Types</option>
          <option value="5-15P" ${(typeof selectedUpsInputPlug !== "undefined" && selectedUpsInputPlug === '5-15P') ? 'selected' : ''}>NEMA 5-15P (15A 120V Straight)</option>
          <option value="5-20P" ${(typeof selectedUpsInputPlug !== "undefined" && selectedUpsInputPlug === '5-20P') ? 'selected' : ''}>NEMA 5-20P / L5-20P (20A 120V)</option>
          <option value="L5-30P" ${(typeof selectedUpsInputPlug !== "undefined" && selectedUpsInputPlug === 'L5-30P') ? 'selected' : ''}>NEMA L5-30P (30A 120V Twist-Lock)</option>
          <option value="L6-20P" ${(typeof selectedUpsInputPlug !== "undefined" && selectedUpsInputPlug === 'L6-20P') ? 'selected' : ''}>NEMA L6-20P (20A 208V Twist-Lock)</option>
          <option value="L6-30P" ${(typeof selectedUpsInputPlug !== "undefined" && selectedUpsInputPlug === 'L6-30P') ? 'selected' : ''}>NEMA L6-30P (30A 208V Twist-Lock)</option>
          <option value="C14" ${(typeof selectedUpsInputPlug !== "undefined" && selectedUpsInputPlug === 'C14') ? 'selected' : ''}>IEC C14 (10A 230V)</option>
          <option value="C20" ${(typeof selectedUpsInputPlug !== "undefined" && selectedUpsInputPlug === 'C20') ? 'selected' : ''}>IEC C20 (16A 230V)</option>
        </select>
      </div>

      <div class="pt-3 border-t border-slate-800">
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Minimum Output Wattage</span>
        <select onchange="accMinPowerWatts = Number(this.value); runActiveFilter();" class="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-2 py-1.5 text-xs focus:outline-none focus:border-amber-500">
          <option value="0" ${(typeof accMinPowerWatts !== "undefined" && accMinPowerWatts === 0) ? 'selected' : ''}>Any Capacity</option>
          <option value="500" ${(typeof accMinPowerWatts !== "undefined" && accMinPowerWatts === 500) ? 'selected' : ''}>&ge; 500W</option>
          <option value="1000" ${(typeof accMinPowerWatts !== "undefined" && accMinPowerWatts === 1000) ? 'selected' : ''}>&ge; 1,000W</option>
          <option value="1500" ${(typeof accMinPowerWatts !== "undefined" && accMinPowerWatts === 1500) ? 'selected' : ''}>&ge; 1,500W</option>
          <option value="2000" ${(typeof accMinPowerWatts !== "undefined" && accMinPowerWatts === 2000) ? 'selected' : ''}>&ge; 2,000W</option>
          <option value="3000" ${(typeof accMinPowerWatts !== "undefined" && accMinPowerWatts === 3000) ? 'selected' : ''}>&ge; 3,000W</option>
        </select>
      </div>

      <div class="pt-3 border-t border-slate-800 space-y-1.5">
        <label class="flex items-center justify-between text-slate-300 hover:text-white cursor-pointer py-0.5 select-none">
          <div class="flex items-center gap-2">
            <input type="checkbox" onchange="requireUpsSineWave = this.checked; runActiveFilter();" ${(typeof requireUpsSineWave !== "undefined" && requireUpsSineWave) ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-emerald-500 focus:ring-0">
            <span>Pure Sine Wave Output</span>
          </div>
        </label>
        <label class="flex items-center justify-between text-slate-300 hover:text-white cursor-pointer py-0.5 select-none">
          <div class="flex items-center gap-2">
            <input type="checkbox" onchange="requireUpsOnline = this.checked; runActiveFilter();" ${(typeof requireUpsOnline !== "undefined" && requireUpsOnline) ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-sky-500 focus:ring-0">
            <span>Online Double-Conversion (0ms)</span>
          </div>
        </label>
        <label class="flex items-center justify-between text-slate-300 hover:text-white cursor-pointer py-0.5 select-none">
          <div class="flex items-center gap-2">
            <input type="checkbox" onchange="requireUpsEbm = this.checked; runActiveFilter();" ${(typeof requireUpsEbm !== "undefined" && requireUpsEbm) ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-indigo-500 focus:ring-0">
            <span>Extended Battery (EBM) Capable</span>
          </div>
        </label>
        <label class="flex items-center justify-between text-slate-300 hover:text-white cursor-pointer py-0.5 select-none">
          <div class="flex items-center gap-2">
            <input type="checkbox" onchange="requireUpsNetworked = this.checked; runActiveFilter();" ${(typeof requireUpsNetworked !== "undefined" && requireUpsNetworked) ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-amber-500 focus:ring-0">
            <span>Networked / Smart Monitoring</span>
          </div>
        </label>
      </div>
    </div>
  `;
}

function buildPdusSidebar(container, baseSet) {
  const vendors = [...new Set(baseSet.map(a => (a.vendor || '').trim()).filter(Boolean))].sort();

  container.innerHTML = `
    <div class="space-y-4 text-xs">
      <div>
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Manufacturer</span>
        <div class="space-y-1">
          ${vendors.map(v => {
            const isChecked = (typeof selectedAccVendors !== "undefined" && selectedAccVendors.includes(v));
            const count = baseSet.filter(a => (a.vendor || '').trim() === v).length;
            return `
              <label class="flex items-center justify-between text-slate-300 hover:text-white cursor-pointer py-0.5 select-none">
                <div class="flex items-center gap-2">
                  <input type="checkbox" onchange="toggleFilterItem('accVendor', '${v}')" ${isChecked ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-sky-500 focus:ring-0">
                  <span>${v}</span>
                </div>
                <span class="text-[10px] font-mono text-slate-500">${count}</span>
              </label>
            `;
          }).join('')}
        </div>
      </div>

      <div class="pt-3 border-t border-slate-800">
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Management & Function</span>
        <select onchange="selectedPduNetworkType = this.value; runActiveFilter();" class="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-2 py-1.5 text-xs focus:outline-none focus:border-sky-500">
          <option value="all" ${(typeof selectedPduNetworkType !== "undefined" && selectedPduNetworkType === 'all') ? 'selected' : ''}>All PDU Types</option>
          <option value="switched" ${(typeof selectedPduNetworkType !== "undefined" && selectedPduNetworkType === 'switched') ? 'selected' : ''}>Switched (Individual Outlet Reboot)</option>
          <option value="metered" ${(typeof selectedPduNetworkType !== "undefined" && selectedPduNetworkType === 'metered') ? 'selected' : ''}>Metered (Load Ammeter & Alarms)</option>
          <option value="basic" ${(typeof selectedPduNetworkType !== "undefined" && selectedPduNetworkType === 'basic') ? 'selected' : ''}>Basic Power Distribution (Unmanaged)</option>
          <option value="ats" ${(typeof selectedPduNetworkType !== "undefined" && selectedPduNetworkType === 'ats') ? 'selected' : ''}>Automatic Transfer Switch (ATS Dual-Feed)</option>
        </select>
      </div>

      <div class="pt-3 border-t border-slate-800">
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Input Voltage</span>
        <select onchange="selectedUpsVoltage = this.value; runActiveFilter();" class="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-2 py-1.5 text-xs focus:outline-none focus:border-sky-500">
          <option value="all" ${(typeof selectedUpsVoltage !== "undefined" && selectedUpsVoltage === 'all') ? 'selected' : ''}>All Voltages</option>
          <option value="120" ${(typeof selectedUpsVoltage !== "undefined" && selectedUpsVoltage === '120') ? 'selected' : ''}>120V AC (15A / 20A / 30A)</option>
          <option value="240" ${(typeof selectedUpsVoltage !== "undefined" && selectedUpsVoltage === '240') ? 'selected' : ''}>208V / 240V AC (20A / 30A Locking)</option>
        </select>
      </div>

      <div class="pt-3 border-t border-slate-800">
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Input Plug Type</span>
        <select onchange="selectedPduPlugType = this.value; runActiveFilter();" class="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-2 py-1.5 text-xs focus:outline-none focus:border-sky-500">
          <option value="all" ${(typeof selectedPduPlugType !== "undefined" && selectedPduPlugType === 'all') ? 'selected' : ''}>All Plug Types</option>
          <option value="5-15P" ${(typeof selectedPduPlugType !== "undefined" && selectedPduPlugType === '5-15P') ? 'selected' : ''}>NEMA 5-15P (15A 120V Straight)</option>
          <option value="5-20P" ${(typeof selectedPduPlugType !== "undefined" && selectedPduPlugType === '5-20P') ? 'selected' : ''}>NEMA 5-20P (20A 120V Straight)</option>
          <option value="L5-20P" ${(typeof selectedPduPlugType !== "undefined" && selectedPduPlugType === 'L5-20P') ? 'selected' : ''}>NEMA L5-20P (20A 120V Twist-Lock)</option>
          <option value="L5-30P" ${(typeof selectedPduPlugType !== "undefined" && selectedPduPlugType === 'L5-30P') ? 'selected' : ''}>NEMA L5-30P (30A 120V Twist-Lock)</option>
          <option value="L6-20P" ${(typeof selectedPduPlugType !== "undefined" && selectedPduPlugType === 'L6-20P') ? 'selected' : ''}>NEMA L6-20P (20A 208V Twist-Lock)</option>
          <option value="L6-30P" ${(typeof selectedPduPlugType !== "undefined" && selectedPduPlugType === 'L6-30P') ? 'selected' : ''}>NEMA L6-30P (30A 208V Twist-Lock)</option>
          <option value="dual" ${(typeof selectedPduPlugType !== "undefined" && selectedPduPlugType === 'dual') ? 'selected' : ''}>Dual Utility Inputs (ATS)</option>
        </select>
      </div>

      <div class="pt-3 border-t border-slate-800">
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Form Factor</span>
        <select onchange="selectedAccMounting = this.value; runActiveFilter();" class="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-2 py-1.5 text-xs focus:outline-none focus:border-sky-500">
          <option value="all" ${(typeof selectedAccMounting !== "undefined" && selectedAccMounting === 'all') ? 'selected' : ''}>All Form Factors</option>
          <option value="0U" ${(typeof selectedAccMounting !== "undefined" && selectedAccMounting === '0U') ? 'selected' : ''}>0U Vertical High-Density (Zero EIA Space)</option>
          <option value="1U" ${(typeof selectedAccMounting !== "undefined" && selectedAccMounting === '1U') ? 'selected' : ''}>1U Horizontal Rackmount</option>
          <option value="2U" ${(typeof selectedAccMounting !== "undefined" && selectedAccMounting === '2U') ? 'selected' : ''}>2U Horizontal Rackmount</option>
        </select>
      </div>

      <div class="pt-3 border-t border-slate-800">
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Receptacle Types</span>
        <select onchange="selectedPduReceptacleType = this.value; runActiveFilter();" class="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-2 py-1.5 text-xs focus:outline-none focus:border-sky-500">
          <option value="all" ${(typeof selectedPduReceptacleType !== "undefined" && selectedPduReceptacleType === 'all') ? 'selected' : ''}>All Receptacle Types</option>
          <option value="5-15" ${(typeof selectedPduReceptacleType !== "undefined" && selectedPduReceptacleType === '5-15') ? 'selected' : ''}>NEMA 5-15R (Standard 15A)</option>
          <option value="5-20" ${(typeof selectedPduReceptacleType !== "undefined" && selectedPduReceptacleType === '5-20') ? 'selected' : ''}>NEMA 5-20R (T-Slot 20A)</option>
          <option value="c13" ${(typeof selectedPduReceptacleType !== "undefined" && selectedPduReceptacleType === 'c13') ? 'selected' : ''}>IEC C13 (Computer / Switch)</option>
          <option value="c19" ${(typeof selectedPduReceptacleType !== "undefined" && selectedPduReceptacleType === 'c19') ? 'selected' : ''}>IEC C19 (High-Draw Blade / SAN)</option>
        </select>
      </div>

      <div class="pt-3 border-t border-slate-800">
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Minimum Outlet Count</span>
        <select onchange="selectedPduMinOutlets = Number(this.value); runActiveFilter();" class="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-2 py-1.5 text-xs focus:outline-none focus:border-sky-500">
          <option value="0" ${(typeof selectedPduMinOutlets !== "undefined" && selectedPduMinOutlets === 0) ? 'selected' : ''}>Any Outlet Count</option>
          <option value="8" ${(typeof selectedPduMinOutlets !== "undefined" && selectedPduMinOutlets === 8) ? 'selected' : ''}>&ge; 8 Outlets</option>
          <option value="12" ${(typeof selectedPduMinOutlets !== "undefined" && selectedPduMinOutlets === 12) ? 'selected' : ''}>&ge; 12 Outlets</option>
          <option value="16" ${(typeof selectedPduMinOutlets !== "undefined" && selectedPduMinOutlets === 16) ? 'selected' : ''}>&ge; 16 Outlets</option>
          <option value="24" ${(typeof selectedPduMinOutlets !== "undefined" && selectedPduMinOutlets === 24) ? 'selected' : ''}>&ge; 24 Outlets</option>
          <option value="36" ${(typeof selectedPduMinOutlets !== "undefined" && selectedPduMinOutlets === 36) ? 'selected' : ''}>&ge; 36 Outlets (Ultra-Dense)</option>
        </select>
      </div>

      <div class="pt-3 border-t border-slate-800 space-y-1.5">
        <label class="flex items-center justify-between text-slate-300 hover:text-white cursor-pointer py-0.5 select-none">
          <div class="flex items-center gap-2">
            <input type="checkbox" onchange="requirePduManaged = this.checked; runActiveFilter();" ${(typeof requirePduManaged !== "undefined" && requirePduManaged) ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-sky-500 focus:ring-0">
            <span>Network Managed / Switched</span>
          </div>
        </label>
        <label class="flex items-center justify-between text-slate-300 hover:text-white cursor-pointer py-0.5 select-none">
          <div class="flex items-center gap-2">
            <input type="checkbox" onchange="requirePduDisplay = this.checked; runActiveFilter();" ${(typeof requirePduDisplay !== "undefined" && requirePduDisplay) ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-teal-500 focus:ring-0">
            <span>Digital Current Ammeter Display</span>
          </div>
        </label>
      </div>
    </div>
  `;
}

function buildPowerCordsSidebar(container, baseSet) {
  const vendors = [...new Set(baseSet.map(a => (a.vendor || '').trim()).filter(Boolean))].sort();

  const plugTypes = [
    { id: "all", label: "All Connector Types" },
    { id: "C14 to C13", label: "IEC C14 to C13 (Standard Jumper)" },
    { id: "C20 to C19", label: "IEC C20 to C19 (High-Current)" },
    { id: "C14 to C15 High-Temp", label: "IEC C14 to C15 (PoE High-Temp)" },
    { id: "C20 to C13", label: "IEC C20 to C13 (Adapter Cord)" },
    { id: "NEMA 5-15P to C13", label: "NEMA 5-15P to C13 (Straight-Blade)" },
    { id: "NEMA 5-20P to C19", label: "NEMA 5-20P to C19 (20A Straight)" },
    { id: "Locking", label: "Dual-Locking Retention (IEC-Lock)" }
  ];

  const lengths = [
    { id: "all", label: "All" },
    { id: "1", label: "1 ft" },
    { id: "2", label: "2 ft" },
    { id: "3", label: "3 ft" },
    { id: "6", label: "6 ft" },
    { id: "10", label: "10 ft" },
    { id: "15", label: "15 ft" }
  ];

  const colors = [
    { id: "all", label: "All Colors", dot: "bg-slate-500" },
    { id: "Black", label: "Black", dot: "bg-slate-950 border border-slate-600" },
    { id: "Blue", label: "Blue (A-Feed)", dot: "bg-blue-600" },
    { id: "Red", label: "Red (B-Feed)", dot: "bg-red-600" },
    { id: "Yellow", label: "Yellow (UPS)", dot: "bg-yellow-500" },
    { id: "Green", label: "Green (Ground)", dot: "bg-emerald-600" },
    { id: "White", label: "White", dot: "bg-slate-100" },
    { id: "Orange", label: "Orange (ATS)", dot: "bg-orange-600" }
  ];

  const gauges = [
    { id: "all", label: "All Gauges" },
    { id: "18 AWG", label: "18 AWG (10A Continuous)" },
    { id: "17 AWG", label: "17 AWG (Locking Jumper)" },
    { id: "14 AWG", label: "14 AWG (15A Heavy-Duty)" },
    { id: "12 AWG", label: "12 AWG (20A High-Draw)" },
    { id: "10 AWG", label: "10 AWG (30A Feeder)" }
  ];

  container.innerHTML = `
    <div class="space-y-4 text-xs">
      <div>
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Manufacturer</span>
        <div class="space-y-1">
          ${vendors.map(v => {
            const isChecked = (typeof selectedAccVendors !== "undefined" && selectedAccVendors.includes(v));
            const count = baseSet.filter(a => (a.vendor || '').trim() === v).length;
            return `
              <label class="flex items-center justify-between text-slate-300 hover:text-white cursor-pointer py-0.5 select-none">
                <div class="flex items-center gap-2">
                  <input type="checkbox" onchange="toggleFilterItem('accVendor', '${v}')" ${isChecked ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-teal-500 focus:ring-0">
                  <span>${v}</span>
                </div>
                <span class="text-[10px] font-mono text-slate-500">${count}</span>
              </label>
            `;
          }).join('')}
        </div>
      </div>

      <div class="pt-3 border-t border-slate-800">
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Plug & Receptacle Pairing</span>
        <select onchange="selectedCordPlugType = this.value; runActiveFilter();" class="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-2 py-1.5 text-xs focus:outline-none focus:border-teal-500">
          ${plugTypes.map(p => `
            <option value="${p.id}" ${(typeof selectedCordPlugType !== "undefined" && selectedCordPlugType === p.id) ? 'selected' : ''}>${p.label}</option>
          `).join('')}
        </select>
      </div>

      <!-- Length Selector -->
      <div class="pt-3 border-t border-slate-800">
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Cord Length</span>
        <div class="grid grid-cols-4 gap-1 text-[11px] font-mono">
          ${lengths.map(len => `
            <button onclick="selectedCordLength = '${len.id}'; buildCalculatorStrip(); runActiveFilter();" class="py-1 px-1 rounded-lg border text-center transition-all ${(typeof selectedCordLength !== "undefined" && selectedCordLength === len.id) ? 'bg-teal-600 border-teal-500 text-white font-bold shadow-sm' : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-white'}">
              ${len.label}
            </button>
          `).join('')}
        </div>
      </div>

      <!-- Color Filter -->
      <div class="pt-3 border-t border-slate-800">
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Jacket Color / Feed</span>
        <div class="space-y-1">
          ${colors.map(col => {
            const isSelected = (typeof selectedCordColor !== "undefined" && selectedCordColor === col.id);
            return `
              <button onclick="selectedCordColor = '${col.id}'; buildCalculatorStrip(); runActiveFilter();" class="w-full flex items-center justify-between px-2 py-1 rounded-lg text-left transition-all ${isSelected ? 'bg-teal-950/70 border border-teal-500/50 text-white font-bold' : 'hover:bg-slate-900 text-slate-300'}">
                <div class="flex items-center gap-2">
                  <span class="w-3 h-3 rounded-full ${col.dot}"></span>
                  <span>${col.label}</span>
                </div>
                ${isSelected ? '<i data-lucide="check" class="w-3 h-3 text-teal-400"></i>' : ''}
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <div class="pt-3 border-t border-slate-800">
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Wire Gauge & Current</span>
        <select onchange="selectedCordGauge = this.value; runActiveFilter();" class="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-2 py-1.5 text-xs focus:outline-none focus:border-teal-500">
          ${gauges.map(g => `
            <option value="${g.id}" ${(typeof selectedCordGauge !== "undefined" && selectedCordGauge === g.id) ? 'selected' : ''}>${g.label}</option>
          `).join('')}
        </select>
      </div>

      <div class="pt-3 border-t border-slate-800 space-y-1.5">
        <label class="flex items-center justify-between text-slate-300 hover:text-white cursor-pointer py-0.5 select-none">
          <div class="flex items-center gap-2">
            <input type="checkbox" onchange="requireCordLocking = this.checked; runActiveFilter();" ${(typeof requireCordLocking !== "undefined" && requireCordLocking) ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-teal-500 focus:ring-0">
            <span>Dual-Locking Retention Cords Only</span>
          </div>
        </label>
      </div>
    </div>
  `;
}

function buildCablingSidebar(container, baseSet) {
  const vendors = [...new Set(baseSet.map(c => (c.vendor || '').trim()).filter(Boolean))];
  const ratings = [
    { id: "CMP", label: "Plenum (CMP)" },
    { id: "CMR", label: "Riser (CMR)" },
    { id: "OSP", label: "Outdoor / Direct Burial (OSP)" },
    { id: "Cat6A", label: "10G Cat6A Standard" },
    { id: "Cat6", label: "Gigabit Cat6 Standard" }
  ];

  container.innerHTML = `
    <div class="space-y-4 text-xs">
      <div>
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Manufacturer</span>
        <div class="space-y-1">
          ${vendors.map(v => {
            const isChecked = (typeof selectedAccVendors !== "undefined" && selectedAccVendors.includes(v));
            const count = baseSet.filter(c => (c.vendor || '').includes(v)).length;
            return `
              <label class="flex items-center justify-between text-slate-300 hover:text-white cursor-pointer py-0.5 select-none">
                <div class="flex items-center gap-2">
                  <input type="checkbox" onchange="toggleFilterItem('accVendor', '${v}')" ${isChecked ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-amber-500 focus:ring-0">
                  <span>${v}</span>
                </div>
                <span class="text-[10px] font-mono text-slate-500">${count}</span>
              </label>
            `;
          }).join('')}
        </div>
      </div>

      <div class="pt-3 border-t border-slate-800">
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Rating & Standard</span>
        <div class="space-y-1">
          ${ratings.map(r => {
            const isChecked = (typeof selectedCableRatings !== "undefined" && selectedCableRatings.includes(r.id)) || (typeof selectedAccTypes !== "undefined" && selectedAccTypes.includes(r.id));
            const count = baseSet.filter(c => c.rating === r.id || c.standard === r.id || (c.jacketType || '').includes(r.id)).length;
            return `
              <label class="flex items-center justify-between text-slate-300 hover:text-white cursor-pointer py-0.5 select-none">
                <div class="flex items-center gap-2">
                  <input type="checkbox" onchange="toggleFilterItem('cableRating', '${r.id}')" ${isChecked ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-amber-500 focus:ring-0">
                  <span>${r.label}</span>
                </div>
                <span class="text-[10px] font-mono text-slate-500">${count}</span>
              </label>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Patch Cord Length -->
      <div class="pt-3 border-t border-slate-800">
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Patch Cord Length</span>
        <div class="grid grid-cols-3 gap-1 text-[11px] font-medium font-mono">
          ${[
            { id: "all", label: "All" },
            { id: "0.5", label: "6 in" },
            { id: "1", label: "1 ft" },
            { id: "2", label: "2 ft" },
            { id: "3", label: "3 ft" },
            { id: "5", label: "5 ft" },
            { id: "7", label: "7 ft" },
            { id: "10", label: "10 ft" },
            { id: "15", label: "15+ ft" }
          ].map(p => `
            <button onclick="selectedPatchCordLength = '${p.id}'; runActiveFilter();" class="py-1 px-1 rounded-lg border text-center transition-all ${(typeof selectedPatchCordLength !== "undefined" && selectedPatchCordLength === p.id) ? 'bg-amber-600 border-amber-500 text-white font-bold shadow-sm' : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-white'}">
              ${p.label}
            </button>
          `).join('')}
        </div>
      </div>

      <div class="pt-3 border-t border-slate-800 space-y-1.5">
        <label class="flex items-center justify-between text-slate-300 hover:text-white cursor-pointer py-0.5 select-none">
          <div class="flex items-center gap-2">
            <input type="checkbox" onchange="requireCableShielded = this.checked; runActiveFilter();" ${(typeof requireCableShielded !== "undefined" && requireCableShielded) ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-teal-500 focus:ring-0">
            <span>Shielded (F/UTP / STP / OAS)</span>
          </div>
        </label>
        <label class="flex items-center justify-between text-slate-300 hover:text-white cursor-pointer py-0.5 select-none">
          <div class="flex items-center gap-2">
            <input type="checkbox" onchange="requireEtherlighting = this.checked; runActiveFilter();" ${(typeof requireEtherlighting !== "undefined" && requireEtherlighting) ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-amber-500 focus:ring-0">
            <span>Etherlighting™ Translucent Boot</span>
          </div>
        </label>
      </div>
    </div>
  `;
}

function buildPathwaysSidebar(container, baseSet) {
  const vendors = [...new Set(baseSet.map(a => (a.vendor || '').trim()).filter(Boolean))];

  container.innerHTML = `
    <div class="space-y-4 text-xs">
      <div>
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Manufacturer</span>
        <div class="space-y-1">
          ${vendors.map(v => {
            const isChecked = (typeof selectedAccVendors !== "undefined" && selectedAccVendors.includes(v));
            const count = baseSet.filter(a => (a.vendor || '').trim() === v).length;
            return `
              <label class="flex items-center justify-between text-slate-300 hover:text-white cursor-pointer py-0.5 select-none">
                <div class="flex items-center gap-2">
                  <input type="checkbox" onchange="toggleFilterItem('accVendor', '${v}')" ${isChecked ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-amber-500 focus:ring-0">
                  <span>${v}</span>
                </div>
                <span class="text-[10px] font-mono text-slate-500">${count}</span>
              </label>
            `;
          }).join('')}
        </div>
      </div>
    </div>
  `;
}

function buildCamerasSidebar(container, baseSet) {
  const isGenericMode = (typeof window.isGenericCameraModeActive === "function")
    ? window.isGenericCameraModeActive()
    : (typeof cameraDesignMode !== "undefined" && cameraDesignMode === "generic");

  const camVendors = typeof selectedCamVendors !== "undefined" ? selectedCamVendors : [];
  const camForms = typeof selectedCamFormFactors !== "undefined" ? selectedCamFormFactors : [];
  const camRes = typeof selectedCamResolutions !== "undefined" ? selectedCamResolutions : [];

  const modeToggleHtml = `
    <div class="p-2.5 rounded-xl bg-slate-950/90 border border-slate-800 space-y-2">
      <div class="flex items-center justify-between">
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Camera Design Mode</span>
        <span class="text-[9px] font-mono px-1.5 py-0.5 rounded ${isGenericMode ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30' : 'bg-sky-500/15 text-sky-300 border border-sky-500/30'}">${isGenericMode ? 'Initial Sizing' : 'Actual SKUs'}</span>
      </div>
      <div class="grid grid-cols-2 gap-1 bg-slate-900 p-1 rounded-lg border border-slate-800">
        <button type="button" onclick="setCameraDesignMode('generic')" class="px-2 py-1.5 rounded-md text-[10px] font-bold transition-all cursor-pointer ${isGenericMode ? 'bg-emerald-600 text-white shadow' : 'text-slate-400 hover:text-white'}">
          Generic Types
        </button>
        <button type="button" onclick="setCameraDesignMode('specific')" class="px-2 py-1.5 rounded-md text-[10px] font-bold transition-all cursor-pointer ${!isGenericMode ? 'bg-sky-600 text-white shadow' : 'text-slate-400 hover:text-white'}">
          Actual Parts
        </button>
      </div>
    </div>
  `;

  if (isGenericMode) {
    const genericArchitectures = [
      { id: "single", label: "Single-Sensor Fixed (2MP–8MP)" },
      { id: "fisheye", label: "360° Fisheye Panoramic (6MP/12MP)" },
      { id: "multisensor", label: "Multi-Sensor (Dual / Quad / 5-Sensor)" },
      { id: "ptz", label: "PTZ Pan-Tilt-Zoom (30W PoE+)" },
      { id: "lpr", label: "LPR License Plate (60W PoE++)" }
    ];
    const poeFilters = [
      { id: "poe_af", label: "802.3af Standard PoE (≤15.4W)" },
      { id: "poe_at", label: "802.3at PoE+ High Power (≤30W)" },
      { id: "poe_bt60", label: "802.3bt PoE++ Type 3 (60W)" }
    ];
    const resolutions = [
      { id: "2mp", label: "2 MP (1080p Full HD)" },
      { id: "4mp", label: "4 MP – 6 MP (QHD / 360°)" },
      { id: "8mp", label: "8 MP (4K UHD)" },
      { id: "multi", label: "12 MP – 20 MP (Multi-Imager / 360°)" }
    ];

    container.innerHTML = `
      <div class="space-y-5">
        ${modeToggleHtml}

        <!-- Generic Camera Architecture -->
        <div class="pt-3 border-t border-slate-800/80">
          <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">Camera Type &amp; Architecture</span>
          <div class="space-y-1.5">
            ${genericArchitectures.map(ff => {
              const isChecked = camForms.includes(ff.id);
              return `
                <label class="flex items-center justify-between text-xs text-slate-300 cursor-pointer hover:text-white">
                  <div class="flex items-center gap-2">
                    <input type="checkbox" onchange="toggleFilterItem('camFormFactor', '${ff.id}')" ${isChecked ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-emerald-500 focus:ring-0">
                    <span>${ff.label}</span>
                  </div>
                </label>
              `;
            }).join('')}
          </div>
        </div>

        <!-- PoE Power Budget Tier -->
        <div class="pt-3 border-t border-slate-800/80">
          <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">Generic PoE Power Class</span>
          <div class="space-y-1.5">
            ${poeFilters.map(pf => {
              const isChecked = camForms.includes(pf.id);
              return `
                <label class="flex items-center justify-between text-xs text-slate-300 cursor-pointer hover:text-white">
                  <div class="flex items-center gap-2">
                    <input type="checkbox" onchange="toggleFilterItem('camFormFactor', '${pf.id}')" ${isChecked ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-amber-500 focus:ring-0">
                    <span>${pf.label}</span>
                  </div>
                </label>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Sensor Resolution -->
        <div class="pt-3 border-t border-slate-800/80">
          <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">Resolution Tier</span>
          <div class="space-y-1.5">
            ${resolutions.map(r => {
              const isChecked = camRes.includes(r.id);
              return `
                <label class="flex items-center justify-between text-xs text-slate-300 cursor-pointer hover:text-white">
                  <div class="flex items-center gap-2">
                    <input type="checkbox" onchange="toggleFilterItem('camResolution', '${r.id}')" ${isChecked ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-emerald-500 focus:ring-0">
                    <span>${r.label}</span>
                  </div>
                </label>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
    return;
  }

  const vendors = ["Axis Communications", "Hanwha Vision", "Avigilon", "Bosch Security"];
  const formFactors = [
    { id: "dome", label: "Fixed / Vandal Dome" },
    { id: "bullet", label: "IR Bullet / LPR" },
    { id: "fisheye", label: "360° Fisheye Panoramic" },
    { id: "ptz", label: "PTZ / PTRZ Pan-Tilt-Zoom" },
    { id: "multisensor", label: "Multi-Sensor / Panoramic" },
    { id: "lpr", label: "Dedicated LPR (60W PoE++)" }
  ];
  const resolutions = [
    { id: "2mp", label: "2 MP (1080p Full HD)" },
    { id: "4mp", label: "4 MP – 6 MP (QHD)" },
    { id: "8mp", label: "4K UHD (8 MP)" },
    { id: "multi", label: "12 MP – 32 MP (Multi-Imager)" }
  ];

  const showOpticalDetails = typeof window.FEATURE_FLAGS === "undefined" || window.FEATURE_FLAGS.enableSpecificCameraDetails === true;

  container.innerHTML = `
    <div class="space-y-5">
      ${modeToggleHtml}

      <!-- Camera Manufacturers -->
      <div class="pt-3 border-t border-slate-800/80">
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">Camera Manufacturer</span>
        <div class="space-y-1.5">
          ${vendors.map(v => {
            const nv = v.toLowerCase().replace(/\s+security$/, '');
            const count = baseSet.filter(c => (c.vendor || '').toLowerCase().replace(/\s+security$/, '').includes(nv)).length;
            const isChecked = camVendors.includes(v);
            return `
              <label class="flex items-center justify-between text-xs text-slate-300 cursor-pointer hover:text-white">
                <div class="flex items-center gap-2">
                  <input type="checkbox" onchange="toggleFilterItem('camVendor', '${v}')" ${isChecked ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-sky-500 focus:ring-0">
                  <span>${v}</span>
                </div>
                <span class="text-[10px] font-mono text-slate-500">${count}</span>
              </label>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Form Factor -->
      <div class="pt-3 border-t border-slate-800/80">
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">Housing & Form Factor</span>
        <div class="space-y-1.5">
          ${formFactors.map(ff => {
            const isChecked = camForms.includes(ff.id);
            return `
              <label class="flex items-center justify-between text-xs text-slate-300 cursor-pointer hover:text-white">
                <div class="flex items-center gap-2">
                  <input type="checkbox" onchange="toggleFilterItem('camFormFactor', '${ff.id}')" ${isChecked ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-sky-500 focus:ring-0">
                  <span>${ff.label}</span>
                </div>
              </label>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Sensor Resolution -->
      <div class="pt-3 border-t border-slate-800/80">
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">Sensor Resolution</span>
        <div class="space-y-1.5">
          ${resolutions.map(r => {
            const isChecked = camRes.includes(r.id);
            return `
              <label class="flex items-center justify-between text-xs text-slate-300 cursor-pointer hover:text-white">
                <div class="flex items-center gap-2">
                  <input type="checkbox" onchange="toggleFilterItem('camResolution', '${r.id}')" ${isChecked ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-sky-500 focus:ring-0">
                  <span>${r.label}</span>
                </div>
              </label>
            `;
          }).join('')}
        </div>
      </div>

      ${showOpticalDetails ? `
        <!-- Technical Mandates -->
        <div class="pt-3 border-t border-slate-800/80 space-y-2">
          <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Optical & Security Mandates</span>
          <label class="flex items-center gap-2 text-xs text-slate-300 cursor-pointer hover:text-white">
            <input type="checkbox" onchange="requireCamAnalytics = this.checked; buildSidebarFilters(); runActiveFilter();" ${(typeof requireCamAnalytics !== 'undefined' && requireCamAnalytics) ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-sky-500 focus:ring-0">
            <span>Edge AI / Deep Learning Analytics</span>
          </label>
          <label class="flex items-center gap-2 text-xs text-slate-300 cursor-pointer hover:text-white">
            <input type="checkbox" onchange="requireCamVandal = this.checked; buildSidebarFilters(); runActiveFilter();" ${(typeof requireCamVandal !== 'undefined' && requireCamVandal) ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-sky-500 focus:ring-0">
            <span>IK10 Vandal-Resistant Housing</span>
          </label>
          <label class="flex items-center gap-2 text-xs text-slate-300 cursor-pointer hover:text-white">
            <input type="checkbox" onchange="requireCamTaa = this.checked; buildSidebarFilters(); runActiveFilter();" ${(typeof requireCamTaa !== 'undefined' && requireCamTaa) ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-emerald-500 focus:ring-0">
            <span>NDAA / TAA Compliant Only</span>
          </label>
        </div>
      ` : ''}
    </div>
  `;
}

function buildAccessControlSidebar(container, baseSet) {
  const vendors = [
    "Mercury Security",
    "Axis Communications",
    "HID Global",
    "HES (ASSA ABLOY)",
    "Securitron (ASSA ABLOY)",
    "Bosch Security",
    "George Risk Industries (GRI)",
    "Interlogix / Sentrol"
  ];
  const deviceRoles = [
    { id: "intelligent_controller", label: "Intelligent Controllers (IP/PoE)" },
    { id: "sub_controller", label: "RS-485 Door Sub-Controllers" },
    { id: "edge_controller", label: "Network Edge Door Controllers" },
    { id: "reader", label: "Smart Card & Mobile Readers" },
    { id: "door_lock", label: "Electric Strikes & Maglocks" },
    { id: "rex_sensor", label: "Request-to-Exit (REX) Sensors" },
    { id: "dps_contact", label: "Door Position Switches (DPS)" }
  ];

  const acsVendors = typeof selectedAcsVendors !== "undefined" ? selectedAcsVendors : [];
  const acsTypes = typeof selectedAcsControllerTypes !== "undefined" ? selectedAcsControllerTypes : [];
  const pwrSrc = typeof selectedAcsPowerSource !== "undefined" ? selectedAcsPowerSource : "all";

  container.innerHTML = `
    <div class="space-y-5">
      <!-- Hardware Role / Component Type -->
      <div>
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">Door & Panel Component Role</span>
        <div class="space-y-1.5">
          ${deviceRoles.map(r => {
            const count = baseSet.filter(a => a.controllerType === r.id).length;
            const isChecked = acsTypes.includes(r.id);
            return `
              <label class="flex items-center justify-between text-xs text-slate-300 cursor-pointer hover:text-white">
                <div class="flex items-center gap-2">
                  <input type="checkbox" onchange="toggleFilterItem('acsType', '${r.id}')" ${isChecked ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-emerald-500 focus:ring-0">
                  <span>${r.label}</span>
                </div>
                <span class="text-[10px] font-mono text-slate-500">${count}</span>
              </label>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Manufacturer -->
      <div class="pt-3 border-t border-slate-800/80">
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">Manufacturer</span>
        <div class="space-y-1.5">
          ${vendors.map(v => {
            const count = baseSet.filter(a => (a.vendor || '').toLowerCase().includes(v.toLowerCase())).length;
            const isChecked = acsVendors.includes(v);
            return `
              <label class="flex items-center justify-between text-xs text-slate-300 cursor-pointer hover:text-white">
                <div class="flex items-center gap-2">
                  <input type="checkbox" onchange="toggleFilterItem('acsVendor', '${v}')" ${isChecked ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-emerald-500 focus:ring-0">
                  <span class="truncate max-w-[165px]">${v}</span>
                </div>
                <span class="text-[10px] font-mono text-slate-500">${count}</span>
              </label>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Power Source -->
      <div class="pt-3 border-t border-slate-800/80">
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">Power Delivery</span>
        <select onchange="selectedAcsPowerSource = this.value; buildSidebarFilters(); runActiveFilter();" class="w-full bg-slate-900 border border-slate-700 rounded-xl px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none">
          <option value="all" ${pwrSrc === 'all' ? 'selected' : ''}>All Power Sources</option>
          <option value="poe_switch" ${pwrSrc === 'poe_switch' ? 'selected' : ''}>PoE+ Switch Powered (802.3at)</option>
          <option value="external_dc" ${pwrSrc === 'external_dc' ? 'selected' : ''}>12/24VDC Access Power Supply</option>
          <option value="controller_dc" ${pwrSrc === 'controller_dc' ? 'selected' : ''}>Controller 12/24VDC Bus Powered</option>
          <option value="passive" ${pwrSrc === 'passive' ? 'selected' : ''}>Passive Dry Contact (0W)</option>
        </select>
      </div>

      <!-- Security Protocol -->
      <div class="pt-3 border-t border-slate-800/80 space-y-2">
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Credential Encryption</span>
        <label class="flex items-center gap-2 text-xs text-slate-300 cursor-pointer hover:text-white">
          <input type="checkbox" onchange="requireAcsOsdp = this.checked; buildSidebarFilters(); runActiveFilter();" ${(typeof requireAcsOsdp !== 'undefined' && requireAcsOsdp) ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-emerald-500 focus:ring-0">
          <span>OSDP v2 Secure Channel Support</span>
        </label>
      </div>
    </div>
  `;
}

function buildServersSidebar(container, baseSet) {
  const vendors = ["Genetec", "Dell Technologies", "BCDVideo", "Supermicro", "HPE"];
  const rackUnits = [
    { val: 0, label: "0U Tower / Desktop / Micro" },
    { val: 1, label: "1U Compact NVR / Edge Host" },
    { val: 2, label: "2U Enterprise VMS Recorder" },
    { val: 4, label: "4U High-Density SAN Array" }
  ];

  const srvVendors = typeof selectedSrvVendors !== "undefined" ? selectedSrvVendors : [];
  const srvUnits = typeof selectedSrvRackUnits !== "undefined" ? selectedSrvRackUnits : [];
  const minTb = typeof minSrvStorageTb !== "undefined" ? minSrvStorageTb : 0;

  container.innerHTML = `
    <div class="space-y-5">
      <!-- Server Manufacturer -->
      <div>
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">Compute & Storage Vendor</span>
        <div class="space-y-1.5">
          ${vendors.map(v => {
            const count = baseSet.filter(s => (s.vendor || '').toLowerCase().includes(v.toLowerCase())).length;
            const isChecked = srvVendors.includes(v);
            return `
              <label class="flex items-center justify-between text-xs text-slate-300 cursor-pointer hover:text-white">
                <div class="flex items-center gap-2">
                  <input type="checkbox" onchange="toggleFilterItem('srvVendor', '${v}')" ${isChecked ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-purple-500 focus:ring-0">
                  <span>${v === 'Genetec' ? 'Genetec Streamvault' : v}</span>
                </div>
                <span class="text-[10px] font-mono text-slate-500">${count}</span>
              </label>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Chassis Rack Units -->
      <div class="pt-3 border-t border-slate-800/80">
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">Chassis Form Factor</span>
        <div class="space-y-1.5">
          ${rackUnits.map(ru => {
            const count = baseSet.filter(s => parseInt(s.rackUnits, 10) === ru.val).length;
            const isChecked = srvUnits.includes(ru.val);
            return `
              <label class="flex items-center justify-between text-xs text-slate-300 cursor-pointer hover:text-white">
                <div class="flex items-center gap-2">
                  <input type="checkbox" onchange="toggleFilterItem('srvRackUnit', ${ru.val})" ${isChecked ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-purple-500 focus:ring-0">
                  <span>${ru.label}</span>
                </div>
                <span class="text-[10px] font-mono text-slate-500">${count}</span>
              </label>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Usable RAID Storage Capacity -->
      <div class="pt-3 border-t border-slate-800/80">
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">Minimum Usable RAID Storage</span>
        <select onchange="minSrvStorageTb = parseInt(this.value, 10) || 0; buildSidebarFilters(); runActiveFilter();" class="w-full bg-slate-900 border border-slate-700 rounded-xl px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none">
          <option value="0" ${minTb === 0 ? 'selected' : ''}>Any Storage Capacity</option>
          <option value="20" ${minTb === 20 ? 'selected' : ''}>20+ TB Usable (Branch NVR)</option>
          <option value="80" ${minTb === 80 ? 'selected' : ''}>80+ TB Usable (Enterprise RAID-6)</option>
          <option value="200" ${minTb === 200 ? 'selected' : ''}>200+ TB Usable (High-Density SAN)</option>
        </select>
      </div>

      <!-- Redundancy -->
      <div class="pt-3 border-t border-slate-800/80 space-y-2">
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">High Availability</span>
        <label class="flex items-center gap-2 text-xs text-slate-300 cursor-pointer hover:text-white">
          <input type="checkbox" onchange="requireSrvDualPsu = this.checked; buildSidebarFilters(); runActiveFilter();" ${(typeof requireSrvDualPsu !== 'undefined' && requireSrvDualPsu) ? 'checked' : ''} class="rounded border-slate-700 bg-slate-900 text-purple-500 focus:ring-0">
          <span>Redundant Hot-Swap Dual PSU</span>
        </label>
      </div>

      <!-- Genetec Reference Datasheets -->
      <div class="pt-3 border-t border-slate-800/80 space-y-1.5">
        <span class="text-[10px] font-bold text-indigo-400 uppercase tracking-wider block mb-1">Genetec Engineering Docs</span>
        <a href="Datasheets/Genetec/SystemRequirements.pdf" target="_blank" rel="noopener noreferrer" class="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-[11px] text-slate-300 transition">
          <span>System Requirements 5.14</span>
          <i data-lucide="external-link" class="w-3 h-3 text-indigo-400"></i>
        </a>
        <a href="Datasheets/Genetec/ProductCompatability.pdf" target="_blank" rel="noopener noreferrer" class="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-[11px] text-slate-300 transition">
          <span>Product Compatibility Matrix</span>
          <i data-lucide="external-link" class="w-3 h-3 text-indigo-400"></i>
        </a>
        <a href="Datasheets/Genetec/SupportedPlugins.pdf" target="_blank" rel="noopener noreferrer" class="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-[11px] text-slate-300 transition">
          <span>Supported Plugins & Integrations</span>
          <i data-lucide="external-link" class="w-3 h-3 text-indigo-400"></i>
        </a>
        <a href="Datasheets/Genetec/RSA.pdf" target="_blank" rel="noopener noreferrer" class="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-[11px] text-slate-300 transition">
          <span>Restricted Security Area (RSA)</span>
          <i data-lucide="external-link" class="w-3 h-3 text-indigo-400"></i>
        </a>
      </div>
    </div>
  `;
}

function buildDomainPlaceholderSidebar(container, mode) {
  const modeTitle = (mode || "").replace(/_/g, " ").toUpperCase();
  const activeLicCat = (typeof window !== "undefined" && window.selectedVmsLicCategory) ? window.selectedVmsLicCategory : "all";
  const licCategories = [
    { id: "all", label: "All Licenses & Add-Ons" },
    { id: "Base Server License", label: "Base Packages (Std / Pro / Ent)" },
    { id: "Per-Camera License", label: "Camera Connection Licenses" },
    { id: "Annual SMA", label: "Genetec Advantage (1Y / 3Y / 5Y)" },
    { id: "Failover Add-On", label: "Failover & High Availability" },
    { id: "Client License", label: "Security Desk & Mobile Clients" },
    { id: "Map Add-On", label: "Plan Manager Interactive Maps" },
    { id: "Analytics License", label: "KiwiVision Video Analytics" },
    { id: "LPR License", label: "AutoVu ALPR Licenses" },
    { id: "Intercom License", label: "Sipelia Intercom Licenses" }
  ];

  container.innerHTML = `
    <div class="space-y-4">
      <div class="p-3 bg-slate-950/60 rounded-xl border border-slate-800 text-xs space-y-2">
        <div class="flex items-center gap-2 text-indigo-400 font-bold uppercase tracking-wider text-[11px]">
          <i data-lucide="key" class="w-4 h-4"></i>
          <span>${modeTitle}</span>
        </div>
        <p class="text-[11px] text-slate-400">Filter official Genetec Security Center SKUs, camera connections, failover roles, and Advantage SMAs.</p>
      </div>
      ${mode === "vms_software" ? `
      <div class="space-y-1.5">
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">License Category</span>
        ${licCategories.map(cat => `
          <button onclick="window.selectedVmsLicCategory='${cat.id}'; buildSidebarFilters(); runActiveFilter();"
            class="w-full text-left px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition flex items-center justify-between ${activeLicCat === cat.id ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/40 font-bold' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60 border border-transparent'}">
            <span>${cat.label}</span>
          </button>
        `).join('')}
      </div>
      ` : ''}
      <div class="pt-3 border-t border-slate-800/80 space-y-1.5">
        <span class="text-[10px] font-bold text-indigo-400 uppercase tracking-wider block mb-1">Official Genetec Reference Docs</span>
        <a href="Datasheets/Genetec/SystemRequirements.pdf" target="_blank" rel="noopener noreferrer" class="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-[11px] text-slate-300 transition">
          <span>System Requirements 5.14</span>
          <i data-lucide="external-link" class="w-3 h-3 text-indigo-400"></i>
        </a>
        <a href="Datasheets/Genetec/ProductCompatability.pdf" target="_blank" rel="noopener noreferrer" class="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-[11px] text-slate-300 transition">
          <span>Product Compatibility Matrix</span>
          <i data-lucide="external-link" class="w-3 h-3 text-indigo-400"></i>
        </a>
        <a href="Datasheets/Genetec/SupportedPlugins.pdf" target="_blank" rel="noopener noreferrer" class="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-[11px] text-slate-300 transition">
          <span>Supported Plugins & Drivers</span>
          <i data-lucide="external-link" class="w-3 h-3 text-indigo-400"></i>
        </a>
        <a href="Datasheets/Genetec/RSA.pdf" target="_blank" rel="noopener noreferrer" class="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-[11px] text-slate-300 transition">
          <span>RSA Surveillance Datasheet</span>
          <i data-lucide="external-link" class="w-3 h-3 text-indigo-400"></i>
        </a>
      </div>
    </div>
  `;
}