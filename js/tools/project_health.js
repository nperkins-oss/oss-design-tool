// =========================================================================
// CENTRALIZED DESIGN RULE CHECKER (DRC / "DESIGN LINTER")
// Multi-Domain Engineering Validation & Quality Assurance Engine
// Checks: Distance Limits, PoE Classes, Closet Port Deficits, Scope & Licensing
// =========================================================================

let drcActiveFilter = "all"; // "all" | "critical" | "warning" | "distance" | "poe" | "capacity" | "hardware" | "scope"

/**
 * Runs a full, comprehensive Design Rule Check across the entire project
 * @returns {Object} DRC audit result containing telemetry, KPI stats, and issue cards
 */
function auditProjectHealth() {
  const issues = [];
  const stats = {
    distanceViolations: 0,
    totalMeasuredDrops: 0,
    poeDemandWatts: 0,
    poeSupplyWatts: 0,
    totalQuotedDrops: 0,
    totalSwitchCopperPorts: 0,
    totalPatchPanelPorts: 0,
    totalCameras: 0,
    totalLicenses: 0
  };

  if (typeof projectBOM === "undefined" || !Array.isArray(projectBOM)) {
    return { isHealthy: true, issueCount: 0, criticalCount: 0, warningCount: 0, issues: [], stats };
  }

  // O(1) lookup index for BOM instances (eliminates O(N^2) scans across unbundled cameras/ports)
  const bomById = new Map();
  projectBOM.forEach(it => {
    if (it && it.instanceId) bomById.set(it.instanceId, it);
  });

  // Project Scope & Division of Responsibility (DOR) Standards
  const projDefaults = (typeof StorageService !== "undefined" && typeof StorageService.getProjectDefaults === "function")
    ? StorageService.getProjectDefaults()
    : null;
  const drcInfraScope = (typeof getProjectInfrastructureScope === "function")
    ? getProjectInfrastructureScope()
    : {
        horizontalCabling: true,
        rackPatchPanels: true,
        patchCords: true,
        fiberBackbone: true,
        sfpAndDac: true
      };
  const drcHorizontalInScope = drcInfraScope.horizontalCabling !== false;
  const drcPatchCordsInScope = drcInfraScope.patchCords !== false;
  const drcFiberBackboneInScope = drcInfraScope.fiberBackbone !== false;
  const drcSwitchesInScope = projDefaults?.network?.switchesInScope !== false;
  const drcPanelsInScope = drcInfraScope.rackPatchPanels !== false && projDefaults?.cabling?.rackTermination !== "direct_rj45";
  const drcSfpDacInScope = drcInfraScope.sfpAndDac !== false;
  const drcVmsEnabled = projDefaults?.vms?.enabled !== false;
  const drcAcsEnabled = projDefaults?.accessControl?.enabled !== false;
  const drcLegacyHeadEnd = projDefaults?.vms?.headEndInScope !== false;
  const drcServersInScope = drcVmsEnabled && ((projDefaults?.vms?.serversInScope ?? drcLegacyHeadEnd) !== false);
  const drcLicensingInScope = (drcVmsEnabled || drcAcsEnabled) && ((projDefaults?.vms?.licensingInScope ?? drcLegacyHeadEnd) !== false);
  const drcRacksInScope = projDefaults?.infrastructure?.racksInScope !== false;
  const drcPowerInScope = projDefaults?.infrastructure?.powerInScope !== false;

  const safeJsArg = (val) => {
    if (typeof window.escapeJSAttr === "function") return window.escapeJSAttr(val);
    return String(val ?? "")
      .replace(/\\/g, "\\x5c")
      .replace(/'/g, "\\x27")
      .replace(/"/g, "\\x22")
      .replace(/</g, "\\x3c")
      .replace(/>/g, "\\x3e")
      .replace(/\r?\n/g, " ");
  };

  // =========================================================================
  // RULE 1: ETHERNET HORIZONTAL & CHANNEL DISTANCE LIMITS (TIA-568)
  // =========================================================================
  if (typeof facilityFloors !== "undefined" && Array.isArray(facilityFloors)) {
    facilityFloors.forEach(floor => {
      if (!floor.nodes || !Array.isArray(floor.nodes)) return;
      const allClosets = floor.nodes.filter(n => n.type === "closet");

      floor.nodes.filter(n => n.type === "device").forEach(dev => {
        stats.totalMeasuredDrops++;
        let closet = allClosets.find(c => c.id === dev.assignedClosetId);
        if (!closet && allClosets.length > 0) closet = allClosets[0];

        const run = dev.calculatedRun || { totalFt: 0 };
        const totalFt = Math.round(run.totalFt || 0);

        if (totalFt > 295) {
          stats.distanceViolations++;
          const isChannelExceeded = totalFt > 328;
          const bomItem = dev.instanceId ? bomById.get(dev.instanceId) : null;
          const devName = bomItem ? (bomItem.friendlyName || bomItem.model) : (dev.label || dev.name || "Field Device");
          const closetName = closet ? closet.name : "Unassigned Closet";

          issues.push({
            id: `distance_exceeded_${dev.id}`,
            category: "distance",
            severity: isChannelExceeded ? "critical" : "warning",
            priority: 1,
            standardsReference: isChannelExceeded ? "TIA-568-C/D (100m / 328ft Channel Max)" : "TIA-568-C/D (90m / 295ft Permanent Link)",
            title: isChannelExceeded
              ? `Ethernet Channel Limit Exceeded (${totalFt} ft)`
              : `Horizontal Run Exceeds Permanent Link Standard (${totalFt} ft)`,
            summary: `${devName} on ${floor.name || 'Floor'} is ${totalFt} ft from ${closetName} (TIA Limit: 295 ft permanent / 328 ft channel)`,
            details: isChannelExceeded
              ? `Exceeds the 100-meter (328 ft) maximum TIA-568 channel limit by ${totalFt - 328} ft. Signal attenuation, high packet loss, and severe PoE voltage drop will cause intermittent camera disconnects or failure to boot. Relocate drop to a closer IDF, deploy an intermediate fiber media converter, or install a PoE extender.`
              : `Exceeds the 90-meter (295 ft) horizontal permanent link recommendation by ${totalFt - 295} ft. Once 10-meter patch cords are included at the rack and wall drop, the total channel will exceed certification limits.`,
            actionLabel: `Locate Drop on Floorplan`,
            actionFn: `jumpToPhysicalLayoutFromHealth('${safeJsArg(dev.instanceId || dev.id)}')`,
            badgeText: `${totalFt} FT RUN`
          });
        }
      });
    });
  }

  // =========================================================================
  // RULE 2: POE POWER BUDGETS & 802.3bt CLASS COMPATIBILITY
  // =========================================================================
  const isDrcSwitch = (item) => {
    if (!item || item.parentInstanceId) return false;
    const cat = String(item.category || "").toLowerCase();
    const role = String(item.role || "").trim();
    const roleLower = role.toLowerCase();
    if (cat === "cabling" || cat === "infrastructure" || roleLower === "structured cabling" || roleLower === "patch cord" || item.isPassive) return false;
    if (typeof isNetworkSwitchItem === "function") return isNetworkSwitchItem(item);
    return (
      role === "Access" ||
      role === "Aggregation" ||
      role === "Core" ||
      role === "Core & Agg" ||
      role === "Core / Spine" ||
      role === "Industrial DIN-Rail Switch" ||
      cat === "switches" ||
      cat === "networking" ||
      /\bswitch\b/i.test(item.model || "")
    );
  };

  const getSwitchEffectiveUnits = (sw) => {
    if (!sw) return 1;
    const q = Math.max(1, parseInt(sw.qty, 10) || 1);
    return (sw.stackedUnits && sw.stackedUnits >= 2) ? Math.max(sw.stackedUnits, q) : q;
  };

  let totalPoEAvailable = 0;
  let activeConnectedPoE = 0;
  let activeConnectedPorts = 0;

  projectBOM.forEach(item => {
    if (item.parentInstanceId) return;
    if (isDrcSwitch(item) && !(item.powerSource === "poe_switch" || item.isPoEPowered)) {
      const units = getSwitchEffectiveUnits(item);
      totalPoEAvailable += (Number(item.poeBudget) || 0) * units;
    } else if (item.role !== "Structured Cabling" && item.role !== "Optics & DAC" && !String(item.role || "").includes("License")) {
      const pwr = (typeof PortEngine !== "undefined") ? PortEngine.getDevicePowerSource(item) : (item.powerSource || "poe_switch");
      if (pwr === "poe_switch") {
        const draw = Number(item.poeWattsDrawn ?? item.powerConsumptionWatts ?? item.baseWatts ?? 15) || 15;
        activeConnectedPoE += draw * (parseInt(item.qty, 10) || 1);
        activeConnectedPorts += (parseInt(item.ports, 10) || 1) * (parseInt(item.qty, 10) || 1);
        if (isDrcSwitch(item) && Number(item.poeBudget) > 0) {
          totalPoEAvailable += (Number(item.poeBudget) || 0) * getSwitchEffectiveUnits(item);
        }
      }
    }
  });

  stats.poeSupplyWatts = totalPoEAvailable;
  stats.poeDemandWatts = activeConnectedPoE;

  const drcHeadroomPercent = (typeof extraHeadroomPercent === "number" && extraHeadroomPercent >= 0) ? extraHeadroomPercent : 20;
  const poeHeadroomThreshold = 1 / (1 + (drcHeadroomPercent / 100)); // ~0.8333 for 20% reserve buffer

  // Global PoE capacity deficit (only audited when Active Network Switching is in Orion Scope)
  if (drcSwitchesInScope && activeConnectedPoE > totalPoEAvailable) {
    const deficitWatts = Math.round((activeConnectedPoE - totalPoEAvailable) * 10) / 10;
    const poeRec = getContextAwarePoERecommendation();
    const closetShort = poeRec.targetCloset.split(' • ')[0];
    const unitPoeCap = Number(poeRec.switchItem.poeBudget) || 370;
    const reqSwCount = Math.max(1, Math.ceil(deficitWatts / unitPoeCap));
    issues.push({
      id: "poe_deficit",
      category: "poe",
      severity: "critical",
      title: "PoE Power Budget Deficit",
      summary: `Total PoE Demand (${Math.round(activeConnectedPoE)}W) exceeds Total Switch Supply (${Math.round(totalPoEAvailable)}W) by ${deficitWatts}W`,
      details: `Active edge devices require ${Math.round(activeConnectedPoE)}W of PoE power, but total quoted switch PoE capacity is only ${Math.round(totalPoEAvailable)}W (${deficitWatts}W shortfall). Connected field hardware will suffer brownouts during high demand or IR activation.`,
      actionLabel: `+ Add ${reqSwCount > 1 ? `${reqSwCount}x ` : ''}${poeRec.switchItem.vendor} ${poeRec.switchItem.sku} (${poeRec.switchItem.poeBudget * reqSwCount}W) to ${closetShort}`,
      actionFn: "autoAddPoeSupplyOrSwitch()",
      badgeText: `-${deficitWatts}W SHORTFALL`
    });
  } else if (drcSwitchesInScope && totalPoEAvailable > 0 && activeConnectedPoE > (totalPoEAvailable * poeHeadroomThreshold)) {
    const freeWatts = Math.round((totalPoEAvailable - activeConnectedPoE) * 10) / 10;
    issues.push({
      id: "poe_headroom_warning",
      category: "poe",
      severity: "warning",
      title: `PoE Headroom Below ${drcHeadroomPercent}% Reserve Buffer`,
      summary: `PoE utilization is at ${Math.round((activeConnectedPoE / totalPoEAvailable) * 100)}% (${Math.round(activeConnectedPoE)}W of ${Math.round(totalPoEAvailable)}W), leaving only ${freeWatts}W spare`,
      details: `Industry best practice and Network Sizer standards recommend maintaining a ${drcHeadroomPercent}% PoE reserve buffer for temperature derating, cable resistance loss, and camera cold-start in-rush currents.`,
      actionLabel: `Review PoE Headroom in Port Matrix`,
      actionFn: "openPortMatrixFromHealth()",
      badgeText: `${freeWatts}W HEADROOM`
    });
  }

  // Per-Switch Port 802.3bt Class Mismatch, Non-PoE Port Violation, and Switch Stack Overcommit
  projectBOM.filter(isDrcSwitch).forEach(sw => {
    const ports = (typeof PortEngine !== "undefined" && typeof PortEngine.initSwitchPorts === "function")
      ? PortEngine.initSwitchPorts(sw)
      : (sw.physicalPorts || sw.portsList || []);

    let swActiveDraw = 0;
    ports.forEach(p => {
      if (!p.connectedDeviceId) return;
      const targetDev = bomById.get(p.connectedDeviceId);
      if (!targetDev) return;

      const devPwr = (typeof PortEngine !== "undefined") ? PortEngine.getDevicePowerSource(targetDev) : "poe_switch";
      if (devPwr !== "poe_switch") return;

      const devWatts = Number(targetDev.poeWattsDrawn ?? targetDev.powerConsumptionWatts ?? targetDev.baseWatts ?? 15) || 15;
      const devPeakWatts = Number(targetDev.maxPowerWatts || devWatts) || devWatts;
      swActiveDraw += devWatts;

      const portMaxWatts = (p.poeStandard === null && !p.poeType)
        ? 0
        : ((p.maxPoeWatts !== undefined && p.maxPoeWatts !== null)
            ? Number(p.maxPoeWatts)
            : (p.poeType === "bt90" ? 90 : (p.poeType === "bt60" ? 60 : (p.poeType === "af" ? 15.4 : 30))));

      const poeStdText = `${targetDev.poeStandard || ""} ${targetDev.poeStandardRequired || ""} ${targetDev.poeClass || ""}`;
      const isBtReq = /bt|upoe|60w|90w|class\s*[5678]/i.test(poeStdText) || devPeakWatts > 30;

      if (portMaxWatts <= 0 && devPeakWatts > 0) {
        issues.push({
          id: `poe_class_mismatch_${sw.instanceId}_${p.portNumber}`,
          category: "poe",
          severity: "critical",
          title: `PoE Device on Non-PoE Port ${p.portNumber}`,
          summary: `${targetDev.friendlyName || targetDev.model} requires PoE (${devWatts}W / ${devPeakWatts}W max) but Port ${p.portNumber} on ${sw.friendlyName || sw.model} supplies 0W (Data-Only)`,
          details: `PoE-powered field device (${targetDev.model}) is patched into a data-only (0W non-PoE) port on ${sw.friendlyName || sw.model} and will not power on. Move to a PoE-capable switch port or add a dedicated midspan PoE injector.`,
          actionLabel: `Open Port Matrix (${sw.model})`,
          actionFn: `openPortMatrixFromHealth('${safeJsArg(sw.instanceId)}')`,
          badgeText: `PORT ${p.portNumber} NO POE`
        });
      } else if ((isBtReq && portMaxWatts <= 30) || (devPeakWatts > portMaxWatts)) {
        issues.push({
          id: `poe_class_mismatch_${sw.instanceId}_${p.portNumber}`,
          category: "poe",
          severity: "critical",
          title: `PoE Class Mismatch on Port ${p.portNumber}`,
          summary: `${targetDev.friendlyName || targetDev.model} requires ${isBtReq ? '802.3bt ' : ''}(${devPeakWatts}W max) but Port ${p.portNumber} on ${sw.friendlyName || sw.model} delivers max ${portMaxWatts}W`,
          details: `High-power field hardware (${targetDev.model}) connected to Port ${p.portNumber} on ${sw.friendlyName || sw.model} exceeds the port's ${portMaxWatts}W IEEE PoE limit and will fail to boot or power cycle under peak load. Connect to a higher-wattage port or insert a dedicated midspan injector.`,
          actionLabel: `Open Port Matrix (${sw.model})`,
          actionFn: `openPortMatrixFromHealth('${safeJsArg(sw.instanceId)}')`,
          badgeText: `PORT ${p.portNumber} MISMATCH`
        });
      }
    });

    const swStackBudget = (Number(sw.poeBudget) || 0) * getSwitchEffectiveUnits(sw);
    if (swStackBudget > 0 && swActiveDraw > swStackBudget) {
      const overWatts = Math.round((swActiveDraw - swStackBudget) * 10) / 10;
      issues.push({
        id: `switch_poe_overcommit_${sw.instanceId}`,
        category: "poe",
        severity: "critical",
        title: `Switch PoE Budget Overcommitted: ${sw.friendlyName || sw.model}`,
        summary: `Connected ports draw ${Math.round(swActiveDraw)}W, exceeding switch/stack capacity of ${Math.round(swStackBudget)}W (${overWatts}W over)`,
        details: `Switch at ${(sw.closetName || sw.rackId || 'Closet')} is exceeding its PoE power supply budget (${Math.round(swStackBudget)}W across ${getSwitchEffectiveUnits(sw)} chassis). Field ports will shut down due to hardware power policing under full load.`,
        actionLabel: `Inspect in Port Matrix`,
        actionFn: `openPortMatrixFromHealth('${safeJsArg(sw.instanceId)}')`,
        badgeText: `-${overWatts}W OVER`
      });
    }
  });

  // =========================================================================
  // RULE 3: CLOSET & SPACE CAPACITY (SWITCH PORTS & PATCH PANELS)
  // =========================================================================
  if (typeof FacilityStore !== "undefined") {
    const locations = FacilityStore.getLocationNames(false);
    locations.forEach(loc => {
      if (loc.endsWith("• Field") || loc === FacilityStore.UNASSIGNED) return;
      const normLoc = FacilityStore.normalize(loc);

      let dropsInCloset = 0;
      if (typeof facilityFloors !== "undefined" && Array.isArray(facilityFloors)) {
        facilityFloors.forEach(fl => {
          if (!fl.nodes) return;
          const flClosets = fl.nodes.filter(n => n.type === "closet");
          const closetNode = flClosets.find(n => FacilityStore.normalize(n.name) === normLoc);
          if (closetNode) {
            const isFirstClosetOnFloor = flClosets[0] && flClosets[0].id === closetNode.id;
            dropsInCloset += fl.nodes.filter(n =>
              n.type === "device" &&
              (n.assignedClosetId === closetNode.id || (!n.assignedClosetId && isFirstClosetOnFloor))
            ).length;
          }
        });
      }

      const bomDropsCount = projectBOM.filter(i => {
        if (!i || i.parentInstanceId) return false;
        const cat = String(i.category || "").toLowerCase();
        const role = String(i.role || "").toLowerCase();
        if (cat === "vms_software" || cat === "licensing" || cat === "license" || cat === "software" || /license|subscription|maintenance/i.test(role)) return false;
        const isEdgeDrop = (
          i.role === "Camera" ||
          i.role === "Access Control" ||
          i.role === "Intercom" ||
          i.role === "Wireless Bridge" ||
          i.role === "Access Point" ||
          role.includes("wireless") ||
          cat === "cameras" ||
          cat === "camera" ||
          cat === "access_control" ||
          cat === "wireless"
        );
        return isEdgeDrop && FacilityStore.normalize(i.closetName || i.rackId) === normLoc;
      }).reduce((sum, i) => sum + (parseInt(i.qty, 10) || 1), 0);

      const totalDrops = Math.max(dropsInCloset, bomDropsCount);
      stats.totalQuotedDrops += totalDrops;

      if (totalDrops > 0) {
        // Count switch RJ-45 copper ports in this closet (0 for pure optical aggregation switches)
        const closetSwitches = projectBOM.filter(i =>
          isDrcSwitch(i) &&
          FacilityStore.normalize(i.closetName || i.rackId) === normLoc
        );
        let totalSwitchPorts = 0;
        closetSwitches.forEach(sw => {
          const units = getSwitchEffectiveUnits(sw);
          const copperPerUnit = (typeof getSwitchCopperPortCount === "function")
            ? getSwitchCopperPortCount(sw)
            : (parseInt(sw.ports, 10) || 24);
          totalSwitchPorts += copperPerUnit * units;
        });
        stats.totalSwitchCopperPorts += totalSwitchPorts;

        // Count patch panel ports in this closet (both standalone & switch pod/stack patch panels)
        const panels = projectBOM.filter(i =>
          (i.role === "Structured Cabling" || i.category === "cabling" || i.source === "switch_standard_pod" || i.source === "stack_patch_panel") &&
          /patch panel/i.test(i.model || '') &&
          FacilityStore.normalize(i.closetName || i.rackId) === normLoc
        );
        let totalPanelPorts = 0;
        panels.forEach(p => {
          const pPorts = parseInt(p.ports, 10) || ((p.model || '').includes("48") ? 48 : 24);
          totalPanelPorts += pPorts * (parseInt(p.qty, 10) || 1);
        });
        stats.totalPatchPanelPorts += totalPanelPorts;

        if (drcSwitchesInScope && totalSwitchPorts < totalDrops) {
          const deficit = totalDrops - totalSwitchPorts;
          const swCountNeeded = Math.max(1, Math.ceil(deficit / 24));
          issues.push({
            id: `closet_switch_deficit_${normLoc.replace(/[^a-zA-Z0-9]/g, '_')}`,
            category: "capacity",
            severity: "critical",
            closetName: loc,
            title: `Switch Port Deficit in ${loc}`,
            summary: `${totalDrops} field drops homered to ${loc}, but only ${totalSwitchPorts} copper switch ports quoted (${deficit} unpatched drops)`,
            details: `The quoted network switches in ${loc} do not have enough physical RJ-45 copper ports to terminate all homered edge devices. Field devices will be left unpatched without ${swCountNeeded > 1 ? `${swCountNeeded} additional switches` : 'an additional switch'} or stack unit.`,
            actionLabel: `+ Add ${swCountNeeded > 1 ? `${swCountNeeded}x ` : ''}24-Port Switch${swCountNeeded > 1 ? 'es' : ''} to ${loc}`,
            actionFn: `quickAddSwitchToCloset('${safeJsArg(loc)}')`,
            badgeText: `${deficit} PORTS SHORT`
          });
        }

        if (drcPanelsInScope && totalPanelPorts < totalDrops) {
          const panelDeficit = totalDrops - totalPanelPorts;
          const panelsNeeded = Math.max(1, Math.ceil(panelDeficit / 24));
          issues.push({
            id: `closet_panel_deficit_${normLoc.replace(/[^a-zA-Z0-9]/g, '_')}`,
            category: "capacity",
            severity: "warning",
            closetName: loc,
            title: `Patch Panel Deficit in ${loc}`,
            summary: `${totalDrops} horizontal cable runs homered to ${loc}, but only ${totalPanelPorts} panel ports quoted (${panelDeficit} missing)`,
            details: `Building code and structured cabling standards require bulk cable runs to terminate on a modular patch panel before patching to switches. Quote ${panelsNeeded}x 24-port patch panel${panelsNeeded > 1 ? 's' : ''} to support all field runs.`,
            actionLabel: `+ Add ${panelsNeeded > 1 ? `${panelsNeeded}x ` : ''}24-Port Patch Panel${panelsNeeded > 1 ? 's' : ''} to ${loc}`,
            actionFn: `quickAddPatchPanelToCloset('${safeJsArg(loc)}')`,
            badgeText: `${panelDeficit} PORTS SHORT`
          });
        }
      }
    });
  }

  // =========================================================================
  // RULE 4: UNASSIGNED HARDWARE & ORPHANED FLOORPLAN DROPS
  // =========================================================================
  const unassignedBOM = projectBOM.filter(item => {
    if (item.parentInstanceId) return false;
    if (item.role === "Structured Cabling" || item.role === "Optics & DAC" || item.role?.includes("License")) return false;
    const loc = FacilityStore.normalize(item.closetName || item.rackId);
    return loc === FacilityStore.UNASSIGNED;
  });

  if (unassignedBOM.length > 0) {
    const totalQty = unassignedBOM.reduce((acc, i) => acc + (i.qty || 1), 0);
    issues.push({
      id: "unassigned_equipment",
      category: "hardware",
      severity: "critical",
      title: "Unassigned Equipment in BOM",
      summary: `${totalQty} device${totalQty === 1 ? '' : 's'} staged without assigned Facility Space, Floor, or Rack`,
      details: `${unassignedBOM.map(i => `${i.qty || 1}x ${i.model}`).join(', ')} currently have no mounting host assigned and cannot be routed or scheduled.`,
      actionLabel: "Auto-Assign All to MDF • Rack-1",
      actionFn: "autoFixUnassignedGear()",
      badgeText: `${totalQty} UNASSIGNED`
    });
  }

  // Orphaned Floorplan Drops (Nodes with no assigned closet)
  if (typeof facilityFloors !== "undefined" && Array.isArray(facilityFloors)) {
    const allFacilityClosets = (typeof getAllClosetsAcrossFacility === "function")
      ? getAllClosetsAcrossFacility()
      : facilityFloors.flatMap(f => (f.nodes || []).filter(n => n.type === "closet"));
    facilityFloors.forEach(fl => {
      if (!fl.nodes) return;
      fl.nodes.filter(n => n.type === "device").forEach(dev => {
        const hasValidCloset = allFacilityClosets.some(c => c.id === dev.assignedClosetId);
        if (!hasValidCloset && allFacilityClosets.length > 0) {
          issues.push({
            id: `orphaned_floor_drop_${dev.id}`,
            category: "hardware",
            severity: "warning",
            title: `Unassigned Floorplan Drop: ${dev.label || dev.name || 'Device'}`,
            summary: `Device on ${fl.name || 'Floor'} has no assigned telecom closet or pathway`,
            details: `This field device is placed on the floor plan but has not been connected to an IDF/MDF closet enclosure. Pathway distance and patch cords cannot be determined.`,
            actionLabel: `Assign to Nearest Closet`,
            actionFn: `autoAssignFloorDropToNearestCloset('${safeJsArg(fl.id)}', '${safeJsArg(dev.id)}')`,
            badgeText: `NO CLOSET`
          });
        }
      });
    });
  }

  // =========================================================================
  // RULE 5: HARDWARE INTERCONNECTS & STACKING DACS
  // =========================================================================
  const stackedSwitches = projectBOM.filter(i => !i.parentInstanceId && i.stackedUnits >= 2);
  let requiredDACCables = 0;
  stackedSwitches.forEach(sw => { requiredDACCables += sw.stackedUnits; });

  const existingDACCables = projectBOM.filter(i =>
    i.role === "Stacking Cable" || (i.role === "Optics & DAC" && (i.sku === "STACK-DAC-1M" || (i.model || '').includes("DAC")))
  ).reduce((acc, i) => acc + (i.qty || 1), 0);

  if (drcSfpDacInScope && requiredDACCables > 0 && existingDACCables < requiredDACCables) {
    const missingDAC = requiredDACCables - existingDACCables;
    issues.push({
      id: "missing_stack_dac",
      category: "hardware",
      severity: "critical",
      title: "Missing Switch Stacking DAC Cables",
      summary: `${missingDAC} Stacking DAC Cable${missingDAC === 1 ? '' : 's'} required for physical stacking ring`,
      details: `${stackedSwitches.map(s => `${s.model} (${s.stackedUnits}-unit stack)`).join(', ')} require dedicated direct-attach copper cables to form a resilient virtual stack ring.`,
      actionLabel: `+ Add ${missingDAC} Stacking DAC Cable${missingDAC === 1 ? '' : 's'}`,
      actionFn: "autoAddMissingDACCables()",
      badgeText: `${missingDAC} CABLES MISSING`
    });
  }

  // =========================================================================
  // RULE 6: SYSTEM SCOPE & LICENSING AUDIT (MERAKI CLOUD, VMS & ACS)
  // =========================================================================
  if (typeof checkMerakiCompliance === "function") {
    const merakiAudit = checkMerakiCompliance();
    if (merakiAudit && !merakiAudit.compliant && merakiAudit.missingCount > 0) {
      issues.push({
        id: "meraki_cloud_license_missing",
        category: "scope",
        severity: "critical",
        priority: 2,
        title: `Missing Cloud Management Subscriptions (${merakiAudit.missingCount} Device${merakiAudit.missingCount === 1 ? '' : 's'})`,
        summary: `${merakiAudit.missingCount} Meraki / Cloud-Managed Cisco device${merakiAudit.missingCount === 1 ? '' : 's'} lack required Enterprise cloud license SKUs (BOM CSV export blocked)`,
        details: `Meraki cloud-managed switches, firewalls, and access points require a 1YR, 3YR, or 5YR Enterprise cloud subscription SKU to pass BOM compliance and operate in Meraki Dashboard.`,
        actionLabel: `+ Attach ${(typeof globalSelectedTerm !== "undefined" && globalSelectedTerm) ? globalSelectedTerm : '1YR'} Cloud Licenses`,
        actionFn: "if(typeof autoFixMerakiLicenses==='function'){autoFixMerakiLicenses(); updateProjectHealthUI(); renderProjectHealthModal();}",
        badgeText: `${merakiAudit.missingCount} UNLICENSED`
      });
    }
  }

  // Rack RU Capacity Overflow & Physical Depth Collision Checks
  if (typeof FacilityStore !== "undefined" && typeof FacilityStore.getEnclosures === "function") {
    const allEnclosures = FacilityStore.getEnclosures() || [];
    const allSpaces = typeof FacilityStore.getSpaces === "function" ? (FacilityStore.getSpaces() || []) : [];

    allEnclosures.forEach(enc => {
      if (!enc || (enc.hostType && enc.hostType !== "equipment_rack")) return;
      const sp = allSpaces.find(s => s.id === enc.spaceId);
      const encFullLoc = FacilityStore.normalize(enc.location || (sp ? `${sp.name} • ${enc.name}` : enc.name));
      const encSlug = encFullLoc.replace(/[^a-zA-Z0-9]/g, "_");
      const encCapU = Number(enc.heightU || enc.rackUnits) || 0;
      const encMaxDepth = Number(enc.maxDepthInches || enc.depthInches) || 0;

      const rackItems = projectBOM.filter(m => {
        if (!m || m.parentInstanceId || m.isEnclosureFrame) return false;
        const cat = String(m.category || "").toLowerCase();
        const role = String(m.role || "").toLowerCase();
        if (cat === "vms_software" || cat === "licensing" || cat === "license" || cat === "software" || /license|subscription|maintenance/i.test(role)) return false;
        if (cat === "camera" || cat === "cameras" || role === "camera" || role === "surveillance") return false;
        if (role === "reader" || /reader|strike|maglock|door_lock/i.test(role)) return false;
        const mLoc = FacilityStore.normalize(m.closetName || m.rackId || "");
        if (mLoc !== encFullLoc && m.rackId !== enc.id) return false;
        return Boolean(m.rackSlot) || (Number(m.rackUnits) > 0 && !m.isDinMounted);
      });

      let occupiedU = 0;
      let highestSlotU = 0;
      rackItems.forEach(m => {
        const singleH = typeof getRackItemHeight === "function" ? getRackItemHeight(m) : (parseInt(m.rackUnits, 10) || 0);
        const itemTotalU = (m.stackedUnits && m.stackedUnits >= 2)
          ? (singleH + Math.max(0, (parseInt(m.qty, 10) || 1) - m.stackedUnits) * (parseInt(m.rackUnits, 10) || 0))
          : (singleH * (parseInt(m.qty, 10) || 1));
        occupiedU += itemTotalU;
        if (m.rackSlot && singleH > 0) {
          const topU = Number(m.rackSlot) + singleH - 1;
          if (topU > highestSlotU) highestSlotU = topU;
        }

        const devDepth = Number(m.depthInches) || 0;
        if (drcRacksInScope && encMaxDepth > 0 && devDepth > encMaxDepth) {
          issues.push({
            id: `rack_depth_collision_${encSlug}_${m.instanceId}`,
            category: "hardware",
            severity: "critical",
            priority: 2,
            title: `Physical Depth Collision in ${encFullLoc} (${m.friendlyName || m.model})`,
            summary: `${m.friendlyName || m.model} (${devDepth}" chassis depth) exceeds ${encFullLoc} maximum depth (${encMaxDepth}") by ${(devDepth - encMaxDepth).toFixed(1)}"`,
            details: `Hardware mounted in ${encFullLoc} physically protrudes past the rear enclosure rails/wall (${devDepth}" device vs ${encMaxDepth}" max usable depth), preventing cabinet doors from closing or bending rear power/SFP cords. Upgrade to a deeper rack enclosure or swap to a shallow-depth switch/appliance.`,
            actionLabel: `Inspect ${encFullLoc} in Rack Studio`,
            actionFn: `openRackFromHealth('${safeJsArg(encFullLoc)}')`,
            badgeText: `${devDepth}" > ${encMaxDepth}" DEPTH`
          });
        }
      });

      if (drcRacksInScope && encCapU > 0 && (occupiedU > encCapU || highestSlotU > encCapU)) {
        const overflowU = occupiedU > encCapU ? (occupiedU - encCapU) : (highestSlotU - encCapU);
        issues.push({
          id: `rack_ru_overflow_${encSlug}`,
          category: "capacity",
          severity: "critical",
          priority: 2,
          title: `Rack Elevation RU Overflow in ${encFullLoc}`,
          summary: occupiedU > encCapU
            ? `${occupiedU}U of rack equipment assigned to ${encFullLoc}, exceeding ${encCapU}U capacity by ${overflowU}U`
            : `Equipment slotted up to U${highestSlotU} exceeds ${encCapU}U rail height in ${encFullLoc}`,
          details: `Assigned rack-mount hardware in ${encFullLoc} exceeds the physical vertical RU rail capacity (${encCapU}U). Upsize the rack enclosure (e.g. 42U/45U/48U) or add a secondary adjacent equipment rack.`,
          actionLabel: `Inspect ${encFullLoc} in Rack Studio`,
          actionFn: `openRackFromHealth('${safeJsArg(encFullLoc)}')`,
          badgeText: `+${overflowU}U OVERFLOW`
        });
      }
    });
  }

  const cameraItems = projectBOM.filter(i => {
    if (!i || i.parentInstanceId) return false;
    const cat = String(i.category || "").toLowerCase();
    const role = String(i.role || "").toLowerCase();
    const model = String(i.model || "").toLowerCase();
    if (cat === "vms_software" || cat === "licensing" || cat === "license" || cat === "software" || /license|subscription|maintenance|advantage|care\b/i.test(`${role} ${model}`)) {
      return false;
    }
    return cat === "cameras" || cat === "camera" || i.role === "Camera" || i.deviceType === "camera" || model.includes("camera");
  });
  const totalCameras = cameraItems.reduce((acc, i) => acc + (i.qty || 1), 0);
  stats.totalCameras = totalCameras;

  const genetecCamLicSkus = new Set([
    "GSC-Om-E-1C", "GSC-Om-S-1C", "GSC-SV-AIO-1C",
    "GSC-Om-E-1PAC", "GSC-Om-S-1PAC", "GSC-SV-AIO-1PAC",
    "GSC-Om-E-1DV", "GSC-Om-E-1BWC", "LIC-VMS-CAM-CORE",
    "XPCODL", "XPEXDL", "XPPPDL", "XPXPDL", "XPCOMIDL"
  ]);
  const isMilestoneActiveDrc = (typeof window !== "undefined" && (window.activeVmsLicensingVendor === "milestone" || window.videoVmsVendor === "milestone")) ||
    String(projDefaults?.vms?.platform || "").toLowerCase().includes("milestone") ||
    projectBOM.some(i => !i.parentInstanceId && String(i.vendor || "").toLowerCase().includes("milestone"));
  const licenseItems = projectBOM.filter(i => {
    const sku = String(i.sku || "");
    const id = String(i.id || "");
    if (genetecCamLicSkus.has(sku) || sku.startsWith("LIC-") || id.includes("1c") || id.includes("1cam") || id.includes("-dl")) return true;
    const modelLower = String(i.model || "").toLowerCase();
    const isCamLic = (i.category === "vms_software" || String(i.role || "").includes("License")) &&
      (modelLower.includes("camera connection") || modelLower.includes("camera channel") || modelLower.includes("device license"));
    return isCamLic;
  });
  const totalLicenses = licenseItems.reduce((acc, i) => acc + (i.qty || 1), 0);
  stats.totalLicenses = totalLicenses;

  if (drcLicensingInScope && totalCameras > 0 && totalLicenses < totalCameras) {
    const missingLic = totalCameras - totalLicenses;
    issues.push({
      id: "missing_licenses",
      category: "scope",
      severity: "warning",
      standardsReference: isMilestoneActiveDrc
        ? "Milestone XProtect 2026 R2 Price List • Device License & Care Plus Rules"
        : "Genetec Security Center 5.13/5.14 ProductCompatability.pdf • Omnicast Channel Licensing",
      title: "Missing VMS Camera Channel & Software Maintenance Licenses",
      summary: isMilestoneActiveDrc
        ? `${missingLic} IP Camera${missingLic === 1 ? '' : 's'} without Milestone XProtect Device Licenses (XPCODL/XPEXDL/XPPPDL + Care Plus)`
        : `${missingLic} IP Camera${missingLic === 1 ? '' : 's'} without Genetec Omnicast Camera Connection Licenses (GSC-Om-X-1C + Mandatory Advantage)`,
      details: `Project contains ${totalCameras} IP camera(s) but only ${totalLicenses} VMS camera channel/device license(s) have been added to the BOM. Every IP camera requires a matching VMS Device/Camera Connection SKU plus software maintenance.`,
      actionLabel: isMilestoneActiveDrc && typeof addMilestoneLicensesToBom === "function"
        ? `+ Synchronize Milestone XProtect Licenses (${totalCameras} Cameras) to BOM`
        : (typeof addGenetecLicensesToBom === "function"
            ? `+ Synchronize Genetec Licenses (${totalCameras} Cameras) to BOM`
            : `+ Add ${missingLic} Missing VMS License${missingLic === 1 ? '' : 's'}`),
      actionFn: isMilestoneActiveDrc && typeof addMilestoneLicensesToBom === "function"
        ? "addMilestoneLicensesToBom(); updateProjectHealthUI(); renderProjectHealthModal();"
        : "autoAddMissingLicenses()",
      badgeText: `${missingLic} LICENSES MISSING`
    });
  }

  // Check VMS Server/Storage presence
  if (typeof StorageService !== "undefined") {
    const defaults = StorageService.getProjectDefaults();
    if (defaults) {
      const vmsServersActive = defaults.vms?.enabled !== false && ((defaults.vms?.serversInScope ?? defaults.vms?.headEndInScope) !== false);
      const acsEnabled = defaults.accessControl?.enabled !== false;

      if (vmsServersActive && totalCameras > 0) {
        const hasVmsServer = projectBOM.some(i =>
          !i.parentInstanceId &&
          i.category !== "vms_software" &&
          !String(i.role || "").includes("License") &&
          !String(i.role || "").includes("Maintenance") &&
          !String(i.role || "").includes("Database") &&
          (i.role === "Server" || i.role === "Compute & Storage" || i.role === "VMS Server" || (i.category || '') === "servers" || (i.model || '').toLowerCase().includes("nvr") || (i.model || '').toLowerCase().includes("streamvault") || (i.model || '').toLowerCase().includes("husky"))
        );
        if (!hasVmsServer) {
          issues.push({
            id: "missing_vms_server",
            category: "scope",
            severity: "warning",
            standardsReference: isMilestoneActiveDrc
              ? "Milestone Husky IVO (150D / 350T / 350R / 700R / 1000R / 1800R) Hardware Sizing Guide"
              : "Genetec Streamvault SV-2000E / SV-4000E Hardware Sizing Guide",
            title: isMilestoneActiveDrc
              ? "Missing VMS Recording Server / Milestone Husky IVO Appliance"
              : "Missing VMS Recording Server / Streamvault Appliance",
            summary: `${totalCameras} Camera(s) in scope, but no ${isMilestoneActiveDrc ? 'Milestone Husky IVO' : 'Streamvault'} / VMS Recording Server has been quoted`,
            details: `Video surveillance is in-scope with ${totalCameras} IP camera(s), but no physical recording server appliance has been added to the BOM to host the VMS recording role and RAID storage.`,
            actionLabel: isMilestoneActiveDrc && typeof autoFitHuskyToBom === "function"
              ? "+ Auto-Fit Milestone Husky IVO Appliance to BOM"
              : (typeof autoFitStreamvaultToBom === "function"
                  ? "+ Auto-Fit Streamvault Appliance to BOM"
                  : "+ Add 2U NVR Recording Server"),
            actionFn: isMilestoneActiveDrc && typeof autoFitHuskyToBom === "function"
              ? "autoFitHuskyToBom(); updateProjectHealthUI(); renderProjectHealthModal();"
              : "quickAddDefaultNvrServer()",
            badgeText: "NO SERVER"
          });
        }
      }

      // Check ACS Controller presence
      const readerCount = projectBOM.filter(i =>
        !i.parentInstanceId &&
        ((i.role || '').toLowerCase().includes("access") || (i.category || '').includes("access") || (i.model || '').toLowerCase().includes("reader"))
      ).reduce((a, b) => a + (b.qty || 1), 0);

      if (acsEnabled && readerCount > 0) {
        const hasController = projectBOM.some(i =>
          !i.parentInstanceId &&
          ((i.model || '').toLowerCase().includes("controller") || (i.model || '').toLowerCase().includes("subplate") || (i.model || '').toLowerCase().includes("trove") || (i.role || '').toLowerCase().includes("controller"))
        );
        if (!hasController) {
          issues.push({
            id: "missing_acs_controller",
            category: "scope",
            severity: "warning",
            title: "Missing Access Control Door Controller / Subplate",
            summary: `${readerCount} Door Reader(s) in scope, but no Door Controller or Enclosure is quoted`,
            details: `Access Control is in-scope with ${readerCount} card reader(s), but no Mercury/Synergis/Lenel intelligent door controller or power enclosure has been added to drive door strikes and monitor reader inputs.`,
            actionLabel: "+ Add 8-Door Access Controller",
            actionFn: "quickAddDefaultAcsController()",
            badgeText: "NO CONTROLLER"
          });
        }
      }
    }
  }

  // =========================================================================
  // RULE 7: TELECOM CLOSET & ENCLOSURE POWER CONTINUITY (UPS & STANDBY AUDIT)
  // =========================================================================
  const closetsToAudit = new Set();
  projectBOM.forEach(item => {
    if (item.parentInstanceId) return;
    const loc = FacilityStore.normalize(item.closetName || item.rackId);
    if (loc && loc !== FacilityStore.UNASSIGNED && !loc.endsWith("• Field")) {
      closetsToAudit.add(loc);
    }
  });

  closetsToAudit.forEach(normLoc => {
    const locLower = normLoc.toLowerCase();
    const parsedLoc = (typeof FacilityStore !== "undefined" && typeof FacilityStore.parse === "function")
      ? FacilityStore.parse(normLoc)
      : { hostType: "equipment_rack" };
    
    const isNemaEnclosure = parsedLoc.hostType === "industrial_din" ||
                            locLower.includes("nema") ||
                            locLower.includes("pole") ||
                            locLower.includes("weatherproof") ||
                            locLower.includes("din");

    const lookupUpsOrPduCatalog = (dev) => {
      if (!dev) return null;
      return (typeof CatalogRegistry !== "undefined" && typeof CatalogRegistry.get === "function" ? CatalogRegistry.get(dev.id || dev.sku) : null) ||
        (typeof UPS_PDU_DATABASE !== "undefined" && Array.isArray(UPS_PDU_DATABASE) ? UPS_PDU_DATABASE.find(x => x.id === dev.id || x.sku === dev.sku) : null) ||
        null;
    };

    const resolvePowerNominalVoltage = (dev) => {
      const catDev = lookupUpsOrPduCatalog(dev);
      const explicitV = Number(
        dev?.outputVoltage ||
        dev?.inputVoltage ||
        (typeof dev?.voltage === "string" ? parseInt(dev.voltage, 10) : dev?.voltage) ||
        catDev?.outputVoltage ||
        catDev?.inputVoltage ||
        0
      );
      if (explicitV >= 200) return 208;
      if (explicitV > 0 && explicitV <= 130) return 120;
      const str = `${dev?.sku || ""} ${dev?.model || ""} ${dev?.description || ""}`;
      if (/208\s*v|230\s*v|240\s*v|l6-(?:20|30)|c13\s*&\s*\(?\d+\)?\s*c19|\bhv\b|srt\d+[a-z]*208|rmxl[a-z]*208/i.test(str) || /\b208\b/.test(str)) {
        return 208;
      }
      return 120;
    };

    const closetItems = projectBOM.filter(i => !i.parentInstanceId && FacilityStore.normalize(i.closetName || i.rackId) === normLoc);
    const activeElectronics = closetItems.filter(i => {
      const r = (i.role || "").toLowerCase();
      const c = (i.category || "").toLowerCase();
      if (r === "ups" || c === "ups" || c === "pdu" || c === "pdus" || i.isPdu || i.isEbp || r === "structured cabling" || c === "cabling") return false;
      return isDrcSwitch(i) || r === "server" || r === "firewall" || r === "workstation" ||
             c.includes("server") || c.includes("firewall");
    });

    if (activeElectronics.length > 0) {
      const baseHeadendWatts = activeElectronics.reduce((acc, it) => {
        const units = isDrcSwitch(it) ? getSwitchEffectiveUnits(it) : (parseInt(it.qty, 10) || 1);
        const unitW = Number(it.baseWatts ?? it.powerConsumptionWatts ?? 40) || 40;
        return acc + (unitW * units);
      }, 0);

      // Include PoE load drawn from switches in this closet
      const closetSwitchIds = new Set(activeElectronics.filter(isDrcSwitch).map(s => s.instanceId));
      let closetPoeLoadWatts = 0;
      projectBOM.forEach(dev => {
        if (!dev || dev.parentInstanceId || isDrcSwitch(dev)) return;
        const pwr = (typeof PortEngine !== "undefined") ? PortEngine.getDevicePowerSource(dev) : (dev.powerSource || "poe_switch");
        if (pwr !== "poe_switch") return;
        const devLoc = FacilityStore.normalize(dev.closetName || dev.rackId || "");
        if (closetSwitchIds.has(dev.uplinkTargetId) || devLoc === normLoc) {
          const w = Number(dev.poeWattsDrawn ?? dev.powerConsumptionWatts ?? dev.baseWatts ?? 15) || 15;
          closetPoeLoadWatts += w * (parseInt(dev.qty, 10) || 1);
        }
      });

      const activeWatts = Math.round(baseHeadendWatts + (closetPoeLoadWatts > 0 ? (closetPoeLoadWatts / 0.90) : 0));
      const activeVa = Math.round(activeWatts / 0.92);
      const closetUpsUnits = closetItems.filter(i => (i.role === "UPS" || i.category === "ups" || i.type === "ups") && !i.isEbp && !i.isPdu);
      const hasUps = closetUpsUnits.length > 0;
      const upsItem = closetUpsUnits[0] || null;

      if (isNemaEnclosure) {
        // NEMA / INDUSTRIAL ENCLOSURE POWER RULES
        if (hasUps && upsItem) {
          const upsModelLower = (upsItem.model || "").toLowerCase();
          const isStandardRackUps = !upsModelLower.includes("din") && !upsModelLower.includes("dc-ups") && !upsModelLower.includes("hardened");
          if (isStandardRackUps) {
            issues.push({
              id: `nema_commercial_ups_${normLoc.replace(/[^a-zA-Z0-9]/g, '_')}`,
              category: "power",
              severity: "critical",
              title: `Hazard: Indoor Rackmount UPS in NEMA Box (${normLoc})`,
              summary: `Commercial 120V rackmount UPS (${upsItem.model}) assigned to sealed outdoor NEMA enclosure`,
              details: `Standard commercial VRLA (lead-acid) UPS units cannot operate in sealed outdoor NEMA enclosures. Ambient solar heating degrades battery life rapidly, and charging lead-acid cells releases flammable hydrogen gas that accumulates without UL Type 4X breather vents. Replace with an industrial temperature-hardened DIN-Rail DC-UPS (e.g., Altronix NetWay / Phoenix Contact) or wide-temp LiFePO4 battery system.`,
              actionLabel: `View Enclosure in Rack Studio`,
              actionFn: `openRackFromHealth('${safeJsArg(normLoc)}')`,
              badgeText: "THERMAL/GAS HAZARD"
            });
          }
        } else if (drcPowerInScope) {
          issues.push({
            id: `nema_unbacked_advisory_${normLoc.replace(/[^a-zA-Z0-9]/g, '_')}`,
            category: "power",
            severity: "warning",
            title: `Outdoor Standby Advisory: ${normLoc}`,
            summary: `Active hardware in outdoor NEMA enclosure has no auxiliary DC-UPS or battery backup`,
            details: `Network switches/cameras in ${normLoc} will drop offline instantly upon utility loss. If continuous uptime is required at this field/pole location, specify an industrial wide-temperature DIN-Rail DC-UPS with external weatherproof venting. (Do not install standard indoor 19" rackmount UPS units).`,
            actionLabel: `View Enclosure in Rack Studio`,
            actionFn: `openRackFromHealth('${safeJsArg(normLoc)}')`,
            badgeText: "NEMA STANDBY ADVISORY"
          });
        }
      } else if (drcPowerInScope) {
        // STANDARD TELECOM ROOM / EQUIPMENT RACK POWER RULES
        if (!hasUps) {
          issues.push({
            id: `missing_ups_${normLoc.replace(/[^a-zA-Z0-9]/g, '_')}`,
            category: "power",
            severity: "warning",
            title: `Unprotected Network Equipment in ${normLoc}`,
            summary: `${normLoc} hosts ${activeElectronics.length} active network/server unit${activeElectronics.length === 1 ? '' : 's'} (${Math.round(activeWatts)}W) with NO battery backup quoted`,
            details: `Active core/access switches and headend servers in ${normLoc} will drop offline immediately during commercial power fluctuations or momentary outages without dedicated rackmount battery backup (UPS).`,
            actionLabel: `+ Add 2200VA UPS to ${normLoc}`,
            actionFn: `quickAddUpsToCloset('${safeJsArg(normLoc)}')`,
            badgeText: "NO UPS BACKUP"
          });
        } else {
          // 7A. UPS Watt / VA Capacity Overload Audit
          let totalUpsCapWatts = 0;
          let totalUpsCapVa = 0;
          let totalUpsUnitsCount = 0;
          closetUpsUnits.forEach(u => {
            const catU = lookupUpsOrPduCatalog(u);
            const uQty = parseInt(u.qty, 10) || 1;
            const unitW = Number(u.maxCapacityWatts || u.powerWatts || catU?.maxCapacityWatts || catU?.powerWatts || 1000);
            const unitVa = Number(u.va || catU?.va || Math.round(unitW / 0.9));
            totalUpsCapWatts += unitW * uQty;
            totalUpsCapVa += unitVa * uQty;
            totalUpsUnitsCount += uQty;
          });

          if (activeWatts > totalUpsCapWatts || activeVa > totalUpsCapVa) {
            issues.push({
              id: `ups_capacity_overload_${normLoc.replace(/[^a-zA-Z0-9]/g, '_')}`,
              category: "power",
              severity: "critical",
              priority: 1,
              title: `UPS Capacity Overload in ${normLoc}`,
              summary: `Closet load (${activeWatts}W / ${activeVa}VA) exceeds quoted UPS capacity (${Math.round(totalUpsCapWatts)}W / ${Math.round(totalUpsCapVa)}VA)`,
              details: `Total operating AC load in ${normLoc} exceeds the maximum inverter watt/VA rating of the quoted UPS (${upsItem.model}). The UPS will trip into immediate overload bypass or fault shutdown during a utility outage. Add an additional UPS or upgrade to a higher-kVA unit.`,
              actionLabel: `+ Add Additional 2200VA UPS to ${normLoc}`,
              actionFn: `quickAddUpsToCloset('${safeJsArg(normLoc)}')`,
              badgeText: `${activeWatts - Math.round(totalUpsCapWatts)}W OVER UPS`
            });
          }

          // 7B. UL 294 4-Hour (240 min) Standby Compliance Evaluation
          const hasAcs = closetItems.some(i => (i.role || '').toLowerCase().includes("access") || (i.category || '').toLowerCase().includes("access"));
          if (hasAcs) {
            const quotedEbpQty = closetItems
              .filter(i => i.role === "Battery Pack" || i.type === "ebp" || i.isEbp)
              .reduce((sum, e) => sum + (parseInt(e.qty, 10) || 1), 0);

            if (typeof NetworkSizer !== "undefined" && typeof NetworkSizer.calculateUPSPlan === "function" && upsItem) {
              const upsPlan = NetworkSizer.calculateUPSPlan(Math.max(1, activeWatts), {
                selectedModelSku: upsItem.sku || upsItem.id,
                connectedWatts: Math.max(1, activeWatts),
                loadMode: "connected",
                targetRuntimeMinutes: 240
              });
              const ebpPerUps = quotedEbpQty / Math.max(1, totalUpsUnitsCount);
              const actualRuntimeMin = Math.round((upsPlan.internalRuntime + (upsPlan.hasEbpSupport ? (ebpPerUps * upsPlan.addedTimePerEbp) : 0)) * 10) / 10;

              if (actualRuntimeMin < 240) {
                const reqTotalEbp = (upsPlan.hasEbpSupport && upsPlan.addedTimePerEbp > 0)
                  ? Math.ceil(((240 - upsPlan.internalRuntime) / upsPlan.addedTimePerEbp) * Math.max(1, totalUpsUnitsCount))
                  : (quotedEbpQty + 1);
                const missingEbp = Math.max(1, reqTotalEbp - quotedEbpQty);
                issues.push({
                  id: `ups_standby_deficit_${normLoc.replace(/[^a-zA-Z0-9]/g, '_')}`,
                  category: "power",
                  severity: "warning",
                  title: `UL 294 4-Hour Standby Deficit in ${normLoc} (${actualRuntimeMin} min Est.)`,
                  summary: `Access control equipment in ${normLoc} achieves ${actualRuntimeMin} min standby @ ${activeWatts}W (UL 294 requires 240 min / 4.0 hrs)`,
                  details: `Electronic life-safety and card access hardware in ${normLoc} requires 4.0 hours (240 minutes) of reserve battery standby under utility power loss per UL 294 / NFPA 731. Current UPS + ${quotedEbpQty}x EBP configuration provides ~${actualRuntimeMin} minutes.`,
                  actionLabel: `+ Add ${missingEbp}x External Battery Pack${missingEbp > 1 ? 's' : ''} to ${normLoc}`,
                  actionFn: `quickAddEbpToCloset('${safeJsArg(normLoc)}', ${missingEbp})`,
                  badgeText: `${actualRuntimeMin}M < 240M UL294`
                });
              }
            } else if (quotedEbpQty === 0) {
              issues.push({
                id: `ups_standby_deficit_${normLoc.replace(/[^a-zA-Z0-9]/g, '_')}`,
                category: "power",
                severity: "warning",
                title: `UL 294 4-Hour Standby Deficit in ${normLoc}`,
                summary: `Access control equipment in ${normLoc} requires 4.0 hours continuous standby backup per UL 294 / NFPA 731`,
                details: `Electronic life-safety and card access hardware in ${normLoc} requires 4 hours of reserve battery standby under power loss conditions. Quoted UPS without external battery packs will only provide standard 15-30 minute runtime.`,
                actionLabel: `+ Add External Battery Pack to ${normLoc}`,
                actionFn: `quickAddEbpToCloset('${safeJsArg(normLoc)}', 1)`,
                badgeText: "UL 294 STANDBY DEFICIT"
              });
            }
          }
        }
      }
    }

    // =========================================================================
    // RULE 8: 3-WAY POWER / UPS / PDU PLUG & VOLTAGE COMPATIBILITY AUDIT
    // =========================================================================
    const upsList = closetItems.filter(i => (i.role === "UPS" || i.category === "ups" || i.type === "ups") && !i.isEbp && !i.isPdu);
    const pduList = closetItems.filter(i => (i.role || '').toLowerCase().includes("pdu") || (i.category || '').toLowerCase().includes("pdu") || (i.model || '').toLowerCase().includes("pdu") || i.isPdu);

    // 8A. UPS Input Plug vs Facility Branch Circuit
    upsList.forEach(ups => {
      const catUps = lookupUpsOrPduCatalog(ups);
      const modelStr = (ups.model || '').toLowerCase();
      const circuitAmps = Number(ups.inputCircuitAmps || catUps?.inputCircuitAmps || 0);
      const is30AUps = circuitAmps >= 30 || modelStr.includes("3000") || modelStr.includes("3k") || modelStr.includes("5000") || modelStr.includes("5k");
      const is208VUps = resolvePowerNominalVoltage(ups) >= 200;

      if (is30AUps) {
        const expectedPlug = is208VUps ? "NEMA L6-30P (208V 30A)" : "NEMA L5-30P (120V 30A)";
        issues.push({
          id: `ups_dedicated_circuit_${normLoc.replace(/[^a-zA-Z0-9]/g, '_')}`,
          category: "power",
          severity: "warning",
          title: `Dedicated 30A Circuit Required for ${ups.model}`,
          summary: `UPS in ${normLoc} requires a dedicated 30A locking wall receptacle (${expectedPlug})`,
          details: `High-capacity 3000VA+ UPS units cannot plug into standard 15A/20A commercial convenience outlets (NEMA 5-15R / 5-20R). Coordinate with the Electrical Contractor to rough-in a dedicated 30A branch circuit and matching locking receptacle.`,
          actionLabel: `View Electrical Specs in Rack Studio`,
          actionFn: `openRackFromHealth('${safeJsArg(normLoc)}')`,
          badgeText: "30A CIRCUIT REQ"
        });
      }
    });

    // 8B. UPS Output Receptacles ↔ PDU Input Plug Compatibility
    if (upsList.length > 0 && pduList.length > 0) {
      upsList.forEach(ups => {
        pduList.forEach(pdu => {
          const catUps = lookupUpsOrPduCatalog(ups);
          const catPdu = lookupUpsOrPduCatalog(pdu);
          const upsModelLower = `${ups.sku || ''} ${ups.model || ''}`.toLowerCase();
          const pduModelLower = `${pdu.sku || ''} ${pdu.model || ''}`.toLowerCase();

          const isUps208V = resolvePowerNominalVoltage(ups) >= 200;
          const isPdu208V = resolvePowerNominalVoltage(pdu) >= 200;

          // Voltage Mismatch
          if (isUps208V !== isPdu208V) {
            issues.push({
              id: `power_voltage_mismatch_${normLoc.replace(/[^a-zA-Z0-9]/g, '_')}`,
              category: "power",
              severity: "critical",
              title: `Voltage Mismatch: PDU vs UPS in ${normLoc}`,
              summary: `Quoted PDU operates at ${isPdu208V ? '208V' : '120V'}, but quoted UPS supplies ${isUps208V ? '208V' : '120V'}!`,
              details: `Connecting a ${isPdu208V ? '208V' : '120V'} PDU (${pdu.model}) into a ${isUps208V ? '208V' : '120V'} UPS (${ups.model}) will cause severe electrical fault, component damage, or undervoltage failure. Ensure both UPS and PDU share the same nominal voltage.`,
              actionLabel: `Fix in Rack Studio`,
              actionFn: `openRackFromHealth('${safeJsArg(normLoc)}')`,
              badgeText: "VOLTAGE MISMATCH"
            });
          }

          // Plug Mismatch: 30A PDU on 15A/20A UPS
          const pduAmps = Number(pdu.inputCircuitAmps || catPdu?.inputCircuitAmps || 0);
          const upsAmps = Number(ups.inputCircuitAmps || catUps?.inputCircuitAmps || 0);
          const isPdu30A = pduAmps >= 30 || pduModelLower.includes("30a") || pduModelLower.includes("l5-30") || pduModelLower.includes("l6-30") || pduModelLower.includes("mbp3000");
          const isUps30A = upsAmps >= 30 || upsModelLower.includes("3000") || upsModelLower.includes("3k") || upsModelLower.includes("5000") || upsModelLower.includes("5k");

          if (isPdu30A && !isUps30A) {
            issues.push({
              id: `pdu_plug_incompatible_${normLoc.replace(/[^a-zA-Z0-9]/g, '_')}`,
              category: "power",
              severity: "critical",
              title: `PDU Plug Incompatible with UPS in ${normLoc}`,
              summary: `30A Locking PDU (${pdu.model}) cannot plug into standard 15A/20A UPS (${ups.model})`,
              details: `The quoted PDU requires a 30A twist-lock receptacle (NEMA L5-30R / L6-30R), but the quoted UPS only provides standard straight-blade 15A/20A outlets. Upsize the UPS to a 3000VA unit with 30A locking output or select a 15A/20A straight-blade PDU.`,
              actionLabel: `Fix in Rack Studio`,
              actionFn: `openRackFromHealth('${safeJsArg(normLoc)}')`,
              badgeText: "PLUG MISMATCH"
            });
          }
        });
      });
    }

    // 8C. PDU Outlet Capacity vs Active Power Supplies
    if (pduList.length > 0) {
      let totalOutletsAvailable = 0;
      pduList.forEach(pdu => {
        const catPdu = lookupUpsOrPduCatalog(pdu);
        let outlets = Number(pdu.outletsCount || pdu.portCount || catPdu?.outletsCount || catPdu?.portCount || 0);
        if (!outlets) {
          const desc = `${pdu.model || ''} ${pdu.description || ''} ${pdu.receptacles || ''} ${catPdu?.receptacles || ''}`;
          const match = desc.match(/\((\d+)\)\s*c13/i) || desc.match(/(\d+)\s*outlets/i) || desc.match(/(\d+)x\s*(?:nema|5-|c13|c19|iec)/i) || desc.match(/(\d+)x/i);
          outlets = match ? parseInt(match[1], 10) : 8;
        }
        totalOutletsAvailable += outlets * (parseInt(pdu.qty, 10) || 1);
      });

      // Count required AC power cords across AC-powered closet equipment (skipping passive items & PoE edge devices)
      let requiredPowerCords = 0;
      closetItems.forEach(item => {
        if (item.isEnclosureFrame || item.role === "UPS" || item.role === "Battery Pack" || item.isEbp || item.isPdu || (item.role || '').toLowerCase().includes("pdu")) return;
        const cat = String(item.category || "").toLowerCase();
        const role = String(item.role || "").toLowerCase();
        if (cat === "cabling" || cat === "vms_software" || cat === "licensing" || role === "structured cabling" || role === "optics & dac" || /license|subscription|maintenance/i.test(role)) return;
        const pwrSrc = (typeof PortEngine !== "undefined" && typeof PortEngine.getDevicePowerSource === "function")
          ? PortEngine.getDevicePowerSource(item)
          : (item.powerSource || "internal_psu");
        if (pwrSrc === "passive" || pwrSrc === "poe_switch" || pwrSrc === "dedicated_dc" || pwrSrc === "solar_battery") return;

        const units = isDrcSwitch(item) ? getSwitchEffectiveUnits(item) : (parseInt(item.qty, 10) || 1);
        const cordsPerUnit = (item.tertiaryPsuSku && item.tertiaryPsuSku !== "none")
          ? 3
          : ((item.dualPowerSupply || item.dualPsu || item.hasRedundantPsu || (item.secondaryPsuSku && item.secondaryPsuSku !== "none") || (item.model || '').toLowerCase().includes("redundant")) ? 2 : 1);
        requiredPowerCords += cordsPerUnit * units;
      });

      if (requiredPowerCords > totalOutletsAvailable && totalOutletsAvailable > 0) {
        issues.push({
          id: `pdu_outlets_deficit_${normLoc.replace(/[^a-zA-Z0-9]/g, '_')}`,
          category: "power",
          severity: "warning",
          title: `PDU Outlet Deficit in ${normLoc}`,
          summary: `${requiredPowerCords} power supply cords needed, but quoted PDU only provides ${totalOutletsAvailable} outlets`,
          details: `Active equipment in ${normLoc} requires ${requiredPowerCords} AC power cords. Add a secondary rack PDU (recommended for A/B redundant feed) or select a higher-density Zero-U vertical PDU.`,
          actionLabel: `+ Add Secondary PDU to ${normLoc}`,
          actionFn: `openRackFromHealth('${safeJsArg(normLoc)}')`,
          badgeText: `${requiredPowerCords - totalOutletsAvailable} OUTLETS SHORT`
        });
      }
    }
  });

  // =========================================================================
  // RULE 9: OUTDOOR & UNDERGROUND CABLE JACKET COMPLIANCE (NEC 300.9 / TOW)
  // Priority 1: NEC 300.5(B), 300.9 & Priority 2: TOW Structured Cabling Standards p. 1, 5
  // Prohibits indoor Plenum (CMP) or Riser (CMR) in outdoor or underground conduit
  // Highlights Conflict: Industry shortcut of using CMP everywhere vs National Code & Orion Standards
  // =========================================================================
  if (drcHorizontalInScope && typeof facilityFloors !== "undefined" && Array.isArray(facilityFloors)) {
    facilityFloors.forEach(fl => {
      if (!fl.nodes || !Array.isArray(fl.nodes)) return;
      const flLower = (fl.name || "").toLowerCase();
      const isOutdoorFloor = flLower.includes("outdoor") || flLower.includes("exterior") || flLower.includes("perimeter") || flLower.includes("yard") || flLower.includes("roof") || flLower.includes("pole") || flLower.includes("parking");

      fl.nodes.filter(n => n.type === "device").forEach(dev => {
        const bomItem = dev.instanceId ? bomById.get(dev.instanceId) : null;
        const targetDev = bomItem || dev || {};
        const devName = bomItem ? (bomItem.friendlyName || bomItem.model) : (dev.label || dev.name || "Field Device");
        const devLocLower = ((dev.spaceName || "") + " " + (dev.label || "") + " " + (dev.name || "") + " " + (targetDev.model || "")).toLowerCase();

        const isOutdoor = isOutdoorFloor ||
                          targetDev.outdoor === true ||
                          targetDev.isOutdoor === true ||
                          devLocLower.includes("outdoor") ||
                          devLocLower.includes("pole") ||
                          devLocLower.includes("exterior") ||
                          devLocLower.includes("perimeter") ||
                          devLocLower.includes("parking") ||
                          devLocLower.includes("gate") ||
                          devLocLower.includes("roof") ||
                          devLocLower.includes("yard");

        if (isOutdoor) {
          const cableSku = dev.cableSku || targetDev.cableSku || "";
          const cableRating = (dev.cableRating || targetDev.cableRating || "").toUpperCase();
          const runCat = dev.runCategory || targetDev.runCategory || "";
          const isExplicitOutdoor = cableSku.includes("OUTDOOR") || cableSku.includes("OSP") || cableRating === "OSP" || cableRating === "CMX" || runCat.includes("OSP") || runCat.includes("Outdoor");

          if (!isExplicitOutdoor && (cableSku.includes("CMP") || cableSku.includes("CMR") || runCat.includes("CMP") || runCat.includes("Plenum") || runCat.includes("CMR") || !cableSku)) {
            issues.push({
              id: `outdoor_jacket_violation_${dev.id || (bomItem && bomItem.instanceId)}`,
              category: "cabling",
              severity: "critical",
              priority: 1,
              isConflict: true,
              conflictType: "INDUSTRY_NORM_CONFLICT",
              conflictBadge: "CODE & ORION CONFLICT",
              standardsReference: "NEC 300.9 & TOW Cabling p. 1, 5",
              title: `Code Violation: Indoor Cable in Outdoor / Wet Pathway (${devName})`,
              summary: `${devName} on ${fl.name || 'Site'} is assigned indoor Plenum (CMP) cable in an outdoor environment`,
              details: `Underground conduits and outdoor pathways are classified as wet locations under NEC 300.9. TOW Structured Cabling Standards (p. 1) explicitly state: 'At no time should plenum cable be used in outdoor locations exposed to the environment. Plenum cable should never be used in buried conduit. Moisture will penetrate the jacket and short the conductors.' Convert drop to CMX-Outdoor or Direct-Burial Gel-Filled PE jacket (C6A-OUTDOOR-1K).`,
              conflictDetails: `Industry Norm Shortcut: Installers commonly pull indoor Plenum (CMP) cable through underground PVC conduit or along building exteriors to avoid dedicated outdoor spools. However, underground conduit is defined by NEC 300.9 as a wet location. TOW Cabling Standards strictly prohibit CMP in buried conduit or outdoor locations due to moisture wicking.`,
              actionLabel: `Quick-Convert to Cat6A OSP Outdoor Cable`,
              actionFn: `quickConvertToOutdoorCable('${safeJsArg(dev.id || (bomItem && bomItem.instanceId))}')`,
              badgeText: "WET CONDUIT / CMP HAZARD"
            });
          }
        }
      });
    });
  }

  // =========================================================================
  // RULE 10: BUILDING ENTRY 50-FOOT OSP TRANSITION LIMIT (NEC 800.100)
  // Priority 1: NEC 800.48 / 800.100 & Priority 2: TOW Structured Cabling Standards p. 2, 8
  // Outside cabling must terminate within 50' of building entry or transition to indoor fire-rated cable
  // =========================================================================
  if (drcHorizontalInScope && typeof facilityFloors !== "undefined" && Array.isArray(facilityFloors)) {
    facilityFloors.forEach(fl => {
      if (!fl.nodes || !Array.isArray(fl.nodes)) return;
      const outdoorDrops = fl.nodes.filter(n => {
        if (n.type !== "device") return false;
        const locLower = ((fl.name || '') + ' ' + (n.spaceName || '') + ' ' + (n.label || '')).toLowerCase();
        return locLower.includes("outdoor") || locLower.includes("exterior") || locLower.includes("pole") || locLower.includes("perimeter");
      });

      outdoorDrops.forEach(dev => {
        const runFt = (dev.calculatedRun && dev.calculatedRun.totalFt) ? Math.round(dev.calculatedRun.totalFt) : 0;
        if (runFt > 100) {
          const hasBet = projectBOM.some(i => (i.sku || '').includes("BET") || (i.model || '').toLowerCase().includes("entrance terminal") || (i.name || '').toLowerCase().includes("entrance terminal"));
          if (!hasBet) {
            issues.push({
              id: `osp_50ft_building_entry_limit_${dev.id}`,
              category: "cabling",
              severity: "warning",
              priority: 1,
              isConflict: true,
              conflictType: "CODE_VIOLATION",
              conflictBadge: "NEC 800.100 CODE VIOLATION",
              standardsReference: "NEC 800.100(B) / TOW Structured Cabling p. 8",
              title: `NEC 800.100: Outside Cable Exceeds 50' Transition Limit (${dev.label || dev.name || 'Drop'})`,
              summary: `Outdoor cable run (${runFt} ft) penetrates deep into building interior without listed building entrance transition`,
              details: `NEC Article 800.48 and TOW Structured Cabling Standards (p. 2, 8) mandate: 'Outside cabling must terminate within 50 ft of building entry; transition to interior-rated at listed entrance protector.' Unlisted outside plant PE cable produces toxic smoke and violates fire codes if run uncontained through building interiors. Add a Building Entrance Terminal (BET) or transition box near the point of entry.`,
              conflictDetails: `Industry Shortcut: Installers frequently run outdoor gel-filled PE cable hundreds of feet indoors directly to telecom racks to eliminate a transition splice. This directly violates NEC 800.48 fire spread codes.`,
              actionLabel: `+ Add Building Entrance Terminal (BET)`,
              actionFn: "quickAddBuildingEntranceTerminal()",
              badgeText: "NEC 50-FT RULE"
            });
          }
        }
      });
    });
  }

  // =========================================================================
  // RULE 11: LIFE SAFETY & SECURITY LEVEL EGRESS AUDIT (MAGLOCKS ON LEVEL 3)
  // Priority 1: NFPA 101 Life Safety Code 7.2.1.6 & Priority 2: TOW Fire Alarm Connections and Egress p. 2-3
  // Maglocks are strictly prohibited on Level 3 (Restricted Access & Egress) openings
  // =========================================================================
  projectBOM.forEach(item => {
    if (item.parentInstanceId) return;
    const modelLower = (item.model || '').toLowerCase();
    const descLower = (item.description || '').toLowerCase();
    const isMaglock = modelLower.includes("maglock") || modelLower.includes("magnetic lock") || modelLower.includes("m62") || modelLower.includes("m32") || descLower.includes("electromagnetic lock");

    const isLevel3 = item.securityLevel === 3 ||
                     item.level === 3 ||
                     modelLower.includes("level 3") ||
                     descLower.includes("level 3") ||
                     modelLower.includes("vault") ||
                     descLower.includes("vault") ||
                     modelLower.includes("scif") ||
                     descLower.includes("scif") ||
                     modelLower.includes("evidence") ||
                     descLower.includes("evidence") ||
                     modelLower.includes("cash room") ||
                     descLower.includes("cash room");

    if (isMaglock && isLevel3) {
      issues.push({
        id: `level3_maglock_violation_${item.instanceId}`,
        category: "egress",
        severity: "critical",
        priority: 1,
        isConflict: true,
        conflictType: "MANUFACTURER_CONFLICT",
        conflictBadge: "LIFE SAFETY & ORION CONFLICT",
        standardsReference: "NFPA 101 / TOW Fire Alarm Connections & Egress p. 2-3",
        title: `Life Safety & Security Conflict: Maglock on Level 3 Opening (${item.model})`,
        summary: `Magnetic lock specified for Security Level 3 restricted opening (vault / SCIF / evidence space)`,
        details: `TOW Fire Alarm Connections and Egress Standards (p. 2-3) strictly state: 'Hardware: Fail-secure strikes, bolts, or mortise only. Maglocks prohibited on Level 3 — they cannot fail secure.' Maglocks are inherently fail-safe and drop unlocked during power loss or fire alarm activation. High-security Level 3 openings must remain locked (fail-secure) through power outage and fire alarm. Replace with heavy-duty fail-secure electric strike or mortise lock with key override.`,
        conflictDetails: `Manufacturer Catalog Conflict: Hardware vendors frequently market electromagnetic locks as high-holding-force locks suitable for perimeter and security doors. However, per NFPA 101 and TOW Standards, maglocks cannot fail secure. Installing a maglock on a Level 3 opening compromises perimeter integrity during utility failure or alarm drop.`,
        actionLabel: `Switch to Fail-Secure Mortise Lock / Strike`,
        actionFn: `quickSwitchToFailSecureLock('${safeJsArg(item.instanceId)}')`,
        badgeText: "PROHIBITED ON LEVEL 3"
      });
    }
  });

  // Check floorplan nodes for Level 3 maglock doors
  if (typeof facilityFloors !== "undefined" && Array.isArray(facilityFloors)) {
    facilityFloors.forEach(fl => {
      if (!fl.nodes || !Array.isArray(fl.nodes)) return;
      fl.nodes.filter(n => n.type === "device").forEach(dev => {
        const labelLower = ((dev.label || '') + ' ' + (dev.name || '') + ' ' + (dev.spaceName || '')).toLowerCase();
        const isL3Dev = dev.securityLevel === 3 || labelLower.includes("vault") || labelLower.includes("scif") || labelLower.includes("evidence") || labelLower.includes("level 3");
        const isMag = dev.lockType === "maglock" || (dev.lockModel || '').toLowerCase().includes("maglock") || labelLower.includes("maglock");

        if (isL3Dev && isMag) {
          issues.push({
            id: `level3_maglock_violation_${dev.id}`,
            category: "egress",
            severity: "critical",
            priority: 1,
            isConflict: true,
            conflictType: "MANUFACTURER_CONFLICT",
            conflictBadge: "LIFE SAFETY & ORION CONFLICT",
            standardsReference: "NFPA 101 / TOW Fire Alarm Connections & Egress p. 2-3",
            title: `Life Safety & Security Conflict: Maglock on Level 3 Door (${dev.label || dev.name})`,
            summary: `Security Level 3 opening (${dev.label || dev.name} on ${fl.name || 'Floor'}) has a magnetic lock configured`,
            details: `Maglocks are strictly prohibited on Level 3 openings per TOW Fire Alarm Standards (p. 2-3) because maglocks drop open when power is lost. Level 3 openings must remain fail-secure through power outage. Replace with a heavy-duty fail-secure strike or mortise lock with key override.`,
            conflictDetails: `Manufacturer / Industry Norm Conflict: Lock catalogs promote maglocks for perimeter doors, but maglocks cannot fail secure on FAI drop or power loss.`,
            actionLabel: `Switch to Fail-Secure Mortise Lock`,
            actionFn: `quickSwitchToFailSecureLock('${safeJsArg(dev.id)}')`,
            badgeText: "PROHIBITED ON LEVEL 3"
          });
        }
      });
    });
  }

  // =========================================================================
  // RULE 12: OUTDOOR POE++ 802.3bt SURGE PROTECTOR POWER COMPATIBILITY
  // Priority 2: TOW Camera Installation Standards p. 7 & TOW Structured Cabling Standards p. 5
  // Outdoor high-power cameras (>30W, 802.3bt) require 802.3bt-certified surge protection
  // =========================================================================
  const outdoorBtCameras = [];
  let outdoorBtCount = 0;
  const seenOutdoorBtInstanceIds = new Set();

  if (typeof facilityFloors !== "undefined" && Array.isArray(facilityFloors)) {
    facilityFloors.forEach(fl => {
      if (!fl.nodes || !Array.isArray(fl.nodes)) return;
      const flLower = (fl.name || '').toLowerCase();
      const isOutdoorFloor = flLower.includes("outdoor") || flLower.includes("exterior") || flLower.includes("perimeter") || flLower.includes("roof") || flLower.includes("pole");

      fl.nodes.filter(n => n.type === "device").forEach(dev => {
        const bomItem = dev.instanceId ? bomById.get(dev.instanceId) : null;
        const target = bomItem || dev || {};
        const locLower = ((dev.spaceName || '') + ' ' + (dev.label || '') + ' ' + (target.model || '')).toLowerCase();
        const isOutdoor = isOutdoorFloor || target.outdoor || target.isOutdoor || locLower.includes("outdoor") || locLower.includes("pole") || locLower.includes("exterior");

        const watts = Number(target.poeWattsDrawn ?? target.powerConsumptionWatts ?? target.baseWatts ?? 15) || 15;
        const peakWatts = Number(target.maxPowerWatts || watts) || watts;
        const poeStdStr = `${target.poeStandard || ""} ${target.poeStandardRequired || ""} ${target.poeClass || ""}`;
        const isBt = peakWatts > 30 || /bt|upoe|60w|90w|class\s*[5678]/i.test(poeStdStr) || (target.model || '').toLowerCase().includes("bt-90w");

        if (isOutdoor && isBt) {
          if (bomItem && bomItem.instanceId) seenOutdoorBtInstanceIds.add(bomItem.instanceId);
          outdoorBtCameras.push({ dev, bomItem, watts: peakWatts });
          outdoorBtCount += 1;
        }
      });
    });
  }

  // Also check BOM items for outdoor bt cameras not already counted via floorplan nodes
  projectBOM.forEach(item => {
    if (item.parentInstanceId) return;
    if (seenOutdoorBtInstanceIds.has(item.instanceId)) return;
    const catLower = String(item.category || '').toLowerCase();
    const roleLower = String(item.role || '').toLowerCase();
    const modelLower = (item.model || '').toLowerCase();
    if (catLower === "vms_software" || catLower === "licensing" || /license|subscription|maintenance/i.test(roleLower)) return;

    const isCam = catLower === "cameras" || catLower === "camera" || item.role === "Camera" || modelLower.includes("camera") || modelLower.includes("ptz");
    const isOutdoor = item.outdoor === true || item.isOutdoor === true || (item.closetName || '').toLowerCase().includes("pole") || (item.closetName || '').toLowerCase().includes("outdoor") || modelLower.includes("outdoor");
    const watts = Number(item.poeWattsDrawn ?? item.powerConsumptionWatts ?? item.baseWatts ?? 15) || 15;
    const peakWatts = Number(item.maxPowerWatts || watts) || watts;
    const poeStdStr = `${item.poeStandard || ""} ${item.poeStandardRequired || ""} ${item.poeClass || ""}`;
    const isBt = peakWatts > 30 || /bt|upoe|60w|90w|class\s*[5678]/i.test(poeStdStr) || modelLower.includes("bt-90w");

    if (isCam && isOutdoor && isBt) {
      seenOutdoorBtInstanceIds.add(item.instanceId);
      outdoorBtCameras.push({ dev: null, bomItem: item, watts: peakWatts });
      outdoorBtCount += (parseInt(item.qty, 10) || 1);
    }
  });

  if (outdoorBtCount > 0) {
    const quotedSurgeQty = projectBOM.filter(i =>
      (i.sku || '').includes("SURGE-POE-BT") ||
      (i.role === "Surge Protection" && (/bt/i.test(i.poeStandard || '') || Number(i.poeWattsMax) >= 60)) ||
      ((i.model || '').toLowerCase().includes("surge") && ((i.model || '').toLowerCase().includes("bt") || (i.model || '').toLowerCase().includes("90w")))
    ).reduce((sum, i) => sum + (parseInt(i.qty, 10) || 1), 0);

    if (quotedSurgeQty < outdoorBtCount) {
      const missingSurge = outdoorBtCount - quotedSurgeQty;
      const topDev = outdoorBtCameras[0];
      const devName = topDev.bomItem ? (topDev.bomItem.friendlyName || topDev.bomItem.model) : (topDev.dev ? (topDev.dev.label || topDev.dev.name) : "Outdoor High-PoE Camera");
      issues.push({
        id: `outdoor_surge_bt_mismatch_${topDev.dev ? topDev.dev.id : (topDev.bomItem ? topDev.bomItem.instanceId : 'bt')}`,
        category: "poe",
        severity: "critical",
        priority: 2,
        isConflict: true,
        conflictType: "EQUIPMENT_COMPATIBILITY_CONFLICT",
        conflictBadge: "EQUIPMENT COMPATIBILITY CONFLICT",
        standardsReference: "TOW Camera Standards p. 7 / TOW Cabling p. 5",
        title: `Surge Compatibility Conflict: 802.3bt High-Power Outdoor Camera (${devName})`,
        summary: `${outdoorBtCount} outdoor 802.3bt device(s) drawing >30W require certified 802.3bt (up to 90W) surge suppressors (${quotedSurgeQty} quoted, ${missingSurge} missing)`,
        details: `Per TOW Camera Installation Standards (p. 7) and TOW Structured Cabling Standards (p. 5), all external copper communication cables entering or leaving a building must pass through surge protection bonded to #10 AWG copper ground. For high-power PTZ and multi-sensor cameras drawing 60W-90W (802.3bt 4-pair), surge suppressors must be certified for 802.3bt power delivery. Standard 15W/30W suppressors falsely clamp voltages under 4-pair 54V-57V load, burning out suppressor diodes and causing cameras to power-cycle during PTZ motor or IR heater activation.`,
        conflictDetails: `Industry Norm Shortcut: Installers routinely deploy standard 30W PoE surge protectors on all outdoor drops. On 802.3bt high-power cameras, standard protectors clamp prematurely, causing intermittent reboot cycles or thermal burnout. Deploy ${missingSurge}x 802.3bt-certified surge suppressor(s) (DITEK SURGE-POE-BT90).`,
        actionLabel: `+ Add ${missingSurge}x 802.3bt 90W Outdoor Surge Protector${missingSurge > 1 ? 's' : ''}`,
        actionFn: `quickAdd8023btSurgeProtector('${safeJsArg(topDev.dev ? topDev.dev.id : (topDev.bomItem ? topDev.bomItem.instanceId : ''))}')`,
        badgeText: `${missingSurge} SURGE SHORT`
      });
    }
  }

  // =========================================================================
  // RULE 13: 10GBASE-T HIGH-SPEED CABLING COMPLIANCE (CAT6A MANDATORY)
  // Priority 2: TOW Switch Install & Configuration Guide p. 5 & TOW Structured Cabling Standards p. 5
  // Cat6 and Cat5e are strictly prohibited on 10GBASE-T links
  // =========================================================================
  projectBOM.forEach(item => {
    if (item.parentInstanceId) return;
    const is10G = item.uplinkSpeed === "10G" ||
                  (item.model || '').toLowerCase().includes("10g") ||
                  (item.name || '').toLowerCase().includes("10gbase-t") ||
                  (item.ports || '').toString().includes("10G");

    const isCat6 = item.standard === "Cat6" || (item.model || '').includes("Cat6 U/UTP") || (item.sku || '').startsWith("C6-");
    const isCat5 = item.standard === "Cat5e" || (item.model || '').includes("Cat5e");

    if (is10G && (isCat6 || isCat5)) {
      issues.push({
        id: `10g_cat6_violation_${item.instanceId}`,
        category: "cabling",
        severity: "warning",
        priority: 2,
        isConflict: true,
        conflictType: "ORION_STANDARD_CONFLICT",
        conflictBadge: "ORION STANDARD CONFLICT",
        standardsReference: "TOW Switch Guide p. 5 / TOW Cabling p. 5",
        title: `Orion Standard Conflict: Cat6 Specified on 10GBASE-T Link (${item.model})`,
        summary: `10G link is configured using standard Cat6 or Cat5e cabling instead of Cat6A`,
        details: `TOW Switch Install and Configuration Guide (p. 5) and TOW Structured Cabling Standards (p. 5) explicitly state: 'Category: Cat6 minimum. Cat6A for 10GBASE-T. Cat5e not permitted on new installs.' While standard Cat6 may run short distances in unbundled tests, real-world security conduit bundles induce heavy alien crosstalk (ANEXT), causing packet drops and CRC errors on high-bandwidth switch uplinks and VMS server streams. Upgrade to Cat6A F/UTP or 10G SFP+ DAC.`,
        conflictDetails: `Industry Norm Conflict: While commercial TIA standards allow short unbundled Cat6 runs (up to 37-55m) for 10Gbps, Orion Standards strictly prohibit Cat6 for 10G links because bundled cables in real-world security installations suffer catastrophic packet drops. Cat6A is mandatory.`,
        actionLabel: `Upgrade Link to Cat6A (10G Certified)`,
        actionFn: `quickUpgradeToCat6A('${safeJsArg(item.instanceId)}')`,
        badgeText: "CAT6A MANDATORY ON 10G"
      });
    }
  });

  // =========================================================================
  // RULE 14: SWITCH DUAL POWER SUPPLY A/B FEED REDUNDANCY
  // Priority 2: TOW Switch Install & Configuration Guide p. 2
  // Dual power supply switches must connect to separate independent power sources
  // =========================================================================
  if (drcPowerInScope) {
    closetsToAudit.forEach(normLoc => {
      const closetItems = projectBOM.filter(i => !i.parentInstanceId && FacilityStore.normalize(i.closetName || i.rackId) === normLoc);
      const dualPsuSwitches = closetItems.filter(i => {
        const isSw = (i.role === "Access" || i.role === "Aggregation" || i.role === "Core / Spine" || (i.model || '').includes("Switch"));
        return isSw && (i.dualPowerSupply || i.dualPsu || (i.model || '').toLowerCase().includes("redundant"));
      });

      if (dualPsuSwitches.length > 0) {
        const pduCount = closetItems.filter(i => (i.role || '').toLowerCase().includes("pdu") || (i.category || '').toLowerCase().includes("pdu") || (i.model || '').toLowerCase().includes("pdu")).reduce((acc, p) => acc + (p.qty || 1), 0);
        if (pduCount < 2) {
          issues.push({
            id: `switch_dual_psu_single_feed_${normLoc.replace(/[^a-zA-Z0-9]/g, '_')}`,
            category: "power",
            severity: "warning",
            priority: 2,
            isConflict: true,
            conflictType: "ORION_REDUNDANCY_WARNING",
            conflictBadge: "ORION REDUNDANCY WARNING",
            standardsReference: "TOW Switch Guide p. 2",
            closetName: normLoc,
            title: `Redundant Power Warning: Dual-PSU Switches on Single Circuit (${normLoc})`,
            summary: `${dualPsuSwitches.length} dual-power-supply switch(es) in ${normLoc} are fed by only a single PDU/circuit`,
            details: `TOW - OSS Switch Install and Configuration Guide (p. 2) mandates: 'Equipped with optional redundant power supplies (dual AC or DC inputs). OSS Technical Standards: Connect each power supply to a separate, independent power source when available (Circuit A / UPS A and Circuit B / UPS B).' Connecting both power supplies to the same single PDU defeats hardware redundancy and creates a single point of failure.`,
            conflictDetails: `Industry Shortcut: Installers routinely plug both power cords of redundant-supply switches into the same PDU strip. Adding a secondary PDU (Circuit B / UPS B) guarantees uninterrupted operation during branch circuit trips or PDU maintenance.`,
            actionLabel: `+ Add Secondary PDU (Circuit B) to ${normLoc}`,
            actionFn: `quickAddSecondaryPdu('${safeJsArg(normLoc)}')`,
            badgeText: "A/B POWER REQ"
          });
        }
      }
    });
  }

  // =========================================================================
  // RULE 15: VIDEO RETENTION, BITRATE, RAID & GENETEC 5.14 ARCHIVER CAPACITY AUDIT
  // Validates quoted NVR usable TB, recording throughput, and Genetec 5.14 Archiver limits against BOM camera demand
  // =========================================================================
  if (typeof VideoStorageSizer !== "undefined" && typeof VideoStorageSizer.calculateFromBOM === "function") {
    const vAudit = VideoStorageSizer.calculateFromBOM(projectBOM, {
      sourceMode: "bom",
      retentionDays: typeof videoRetentionDays !== "undefined" ? videoRetentionDays : 30,
      codec: typeof videoCodec !== "undefined" ? videoCodec : "H.265",
      fps: typeof videoFps !== "undefined" ? videoFps : 15,
      motionDutyCycle: typeof videoMotionDuty !== "undefined" ? videoMotionDuty : 0.50,
      sceneActivity: typeof videoSceneActivity !== "undefined" ? videoSceneActivity : "medium",
      raidType: typeof videoRaidType !== "undefined" ? videoRaidType : "RAID 6"
    });

    if (vAudit.totalCameras > 0) {
      const quotedNvrs = projectBOM.filter(i => {
        const r = (i.role || "").toLowerCase();
        const c = (i.category || "").toLowerCase();
        return r.includes("nvr") || r.includes("recorder") || r.includes("server") || c === "servers" || c === "storage";
      });
      const totalQuotedUsableTB = Math.round(quotedNvrs.reduce((sum, nvr) => sum + ((Number(nvr.usableStorageTb ?? nvr.usableStorageTB ?? nvr.rawStorageTb ?? nvr.rawStorageTB ?? 0)) * (nvr.qty || 1)), 0) * 10) / 10;
      const totalMaxThroughputMbps = Math.round(quotedNvrs.reduce((sum, nvr) => sum + ((Number(nvr.maxIngestBandwidthMbps ?? nvr.maxThroughputMbps ?? 600)) * (nvr.qty || 1)), 0));
      const gInfo = vAudit.genetec ? ` (Genetec 5.14: ${vAudit.genetec.minRequiredArchiverRoles} Archiver role(s) across ${vAudit.genetec.recommendedArchiverServers} server(s))` : "";

      if ((drcServersInScope || quotedNvrs.length > 0) && totalQuotedUsableTB < vAudit.requiredUsableTB) {
        const deficitTB = Math.ceil((vAudit.requiredUsableTB - totalQuotedUsableTB) * 10) / 10;
        issues.push({
          id: "video_storage_retention_deficit",
          category: "capacity",
          severity: totalQuotedUsableTB === 0 ? "critical" : "warning",
          priority: 2,
          title: totalQuotedUsableTB === 0
            ? `Missing NVR / VMS Recording Storage (${vAudit.requiredUsableTB} TB Usable Required)`
            : `Video Retention Storage Deficit: ${totalQuotedUsableTB} TB Quoted vs ${vAudit.requiredUsableTB} TB Required`,
          summary: `${vAudit.totalCameras} camera(s) (${vAudit.totalSensors} streams @ ${vAudit.totalBandwidthMbps} Mbps) require ${vAudit.requiredUsableTB} TB usable (${vAudit.requiredRawTB} TB raw ${vAudit.raidType}) for ${vAudit.retentionDays}-day retention${gInfo}`,
          details: `Based on ${vAudit.retentionDays}-day retention (${vAudit.codec}, ${vAudit.fps} FPS, ${Math.round(vAudit.motionDutyCycle * 100)}% duty cycle, ${vAudit.raidType}), the camera fleet requires ${vAudit.requiredUsableTB} TB of usable storage (${deficitTB} TB deficit). Auto-fit an NVR/Archiver server appliance to meet target retention and Genetec 5.14 throughput limits.`,
          actionLabel: `+ Auto-Fit Server for ${vAudit.requiredUsableTB} TB Usable`,
          actionFn: "autoFitNvrToBom(); updateProjectHealthUI(); renderProjectHealthModal();",
          badgeText: `${deficitTB} TB STORAGE DEFICIT`
        });
      } else if (quotedNvrs.length > 0 && vAudit.totalBandwidthMbps > totalMaxThroughputMbps) {
        issues.push({
          id: "video_throughput_exceeded",
          category: "capacity",
          severity: "warning",
          priority: 2,
          title: `NVR / Archiver Recording Throughput Exceeded (${vAudit.totalBandwidthMbps} Mbps vs ${totalMaxThroughputMbps} Mbps Max)`,
          summary: `Camera ingest bitrate (${vAudit.totalBandwidthMbps} Mbps) exceeds quoted server recording throughput limit (${totalMaxThroughputMbps} Mbps)${gInfo}`,
          details: `Even when hard drive storage capacity is sufficient, exceeding the server's maximum network ingest throughput (${totalMaxThroughputMbps} Mbps) or Genetec Archiver role limits (300/500 Mbps per Archiver) causes dropped video frames and archiving queue overflow. Distribute cameras across an additional Archiver server or upgrade to a higher-throughput recorder.`,
          actionLabel: `+ Add Additional Archiver Server`,
          actionFn: "autoFitNvrToBom(); updateProjectHealthUI(); renderProjectHealthModal();",
          badgeText: "THROUGHPUT OVERLOAD"
        });
      }
    }
  }

  // =========================================================================
  // RULE 16: ACCESS CONTROL DOOR & READER CONTROLLER CAPACITY AUDIT
  // Validates that quoted Access Control Panels have sufficient door/reader capacity
  // =========================================================================
  const totalReadersQuoted = projectBOM.reduce((sum, item) => {
    const r = (item.role || "").toLowerCase();
    return (r === "reader" || (item.model || "").toLowerCase().includes("signo")) ? sum + (item.qty || 1) : sum;
  }, 0);
  const totalLocksQuoted = projectBOM.reduce((sum, item) => {
    const r = (item.role || "").toLowerCase();
    return (r === "door_lock" || r === "strike" || r === "maglock") ? sum + (item.qty || 1) : sum;
  }, 0);
  const totalControllerDoorCap = projectBOM.reduce((sum, item) => {
    const cap = Number(item.doorCapacity || 0);
    return cap > 0 ? sum + (cap * (item.qty || 1)) : sum;
  }, 0);

  const requiredControlledDoors = Math.max(totalReadersQuoted, totalLocksQuoted);
  if (drcAcsEnabled && requiredControlledDoors > 0 && totalControllerDoorCap < requiredControlledDoors) {
    const doorDeficit = requiredControlledDoors - totalControllerDoorCap;
    const controllersToAdd = Math.ceil(doorDeficit / 2);
    issues.push({
      id: "acs_controller_door_capacity_deficit",
      category: "capacity",
      severity: "critical",
      priority: 2,
      title: `Access Control Panel Capacity Deficit (${requiredControlledDoors} Doors vs ${totalControllerDoorCap} Panel Doors)`,
      summary: `${requiredControlledDoors} controlled door(s) (${totalReadersQuoted} readers, ${totalLocksQuoted} locks) quoted, but panels only support ${totalControllerDoorCap} door(s)`,
      details: `Every controlled door opening requires a dedicated reader port, lock relay, REX input, and DPS supervised input on an intelligent door controller or downstream interface module. Add ${controllersToAdd}x 2-Door Intelligent Controller(s) (Mercury LP1502) to terminate all ${requiredControlledDoors} doors.`,
      actionLabel: `+ Add ${controllersToAdd}x Mercury LP1502 Controller(s)`,
      actionFn: `if(typeof addToBOM==='function'){addToBOM('mercury-lp1502', ${controllersToAdd}); updateProjectHealthUI(); renderProjectHealthModal();}`,
      badgeText: `${doorDeficit} DOORS UNTERMINATED`
    });
  }

  // =========================================================================
  // RULE 17: MULTI-MANUFACTURER VMS SERVER SPEC, ROLE ISOLATION & LICENSING AUDIT
  // Supports both Genetec Security Center 5.14 / Streamvault AND Milestone XProtect 2026 R2 / Husky IVO
  // =========================================================================
  if (isMilestoneActiveDrc && typeof MilestoneLicensingSizer !== "undefined" && typeof MilestoneLicensingSizer.calculate === "function") {
    const mRes = MilestoneLicensingSizer.calculate(projectBOM);
    const requiredPaidLineItems = (mRes.lineItems || []).filter(li => li.qty > 0 && li.unitMsrp > 0 && !li.isIncludedZeroCost);
    const missingMilestoneSkus = [];
    requiredPaidLineItems.forEach(reqLi => {
      const quotedQty = projectBOM
        .filter(b => !b.parentInstanceId && (b.sku === reqLi.sku || b.id === reqLi.id))
        .reduce((sum, b) => sum + (parseInt(b.qty, 10) || 1), 0);
      if (quotedQty < reqLi.qty) {
        missingMilestoneSkus.push(`${reqLi.qty - quotedQty}x ${reqLi.sku}`);
      }
    });

    if (drcLicensingInScope && totalCameras > 0 && missingMilestoneSkus.length > 0) {
      issues.push({
        id: "milestone_unsynced_bom_licenses",
        category: "scope",
        severity: "warning",
        priority: 2,
        standardsReference: "Milestone XProtect 2026 R2 Systems Comparison Chart & Jan 2027 USD Price List",
        title: `Unsynchronized Milestone XProtect Licenses & Care Plus (${missingMilestoneSkus.length} SKU${missingMilestoneSkus.length === 1 ? '' : 's'})`,
        summary: `Milestone XProtect sizer (${mRes.editionInfo?.label || 'XProtect'}) requires ${missingMilestoneSkus.slice(0, 4).join(", ")}${missingMilestoneSkus.length > 4 ? ` (+${missingMilestoneSkus.length - 4} more)` : ''} not yet synchronized to the BOM`,
        details: `Milestone XProtect ${mRes.editionInfo?.label || 'Corporate'} requires a Base Server License (${mRes.editionInfo?.baseSku || 'XPCOBT'}), ${mRes.totalDeviceLicenses} Device License(s) (${mRes.editionInfo?.deviceSku || 'XPCODL'}), and ${mRes.careYears}-Year Care Plus maintenance on the Bill of Materials.`,
        actionLabel: `+ Synchronize Milestone XProtect Licenses ($${mRes.totalSoftwareMsrp.toLocaleString()}) to BOM`,
        actionFn: "if(typeof addMilestoneLicensesToBom==='function'){addMilestoneLicensesToBom(); updateProjectHealthUI(); renderProjectHealthModal();}",
        badgeText: `${missingMilestoneSkus.length} SKUS UNSYNCED`
      });
    }

    // 17M-2: Milestone Husky IVO Xeon Rackmount VMD GPU Acceleration Advisory
    const quotedXeonHuskyServers = projectBOM.filter(i =>
      !i.parentInstanceId &&
      (i.id === "milestone-husky-ivo-1000r" || i.id === "milestone-husky-ivo-1800r" || i.id === "milestone-husky-ivo-2800r" ||
       String(i.sku || "").includes("IVO-1000R") || String(i.sku || "").includes("IVO-1800R") || String(i.sku || "").includes("IVO-2800R"))
    );
    const hasT1000GpuQuoted = projectBOM.some(i =>
      i.id === "milestone-husky-nvidia-t1000" || String(i.sku || "").includes("HUSKY-NVIDIA-T1000") ||
      (i.selectedBuildOptions && i.selectedBuildOptions.gpuExpansion === "NVIDIA-T1000-4GB")
    );
    if (quotedXeonHuskyServers.length > 0 && totalCameras >= 100 && !hasT1000GpuQuoted) {
      issues.push({
        id: "milestone_husky_xeon_gpu_vmd_advisory",
        category: "hardware",
        severity: "warning",
        priority: 2,
        standardsReference: "Milestone Husky IVO 1000R / 1800R / 2800R Datasheets • Video Motion Detection (VMD) GPU Offload",
        title: `Husky IVO Xeon Rackmount VMD GPU Offload Advisory (${totalCameras} Cameras)`,
        summary: `Intel Xeon Silver 4310 (IVO-1000R/1800R/2800R) lacks Intel Quick Sync iGPU; server-side VMD on ${totalCameras} cameras requires NVIDIA T1000 GPU`,
        details: `Unlike Desktop/1U Husky IVO models with Intel Core iGPU Quick Sync, Intel Xeon Silver 4310 processors in the IVO-1000R, IVO-1800R, and IVO-2800R do not have integrated graphics. For deployments running server-side XProtect Video Motion Detection (VMD) across ${totalCameras} cameras, add the factory-validated NVIDIA T1000 PCIe GPU Kit (HUSKY-NVIDIA-T1000) to prevent CPU decoding exhaustion.`,
        actionLabel: "+ Add NVIDIA T1000 VMD GPU Kit (HUSKY-NVIDIA-T1000)",
        actionFn: "if(typeof addServerAccessoryToBom==='function'){addServerAccessoryToBom('milestone-husky-nvidia-t1000', 1); updateProjectHealthUI(); renderProjectHealthModal();}",
        badgeText: "XEON VMD GPU"
      });
    }
  } else if (typeof GenetecLicensingSizer !== "undefined" && typeof GenetecLicensingSizer.calculate === "function") {
    const licRes = GenetecLicensingSizer.calculate(projectBOM);
    const mrSpec = licRes.multiRoleServerSpec || {};
    const vLoad = licRes.videoLoad || {};

    // Identify physical VMS / Directory / Analytics servers quoted on the BOM
    const quotedHardwareServers = projectBOM.filter(i =>
      !i.parentInstanceId &&
      i.category !== "vms_software" &&
      !String(i.role || "").includes("License") &&
      !String(i.role || "").includes("Maintenance") &&
      !String(i.role || "").includes("Database") &&
      (i.role === "Server" || i.category === "servers" || String(i.model || "").toLowerCase().includes("streamvault") || String(i.model || "").toLowerCase().includes("nvr"))
    );

    const quotedGenetecLicItems = projectBOM.filter(i =>
      !i.parentInstanceId &&
      (i.category === "vms_software" || (i.vendor === "Genetec" && (String(i.role || "").includes("License") || String(i.role || "").includes("Maintenance"))))
    );

    const hasActiveGenetecScope = totalCameras > 0 ||
      licRes.totalSynergisReaders > 0 ||
      quotedHardwareServers.length > 0 ||
      quotedGenetecLicItems.length > 0 ||
      (mrSpec.activeRoleCount && mrSpec.activeRoleCount > 1);

    if (hasActiveGenetecScope) {
      // 17A. Unsynchronized Genetec Software Licenses or Mandatory Advantage Maintenance
      const requiredPaidLineItems = (licRes.lineItems || []).filter(li => li.qty > 0 && li.unitMsrp > 0);
      const missingOrUnderQuotedSkus = [];
      requiredPaidLineItems.forEach(reqLi => {
        const quotedQty = projectBOM
          .filter(b => !b.parentInstanceId && (b.sku === reqLi.sku || b.id === reqLi.catalogId))
          .reduce((sum, b) => sum + (parseInt(b.qty, 10) || 1), 0);
        if (quotedQty < reqLi.qty) {
          missingOrUnderQuotedSkus.push(`${reqLi.qty - quotedQty}x ${reqLi.sku}`);
        }
      });

      if (drcLicensingInScope && missingOrUnderQuotedSkus.length > 0) {
        issues.push({
          id: "genetec_unsynced_bom_licenses",
          category: "scope",
          severity: "warning",
          priority: 2,
          standardsReference: "Genetec Security Center 5.13/5.14 ProductCompatability.pdf • Mandatory Advantage SMA",
          title: `Unsynchronized Genetec Licenses & Mandatory Advantage (${missingOrUnderQuotedSkus.length} SKU${missingOrUnderQuotedSkus.length === 1 ? '' : 's'})`,
          summary: `Genetec Security Center sizer requires ${missingOrUnderQuotedSkus.slice(0, 4).join(", ")}${missingOrUnderQuotedSkus.length > 4 ? ` (+${missingOrUnderQuotedSkus.length - 4} more)` : ''} not yet synchronized to the BOM`,
          details: `Every Genetec Omnicast camera connection, Synergis reader connection, Sipelia intercom, AutoVu LPR unit, Intrusion panel, and Partner SDK connection requires matching perpetual SKUs and mandatory Genetec Advantage software maintenance (${licRes.advantageYears}-Year term) on the Bill of Materials.`,
          actionLabel: `+ Synchronize All Genetec Licenses ($${licRes.totalSoftwareMsrp.toLocaleString()}) to BOM`,
          actionFn: "if(typeof addGenetecLicensesToBom==='function'){addGenetecLicensesToBom(); updateProjectHealthUI(); renderProjectHealthModal();}",
          badgeText: `${missingOrUnderQuotedSkus.length} SKUS UNSYNCED`
        });
      }

      // 17B. Tier Compatibility & Entity Cap Violations (Standard vs Enterprise / AIO)
      if ((drcLicensingInScope || quotedGenetecLicItems.length > 0) && Array.isArray(licRes.compatibilityWarnings) && licRes.compatibilityWarnings.length > 0) {
        issues.push({
          id: "genetec_tier_compatibility_violation",
          category: "scope",
          severity: "critical",
          priority: 1,
          isConflict: true,
          conflictBadge: "GENETEC TIER ENTITY CAP / FEATURE CONFLICT",
          standardsReference: "Genetec Security Center 5.13/5.14 ProductCompatability.pdf",
          conflictDetails: licRes.compatibilityWarnings.join(" "),
          title: `Genetec Base Package Tier Compatibility Conflict (${licRes.effectiveTier.toUpperCase()} Tier)`,
          summary: licRes.compatibilityWarnings[0],
          details: `Security Center Base Standard (GSC-BASE-S) is capped at 100 cameras, 100 readers, 1 Archiver role, and 25 concurrent clients, and excludes Enterprise-only features (Standby/Failover Archiver, Multi-Site Federation, Global Cardholder Sync, Sipelia, Intrusion Panels, RSA, Threat Level, and Partner SDKs). Streamvault All-in-One (AIO) is capped at 32 cameras. Upgrade the Base Package Tier to Enterprise (GSC-BASE-E) to resolve.`,
          actionLabel: "+ Upgrade to Enterprise Tier (GSC-BASE-E) & Re-Sync",
          actionFn: "quickUpgradeGenetecToEnterpriseTier()",
          badgeText: "TIER CAP EXCEEDED"
        });
      }

      // 17C. Microsoft SQL Server 2025 Express 50 GB Database Cap Exceeded
      if ((drcLicensingInScope || drcServersInScope || quotedHardwareServers.length > 0 || quotedGenetecLicItems.length > 0) && licRes.coreFailover !== "full" && licRes.estimatedSqlDbGb > (licRes.sqlExpressMaxGb || 50)) {
        issues.push({
          id: "genetec_sql_express_50gb_cap_exceeded",
          category: "capacity",
          severity: "warning",
          priority: 2,
          isConflict: true,
          conflictBadge: "SQL SERVER 2025 EXPRESS 50 GB CAP EXCEEDED",
          standardsReference: "Genetec SystemRequirements.pdf • SQL Database Sizing",
          conflictDetails: `Estimated Security Center SQL database size is ${licRes.estimatedSqlDbGb} GB across ${licRes.cameraUnits} cameras, ${licRes.totalSynergisReaders} readers, and active LPR/metadata plugins, exceeding the 50 GB cap of bundled Microsoft SQL Server 2025 Express.`,
          title: `SQL Server 2025 Express 50 GB Limit Exceeded (Est. ${licRes.estimatedSqlDbGb} GB DB)`,
          summary: `Estimated SQL DB footprint (${licRes.estimatedSqlDbGb} GB) exceeds the 50 GB cap of bundled SQL Server 2025 Express`,
          details: `While Microsoft SQL Server 2025 Express (50 GB limit, included at $0.00) is default for Core Failover = None or Directory Only, deployments exceeding 50 GB of event/LPR/access history or requiring Full Core + Database Failover must license Microsoft SQL Server Standard (7NQ-01025 @ $1,418).`,
          actionLabel: "+ Upgrade to Full Core Failover & SQL Standard ($1,418)",
          actionFn: "quickEnableGenetecSqlStandard()",
          badgeText: `${licRes.estimatedSqlDbGb} GB > 50 GB CAP`
        });
      }

      // 17D. Multi-Role Server Hardware Inspection (RAM, Throughput, Storage, Dedicated Directory & GPU Isolation)
      if (quotedHardwareServers.length > 0) {
        let totalServerUnits = 0;
        let maxQuotedServerRamGb = 0;
        let totalQuotedIngestMbps = 0;
        let totalQuotedUsableTb = 0;
        let hasGpuAnalyticsServer = false;

        quotedHardwareServers.forEach(srv => {
          const catSrv = (typeof SERVERS_DATABASE !== "undefined" ? SERVERS_DATABASE : []).find(s => s.id === srv.id || s.sku === srv.sku) || {};
          const qty = parseInt(srv.qty, 10) || 1;
          totalServerUnits += qty;
          const ram = Number(srv.ramGb || catSrv.ramGb || 16);
          if (ram > maxQuotedServerRamGb) maxQuotedServerRamGb = ram;
          const ingest = Number(srv.maxIngestBandwidthMbps || catSrv.maxIngestBandwidthMbps || 300);
          totalQuotedIngestMbps += ingest * qty;
          const tb = Number(srv.usableStorageTb !== undefined ? srv.usableStorageTb : (catSrv.usableStorageTb || 0));
          totalQuotedUsableTb += tb * qty;
          if (srv.gpuModel || catSrv.gpuModel || srv.serverType === "video_analytics" || catSrv.serverType === "video_analytics" || String(srv.sku || "").includes("SVA-")) {
            hasGpuAnalyticsServer = true;
          }
        });

        // 17D-1: Dedicated Directory Server Isolation Required (>300 cameras, >1,000 readers, or Core Failover active)
        if (mrSpec.dedicatedDirectoryRequired && totalServerUnits < 2) {
          issues.push({
            id: "genetec_dedicated_directory_isolation",
            category: "hardware",
            severity: "critical",
            priority: 2,
            isConflict: true,
            conflictBadge: "MULTI-ROLE CO-HOSTING VIOLATION (DIRECTORY ISOLATION)",
            standardsReference: "Genetec SystemRequirements.pdf Page 15 • Dedicated Directory Rule",
            conflictDetails: `Co-hosting the Directory, Archiver, and SQL roles on a single server above 300 cameras (${licRes.cameraUnits} cameras), 1,000 readers (${licRes.totalSynergisReaders} readers), or when Core Failover (${licRes.coreFailover}) is active causes severe SQL contention and Archiver frame drops.`,
            title: "Dedicated Streamvault Directory Server Required (Role Isolation)",
            summary: `Only ${totalServerUnits} server quoted for ${licRes.cameraUnits} cameras / ${licRes.totalSynergisReaders} readers (Core Failover: ${licRes.coreFailover})`,
            details: `Per Genetec Security Center 5.13/5.14 System Requirements (Page 15), the Directory role must be isolated onto a dedicated 1U management appliance (SV-2012E-R2-1T-8-110) whenever cameras exceed 300, readers exceed 1,000, or Core Failover is enabled.`,
            actionLabel: "+ Add Dedicated 1U Streamvault Directory Server (SV-2012E)",
            actionFn: "quickAddDedicatedDirectoryServer()",
            badgeText: "ISOLATE DIRECTORY"
          });
        }

        // 17D-2: Multi-Role Server RAM Deficit
        if (mrSpec.recommendedRamGb && maxQuotedServerRamGb < mrSpec.recommendedRamGb) {
          const roleNames = Array.isArray(mrSpec.roleBreakdown) ? mrSpec.roleBreakdown.map(r => r.role).join(" + ") : "Multi-Role Security Center";
          issues.push({
            id: "genetec_server_ram_deficit",
            category: "hardware",
            severity: "warning",
            priority: 2,
            isConflict: true,
            conflictBadge: "MULTI-ROLE SERVER RAM UNDERSIZED",
            standardsReference: "Genetec SystemRequirements.pdf & Suprema Integration Guide Page 3",
            conflictDetails: `Quoted server has ${maxQuotedServerRamGb} GB RAM, but co-hosting ${mrSpec.activeRoleCount} active roles (${roleNames}) requires ${mrSpec.recommendedRamGb} GB RAM (${mrSpec.cpuTier}).`,
            title: `Server Memory Deficit for Co-Hosted Roles (${maxQuotedServerRamGb} GB vs ${mrSpec.recommendedRamGb} GB Required)`,
            summary: `Quoted server provides ${maxQuotedServerRamGb} GB RAM; ${mrSpec.activeRoleCount} active Genetec roles require at least ${mrSpec.recommendedRamGb} GB RAM`,
            details: `When sharing multiple Security Center roles and plugins (${roleNames}) on a server, RAM requirements are additive (e.g., Suprema Plugin requires 32 GB minimum / 64 GB recommended; >100 cameras or >3 roles require 32–64+ GB RAM). Auto-fit Streamvault hardware to upgrade to a compliant appliance.`,
            actionLabel: `+ Auto-Fit Streamvault Hardware (${mrSpec.recommendedRamGb} GB+ Spec)`,
            actionFn: "if(typeof autoFitStreamvaultToBom==='function'){autoFitStreamvaultToBom(); updateProjectHealthUI(); renderProjectHealthModal();}",
            badgeText: `${maxQuotedServerRamGb}GB < ${mrSpec.recommendedRamGb}GB RAM`
          });
        }

        // 17D-3: Server Recording Bitrate / Ingress Throughput Deficit
        if (vLoad.peakIngressMbps > 0 && totalQuotedIngestMbps > 0 && vLoad.peakIngressMbps > totalQuotedIngestMbps) {
          issues.push({
            id: "genetec_server_throughput_deficit",
            category: "capacity",
            severity: "critical",
            priority: 2,
            standardsReference: "Genetec Streamvault SV-2000E / SV-4000E Throughput Specs (300/600 Mbps RAID Cap)",
            title: `Streamvault Recording Bitrate Deficit (${vLoad.peakIngressMbps} Mbps Load vs ${totalQuotedIngestMbps} Mbps Rated)`,
            summary: `Camera recording bitrate (${vLoad.peakIngressMbps} Mbps) exceeds quoted server RAID ingest ceiling (${totalQuotedIngestMbps} Mbps)`,
            details: `Genetec Omnicast Archiver roles are capped at 300 Mbps per single-RAID appliance (up to 600 Mbps on dual-RAID SV-4000E appliances with 10GbE NICs). Add or upgrade Streamvault recording appliances to prevent dropped keyframes.`,
            actionLabel: "+ Auto-Fit Streamvault Archivers for Bitrate",
            actionFn: "if(typeof autoFitStreamvaultToBom==='function'){autoFitStreamvaultToBom(); updateProjectHealthUI(); renderProjectHealthModal();}",
            badgeText: `${vLoad.peakIngressMbps} MBPS LOAD`
          });
        }

        // 17D-4: Server Usable RAID Storage Deficit
        if (vLoad.requiredUsableTb > 0 && totalQuotedUsableTb < vLoad.requiredUsableTb * 0.95) {
          const deficitTb = Math.round((vLoad.requiredUsableTb - totalQuotedUsableTb) * 10) / 10;
          issues.push({
            id: "genetec_server_storage_deficit",
            category: "capacity",
            severity: "warning",
            priority: 2,
            standardsReference: "Genetec Omnicast Retention & RAID-6 Usable Capacity Standard",
            title: `VMS Usable Storage Deficit (${totalQuotedUsableTb} TB Quoted vs ${vLoad.requiredUsableTb} TB Required)`,
            summary: `Quoted server usable storage (${totalQuotedUsableTb} TB) is ${deficitTb} TB below the ${vLoad.retentionDays || 30}-day retention requirement (${vLoad.requiredUsableTb} TB)`,
            details: `Recording ${licRes.cameraUnits} camera(s) for ${vLoad.retentionDays || 30} days requires ${vLoad.requiredUsableTb} TB of net usable RAID storage (${vLoad.recommendedRawTb || vLoad.requiredUsableTb} TB raw). Click below to auto-fit Streamvault RAID-5/RAID-6 appliances.`,
            actionLabel: `+ Auto-Fit Streamvault Storage (${vLoad.requiredUsableTb} TB Needed)`,
            actionFn: "if(typeof autoFitStreamvaultToBom==='function'){autoFitStreamvaultToBom(); updateProjectHealthUI(); renderProjectHealthModal();}",
            badgeText: `${deficitTb} TB SHORT`
          });
        }

        // 17E. Dedicated GPU Analytics Server Isolation (BriefCam / Corsight AI)
        if (mrSpec.dedicatedAnalyticsServerRequired && !hasGpuAnalyticsServer) {
          issues.push({
            id: "genetec_gpu_analytics_isolation",
            category: "hardware",
            severity: "critical",
            priority: 2,
            isConflict: true,
            conflictBadge: "GPU ANALYTICS CO-HOSTING VIOLATION",
            standardsReference: "Genetec SVA-1000E Datasheet & Corsight Syfty Genetec User Guide 2026",
            conflictDetails: `BriefCam (${licRes.briefCamConnections} ch) and/or Corsight AI (${licRes.corsightAiBridges} bridge(s)) require dedicated NVIDIA RTX/Tesla GPU acceleration and must NEVER be co-hosted on a Security Center Archiver server.`,
            title: "Dedicated GPU Video Analytics Appliance Required (SVA-1000E)",
            summary: `AI Video Analytics enabled (${licRes.briefCamConnections > 0 ? `BriefCam: ${licRes.briefCamConnections} ch` : ''}${licRes.briefCamConnections > 0 && licRes.corsightAiBridges > 0 ? ', ' : ''}${licRes.corsightAiBridges > 0 ? `Corsight AI: ${licRes.corsightAiBridges} bridge(s)` : ''}), but no GPU Analytics Server is on the BOM`,
            details: `Co-hosting deep-learning facial recognition or video synopsis on a VMS recording server exhausts CPU/PCIe lanes and causes recording failure. Add a dedicated Genetec Streamvault SVA-1000E GPU Analytics Appliance.`,
            actionLabel: "+ Add Dedicated SVA-1000E GPU Analytics Appliance",
            actionFn: "quickAddDedicatedAnalyticsServer()",
            badgeText: "MISSING GPU SERVER"
          });
        }
      } else if (drcServersInScope && mrSpec.dedicatedAnalyticsServerRequired) {
        issues.push({
          id: "genetec_gpu_analytics_isolation",
          category: "hardware",
          severity: "critical",
          priority: 2,
          isConflict: true,
          conflictBadge: "GPU ANALYTICS APPLIANCE MISSING",
          standardsReference: "Genetec SVA-1000E Datasheet & Corsight Syfty Genetec User Guide 2026",
          conflictDetails: `BriefCam and/or Corsight AI Syfty Suite require a dedicated GPU Analytics Server (SVA-1000E) isolated from the Archiver.`,
          title: "Dedicated GPU Video Analytics Appliance Required (SVA-1000E)",
          summary: `BriefCam / Corsight AI enabled in licensing, but no SVA-1000E GPU Analytics Server is quoted on the BOM`,
          details: `Add a dedicated Genetec Streamvault SVA-1000E GPU Analytics Appliance to process AI video streams offloaded from the Archiver.`,
          actionLabel: "+ Add Dedicated SVA-1000E GPU Analytics Appliance",
          actionFn: "quickAddDedicatedAnalyticsServer()",
          badgeText: "MISSING GPU SERVER"
        });
      }

      // 17F. Corsight AI Syfty Suite v1.1 H.264 Stream & Media Gateway RTSPS Conflict
      if (licRes.corsightAiBridges > 0) {
        const sizerCodec = (typeof VideoStorageSizer !== "undefined" && VideoStorageSizer.state && VideoStorageSizer.state.codec)
          ? VideoStorageSizer.state.codec
          : "H.265";
        const hasH265Cameras = sizerCodec === "H.265" || cameraItems.some(c => String(c.compression || "").toUpperCase() === "H.265");
        if (hasH265Cameras) {
          issues.push({
            id: "genetec_corsight_h264_rtsps_conflict",
            category: "hardware",
            severity: "warning",
            priority: 1,
            isConflict: true,
            conflictBadge: "CORSIGHT AI H.265 CODEC & RTSPS CONFLICT",
            standardsReference: "Corsight Syfty Genetec User Guide 2026 (v1.1) Page 11",
            conflictDetails: `Corsight Fortify facial recognition requires H.264 RTSP camera streams (H.265 and MJPEG are NOT supported) and requires the Genetec Media Gateway Role with RTSPS (Require TLS) DISABLED.`,
            title: "Corsight AI Syfty Suite Requires H.264 Stream & Media Gateway (RTSPS Disabled)",
            summary: `Corsight AI (${licRes.corsightAiBridges} Bridge / ${licRes.corsightAiSdkConnections} SDKs) is active while camera compression is set to H.265`,
            details: `Per the Corsight Syfty Genetec User Guide 2026 (Page 11): (1) Camera streams analyzed by Corsight Fortify must be configured for H.264 (H.265 and MJPEG are unsupported), and (2) Genetec Media Gateway Role must be active with RTSPS 'Require TLS' unchecked.`,
            actionLabel: "+ Switch Project Video Codec to H.264 for Corsight AI",
            actionFn: "quickSetCodecH264ForCorsight()",
            badgeText: "H.264 REQUIRED"
          });
        }
      }

      // 17G. Suprema Biometric Plugin v1.00 Door Reader License & Dedicated Synergis Cloud Link Rules
      if (licRes.supremaDevices > 0) {
        if (drcLicensingInScope && licRes.totalSynergisReaders < licRes.supremaDevices) {
          const missingRdrs = licRes.supremaDevices - licRes.totalSynergisReaders;
          issues.push({
            id: "genetec_suprema_reader_license_deficit",
            category: "scope",
            severity: "critical",
            priority: 1,
            isConflict: true,
            conflictBadge: "SUPREMA DOOR READER LICENSE DEFICIT",
            standardsReference: "Suprema Genetec Security Center Integration Guide v1.00 Page 4",
            conflictDetails: `${licRes.supremaDevices} Suprema biometric device(s) configured, but only ${licRes.totalSynergisReaders} Synergis Reader License(s) (GSC-Sy-X-1R/1RE) are configured. Every Suprema device used as a door reader requires 1x GSC-Sy-X-1R(E) in addition to 3x GSC-1SDK-SUPREMA-READ per server ($750/server).`,
            title: `Missing Synergis Door Reader Licenses for Suprema Devices (${missingRdrs} Short)`,
            summary: `${licRes.supremaDevices} Suprema biometric terminal(s) require at least ${licRes.supremaDevices} Synergis Reader Licenses (currently ${licRes.totalSynergisReaders})`,
            details: `Per Suprema Plugin for Genetec v1.00 documentation (Page 4), each server requires 3x GSC-1SDK-SUPREMA-READ ($250 MSRP each = $750/server), AND each Suprema device acting as an access control door reader consumes 1x GSC-Sy-X-1R(E) Synergis reader license.`,
            actionLabel: `+ Set Synergis Readers to ${licRes.supremaDevices} & Synchronize BOM`,
            actionFn: `quickSyncSupremaReaderLicenses(${licRes.supremaDevices})`,
            badgeText: `${missingRdrs} READER LICS SHORT`
          });
        }

        const requiredCloudLinks = licRes.supremaCloudLinksNeeded || Math.ceil(licRes.supremaDevices / 50);
        const quotedCloudLinks = projectBOM
          .filter(i => !i.parentInstanceId && (i.id === "genetec-synergis-cloudlink" || i.sku === "SY-CLOUDLINK" || String(i.model || "").toLowerCase().includes("cloud link")))
          .reduce((sum, i) => sum + (parseInt(i.qty, 10) || 1), 0);

        if (drcAcsEnabled && quotedCloudLinks < requiredCloudLinks) {
          const missingCl = requiredCloudLinks - quotedCloudLinks;
          issues.push({
            id: "genetec_suprema_dedicated_cloudlink_deficit",
            category: "hardware",
            severity: "warning",
            priority: 2,
            isConflict: true,
            conflictBadge: "SUPREMA DEDICATED SYNERGIS CLOUD LINK & RIO RULE",
            standardsReference: "Suprema Genetec Security Center Integration Guide v1.00 Pages 4 & 16",
            conflictDetails: `Suprema biometric devices require a DEDICATED Synergis Cloud Link (3rd-party Mercury/HID controllers cannot share the same Cloud Link), RIO must be enabled on the Cloud Link, and each Cloud Link supports a maximum of 50 Suprema devices.`,
            title: `Dedicated Synergis Cloud Link Required for Suprema Biometrics (${quotedCloudLinks}/${requiredCloudLinks} Quoted)`,
            summary: `${licRes.supremaDevices} Suprema device(s) require ${requiredCloudLinks} dedicated Synergis Cloud Link appliance(s) (max 50 devices/Cloud Link, RIO enabled)`,
            details: `Per Suprema Integration Guide (Pages 4 & 16): (1) Suprema devices cannot share a Synergis Cloud Link with other 3rd-party controllers, (2) RIO must be enabled via '/zig' on the Cloud Link, and (3) each Cloud Link is capped at 50 Suprema devices.`,
            actionLabel: `+ Add ${missingCl}x Dedicated Synergis Cloud Link (SY-CLOUDLINK)`,
            actionFn: `quickAddSynergisCloudLinks(${missingCl})`,
            badgeText: `${missingCl} CLOUD LINK NEEDED`
          });
        }
      }

      // 17H. Allied Telesis StreamConnect v2.1 Virtual Chassis Stacking (VCS) Conflict
      if (licRes.alliedStreamConnectInstances > 0) {
        const stackedAlliedSwitches = projectBOM.filter(i =>
          !i.parentInstanceId &&
          i.vendor === "Allied Telesis" &&
          (parseInt(i.stackedUnits, 10) || 0) >= 2
        );
        if (stackedAlliedSwitches.length > 0) {
          issues.push({
            id: "genetec_allied_streamconnect_vcs_conflict",
            category: "hardware",
            severity: "warning",
            priority: 1,
            isConflict: true,
            conflictBadge: "ALLIED TELESIS STREAMCONNECT VCS STACKING CONFLICT",
            standardsReference: "StreamConnect for Genetec v2.1 User Guide Page 6",
            conflictDetails: `Allied Telesis StreamConnect v2.1 (GSC-1SDK-ALLIED-STREAMCONNECT) does NOT support switches configured in Virtual Chassis Stacking (VCS) mode.`,
            title: `Allied Telesis StreamConnect v2.1 Incompatible with VCS Stacked Switches (${stackedAlliedSwitches.length} Stack${stackedAlliedSwitches.length === 1 ? '' : 's'})`,
            summary: `StreamConnect v2.1 is enabled, but ${stackedAlliedSwitches.length} Allied Telesis switch(es) are configured in Virtual Chassis Stacking (VCS) mode`,
            details: `Per the Allied Telesis StreamConnect for Genetec v2.1 User Guide (Page 6, Limitations), switches operating in Virtual Chassis Stacking (VCS) are not supported by the StreamConnect plugin. Configure switches as standalone units to monitor PoE and port telemetry in Security Center.`,
            actionLabel: "+ Convert Allied Telesis Switches to Standalone (Unstack)",
            actionFn: "quickUnstackAlliedSwitchesForStreamConnect()",
            badgeText: "VCS UNSUPPORTED"
          });
        }
      }

      // 17I. Mission Control 3.4.1.0 Incident Manager Directory Isolation & High-Performance Server Rule
      if (licRes.missionControlOps > 0) {
        const totalQuotedServersCount = quotedHardwareServers.reduce((s, srv) => s + (parseInt(srv.qty, 10) || 1), 0);
        if ((drcServersInScope || totalQuotedServersCount > 0) && totalQuotedServersCount < 2) {
          issues.push({
            id: "genetec_mission_control_directory_isolation",
            category: "hardware",
            severity: "critical",
            priority: 1,
            isConflict: true,
            conflictBadge: "MISSION CONTROL 3.4.1.0 DIRECTORY CO-HOSTING VIOLATION",
            standardsReference: "EN.Genetec Mission Control Deployment Guide 3.4.1.0.pdf Page 30",
            conflictDetails: `Mission Control 3.4.1.0 (${licRes.missionControlOps} concurrent operator(s)) explicitly prohibits co-hosting the Incident Manager role (max 1 per system) on the Security Center Directory server. Additionally, Incident Document Service (migrated to SQL Server in 3.4.1.0, ~150 KB/incident) requires a dedicated server (${licRes.missionControlOps >= 5 ? 'High-Performance Dual Xeon Silver 4416+ 40-core, 64 GB RAM, 10GbE' : 'Xeon E-2434, 16 GB RAM'}).`,
            title: `Mission Control 3.4.1.0 Incident Manager Must Not Be Co-Hosted on Directory Server`,
            summary: `${licRes.missionControlOps} Mission Control operator(s) active with only ${totalQuotedServersCount} server quoted; Incident Manager role must be isolated from the Directory server`,
            details: `Per the Genetec Mission Control 3.4.1.0 Deployment Guide (p. 30), the Incident Manager role (max 1 per system) must NEVER be co-hosted on the Directory server. Furthermore, for ${licRes.missionControlOps >= 5 ? '5+ operators (up to 300 concurrent connections), a High-Performance Server (Dual Xeon Silver 4416+ 40-core, 64 GB RAM, 10GbE) is required' : '1–4 operators, a dedicated Recommended Server (Xeon E-2434, 16 GB RAM) is required'}, and high-volume incident logging (~150 GB/yr at 3,000–4,000 incidents/day) requires SQL Server Standard.`,
            actionLabel: "+ Add Dedicated Streamvault Server for Mission Control",
            actionFn: "quickAddDedicatedDirectoryServer()",
            badgeText: "MC ISOLATION REQ"
          });
        }
      }

      // 17J. DMP Intrusion Panel Extension 4.5.0 Role Scaling (>100 Panels per Role)
      if (licRes.intrusionPanels > 100) {
        const dmpRolesReq = Math.ceil(licRes.intrusionPanels / 100);
        issues.push({
          id: "genetec_dmp_intrusion_role_scaling",
          category: "capacity",
          severity: "warning",
          priority: 2,
          standardsReference: "EN.DMP Intrusion Panel Extension Guide 4.5.0.pdf Page 11 • Scalability Limits",
          title: `DMP Intrusion Extension 4.5.0 Multi-Role Scaling (${licRes.intrusionPanels} Panels → ${dmpRolesReq} Roles)`,
          summary: `${licRes.intrusionPanels} DMP intrusion panels exceed the 100-panel / 8,800-entity / 70-events/sec cap of a single Intrusion Manager role`,
          details: `Per the DMP Intrusion Panel Extension Guide 4.5.0 (p. 11), each Intrusion Manager role supports up to 100 DMP panels, 8,800 entities, and 70 events/sec sustained (100/sec burst). Deploy ${dmpRolesReq} Intrusion Manager roles across your Security Center servers (up to 20 roles / 2,000 panels max per Directory) and ensure DMP panels do not use XR150FC/XR550FC FIRE keypads.`,
          actionLabel: "Open VMS & Licensing Studio",
          actionFn: "if(typeof openVmsSizerModal==='function'){openVmsSizerModal();}",
          badgeText: `${dmpRolesReq} DMP ROLES`
        });
      }
    }
  }

  const criticalCount = issues.filter(i => i.severity === "critical").length;
  const warningCount = issues.filter(i => i.severity === "warning").length;
  const conflictCount = issues.filter(i => i.isConflict).length;
  const codeCount = issues.filter(i => i.priority === 1).length;
  const orionCount = issues.filter(i => i.priority === 2).length;
  const totalAudits = 17;
  const passedCount = Math.max(0, totalAudits - Math.min(totalAudits, criticalCount + warningCount));
  const score = Math.max(0, Math.min(100, 100 - (criticalCount * 15) - (warningCount * 5)));

  return {
    isHealthy: issues.length === 0,
    issueCount: issues.length,
    criticalCount,
    warningCount,
    conflictCount,
    codeCount,
    orionCount,
    score,
    passedCount,
    totalAudits,
    summary: {
      critical: criticalCount,
      warnings: warningCount,
      conflicts: conflictCount
    },
    issues,
    stats
  };
}

/**
 * Updates the Top Header Bar Pill and BOM Drawer Alert Strip with real-time DRC results
 */
function updateProjectHealthUI() {
  const audit = auditProjectHealth();

  // 1. Persistent Top-Bar Alert Pill
  const pill = document.getElementById("projectHealthPill");
  const icon = document.getElementById("projectHealthPillIcon");
  const label = document.getElementById("projectHealthPillLabel");
  const countBadge = document.getElementById("projectHealthPillCount");

  if (pill) {
    if (audit.isHealthy) {
      pill.className = "px-2.5 py-2 bg-emerald-950/60 hover:bg-emerald-900/80 text-emerald-400 border border-emerald-800/80 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all shadow-sm cursor-pointer";
      if (icon) {
        icon.setAttribute("data-lucide", "check-circle-2");
        icon.className = "w-4 h-4 text-emerald-400";
      }
      if (label) label.innerText = "Design Validated";
      if (countBadge) {
        countBadge.classList.add("hidden");
        countBadge.innerText = "0";
      }
      pill.title = "DRC Audit: 100% Validated. No distance limits, PoE overcommit, or capacity deficits.";
    } else {
      const isCrit = audit.criticalCount > 0;
      pill.className = isCrit
        ? "px-2.5 py-2 bg-rose-950/80 hover:bg-rose-900 text-rose-300 border border-rose-600/80 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all shadow-sm cursor-pointer animate-pulse"
        : "px-2.5 py-2 bg-amber-950/80 hover:bg-amber-900 text-amber-300 border border-amber-600/80 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all shadow-sm cursor-pointer";
      if (icon) {
        icon.setAttribute("data-lucide", isCrit ? "alert-octagon" : "alert-triangle");
        icon.className = `w-4 h-4 ${isCrit ? 'text-rose-400' : 'text-amber-400'}`;
      }
      if (label) {
        label.innerText = isCrit
          ? `${audit.criticalCount} Error${audit.criticalCount === 1 ? '' : 's'}`
          : `${audit.warningCount} Warning${audit.warningCount === 1 ? '' : 's'}`;
      }
      if (countBadge) {
        countBadge.classList.remove("hidden");
        countBadge.innerText = audit.issueCount;
        countBadge.className = `font-mono text-[10px] px-1.5 py-0.2 rounded-full font-bold ${isCrit ? 'bg-rose-500 text-white' : 'bg-amber-500 text-slate-950'}`;
      }
      pill.title = `DRC Audit: ${audit.issueCount} Findings (${audit.criticalCount} Critical, ${audit.warningCount} Warnings). Click to inspect and resolve.`;
    }
  }

  // 2. BOM Drawer Dynamic Alert Strip
  const strip = document.getElementById("bomDeficitAlertStrip");
  if (strip) {
    if (audit.isHealthy) {
      strip.innerHTML = `
        <div class="flex items-center justify-between text-[11px] text-slate-400">
          <span class="flex items-center gap-1.5 text-emerald-400 font-medium">
            <i data-lucide="check-circle-2" class="w-3.5 h-3.5"></i> Design Rules Validated (TIA-568 &amp; PoE Compliant)
          </span>
          <button onclick="toggleProjectHealthModal()" class="text-indigo-400 hover:text-indigo-300 font-mono text-[10px] hover:underline cursor-pointer">
            DRC Audit Details &rarr;
          </button>
        </div>
      `;
    } else {
      const isCrit = audit.criticalCount > 0;
      strip.innerHTML = `
        <div class="p-2.5 rounded-xl ${isCrit ? 'bg-rose-950/60 border border-rose-600/80' : 'bg-amber-950/60 border border-amber-600/80'} text-xs space-y-2">
          <div class="flex items-center justify-between">
            <span class="${isCrit ? 'text-rose-300' : 'text-amber-300'} font-bold flex items-center gap-1.5">
              <i data-lucide="${isCrit ? 'alert-octagon' : 'alert-triangle'}" class="w-4 h-4 ${isCrit ? 'text-rose-400' : 'text-amber-400'}"></i>
              ${audit.issueCount} Design Rule Finding${audit.issueCount === 1 ? '' : 's'} (${audit.criticalCount} Critical)
            </span>
            <button onclick="toggleProjectHealthModal()" class="px-2 py-0.5 ${isCrit ? 'bg-rose-600 hover:bg-rose-500' : 'bg-amber-600 hover:bg-amber-500'} text-white font-bold rounded text-[10px] shadow transition-all cursor-pointer">
              Review DRC Findings &rarr;
            </button>
          </div>
          <div class="text-[11px] ${isCrit ? 'text-rose-200/90' : 'text-amber-200/90'} space-y-0.5 font-mono">
            ${audit.issues.slice(0, 3).map(iss => `<div class="truncate">&bull; ${escapeHTML(iss.summary)}</div>`).join('')}
            ${audit.issues.length > 3 ? `<div class="text-[10px] opacity-75">+ ${audit.issues.length - 3} more finding(s)...</div>` : ''}
          </div>
        </div>
      `;
    }
  }

  // 3. Update Modal if already open
  const modal = document.getElementById("projectHealthModal");
  if (modal && !modal.classList.contains("hidden")) {
    renderProjectHealthModal();
  }

  if (window.lucide) {
    try { lucide.createIcons(); } catch(e) {}
  }
}

/**
 * Toggles the DRC Audit Modal open or closed
 */
function toggleProjectHealthModal() {
  const modal = document.getElementById("projectHealthModal");
  if (!modal) return;

  if (modal.classList.contains("hidden")) {
    modal.classList.remove("hidden");
    renderProjectHealthModal();
  } else {
    modal.classList.add("hidden");
  }
}

/**
 * Changes active filter category for DRC Modal
 */
function setDrcActiveFilter(category) {
  drcActiveFilter = category;
  renderProjectHealthModal();
}

/**
 * Renders the full Design Rule Checker Modal with KPI metrics, filter chips, and finding cards
 */
function renderProjectHealthModal() {
  const audit = auditProjectHealth();
  const content = document.getElementById("projectHealthModalContent");
  const badge = document.getElementById("projectHealthModalBadge");
  const iconBox = document.getElementById("projectHealthModalIcon");

  if (badge) {
    if (audit.isHealthy) {
      badge.innerText = "100% Validated";
      badge.className = "text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800";
    } else {
      const isCrit = audit.criticalCount > 0;
      badge.innerText = `${audit.issueCount} Finding${audit.issueCount === 1 ? '' : 's'} (${audit.criticalCount} Critical)`;
      badge.className = `text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${isCrit ? 'bg-rose-950 text-rose-300 border border-rose-700 animate-pulse' : 'bg-amber-950 text-amber-300 border border-amber-700'}`;
    }
  }

  if (iconBox) {
    if (audit.isHealthy) {
      iconBox.className = "p-2 rounded-xl bg-emerald-950/80 text-emerald-400 border border-emerald-800/80";
      iconBox.innerHTML = `<i data-lucide="shield-check" class="w-5 h-5"></i>`;
    } else {
      const isCrit = audit.criticalCount > 0;
      iconBox.className = `p-2 rounded-xl ${isCrit ? 'bg-rose-950/80 text-rose-400 border border-rose-700/80' : 'bg-amber-950/80 text-amber-400 border border-amber-700/80'}`;
      iconBox.innerHTML = `<i data-lucide="${isCrit ? 'alert-octagon' : 'alert-triangle'}" class="w-5 h-5"></i>`;
    }
  }

  if (!content) return;

  // Filter issues
  let filteredIssues = audit.issues;
  if (drcActiveFilter === "critical") filteredIssues = audit.issues.filter(i => i.severity === "critical");
  else if (drcActiveFilter === "warning") filteredIssues = audit.issues.filter(i => i.severity === "warning");
  else if (drcActiveFilter === "conflicts") filteredIssues = audit.issues.filter(i => i.isConflict);
  else if (drcActiveFilter !== "all") filteredIssues = audit.issues.filter(i => i.category === drcActiveFilter);

  const distCount = audit.issues.filter(i => i.category === "distance").length;
  const poeCount = audit.issues.filter(i => i.category === "poe").length;
  const capCount = audit.issues.filter(i => i.category === "capacity").length;
  const hwCount = audit.issues.filter(i => i.category === "hardware").length;
  const scopeCount = audit.issues.filter(i => i.category === "scope").length;
  const cableCount = audit.issues.filter(i => i.category === "cabling").length;
  const egressCount = audit.issues.filter(i => i.category === "egress").length;
  const conflictCount = audit.issues.filter(i => i.isConflict).length;

  content.innerHTML = `
    <!-- DRC Telemetry KPI Dashboard -->
    <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
      <!-- Distance KPI -->
      <div class="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
        <span class="text-slate-500 text-[10px] uppercase font-mono block flex items-center justify-between">
          <span>TIA-568 Distance</span>
          <i data-lucide="map-pin" class="w-3.5 h-3.5 ${distCount > 0 ? 'text-rose-400' : 'text-emerald-400'}"></i>
        </span>
        <div class="font-bold ${distCount > 0 ? 'text-rose-400' : 'text-emerald-400'} text-sm font-mono">
          ${distCount === 0 ? 'All Runs in Spec' : `${distCount} Over Limit`}
        </div>
        <div class="text-[10px] text-slate-400 font-mono">${audit.stats.totalMeasuredDrops} Measured Runs (295 ft Max)</div>
      </div>

      <!-- PoE Headroom KPI -->
      <div class="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
        <span class="text-slate-500 text-[10px] uppercase font-mono block flex items-center justify-between">
          <span>PoE Headroom</span>
          <i data-lucide="zap" class="w-3.5 h-3.5 ${poeCount > 0 ? 'text-rose-400' : 'text-amber-400'}"></i>
        </span>
        <div class="font-bold ${audit.stats.poeDemandWatts > audit.stats.poeSupplyWatts ? 'text-rose-400' : 'text-amber-400'} text-sm font-mono">
          ${audit.stats.poeDemandWatts}W / ${audit.stats.poeSupplyWatts}W
        </div>
        <div class="text-[10px] text-slate-400 font-mono">
          ${audit.stats.poeSupplyWatts >= audit.stats.poeDemandWatts ? `${audit.stats.poeSupplyWatts - audit.stats.poeDemandWatts}W Free Buffer` : 'Budget Deficit'}
        </div>
      </div>

      <!-- Code & Orion Conflicts KPI -->
      <div class="p-3 rounded-xl bg-slate-950 border ${conflictCount > 0 ? 'border-amber-600/80 bg-amber-950/20' : 'border-slate-800'} space-y-1">
        <span class="text-slate-500 text-[10px] uppercase font-mono block flex items-center justify-between">
          <span>Standards Conflicts</span>
          <i data-lucide="alert-triangle" class="w-3.5 h-3.5 ${conflictCount > 0 ? 'text-amber-400' : 'text-emerald-400'}"></i>
        </span>
        <div class="font-bold ${conflictCount > 0 ? 'text-amber-400' : 'text-emerald-400'} text-sm font-mono">
          ${conflictCount === 0 ? 'Fully Compliant' : `${conflictCount} Discrepanc${conflictCount === 1 ? 'y' : 'ies'}`}
        </div>
        <div class="text-[10px] text-slate-400 font-mono">${conflictCount > 0 ? 'Industry / OEM Conflict' : 'National Code & TOW'}</div>
      </div>

      <!-- Scope & Licensing KPI -->
      <div class="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
        <span class="text-slate-500 text-[10px] uppercase font-mono block flex items-center justify-between">
          <span>VMS Licensing</span>
          <i data-lucide="key" class="w-3.5 h-3.5 ${scopeCount > 0 ? 'text-amber-400' : 'text-purple-400'}"></i>
        </span>
        <div class="font-bold ${scopeCount > 0 ? 'text-amber-400' : 'text-purple-400'} text-sm font-mono">
          ${audit.stats.totalLicenses} / ${audit.stats.totalCameras} Channel Keys
        </div>
        <div class="text-[10px] text-slate-400 font-mono">
          ${audit.stats.totalLicenses >= audit.stats.totalCameras ? 'All Cameras Licensed' : `${audit.stats.totalCameras - audit.stats.totalLicenses} Unlicensed`}
        </div>
      </div>
    </div>

    <!-- Filter Category Chips with Dedicated Conflict Filter -->
    <div class="flex items-center gap-1.5 overflow-x-auto py-1 text-xs">
      <button onclick="setDrcActiveFilter('all')" class="px-2.5 py-1 rounded-lg font-semibold transition-all ${drcActiveFilter === 'all' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'}">
        All (${audit.issueCount})
      </button>

      <!-- Code & Orion Conflicts Filter (Primary Priority Filter) -->
      <button onclick="setDrcActiveFilter('conflicts')" class="px-2.5 py-1 rounded-lg font-semibold transition-all flex items-center gap-1.5 ${drcActiveFilter === 'conflicts' ? 'bg-amber-600 text-white shadow-md' : (conflictCount > 0 ? 'bg-amber-950/60 text-amber-300 hover:text-white border border-amber-600/80' : 'bg-slate-800 text-slate-400 hover:text-white')}">
        <i data-lucide="alert-triangle" class="w-3.5 h-3.5 ${conflictCount > 0 ? 'text-amber-400' : 'text-slate-400'}"></i>
        <span>Code &amp; Standards Conflicts (${conflictCount})</span>
      </button>

      <button onclick="setDrcActiveFilter('critical')" class="px-2.5 py-1 rounded-lg font-semibold transition-all flex items-center gap-1 ${drcActiveFilter === 'critical' ? 'bg-rose-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-rose-300'}">
        <span class="w-1.5 h-1.5 rounded-full bg-rose-400"></span>
        Critical (${audit.criticalCount})
      </button>
      <button onclick="setDrcActiveFilter('warning')" class="px-2.5 py-1 rounded-lg font-semibold transition-all flex items-center gap-1 ${drcActiveFilter === 'warning' ? 'bg-amber-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-amber-300'}">
        <span class="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
        Warnings (${audit.warningCount})
      </button>
      <button onclick="setDrcActiveFilter('cabling')" class="px-2.5 py-1 rounded-lg font-semibold transition-all ${drcActiveFilter === 'cabling' ? 'bg-slate-700 text-amber-300 border border-amber-500' : 'bg-slate-800 text-slate-400 hover:text-white'}">
        Cabling &amp; Wet Conduit (${cableCount})
      </button>
      <button onclick="setDrcActiveFilter('egress')" class="px-2.5 py-1 rounded-lg font-semibold transition-all ${drcActiveFilter === 'egress' ? 'bg-slate-700 text-rose-300 border border-rose-500' : 'bg-slate-800 text-slate-400 hover:text-white'}">
        Life Safety &amp; Egress (${egressCount})
      </button>
      <button onclick="setDrcActiveFilter('distance')" class="px-2.5 py-1 rounded-lg font-semibold transition-all ${drcActiveFilter === 'distance' ? 'bg-slate-700 text-amber-300 border border-amber-500' : 'bg-slate-800 text-slate-400 hover:text-white'}">
        Distance (${distCount})
      </button>
      <button onclick="setDrcActiveFilter('poe')" class="px-2.5 py-1 rounded-lg font-semibold transition-all ${drcActiveFilter === 'poe' ? 'bg-slate-700 text-amber-300 border border-amber-500' : 'bg-slate-800 text-slate-400 hover:text-white'}">
        PoE &amp; Power (${poeCount})
      </button>
      <button onclick="setDrcActiveFilter('capacity')" class="px-2.5 py-1 rounded-lg font-semibold transition-all ${drcActiveFilter === 'capacity' ? 'bg-slate-700 text-sky-300 border border-sky-500' : 'bg-slate-800 text-slate-400 hover:text-white'}">
        Closet Capacity (${capCount})
      </button>
      <button onclick="setDrcActiveFilter('scope')" class="px-2.5 py-1 rounded-lg font-semibold transition-all ${drcActiveFilter === 'scope' ? 'bg-slate-700 text-purple-300 border border-purple-500' : 'bg-slate-800 text-slate-400 hover:text-white'}">
        Scope &amp; VMS (${scopeCount})
      </button>
    </div>

    ${audit.isHealthy ? `
      <div class="py-12 text-center space-y-3 bg-slate-950/60 rounded-2xl border border-slate-800/80 p-6">
        <div class="w-16 h-16 rounded-full bg-emerald-950 border border-emerald-700/80 text-emerald-400 flex items-center justify-center mx-auto shadow-lg shadow-emerald-900/30">
          <i data-lucide="check-check" class="w-8 h-8"></i>
        </div>
        <h3 class="text-base font-bold text-white">All Design Rule Checks Passed</h3>
        <p class="text-xs text-slate-300 max-w-lg mx-auto leading-relaxed">
          National &amp; local codes (NEC 300.9 / 800.100, NFPA 101, TIA-568) and Orion Internal Standards (TOW Structured Cabling, Life Safety Power, and Switch Configuration) are 100% verified. No manufacturer or industry discrepancies detected.
        </p>
        <div class="pt-2">
          <button onclick="if(window.TabManager) TabManager.openTab('physical_layout'); else toggleProjectHealthModal();" class="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-semibold cursor-pointer">
            Return to Design Canvas
          </button>
        </div>
      </div>
    ` : `
      <div class="space-y-4">
        <!-- Action Summary Banner -->
        <div class="p-3.5 rounded-2xl ${audit.criticalCount > 0 ? 'bg-rose-950/40 border border-rose-800/80' : 'bg-amber-950/40 border border-amber-800/80'} flex items-center justify-between flex-wrap gap-3">
          <div class="flex items-center gap-3">
            <div class="p-2 rounded-xl ${audit.criticalCount > 0 ? 'bg-rose-900/60 text-rose-300 border border-rose-700/60' : 'bg-amber-900/60 text-amber-300 border border-amber-700/60'}">
              <i data-lucide="${audit.criticalCount > 0 ? 'alert-octagon' : 'alert-triangle'}" class="w-5 h-5"></i>
            </div>
            <div>
              <h3 class="text-xs font-bold text-white flex items-center gap-2">
                <span>${filteredIssues.length} Finding${filteredIssues.length === 1 ? '' : 's'} in Current Filter</span>
                ${conflictCount > 0 ? `<span class="text-[10px] font-mono font-bold px-2 py-0.2 rounded-full bg-amber-900 text-amber-200 border border-amber-600">${conflictCount} Code/Orion Conflict${conflictCount === 1 ? '' : 's'}</span>` : ''}
                ${audit.criticalCount > 0 ? `<span class="text-[10px] font-mono font-bold px-2 py-0.2 rounded-full bg-rose-900 text-rose-200 border border-rose-700">${audit.criticalCount} Critical</span>` : ''}
              </h3>
              <p class="text-[11px] text-slate-300">Priority order: 1. National/Local Code &rarr; 2. Orion Standards &rarr; 3. Manufacturer Best Practices / Industry Norms.</p>
            </div>
          </div>
          <button onclick="autoFixAllProjectMisses()" class="px-3.5 py-1.5 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-xl text-xs shadow-lg shadow-rose-900/40 flex items-center gap-1.5 cursor-pointer transition-all">
            <i data-lucide="wrench" class="w-3.5 h-3.5"></i>
            <span>Auto-Resolve Global Misses</span>
          </button>
        </div>

        <!-- Issue Findings Cards List with Priority and Conflict Badging -->
        <div class="space-y-2.5">
          ${filteredIssues.map(iss => `
            <div class="p-4 rounded-xl bg-slate-950 border ${iss.severity === 'critical' ? 'border-rose-700/80 hover:border-rose-500' : 'border-amber-700/80 hover:border-amber-500'} space-y-2.5 shadow-md transition-colors">
              <div class="flex items-center justify-between flex-wrap gap-2">
                <div class="flex items-center gap-2">
                  <span class="p-1 rounded-lg ${iss.severity === 'critical' ? 'bg-rose-950 text-rose-400 border border-rose-800' : 'bg-amber-950 text-amber-400 border border-amber-800'}">
                    <i data-lucide="${iss.severity === 'critical' ? 'alert-octagon' : 'alert-triangle'}" class="w-4 h-4"></i>
                  </span>
                  <span class="text-xs font-bold text-white">${escapeHTML(iss.title)}</span>
                </div>
                <div class="flex items-center gap-1.5 flex-wrap">
                  ${iss.priority === 1 ? `<span class="text-[9px] font-mono font-bold px-2 py-0.5 rounded bg-blue-950 text-blue-300 border border-blue-600 flex items-center gap-1"><i data-lucide="shield" class="w-2.5 h-2.5 text-blue-400"></i> PRIORITY 1: NATIONAL CODE</span>` : ''}
                  ${iss.priority === 2 ? `<span class="text-[9px] font-mono font-bold px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-600 flex items-center gap-1"><i data-lucide="award" class="w-2.5 h-2.5 text-indigo-400"></i> PRIORITY 2: ORION STANDARD</span>` : ''}
                  ${iss.badgeText ? `<span class="text-[9px] font-mono font-bold px-1.5 py-0.2 rounded bg-slate-900 text-slate-300 border border-slate-700">${escapeHTML(iss.badgeText)}</span>` : ''}
                  <span class="text-[9px] font-mono font-bold px-2 py-0.5 rounded uppercase ${iss.severity === 'critical' ? 'bg-rose-950 text-rose-300 border border-rose-800' : 'bg-amber-950 text-amber-300 border border-amber-800'}">
                    ${iss.severity === 'critical' ? 'Critical Deficit' : 'Engineering Warning'}
                  </span>
                </div>
              </div>

              <p class="text-xs text-slate-200 font-mono font-medium">${escapeHTML(iss.summary)}</p>
              <p class="text-[11px] text-slate-400 leading-relaxed">${escapeHTML(iss.details)}</p>

              <!-- Conflict Highlight Box: Flags discrepancies where manufacturer practice or industry shortcut conflicts with Code or Orion Standards -->
              ${iss.isConflict ? `
                <div class="p-2.5 rounded-lg bg-amber-950/40 border border-amber-500/60 space-y-1">
                  <div class="flex items-center justify-between text-xs font-bold text-amber-300 flex-wrap gap-1">
                    <span class="flex items-center gap-1.5">
                      <i data-lucide="alert-triangle" class="w-3.5 h-3.5 text-amber-400"></i>
                      <span>${escapeHTML(iss.conflictBadge || 'MANUFACTURER / INDUSTRY NORM CONFLICT')}</span>
                    </span>
                    ${iss.standardsReference ? `<span class="text-[10px] font-mono text-amber-400/90 font-semibold">[Governing Standard: ${escapeHTML(iss.standardsReference)}]</span>` : ''}
                  </div>
                  <div class="text-[11px] text-amber-200/90 leading-relaxed font-sans">
                    ${escapeHTML(iss.conflictDetails || '')}
                  </div>
                </div>
              ` : ''}

              <div class="pt-2 border-t border-slate-800 flex items-center justify-between flex-wrap gap-2">
                <span class="text-[10px] text-slate-500 uppercase tracking-wider font-mono">Remediation Action:</span>
                <button onclick="${iss.actionFn}" class="px-3 py-1.5 ${iss.severity === 'critical' ? 'bg-rose-600 hover:bg-rose-500' : 'bg-amber-600 hover:bg-amber-500'} text-white font-bold rounded-lg text-xs shadow flex items-center gap-1.5 cursor-pointer transition-all">
                  <i data-lucide="arrow-right-circle" class="w-3.5 h-3.5"></i>
                  <span>${escapeHTML(iss.actionLabel)}</span>
                </button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `}
  `;

  if (window.lucide) {
    try { lucide.createIcons(); } catch(e) {}
  }
}

// =========================================================================
// CROSS-STUDIO DEEP-LINKING ACTION HELPERS
// =========================================================================

function jumpToPhysicalLayoutFromHealth(targetVal) {
  if (typeof jumpToPhysicalLayoutTarget === "function") {
    jumpToPhysicalLayoutTarget(targetVal);
  } else if (window.TabManager && typeof window.TabManager.openTab === "function") {
    window.TabManager.openTab("physical_layout");
  } else if (typeof toggleCableLayoutModal === "function") {
    toggleCableLayoutModal();
  }
}

function openPortMatrixFromHealth(switchId) {
  if (typeof openPortMatrixStudio === "function") {
    openPortMatrixStudio(switchId || null);
  }
}

function openRackFromHealth(closetName) {
  if (typeof deepLinkToRackElevation === "function") {
    deepLinkToRackElevation(closetName);
  } else if (window.TabManager && typeof window.TabManager.openTab === "function") {
    window.TabManager.openTab("enclosures");
  } else if (typeof toggleFacilityModal === "function") {
    toggleFacilityModal();
  }
}

function autoAssignFloorDropToNearestCloset(floorId, devId) {
  if (typeof facilityFloors === "undefined" || !Array.isArray(facilityFloors)) return;
  const floor = facilityFloors.find(f => f.id === floorId);
  if (!floor || !floor.nodes) return;

  let closets = floor.nodes.filter(n => n.type === "closet");
  if (closets.length === 0 && typeof getAllClosetsAcrossFacility === "function") {
    closets = getAllClosetsAcrossFacility();
  }
  const dev = floor.nodes.find(n => n.id === devId);
  if (!dev || closets.length === 0) return;

  let nearest = closets[0];
  let minD = 999999;
  closets.forEach(c => {
    const d = Math.hypot(c.x - dev.x, c.y - dev.y);
    if (d < minD) {
      minD = d;
      nearest = c;
    }
  });

  dev.assignedClosetId = nearest.id;
  if (typeof projectBOM !== "undefined" && Array.isArray(projectBOM)) {
    const bomItem = projectBOM.find(i => i.instanceId && (i.instanceId === dev.instanceId || `dev-${i.instanceId}` === dev.id));
    if (bomItem && nearest.name) {
      bomItem.closetName = nearest.name;
      bomItem.rackId = nearest.name;
      if (typeof PortEngine !== "undefined") {
        PortEngine.autoAssignDeviceToClosetSwitch(bomItem, nearest.name);
      }
    }
  }
  if (typeof calculateAllRunsOnFloor === "function") {
    calculateAllRunsOnFloor(floor);
  }
  if (typeof saveFacilityState === "function") {
    saveFacilityState();
  }

  updateProjectHealthUI();
  if (typeof showToast === "function") {
    showToast(`Assigned ${dev.label || dev.name || 'Drop'} to ${nearest.name}`);
  }
}

function attachDrcMerakiLicenseIfRequired(parentSwitchItem) {
  if (!parentSwitchItem || parentSwitchItem.vendor !== "Meraki") return;
  parentSwitchItem.selectedMgmtProfile = "cloud";
  const term = (typeof globalSelectedTerm !== "undefined" && globalSelectedTerm) ? globalSelectedTerm : "1YR";
  if (typeof applyManagementSubscription === "function") {
    applyManagementSubscription(parentSwitchItem.instanceId, "cloud", term);
  }
  const hasLic = projectBOM.some(ch => ch.parentInstanceId === parentSwitchItem.instanceId && (ch.role === "Mgmt License" || ch.role === "Security License"));
  if (!hasLic) {
    const msrpByTerm = { "1YR": 180, "3YR": 360, "5YR": 540, "7YR": 756, "10YR": 1080 };
    projectBOM.push({
      instanceId: `mgmt-${parentSwitchItem.instanceId}`,
      parentInstanceId: parentSwitchItem.instanceId,
      id: `LIC-MS-${term}`,
      model: `Meraki Dashboard Enterprise License (Mandatory) (${term})`,
      sku: `LIC-MS-${term}`,
      role: "Mgmt License",
      vendor: "Meraki",
      msrp: msrpByTerm[term] || 180,
      poeBudget: 0,
      baseWatts: 0,
      closetName: parentSwitchItem.closetName,
      rackId: parentSwitchItem.rackId,
      qty: parseInt(parentSwitchItem.qty, 10) || 1
    });
  }
}

function computeDrcClosetDropAndPortTotals(targetLoc) {
  const normLoc = (typeof FacilityStore !== "undefined" && typeof FacilityStore.normalize === "function")
    ? FacilityStore.normalize(targetLoc)
    : String(targetLoc || "").trim();

  let dropsInCloset = 0;
  if (typeof facilityFloors !== "undefined" && Array.isArray(facilityFloors)) {
    facilityFloors.forEach(fl => {
      if (!fl.nodes) return;
      const flClosets = fl.nodes.filter(n => n.type === "closet");
      const closetNode = flClosets.find(n => (typeof FacilityStore !== "undefined" ? FacilityStore.normalize(n.name) : n.name) === normLoc);
      if (closetNode) {
        const isFirstClosetOnFloor = flClosets[0] && flClosets[0].id === closetNode.id;
        dropsInCloset += fl.nodes.filter(n =>
          n.type === "device" &&
          (n.assignedClosetId === closetNode.id || (!n.assignedClosetId && isFirstClosetOnFloor))
        ).length;
      }
    });
  }

  const bomDropsCount = projectBOM.filter(i => {
    if (!i || i.parentInstanceId) return false;
    const cat = String(i.category || "").toLowerCase();
    const role = String(i.role || "").toLowerCase();
    if (cat === "vms_software" || cat === "licensing" || cat === "license" || cat === "software" || /license|subscription|maintenance/i.test(role)) return false;
    const isEdgeDrop = (
      i.role === "Camera" ||
      i.role === "Access Control" ||
      i.role === "Intercom" ||
      i.role === "Wireless Bridge" ||
      i.role === "Access Point" ||
      role.includes("wireless") ||
      cat === "cameras" ||
      cat === "camera" ||
      cat === "access_control" ||
      cat === "wireless"
    );
    const iLoc = (typeof FacilityStore !== "undefined" && typeof FacilityStore.normalize === "function")
      ? FacilityStore.normalize(i.closetName || i.rackId)
      : String(i.closetName || i.rackId || "").trim();
    return isEdgeDrop && iLoc === normLoc;
  }).reduce((sum, i) => sum + (parseInt(i.qty, 10) || 1), 0);

  const totalDrops = Math.max(dropsInCloset, bomDropsCount);

  let totalSwitchPorts = 0;
  let totalPanelPorts = 0;
  projectBOM.forEach(i => {
    if (!i) return;
    const iLoc = (typeof FacilityStore !== "undefined" && typeof FacilityStore.normalize === "function")
      ? FacilityStore.normalize(i.closetName || i.rackId)
      : String(i.closetName || i.rackId || "").trim();
    if (iLoc !== normLoc) return;

    const cat = String(i.category || "").toLowerCase();
    const role = String(i.role || "").trim();
    const isSw = !i.parentInstanceId && cat !== "cabling" && cat !== "infrastructure" && role !== "Structured Cabling" &&
      (typeof isNetworkSwitchItem === "function"
        ? isNetworkSwitchItem(i)
        : (role === "Access" || role === "Aggregation" || role === "Core" || role === "Core & Agg" || /\bswitch\b/i.test(i.model || "")));
    if (isSw) {
      const q = Math.max(1, parseInt(i.qty, 10) || 1);
      const units = (i.stackedUnits && i.stackedUnits >= 2) ? Math.max(i.stackedUnits, q) : q;
      const copper = (typeof getSwitchCopperPortCount === "function") ? getSwitchCopperPortCount(i) : (parseInt(i.ports, 10) || 24);
      totalSwitchPorts += copper * units;
    }

    if ((i.role === "Structured Cabling" || cat === "cabling" || i.source === "switch_standard_pod" || i.source === "stack_patch_panel") && /patch panel/i.test(i.model || "")) {
      const pPorts = parseInt(i.ports, 10) || ((i.model || "").includes("48") ? 48 : 24);
      totalPanelPorts += pPorts * (parseInt(i.qty, 10) || 1);
    }
  });

  return { normLoc, totalDrops, totalSwitchPorts, totalPanelPorts };
}

function quickAddSwitchToCloset(targetLoc) {
  if (typeof projectBOM === "undefined" || !Array.isArray(projectBOM)) return;
  const rec = getContextAwarePoERecommendation();
  const sw = rec.switchItem;
  const { normLoc, totalDrops, totalSwitchPorts } = computeDrcClosetDropAndPortTotals(targetLoc);
  const deficit = Math.max(0, totalDrops - totalSwitchPorts);
  const unitCapacity = (typeof getSwitchCopperPortCount === "function" ? getSwitchCopperPortCount(sw) : (parseInt(sw.ports, 10) || 24)) || 24;
  const countNeeded = Math.max(1, Math.ceil((deficit || unitCapacity) / unitCapacity));

  const newSw = {
    instanceId: `sw-cap-${Date.now()}`,
    id: sw.sku,
    model: sw.model,
    sku: sw.sku,
    role: "Access",
    vendor: sw.vendor,
    msrp: sw.msrp,
    ports: sw.ports || 24,
    poeBudget: sw.poeBudget || 370,
    baseWatts: sw.baseWatts || 45,
    rackUnits: 1,
    depthInches: 13.8,
    uplinkMode: "single",
    selectedMgmtProfile: sw.vendor === "Meraki" ? "cloud" : "standalone",
    qty: countNeeded,
    closetName: normLoc || targetLoc,
    rackId: normLoc || targetLoc,
    rackSlot: null
  };
  projectBOM.push(newSw);
  if (typeof PortEngine !== "undefined" && typeof PortEngine.initSwitchPorts === "function") {
    PortEngine.initSwitchPorts(newSw);
  }
  attachDrcMerakiLicenseIfRequired(newSw);

  if (typeof FacilityStore !== "undefined" && typeof FacilityStore.notifyWorkspaceChange === "function") {
    FacilityStore.notifyWorkspaceChange();
  }
  updateBOMView();
  updateProjectHealthUI();
  if (typeof showToast === "function") {
    showToast(`Added ${countNeeded}x ${sw.vendor} 24-Port Switch to ${targetLoc}`);
  }
}

function quickAddPatchPanelToCloset(targetLoc) {
  if (typeof projectBOM === "undefined" || !Array.isArray(projectBOM)) return;
  const { normLoc, totalDrops, totalPanelPorts } = computeDrcClosetDropAndPortTotals(targetLoc);
  const deficit = Math.max(0, totalDrops - totalPanelPorts);
  const panelsNeeded = Math.max(1, Math.ceil((deficit || 24) / 24));

  projectBOM.push({
    instanceId: `panel-${Date.now()}`,
    id: "PP-1U-24P-MOD",
    model: "1U 24-Port High-Density Modular Keystone Patch Panel",
    sku: "PP-1U-24P-MOD",
    role: "Structured Cabling",
    category: "cabling",
    vendor: "Panduit",
    msrp: 68,
    ports: 24,
    rackUnits: 1,
    qty: panelsNeeded,
    closetName: normLoc || targetLoc,
    rackId: normLoc || targetLoc,
    rackSlot: null
  });

  if (typeof FacilityStore !== "undefined" && typeof FacilityStore.notifyWorkspaceChange === "function") {
    FacilityStore.notifyWorkspaceChange();
  }
  updateBOMView();
  updateProjectHealthUI();
  if (typeof showToast === "function") {
    showToast(`Added ${panelsNeeded}x 24-Port Modular Keystone Patch Panel to ${targetLoc}`);
  }
}

function quickAddDefaultNvrServer() {
  if (typeof projectBOM === "undefined" || !Array.isArray(projectBOM)) return;

  if (typeof autoFitStreamvaultToBom === "function" && typeof GenetecLicensingSizer !== "undefined") {
    autoFitStreamvaultToBom();
    updateProjectHealthUI();
    renderProjectHealthModal();
    return;
  }

  const targetLoc = "MDF • Rack-1";
  projectBOM.push({
    instanceId: `nvr-${Date.now()}`,
    id: "SVR-2U-NVR-128CH",
    model: "2U Enterprise 128-Channel NVR Server Appliance (RAID-6, Redundant PSU)",
    sku: "SVR-2U-NVR-128CH",
    role: "Server",
    category: "servers",
    vendor: "BCDVideo / Dell",
    msrp: 4850,
    rackUnits: 2,
    baseWatts: 350,
    poeBudget: 0,
    qty: 1,
    closetName: targetLoc,
    rackId: targetLoc,
    rackSlot: null
  });

  if (typeof FacilityStore !== "undefined" && typeof FacilityStore.notifyWorkspaceChange === "function") {
    FacilityStore.notifyWorkspaceChange();
  }
  updateBOMView();
  updateProjectHealthUI();
  if (typeof showToast === "function") {
    showToast(`Added 2U 128-Channel Enterprise NVR Server to ${targetLoc}`);
  }
}

function quickAddDefaultAcsController() {
  if (typeof projectBOM === "undefined" || !Array.isArray(projectBOM)) return;
  const targetLoc = "MDF • Rack-1";

  projectBOM.push({
    instanceId: `acs-ctrl-${Date.now()}`,
    id: "ALTRONIX-TROVE2-8DR",
    model: "Trove2 Modular 8-Door Access Control Power Enclosure with Mercury Subplate",
    sku: "ALTRONIX-TROVE2-8DR",
    role: "Access Control",
    category: "access_control",
    vendor: "Altronix / Mercury",
    msrp: 1450,
    rackUnits: 0,
    baseWatts: 120,
    poeBudget: 0,
    qty: 1,
    closetName: targetLoc,
    rackId: targetLoc,
    rackSlot: null
  });

  if (typeof FacilityStore !== "undefined" && typeof FacilityStore.notifyWorkspaceChange === "function") {
    FacilityStore.notifyWorkspaceChange();
  }
  updateBOMView();
  updateProjectHealthUI();
  if (typeof showToast === "function") {
    showToast(`Added 8-Door Trove Access Control Power Enclosure to ${targetLoc}`);
  }
}

function quickAddUpsToCloset(targetLoc) {
  if (typeof projectBOM === "undefined" || !Array.isArray(projectBOM)) return;

  const instId = "inst-ups-" + Date.now();
  projectBOM.push({
    instanceId: instId,
    id: "tripplite-smart2200rmxl2u",
    sku: "SMART2200RMXL2U",
    model: "Tripp Lite SMART2200RMXL2U (2200VA/1950W Rack (2U))",
    name: "Tripp Lite SMART2200RMXL2U (2200VA/1950W Rack (2U))",
    vendor: "Tripp Lite",
    category: "ups",
    type: "ups",
    role: "UPS",
    rackUnits: 2,
    rackSlot: null,
    closetName: targetLoc,
    location: targetLoc,
    rackId: targetLoc,
    msrp: 1199,
    qty: 1,
    baseWatts: 58,
    powerWatts: 1950,
    weightLbs: 45
  });

  if (typeof FacilityStore !== "undefined" && typeof FacilityStore.notifyWorkspaceChange === "function") {
    FacilityStore.notifyWorkspaceChange();
  }
  updateBOMView();
  updateProjectHealthUI();
  if (typeof showToast === "function") {
    showToast(`Added 2200VA Line-Interactive UPS to ${targetLoc}`);
  }
}

function quickAddEbpToCloset(targetLoc, count = 1) {
  if (typeof projectBOM === "undefined" || !Array.isArray(projectBOM)) return;

  for (let i = 0; i < count; i++) {
    projectBOM.push({
      instanceId: `inst-ebp-${Date.now()}-${i}`,
      id: "tripplite-bp72vrm2u",
      sku: "BP72VRM2U",
      model: "Tripp Lite BP72VRM2U 72VDC 2U External Battery Pack",
      name: "Tripp Lite BP72VRM2U 72VDC 2U External Battery Pack",
      vendor: "Tripp Lite",
      category: "ups",
      type: "ebp",
      role: "Battery Pack",
      isEbp: true,
      rackUnits: 2,
      rackSlot: null,
      closetName: targetLoc,
      location: targetLoc,
      rackId: targetLoc,
      msrp: 899,
      qty: 1,
      baseWatts: 0,
      powerWatts: 0,
      weightLbs: 68
    });
  }

  if (typeof FacilityStore !== "undefined" && typeof FacilityStore.notifyWorkspaceChange === "function") {
    FacilityStore.notifyWorkspaceChange();
  }
  updateBOMView();
  updateProjectHealthUI();
  if (typeof showToast === "function") {
    showToast(`Added ${count}x BP72VRM2U External Battery Pack(s) to ${targetLoc}`);
  }
}

// -----------------------------------------------------------
// 1-Click Project Health Resolution Handlers
// -----------------------------------------------------------
function autoFixUnassignedGear() {
  if (typeof projectBOM === "undefined" || !Array.isArray(projectBOM)) return;
  const locations = typeof FacilityStore !== "undefined" ? FacilityStore.getLocationNames(false) : [];
  const targetLoc = locations.find(l => l.includes("MDF") || l.includes("Rack-1")) || locations[0] || "MDF • Rack-1";

  let fixedCount = 0;
  const reassignedParentIds = new Set();
  projectBOM.forEach(item => {
    if (item.parentInstanceId) return;
    if (item.role === "Structured Cabling" || item.role === "Optics & DAC" || item.role?.includes("License")) return;
    const loc = FacilityStore.normalize(item.closetName || item.rackId);
    if (loc === FacilityStore.UNASSIGNED) {
      item.closetName = targetLoc;
      item.rackId = targetLoc;
      item.rackSlot = null;
      reassignedParentIds.add(item.instanceId);
      fixedCount++;
    }
  });

  if (reassignedParentIds.size > 0) {
    projectBOM.forEach(ch => {
      if (ch && ch.parentInstanceId && reassignedParentIds.has(ch.parentInstanceId)) {
        ch.closetName = targetLoc;
        ch.rackId = targetLoc;
      }
    });
  }

  if (typeof FacilityStore !== "undefined" && typeof FacilityStore.notifyWorkspaceChange === "function") {
    FacilityStore.notifyWorkspaceChange();
  }
  updateBOMView();
  updateProjectHealthUI();
  if (typeof showToast === "function") {
    showToast(`Assigned ${fixedCount} item${fixedCount === 1 ? '' : 's'} to ${targetLoc}`);
  }
}

function autoAddMissingLicenses() {
  if (typeof projectBOM === "undefined" || !Array.isArray(projectBOM)) return;

  if (typeof addGenetecLicensesToBom === "function" && typeof GenetecLicensingSizer !== "undefined") {
    addGenetecLicensesToBom();
    updateProjectHealthUI();
    renderProjectHealthModal();
    return;
  }

  const cameraItems = projectBOM.filter(i =>
    !i.parentInstanceId &&
    (i.category === "cameras" || i.role === "Camera" || i.deviceType === "camera" || (i.model || '').toLowerCase().includes("camera"))
  );
  const totalCameras = cameraItems.reduce((acc, i) => acc + (i.qty || 1), 0);

  const licenseItems = projectBOM.filter(i =>
    i.role === "Mgmt License" || i.role === "Security License" || i.role === "Feature License" || (i.sku || '').startsWith("LIC-")
  );
  const totalLicenses = licenseItems.reduce((acc, i) => acc + (i.qty || 1), 0);
  const missing = Math.max(0, totalCameras - totalLicenses);

  if (missing > 0) {
    projectBOM.push({
      instanceId: `lic-cam-${Date.now()}`,
      id: "LIC-VMS-CAM-CORE",
      model: "VMS Enterprise Single Camera Channel Recording License (Perpetual)",
      sku: "LIC-VMS-CAM-CORE",
      role: "Security License",
      vendor: "Milestone / Network Optix",
      msrp: 180,
      poeBudget: 0,
      baseWatts: 0,
      qty: missing,
      closetName: "MDF • Rack-1",
      rackId: "MDF • Rack-1",
      rackSlot: null
    });
  }

  if (typeof FacilityStore !== "undefined" && typeof FacilityStore.notifyWorkspaceChange === "function") {
    FacilityStore.notifyWorkspaceChange();
  }
  updateBOMView();
  updateProjectHealthUI();
  if (typeof showToast === "function") {
    showToast(`Added ${missing} VMS Camera Channel License${missing === 1 ? '' : 's'} to Quote BOM.`);
  }
}

function autoAddMissingDACCables() {
  if (typeof projectBOM === "undefined" || !Array.isArray(projectBOM)) return;
  const stackedSwitches = projectBOM.filter(i => !i.parentInstanceId && i.stackedUnits >= 2);
  let required = 0;
  stackedSwitches.forEach(sw => { required += sw.stackedUnits; });

  const existing = projectBOM.filter(i => i.role === "Stacking Cable" || (i.role === "Optics & DAC" && (i.sku === "STACK-DAC-1M" || (i.model || '').includes("DAC")))).reduce((acc, i) => acc + (i.qty || 1), 0);
  const missing = Math.max(0, required - existing);

  if (missing > 0) {
    const existingEntry = projectBOM.find(i => i.sku === "STACK-DAC-1M");
    if (existingEntry) {
      existingEntry.qty += missing;
    } else {
      projectBOM.push({
        instanceId: `stack-dac-${Date.now()}`,
        id: "STACK-DAC-1M",
        model: "10G/25G Direct Attach Passive Copper Stacking Cable (1 Meter)",
        sku: "STACK-DAC-1M",
        role: "Optics & DAC",
        vendor: "Generic / OEM",
        msrp: 65,
        poeBudget: 0,
        baseWatts: 0,
        qty: missing,
        closetName: "MDF • Rack-1",
        rackId: "MDF • Rack-1",
        rackSlot: null
      });
    }
  }

  if (typeof FacilityStore !== "undefined" && typeof FacilityStore.notifyWorkspaceChange === "function") {
    FacilityStore.notifyWorkspaceChange();
  }
  updateBOMView();
  updateProjectHealthUI();
  if (typeof showToast === "function") {
    showToast(`Added ${missing} Stacking DAC Cable${missing === 1 ? '' : 's'} to Quote BOM.`);
  }
}

function getContextAwarePoERecommendation() {
  if (typeof projectBOM === "undefined" || !Array.isArray(projectBOM)) {
    return {
      switchItem: { sku: "CBS350-24FP-4X", vendor: "Cisco", msrp: 1150, poeBudget: 370 },
      targetCloset: "MDF • Rack-1"
    };
  }

  const vendorCounts = {};
  const closetBudgets = {};

  projectBOM.forEach(item => {
    if (item.parentInstanceId) return;
    const v = item.vendor;
    if (v) vendorCounts[v] = (vendorCounts[v] || 0) + (item.qty || 1);

    const loc = FacilityStore.normalize(item.closetName || item.rackId);
    if (!closetBudgets[loc]) closetBudgets[loc] = { supply: 0, demand: 0 };

    const cat = String(item.category || "").toLowerCase();
    const isSw = cat !== "cabling" && cat !== "infrastructure" && item.role !== "Structured Cabling" &&
      (typeof isNetworkSwitchItem === "function"
        ? isNetworkSwitchItem(item)
        : (item.role === "Access" || item.role === "Aggregation" || item.role === "Core" || item.role === "Core & Agg" || /\bswitch\b/i.test(item.model || "")));

    if (isSw && !(item.powerSource === "poe_switch" || item.isPoEPowered)) {
      const q = Math.max(1, parseInt(item.qty, 10) || 1);
      const units = (item.stackedUnits && item.stackedUnits >= 2) ? Math.max(item.stackedUnits, q) : q;
      closetBudgets[loc].supply += (Number(item.poeBudget) || 0) * units;
    } else if (item.role !== "Structured Cabling" && item.role !== "Optics & DAC" && !item.role?.includes("License")) {
      const pwr = (typeof PortEngine !== "undefined") ? PortEngine.getDevicePowerSource(item) : (item.powerSource || "poe_switch");
      if (pwr === "poe_switch") {
        const draw = Number(item.poeWattsDrawn ?? item.powerConsumptionWatts ?? item.baseWatts ?? 15) || 15;
        closetBudgets[loc].demand += draw * (parseInt(item.qty, 10) || 1);
      }
    }
  });

  let topVendor = "Cisco";
  let topCount = 0;
  for (const [vnd, count] of Object.entries(vendorCounts)) {
    if (count > topCount) {
      topCount = count;
      topVendor = vnd;
    }
  }

  let maxDeficit = -1;
  let targetCloset = "MDF • Rack-1";
  for (const [loc, b] of Object.entries(closetBudgets)) {
    const deficit = b.demand - b.supply;
    if (deficit > maxDeficit) {
      maxDeficit = deficit;
      targetCloset = loc;
    }
  }
  if (typeof FacilityStore !== "undefined" && targetCloset === FacilityStore.UNASSIGNED) {
    targetCloset = "MDF • Rack-1";
  }

  const catalog = {
    "UniFi": {
      sku: "USW-Enterprise-24-PoE",
      model: "UniFi Enterprise 24-PoE 2.5G Managed Switch (400W PoE+)",
      vendor: "UniFi",
      poeBudget: 400,
      baseWatts: 50,
      ports: 24,
      msrp: 799
    },
    "Meraki": {
      sku: "MS130-24P-HW",
      model: "Cisco Meraki MS130-24P Cloud-Managed 24-Port Switch (370W PoE+)",
      vendor: "Meraki",
      poeBudget: 370,
      baseWatts: 45,
      ports: 24,
      msrp: 1495
    },
    "Ruckus": {
      sku: "ICX7150-24P-4X1G",
      model: "Ruckus ICX 7150 24-Port PoE+ Gigabit Switch (370W)",
      vendor: "Ruckus",
      poeBudget: 370,
      baseWatts: 45,
      ports: 24,
      msrp: 1395
    },
    "Juniper": {
      sku: "EX2300-24P",
      model: "Juniper EX2300 24-Port PoE+ Managed Switch (370W)",
      vendor: "Juniper",
      poeBudget: 370,
      baseWatts: 50,
      ports: 24,
      msrp: 1450
    },
    "Allied Telesis": {
      sku: "AT-x530-28GPXm",
      model: "Allied Telesis x530 24-Port Multi-Gigabit PoE+ Switch (370W)",
      vendor: "Allied Telesis",
      poeBudget: 370,
      baseWatts: 50,
      ports: 24,
      msrp: 1650
    },
    "AMG": {
      sku: "AMG200-24GAT-4SFP",
      model: "AMG 24-Port Industrial Managed PoE+ Switch (370W)",
      vendor: "AMG",
      poeBudget: 370,
      baseWatts: 45,
      ports: 24,
      msrp: 1250
    },
    "Cisco": {
      sku: "CBS350-24FP-4X",
      model: "Cisco Business 350 24-Port Full PoE+ Gigabit Managed Switch (370W)",
      vendor: "Cisco",
      poeBudget: 370,
      baseWatts: 45,
      ports: 24,
      msrp: 1150
    }
  };

  const rec = catalog[topVendor] || catalog["Cisco"];
  return {
    switchItem: rec,
    targetCloset: targetCloset,
    dominantVendor: topVendor
  };
}

function autoAddPoeSupplyOrSwitch() {
  if (typeof projectBOM === "undefined" || !Array.isArray(projectBOM)) return;
  const rec = getContextAwarePoERecommendation();
  const sw = rec.switchItem;
  const targetLoc = rec.targetCloset;

  let totalPoEAvailable = 0;
  let activeConnectedPoE = 0;
  projectBOM.forEach(item => {
    if (!item || item.parentInstanceId) return;
    const cat = String(item.category || "").toLowerCase();
    const isSw = cat !== "cabling" && cat !== "infrastructure" && item.role !== "Structured Cabling" &&
      (typeof isNetworkSwitchItem === "function"
        ? isNetworkSwitchItem(item)
        : (item.role === "Access" || item.role === "Aggregation" || item.role === "Core" || item.role === "Core & Agg" || /\bswitch\b/i.test(item.model || "")));
    if (isSw && !(item.powerSource === "poe_switch" || item.isPoEPowered)) {
      const q = Math.max(1, parseInt(item.qty, 10) || 1);
      const units = (item.stackedUnits && item.stackedUnits >= 2) ? Math.max(item.stackedUnits, q) : q;
      totalPoEAvailable += (Number(item.poeBudget) || 0) * units;
    } else if (item.role !== "Structured Cabling" && item.role !== "Optics & DAC" && !String(item.role || "").includes("License")) {
      const pwr = (typeof PortEngine !== "undefined") ? PortEngine.getDevicePowerSource(item) : (item.powerSource || "poe_switch");
      if (pwr === "poe_switch") {
        const draw = Number(item.poeWattsDrawn ?? item.powerConsumptionWatts ?? item.baseWatts ?? 15) || 15;
        activeConnectedPoE += draw * (parseInt(item.qty, 10) || 1);
      }
    }
  });

  const deficit = Math.max(0, activeConnectedPoE - totalPoEAvailable);
  const unitCapacity = Number(sw.poeBudget) || 370;
  const countNeeded = Math.max(1, Math.ceil((deficit || unitCapacity) / unitCapacity));

  const newSw = {
    instanceId: `sw-poe-high-${Date.now()}`,
    id: sw.sku,
    model: sw.model,
    sku: sw.sku,
    role: "Access",
    vendor: sw.vendor,
    msrp: sw.msrp,
    ports: sw.ports || 24,
    poeBudget: unitCapacity,
    baseWatts: sw.baseWatts || 45,
    rackUnits: 1,
    depthInches: 13.8,
    uplinkMode: "single",
    selectedMgmtProfile: sw.vendor === "Meraki" ? "cloud" : "standalone",
    qty: countNeeded,
    closetName: targetLoc,
    rackId: targetLoc,
    rackSlot: null
  };
  projectBOM.push(newSw);
  if (typeof PortEngine !== "undefined" && typeof PortEngine.initSwitchPorts === "function") {
    PortEngine.initSwitchPorts(newSw);
  }
  attachDrcMerakiLicenseIfRequired(newSw);

  if (typeof FacilityStore !== "undefined" && typeof FacilityStore.notifyWorkspaceChange === "function") {
    FacilityStore.notifyWorkspaceChange();
  }
  updateBOMView();
  updateProjectHealthUI();
  if (typeof showToast === "function") {
    showToast(`Added ${countNeeded}x ${sw.vendor} ${sw.sku} (${unitCapacity * countNeeded}W PoE) to ${targetLoc} to resolve power deficit.`);
  }
}

function autoFixAllProjectMisses() {
  const audit = auditProjectHealth();
  if (audit.isHealthy) return;

  const hasUnassigned = audit.issues.some(i => i.id === "unassigned_equipment");
  const hasMerakiLic = audit.issues.some(i => i.id === "meraki_cloud_license_missing");
  const hasLicenses = audit.issues.some(i => i.id === "missing_licenses");
  const hasDAC = audit.issues.some(i => i.id === "missing_stack_dac");
  const hasPoE = audit.issues.some(i => i.id === "poe_deficit");
  const hasOutdoorCmp = audit.issues.some(i => i.id.startsWith("outdoor_jacket_violation_"));
  const hasMaglock = audit.issues.some(i => i.id.startsWith("level3_maglock_violation_"));
  const hasBtSurge = audit.issues.some(i => i.id.startsWith("outdoor_surge_bt_mismatch_"));
  const has10gCat6 = audit.issues.some(i => i.id.startsWith("10g_cat6_violation_"));
  const hasBet = audit.issues.some(i => i.id.startsWith("osp_50ft_building_entry_limit"));

  if (hasUnassigned) autoFixUnassignedGear();
  if (hasMerakiLic && typeof autoFixMerakiLicenses === "function") autoFixMerakiLicenses();
  if (hasLicenses) autoAddMissingLicenses();
  if (hasDAC) autoAddMissingDACCables();
  if (hasPoE) autoAddPoeSupplyOrSwitch();
  audit.issues.filter(i => i.id.startsWith("closet_switch_deficit_") && i.closetName).forEach(ci => quickAddSwitchToCloset(ci.closetName));
  audit.issues.filter(i => i.id.startsWith("closet_panel_deficit_") && i.closetName).forEach(ci => quickAddPatchPanelToCloset(ci.closetName));
  if (hasOutdoorCmp) quickConvertToOutdoorCable('all_outdoor');
  if (hasMaglock) {
    const magIssues = audit.issues.filter(i => i.id.startsWith("level3_maglock_violation_"));
    magIssues.forEach(mi => quickSwitchToFailSecureLock(mi.id.replace("level3_maglock_violation_", "")));
  }
  if (hasBtSurge) quickAdd8023btSurgeProtector();
  if (has10gCat6) {
    const cat6Issues = audit.issues.filter(i => i.id.startsWith("10g_cat6_violation_"));
    cat6Issues.forEach(ci => quickUpgradeToCat6A(ci.id.replace("10g_cat6_violation_", "")));
  }
  if (hasBet) quickAddBuildingEntranceTerminal();
  const hasDualPsu = audit.issues.some(i => i.id.startsWith("switch_dual_psu_single_feed_"));
  if (hasDualPsu) {
    const psuIssues = audit.issues.filter(i => i.id.startsWith("switch_dual_psu_single_feed_"));
    psuIssues.forEach(pi => {
      quickAddSecondaryPdu(pi.closetName || "MDF • Rack-1");
    });
  }

  // Rule 17 Genetec Server Spec, Role Isolation & Licensing Auto-Remediations
  if (audit.issues.some(i => i.id === "genetec_tier_compatibility_violation")) {
    quickUpgradeGenetecToEnterpriseTier();
  }
  if (audit.issues.some(i => i.id === "genetec_sql_express_50gb_cap_exceeded")) {
    quickEnableGenetecSqlStandard();
  }
  if (audit.issues.some(i => i.id === "genetec_suprema_reader_license_deficit")) {
    const licRes = typeof GenetecLicensingSizer !== "undefined" ? GenetecLicensingSizer.calculate(projectBOM) : null;
    if (licRes && licRes.supremaDevices > 0) {
      quickSyncSupremaReaderLicenses(licRes.supremaDevices);
    }
  }
  if (audit.issues.some(i => i.id === "genetec_suprema_dedicated_cloudlink_deficit")) {
    const licRes = typeof GenetecLicensingSizer !== "undefined" ? GenetecLicensingSizer.calculate(projectBOM) : null;
    const reqCl = licRes ? (licRes.supremaCloudLinksNeeded || Math.ceil((licRes.supremaDevices || 0) / 50)) : 1;
    const quotedCl = projectBOM
      .filter(i => !i.parentInstanceId && (i.id === "genetec-synergis-cloudlink" || i.sku === "SY-CLOUDLINK" || String(i.model || "").toLowerCase().includes("cloud link")))
      .reduce((sum, i) => sum + (parseInt(i.qty, 10) || 1), 0);
    if (reqCl > quotedCl) {
      quickAddSynergisCloudLinks(reqCl - quotedCl);
    }
  }
  if (audit.issues.some(i => i.id === "genetec_dedicated_directory_isolation")) {
    quickAddDedicatedDirectoryServer();
  }
  if (audit.issues.some(i => i.id === "genetec_gpu_analytics_isolation")) {
    quickAddDedicatedAnalyticsServer();
  }
  if (audit.issues.some(i => i.id === "genetec_server_ram_deficit" || i.id === "genetec_server_throughput_deficit" || i.id === "genetec_server_storage_deficit")) {
    if (typeof autoFitStreamvaultToBom === "function") autoFitStreamvaultToBom();
  }
  if (audit.issues.some(i => i.id === "genetec_corsight_h264_rtsps_conflict")) {
    quickSetCodecH264ForCorsight();
  }
  if (audit.issues.some(i => i.id === "genetec_allied_streamconnect_vcs_conflict")) {
    quickUnstackAlliedSwitchesForStreamConnect();
  }
  if (audit.issues.some(i => i.id === "genetec_unsynced_bom_licenses")) {
    if (typeof addGenetecLicensesToBom === "function") addGenetecLicensesToBom();
  }

  updateBOMView();
  updateProjectHealthUI();
  renderProjectHealthModal();
  if (typeof showToast === "function") {
    showToast("1-Click Remediation Complete: All National Code, Orion Standards, and Manufacturer Conflicts resolved!");
  }
}

function quickConvertToOutdoorCable(targetId) {
  if (typeof projectBOM === "undefined") return;
  let count = 0;

  if (typeof facilityFloors !== "undefined" && Array.isArray(facilityFloors)) {
    facilityFloors.forEach(floor => {
      (floor.nodes || []).filter(n => n.type === "device" && (n.id === targetId || n.instanceId === targetId || targetId === 'all_outdoor')).forEach(dev => {
        dev.cableSku = "C6A-OUTDOOR-1K";
        dev.cableCategory = "Cat6A OSP Direct Burial (Gel-Filled)";
        dev.cableRating = "OSP";
        count++;
      });
    });
  }

  projectBOM.forEach(item => {
    if (item.instanceId === targetId || (targetId === 'all_outdoor' && item.outdoor)) {
      item.cableSku = "C6A-OUTDOOR-1K";
      item.cableRating = "OSP";
      count++;
    }
  });

  const hasSpool = projectBOM.some(i => i.sku === "C6A-OUTDOOR-1K" || (i.model || '').includes("OSP Direct Burial"));
  if (!hasSpool) {
    projectBOM.push({
      instanceId: `spool-osp-${Date.now()}`,
      id: "C6A-OUTDOOR-1K",
      sku: "C6A-OUTDOOR-1K",
      model: "Cat6A Shielded OSP Direct Burial / UV Outdoor Cable (1,000 ft Spool)",
      name: "Cat6A Shielded OSP Direct Burial / UV Outdoor Cable (1,000 ft Spool)",
      role: "Structured Cabling",
      category: "cabling",
      vendor: "Superior Essex",
      rating: "OSP",
      standard: "Cat6A",
      jacketType: "Outdoor / Direct Burial",
      msrp: 495,
      qty: 1,
      closetName: "MDF • Rack-1",
      rackId: "MDF • Rack-1",
      rackSlot: null
    });
  }

  if (typeof FacilityStore !== "undefined" && typeof FacilityStore.notifyWorkspaceChange === "function") {
    FacilityStore.notifyWorkspaceChange();
  }
  updateBOMView();
  updateProjectHealthUI();
  if (typeof showToast === "function") {
    showToast(`Converted drop to Cat6A OSP Outdoor Gel-Filled Cable (NEC 300.9 & TOW Compliant).`);
  }
}

function quickSwitchToFailSecureLock(targetId) {
  if (typeof projectBOM === "undefined") return;

  if (typeof facilityFloors !== "undefined" && Array.isArray(facilityFloors)) {
    facilityFloors.forEach(floor => {
      (floor.nodes || []).filter(n => n.type === "device" && targetId && (n.id === targetId || n.instanceId === targetId)).forEach(dev => {
        dev.lockType = "fail_secure_mortise";
        dev.lockModel = "HES 9600 Heavy-Duty Fail-Secure Surface Windstorm Strike";
      });
    });
  }

  projectBOM.forEach(item => {
    if (targetId && item.instanceId === targetId) {
      item.model = "HES 9600 Series Heavy-Duty Fail-Secure Electric Strike (Windstorm & Fire-Rated)";
      item.sku = "HES-9600-630";
      item.msrp = 525;
      item.failSecure = true;
      item.securityLevel = 3;
    }
  });

  if (typeof FacilityStore !== "undefined" && typeof FacilityStore.notifyWorkspaceChange === "function") {
    FacilityStore.notifyWorkspaceChange();
  }
  updateBOMView();
  updateProjectHealthUI();
  if (typeof showToast === "function") {
    showToast(`Replaced Level 3 Maglock with HES 9600 Fail-Secure Strike ($525 MSRP).`);
  }
}

function quickAdd8023btSurgeProtector(targetId) {
  if (typeof projectBOM === "undefined" || !Array.isArray(projectBOM)) return;

  let outdoorBtCount = 0;
  const seenInstanceIds = new Set();
  const bomById = new Map();
  projectBOM.forEach(it => { if (it && it.instanceId) bomById.set(it.instanceId, it); });

  if (typeof facilityFloors !== "undefined" && Array.isArray(facilityFloors)) {
    facilityFloors.forEach(fl => {
      if (!fl.nodes || !Array.isArray(fl.nodes)) return;
      const flLower = (fl.name || '').toLowerCase();
      const isOutdoorFloor = flLower.includes("outdoor") || flLower.includes("exterior") || flLower.includes("perimeter") || flLower.includes("roof") || flLower.includes("pole");
      fl.nodes.filter(n => n.type === "device").forEach(dev => {
        const bomItem = dev.instanceId ? bomById.get(dev.instanceId) : null;
        const target = bomItem || dev || {};
        const locLower = ((dev.spaceName || '') + ' ' + (dev.label || '') + ' ' + (target.model || '')).toLowerCase();
        const isOutdoor = isOutdoorFloor || target.outdoor || target.isOutdoor || locLower.includes("outdoor") || locLower.includes("pole") || locLower.includes("exterior");
        const watts = Number(target.poeWattsDrawn ?? target.powerConsumptionWatts ?? target.baseWatts ?? 15) || 15;
        const peakWatts = Number(target.maxPowerWatts || watts) || watts;
        const poeStdStr = `${target.poeStandard || ""} ${target.poeStandardRequired || ""} ${target.poeClass || ""}`;
        const isBt = peakWatts > 30 || /bt|upoe|60w|90w|class\s*[5678]/i.test(poeStdStr) || (target.model || '').toLowerCase().includes("bt-90w");
        if (isOutdoor && isBt) {
          if (bomItem && bomItem.instanceId) seenInstanceIds.add(bomItem.instanceId);
          outdoorBtCount += 1;
        }
      });
    });
  }

  projectBOM.forEach(item => {
    if (!item || item.parentInstanceId || seenInstanceIds.has(item.instanceId)) return;
    const catLower = String(item.category || '').toLowerCase();
    const roleLower = String(item.role || '').toLowerCase();
    const modelLower = (item.model || '').toLowerCase();
    if (catLower === "vms_software" || catLower === "licensing" || /license|subscription|maintenance/i.test(roleLower)) return;
    const isCam = catLower === "cameras" || catLower === "camera" || item.role === "Camera" || modelLower.includes("camera") || modelLower.includes("ptz");
    const isOutdoor = item.outdoor === true || item.isOutdoor === true || (item.closetName || '').toLowerCase().includes("pole") || (item.closetName || '').toLowerCase().includes("outdoor") || modelLower.includes("outdoor");
    const watts = Number(item.poeWattsDrawn ?? item.powerConsumptionWatts ?? item.baseWatts ?? 15) || 15;
    const peakWatts = Number(item.maxPowerWatts || watts) || watts;
    const poeStdStr = `${item.poeStandard || ""} ${item.poeStandardRequired || ""} ${item.poeClass || ""}`;
    const isBt = peakWatts > 30 || /bt|upoe|60w|90w|class\s*[5678]/i.test(poeStdStr) || modelLower.includes("bt-90w");
    if (isCam && isOutdoor && isBt) {
      seenInstanceIds.add(item.instanceId);
      outdoorBtCount += (parseInt(item.qty, 10) || 1);
    }
  });

  const quotedSurgeQty = projectBOM.filter(i =>
    (i.sku || '').includes("SURGE-POE-BT") ||
    (i.role === "Surge Protection" && (/bt/i.test(i.poeStandard || '') || Number(i.poeWattsMax) >= 60)) ||
    ((i.model || '').toLowerCase().includes("surge") && ((i.model || '').toLowerCase().includes("bt") || (i.model || '').toLowerCase().includes("90w")))
  ).reduce((sum, i) => sum + (parseInt(i.qty, 10) || 1), 0);

  const qtyToAdd = Math.max(1, outdoorBtCount - quotedSurgeQty);
  const existingSurge = projectBOM.find(i => !i.parentInstanceId && i.sku === "SURGE-POE-BT90");
  if (existingSurge) {
    existingSurge.qty = (parseInt(existingSurge.qty, 10) || 1) + qtyToAdd;
  } else {
    const instId = `inst-surge-bt-${Date.now()}`;
    projectBOM.push({
      instanceId: instId,
      id: "SURGE-POE-BT90",
      sku: "SURGE-POE-BT90",
      model: "DITEK 802.3bt 90W Industrial Gas Discharge PoE Surge Protector (DIN/Wall, #10 AWG Ground)",
      name: "DITEK 802.3bt 90W Industrial Gas Discharge PoE Surge Protector",
      vendor: "DITEK",
      category: "accessories",
      role: "Surge Protection",
      poeStandard: "802.3bt",
      poeWattsMax: 90,
      groundWire: "#10 AWG Stranded Green",
      msrp: 95,
      qty: qtyToAdd,
      closetName: "MDF • Rack-1",
      rackId: "MDF • Rack-1",
      rackSlot: null
    });
  }

  if (typeof FacilityStore !== "undefined" && typeof FacilityStore.notifyWorkspaceChange === "function") {
    FacilityStore.notifyWorkspaceChange();
  }
  updateBOMView();
  updateProjectHealthUI();
  if (typeof showToast === "function") {
    showToast(`Added ${qtyToAdd}x DITEK 802.3bt 90W High-PoE Surge Protector(s) (TOW Camera Standards Compliant).`);
  }
}

function quickUpgradeToCat6A(targetId) {
  if (typeof projectBOM === "undefined" || !Array.isArray(projectBOM)) return;

  let upgradedCablingRows = 0;
  let targetLocation = "MDF • Rack-1";

  projectBOM.forEach(item => {
    if (!item) return;
    const isCablingRow = item.role === "Structured Cabling" || String(item.category || "").toLowerCase() === "cabling";
    if (isCablingRow) {
      const isCat6Or5 = item.instanceId === targetId || item.standard === "Cat6" || item.standard === "Cat5e" ||
        String(item.sku || "").startsWith("C6-") || /Cat6 U\/UTP|Cat5e/i.test(item.model || "");
      if (isCat6Or5) {
        item.sku = "C6A-CMP-1K-BL";
        item.id = "C6A-CMP-1K-BL";
        item.model = "Cat6A F/UTP Plenum (CMP) Solid Bulk Cable (1,000 ft Spool Box, Blue)";
        item.name = item.model;
        item.standard = "Cat6A";
        item.msrp = 410;
        upgradedCablingRows++;
      }
    } else if (targetId && item.instanceId === targetId) {
      // Never overwrite switch/server/device SKU or MSRP to a cable spool! Only upgrade its cabling standard metadata.
      item.standard = "Cat6A";
      if (item.cableSku && (item.cableSku.startsWith("C6-") || /cat5e/i.test(item.cableSku))) {
        item.cableSku = "C6A-CMP-1K-BL";
      }
      if (item.runCategory && /cat6\b|cat5e/i.test(item.runCategory)) {
        item.runCategory = "Cat6A Plenum (CMP)";
      }
      if (item.closetName || item.rackId) {
        targetLocation = item.closetName || item.rackId;
      }
    }
  });

  if (typeof facilityFloors !== "undefined" && Array.isArray(facilityFloors)) {
    facilityFloors.forEach(fl => {
      (fl.nodes || []).filter(n => n.type === "device" && (!targetId || n.id === targetId || n.instanceId === targetId)).forEach(dev => {
        if (!targetId || dev.id === targetId || dev.instanceId === targetId || /cat6\b|cat5e/i.test(dev.runCategory || dev.cableSku || "")) {
          dev.cableSku = "C6A-CMP-1K-BL";
          dev.runCategory = "Cat6A Plenum (CMP)";
        }
      });
    });
  }

  if (typeof updateSingleProjectDefault === "function") {
    updateSingleProjectDefault(d => {
      if (!d.cabling) d.cabling = {};
      if (d.cabling.horizontalCategory === "Cat6" || d.cabling.horizontalCategory === "Cat5e") d.cabling.horizontalCategory = "Cat6A";
      if (d.cabling.defaultStandard === "Cat6" || d.cabling.defaultStandard === "Cat5e") d.cabling.defaultStandard = "Cat6A";
    }, true);
  }

  const hasCat6ASpool = projectBOM.some(i => i.sku === "C6A-CMP-1K-BL" || (i.role === "Structured Cabling" && i.standard === "Cat6A"));
  if (upgradedCablingRows === 0 && !hasCat6ASpool) {
    projectBOM.push({
      instanceId: `spool-c6a-${Date.now()}`,
      id: "C6A-CMP-1K-BL",
      sku: "C6A-CMP-1K-BL",
      model: "Cat6A F/UTP Plenum (CMP) Solid Bulk Cable (1,000 ft Spool Box, Blue)",
      name: "Cat6A F/UTP Plenum (CMP) Solid Bulk Cable (1,000 ft Spool Box, Blue)",
      role: "Structured Cabling",
      category: "cabling",
      vendor: "Panduit / Superior Essex",
      standard: "Cat6A",
      rating: "CMP",
      msrp: 410,
      qty: 1,
      closetName: targetLocation,
      rackId: targetLocation,
      rackSlot: null
    });
  }

  if (typeof FacilityStore !== "undefined" && typeof FacilityStore.notifyWorkspaceChange === "function") {
    FacilityStore.notifyWorkspaceChange();
  }
  updateBOMView();
  updateProjectHealthUI();
  if (typeof showToast === "function") {
    showToast(`Upgraded project cabling to Cat6A 10G-Certified (TOW Switch & Cabling Standards Compliant).`);
  }
}

function quickAddBuildingEntranceTerminal() {
  if (typeof projectBOM === "undefined") return;

  projectBOM.push({
    instanceId: `inst-bet-${Date.now()}`,
    id: "CIRC-BET-24P",
    sku: "CIRC-BET-24P",
    model: "Circa Building Entrance Terminal (BET) 24-Pair Gas Tube Transition Protector Enclosure",
    name: "Circa Building Entrance Terminal (BET) 24-Pair Gas Tube Transition Protector Enclosure",
    vendor: "Circa Telecom",
    category: "cabling",
    role: "Structured Cabling",
    standard: "NEC 800.100 Building Entrance Terminal",
    msrp: 385,
    qty: 1,
    closetName: "MDF • Rack-1",
    rackId: "MDF • Rack-1",
    rackSlot: null
  });

  if (typeof FacilityStore !== "undefined" && typeof FacilityStore.notifyWorkspaceChange === "function") {
    FacilityStore.notifyWorkspaceChange();
  }
  updateBOMView();
  updateProjectHealthUI();
  if (typeof showToast === "function") {
    showToast(`Added Building Entrance Terminal Enclosure (NEC 800.100 Compliant).`);
  }
}

function quickAddSecondaryPdu(closetName) {
  if (typeof projectBOM === "undefined") return;
  const targetLoc = closetName || "MDF • Rack-1";
  const normLoc = (typeof FacilityStore !== "undefined") ? FacilityStore.normalize(targetLoc) : targetLoc;
  const existingPdus = projectBOM.filter(i => {
    if (i.parentInstanceId) return false;
    const itemLoc = (typeof FacilityStore !== "undefined") ? FacilityStore.normalize(i.closetName || i.rackId) : (i.closetName || i.rackId);
    return itemLoc === normLoc && ((i.role || '').toLowerCase().includes("pdu") || (i.category || '').toLowerCase().includes("pdu") || (i.model || '').toLowerCase().includes("pdu"));
  }).reduce((acc, p) => acc + (p.qty || 1), 0);

  const needed = Math.max(1, 2 - existingPdus);
  for (let i = 0; i < needed; i++) {
    const circuitLetter = (existingPdus + i === 0) ? "A" : "B";
    projectBOM.push({
      instanceId: `inst-pdu-${circuitLetter.toLowerCase()}-${Date.now()}-${i}`,
      id: `AP7552-CIRCUIT-${circuitLetter}`,
      sku: `AP7552-CIRCUIT-${circuitLetter}`,
      model: `APC Basic Rack PDU 16A 120V (Circuit ${circuitLetter} / UPS ${circuitLetter} Feed)`,
      name: `APC Basic Rack PDU 16A 120V (Circuit ${circuitLetter} / UPS ${circuitLetter} Feed)`,
      vendor: "APC by Schneider Electric",
      category: "power",
      role: "PDU",
      voltage: "120V",
      circuit: `Circuit ${circuitLetter} / UPS ${circuitLetter}`,
      msrp: 295,
      qty: 1,
      closetName: targetLoc,
      rackId: targetLoc,
      rackSlot: null
    });
  }

  if (typeof FacilityStore !== "undefined" && typeof FacilityStore.notifyWorkspaceChange === "function") {
    FacilityStore.notifyWorkspaceChange();
  }
  updateBOMView();
  updateProjectHealthUI();
  if (typeof showToast === "function") {
    showToast(`Added Redundant A/B PDU Feeds to ${targetLoc} (TOW Switch Redundancy Compliant).`);
  }
}

// =========================================================================
// RULE 17 GENETEC SERVER SPEC, ROLE ISOLATION & LICENSING REMEDIATION HELPERS
// =========================================================================
function quickUpgradeGenetecToEnterpriseTier() {
  if (typeof setGenetecLicParam === "function") {
    setGenetecLicParam("tierMode", "enterprise");
  } else if (typeof window.genetecLicensingConfig === "object" && window.genetecLicensingConfig) {
    window.genetecLicensingConfig.tierMode = "enterprise";
  }
  if (typeof addGenetecLicensesToBom === "function") {
    addGenetecLicensesToBom();
  }
  updateBOMView();
  updateProjectHealthUI();
  renderProjectHealthModal();
  if (typeof showToast === "function") {
    showToast("Upgraded Genetec Base Package Tier to Enterprise (GSC-BASE-E) & re-synchronized BOM licenses.");
  }
}

function quickEnableGenetecSqlStandard() {
  if (typeof setGenetecLicParam === "function") {
    setGenetecLicParam("coreFailover", "full");
  } else if (typeof window.genetecLicensingConfig === "object" && window.genetecLicensingConfig) {
    window.genetecLicensingConfig.coreFailover = "full";
  }
  if (typeof addGenetecLicensesToBom === "function") {
    addGenetecLicensesToBom();
  }
  updateBOMView();
  updateProjectHealthUI();
  renderProjectHealthModal();
  if (typeof showToast === "function") {
    showToast("Enabled Full Core + Database Failover & added Microsoft SQL Server Standard ($1,418) to BOM.");
  }
}

function quickAddDedicatedDirectoryServer() {
  if (typeof addToBOM === "function") {
    addToBOM("genetec-sv-2012e-r2-1t-8", 1);
  }
  updateBOMView();
  updateProjectHealthUI();
  renderProjectHealthModal();
  if (typeof showToast === "function") {
    showToast("Added Dedicated 1U Streamvault Directory Server (SV-2012E-R2-1T-8-110) to isolate Directory & SQL roles.");
  }
}

function quickAddDedicatedAnalyticsServer() {
  if (typeof addToBOM === "function") {
    addToBOM("genetec-sva-1000e-r2-gpu", 1);
  }
  updateBOMView();
  updateProjectHealthUI();
  renderProjectHealthModal();
  if (typeof showToast === "function") {
    showToast("Added Dedicated Streamvault SVA-1000E GPU Analytics Server to isolate BriefCam / Corsight AI workloads.");
  }
}

function quickSetCodecH264ForCorsight() {
  if (typeof VideoStorageSizer !== "undefined" && VideoStorageSizer.state) {
    VideoStorageSizer.state.codec = "H.264";
  }
  if (Array.isArray(projectBOM)) {
    projectBOM.forEach(item => {
      if (!item.parentInstanceId && (item.role === "Camera" || item.category === "camera" || item.category === "cameras")) {
        item.compression = "H.264";
      }
    });
  }
  if (typeof buildCalculatorStrip === "function") buildCalculatorStrip();
  updateBOMView();
  updateProjectHealthUI();
  renderProjectHealthModal();
  if (typeof showToast === "function") {
    showToast("Switched camera video streams to H.264 for Corsight AI Syfty Suite v1.1 compatibility.");
  }
}

function quickSyncSupremaReaderLicenses(targetReaders) {
  const count = Math.max(1, parseInt(targetReaders, 10) || 1);
  if (typeof setGenetecLicParam === "function") {
    setGenetecLicParam("enableAccessControl", true);
    setGenetecLicParam("synergisGenetecReaders", count);
  } else if (typeof window.genetecLicensingConfig === "object" && window.genetecLicensingConfig) {
    window.genetecLicensingConfig.enableAccessControl = true;
    window.genetecLicensingConfig.synergisGenetecReaders = count;
  }
  if (typeof addGenetecLicensesToBom === "function") {
    addGenetecLicensesToBom();
  }
  updateBOMView();
  updateProjectHealthUI();
  renderProjectHealthModal();
  if (typeof showToast === "function") {
    showToast(`Set Synergis Reader Connections to ${count} (1 per Suprema door reader) & synchronized BOM.`);
  }
}

function quickAddSynergisCloudLinks(qtyToAdd = 1) {
  const count = Math.max(1, parseInt(qtyToAdd, 10) || 1);
  if (typeof addToBOM === "function") {
    addToBOM("genetec-synergis-cloudlink", count);
  }
  updateBOMView();
  updateProjectHealthUI();
  renderProjectHealthModal();
  if (typeof showToast === "function") {
    showToast(`Added ${count}x Dedicated Synergis Cloud Link (SY-CLOUDLINK) for Suprema Biometric Integration (RIO Enabled, <=50 devices/Cloud Link).`);
  }
}

function quickUnstackAlliedSwitchesForStreamConnect() {
  if (!Array.isArray(projectBOM)) return;
  let unstacked = 0;
  projectBOM.forEach(item => {
    if (!item.parentInstanceId && item.vendor === "Allied Telesis" && (parseInt(item.stackedUnits, 10) || 0) >= 2) {
      if (typeof updateStackedCount === "function") {
        updateStackedCount(item.instanceId, 0);
      } else {
        item.stackedUnits = 0;
      }
      unstacked++;
    }
  });
  updateBOMView();
  updateProjectHealthUI();
  renderProjectHealthModal();
  if (typeof showToast === "function") {
    showToast(`Unstacked ${unstacked} Allied Telesis switch(es) for StreamConnect v2.1 compatibility (VCS unsupported).`);
  }
}

// Window Compatibility Exports
window.auditProjectHealth = auditProjectHealth;
window.updateProjectHealthUI = updateProjectHealthUI;
window.toggleProjectHealthModal = toggleProjectHealthModal;
window.renderProjectHealthModal = renderProjectHealthModal;
window.setDrcActiveFilter = setDrcActiveFilter;
window.autoFixUnassignedGear = autoFixUnassignedGear;
window.autoAddMissingLicenses = autoAddMissingLicenses;
window.autoAddMissingDACCables = autoAddMissingDACCables;
window.autoAddPoeSupplyOrSwitch = autoAddPoeSupplyOrSwitch;
window.getContextAwarePoERecommendation = getContextAwarePoERecommendation;
window.autoFixAllProjectMisses = autoFixAllProjectMisses;
window.jumpToPhysicalLayoutFromHealth = jumpToPhysicalLayoutFromHealth;
window.openPortMatrixFromHealth = openPortMatrixFromHealth;
window.openRackFromHealth = openRackFromHealth;
window.autoAssignFloorDropToNearestCloset = autoAssignFloorDropToNearestCloset;
window.quickAddSwitchToCloset = quickAddSwitchToCloset;
window.quickAddPatchPanelToCloset = quickAddPatchPanelToCloset;
window.quickAddDefaultNvrServer = quickAddDefaultNvrServer;
window.quickAddDefaultAcsController = quickAddDefaultAcsController;
window.quickAddUpsToCloset = quickAddUpsToCloset;
window.quickAddEbpToCloset = quickAddEbpToCloset;
window.quickConvertToOutdoorCable = quickConvertToOutdoorCable;
window.quickSwitchToFailSecureLock = quickSwitchToFailSecureLock;
window.quickAdd8023btSurgeProtector = quickAdd8023btSurgeProtector;
window.quickUpgradeToCat6A = quickUpgradeToCat6A;
window.quickAddBuildingEntranceTerminal = quickAddBuildingEntranceTerminal;
window.quickAddSecondaryPdu = quickAddSecondaryPdu;
window.quickUpgradeGenetecToEnterpriseTier = quickUpgradeGenetecToEnterpriseTier;
window.quickEnableGenetecSqlStandard = quickEnableGenetecSqlStandard;
window.quickAddDedicatedDirectoryServer = quickAddDedicatedDirectoryServer;
window.quickAddDedicatedAnalyticsServer = quickAddDedicatedAnalyticsServer;
window.quickSetCodecH264ForCorsight = quickSetCodecH264ForCorsight;
window.quickSyncSupremaReaderLicenses = quickSyncSupremaReaderLicenses;
window.quickAddSynergisCloudLinks = quickAddSynergisCloudLinks;
window.quickUnstackAlliedSwitchesForStreamConnect = quickUnstackAlliedSwitchesForStreamConnect;

