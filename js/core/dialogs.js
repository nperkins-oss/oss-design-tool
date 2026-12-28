// =========================================================================
// ENTERPRISE DIALOG & NOTIFICATION SERVICE (js/core/dialogs.js)
// SharePoint-Iframe-Safe Dark Glassmorphism Replacement for Native
// window.alert(), window.confirm(), window.prompt() & Multi-Field Forms
// =========================================================================

const OSSDialog = (function() {
  let _activeResolve = null;
  let _activeFields = [];

  function escapeSafe(str) {
    if (typeof window.escapeHTML === "function") return window.escapeHTML(str);
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function ensureModalElement() {
    if (typeof document === "undefined" || !document.body) return null;
    let el = document.getElementById("ossEnterpriseDialogModal");
    if (!el) {
      el = document.createElement("div");
      el.id = "ossEnterpriseDialogModal";
      el.className = "hidden fixed inset-0 z-[120] bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4";
      el.setAttribute("role", "dialog");
      el.setAttribute("aria-modal", "true");
      el.addEventListener("click", (ev) => {
        if (ev.target === el) {
          cancel();
        }
      });
      document.body.appendChild(el);
    }
    return el;
  }

  function isOpen() {
    if (typeof document === "undefined") return false;
    const el = document.getElementById("ossEnterpriseDialogModal");
    return Boolean(el && !el.classList.contains("hidden"));
  }

  function closeWithResult(result) {
    const el = typeof document !== "undefined" ? document.getElementById("ossEnterpriseDialogModal") : null;
    if (el) {
      el.classList.add("hidden");
      el.innerHTML = "";
    }
    const resolver = _activeResolve;
    _activeResolve = null;
    _activeFields = [];
    if (typeof resolver === "function") {
      resolver(result);
    }
  }

  function cancel() {
    closeWithResult({ confirmed: false, values: null });
  }

  function submit() {
    const values = {};
    for (const f of _activeFields) {
      const inputEl = typeof document !== "undefined" ? document.getElementById(`ossDlgField_${f.name}`) : null;
      const rawVal = inputEl ? inputEl.value : (f.defaultValue ?? "");
      if (f.required && !String(rawVal || "").trim()) {
        if (inputEl) {
          inputEl.classList.add("border-rose-500", "ring-1", "ring-rose-500/40");
          if (typeof inputEl.focus === "function") inputEl.focus();
        }
        if (typeof window.showToast === "function") {
          window.showToast(`Please complete "${f.label || f.name}".`, "warning");
        }
        return;
      }
      values[f.name] = rawVal;
    }
    closeWithResult({ confirmed: true, values });
  }

  /**
   * Core modal builder
   */
  function openModal(opts = {}) {
    const modal = ensureModalElement();
    // Headless Node VM / unit test fallback when no real browser DOM body exists
    if (!modal || (typeof window !== "undefined" && window.__OSS_HEADLESS_TEST__)) {
      const defaults = {};
      (opts.fields || []).forEach(f => { defaults[f.name] = f.defaultValue ?? ""; });
      return Promise.resolve({ confirmed: true, values: defaults });
    }

    if (_activeResolve) {
      const prev = _activeResolve;
      _activeResolve = null;
      prev({ confirmed: false, values: null });
    }

    const variant = opts.variant || "info"; // "info" | "danger" | "warning" | "success"
    const iconMap = {
      info: { icon: opts.icon || "sliders", wrap: "bg-indigo-500/15 border-indigo-500/40 text-indigo-400", btn: "bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-500/20" },
      danger: { icon: opts.icon || "trash-2", wrap: "bg-rose-500/15 border-rose-500/40 text-rose-400", btn: "bg-rose-600 hover:bg-rose-500 text-white shadow-rose-500/20" },
      warning: { icon: opts.icon || "alert-triangle", wrap: "bg-amber-500/15 border-amber-500/40 text-amber-400", btn: "bg-amber-600 hover:bg-amber-500 text-white shadow-amber-500/20" },
      success: { icon: opts.icon || "check-circle-2", wrap: "bg-emerald-500/15 border-emerald-500/40 text-emerald-400", btn: "bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-500/20" }
    };
    const theme = iconMap[variant] || iconMap.info;
    _activeFields = Array.isArray(opts.fields) ? opts.fields : [];

    const messageLines = String(opts.message || "")
      .split("\n")
      .filter(Boolean)
      .map(line => `<p class="text-xs text-slate-300 leading-relaxed">${escapeSafe(line)}</p>`)
      .join("");

    const fieldsHtml = _activeFields.map(f => {
      const id = `ossDlgField_${escapeSafe(f.name)}`;
      const label = escapeSafe(f.label || f.name);
      const rawDefault = String(f.defaultValue ?? "");
      const val = escapeSafe(rawDefault);
      const ph = escapeSafe(f.placeholder || "");
      const hint = f.hint ? `<p class="text-[10px] text-slate-400 mt-1">${escapeSafe(f.hint)}</p>` : "";
      const spanClass = (opts.columns === 2 && f.colSpan === 2) ? "sm:col-span-2" : "";

      if (f.type === "textarea") {
        return `
          <div class="${spanClass}">
            <label for="${id}" class="block text-[11px] font-bold text-slate-300 mb-1">${label}${f.required ? ' <span class="text-rose-400">*</span>' : ""}</label>
            <textarea id="${id}" rows="${f.rows || 4}" placeholder="${ph}" class="w-full bg-slate-950 border border-slate-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 rounded-xl px-3 py-2 text-xs text-white font-mono focus:outline-none">${val}</textarea>
            ${hint}
          </div>
        `;
      }

      if (f.type === "select") {
        const optionsList = Array.isArray(f.options) ? f.options : [];
        const optionsHtml = optionsList.map(opt => {
          const optVal = (opt && typeof opt === "object") ? String(opt.value ?? "") : String(opt ?? "");
          const optLabel = (opt && typeof opt === "object") ? String(opt.label ?? opt.value ?? "") : String(opt ?? "");
          const selected = optVal === rawDefault ? "selected" : "";
          return `<option value="${escapeSafe(optVal)}" ${selected}>${escapeSafe(optLabel)}</option>`;
        }).join("");
        return `
          <div class="${spanClass}">
            <label for="${id}" class="block text-[11px] font-bold text-slate-300 mb-1">${label}${f.required ? ' <span class="text-rose-400">*</span>' : ""}</label>
            <select id="${id}" class="w-full bg-slate-950 border border-slate-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 rounded-xl px-3 py-2 text-xs text-white focus:outline-none cursor-pointer">
              ${optionsHtml}
            </select>
            ${hint}
          </div>
        `;
      }

      const inputType = f.type === "number" ? "number" : (f.type === "email" ? "email" : "text");
      const stepAttr = f.step ? `step="${escapeSafe(f.step)}"` : "";
      const minAttr = f.min !== undefined ? `min="${escapeSafe(f.min)}"` : "";
      const maxAttr = f.max !== undefined ? `max="${escapeSafe(f.max)}"` : "";
      return `
        <div class="${spanClass}">
          <label for="${id}" class="block text-[11px] font-bold text-slate-300 mb-1">${label}${f.required ? ' <span class="text-rose-400">*</span>' : ""}</label>
          <input type="${inputType}" id="${id}" value="${val}" placeholder="${ph}" ${stepAttr} ${minAttr} ${maxAttr} autocomplete="off" class="w-full bg-slate-950 border border-slate-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 rounded-xl px-3 py-2 text-xs text-white ${f.mono ? "font-mono" : ""} focus:outline-none" />
          ${hint}
        </div>
      `;
    }).join("");

    const showCancel = opts.showCancel !== false;
    const confirmLabel = escapeSafe(opts.confirmLabel || "Confirm");
    const cancelLabel = escapeSafe(opts.cancelLabel || "Cancel");
    const maxWidthClass = opts.maxWidthClass || (opts.columns === 2 ? "max-w-xl" : "max-w-md");
    const fieldsGridClass = opts.columns === 2 ? "grid grid-cols-1 sm:grid-cols-2 gap-3" : "space-y-3";

    modal.innerHTML = `
      <div class="bg-slate-900 border border-slate-700/90 rounded-2xl shadow-2xl w-full ${maxWidthClass} overflow-hidden animate-in fade-in zoom-in-95 duration-150" onclick="event.stopPropagation()">
        <div class="px-5 py-3.5 bg-slate-950/90 border-b border-slate-800 flex items-center justify-between gap-3">
          <div class="flex items-center gap-2.5 min-w-0">
            <div class="w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 ${theme.wrap}">
              <i data-lucide="${escapeSafe(theme.icon)}" class="w-4 h-4"></i>
            </div>
            <h3 class="text-sm font-bold text-white truncate">${escapeSafe(opts.title || "Confirm Action")}</h3>
          </div>
          <button type="button" onclick="OSSDialog.cancel()" class="p-1 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors cursor-pointer" title="Close (Esc)">
            <i data-lucide="x" class="w-4 h-4"></i>
          </button>
        </div>
        <form onsubmit="event.preventDefault(); OSSDialog.submit();" class="p-5 space-y-3.5 max-h-[85vh] overflow-y-auto">
          ${messageLines ? `<div class="space-y-1.5">${messageLines}</div>` : ""}
          ${fieldsHtml ? `<div class="${fieldsGridClass}">${fieldsHtml}</div>` : ""}
          <div class="pt-2 flex items-center justify-end gap-2 border-t border-slate-800/80">
            ${showCancel ? `
              <button type="button" onclick="OSSDialog.cancel()" class="px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl text-xs font-semibold transition-colors cursor-pointer">
                ${cancelLabel}
              </button>
            ` : ""}
            <button type="submit" id="ossDlgPrimaryBtn" class="px-4 py-1.5 rounded-xl text-xs font-bold shadow-lg transition-all cursor-pointer ${theme.btn}">
              ${confirmLabel}
            </button>
          </div>
        </form>
      </div>
    `;

    modal.classList.remove("hidden");
    if (typeof window.safeCreateIcons === "function") {
      window.safeCreateIcons(modal);
    }

    setTimeout(() => {
      if (_activeFields.length > 0) {
        const firstInput = document.getElementById(`ossDlgField_${_activeFields[0].name}`);
        if (firstInput && typeof firstInput.focus === "function") {
          firstInput.focus();
          if (typeof firstInput.select === "function" && firstInput.tagName === "INPUT") {
            firstInput.select();
          }
          return;
        }
      }
      const primaryBtn = document.getElementById("ossDlgPrimaryBtn");
      if (primaryBtn && typeof primaryBtn.focus === "function") {
        primaryBtn.focus();
      }
    }, 20);

    return new Promise((resolve) => {
      _activeResolve = resolve;
    });
  }

  async function alert(opts = {}) {
    const normalized = typeof opts === "string" ? { title: "Notice", message: opts } : opts;
    await openModal({
      title: normalized.title || "Notice",
      message: normalized.message || "",
      variant: normalized.variant || "warning",
      icon: normalized.icon || "info",
      confirmLabel: normalized.confirmLabel || "OK",
      showCancel: false
    });
    return true;
  }

  async function confirm(opts = {}) {
    const normalized = typeof opts === "string" ? { title: "Confirm Action", message: opts } : opts;
    const res = await openModal({
      title: normalized.title || "Confirm Action",
      message: normalized.message || "",
      variant: normalized.variant || (normalized.danger ? "danger" : "warning"),
      icon: normalized.icon || (normalized.danger ? "trash-2" : "help-circle"),
      confirmLabel: normalized.confirmLabel || "Confirm",
      cancelLabel: normalized.cancelLabel || "Cancel",
      showCancel: true
    });
    return Boolean(res && res.confirmed);
  }

  async function prompt(opts = {}) {
    const res = await openModal({
      title: opts.title || "Enter Value",
      message: opts.message || "",
      variant: opts.variant || "info",
      icon: opts.icon || "edit-3",
      confirmLabel: opts.confirmLabel || "Save",
      cancelLabel: opts.cancelLabel || "Cancel",
      fields: [
        {
          name: "value",
          label: opts.label || "Value",
          type: opts.type || "text",
          defaultValue: opts.defaultValue ?? "",
          placeholder: opts.placeholder || "",
          hint: opts.hint || "",
          mono: Boolean(opts.mono),
          required: opts.required !== false,
          min: opts.min,
          max: opts.max,
          step: opts.step,
          rows: opts.rows
        }
      ]
    });
    if (!res || !res.confirmed || !res.values) return null;
    return res.values.value;
  }

  async function form(opts = {}) {
    const res = await openModal({
      title: opts.title || "Configure Details",
      message: opts.message || "",
      variant: opts.variant || "info",
      icon: opts.icon || "sliders",
      confirmLabel: opts.confirmLabel || "Apply",
      cancelLabel: opts.cancelLabel || "Cancel",
      columns: opts.columns || 1,
      maxWidthClass: opts.maxWidthClass || null,
      fields: Array.isArray(opts.fields) ? opts.fields : []
    });
    if (!res || !res.confirmed) return null;
    return res.values;
  }

  return {
    alert,
    confirm,
    prompt,
    form,
    isOpen,
    submit,
    cancel
  };
})();

window.OSSDialog = OSSDialog;
