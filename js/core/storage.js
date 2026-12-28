// ==========================================
// STORAGE & PROJECT PERSISTENCE SERVICE (NetSelect Enterprise)
// Isolated LocalStorage, Multi-Project Snapshots, Unified Manifest Schema v2, JSON Import/Export
// ==========================================

// Global Security Utilities
if (typeof window.escapeHTML !== "function") {
  window.escapeHTML = function(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  };
}

if (typeof window.escapeJSAttr !== "function") {
  window.escapeJSAttr = function(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/\\/g, "\\x5c")
      .replace(/'/g, "\\x27")
      .replace(/"/g, "\\x22")
      .replace(/`/g, "\\x60")
      .replace(/</g, "\\x3c")
      .replace(/>/g, "\\x3e")
      .replace(/&/g, "\\x26")
      .replace(/\r/g, "\\r")
      .replace(/\n/g, "\\n");
  };
}

if (typeof window.escapeCSVCell !== "function") {
  window.escapeCSVCell = function(val) {
    if (val === null || val === undefined) return '""';
    let str = String(val);
    if (/^[=+\-@\t\r]/.test(str) && !/^-[0-9]+(\.[0-9]+)?$/.test(str)) {
      str = "'" + str;
    }
    return '"' + str.replace(/"/g, '""') + '"';
  };
}

if (typeof window.safeJsonParse !== "function") {
  window.safeJsonParse = function(raw, fallback = null) {
    if (!raw || typeof raw !== "string") return fallback;
    try {
      return JSON.parse(raw, (key, value) => {
        if (key === "__proto__" || key === "constructor" || key === "prototype") return undefined;
        return value;
      });
    } catch (e) {
      return fallback;
    }
  };
}

if (typeof window.safeCreateIcons !== "function") {
  window.safeCreateIcons = function(rootElement) {
    if (typeof lucide !== "undefined" && typeof lucide.createIcons === "function") {
      try {
        if (rootElement && rootElement instanceof Element) {
          lucide.createIcons({ root: rootElement });
        } else {
          lucide.createIcons();
        }
      } catch (e) {
        try { lucide.createIcons(); } catch (err) {}
      }
    }
  };
}

// ==========================================
// INDEXED-DB BLUEPRINT & BLOB OFFLOAD ENGINE
// Offloads and deduplicates heavy base64 floorplan rasters out of 5MB LocalStorage
// ==========================================
const BlueprintCache = new Map();

const NetSelectIDB = {
  DB_NAME: "netselect_enterprise_db",
  DB_VERSION: 1,
  STORE_BLUEPRINTS: "blueprints",
  _dbPromise: null,

  open() {
    if (this._dbPromise) return this._dbPromise;
    if (typeof indexedDB === "undefined") return Promise.resolve(null);
    this._dbPromise = new Promise((resolve) => {
      try {
        const req = indexedDB.open(this.DB_NAME, this.DB_VERSION);
        req.onupgradeneeded = (ev) => {
          const db = ev.target.result;
          if (!db.objectStoreNames.contains(this.STORE_BLUEPRINTS)) {
            db.createObjectStore(this.STORE_BLUEPRINTS, { keyPath: "ref" });
          }
        };
        req.onsuccess = (ev) => resolve(ev.target.result);
        req.onerror = () => resolve(null);
      } catch (e) {
        resolve(null);
      }
    });
    return this._dbPromise;
  },

  computeBlueprintRef(dataUrl) {
    let h1 = 0x811c9dc5;
    let h2 = 0x01000193;
    const len = dataUrl.length;
    const step = len > 16384 ? Math.floor(len / 8192) : 1;
    for (let i = 0; i < len; i += step) {
      const c = dataUrl.charCodeAt(i);
      h1 ^= c;
      h1 = Math.imul(h1, 0x01000193);
      h2 ^= (c + (i & 0xff));
      h2 = Math.imul(h2, 0x85ebca6b);
    }
    const hex1 = (h1 >>> 0).toString(16).padStart(8, "0");
    const hex2 = (h2 >>> 0).toString(16).padStart(8, "0");
    return `idb://bp_${hex1}${hex2}_${len}`;
  },

  async putBlueprint(ref, dataUrl) {
    if (!ref || !dataUrl) return false;
    BlueprintCache.set(ref, dataUrl);
    const db = await this.open();
    if (!db) return false;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(this.STORE_BLUEPRINTS, "readwrite");
        const store = tx.objectStore(this.STORE_BLUEPRINTS);
        store.put({ ref, dataUrl, updatedAt: Date.now() });
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch (e) {
        resolve(false);
      }
    });
  },

  async getBlueprint(ref) {
    if (!ref) return null;
    if (BlueprintCache.has(ref)) return BlueprintCache.get(ref);
    const db = await this.open();
    if (!db) return null;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(this.STORE_BLUEPRINTS, "readonly");
        const store = tx.objectStore(this.STORE_BLUEPRINTS);
        const req = store.get(ref);
        req.onsuccess = () => {
          const val = req.result ? req.result.dataUrl : null;
          if (val) BlueprintCache.set(ref, val);
          resolve(val);
        };
        req.onerror = () => resolve(null);
      } catch (e) {
        resolve(null);
      }
    });
  },

  async preloadAllToCache() {
    const db = await this.open();
    if (!db) return;
    try {
      const tx = db.transaction(this.STORE_BLUEPRINTS, "readonly");
      const store = tx.objectStore(this.STORE_BLUEPRINTS);
      const req = store.getAll();
      req.onsuccess = () => {
        const rows = req.result || [];
        rows.forEach((r) => {
          if (r && r.ref && r.dataUrl) {
            BlueprintCache.set(r.ref, r.dataUrl);
          }
        });
        if (typeof facilityFloors !== "undefined" && Array.isArray(facilityFloors)) {
          let hydratedAny = false;
          facilityFloors.forEach((f) => {
            if (f && typeof f.image === "string" && f.image.startsWith("idb://") && BlueprintCache.has(f.image)) {
              f.image = BlueprintCache.get(f.image);
              hydratedAny = true;
            }
          });
          if (hydratedAny && typeof renderCableCanvas === "function") {
            renderCableCanvas();
          }
        }
      };
    } catch (e) {}
  }
};

window.NetSelectIDB = NetSelectIDB;
window.BlueprintCache = BlueprintCache;
NetSelectIDB.preloadAllToCache();

const StorageService = {
  AUTO_SAVE_DEBOUNCE_MS: 300,
  VISITED_STORAGE_KEY: "netselect_has_visited",
  _autoSaveTimer: null,
  _pendingDeleteProjectId: null,
  _pendingClearAllProjects: false,
  _isReturningUserOnBoot: null,

  /**
   * Checks whether this browser has prior user visit state or saved/active project data.
   * Returns false on a user's very first visit to the site, and true on subsequent visits.
   */
  hasExistingUserState() {
    try {
      if (localStorage.getItem(this.VISITED_STORAGE_KEY) === "true") return true;
      const allSaved = this._getSavedProjectsIndex();
    const saved = allSaved.filter(p => this.getEffectiveProjectAccess(p.id).canView);
      if (saved.length > 0) return true;
      const activeId = localStorage.getItem("netselect_active_project_id");
      if (activeId && activeId !== "default") return true;
      const rawState = localStorage.getItem(`netselect_active_state_${activeId || "default"}`) || localStorage.getItem("netselect_active_state_v1");
      if (rawState) {
        const parsed = JSON.parse(rawState);
        if (parsed && ((Array.isArray(parsed.projectBOM) && parsed.projectBOM.length > 0) || (parsed.projectName && parsed.projectName !== "Default Project"))) {
          return true;
        }
      }
    } catch (e) {}
    return false;
  },

  /**
   * Offloads heavy base64 floorplan images into IndexedDB + BlueprintCache,
   * returning a lightweight cloned floors array safe for LocalStorage serialization.
   */
  offloadFloorBlueprints(floors) {
    if (!Array.isArray(floors)) return [];
    return floors.map((f) => {
      if (!f || typeof f !== "object") return f;
      const copy = JSON.parse(JSON.stringify(f));
      if (typeof copy.image === "string" && copy.image.startsWith("data:image/") && copy.image.length > 2048) {
        const ref = NetSelectIDB.computeBlueprintRef(copy.image);
        NetSelectIDB.putBlueprint(ref, copy.image);
        copy.image = ref;
      }
      return copy;
    });
  },

  /**
   * Restores idb:// blueprint references on a floor array from BlueprintCache (sync)
   * or IndexedDB (async fallback with optional re-render callback).
   */
  hydrateFloorBlueprints(floors, onAsyncHydrated = null) {
    if (!Array.isArray(floors)) return floors;
    let pendingAsync = 0;
    floors.forEach((f) => {
      if (!f || typeof f.image !== "string" || !f.image.startsWith("idb://")) return;
      const ref = f.image;
      if (BlueprintCache.has(ref)) {
        f.image = BlueprintCache.get(ref);
      } else {
        pendingAsync++;
        NetSelectIDB.getBlueprint(ref).then((dataUrl) => {
          if (dataUrl) {
            f.image = dataUrl;
          }
          pendingAsync--;
          if (pendingAsync === 0) {
            if (typeof onAsyncHydrated === "function") onAsyncHydrated();
            else if (typeof renderCableCanvas === "function") renderCableCanvas();
          }
        });
      }
    });
    return floors;
  },

  /**
   * Safely writes to LocalStorage with QuotaExceededError protection
   */
  safeSetItem(key, value) {
    try {
      localStorage.setItem(key, value);
      return true;
    } catch (e) {
      if (e.name === "QuotaExceededError" || e.code === 22 || e.code === 1014) {
        console.error("[StorageService] LocalStorage quota exceeded:", e);
        if (typeof showToast === "function") {
          showToast("Storage quota limit reached! Please export or delete older project snapshots.");
        }
      } else {
        console.error("[StorageService] LocalStorage write error:", e);
      }
      return false;
    }
  },

  /**
   * Returns the active project identifier
   */
  getActiveProjectId() {
    if (typeof FacilityStore !== "undefined" && typeof FacilityStore.getProjectId === "function") {
      return FacilityStore.getProjectId();
    }
    try {
      return localStorage.getItem("netselect_active_project_id") || "default";
    } catch (e) {
      return "default";
    }
  },

  /**
   * Returns the user-friendly name of the currently active project
   */
  getActiveProjectName() {
    try {
      const stored = localStorage.getItem("netselect_active_project_name");
      if (stored && stored.trim()) return stored.trim();
    } catch (e) {}
    const label = document.getElementById("activeProjectLabel");
    if (label && label.innerText && label.innerText.trim()) {
      return label.innerText.trim();
    }
    return "Default Project";
  },

  /**
   * Updates the active project name in storage and header UI
   */
  setActiveProjectName(name) {
    const clean = (name || "Project").replace(/[<>"'/]/g, '').trim().slice(0, 80) || "Project";
    this.safeSetItem("netselect_active_project_name", clean);
    const label = document.getElementById("activeProjectLabel");
    if (label) label.innerText = clean;
    const modalTitle = document.getElementById("modalActiveProjectTitle");
    if (modalTitle) modalTitle.innerText = clean;
    return clean;
  },

  /**
   * Schedules a debounced snapshot save
   */
  queueAutoSave() {
    if (this.isActiveProjectReadOnly()) return;
    clearTimeout(this._autoSaveTimer);
    this._autoSaveTimer = setTimeout(() => {
      this.saveStateToLocalStorage();
    }, this.AUTO_SAVE_DEBOUNCE_MS);
  },

  /**
   * Persists active workspace state to LocalStorage (project-isolated)
   */
  saveStateToLocalStorage() {
    if (this.isActiveProjectReadOnly()) return;
    try {
      const projId = this.getActiveProjectId();
      const projName = this.getActiveProjectName();
      const state = {
        projectName: projName,
        projectBOM: (typeof projectBOM !== "undefined" && Array.isArray(projectBOM)) ? projectBOM : [],
        demandCounts: (typeof demandCounts !== "undefined") ? demandCounts : {},
        extraHeadroomPercent: (typeof extraHeadroomPercent !== "undefined") ? extraHeadroomPercent : 20,
        globalSelectedTerm: typeof globalSelectedTerm !== "undefined" ? globalSelectedTerm : "1YR",
        cameraDesignMode: typeof window.cameraDesignMode !== "undefined" ? window.cameraDesignMode : "generic",
        sizers: this._captureRuntimeSizersState(),
        timestamp: Date.now()
      };
      this.safeSetItem(`netselect_active_state_${projId}`, JSON.stringify(state));
      this.safeSetItem("netselect_active_project_id", projId);
      this.safeSetItem("netselect_active_project_name", projName);
      this._lastSavedAt = state.timestamp;
      if (typeof this.updateHeaderSaveStatusPill === "function") {
        this.updateHeaderSaveStatusPill();
      }
    } catch (e) {
      console.warn("[StorageService] Failed to save active state:", e);
    }
  },

  /**
   * Restores workspace state from LocalStorage on page initialization
   */
  restoreStateFromLocalStorage() {
    try {
      if (this._isReturningUserOnBoot === null) {
        this._isReturningUserOnBoot = this.hasExistingUserState();
      }
      const projId = localStorage.getItem("netselect_active_project_id") || "default";
      const projName = localStorage.getItem("netselect_active_project_name") || "Default Project";

      if (typeof FacilityStore !== "undefined" && typeof FacilityStore.setProjectId === "function") {
        FacilityStore.setProjectId(projId);
      }

      this.setActiveProjectName(projName);

      const raw = localStorage.getItem(`netselect_active_state_${projId}`) || localStorage.getItem("netselect_active_state_v1");
      if (!raw) return;
      const parsed = JSON.parse(raw);

      if (Array.isArray(parsed.projectBOM) && typeof projectBOM !== "undefined") {
        projectBOM.length = 0;
        projectBOM.push(...parsed.projectBOM);
        if (typeof unbundleMultiQtyCameras === "function") {
          unbundleMultiQtyCameras(projectBOM);
        }
      }
      if (parsed.demandCounts && typeof demandCounts !== "undefined") {
        Object.assign(demandCounts, parsed.demandCounts);
      }
      if (typeof parsed.extraHeadroomPercent !== "undefined" && typeof extraHeadroomPercent !== "undefined") {
        extraHeadroomPercent = parsed.extraHeadroomPercent;
      }
      if (parsed.globalSelectedTerm && typeof globalSelectedTerm !== "undefined") {
        globalSelectedTerm = parsed.globalSelectedTerm;
      }
      if (parsed.cameraDesignMode && (parsed.cameraDesignMode === "generic" || parsed.cameraDesignMode === "specific")) {
        window.cameraDesignMode = parsed.cameraDesignMode;
        if (typeof cameraDesignMode !== "undefined") cameraDesignMode = parsed.cameraDesignMode;
      }
      if (parsed.sizers) {
        this._restoreRuntimeSizersState(parsed.sizers);
      }
    } catch (e) {
      console.warn("[StorageService] Failed to restore active state:", e);
    }
  },

  /**
   * Toggles the project manager modal
   */
  toggleProjectModal() {
    const modal = document.getElementById("projectModal");
    if (!modal) return;
    modal.classList.toggle("hidden");
    if (!modal.classList.contains("hidden")) {
      this.closeReturningUserModal();
      this._pendingDeleteProjectId = null;
      this._pendingClearAllProjects = false;
      this.renderSavedProjectsList();
      if (typeof renderProjectDefaultsSummary === "function") {
        renderProjectDefaultsSummary();
      }
    }
  },

  /**
   * Startup project prompt orchestrator:
   * 1) When a user accesses the site for the first time, starts the New Project Wizard dialog.
   * 2) When a user returns, opens the Returning User dialog asking whether to load an existing project or start a new one.
   */
  initStartupProjectPrompt() {
    const isReturning = this._isReturningUserOnBoot !== null
      ? this._isReturningUserOnBoot
      : this.hasExistingUserState();

    this.safeSetItem(this.VISITED_STORAGE_KEY, "true");
    this._isReturningUserOnBoot = true;

    if (!isReturning) {
      this.closeReturningUserModal();
      if (typeof openProjectWizardModal === "function") {
        openProjectWizardModal("create");
      }
    } else {
      this.openReturningUserModal();
    }
  },

  /**
   * Opens the Returning User startup modal asking whether to load an existing project or start a new one
   */
  openReturningUserModal() {
    const modal = document.getElementById("returningUserModal");
    if (!modal) return;
    const wizModal = document.getElementById("newProjectModal");
    if (wizModal) wizModal.classList.add("hidden");
    this.renderReturningUserModal();
    modal.classList.remove("hidden");
    safeCreateIcons(modal);
  },

  /**
   * Closes the Returning User startup modal
   */
  closeReturningUserModal() {
    const modal = document.getElementById("returningUserModal");
    if (modal) modal.classList.add("hidden");
  },

  /**
   * Continues with the currently restored active project from the Returning User startup modal
   */
  continueActiveProjectFromStartup() {
    this.closeReturningUserModal();
    const activeName = this.getActiveProjectName();
    if (typeof showToast === "function") {
      showToast(`Loaded active project: ${activeName}`);
    }
  },

  /**
   * Loads a specific saved project snapshot directly from the Returning User startup modal
   */
  loadProjectFromStartup(idOrIdx) {
    this.loadProjectSnapshot(idOrIdx);
    this.closeReturningUserModal();
  },

  /**
   * Launches the New Project Wizard from the Returning User startup modal
   */
  startNewProjectFromStartup(originMode = "blank") {
    this.closeReturningUserModal();
    if (typeof openProjectWizardModal === "function") {
      openProjectWizardModal("create", { originMode: originMode === "revision" ? "revision" : "blank" });
    }
  },

  /**
   * Renders the active workspace summary and saved projects list inside #returningUserModal
   */
  renderReturningUserModal() {
    const activeId = this.getActiveProjectId();
    const activeName = this.getActiveProjectName();
    const allSaved = this._getSavedProjectsIndex();
    const saved = allSaved.filter(p => this.getEffectiveProjectAccess(p.id).canView);

    const activeItemsCount = (typeof projectBOM !== "undefined" && Array.isArray(projectBOM))
      ? projectBOM.reduce((acc, i) => acc + (parseInt(i.qty, 10) || 1), 0)
      : 0;
    const activeTotalMsrp = (typeof projectBOM !== "undefined" && Array.isArray(projectBOM))
      ? projectBOM.reduce((acc, i) => acc + ((parseFloat(i.msrp) || 0) * (parseInt(i.qty, 10) || 1)), 0)
      : 0;

    const summaryEl = document.getElementById("returningUserActiveProjectSummary");
    if (summaryEl) {
      const safeActiveName = escapeHTML(activeName);
      summaryEl.innerHTML = `
        <div class="p-2.5 rounded-xl bg-slate-900/90 border border-indigo-500/30 flex items-center justify-between gap-2 text-xs">
          <div class="min-w-0">
            <div class="flex items-center gap-1.5">
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0"></span>
              <span class="font-bold text-white truncate">${safeActiveName}</span>
            </div>
            <div class="text-[10px] font-mono text-slate-400 mt-0.5">
              ${activeItemsCount} item${activeItemsCount === 1 ? "" : "s"} &bull; <span class="text-emerald-400 font-semibold">$${activeTotalMsrp.toLocaleString()}</span>
            </div>
          </div>
          <span class="px-1.5 py-0.5 rounded text-[9px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 shrink-0">CURRENT</span>
        </div>
      `;
    }

    const contLabelEl = document.getElementById("returningUserContinueActiveLabel");
    if (contLabelEl) {
      contLabelEl.textContent = `Continue "${activeName.length > 26 ? activeName.slice(0, 26) + "..." : activeName}"`;
    }

    const badgeEl = document.getElementById("returningUserSavedCountBadge");
    if (badgeEl) {
      badgeEl.textContent = `${saved.length} Saved`;
    }

    const listEl = document.getElementById("returningUserSavedProjectsList");
    if (!listEl) return;

    if (saved.length === 0) {
      listEl.innerHTML = `
        <div class="text-center py-4 px-4 border border-dashed border-slate-800 rounded-xl bg-slate-950/50 text-xs text-slate-400">
          No saved snapshots in browser storage yet. Use <strong class="text-indigo-300">Continue</strong> or <strong class="text-indigo-300">Import JSON</strong> above, or click <strong class="text-emerald-300">Start New Project Wizard</strong>.
        </div>
      `;
      return;
    }

    listEl.innerHTML = saved.map((proj) => {
      const safeName = escapeHTML(proj.name || "Untitled Project");
      const safeDate = escapeHTML(proj.date || "");
      const safeIdAttr = escapeJSAttr(proj.id);
      const itemsCount = parseInt(proj.itemsCount, 10) || 0;
      const totalMsrp = parseFloat(proj.totalMsrp) || 0;
      const isActive = (proj.id === activeId);
      const defs = this.getProjectDefaults(proj.id);
      const jobNum = defs?.metadata?.jobOpportunityNumber ? escapeHTML(defs.metadata.jobOpportunityNumber) : "";

      return `
        <div class="p-2.5 rounded-xl border transition-all ${
          isActive
            ? "bg-indigo-950/30 border-indigo-500/50 ring-1 ring-indigo-500/30"
            : "bg-slate-950/70 border-slate-800/80 hover:border-slate-700"
        } flex items-center justify-between gap-3 text-xs">
          <div class="min-w-0 flex-1">
            <div class="flex items-center gap-1.5 flex-wrap">
              <span class="font-bold text-white truncate">${safeName}</span>
              ${jobNum ? `<span class="px-1.5 py-0.2 rounded text-[9px] font-mono bg-slate-800 text-slate-300 border border-slate-700 shrink-0">${jobNum}</span>` : ""}
              ${isActive ? '<span class="px-1.5 py-0.2 rounded text-[9px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 shrink-0">ACTIVE</span>' : ""}
            </div>
            <div class="text-[10px] text-slate-400 font-mono mt-0.5 flex items-center gap-2">
              <span>${safeDate}</span>
              <span>&bull;</span>
              <span>${itemsCount} item${itemsCount === 1 ? "" : "s"}</span>
              <span>&bull;</span>
              <span class="text-emerald-400 font-semibold">$${totalMsrp.toLocaleString()}</span>
            </div>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <button type="button" onclick="StorageService.loadProjectFromStartup('${safeIdAttr}')" class="px-3 py-1.5 ${
              isActive
                ? "bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm"
                : "bg-slate-800 hover:bg-indigo-600 text-slate-200 hover:text-white border border-slate-700 hover:border-transparent"
            } font-bold rounded-lg text-[11px] transition-all flex items-center gap-1 cursor-pointer">
              <i data-lucide="folder-open" class="w-3 h-3"></i>
              <span>${isActive ? "Load / Resume" : "Load Project"}</span>
            </button>
          </div>
        </div>
      `;
    }).join("");

    safeCreateIcons(listEl);
  },

  /**
   * Retrieves the technical standards & subsystem defaults for a project
   */
  getProjectDefaults(projId = null) {
    const pId = projId || this.getActiveProjectId();
    try {
      const raw = localStorage.getItem(`netselect_project_defaults_${pId}`);
      if (raw) return JSON.parse(raw);
    } catch (e) {}

    if (typeof DEFAULT_PROJECT_STANDARDS !== "undefined") {
      const copy = JSON.parse(JSON.stringify(DEFAULT_PROJECT_STANDARDS));
      copy.metadata.projectName = this.getActiveProjectName();
      return copy;
    }

    return {
      metadata: {
        projectName: this.getActiveProjectName() || "New Project",
        jobOpportunityNumber: "",
        clientName: "",
        siteAddress: "",
        leadDesigner: ""
      },
      licensing: {
        globalSelectedTerm: typeof globalSelectedTerm !== "undefined" ? globalSelectedTerm : "1YR"
      },
      accessControl: {
        enabled: true,
        engine: "Genetec",
        readerProtocol: "osdp"
      },
      vms: {
        enabled: true,
        platform: "Genetec",
        cameraVendors: ["Axis Communications", "Hanwha Vision", "Avigilon"],
        retentionDays: 30,
        promptAnalytics: true,
        serversInScope: true,
        licensingInScope: true,
        headEndInScope: true
      },
      infrastructure: {
        racksInScope: true,
        powerInScope: true
      },
      cabling: {
        horizontalCategories: ["C6A-CMP-1K-BL"],
        compositeType: "AC-COMP-CMP-500",
        rackTermination: "patch_panels",
        patchCordLength: 0.5,
        patchCordColors: { security: "Yellow", data: "Blue" },
        fiberType: (typeof getProjectFiberType === "function") ? getProjectFiberType() : "mmf"
      }
    };
  },

  /**
   * Persists project-wide technical defaults and synchronizes runtime engines
   */
  setProjectDefaults(defaults, projId = null, opts = {}) {
    if (!defaults) return;
    const pId = projId || this.getActiveProjectId();
    if (!opts.skipEngineSync && !this._isApplyingBundle && pId === this.getActiveProjectId() && !this.guardWriteAccess("Update project technical standards")) {
      return null;
    }
    this.safeSetItem(`netselect_project_defaults_${pId}`, JSON.stringify(defaults));

    if (defaults.metadata?.projectName) {
      this.setActiveProjectName(defaults.metadata.projectName);
    }
    if (defaults.licensing?.globalSelectedTerm && typeof globalSelectedTerm !== "undefined") {
      globalSelectedTerm = defaults.licensing.globalSelectedTerm;
      const tSel = document.getElementById("globalLicTermSelect");
      if (tSel) tSel.value = globalSelectedTerm;
    }
    if (defaults.cabling?.fiberType && typeof setProjectFiberType === "function") {
      setProjectFiberType(defaults.cabling.fiberType, true, true);
    }
    if (defaults.cabling?.horizontalCategories?.length > 0 && typeof activeCableSku !== "undefined") {
      activeCableSku = defaults.cabling.horizontalCategories[0];
      const cSel = document.getElementById("cableSkuSelect");
      if (cSel) cSel.value = activeCableSku;
    }
    if (!opts.skipEngineSync && typeof syncRuntimeEnginesFromProjectDefaults === "function") {
      syncRuntimeEnginesFromProjectDefaults(defaults);
    }
    return defaults;
  },

  /**
   * Returns the canonical default permissions block for a new project (Private by default)
   */
  getDefaultProjectPermissions(ownerOverride = null) {
    const ownerEmail = String(
      ownerOverride ||
      (typeof AuthManager !== "undefined" && typeof AuthManager.getUserEmail === "function"
        ? AuthManager.getUserEmail()
        : "nperkins@orionsecuritysolutions.com")
    ).trim().toLowerCase();

    return {
      ownerEmail,
      visibility: "private", // "private" (default) | "org_view" | "org_edit"
      sharedWith: {},        // { "user@orionsecuritysolutions.com": "editor" | "viewer" }
      submittalLocked: false,
      lockedBy: null,
      updatedAt: Date.now()
    };
  },

  /**
   * Retrieves the project-level permissions & ACL configuration for a given project ID
   */
  getProjectPermissions(projId = null) {
    const pId = projId || this.getActiveProjectId();
    try {
      const raw = localStorage.getItem(`netselect_project_permissions_${pId}`);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          return {
            ownerEmail: String(parsed.ownerEmail || "nperkins@orionsecuritysolutions.com").trim().toLowerCase(),
            visibility: ["private", "org_view", "org_edit"].includes(parsed.visibility) ? parsed.visibility : "private",
            sharedWith: (parsed.sharedWith && typeof parsed.sharedWith === "object") ? parsed.sharedWith : {},
            submittalLocked: Boolean(parsed.submittalLocked),
            lockedBy: parsed.lockedBy ? String(parsed.lockedBy).trim().toLowerCase() : null,
            updatedAt: parsed.updatedAt || Date.now()
          };
        }
      }
    } catch (e) {}
    return this.getDefaultProjectPermissions();
  },

  /**
   * Persists project-level permissions & synchronizes index metadata and header indicators
   */
  setProjectPermissions(permissions, projId = null) {
    if (!permissions || typeof permissions !== "object") return null;
    const pId = projId || this.getActiveProjectId();
    const normalized = {
      ownerEmail: String(permissions.ownerEmail || "nperkins@orionsecuritysolutions.com").trim().toLowerCase(),
      visibility: ["private", "org_view", "org_edit"].includes(permissions.visibility) ? permissions.visibility : "private",
      sharedWith: (permissions.sharedWith && typeof permissions.sharedWith === "object") ? permissions.sharedWith : {},
      submittalLocked: Boolean(permissions.submittalLocked),
      lockedBy: permissions.lockedBy ? String(permissions.lockedBy).trim().toLowerCase() : null,
      updatedAt: Date.now()
    };
    this.safeSetItem(`netselect_project_permissions_${pId}`, JSON.stringify(normalized));

    // Also update bundle & saved quotes index if this project is saved
    try {
      const rawBundle = localStorage.getItem(`netselect_bundle_${pId}`);
      if (rawBundle) {
        const parsedBundle = JSON.parse(rawBundle);
        if (parsedBundle && typeof parsedBundle === "object") {
          parsedBundle.permissions = normalized;
          this.safeSetItem(`netselect_bundle_${pId}`, JSON.stringify(parsedBundle));
        }
      }
      const allSaved = this._getSavedProjectsIndex();
      const idx = allSaved.findIndex(s => s.id === pId);
      if (idx >= 0) {
        allSaved[idx].permissions = normalized;
        this.safeSetItem("netselect_saved_quotes", JSON.stringify(allSaved));
      }
    } catch (e) {}

    this.refreshProjectPermissionIndicators();
    return normalized;
  },

  getActiveProjectPermissions() {
    return this.getProjectPermissions(this.getActiveProjectId());
  },

  getEffectiveProjectAccess(projId = null) {
    const perms = this.getProjectPermissions(projId || this.getActiveProjectId());
    if (typeof AuthManager !== "undefined" && typeof AuthManager.getEffectiveProjectPermission === "function") {
      return AuthManager.getEffectiveProjectPermission(perms);
    }
    return {
      level: "owner",
      label: "Project Owner",
      canView: true,
      canEdit: true,
      canManageSharing: true,
      canLockSubmittal: true,
      canTransferOwnership: true,
      isReadOnly: false,
      isOwner: true,
      visibility: perms.visibility || "private",
      ownerEmail: perms.ownerEmail
    };
  },

  _isApplyingBundle: false,
  _lastReadOnlyNoticeAt: 0,

  isActiveProjectReadOnly() {
    if (this._isApplyingBundle) return false;
    return Boolean(this.getEffectiveProjectAccess().isReadOnly);
  },

  /**
   * Central Enterprise Write-Access Guard across all studios (BOM, Facility, Rack, Floorplan, Topology, Port Matrix, Revisions).
   * Returns true when editing is permitted, or false (with user guidance) when in Read-Only / Submittal-Locked mode.
   */
  guardWriteAccess(actionLabel = "Modify project") {
    if (this._isApplyingBundle) return true;
    const access = this.getEffectiveProjectAccess();
    if (!access || !access.isReadOnly) return true;

    const now = Date.now();
    if (now - this._lastReadOnlyNoticeAt > 1200) {
      this._lastReadOnlyNoticeAt = now;
      const canClone = !(typeof AuthManager !== "undefined" && typeof AuthManager.getOrgRoleMeta === "function" && !AuthManager.getOrgRoleMeta().canCreateProjects);
      const hint = access.isSubmittalLocked
        ? `Submittal Locked: Unlock Submittal Freeze${canClone ? ' or click "Clone as My Private Copy" in the top banner' : ''} to ${actionLabel.toLowerCase()}.`
        : `Read-Only Mode (${access.label}): ${canClone ? 'Click "Clone as My Private Copy" in the top banner to make edits.' : 'Your Entra ID role (OSS.Viewer) is Read-Only.'}`;
      if (typeof showToast === "function") {
        showToast(hint, "warning");
      }
      const banner = document.getElementById("projectReadOnlyBanner");
      if (banner && !banner.classList.contains("hidden")) {
        banner.classList.add("ring-2", "ring-amber-400");
        setTimeout(() => banner.classList.remove("ring-2", "ring-amber-400"), 900);
      }
    }
    return false;
  },

  /**
   * Updates the visibility badge next to the active project name and toggles the Read-Only banner
   */
  _lastSavedAt: null,

  /**
   * Updates the subtle Save Status Pill in the primary top header
   */
  updateHeaderSaveStatusPill() {
    const pill = document.getElementById("headerSaveStatusPill");
    const textEl = document.getElementById("headerSaveStatusText");
    if (!pill || !textEl) return;
    if (this.isActiveProjectReadOnly()) {
      textEl.textContent = "Read-Only";
      pill.title = "Project opened in Read-Only mode";
      return;
    }
    if (this._lastSavedAt) {
      const d = new Date(this._lastSavedAt);
      const hh = String(d.getHours()).padStart(2, "0");
      const mm = String(d.getMinutes()).padStart(2, "0");
      textEl.textContent = `Saved ${hh}:${mm}`;
      pill.title = `Last saved at ${d.toLocaleTimeString()} • Click or press Ctrl+S to save project snapshot`;
    } else {
      textEl.textContent = "Auto-Saved";
    }
  },

  refreshProjectPermissionIndicators() {
    const perms = this.getActiveProjectPermissions();
    const access = this.getEffectiveProjectAccess();

    const visBadge = document.getElementById("activeProjectVisibilityBadge");
    if (visBadge) {
      let icon = "lock";
      let text = "Private";
      let cls = "bg-slate-800/90 hover:bg-slate-700 text-slate-300 border-slate-700";

      if (perms.submittalLocked) {
        icon = "shield-check";
        text = "Submittal Locked";
        cls = "bg-amber-950/70 hover:bg-amber-900/80 text-amber-300 border-amber-500/40";
      } else if (perms.visibility === "org_edit") {
        icon = "globe";
        text = "Team Edit";
        cls = "bg-emerald-950/70 hover:bg-emerald-900/80 text-emerald-300 border-emerald-500/40";
      } else if (perms.visibility === "org_view") {
        icon = "users";
        text = "Team View";
        cls = "bg-sky-950/70 hover:bg-sky-900/80 text-sky-300 border-sky-500/40";
      } else if (perms.sharedWith && Object.keys(perms.sharedWith).length > 0) {
        const count = Object.keys(perms.sharedWith).length;
        icon = "user-check";
        text = `Shared (${count})`;
        cls = "bg-indigo-950/70 hover:bg-indigo-900/80 text-indigo-300 border-indigo-500/40";
      }

      visBadge.className = `px-1.5 py-0.5 rounded-md border text-[10px] font-bold inline-flex items-center gap-1 cursor-pointer transition-all ${cls}`;
      visBadge.title = `Project Permissions: ${text} • Owner: ${perms.ownerEmail} • Your Access: ${access.label}`;
      visBadge.innerHTML = `<i data-lucide="${icon}" class="w-2.5 h-2.5"></i><span>${escapeHTML(text)}</span>`;
      safeCreateIcons(visBadge);
    }

    const banner = document.getElementById("projectReadOnlyBanner");
    if (banner) {
      if (access.isReadOnly) {
        banner.classList.remove("hidden");
        banner.classList.add("flex");
        const unlockBtnHtml = (access.isSubmittalLocked && access.canLockSubmittal)
          ? `<button type="button" onclick="StorageService.toggleProjectSubmittalLock()" class="px-2.5 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500 text-amber-200 hover:text-slate-950 border border-amber-500/40 text-[11px] font-bold transition-colors cursor-pointer">Unlock Submittal</button>`
          : (access.isCheckedOutByOther && access.canTakeOverLock)
            ? `<button type="button" onclick="StorageService.takeOverProjectLock()" class="px-2.5 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500 text-amber-200 hover:text-slate-950 border border-amber-500/40 text-[11px] font-bold transition-colors cursor-pointer">Take Over Lock</button>`
            : "";

        banner.innerHTML = `
          <div class="flex items-center gap-2 min-w-0">
            <span class="px-2 py-0.5 rounded bg-amber-500/20 border border-amber-500/40 text-amber-300 font-mono text-[10px] font-bold shrink-0">
              ${access.isSubmittalLocked ? "SUBMITTAL LOCKED" : "READ-ONLY MODE"}
            </span>
            <span class="text-xs text-amber-100 truncate">
              ${escapeHTML(access.reason)}
            </span>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            ${unlockBtnHtml}
            <button type="button" onclick="StorageService.cloneActiveProjectAsPrivateCopy()" class="px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-bold flex items-center gap-1 transition-colors shadow-sm cursor-pointer">
              <i data-lucide="copy" class="w-3 h-3"></i>
              <span>Clone as My Private Copy</span>
            </button>
          </div>
        `;
        safeCreateIcons(banner);
      } else {
        banner.classList.add("hidden");
        banner.classList.remove("flex");
      }
    }
    this.updateHeaderSaveStatusPill();
  },

  /**
   * Clones the currently open project into a brand-new Private project owned by the current user
   */
  cloneActiveProjectAsPrivateCopy() {
    if (typeof AuthManager !== "undefined" && !AuthManager.getOrgRoleMeta().canCreateProjects) {
      if (typeof showToast === "function") {
        showToast("Your Entra ID role (OSS.Viewer) is Read-Only and cannot create cloud projects.");
      }
      return null;
    }
    const baseName = this.getActiveProjectName();
    const copyName = `${baseName} (Private Copy)`.slice(0, 80);
    const bundle = this.bundleCurrentProject(copyName);
    const newId = `proj-${Date.now()}`;
    bundle.projectId = newId;
    bundle.projectName = copyName;
    bundle.createdAt = new Date().toISOString();
    bundle.updatedAt = Date.now();
    bundle.permissions = this.getDefaultProjectPermissions();

    this.applyProjectBundle(bundle);
    this._upsertSavedQuote(newId, copyName, bundle);
    if (typeof showToast === "function") {
      showToast(`Created editable private copy: ${copyName}`);
    }
    return newId;
  },

  /**
   * Opens the Project Permissions & Sharing modal (#projectPermissionsModal)
   */
  openProjectPermissionsModal(projId = null) {
    this._permissionsModalTargetId = projId || this.getActiveProjectId();
    const modal = document.getElementById("projectPermissionsModal");
    if (!modal) return;
    this.renderProjectPermissionsModal(this._permissionsModalTargetId);
    modal.classList.remove("hidden");
    safeCreateIcons(modal);
  },

  closeProjectPermissionsModal() {
    const modal = document.getElementById("projectPermissionsModal");
    if (modal) modal.classList.add("hidden");
  },

  setProjectVisibility(visibility, projId = null) {
    const targetId = projId || this._permissionsModalTargetId || this.getActiveProjectId();
    const access = this.getEffectiveProjectAccess(targetId);
    if (!access.canManageSharing) {
      if (typeof showToast === "function") showToast("Only the Project Owner or an OSS Admin can change project visibility.");
      return;
    }
    const perms = this.getProjectPermissions(targetId);
    perms.visibility = ["private", "org_view", "org_edit"].includes(visibility) ? visibility : "private";
    this.setProjectPermissions(perms, targetId);
    this.renderProjectPermissionsModal(targetId);
    this.renderSavedProjectsList();
    if (typeof showToast === "function") {
      const labels = { private: "Private (Owner & Invited Only)", org_view: "Organization — Team Can View", org_edit: "Organization — Team Can Edit" };
      showToast(`Project visibility updated: ${labels[perms.visibility]}`);
    }
  },

  shareProjectWithUser(emailInput = null, roleInput = null, projId = null) {
    const targetId = projId || this._permissionsModalTargetId || this.getActiveProjectId();
    const access = this.getEffectiveProjectAccess(targetId);
    if (!access.canManageSharing) {
      if (typeof showToast === "function") showToast("Only the Project Owner or an OSS Admin can manage project collaborators.");
      return false;
    }

    const emailEl = document.getElementById("permInviteEmailInput");
    const roleEl = document.getElementById("permInviteRoleSelect");
    const email = String(emailInput !== null ? emailInput : (emailEl ? emailEl.value : "")).trim().toLowerCase();
    const role = String(roleInput !== null ? roleInput : (roleEl ? roleEl.value : "viewer")).trim().toLowerCase();

    if (!email || !email.includes("@")) {
      if (typeof showToast === "function") showToast("Please enter a valid @orionsecuritysolutions.com email address.");
      return false;
    }
    if (typeof AuthManager !== "undefined" && typeof AuthManager.isAllowedCorporateEmail === "function" && !AuthManager.isAllowedCorporateEmail(email)) {
      if (typeof showToast === "function") showToast("Collaborators must have an @orionsecuritysolutions.com or @orionsecurity.com email.");
      return false;
    }

    const perms = this.getProjectPermissions(targetId);
    if (email === perms.ownerEmail) {
      if (typeof showToast === "function") showToast(`${email} is already the Project Owner.`);
      return false;
    }

    perms.sharedWith = perms.sharedWith || {};
    perms.sharedWith[email] = (role === "editor") ? "editor" : "viewer";
    this.setProjectPermissions(perms, targetId);

    if (emailEl && emailInput === null) emailEl.value = "";
    this.renderProjectPermissionsModal(targetId);
    this.renderSavedProjectsList();
    if (typeof showToast === "function") {
      showToast(`Granted ${perms.sharedWith[email] === "editor" ? "Co-Editor" : "Read-Only Viewer"} access to ${email}`);
    }
    return true;
  },

  removeProjectCollaborator(email, projId = null) {
    const targetId = projId || this._permissionsModalTargetId || this.getActiveProjectId();
    const access = this.getEffectiveProjectAccess(targetId);
    if (!access.canManageSharing) return;
    const clean = String(email || "").trim().toLowerCase();
    const perms = this.getProjectPermissions(targetId);
    if (perms.sharedWith && perms.sharedWith[clean]) {
      delete perms.sharedWith[clean];
      this.setProjectPermissions(perms, targetId);
      this.renderProjectPermissionsModal(targetId);
      this.renderSavedProjectsList();
      if (typeof showToast === "function") showToast(`Revoked access for ${clean}`);
    }
  },

  toggleProjectSubmittalLock(projId = null) {
    const targetId = projId || this._permissionsModalTargetId || this.getActiveProjectId();
    const access = this.getEffectiveProjectAccess(targetId);
    if (!access.canLockSubmittal) {
      if (typeof showToast === "function") showToast("Only Project Owners, Lead Engineers (OSS.LeadEngineer), or Admins can toggle Submittal Lock.");
      return;
    }
    const perms = this.getProjectPermissions(targetId);
    perms.submittalLocked = !perms.submittalLocked;
    this.setProjectPermissions(perms, targetId);
    this.renderProjectPermissionsModal(targetId);
    this.renderSavedProjectsList();
    if (typeof showToast === "function") {
      showToast(perms.submittalLocked ? "Submittal Lock enabled — Project is now frozen in Read-Only mode." : "Submittal Lock released — Project is now editable.");
    }
  },

  transferProjectOwnership(newOwnerInput = null, projId = null) {
    const targetId = projId || this._permissionsModalTargetId || this.getActiveProjectId();
    const access = this.getEffectiveProjectAccess(targetId);
    if (!access.canTransferOwnership) {
      if (typeof showToast === "function") showToast("Only the Project Owner or an OSS Admin can transfer project ownership.");
      return false;
    }
    const inputEl = document.getElementById("permTransferOwnerInput");
    const newOwner = String(newOwnerInput !== null ? newOwnerInput : (inputEl ? inputEl.value : "")).trim().toLowerCase();
    if (!newOwner || !newOwner.includes("@")) {
      if (typeof showToast === "function") showToast("Enter a valid @orionsecuritysolutions.com email to transfer ownership.");
      return false;
    }
    if (typeof AuthManager !== "undefined" && typeof AuthManager.isAllowedCorporateEmail === "function" && !AuthManager.isAllowedCorporateEmail(newOwner)) {
      if (typeof showToast === "function") showToast("New owner must be an @orionsecuritysolutions.com or @orionsecurity.com account.");
      return false;
    }
    const perms = this.getProjectPermissions(targetId);
    const prevOwner = perms.ownerEmail;
    perms.ownerEmail = newOwner;
    perms.sharedWith = perms.sharedWith || {};
    if (prevOwner && prevOwner !== newOwner) {
      perms.sharedWith[prevOwner] = "editor";
    }
    delete perms.sharedWith[newOwner];
    this.setProjectPermissions(perms, targetId);
    this.renderProjectPermissionsModal(targetId);
    this.renderSavedProjectsList();
    if (typeof showToast === "function") {
      showToast(`Transferred project ownership to ${newOwner}`);
    }
    return true;
  },

  takeOverProjectLock(projId = null) {
    const targetId = projId || this.getActiveProjectId();
    const perms = this.getProjectPermissions(targetId);
    const myEmail = (typeof AuthManager !== "undefined" && typeof AuthManager.getUserEmail === "function")
      ? AuthManager.getUserEmail()
      : "nperkins@orionsecuritysolutions.com";
    perms.lockedBy = myEmail;
    this.setProjectPermissions(perms, targetId);
    this.renderProjectPermissionsModal(targetId);
    if (typeof showToast === "function") {
      showToast(`Checked out edit lock for ${myEmail}`);
    }
  },

  renderProjectPermissionsModal(projId = null) {
    const bodyEl = document.getElementById("projectPermissionsModalBody");
    if (!bodyEl) return;
    const targetId = projId || this._permissionsModalTargetId || this.getActiveProjectId();
    const perms = this.getProjectPermissions(targetId);
    const access = this.getEffectiveProjectAccess(targetId);
    const allSaved = this._getSavedProjectsIndex();
    const saved = allSaved.filter(p => this.getEffectiveProjectAccess(p.id).canView);
    const entry = saved.find(s => s.id === targetId);
    const projName = (targetId === this.getActiveProjectId())
      ? this.getActiveProjectName()
      : (entry ? entry.name : "Project");

    const titleEl = document.getElementById("projectPermissionsModalTitle");
    if (titleEl) titleEl.textContent = projName;

    const roleMeta = (typeof AuthManager !== "undefined" && typeof AuthManager.getOrgRoleMeta === "function")
      ? AuthManager.getOrgRoleMeta()
      : { entraValue: "OSS.Designer", label: "Designer", badgeClass: "bg-indigo-500/20 text-indigo-300 border-indigo-500/40" };
    const currentEmail = (typeof AuthManager !== "undefined" && typeof AuthManager.getUserEmail === "function")
      ? AuthManager.getUserEmail()
      : "nperkins@orionsecuritysolutions.com";

    const sharedEntries = Object.entries(perms.sharedWith || {});
    const disabledAttr = access.canManageSharing ? "" : "disabled";

    const visOptions = [
      {
        id: "private",
        icon: "lock",
        title: "Private (Default)",
        desc: "Visible only to Project Owner, explicitly invited teammates below, and OSS.Admin."
      },
      {
        id: "org_view",
        icon: "users",
        title: "Organization — Team Can View (Read-Only)",
        desc: "All @orionsecuritysolutions.com users can open in Read-Only mode or clone a private copy."
      },
      {
        id: "org_edit",
        icon: "globe",
        title: "Organization — Team Can Edit",
        desc: "All @orionsecuritysolutions.com Designers & Lead Engineers can check out and edit."
      }
    ];

    bodyEl.innerHTML = `
      <!-- Top Identity & Access Summary Card -->
      <div class="p-3.5 rounded-xl bg-slate-950/90 border border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div class="space-y-0.5">
          <div class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Project Owner</div>
          <div class="text-xs font-mono font-bold text-white flex items-center gap-1.5">
            <i data-lucide="crown" class="w-3.5 h-3.5 text-amber-400"></i>
            <span>${escapeHTML(perms.ownerEmail)}</span>
          </div>
        </div>
        <div class="space-y-0.5 text-right">
          <div class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Your Effective Access (${escapeHTML(currentEmail)})</div>
          <div class="flex items-center justify-end gap-1.5">
            <span class="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold border ${roleMeta.badgeClass}">
              ${escapeHTML(roleMeta.entraValue)}
            </span>
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${access.isReadOnly ? "bg-amber-500/20 text-amber-300 border border-amber-500/40" : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"}">
              ${escapeHTML(access.label)}
            </span>
          </div>
        </div>
      </div>

      <!-- Visibility Selection -->
      <div class="space-y-2">
        <label class="block text-[11px] font-bold uppercase tracking-wider text-slate-300">
          1. Project Visibility (Default: Private)
        </label>
        <div class="grid grid-cols-1 gap-2">
          ${visOptions.map(opt => {
            const active = perms.visibility === opt.id;
            return `
              <button type="button" ${disabledAttr} onclick="StorageService.setProjectVisibility('${opt.id}', '${escapeJSAttr(targetId)}')" class="w-full text-left p-3 rounded-xl border transition-all flex items-start gap-3 ${
                active
                  ? "bg-indigo-950/40 border-indigo-500/60 ring-1 ring-indigo-500/30"
                  : "bg-slate-950/60 border-slate-800/90 hover:border-slate-700"
              } ${access.canManageSharing ? "cursor-pointer" : "opacity-60 cursor-not-allowed"}">
                <div class="p-1.5 rounded-lg ${active ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/40" : "bg-slate-900 text-slate-400 border border-slate-800"} shrink-0 mt-0.5">
                  <i data-lucide="${opt.icon}" class="w-4 h-4"></i>
                </div>
                <div class="flex-1 min-w-0">
                  <div class="flex items-center justify-between gap-2">
                    <span class="text-xs font-bold text-white">${escapeHTML(opt.title)}</span>
                    ${active ? '<span class="px-2 py-0.5 rounded text-[9px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">ACTIVE</span>' : ""}
                  </div>
                  <div class="text-[11px] text-slate-400 mt-0.5">${escapeHTML(opt.desc)}</div>
                </div>
              </button>
            `;
          }).join("")}
        </div>
      </div>

      <!-- Collaborator Access List (sharedWith) -->
      <div class="space-y-2 pt-1">
        <div class="flex items-center justify-between">
          <label class="block text-[11px] font-bold uppercase tracking-wider text-slate-300">
            2. Invited Collaborators (${sharedEntries.length})
          </label>
          <span class="text-[10px] text-slate-400">Works even when project visibility is Private</span>
        </div>

        ${access.canManageSharing ? `
          <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
            <input type="email" id="permInviteEmailInput" placeholder="engineer@orionsecuritysolutions.com" class="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white font-mono focus:outline-none focus:border-indigo-500" />
            <select id="permInviteRoleSelect" class="bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 font-semibold focus:outline-none focus:border-indigo-500">
              <option value="editor">Co-Editor (Can Edit)</option>
              <option value="viewer">Reviewer (Read-Only)</option>
            </select>
            <button type="button" onclick="StorageService.shareProjectWithUser(null, null, '${escapeJSAttr(targetId)}')" class="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer shrink-0">
              <i data-lucide="user-plus" class="w-3.5 h-3.5"></i>
              <span>Add / Update</span>
            </button>
          </div>
        ` : ""}

        <div class="space-y-1.5 max-h-40 overflow-y-auto">
          ${sharedEntries.length === 0 ? `
            <div class="text-center py-3 px-4 rounded-xl border border-dashed border-slate-800 bg-slate-950/40 text-xs text-slate-400">
              No individual collaborators invited yet.
            </div>
          ` : sharedEntries.map(([email, role]) => `
            <div class="px-3 py-2 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center justify-between gap-2 text-xs">
              <div class="flex items-center gap-2 min-w-0">
                <i data-lucide="user" class="w-3.5 h-3.5 text-slate-400 shrink-0"></i>
                <span class="font-mono text-slate-200 truncate">${escapeHTML(email)}</span>
              </div>
              <div class="flex items-center gap-2 shrink-0">
                ${access.canManageSharing ? `
                  <select onchange="StorageService.shareProjectWithUser('${escapeJSAttr(email)}', this.value, '${escapeJSAttr(targetId)}')" class="bg-slate-900 border border-slate-700 rounded-lg px-2 py-0.5 text-[11px] text-slate-200 font-semibold">
                    <option value="editor" ${role === "editor" ? "selected" : ""}>Co-Editor</option>
                    <option value="viewer" ${role === "viewer" ? "selected" : ""}>Reviewer (Read-Only)</option>
                  </select>
                  <button type="button" onclick="StorageService.removeProjectCollaborator('${escapeJSAttr(email)}', '${escapeJSAttr(targetId)}')" class="p-1 text-slate-400 hover:text-rose-400 rounded transition-colors cursor-pointer" title="Revoke access">
                    <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                  </button>
                ` : `
                  <span class="px-2 py-0.5 rounded text-[10px] font-bold ${role === "editor" ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/40" : "bg-slate-800 text-slate-300 border border-slate-700"}">
                    ${role === "editor" ? "Co-Editor" : "Reviewer (Read-Only)"}
                  </span>
                `}
              </div>
            </div>
          `).join("")}
        </div>
      </div>

      <!-- Submittal Freeze & Ownership Controls -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-slate-800">
        <div class="p-3 rounded-xl bg-slate-950/70 border border-slate-800 flex flex-col justify-between gap-2">
          <div>
            <div class="text-xs font-bold text-white flex items-center gap-1.5">
              <i data-lucide="shield-check" class="w-3.5 h-3.5 text-amber-400"></i>
              <span>Submittal Baseline Freeze</span>
            </div>
            <div class="text-[10px] text-slate-400 mt-0.5">
              Locks the project in Read-Only mode so quoted BOMs &amp; drawings cannot be accidentally altered.
            </div>
          </div>
          <button type="button" ${access.canLockSubmittal ? "" : "disabled"} onclick="StorageService.toggleProjectSubmittalLock('${escapeJSAttr(targetId)}')" class="w-full px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
            perms.submittalLocked
              ? "bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40"
              : "bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700"
          } ${access.canLockSubmittal ? "cursor-pointer" : "opacity-50 cursor-not-allowed"}">
            ${perms.submittalLocked ? "Unlock Submittal Freeze" : "Freeze as Locked Submittal"}
          </button>
        </div>

        <div class="p-3 rounded-xl bg-slate-950/70 border border-slate-800 flex flex-col justify-between gap-2">
          <div>
            <div class="text-xs font-bold text-white flex items-center gap-1.5">
              <i data-lucide="user-Check" class="w-3.5 h-3.5 text-sky-400"></i>
              <span>Transfer Ownership</span>
            </div>
            <div class="text-[10px] text-slate-400 mt-0.5">
              Reassign project owner to another Orion engineer (current owner remains a Co-Editor).
            </div>
          </div>
          <div class="flex items-center gap-1.5">
            <input type="email" id="permTransferOwnerInput" ${access.canTransferOwnership ? "" : "disabled"} placeholder="new.owner@orionsecuritysolutions.com" class="flex-1 min-w-0 bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-[11px] text-white font-mono focus:outline-none focus:border-indigo-500" />
            <button type="button" ${access.canTransferOwnership ? "" : "disabled"} onclick="StorageService.transferProjectOwnership(null, '${escapeJSAttr(targetId)}')" class="px-2.5 py-1 bg-slate-800 hover:bg-sky-600 text-slate-200 hover:text-white border border-slate-700 rounded-lg text-[11px] font-bold transition-colors ${access.canTransferOwnership ? "cursor-pointer" : "opacity-50 cursor-not-allowed"}">
              Transfer
            </button>
          </div>
        </div>
      </div>
    `;

    safeCreateIcons(bodyEl);
  },

  /**
   * Captures live in-memory state of all engineering sizer studios for per-project persistence
   */
  _captureRuntimeSizersState() {
    const out = {};
    try {
      if (typeof VideoStorageSizer !== "undefined" && VideoStorageSizer.state) {
        out.videoStorage = JSON.parse(JSON.stringify(VideoStorageSizer.state));
      }
      if (typeof window.genetecLicensingConfig === "object" && window.genetecLicensingConfig) {
        out.genetecLicensing = JSON.parse(JSON.stringify(window.genetecLicensingConfig));
      } else if (typeof GenetecLicensingSizer !== "undefined" && typeof GenetecLicensingSizer.getDefaultConfig === "function") {
        out.genetecLicensing = GenetecLicensingSizer.getDefaultConfig();
      }
      if (typeof window.milestoneLicensingConfig === "object" && window.milestoneLicensingConfig) {
        out.milestoneLicensing = JSON.parse(JSON.stringify(window.milestoneLicensingConfig));
      } else if (typeof MilestoneLicensingSizer !== "undefined" && typeof MilestoneLicensingSizer.getDefaultConfig === "function") {
        out.milestoneLicensing = MilestoneLicensingSizer.getDefaultConfig();
      }
      if (typeof window.activeVmsLicensingVendor === "string") {
        out.activeVmsLicensingVendor = window.activeVmsLicensingVendor;
      }
      if (typeof ClientWorkstationSizer !== "undefined" && ClientWorkstationSizer.state) {
        out.workstation = JSON.parse(JSON.stringify(ClientWorkstationSizer.state));
      }
    } catch (e) {}
    return out;
  },

  /**
   * Restores engineering sizer studio states when switching or loading a project
   */
  _restoreRuntimeSizersState(sizers) {
    try {
      const s = (sizers && typeof sizers === "object") ? sizers : {};
      if (typeof VideoStorageSizer !== "undefined" && VideoStorageSizer.state) {
        if (!this._defaultVideoStorageState) {
          this._defaultVideoStorageState = JSON.parse(JSON.stringify(VideoStorageSizer.state));
        }
        Object.assign(
          VideoStorageSizer.state,
          JSON.parse(JSON.stringify(this._defaultVideoStorageState)),
          s.videoStorage ? JSON.parse(JSON.stringify(s.videoStorage)) : {}
        );
      }
      if (typeof GenetecLicensingSizer !== "undefined" && typeof GenetecLicensingSizer.getDefaultConfig === "function") {
        window.genetecLicensingConfig = Object.assign(
          GenetecLicensingSizer.getDefaultConfig(),
          s.genetecLicensing ? JSON.parse(JSON.stringify(s.genetecLicensing)) : {}
        );
      } else if (s.genetecLicensing) {
        window.genetecLicensingConfig = JSON.parse(JSON.stringify(s.genetecLicensing));
      }
      if (typeof MilestoneLicensingSizer !== "undefined" && typeof MilestoneLicensingSizer.getDefaultConfig === "function") {
        window.milestoneLicensingConfig = Object.assign(
          MilestoneLicensingSizer.getDefaultConfig(),
          s.milestoneLicensing ? JSON.parse(JSON.stringify(s.milestoneLicensing)) : {}
        );
      } else if (s.milestoneLicensing) {
        window.milestoneLicensingConfig = JSON.parse(JSON.stringify(s.milestoneLicensing));
      }
      if (s.activeVmsLicensingVendor === "milestone" || s.activeVmsLicensingVendor === "genetec") {
        window.activeVmsLicensingVendor = s.activeVmsLicensingVendor;
        window.videoVmsVendor = s.activeVmsLicensingVendor;
      }
      if (typeof ClientWorkstationSizer !== "undefined" && ClientWorkstationSizer.state) {
        if (!this._defaultWorkstationState) {
          this._defaultWorkstationState = JSON.parse(JSON.stringify(ClientWorkstationSizer.state));
        }
        Object.assign(
          ClientWorkstationSizer.state,
          JSON.parse(JSON.stringify(this._defaultWorkstationState)),
          s.workstation ? JSON.parse(JSON.stringify(s.workstation)) : {}
        );
      }
    } catch (e) {}
  },

  /**
   * Gathers all subsystem data for the active project into a complete, portable bundle (Schema v2.2.0)
   */
  bundleCurrentProject(nameOverride = null) {
    const projId = this.getActiveProjectId();
    const projName = nameOverride || this.getActiveProjectName();

    let facilityHierarchy = {
      floors: [],
      spaces: [],
      enclosures: [],
      endpoints: []
    };

    if (typeof FacilityStore !== "undefined") {
      try {
        if (typeof FacilityStore.getFloors === "function") facilityHierarchy.floors = FacilityStore.getFloors();
        if (typeof FacilityStore.getSpaces === "function") facilityHierarchy.spaces = FacilityStore.getSpaces();
        if (typeof FacilityStore.getEnclosures === "function") facilityHierarchy.enclosures = FacilityStore.getEnclosures();
        if (typeof FacilityStore.getEndpoints === "function") facilityHierarchy.endpoints = FacilityStore.getEndpoints();
      } catch (e) {}
    }

    let physicalCanvas = null;
    if (typeof facilityFloors !== "undefined" && Array.isArray(facilityFloors)) {
      physicalCanvas = {
        activeFloorId: typeof activeFloorId !== "undefined" ? activeFloorId : "floor-1",
        activeCableSku: typeof activeCableSku !== "undefined" ? activeCableSku : "CAT6A-UTP-PLEN",
        useOrthogonalRouting: typeof useOrthogonalRouting !== "undefined" ? useOrthogonalRouting : false,
        facilityFloors: JSON.parse(JSON.stringify(facilityFloors))
      };
    } else {
      try {
        const rawFac = localStorage.getItem(`netselect_facility_${projId}`);
        if (rawFac) physicalCanvas = JSON.parse(rawFac);
      } catch (e) {}
    }

    if (physicalCanvas && Array.isArray(physicalCanvas.facilityFloors)) {
      this.hydrateFloorBlueprints(physicalCanvas.facilityFloors);
    }

    let topologyPositions = {};
    try {
      const rawTopo = localStorage.getItem(`netselect_topo_pos_${projId}`);
      if (rawTopo) topologyPositions = JSON.parse(rawTopo);
    } catch (e) {}

    const rackHeights = {};
    const rackPdus = {};
    const rackVerticalChannels = {};
    const rackPduSkus = {};
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (!k) continue;
        if (k.startsWith(`netselect_rack_height_${projId}_`)) {
          const rackId = k.replace(`netselect_rack_height_${projId}_`, '');
          rackHeights[rackId] = parseInt(localStorage.getItem(k), 10) || 42;
        } else if (k.startsWith(`netselect_rack_pdu_${projId}_`)) {
          const rackId = k.replace(`netselect_rack_pdu_${projId}_`, '');
          rackPdus[rackId] = localStorage.getItem(k);
        } else if (k.startsWith(`netselect_rack_vchan_${projId}_`)) {
          const rackId = k.replace(`netselect_rack_vchan_${projId}_`, '');
          try { rackVerticalChannels[rackId] = JSON.parse(localStorage.getItem(k)); } catch (e) {}
        } else if (k.startsWith(`netselect_rack_pdu_sku_a_${projId}_`)) {
          const rackId = k.replace(`netselect_rack_pdu_sku_a_${projId}_`, '');
          rackPduSkus[rackId] = Object.assign(rackPduSkus[rackId] || {}, { a: localStorage.getItem(k) });
        } else if (k.startsWith(`netselect_rack_pdu_sku_b_${projId}_`)) {
          const rackId = k.replace(`netselect_rack_pdu_sku_b_${projId}_`, '');
          rackPduSkus[rackId] = Object.assign(rackPduSkus[rackId] || {}, { b: localStorage.getItem(k) });
        } else if (k.startsWith(`netselect_rack_pdu_sku_horiz_${projId}_`)) {
          const rackId = k.replace(`netselect_rack_pdu_sku_horiz_${projId}_`, '');
          rackPduSkus[rackId] = Object.assign(rackPduSkus[rackId] || {}, { horiz: localStorage.getItem(k) });
        }
      }
    } catch (e) {}

    let revisionsList = [];
    try {
      const rawRevs = localStorage.getItem(`netselect_project_revisions_${projId}`);
      if (rawRevs) {
        const parsedRevs = JSON.parse(rawRevs);
        if (Array.isArray(parsedRevs)) revisionsList = parsedRevs;
      }
    } catch (e) {}

    let walkAuditState = null;
    try {
      const rawWalk = localStorage.getItem(`netselect_walk_audit_${projId}`);
      if (rawWalk) walkAuditState = JSON.parse(rawWalk);
    } catch (e) {}

    return {
      schemaVersion: window.SCHEMA_VERSION || "2.2.0",
      appVersion: window.APP_VERSION || "0.11.0-beta.14",
      projectId: projId,
      projectName: projName,
      createdAt: new Date().toISOString(),
      updatedAt: Date.now(),
      globalSelectedTerm: typeof globalSelectedTerm !== "undefined" ? globalSelectedTerm : "1YR",
      cameraDesignMode: typeof window.cameraDesignMode !== "undefined" ? window.cameraDesignMode : "generic",
      calculator: {
        demandCounts: typeof demandCounts !== "undefined" ? JSON.parse(JSON.stringify(demandCounts)) : { af: 0, at: 0, bt60: 0, bt90: 0 },
        extraHeadroomPercent: typeof extraHeadroomPercent !== "undefined" ? extraHeadroomPercent : 20
      },
      projectBOM: (typeof projectBOM !== "undefined" && Array.isArray(projectBOM)) ? JSON.parse(JSON.stringify(projectBOM)) : [],
      facilityHierarchy,
      physicalCanvas,
      topology: {
        positions: topologyPositions
      },
      rackSettings: {
        heights: rackHeights,
        pdus: rackPdus,
        verticalChannels: rackVerticalChannels,
        pduSkus: rackPduSkus
      },
      sizers: this._captureRuntimeSizersState(),
      revisions: revisionsList,
      walkAudit: walkAuditState,
      projectFiberType: (typeof getProjectFiberType === "function") ? getProjectFiberType() : "mmf",
      linkInterconnectOverrides: (typeof getLinkInterconnectOverrides === "function") ? getLinkInterconnectOverrides() : {},
      projectDefaults: this.getProjectDefaults(projId),
      permissions: this.getProjectPermissions(projId)
    };
  },

  /**
   * Applies a complete project bundle to active memory and storage
   */
  applyProjectBundle(bundle) {
    if (!bundle || typeof bundle !== "object") return;
    this._isApplyingBundle = true;
    try {

    clearTimeout(this._autoSaveTimer);
    if (typeof FacilityStore !== "undefined" && FacilityStore._notifyTimer) {
      clearTimeout(FacilityStore._notifyTimer);
      FacilityStore._notifyTimer = null;
    }

    const projId = bundle.projectId || `proj-${Date.now()}`;
    const projName = bundle.projectName || "Project";

    // 1. Update Project ID and Name in FacilityStore and LocalStorage
    if (typeof FacilityStore !== "undefined" && typeof FacilityStore.setProjectId === "function") {
      FacilityStore.setProjectId(projId);
    }
    this.safeSetItem("netselect_active_project_id", projId);
    this.setActiveProjectName(projName);

    // 2. Restore BOM
    const bomData = Array.isArray(bundle.projectBOM) ? bundle.projectBOM : (Array.isArray(bundle.bom) ? bundle.bom : []);
    if (typeof projectBOM !== "undefined") {
      projectBOM.length = 0;
      projectBOM.push(...bomData);
    }

    // 3. Restore Calculator Demands & Headroom
    const demands = bundle.calculator?.demandCounts || bundle.demandCounts;
    if (demands && typeof demandCounts !== "undefined") {
      Object.assign(demandCounts, {
        af: Math.max(0, parseInt(demands.af, 10) || 0),
        at: Math.max(0, parseInt(demands.at, 10) || 0),
        bt60: Math.max(0, parseInt(demands.bt60, 10) || 0),
        bt90: Math.max(0, parseInt(demands.bt90, 10) || 0)
      });
    }

    const hr = bundle.calculator?.extraHeadroomPercent ?? bundle.extraHeadroomPercent;
    if (typeof hr !== "undefined" && typeof extraHeadroomPercent !== "undefined") {
      extraHeadroomPercent = Math.min(100, Math.max(0, parseFloat(hr) || 20));
    }

    // 4. Restore Global Selected Term (Licensing)
    const term = bundle.globalSelectedTerm || bundle.metadata?.globalSelectedTerm;
    if (term && typeof globalSelectedTerm !== "undefined") {
      globalSelectedTerm = term;
    }

    // 5. Restore Facility Hierarchy (Floors, Spaces, Enclosures, Endpoints)
    if (bundle.facilityHierarchy) {
      if (Array.isArray(bundle.facilityHierarchy.floors)) {
        this.safeSetItem(`netselect_fac_floors_${projId}`, JSON.stringify(bundle.facilityHierarchy.floors));
      }
      if (Array.isArray(bundle.facilityHierarchy.spaces)) {
        this.safeSetItem(`netselect_fac_spaces_${projId}`, JSON.stringify(bundle.facilityHierarchy.spaces));
      }
      if (Array.isArray(bundle.facilityHierarchy.enclosures)) {
        this.safeSetItem(`netselect_fac_enclosures_${projId}`, JSON.stringify(bundle.facilityHierarchy.enclosures));
      }
      if (Array.isArray(bundle.facilityHierarchy.endpoints)) {
        this.safeSetItem(`netselect_fac_endpoints_${projId}`, JSON.stringify(bundle.facilityHierarchy.endpoints));
      }
    }

    // 6. Restore Physical Canvas Data (offloading blueprints before LocalStorage write)
    const physData = bundle.physicalCanvas || bundle.facilityData;
    if (physData) {
      const physForStorage = JSON.parse(JSON.stringify(physData));
      if (Array.isArray(physForStorage.facilityFloors)) {
        physForStorage.facilityFloors = this.offloadFloorBlueprints(physForStorage.facilityFloors);
      }
      this.safeSetItem(`netselect_facility_${projId}`, JSON.stringify(physForStorage));
    }
    if (typeof loadFacilityState === "function") {
      loadFacilityState();
    }

    // 7. Restore Topology Positions
    if (bundle.topology?.positions) {
      this.safeSetItem(`netselect_topo_pos_${projId}`, JSON.stringify(bundle.topology.positions));
    }

    // 8. Restore Rack Settings (project-isolated)
    if (bundle.rackSettings?.heights) {
      Object.entries(bundle.rackSettings.heights).forEach(([rackId, h]) => {
        this.safeSetItem(`netselect_rack_height_${projId}_${rackId}`, String(h));
      });
    }
    if (bundle.rackSettings?.pdus) {
      Object.entries(bundle.rackSettings.pdus).forEach(([rackId, pdu]) => {
        this.safeSetItem(`netselect_rack_pdu_${projId}_${rackId}`, String(pdu));
      });
    }
    if (bundle.rackSettings?.verticalChannels) {
      Object.entries(bundle.rackSettings.verticalChannels).forEach(([rackId, ch]) => {
        if (ch && typeof ch === "object") {
          this.safeSetItem(`netselect_rack_vchan_${projId}_${rackId}`, JSON.stringify(ch));
        }
      });
    }
    if (bundle.rackSettings?.pduSkus) {
      Object.entries(bundle.rackSettings.pduSkus).forEach(([rackId, skus]) => {
        if (!skus || typeof skus !== "object") return;
        if (skus.a) this.safeSetItem(`netselect_rack_pdu_sku_a_${projId}_${rackId}`, String(skus.a));
        if (skus.b) this.safeSetItem(`netselect_rack_pdu_sku_b_${projId}_${rackId}`, String(skus.b));
        if (skus.horiz) this.safeSetItem(`netselect_rack_pdu_sku_horiz_${projId}_${rackId}`, String(skus.horiz));
      });
    }

    // 8a-2. Restore Engineering Sizer Studios, Revisions, Walk Audit & Camera Mode
    this._restoreRuntimeSizersState(bundle.sizers || null);
    if (Array.isArray(bundle.revisions)) {
      this.safeSetItem(`netselect_project_revisions_${projId}`, JSON.stringify(bundle.revisions));
    }
    if (bundle.walkAudit && typeof bundle.walkAudit === "object") {
      this.safeSetItem(`netselect_walk_audit_${projId}`, JSON.stringify(bundle.walkAudit));
    }
    if (bundle.cameraDesignMode === "specific" || bundle.cameraDesignMode === "generic") {
      window.cameraDesignMode = bundle.cameraDesignMode;
      if (typeof cameraDesignMode !== "undefined") cameraDesignMode = bundle.cameraDesignMode;
      if (typeof renderGlobalDesignModeToggle === "function") renderGlobalDesignModeToggle();
    }

    // 8b. Restore Project Fiber Specification & Link Interconnect Overrides (silent during bundle load)
    if (bundle.projectFiberType) {
      if (typeof setProjectFiberType === "function") {
        setProjectFiberType(bundle.projectFiberType, true, true);
      } else {
        this.safeSetItem(`netselect_fiber_type_${projId}`, String(bundle.projectFiberType));
      }
    }
    if (bundle.linkInterconnectOverrides) {
      if (typeof setLinkInterconnectOverrides === "function") {
        setLinkInterconnectOverrides(bundle.linkInterconnectOverrides);
      } else {
        this.safeSetItem(`netselect_link_overrides_${projId}`, JSON.stringify(bundle.linkInterconnectOverrides));
      }
    }

    // 8c. Restore Project Technical Standards & Scope Defaults (defer engine sync until step 10)
    const resolvedDefaults = bundle.projectDefaults || {
      metadata: {
        projectName: projName,
        jobOpportunityNumber: "",
        clientName: "",
        siteAddress: "",
        leadDesigner: ""
      },
      licensing: {
        globalSelectedTerm: bundle.globalSelectedTerm || "1YR"
      },
      accessControl: {
        enabled: true,
        engine: "Genetec",
        readerProtocol: "osdp"
      },
      vms: {
        enabled: true,
        platform: "Genetec",
        cameraVendors: ["Axis Communications", "Hanwha Vision", "Avigilon"],
        retentionDays: 30,
        promptAnalytics: true,
        serversInScope: true,
        licensingInScope: true,
        headEndInScope: true
      },
      infrastructure: {
        racksInScope: true,
        powerInScope: true
      },
      cabling: (typeof DEFAULT_PROJECT_STANDARDS !== "undefined")
        ? JSON.parse(JSON.stringify(DEFAULT_PROJECT_STANDARDS.cabling))
        : {
            horizontalCategories: ["C6A-CMP-1K-YL", "C6A-CMP-1K-BL"],
            compositeType: "AC-COMP-CMP-500",
            rackTermination: "patch_panels",
            patchCordLength: 0.5,
            fiberType: bundle.projectFiberType || "mmf",
            standards: {
              defaultRunColor: "Yellow",
              defaultRunCategory: "C6A-CMP-1K-YL",
              defaultPatchColor: "Yellow",
              defaultPatchLength: 0.5,
              defaultPatchType: "slim",
              byDeviceType: {}
            }
          }
    };
    this.setProjectDefaults(resolvedDefaults, projId, { skipEngineSync: true });

    // 8d. Restore or initialize Private-by-Default Project Permissions
    const resolvedPerms = bundle.permissions || this.getProjectPermissions(projId);
    this.setProjectPermissions(resolvedPerms, projId);

    // 9. Single-pass UI & runtime engine synchronization (baseline defaults first, then project-specific sizer & mode overrides)
    if (typeof syncRuntimeEnginesFromProjectDefaults === "function") {
      syncRuntimeEnginesFromProjectDefaults(resolvedDefaults);
    }

    const hasSavedSizerOverrides = bundle.sizers && typeof bundle.sizers === "object" && Object.keys(bundle.sizers).length > 0;
    if (hasSavedSizerOverrides) {
      this._restoreRuntimeSizersState(bundle.sizers);
      if (typeof VideoStorageSizer !== "undefined" && VideoStorageSizer.state && typeof VideoStorageSizer.state.retentionDays === "number") {
        window.videoRetentionDays = VideoStorageSizer.state.retentionDays;
      }
      if (typeof VideoStorageSizer !== "undefined" && VideoStorageSizer.state && VideoStorageSizer.state.failoverStructure) {
        window.videoFailoverStructure = VideoStorageSizer.state.failoverStructure;
      }
    }
    if (bundle.cameraDesignMode === "specific" || bundle.cameraDesignMode === "generic") {
      window.cameraDesignMode = bundle.cameraDesignMode;
      if (typeof cameraDesignMode !== "undefined") cameraDesignMode = bundle.cameraDesignMode;
      if (typeof renderGlobalDesignModeToggle === "function") renderGlobalDesignModeToggle();
    }

    // 10. Persist active state cache (captures final merged sizers + BOM) and refresh studio views
    this.saveStateToLocalStorage();
    if (typeof buildCalculatorStrip === "function") buildCalculatorStrip();
    if (typeof runActiveFilter === "function") runActiveFilter();
    if (typeof applyProjectFocusMode === "function") applyProjectFocusMode();
    if (typeof updateProjectHealthUI === "function") updateProjectHealthUI();

    if (typeof FacilityStore !== "undefined" && typeof FacilityStore.notifyWorkspaceChange === "function") {
      FacilityStore.notifyWorkspaceChange(true);
    } else if (typeof updateBOMView === "function") {
      updateBOMView();
    }

    if (typeof renderProjectDefaultsSummary === "function") {
      renderProjectDefaultsSummary();
    }
    } finally {
      this._isApplyingBundle = false;
      this.refreshProjectPermissionIndicators();
    }
  },

  /**
   * Reads the lightweight project library index (`netselect_saved_quotes`),
   * transparently migrating any legacy monolithic embedded bundles into isolated
   * `netselect_bundle_<id>` keys so project listing and deletion are O(1) and instant.
   */
  _getSavedProjectsIndex() {
    let rawList = [];
    try {
      rawList = JSON.parse(localStorage.getItem("netselect_saved_quotes") || "[]");
      if (!Array.isArray(rawList)) rawList = [];
    } catch (e) {
      rawList = [];
    }

    let needsIndexMigration = false;
    const usedIds = new Set();

    const slimList = rawList.map((entry, idx) => {
      if (!entry || typeof entry !== "object") {
        needsIndexMigration = true;
        return null;
      }

      let cleanId = String(entry.id || `proj-legacy-${idx}`).replace(/[^a-zA-Z0-9_-]/g, '');
      if (!cleanId || usedIds.has(cleanId)) {
        cleanId = `${cleanId || 'proj'}-${idx}-${Date.now()}`;
        needsIndexMigration = true;
      }
      usedIds.add(cleanId);

      // Migrate heavy embedded bundle / bom / facilityFloors out of the shared index key
      if (entry.bundle || entry.bom || entry.facilityFloors) {
        needsIndexMigration = true;
        const bundleKey = `netselect_bundle_${cleanId}`;
        if (!localStorage.getItem(bundleKey)) {
          let migratedBundle = entry.bundle;
          if (!migratedBundle) {
            migratedBundle = {
              schemaVersion: "1.0.0",
              projectId: cleanId,
              projectName: entry.name || "Project",
              updatedAt: entry.updatedAt || Date.now(),
              globalSelectedTerm: "1YR",
              calculator: {
                demandCounts: entry.demandCounts || { af: 0, at: 0, bt60: 0, bt90: 0 },
                extraHeadroomPercent: 20
              },
              projectBOM: Array.isArray(entry.bom) ? entry.bom : [],
              physicalCanvas: {
                facilityFloors: Array.isArray(entry.facilityFloors) ? entry.facilityFloors : []
              },
              topology: { positions: {} },
              rackSettings: { heights: {}, pdus: {} }
            };
          } else {
            migratedBundle.projectId = cleanId;
          }
          if (migratedBundle.physicalCanvas && Array.isArray(migratedBundle.physicalCanvas.facilityFloors)) {
            migratedBundle.physicalCanvas.facilityFloors = this.offloadFloorBlueprints(migratedBundle.physicalCanvas.facilityFloors);
          }
          this.safeSetItem(bundleKey, JSON.stringify(migratedBundle));
        }
      }

      return {
        id: cleanId,
        name: entry.name || "Untitled Project",
        date: entry.date || new Date(entry.updatedAt || Date.now()).toLocaleDateString(),
        updatedAt: entry.updatedAt || Date.now(),
        itemsCount: parseInt(entry.itemsCount, 10) || 0,
        totalMsrp: parseFloat(entry.totalMsrp) || 0
      };
    }).filter(Boolean);

    if (needsIndexMigration) {
      this.safeSetItem("netselect_saved_quotes", JSON.stringify(slimList));
    }

    return slimList;
  },

  /**
   * Retrieves the stored full bundle for a project metadata entry
   */
  _getStoredBundleForEntry(proj) {
    if (!proj) return null;
    const projId = String(proj.id || "default").replace(/[^a-zA-Z0-9_-]/g, '');
    try {
      const rawBundle = localStorage.getItem(`netselect_bundle_${projId}`);
      if (rawBundle) {
        const parsed = JSON.parse(rawBundle);
        if (parsed && typeof parsed === "object") {
          parsed.projectId = projId;
          if (!parsed.projectName && proj.name) parsed.projectName = proj.name;
          return parsed;
        }
      }
    } catch (e) {
      console.warn(`[StorageService] Failed reading netselect_bundle_${projId}:`, e);
    }

    if (proj.bundle && typeof proj.bundle === "object") {
      return proj.bundle;
    }

    // Fallback: synthesize from per-project active state if present
    let fallbackBom = Array.isArray(proj.bom) ? proj.bom : [];
    let fallbackDemands = proj.demandCounts || { af: 0, at: 0, bt60: 0, bt90: 0 };
    try {
      const rawActive = localStorage.getItem(`netselect_active_state_${projId}`);
      if (rawActive) {
        const st = JSON.parse(rawActive);
        if (Array.isArray(st.projectBOM)) fallbackBom = st.projectBOM;
        if (st.demandCounts) fallbackDemands = st.demandCounts;
      }
    } catch (e) {}

    return {
      schemaVersion: "2.1.0",
      projectId: projId,
      projectName: proj.name || "Project",
      updatedAt: proj.updatedAt || Date.now(),
      globalSelectedTerm: "1YR",
      calculator: {
        demandCounts: fallbackDemands,
        extraHeadroomPercent: 20
      },
      projectBOM: fallbackBom,
      facilityHierarchy: { floors: [], spaces: [], enclosures: [], endpoints: [] },
      physicalCanvas: { facilityFloors: Array.isArray(proj.facilityFloors) ? proj.facilityFloors : [] },
      topology: { positions: {} },
      rackSettings: { heights: {}, pdus: {} },
      projectDefaults: this.getProjectDefaults(projId)
    };
  },

  /**
   * Purges all isolated LocalStorage keys belonging to a deleted project ID
   */
  _purgeProjectStorageKeys(deletedId) {
    if (!deletedId) return;
    clearTimeout(this._autoSaveTimer);
    if (typeof FacilityStore !== "undefined" && FacilityStore._notifyTimer) {
      clearTimeout(FacilityStore._notifyTimer);
      FacilityStore._notifyTimer = null;
    }

    const directKeys = [
      `netselect_bundle_${deletedId}`,
      `netselect_facility_${deletedId}`,
      `netselect_active_state_${deletedId}`,
      `netselect_fac_floors_${deletedId}`,
      `netselect_fac_spaces_${deletedId}`,
      `netselect_fac_enclosures_${deletedId}`,
      `netselect_fac_endpoints_${deletedId}`,
      `netselect_topo_pos_${deletedId}`,
      `netselect_project_defaults_${deletedId}`,
      `netselect_fiber_type_${deletedId}`,
      `netselect_link_overrides_${deletedId}`,
      `netselect_project_revisions_${deletedId}`,
      `netselect_walk_audit_${deletedId}`,
      `netselect_project_permissions_${deletedId}`
    ];
    directKeys.forEach((k) => {
      try { localStorage.removeItem(k); } catch (e) {}
    });

    try {
      const prefixes = [
        `netselect_rack_height_${deletedId}_`,
        `netselect_rack_pdu_${deletedId}_`,
        `netselect_rack_vchan_${deletedId}_`,
        `netselect_rack_pdu_sku_a_${deletedId}_`,
        `netselect_rack_pdu_sku_b_${deletedId}_`,
        `netselect_rack_pdu_sku_horiz_${deletedId}_`
      ];
      const keysToRemove = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && prefixes.some(p => k.startsWith(p))) {
          keysToRemove.push(k);
        }
      }
      keysToRemove.forEach((k) => localStorage.removeItem(k));
    } catch (e) {}
  },

  /**
   * Builds a clean blank project bundle object without mutating saved snapshots
   */
  _buildBlankProjectBundle(customDefaults = null, defaultName = "New Project") {
    const baseStandards = typeof DEFAULT_PROJECT_STANDARDS !== "undefined"
      ? DEFAULT_PROJECT_STANDARDS
      : {
          metadata: { projectName: defaultName, jobOpportunityNumber: "", clientName: "", siteAddress: "", leadDesigner: "" },
          licensing: { globalSelectedTerm: "1YR" },
          accessControl: { enabled: true, engine: "Genetec", readerProtocol: "osdp" },
          vms: { enabled: true, platform: "Genetec", cameraVendors: ["Axis Communications", "Hanwha Vision", "Avigilon"], retentionDays: 30, promptAnalytics: true, serversInScope: true, licensingInScope: true, headEndInScope: true },
          cabling: { horizontalCategories: ["C6A-CMP-1K-YL"], compositeType: "AC-COMP-CMP-500", rackTermination: "patch_panels", patchCordLength: 0.5, patchCordColors: { security: "Yellow", data: "Yellow" }, fiberType: "mmf" },
          network: { switchesInScope: true, vlanMode: "none" },
          infrastructure: { racksInScope: true, powerInScope: true }
        };

    const mergedDefaults = JSON.parse(JSON.stringify(baseStandards));
    if (customDefaults && typeof customDefaults === "object") {
      if (customDefaults.metadata) Object.assign(mergedDefaults.metadata, customDefaults.metadata);
      if (customDefaults.licensing) Object.assign(mergedDefaults.licensing, customDefaults.licensing);
      if (customDefaults.accessControl) Object.assign(mergedDefaults.accessControl, customDefaults.accessControl);
      if (customDefaults.vms) Object.assign(mergedDefaults.vms, customDefaults.vms);
      if (customDefaults.cabling) Object.assign(mergedDefaults.cabling, customDefaults.cabling);
      if (customDefaults.network) mergedDefaults.network = Object.assign(mergedDefaults.network || {}, customDefaults.network);
      if (customDefaults.infrastructure) mergedDefaults.infrastructure = Object.assign(mergedDefaults.infrastructure || {}, customDefaults.infrastructure);
    } else {
      mergedDefaults.metadata.projectName = defaultName;
    }

    const safeName = ((mergedDefaults.metadata && mergedDefaults.metadata.projectName) || defaultName)
      .replace(/[<>"'/]/g, '').trim().slice(0, 80) || defaultName;
    mergedDefaults.metadata.projectName = safeName;

    const newId = `proj-${Date.now()}`;
    const primaryCable = (mergedDefaults.cabling?.horizontalCategories && mergedDefaults.cabling.horizontalCategories.length > 0)
      ? mergedDefaults.cabling.horizontalCategories[0]
      : "C6A-CMP-1K-BL";

    return {
      schemaVersion: window.SCHEMA_VERSION || "2.2.0",
      projectId: newId,
      projectName: safeName,
      createdAt: new Date().toISOString(),
      updatedAt: Date.now(),
      globalSelectedTerm: mergedDefaults.licensing?.globalSelectedTerm || "1YR",
      cameraDesignMode: mergedDefaults.vms?.cameraDesignMode === "specific" ? "specific" : "generic",
      calculator: {
        demandCounts: { af: 0, at: 0, bt60: 0, bt90: 0 },
        extraHeadroomPercent: parseInt(mergedDefaults.network?.poeHeadroomPercent, 10) || 20
      },
      projectBOM: [],
      facilityHierarchy: {
        floors: [],
        spaces: [],
        enclosures: [],
        endpoints: []
      },
      physicalCanvas: {
        activeFloorId: null,
        activeCableSku: primaryCable,
        useOrthogonalRouting: false,
        facilityFloors: []
      },
      topology: {
        positions: {}
      },
      rackSettings: {
        heights: {},
        pdus: {},
        verticalChannels: {},
        pduSkus: {}
      },
      sizers: {},
      revisions: [],
      projectFiberType: mergedDefaults.cabling?.fiberType || "mmf",
      linkInterconnectOverrides: {},
      projectDefaults: mergedDefaults,
      permissions: this.getDefaultProjectPermissions()
    };
  },

  /**
   * Resets active workspace to a fresh unsaved blank state (used when the last saved project is deleted)
   */
  _resetToCleanBlankWorkspace() {
    const freshBundle = this._buildBlankProjectBundle(null, "Default Project");
    this.applyProjectBundle(freshBundle);
    return freshBundle;
  },

  /**
   * Internal helper to insert or update an entry in netselect_saved_quotes + netselect_bundle_<id>
   */
  _upsertSavedQuote(id, name, bundle) {
    const cleanId = String(id || `proj-${Date.now()}`).replace(/[^a-zA-Z0-9_-]/g, '');
    const saved = this._getSavedProjectsIndex();

    let totalMsrp = 0;
    if (bundle.projectBOM && Array.isArray(bundle.projectBOM)) {
      bundle.projectBOM.forEach(i => totalMsrp += ((i.msrp || 0) * (i.qty || 1)));
    }

    const itemsCount = bundle.projectBOM ? bundle.projectBOM.reduce((acc, i) => acc + (i.qty || 1), 0) : 0;

    // Offload base64 floorplan images to IndexedDB before persisting isolated project bundle
    const compactBundle = JSON.parse(JSON.stringify(bundle));
    compactBundle.projectId = cleanId;
    compactBundle.projectName = name;
    if (compactBundle.physicalCanvas && Array.isArray(compactBundle.physicalCanvas.facilityFloors)) {
      compactBundle.physicalCanvas.facilityFloors = this.offloadFloorBlueprints(compactBundle.physicalCanvas.facilityFloors);
    }

    // Save permissions for this project
    const perms = bundle.permissions || this.getProjectPermissions(cleanId);
    compactBundle.permissions = perms;
    this.safeSetItem(`netselect_project_permissions_${cleanId}`, JSON.stringify(perms));

    // Write ONLY this project's bundle (O(1), never re-serializes other projects!)
    this.safeSetItem(`netselect_bundle_${cleanId}`, JSON.stringify(compactBundle));

    const metaEntry = {
      id: cleanId,
      name,
      date: new Date().toLocaleDateString(),
      updatedAt: Date.now(),
      itemsCount,
      totalMsrp,
      permissions: perms
    };

    const existingIdx = saved.findIndex(p => p.id === cleanId);
    if (existingIdx >= 0) {
      saved[existingIdx] = metaEntry;
    } else {
      saved.unshift(metaEntry);
    }

    this.safeSetItem("netselect_saved_quotes", JSON.stringify(saved));
  },

  /**
   * Saves or updates the currently active project snapshot in place
   */
  saveCurrentProject(showNotification = true) {
    const access = this.getEffectiveProjectAccess();
    if (access && access.isReadOnly) {
      if (showNotification && typeof showToast === "function") {
        showToast(`Read-Only Mode (${access.label}): Use "Clone as My Private Copy" to save modifications.`);
      }
      return false;
    }

    const projId = this.getActiveProjectId();
    const projName = this.getActiveProjectName();
    const bundle = this.bundleCurrentProject(projName);

    this.saveStateToLocalStorage();
    if (typeof saveFacilityState === "function") saveFacilityState(true);

    this._upsertSavedQuote(projId, projName, bundle);
    this._lastSavedAt = Date.now();
    this.updateHeaderSaveStatusPill();
    this.renderSavedProjectsList();

    if (showNotification && typeof showToast === "function") {
      showToast(`Saved changes to project: ${projName}`);
    }
    return true;
  },

  /**
   * Saves active project state as a brand new named snapshot / project
   */
  saveCurrentAsNewProject() {
    if (typeof AuthManager !== "undefined" && typeof AuthManager.getOrgRoleMeta === "function" && !AuthManager.getOrgRoleMeta().canCreateProjects) {
      if (typeof showToast === "function") {
        showToast("Read-Only Role (OSS.Viewer): Your Entra ID role cannot create new projects.", "warning");
      }
      return;
    }
    const nameInput = document.getElementById("newProjectNameInput");
    const name = nameInput ? nameInput.value.trim() : null;
    if (!name) {
      if (typeof showToast === "function") showToast("Please enter a project name.");
      return;
    }

    const safeName = name.replace(/[<>"'/]/g, '').trim().slice(0, 80) || "Untitled Project";

    // 1. Capture current workspace state under the CURRENT project ID first
    const currentBundle = this.bundleCurrentProject(safeName);

    // 2. Assign the new project ID and update timestamps
    const newProjId = `proj-${Date.now()}`;
    currentBundle.projectId = newProjId;
    currentBundle.projectName = safeName;
    currentBundle.createdAt = new Date().toISOString();
    currentBundle.updatedAt = Date.now();
    currentBundle.permissions = this.getDefaultProjectPermissions();

    // 3. Apply this bundle under the NEW project ID
    this.applyProjectBundle(currentBundle);

    // 4. Save to project snapshots library
    this._upsertSavedQuote(newProjId, safeName, currentBundle);

    if (nameInput) nameInput.value = "";
    this.renderSavedProjectsList();
    if (typeof showToast === "function") showToast(`Saved new project: ${safeName}`);
  },

  /**
   * Creates a fresh blank project and activates it
   * Supports interactive launch of the Project Wizard, or direct invocation with custom defaults
   */
  createNewBlankProject(customDefaults = null) {
    if (typeof AuthManager !== "undefined" && typeof AuthManager.getOrgRoleMeta === "function" && !AuthManager.getOrgRoleMeta().canCreateProjects) {
      if (typeof showToast === "function") {
        showToast("Read-Only Role (OSS.Viewer): Your Entra ID role cannot create new projects.", "warning");
      }
      return null;
    }
    let defaults = customDefaults;

    // Backward-compatibility: if called with string as first arg (e.g. from tests)
    if (typeof customDefaults === "string") {
      defaults = {
        metadata: {
          projectName: customDefaults,
          jobOpportunityNumber: "",
          clientName: (arguments.length > 1 && typeof arguments[1] === "string") ? arguments[1] : "",
          siteAddress: "",
          leadDesigner: ""
        }
      };
    } else if (!defaults) {
      // If called interactively with no arguments, open the wizard!
      if (typeof openProjectWizardModal === "function") {
        openProjectWizardModal("create");
        return;
      }
      defaults = this.getProjectDefaults();
    }

    // 1. Auto-save outgoing project only if it already exists in saved library or has BOM items
    const hasOutgoingWork = (typeof projectBOM !== "undefined" && Array.isArray(projectBOM) && projectBOM.length > 0) ||
      this._getSavedProjectsIndex().some(p => p.id === this.getActiveProjectId());
    if (hasOutgoingWork) {
      this.saveCurrentProject(false);
    }

    const blankBundle = this._buildBlankProjectBundle(defaults, "New Project");
    this.applyProjectBundle(blankBundle);
    this._upsertSavedQuote(blankBundle.projectId, blankBundle.projectName, blankBundle);
    this.renderSavedProjectsList();
    if (typeof showToast === "function") showToast(`Created blank project: ${blankBundle.projectName}`);
    return blankBundle;
  },

  /**
   * Lists all available projects (saved snapshots + active project if unsaved) for cloning/revisioning
   */
  getAvailableProjectsForCloning() {
    const activeId = this.getActiveProjectId();
    const activeName = this.getActiveProjectName();
    const allSaved = this._getSavedProjectsIndex();
    const saved = allSaved.filter(p => this.getEffectiveProjectAccess(p.id).canView);
    const list = saved.map(p => {
      const defs = this.getProjectDefaults(p.id);
      return {
        id: p.id,
        name: p.name || "Untitled Project",
        updatedAt: p.updatedAt || 0,
        isActive: p.id === activeId,
        jobNumber: defs?.metadata?.jobOpportunityNumber || "",
        itemCount: p.id === activeId && typeof projectBOM !== "undefined" && Array.isArray(projectBOM)
          ? projectBOM.length
          : (p.itemsCount ?? p.itemCount ?? (Array.isArray(p.bom) ? p.bom.length : 0))
      };
    });
    const hasActiveWork = (typeof projectBOM !== "undefined" && Array.isArray(projectBOM) && projectBOM.length > 0);
    if (activeId && !list.some(p => p.id === activeId) && hasActiveWork) {
      const activeDefs = this.getProjectDefaults(activeId);
      list.unshift({
        id: activeId,
        name: `${activeName} (Active Workspace)`,
        updatedAt: Date.now(),
        isActive: true,
        jobNumber: activeDefs?.metadata?.jobOpportunityNumber || "",
        itemCount: projectBOM.length
      });
    }
    return list;
  },

  /**
   * Retrieves the full bundle for any project ID (active workspace or saved library snapshot)
   */
  getProjectBundleById(projId) {
    if (!projId) return null;
    if (projId === this.getActiveProjectId()) {
      return JSON.parse(JSON.stringify(this.bundleCurrentProject(this.getActiveProjectName())));
    }
    const allSaved = this._getSavedProjectsIndex();
    const saved = allSaved.filter(p => this.getEffectiveProjectAccess(p.id).canView);
    const entry = saved.find(p => p.id === projId);
    if (!entry) return null;
    const bundle = this._getStoredBundleForEntry(entry);
    return bundle ? JSON.parse(JSON.stringify(bundle)) : null;
  },

  /**
   * Creates a new project branched as a Revision / Change Order / Option from an existing project,
   * applies updated Scope & Technical Defaults, and automatically records the source project as Rev 0 baseline.
   */
  createProjectRevisionFromSource(sourceProjId, customDefaults = null, baselineCode = "Rev 0") {
    // 1. Auto-save outgoing workspace if needed
    const hasOutgoingWork = (typeof projectBOM !== "undefined" && Array.isArray(projectBOM) && projectBOM.length > 0) ||
      this._getSavedProjectsIndex().some(p => p.id === this.getActiveProjectId());
    if (hasOutgoingWork) {
      this.saveCurrentProject(false);
    }

    const sourceBundle = this.getProjectBundleById(sourceProjId);
    if (!sourceBundle) {
      return this.createNewBlankProject(customDefaults);
    }

    const sourceName = sourceBundle.projectName || "Source Project";
    const mergedDefaults = customDefaults
      ? JSON.parse(JSON.stringify(customDefaults))
      : JSON.parse(JSON.stringify(sourceBundle.projectDefaults || this.getProjectDefaults(sourceProjId)));

    const safeName = ((mergedDefaults.metadata && mergedDefaults.metadata.projectName) || `${sourceName} - Revision`)
      .replace(/[<>"'/]/g, '').trim().slice(0, 80) || `${sourceName} - Revision`;
    if (!mergedDefaults.metadata) mergedDefaults.metadata = {};
    mergedDefaults.metadata.projectName = safeName;
    mergedDefaults.metadata.parentProjectId = sourceProjId;
    mergedDefaults.metadata.parentProjectName = sourceName;

    const newProjId = `proj-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const newBundle = JSON.parse(JSON.stringify(sourceBundle));
    newBundle.projectId = newProjId;
    newBundle.projectName = safeName;
    newBundle.createdAt = new Date().toISOString();
    newBundle.updatedAt = Date.now();
    newBundle.projectDefaults = mergedDefaults;
    newBundle.globalSelectedTerm = mergedDefaults.licensing?.globalSelectedTerm || newBundle.globalSelectedTerm || "1YR";
    newBundle.projectFiberType = mergedDefaults.cabling?.fiberType || newBundle.projectFiberType || "mmf";
    if (!newBundle.calculator) newBundle.calculator = { demandCounts: { af: 0, at: 0, bt60: 0, bt90: 0 }, extraHeadroomPercent: 20 };
    if (mergedDefaults.network?.poeHeadroomPercent) {
      newBundle.calculator.extraHeadroomPercent = parseInt(mergedDefaults.network.poeHeadroomPercent, 10) || 20;
    }

    // Carry over historical milestones from source project and freeze source state as baseline snapshot
    if (typeof RevisionEngine !== "undefined") {
      const sourceRevs = typeof RevisionEngine.getRevisions === "function"
        ? JSON.parse(JSON.stringify(RevisionEngine.getRevisions(sourceProjId)))
        : [];
      const priorRevs = JSON.parse(JSON.stringify(sourceRevs));
      if (typeof RevisionEngine.buildSnapshotFromBundle === "function") {
        const cleanCode = (baselineCode || "Rev 0").trim() || "Rev 0";
        const author = mergedDefaults.metadata?.leadDesigner || "Lead Systems Engineer";
        const baseSnap = RevisionEngine.buildSnapshotFromBundle(
          sourceBundle,
          cleanCode,
          `Baseline from ${sourceName}`,
          `Original baseline frozen when branching "${safeName}" from "${sourceName}".`,
          author
        );
        priorRevs.unshift(baseSnap);
        if (sourceRevs.length === 0 && typeof RevisionEngine.saveRevisions === "function") {
          RevisionEngine.saveRevisions([JSON.parse(JSON.stringify(baseSnap))], sourceProjId);
        }
      }
      if (typeof RevisionEngine.saveRevisions === "function") {
        RevisionEngine.saveRevisions(priorRevs, newProjId);
      }
    }

    this.applyProjectBundle(newBundle);
    this._upsertSavedQuote(newProjId, safeName, newBundle);
    this.renderSavedProjectsList();
    if (typeof showToast === "function") {
      showToast(`Created revision "${safeName}" with baseline frozen from "${sourceName}".`);
    }
    return newBundle;
  },

  /**
   * Renames the currently active project
   */
  async renameActiveProject() {
    if (!this.guardWriteAccess("Rename project")) return;
    const currentName = this.getActiveProjectName();
    const newName = await OSSDialog.prompt({
      title: "Rename Active Project",
      label: "Project Name",
      defaultValue: currentName,
      confirmLabel: "Save Name"
    });
    if (!newName || !newName.trim() || newName.trim() === currentName) return;
    const safeName = this.setActiveProjectName(newName);
    this.saveCurrentProject(false);
    if (typeof showToast === "function") showToast(`Project renamed to: ${safeName}`);
  },

  /**
   * Resolves a project index entry by either project ID string or numeric array index
   */
  _resolveProjectEntry(saved, idOrIdx) {
    if (!Array.isArray(saved) || saved.length === 0) return { idx: -1, proj: null };
    if (typeof idOrIdx === "string" && isNaN(Number(idOrIdx))) {
      const foundIdx = saved.findIndex(p => p.id === idOrIdx);
      return { idx: foundIdx, proj: foundIdx >= 0 ? saved[foundIdx] : null };
    }
    const numIdx = parseInt(idOrIdx, 10);
    if (!isNaN(numIdx) && numIdx >= 0 && numIdx < saved.length) {
      return { idx: numIdx, proj: saved[numIdx] };
    }
    const fallbackIdx = saved.findIndex(p => String(p.id) === String(idOrIdx));
    return { idx: fallbackIdx, proj: fallbackIdx >= 0 ? saved[fallbackIdx] : null };
  },

  /**
   * Loads a saved snapshot into the active workspace with seamless backward-compatibility
   */
  loadProjectSnapshot(idOrIdx, opts = {}) {
    const allSaved = this._getSavedProjectsIndex();
    const saved = allSaved.filter(p => this.getEffectiveProjectAccess(p.id).canView);
    const { proj } = this._resolveProjectEntry(saved, idOrIdx);
    if (!proj) return false;

    const access = this.getEffectiveProjectAccess(proj.id);
    if (access && !access.canView) {
      if (typeof showToast === "function") {
        showToast(`Access Denied: "${proj.name}" is Private to ${access.ownerEmail}.`);
      }
      return false;
    }

    // 1. Auto-save outgoing work ONLY if not switching away from a just-deleted project
    if (!opts.skipSaveOutgoing) {
      const activeId = this.getActiveProjectId();
      const outgoingIsSavedOrDirty = saved.some(p => p.id === activeId) ||
        (typeof projectBOM !== "undefined" && Array.isArray(projectBOM) && projectBOM.length > 0);
      if (outgoingIsSavedOrDirty) {
        this.saveCurrentProject(false);
      }
    }

    // 2. Load isolated project bundle
    const bundle = this._getStoredBundleForEntry(proj);
    if (!bundle) return;

    // 3. Apply the project bundle
    this.applyProjectBundle(bundle);

    if (opts.keepModalOpen) {
      this.renderSavedProjectsList();
      if (typeof renderProjectDefaultsSummary === "function") {
        renderProjectDefaultsSummary();
      }
    } else {
      const projModal = document.getElementById("projectModal");
      if (projModal) projModal.classList.add("hidden");
      this.closeReturningUserModal();
    }

    if (!opts.suppressToast && typeof showToast === "function") {
      showToast(`Loaded project: ${proj.name || "Project"}`);
    }
  },

  /**
   * Arms inline two-click deletion confirmation on a specific project card
   */
  requestDeleteProjectSnapshot(idOrIdx) {
    const allSaved = this._getSavedProjectsIndex();
    const saved = allSaved.filter(p => this.getEffectiveProjectAccess(p.id).canView);
    const { proj } = this._resolveProjectEntry(saved, idOrIdx);
    if (!proj) return;
    this._pendingClearAllProjects = false;
    this._pendingDeleteProjectId = proj.id;
    this.renderSavedProjectsList();
  },

  /**
   * Cancels pending inline project deletion confirmation
   */
  cancelDeleteProjectSnapshot() {
    this._pendingDeleteProjectId = null;
    this._pendingClearAllProjects = false;
    this.renderSavedProjectsList();
  },

  /**
   * Deletes a saved project snapshot instantly without resurrecting deleted active workspaces
   */
  deleteProjectSnapshot(idOrIdx, skipConfirm = false) {
    const saved = this._getSavedProjectsIndex();
    const { idx, proj } = this._resolveProjectEntry(saved, idOrIdx);
    if (!proj || idx < 0) return;

    const projName = proj.name || "Untitled Project";
    const deletedId = proj.id;

    if (!skipConfirm && this._pendingDeleteProjectId !== deletedId) {
      const modal = document.getElementById("projectModal");
      const isModalOpen = modal && !modal.classList.contains("hidden");
      if (isModalOpen) {
        this._pendingDeleteProjectId = deletedId;
        this.renderSavedProjectsList();
        return;
      }
      if (typeof OSSDialog !== "undefined") {
        OSSDialog.confirm({
          title: `Delete Project "${projName}"?`,
          message: `This permanently removes "${projName}" from saved project snapshots. This action cannot be undone.`,
          danger: true,
          confirmLabel: "Delete Project"
        }).then((ok) => {
          if (ok) this.deleteProjectSnapshot(deletedId, true);
        });
        return;
      }
    }

    this._pendingDeleteProjectId = null;
    this._pendingClearAllProjects = false;

    const activeId = this.getActiveProjectId();
    const wasActive = (activeId === deletedId);

    // 1. Purge all isolated LocalStorage keys for this project and cancel pending auto-save timers
    this._purgeProjectStorageKeys(deletedId);

    // 2. Remove from lightweight saved index immediately
    saved.splice(idx, 1);
    this.safeSetItem("netselect_saved_quotes", JSON.stringify(saved));

    // 3. Handle active workspace fallback WITHOUT saving the deleted project back into storage
    if (wasActive) {
      if (saved.length > 0) {
        this.loadProjectSnapshot(saved[0].id, {
          skipSaveOutgoing: true,
          keepModalOpen: true,
          suppressToast: true
        });
      } else {
        this._resetToCleanBlankWorkspace();
      }
    }

    this.renderSavedProjectsList();
    if (typeof renderProjectDefaultsSummary === "function") {
      renderProjectDefaultsSummary();
    }
    if (typeof showToast === "function") {
      showToast(`Deleted project: ${projName}`);
    }
  },

  /**
   * Arms inline confirmation to delete all saved project snapshots
   */
  requestClearAllProjects() {
    this._pendingDeleteProjectId = null;
    this._pendingClearAllProjects = true;
    this.renderSavedProjectsList();
  },

  /**
   * Deletes all saved project snapshots and resets to a fresh blank workspace
   */
  clearAllSavedProjects() {
    const allSaved = this._getSavedProjectsIndex();
    const saved = allSaved.filter(p => this.getEffectiveProjectAccess(p.id).canView);
    const count = saved.length;
    saved.forEach((p) => {
      if (p && p.id) this._purgeProjectStorageKeys(p.id);
    });
    this._purgeProjectStorageKeys(this.getActiveProjectId());

    this._pendingDeleteProjectId = null;
    this._pendingClearAllProjects = false;
    this.safeSetItem("netselect_saved_quotes", "[]");

    this._resetToCleanBlankWorkspace();
    this.renderSavedProjectsList();
    if (typeof renderProjectDefaultsSummary === "function") {
      renderProjectDefaultsSummary();
    }
    if (typeof showToast === "function") {
      showToast(`Deleted all ${count} saved project${count === 1 ? "" : "s"}.`);
    }
  },

  /**
   * Helper to trigger a browser JSON file download
   */
  _downloadJSON(data, name) {
    const cleanName = (name || "Project").replace(/[^a-zA-Z0-9_-]/g, '_');
    const dateStr = new Date().toISOString().slice(0, 10);
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `OSS_Project_${cleanName}_${dateStr}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    if (typeof showToast === "function") showToast(`Exported ${name} JSON.`);
  },

  /**
   * Exports full project configuration to a downloadable JSON file
   */
  exportCurrentProjectJSON() {
    this.saveStateToLocalStorage();
    if (typeof saveFacilityState === "function") saveFacilityState(true);
    const projName = this.getActiveProjectName();
    const bundle = this.bundleCurrentProject(projName);
    this._downloadJSON(bundle, projName);
  },

  /**
   * Exports an arbitrary project snapshot directly from the list without activating it
   */
  exportProjectSnapshot(idOrIdx) {
    const allSaved = this._getSavedProjectsIndex();
    const saved = allSaved.filter(p => this.getEffectiveProjectAccess(p.id).canView);
    const { proj } = this._resolveProjectEntry(saved, idOrIdx);
    if (!proj) return;

    const bundle = this._getStoredBundleForEntry(proj);
    if (!bundle) return;

    const exportCopy = JSON.parse(JSON.stringify(bundle));
    if (exportCopy.physicalCanvas && Array.isArray(exportCopy.physicalCanvas.facilityFloors)) {
      this.hydrateFloorBlueprints(exportCopy.physicalCanvas.facilityFloors);
    }
    if (Array.isArray(exportCopy.facilityFloors)) {
      this.hydrateFloorBlueprints(exportCopy.facilityFloors);
    }

    this._downloadJSON(exportCopy, exportCopy.projectName || proj.name || "Project");
  },

  /**
   * Deeply sanitizes imported JSON sub-trees against prototype pollution, dangerous URL schemes, and raw HTML tags
   */
  _sanitizeImportedValue(val, keyName = "", depth = 0) {
    if (depth > 14 || val === null || val === undefined) return val;
    if (typeof val === "string") {
      if (keyName === "image" || keyName === "blueprint" || keyName === "dataUrl") {
        const trimmed = val.trim();
        if (!trimmed) return "";
        if (trimmed.startsWith("data:image/") || trimmed.startsWith("idb://bp_")) {
          return trimmed;
        }
        return "";
      }
      if (/^(?:href|url|src)$/i.test(keyName) && /^\s*(?:javascript|vbscript|data:text\/html):/i.test(val)) {
        return "";
      }
      return val.replace(/[<>]/g, "");
    }
    if (typeof val === "number") {
      return Number.isFinite(val) ? val : 0;
    }
    if (typeof val === "boolean") {
      return val;
    }
    if (Array.isArray(val)) {
      return val.map(entry => this._sanitizeImportedValue(entry, keyName, depth + 1));
    }
    if (typeof val === "object") {
      const cleanObj = {};
      for (const [k, v] of Object.entries(val)) {
        if (k === "__proto__" || k === "constructor" || k === "prototype") continue;
        const safeKey = String(k).replace(/[<>]/g, "").slice(0, 140);
        cleanObj[safeKey] = this._sanitizeImportedValue(v, safeKey, depth + 1);
      }
      return cleanObj;
    }
    return undefined;
  },

  /**
   * Imports a project configuration JSON file with schema validation and sanitization
   */
  importProjectJSON(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (typeof AuthManager !== "undefined" && typeof AuthManager.getOrgRoleMeta === "function" && !AuthManager.getOrgRoleMeta().canCreateProjects) {
      if (typeof showToast === "function") {
        showToast("Read-Only Role (OSS.Viewer): Your Entra ID role cannot import or create new projects.", "warning");
      }
      if (event.target) event.target.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const parsed = window.safeJsonParse ? window.safeJsonParse(e.target.result, null) : JSON.parse(e.target.result);
        if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
          throw new Error("Invalid project structure: file does not contain a JSON object");
        }

        const rawBOM = Array.isArray(parsed.projectBOM) ? parsed.projectBOM : (Array.isArray(parsed.bom) ? parsed.bom : []);

        // Deep sanitize and validate each BOM item against injection
        const sanitizedBOM = rawBOM.map(item => {
          if (!item || typeof item !== "object" || Array.isArray(item)) return null;
          const cleanBase = this._sanitizeImportedValue(item, "bomItem", 1);
          return {
            ...cleanBase,
            id: String(item.id || '').replace(/[<>"'/]/g, '').slice(0, 100),
            instanceId: String(item.instanceId || `inst-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`).replace(/[^a-zA-Z0-9_\-:.]/g, '_').slice(0, 80),
            sku: String(item.sku || '').replace(/[<>"'/]/g, '').slice(0, 100),
            model: String(item.model || '').replace(/[<>"']/g, '').slice(0, 120),
            vendor: String(item.vendor || '').replace(/[<>"']/g, '').slice(0, 60),
            role: String(item.role || '').replace(/[<>"']/g, '').slice(0, 60),
            category: String(item.category || '').replace(/[<>"']/g, '').slice(0, 60),
            type: String(item.type || '').replace(/[<>"']/g, '').slice(0, 60),
            description: String(item.description || '').replace(/[<>"']/g, '').slice(0, 255),
            msrp: Math.max(0, parseFloat(item.msrp) || 0),
            qty: Math.max(1, parseInt(item.qty, 10) || 1),
            ports: parseInt(item.ports, 10) || 0,
            poeBudget: parseFloat(item.poeBudget) || 0,
            parentInstanceId: item.parentInstanceId ? String(item.parentInstanceId).replace(/[^a-zA-Z0-9_\-:.]/g, '_').slice(0, 100) : null,
            friendlyName: item.friendlyName ? String(item.friendlyName).replace(/[<>"'`]/g, '').slice(0, 120) : undefined,
            deviceNumber: item.deviceNumber ? String(item.deviceNumber).replace(/[<>"'`]/g, '').slice(0, 60) : undefined,
            closetName: item.closetName ? String(item.closetName).replace(/[<>"']/g, '').slice(0, 60) : "Unassigned",
            rackId: item.rackId ? String(item.rackId).replace(/[<>"']/g, '').slice(0, 60) : null,
            mountMethod: item.mountMethod ? String(item.mountMethod).replace(/[<>"']/g, '').slice(0, 60) : null,
            slotNumber: typeof item.slotNumber !== "undefined" && item.slotNumber !== null ? parseInt(item.slotNumber, 10) : null,
            rackUnit: typeof item.rackUnit !== "undefined" && item.rackUnit !== null ? parseInt(item.rackUnit, 10) : null,
            notes: item.notes ? String(item.notes).replace(/[<>"']/g, '').slice(0, 255) : ""
          };
        }).filter(Boolean);

        const rawName = parsed.projectName || parsed.name || file.name.replace(/\.json$/i, '') || "Imported Project";
        const safeProjectName = String(rawName).replace(/[<>"']/g, '').trim().slice(0, 80) || "Imported Project";
        const newProjId = `proj-${Date.now()}`;

        const rawFacilityHierarchy = parsed.facilityHierarchy
          ? this._sanitizeImportedValue(parsed.facilityHierarchy, "facilityHierarchy")
          : {
              floors: (typeof FacilityStore !== "undefined") ? JSON.parse(JSON.stringify(FacilityStore.defaultFloors)) : [],
              spaces: (typeof FacilityStore !== "undefined") ? JSON.parse(JSON.stringify(FacilityStore.defaultSpaces)) : [],
              enclosures: (typeof FacilityStore !== "undefined") ? JSON.parse(JSON.stringify(FacilityStore.defaultEnclosures)) : [],
              endpoints: []
            };

        const rawPhysicalCanvas = (parsed.physicalCanvas || parsed.facilityData)
          ? this._sanitizeImportedValue(parsed.physicalCanvas || parsed.facilityData, "physicalCanvas")
          : {
              activeFloorId: "floor-1",
              activeCableSku: "CAT6A-UTP-PLEN",
              useOrthogonalRouting: false,
              facilityFloors: Array.isArray(parsed.facilityFloors) ? this._sanitizeImportedValue(parsed.facilityFloors, "facilityFloors") : []
            };

        // Construct complete bundle (imported projects always belong to the importing user as Private by default)
        const importedBundle = {
          schemaVersion: parsed.schemaVersion || window.SCHEMA_VERSION || "2.2.0",
          projectId: newProjId,
          projectName: safeProjectName,
          createdAt: parsed.createdAt ? String(parsed.createdAt).replace(/[<>"']/g, '').slice(0, 40) : new Date().toISOString(),
          updatedAt: Date.now(),
          globalSelectedTerm: String(parsed.globalSelectedTerm || parsed.metadata?.globalSelectedTerm || "1YR").replace(/[<>"']/g, '').slice(0, 12),
          cameraDesignMode: parsed.cameraDesignMode === "specific" ? "specific" : "generic",
          calculator: {
            demandCounts: {
              af: Math.max(0, parseInt(parsed.calculator?.demandCounts?.af ?? parsed.demandCounts?.af, 10) || 0),
              at: Math.max(0, parseInt(parsed.calculator?.demandCounts?.at ?? parsed.demandCounts?.at, 10) || 0),
              bt60: Math.max(0, parseInt(parsed.calculator?.demandCounts?.bt60 ?? parsed.demandCounts?.bt60, 10) || 0),
              bt90: Math.max(0, parseInt(parsed.calculator?.demandCounts?.bt90 ?? parsed.demandCounts?.bt90, 10) || 0)
            },
            extraHeadroomPercent: Math.min(100, Math.max(0, parseFloat(parsed.calculator?.extraHeadroomPercent ?? parsed.extraHeadroomPercent) || 20))
          },
          projectBOM: sanitizedBOM,
          facilityHierarchy: rawFacilityHierarchy,
          physicalCanvas: rawPhysicalCanvas,
          topology: parsed.topology ? this._sanitizeImportedValue(parsed.topology, "topology") : {
            positions: parsed.topologyPositions ? this._sanitizeImportedValue(parsed.topologyPositions, "positions") : {}
          },
          rackSettings: parsed.rackSettings ? this._sanitizeImportedValue(parsed.rackSettings, "rackSettings") : {
            heights: {},
            pdus: {},
            verticalChannels: {},
            pduSkus: {}
          },
          sizers: parsed.sizers ? this._sanitizeImportedValue(parsed.sizers, "sizers") : undefined,
          revisions: Array.isArray(parsed.revisions) ? this._sanitizeImportedValue(parsed.revisions, "revisions") : undefined,
          walkAudit: parsed.walkAudit ? this._sanitizeImportedValue(parsed.walkAudit, "walkAudit") : undefined,
          projectDefaults: parsed.projectDefaults ? this._sanitizeImportedValue(parsed.projectDefaults, "projectDefaults") : undefined,
          permissions: this.getDefaultProjectPermissions()
        };

        // 1. Auto-save outgoing project first if it has work or is already saved
        const hasOutgoing = this._getSavedProjectsIndex().some(p => p.id === this.getActiveProjectId()) ||
          (typeof projectBOM !== "undefined" && Array.isArray(projectBOM) && projectBOM.length > 0);
        if (hasOutgoing) {
          this.saveCurrentProject(false);
        }

        // 2. Apply bundle to active workspace
        this.applyProjectBundle(importedBundle);

        // 3. Add to saved quotes library!
        this._upsertSavedQuote(newProjId, safeProjectName, importedBundle);

        this.renderSavedProjectsList();
        const projModal = document.getElementById("projectModal");
        if (projModal) projModal.classList.add("hidden");
        this.closeReturningUserModal();
        if (typeof showToast === "function") showToast(`Imported project: ${safeProjectName}`);
      } catch (err) {
        console.error("[StorageService] JSON Import failed:", err);
        if (typeof showToast === "function") showToast(`Import failed: ${err.message || "Invalid or corrupted JSON file."}`);
      } finally {
        if (event.target) event.target.value = "";
      }
    };
    reader.readAsText(file);
  },

  /**
   * Renders saved project snapshots with active highlighting and instant inline deletion controls
   */
  renderSavedProjectsList() {
    const container = document.getElementById("savedProjectsList");
    if (!container) return;

    const activeId = this.getActiveProjectId();
    const activeName = this.getActiveProjectName();

    const modalActiveTitle = document.getElementById("modalActiveProjectTitle");
    if (modalActiveTitle) modalActiveTitle.innerText = activeName;

    const allSaved = this._getSavedProjectsIndex();
    const saved = allSaved.filter(p => this.getEffectiveProjectAccess(p.id).canView);

    if (saved.length === 0) {
      container.innerHTML = `
        <div class="text-center py-6 px-4 border border-dashed border-slate-800 rounded-xl bg-slate-950/40 space-y-2.5">
          <i data-lucide="folder-open" class="w-8 h-8 text-slate-600 mx-auto"></i>
          <div>
            <span class="text-xs text-slate-300 block font-semibold">No saved project snapshots yet.</span>
            <span class="text-[11px] text-slate-400 block mt-0.5">Start a fresh guided project to configure Scope, VMS/ACS, DOR &amp; Optics defaults, or click "Save Changes" above.</span>
          </div>
          <button type="button" onclick="openProjectWizardModal('create')" class="mx-auto px-3.5 py-1.5 bg-brand-600 hover:bg-brand-500 text-white rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition-all shadow-md shadow-brand-500/20 cursor-pointer">
            <i data-lucide="sparkles" class="w-3.5 h-3.5"></i>
            <span>Start New Project Wizard</span>
          </button>
        </div>
      `;
      safeCreateIcons(container);
      return;
    }

    const clearAllBanner = saved.length >= 2 ? (
      this._pendingClearAllProjects ? `
        <div class="px-3 py-2 rounded-xl bg-rose-950/50 border border-rose-500/50 flex items-center justify-between gap-2 text-[11px]">
          <span class="text-rose-200 font-semibold">Delete all ${saved.length} saved projects?</span>
          <div class="flex items-center gap-1.5 shrink-0">
            <button type="button" onclick="StorageService.clearAllSavedProjects()" class="px-2.5 py-1 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-lg cursor-pointer transition-colors">Confirm Delete All</button>
            <button type="button" onclick="StorageService.cancelDeleteProjectSnapshot()" class="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg border border-slate-700 cursor-pointer transition-colors">Cancel</button>
          </div>
        </div>
      ` : `
        <div class="flex items-center justify-between px-1 pb-0.5 text-[10px] text-slate-500">
          <span>${saved.length} saved projects</span>
          <button type="button" onclick="StorageService.requestClearAllProjects()" class="text-slate-400 hover:text-rose-400 font-semibold transition-colors cursor-pointer">Delete All...</button>
        </div>
      `
    ) : "";

    const rowsHtml = saved.map((proj) => {
      const safeName = escapeHTML(proj.name || "Untitled Snapshot");
      const safeDate = escapeHTML(proj.date || "");
      const safeIdAttr = escapeJSAttr(proj.id);
      const itemsCount = parseInt(proj.itemsCount, 10) || 0;
      const totalMsrp = parseFloat(proj.totalMsrp) || 0;
      const isActive = (proj.id === activeId);
      const isPendingDelete = (this._pendingDeleteProjectId === proj.id);
      const projPerms = this.getProjectPermissions(proj.id);
      const projAccess = this.getEffectiveProjectAccess(proj.id);
      const visBadgeHtml = projPerms.submittalLocked
        ? '<span class="px-1.5 py-0.5 rounded text-[9px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40 shrink-0">LOCKED</span>'
        : projPerms.visibility === "org_edit"
          ? '<span class="px-1.5 py-0.5 rounded text-[9px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shrink-0">TEAM EDIT</span>'
          : projPerms.visibility === "org_view"
            ? '<span class="px-1.5 py-0.5 rounded text-[9px] font-bold bg-sky-500/20 text-sky-300 border border-sky-500/40 shrink-0">TEAM VIEW</span>'
            : (projPerms.sharedWith && Object.keys(projPerms.sharedWith).length > 0)
              ? `<span class="px-1.5 py-0.5 rounded text-[9px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 shrink-0">SHARED (${Object.keys(projPerms.sharedWith).length})</span>`
              : '<span class="px-1.5 py-0.5 rounded text-[9px] font-bold bg-slate-800 text-slate-300 border border-slate-700 shrink-0">PRIVATE</span>';

      if (isPendingDelete) {
        return `
          <div class="p-3 rounded-xl border bg-rose-950/35 border-rose-500/60 ring-1 ring-rose-500/30 flex items-center justify-between gap-3 text-xs transition-all">
            <div class="min-w-0 flex-1">
              <div class="flex items-center gap-2">
                <span class="font-bold text-rose-200 truncate text-xs">Delete "${safeName}"?</span>
                ${isActive ? '<span class="px-1.5 py-0.5 rounded text-[9px] font-bold bg-rose-500/20 text-rose-300 border border-rose-500/40 shrink-0">ACTIVE</span>' : ''}
              </div>
              <div class="text-[10px] text-rose-300/80 mt-0.5">
                This permanently removes this project snapshot from browser storage.
              </div>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              <button type="button" onclick="StorageService.deleteProjectSnapshot('${safeIdAttr}', true)" class="px-2.5 py-1 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-lg text-[11px] shadow-sm transition-colors cursor-pointer">
                Delete
              </button>
              <button type="button" onclick="StorageService.cancelDeleteProjectSnapshot()" class="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold rounded-lg text-[11px] border border-slate-700 transition-colors cursor-pointer">
                Cancel
              </button>
            </div>
          </div>
        `;
      }

      return `
        <div class="p-3 rounded-xl border transition-all ${
          isActive 
            ? 'bg-indigo-950/30 border-indigo-500/50 shadow-sm shadow-indigo-500/10 ring-1 ring-indigo-500/30' 
            : 'bg-slate-950/70 border-slate-800/80 hover:border-slate-700'
        } flex items-center justify-between gap-3 text-xs">
          <div class="min-w-0 flex-1">
            <div class="flex items-center gap-1.5 flex-wrap">
              <span class="font-bold text-white truncate text-xs">${safeName}</span>
              ${visBadgeHtml}
              ${projAccess.isReadOnly ? '<span class="px-1.5 py-0.5 rounded text-[9px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40 shrink-0">READ-ONLY</span>' : ''}
              ${isActive ? '<span class="px-1.5 py-0.5 rounded text-[9px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 shrink-0">ACTIVE</span>' : ''}
            </div>
            <div class="text-[11px] text-slate-400 font-mono mt-0.5 flex items-center gap-2 flex-wrap">
              <span>${safeDate}</span>
              <span>&bull;</span>
              <span>${itemsCount} item${itemsCount === 1 ? '' : 's'}</span>
              <span>&bull;</span>
              <span class="text-emerald-400 font-semibold">$${totalMsrp.toLocaleString()}</span>
              <span>&bull;</span>
              <span class="text-[10px] text-slate-500 truncate max-w-[160px]" title="Owner: ${escapeHTML(projPerms.ownerEmail)}">${escapeHTML(projPerms.ownerEmail)}</span>
            </div>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            ${
              isActive 
                ? '<button type="button" onclick="saveCurrentProject()" class="px-2.5 py-1 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-lg text-[11px] transition-all flex items-center gap-1 shadow-sm cursor-pointer"><i data-lucide="check" class="w-3 h-3"></i> Saved</button>' 
                : `<button type="button" onclick="StorageService.loadProjectSnapshot('${safeIdAttr}')" class="px-2.5 py-1 bg-slate-800 hover:bg-brand-600 text-slate-200 hover:text-white font-semibold rounded-lg text-[11px] border border-slate-700 hover:border-transparent transition-all cursor-pointer">Load</button>`
            }
            <button type="button" onclick="StorageService.openProjectPermissionsModal('${safeIdAttr}')" class="p-1.5 text-slate-400 hover:text-indigo-400 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer" title="Project Permissions &amp; Sharing">
              <i data-lucide="shield" class="w-3.5 h-3.5"></i>
            </button>
            <button type="button" onclick="StorageService.exportProjectSnapshot('${safeIdAttr}')" class="p-1.5 text-slate-400 hover:text-emerald-400 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer" title="Export this Project JSON">
              <i data-lucide="download" class="w-3.5 h-3.5"></i>
            </button>
            <button type="button" onclick="StorageService.requestDeleteProjectSnapshot('${safeIdAttr}')" class="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer" title="Delete Project">
              <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
            </button>
          </div>
        </div>
      `;
    }).join('');

    container.innerHTML = clearAllBanner + rowsHtml;
    safeCreateIcons(container);
  }
};

// Global compatibility bindings for existing HTML event listeners
window.StorageService = StorageService;
window.ProjectStore = StorageService;
window.queueAutoSave = () => StorageService.queueAutoSave();
window.saveStateToLocalStorage = () => StorageService.saveStateToLocalStorage();
window.restoreStateFromLocalStorage = () => StorageService.restoreStateFromLocalStorage();
window.toggleProjectModal = () => StorageService.toggleProjectModal();
window.renderSavedProjectsList = () => StorageService.renderSavedProjectsList();
window.saveCurrentProject = (showNotification) => StorageService.saveCurrentProject(showNotification);
window.saveCurrentAsNewProject = () => StorageService.saveCurrentAsNewProject();
window.loadProjectSnapshot = (idOrIdx, opts) => StorageService.loadProjectSnapshot(idOrIdx, opts);
window.deleteProjectSnapshot = (idOrIdx, skipConfirm) => StorageService.deleteProjectSnapshot(idOrIdx, skipConfirm);
window.exportProjectSnapshot = (idOrIdx) => StorageService.exportProjectSnapshot(idOrIdx);
window.exportCurrentProjectJSON = () => StorageService.exportCurrentProjectJSON();
window.importProjectJSON = (event) => StorageService.importProjectJSON(event);
window.createNewBlankProject = (customDefaults) => StorageService.createNewBlankProject(customDefaults);
window.renameActiveProject = () => StorageService.renameActiveProject();
window.initStartupProjectPrompt = () => StorageService.initStartupProjectPrompt();
window.openReturningUserModal = () => StorageService.openReturningUserModal();
window.closeReturningUserModal = () => StorageService.closeReturningUserModal();
window.openProjectPermissionsModal = (projId) => StorageService.openProjectPermissionsModal(projId);
window.closeProjectPermissionsModal = () => StorageService.closeProjectPermissionsModal();
window.guardWriteAccess = (actionLabel) => StorageService.guardWriteAccess(actionLabel);
