/**
 * OSS Design Tool - Project Engineering Multi-Tab Excel Workbook Exporter
 * Generates an architectural Division 27 / Division 28 Excel Workbook (.xls SpreadsheetML)
 * containing 4 detailed, styled worksheets:
 * 1. Bill of Materials (BOM & Procurement Schedule)
 * 2. TIA-606-C Structured Cable Pull Schedule & 2-Line Labels
 * 3. Enterprise Switch Port Matrix & VLAN Allocations
 * 4. Equipment Rack Elevations & Dual A+B Power Schedules
 */

const EngineeringWorkbookExporter = {
  xmlEscape(str) {
    if (str === null || str === undefined) return "";
    let s = String(str).replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, "");
    if (/^[=+\-@]/.test(s) && !/^-[0-9]+(\.[0-9]+)?$/.test(s)) s = "'" + s;
    return s
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&apos;");
  },

  /**
   * Generates the master 4-tab SpreadsheetML XML string
   */
  generateWorkbookXml(customBom = null, customProjName = null) {
    const projName = customProjName || (typeof StorageService !== "undefined" ? StorageService.getActiveProjectName() : "Security & Network Infrastructure");
    const bom = customBom || ((typeof projectBOM !== "undefined" && Array.isArray(projectBOM)) ? projectBOM : []);

    // 1. Gather Data Sources
    const bomSheetXml = this.generateBomWorksheetXml(bom, projName);
    const cableSheetXml = this.generateCableScheduleWorksheetXml();
    const portSheetXml = this.generatePortMatrixWorksheetXml(bom);
    const rackSheetXml = this.generateRackScheduleWorksheetXml(bom);

    // 2. Assemble Master SpreadsheetML XML
    return `<?xml version="1.0" encoding="UTF-8"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:o="urn:schemas-microsoft-com:office:office"
 xmlns:x="urn:schemas-microsoft-com:office:excel"
 xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:html="http://www.w3.org/TR/REC-html40">
  <DocumentProperties xmlns="urn:schemas-microsoft-com:office:office">
    <Title>${this.xmlEscape(projName)} - Engineering Submittal Package</Title>
    <Subject>Division 27 / 28 Infrastructure Sizing &amp; Schedules</Subject>
    <Author>Orion Security Solutions, Inc.</Author>
    <Created>${new Date().toISOString()}</Created>
    <Company>Orion Security Solutions</Company>
  </DocumentProperties>
  <Styles>
    <!-- Default Normal Style -->
    <Style ss:ID="Default" ss:Name="Normal">
      <Alignment ss:Vertical="Center"/>
      <Borders/>
      <Font ss:FontName="Calibri" ss:Size="10" ss:Color="#1E293B"/>
    </Style>

    <!-- Project Title Banner -->
    <Style ss:ID="TitleBanner">
      <Alignment ss:Horizontal="Left" ss:Vertical="Center"/>
      <Font ss:FontName="Calibri" ss:Size="15" ss:Bold="1" ss:Color="#0F172A"/>
      <Interior ss:Color="#F1F5F9" ss:Pattern="Solid"/>
    </Style>

    <!-- Subtitle Meta -->
    <Style ss:ID="MetaSubtitle">
      <Alignment ss:Horizontal="Left" ss:Vertical="Center"/>
      <Font ss:FontName="Calibri" ss:Size="9.5" ss:Italic="1" ss:Color="#64748B"/>
    </Style>

    <!-- Table Headers -->
    <Style ss:ID="HeaderNavy">
      <Alignment ss:Horizontal="Center" ss:Vertical="Center" ss:WrapText="1"/>
      <Borders>
        <Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="2" ss:Color="#0F172A"/>
      </Borders>
      <Font ss:FontName="Calibri" ss:Size="10.5" ss:Bold="1" ss:Color="#FFFFFF"/>
      <Interior ss:Color="#0F172A" ss:Pattern="Solid"/>
    </Style>

    <Style ss:ID="HeaderEmerald">
      <Alignment ss:Horizontal="Center" ss:Vertical="Center" ss:WrapText="1"/>
      <Borders>
        <Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="2" ss:Color="#064E3B"/>
      </Borders>
      <Font ss:FontName="Calibri" ss:Size="10.5" ss:Bold="1" ss:Color="#FFFFFF"/>
      <Interior ss:Color="#064E3B" ss:Pattern="Solid"/>
    </Style>

    <Style ss:ID="HeaderIndigo">
      <Alignment ss:Horizontal="Center" ss:Vertical="Center" ss:WrapText="1"/>
      <Borders>
        <Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="2" ss:Color="#312E81"/>
      </Borders>
      <Font ss:FontName="Calibri" ss:Size="10.5" ss:Bold="1" ss:Color="#FFFFFF"/>
      <Interior ss:Color="#1E1B4B" ss:Pattern="Solid"/>
    </Style>

    <!-- Data Formats -->
    <Style ss:ID="CellLeft">
      <Alignment ss:Horizontal="Left" ss:Vertical="Center"/>
    </Style>
    <Style ss:ID="CellCenter">
      <Alignment ss:Horizontal="Center" ss:Vertical="Center"/>
    </Style>
    <Style ss:ID="CellRight">
      <Alignment ss:Horizontal="Right" ss:Vertical="Center"/>
    </Style>
    <Style ss:ID="CellCode">
      <Alignment ss:Horizontal="Center" ss:Vertical="Center"/>
      <Font ss:FontName="Consolas" ss:Size="9.5" ss:Color="#0F172A"/>
    </Style>
    <Style ss:ID="CellCurrency">
      <Alignment ss:Horizontal="Right" ss:Vertical="Center"/>
      <NumberFormat ss:Format="&quot;$&quot;#,##0.00"/>
    </Style>
    <Style ss:ID="CellInteger">
      <Alignment ss:Horizontal="Right" ss:Vertical="Center"/>
      <NumberFormat ss:Format="#,##0"/>
    </Style>
    <Style ss:ID="CellDec1">
      <Alignment ss:Horizontal="Right" ss:Vertical="Center"/>
      <NumberFormat ss:Format="#,##0.0"/>
    </Style>

    <!-- Total Rows -->
    <Style ss:ID="RowTotal">
      <Borders>
        <Border ss:Position="Top" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#334155"/>
        <Border ss:Position="Bottom" ss:LineStyle="Double" ss:Weight="3" ss:Color="#0F172A"/>
      </Borders>
      <Font ss:FontName="Calibri" ss:Size="10.5" ss:Bold="1" ss:Color="#0F172A"/>
      <Interior ss:Color="#F8FAFC" ss:Pattern="Solid"/>
    </Style>
    <Style ss:ID="RowTotalCurrency">
      <Alignment ss:Horizontal="Right" ss:Vertical="Center"/>
      <Borders>
        <Border ss:Position="Top" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#334155"/>
        <Border ss:Position="Bottom" ss:LineStyle="Double" ss:Weight="3" ss:Color="#0F172A"/>
      </Borders>
      <Font ss:FontName="Calibri" ss:Size="10.5" ss:Bold="1" ss:Color="#0F172A"/>
      <Interior ss:Color="#F8FAFC" ss:Pattern="Solid"/>
      <NumberFormat ss:Format="&quot;$&quot;#,##0.00"/>
    </Style>
  </Styles>
  ${bomSheetXml}
  ${cableSheetXml}
  ${portSheetXml}
  ${rackSheetXml}
</Workbook>`;
  },

  /**
   * Generates and downloads the comprehensive multi-tab engineering workbook
   */
  exportWorkbook() {
    const projName = typeof StorageService !== "undefined" ? StorageService.getActiveProjectName() : "Security & Network Infrastructure";
    const bom = (typeof projectBOM !== "undefined" && Array.isArray(projectBOM)) ? projectBOM : [];
    
    if (bom.length === 0) {
      if (typeof showToast === "function") showToast("Cannot export: Project BOM is empty.");
      return;
    }

    const timestamp = new Date().toISOString().split("T")[0];
    const xml = this.generateWorkbookXml(bom, projName);

    // Trigger Download
    const blob = new Blob([xml], { type: "application/vnd.ms-excel;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const safeName = projName.replace(/[^a-zA-Z0-9_\-]/g, "_");
    link.href = url;
    link.download = `${safeName}_Engineering_Workbook_${timestamp}.xls`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    if (typeof showToast === "function") {
      showToast(`Exported 4-Tab Engineering Workbook (.xls) for ${projName}!`);
    }
  },

  isUpsOrPduOrPsuItem(it) {
    if (!it) return false;
    const cat = String(it.category || "").toLowerCase();
    const role = String(it.role || "").toLowerCase();
    const type = String(it.type || "").toLowerCase();
    return Boolean(
      it.isPdu ||
      it.isEbp ||
      type === "ups" ||
      type === "pdu" ||
      type === "ebp" ||
      cat === "ups" ||
      cat === "pdu" ||
      cat === "pdus" ||
      role === "ups" ||
      role === "pdu" ||
      role === "power supply" ||
      role === "battery pack" ||
      /\b(ups|pdu|bypass pdu|power supply|battery pack)\b/i.test(role)
    );
  },

  getItemOperatingWatts(it) {
    if (!it) return 0;
    if (typeof getBomItemOperatingWatts === "function") {
      return getBomItemOperatingWatts(it);
    }
    const isUpsOrPduOrPsu = this.isUpsOrPduOrPsuItem(it);
    const bw = (it.baseWatts !== undefined && it.baseWatts !== null && !(Number(it.baseWatts) === 0 && (Number(it.powerConsumptionWatts) > 0 || Number(it.poeWattsDrawn) > 0)))
      ? it.baseWatts
      : undefined;
    const raw = Number(
      bw ??
      it.powerConsumptionWatts ??
      it.poeWattsDrawn ??
      (isUpsOrPduOrPsu ? 0 : it.powerWatts) ??
      0
    );
    return Number.isFinite(raw) && raw > 0 ? raw : 0;
  },

  /**
   * Tab 1: Bill of Materials Worksheet
   */
  generateBomWorksheetXml(bom, projName) {
    let rowsXml = "";
    let totalMSRP = 0;
    let totalQty = 0;
    let totalWatts = 0;

    bom.forEach((item, idx) => {
      const qty = parseInt(item.qty ?? item.quantity, 10) || 1;
      const unitPrice = parseFloat(item.unitMSRP || item.msrp || item.unitPrice || 0);
      const extPrice = qty * unitPrice;
      const watts = this.getItemOperatingWatts(item);
      const extWatts = watts * qty;

      totalMSRP += extPrice;
      totalQty += qty;
      totalWatts += extWatts;

      const seq = item.deviceNumber || `ITEM-${String(idx + 1).padStart(2, '0')}`;
      const name = item.friendlyName || item.model || "Hardware";
      const model = item.model || "";
      const sku = item.sku || "";
      const vendor = item.vendor || "Generic";
      const role = item.role || item.category || "General";
      const closet = item.closetName || item.rackId || "Unassigned";
      const slot = item.rackSlot ? `U${item.rackSlot}` : (item.mountingMethod || "Field");
      const powerType = item.poeBudget > 0
        ? `PoE Budget (${item.poeBudget}W)`
        : (watts > 0
            ? ((item.poeStandard || item.powerSource === "poe_switch") ? `PoE Draw (${watts}W)` : `AC (${watts}W)`)
            : "Passive / Edge");

      rowsXml += `
        <Row ss:Height="20">
          <Cell ss:StyleID="CellCode"><Data ss:Type="String">${this.xmlEscape(seq)}</Data></Cell>
          <Cell ss:StyleID="CellLeft"><Data ss:Type="String">${this.xmlEscape(name)}</Data></Cell>
          <Cell ss:StyleID="CellLeft"><Data ss:Type="String">${this.xmlEscape(vendor)}</Data></Cell>
          <Cell ss:StyleID="CellLeft"><Data ss:Type="String">${this.xmlEscape(model)}</Data></Cell>
          <Cell ss:StyleID="CellCode"><Data ss:Type="String">${this.xmlEscape(sku)}</Data></Cell>
          <Cell ss:StyleID="CellCenter"><Data ss:Type="String">${this.xmlEscape(role)}</Data></Cell>
          <Cell ss:StyleID="CellLeft"><Data ss:Type="String">${this.xmlEscape(closet)}</Data></Cell>
          <Cell ss:StyleID="CellCenter"><Data ss:Type="String">${this.xmlEscape(slot)}</Data></Cell>
          <Cell ss:StyleID="CellInteger"><Data ss:Type="Number">${qty}</Data></Cell>
          <Cell ss:StyleID="CellCurrency"><Data ss:Type="Number">${unitPrice.toFixed(2)}</Data></Cell>
          <Cell ss:StyleID="CellCurrency"><Data ss:Type="Number">${extPrice.toFixed(2)}</Data></Cell>
          <Cell ss:StyleID="CellRight"><Data ss:Type="Number">${extWatts.toFixed(1)}</Data></Cell>
          <Cell ss:StyleID="CellLeft"><Data ss:Type="String">${this.xmlEscape(powerType)}</Data></Cell>
        </Row>
      `;
    });

    const verStamp = typeof window !== "undefined" && window.APP_VERSION ? `v${window.APP_VERSION} (${window.BUILD_NUMBER || ""})` : "v0.11.0-beta.1";

    return `
  <Worksheet ss:Name="1. Bill of Materials (BOM)">
    <Table ss:DefaultColumnWidth="75" ss:DefaultRowHeight="18">
      <Column ss:Width="70"/>
      <Column ss:Width="160"/>
      <Column ss:Width="95"/>
      <Column ss:Width="175"/>
      <Column ss:Width="110"/>
      <Column ss:Width="90"/>
      <Column ss:Width="125"/>
      <Column ss:Width="65"/>
      <Column ss:Width="50"/>
      <Column ss:Width="85"/>
      <Column ss:Width="95"/>
      <Column ss:Width="75"/>
      <Column ss:Width="130"/>

      <Row ss:Height="28">
        <Cell ss:MergeAcross="12" ss:StyleID="TitleBanner">
          <Data ss:Type="String">  ORION SECURITY SOLUTIONS — BILL OF MATERIALS (BOM)</Data>
        </Cell>
      </Row>
      <Row ss:Height="18">
        <Cell ss:MergeAcross="12" ss:StyleID="MetaSubtitle">
          <Data ss:Type="String">  Project: ${this.xmlEscape(projName)}  |  Generated: ${new Date().toLocaleDateString()}  |  Tool Build: ${this.xmlEscape(verStamp)}</Data>
        </Cell>
      </Row>
      <Row ss:Height="10"/>

      <!-- Table Header -->
      <Row ss:Height="24">
        <Cell ss:StyleID="HeaderNavy"><Data ss:Type="String">Seq ID</Data></Cell>
        <Cell ss:StyleID="HeaderNavy"><Data ss:Type="String">Equipment Description</Data></Cell>
        <Cell ss:StyleID="HeaderNavy"><Data ss:Type="String">Vendor</Data></Cell>
        <Cell ss:StyleID="HeaderNavy"><Data ss:Type="String">Hardware Model</Data></Cell>
        <Cell ss:StyleID="HeaderNavy"><Data ss:Type="String">Catalog SKU</Data></Cell>
        <Cell ss:StyleID="HeaderNavy"><Data ss:Type="String">Role / Domain</Data></Cell>
        <Cell ss:StyleID="HeaderNavy"><Data ss:Type="String">Enclosure / Space</Data></Cell>
        <Cell ss:StyleID="HeaderNavy"><Data ss:Type="String">Slot / U</Data></Cell>
        <Cell ss:StyleID="HeaderNavy"><Data ss:Type="String">Qty</Data></Cell>
        <Cell ss:StyleID="HeaderNavy"><Data ss:Type="String">Unit MSRP</Data></Cell>
        <Cell ss:StyleID="HeaderNavy"><Data ss:Type="String">Ext. MSRP</Data></Cell>
        <Cell ss:StyleID="HeaderNavy"><Data ss:Type="String">Power (W)</Data></Cell>
        <Cell ss:StyleID="HeaderNavy"><Data ss:Type="String">Power Delivery</Data></Cell>
      </Row>

      ${rowsXml}

      <!-- Total Row -->
      <Row ss:Height="24">
        <Cell ss:MergeAcross="7" ss:StyleID="RowTotal"><Data ss:Type="String">TOTALS (Quoted Project Hardware)</Data></Cell>
        <Cell ss:StyleID="RowTotal"><Data ss:Type="Number">${totalQty}</Data></Cell>
        <Cell ss:StyleID="RowTotal"><Data ss:Type="String">—</Data></Cell>
        <Cell ss:StyleID="RowTotalCurrency"><Data ss:Type="Number">${totalMSRP.toFixed(2)}</Data></Cell>
        <Cell ss:StyleID="RowTotal"><Data ss:Type="Number">${totalWatts.toFixed(1)}</Data></Cell>
        <Cell ss:StyleID="RowTotal"><Data ss:Type="String">${Math.round(totalWatts * 3.412)} BTU/hr</Data></Cell>
      </Row>
    </Table>
  </Worksheet>`;
  },

  /**
   * Tab 2: Cable Pull Schedule & Orion 2-Line Labels
   */
  generateCableScheduleWorksheetXml() {
    let rowsXml = "";
    let sched = [];
    if (typeof generateCableScheduleData === "function") {
      try {
        sched = generateCableScheduleData();
      } catch (e) {
        console.warn("[WorkbookExport] Error getting cable schedule:", e);
      }
    }

    let totalCutFt = 0;

    sched.forEach((row, idx) => {
      const measuredFt = parseInt(row.measuredFt ?? row.runFootage ?? row.totalFt ?? row.calculatedTotalFt ?? 0, 10);
      const slackFt = parseInt(row.serviceLoopFt ?? row.slackFt ?? 25, 10);
      const cutFt = parseInt(row.cutLengthFt ?? row.totalCutLength ?? (measuredFt + slackFt), 10);
      totalCutFt += cutFt;

      const cableId = row.cableId || `CBL-${String(idx + 1).padStart(3, '0')}`;
      const closet = row.closetName || "MDF • Main Telecom";
      const ppPort = (row.panelTag && row.panelPort)
        ? (String(row.panelTag).includes('-P') ? String(row.panelTag) : `${row.panelTag}-P${row.panelPort}`)
        : (row.patchPanelPort || `PP01-P${String((idx % 24) + 1).padStart(2, '0')}`);
      const dropName = row.deviceTag
        ? `${row.deviceTag} (${row.deviceName || row.deviceModel || 'Endpoint'})`
        : (row.deviceName || row.name || `Drop #${idx + 1}`);
      const floorZone = row.roomName || row.floorName || "Floor 1";
      const subsystem = row.subsystem || row.role || "Video Surveillance";
      const spec = row.runCategory
        ? `${row.runCategory}${row.runColor ? ' (' + row.runColor + ')' : ''}`
        : (row.cableSku || "C6A-CMP-1K-BL (Cat6A Plenum)");
      const drcStatus = measuredFt > 328
        ? "CRITICAL VIOLATION (>328')"
        : (measuredFt > 295 ? "CAUTION (>295')" : "TIA-568 PASS (<295')");

      // Orion 2-Line Label Standard from generateCableScheduleData
      const headendLabel = (row.headendLabelLine1 && row.headendLabelLine2)
        ? `${row.headendLabelLine1} | ${row.headendLabelLine2}`
        : `FROM: ${closet} / ${ppPort} | TO: ${dropName} (${floorZone})`;
      const fieldLabel = (row.fieldLabelLine1 && row.fieldLabelLine2)
        ? `${row.fieldLabelLine1} | ${row.fieldLabelLine2}`
        : `ID: ${cableId} • ${subsystem} | FED: ${closet} • ${ppPort}`;

      rowsXml += `
        <Row ss:Height="20">
          <Cell ss:StyleID="CellCode"><Data ss:Type="String">${this.xmlEscape(cableId)}</Data></Cell>
          <Cell ss:StyleID="CellLeft"><Data ss:Type="String">${this.xmlEscape(closet)}</Data></Cell>
          <Cell ss:StyleID="CellCenter"><Data ss:Type="String">${this.xmlEscape(ppPort)}</Data></Cell>
          <Cell ss:StyleID="CellLeft"><Data ss:Type="String">${this.xmlEscape(dropName)}</Data></Cell>
          <Cell ss:StyleID="CellLeft"><Data ss:Type="String">${this.xmlEscape(floorZone)}</Data></Cell>
          <Cell ss:StyleID="CellCenter"><Data ss:Type="String">${this.xmlEscape(subsystem)}</Data></Cell>
          <Cell ss:StyleID="CellLeft"><Data ss:Type="String">${this.xmlEscape(spec)}</Data></Cell>
          <Cell ss:StyleID="CellInteger"><Data ss:Type="Number">${measuredFt}</Data></Cell>
          <Cell ss:StyleID="CellInteger"><Data ss:Type="Number">${cutFt}</Data></Cell>
          <Cell ss:StyleID="CellCenter"><Data ss:Type="String">${this.xmlEscape(drcStatus)}</Data></Cell>
          <Cell ss:StyleID="CellLeft"><Data ss:Type="String">${this.xmlEscape(headendLabel)}</Data></Cell>
          <Cell ss:StyleID="CellLeft"><Data ss:Type="String">${this.xmlEscape(fieldLabel)}</Data></Cell>
        </Row>
      `;
    });

    return `
  <Worksheet ss:Name="2. Cable Schedule &amp; Labels">
    <Table ss:DefaultColumnWidth="75" ss:DefaultRowHeight="18">
      <Column ss:Width="85"/>
      <Column ss:Width="130"/>
      <Column ss:Width="80"/>
      <Column ss:Width="140"/>
      <Column ss:Width="80"/>
      <Column ss:Width="110"/>
      <Column ss:Width="150"/>
      <Column ss:Width="65"/>
      <Column ss:Width="65"/>
      <Column ss:Width="140"/>
      <Column ss:Width="180"/>
      <Column ss:Width="180"/>

      <Row ss:Height="28">
        <Cell ss:MergeAcross="11" ss:StyleID="TitleBanner">
          <Data ss:Type="String">  ORION SECURITY SOLUTIONS — TIA-606-C CABLE SCHEDULE &amp; PULL RUNS</Data>
        </Cell>
      </Row>
      <Row ss:Height="18">
        <Cell ss:MergeAcross="11" ss:StyleID="MetaSubtitle">
          <Data ss:Type="String">  T568-B Termination Standard  |  Max 295ft Horizontal + 25ft Service Loop  |  Orion 2-Line Brady Labels</Data>
        </Cell>
      </Row>
      <Row ss:Height="10"/>

      <!-- Table Header -->
      <Row ss:Height="24">
        <Cell ss:StyleID="HeaderEmerald"><Data ss:Type="String">Cable Tag ID</Data></Cell>
        <Cell ss:StyleID="HeaderEmerald"><Data ss:Type="String">Source Enclosure</Data></Cell>
        <Cell ss:StyleID="HeaderEmerald"><Data ss:Type="String">Patch Port</Data></Cell>
        <Cell ss:StyleID="HeaderEmerald"><Data ss:Type="String">Field Device Drop</Data></Cell>
        <Cell ss:StyleID="HeaderEmerald"><Data ss:Type="String">Floor / Zone</Data></Cell>
        <Cell ss:StyleID="HeaderEmerald"><Data ss:Type="String">Subsystem</Data></Cell>
        <Cell ss:StyleID="HeaderEmerald"><Data ss:Type="String">Cable Specification</Data></Cell>
        <Cell ss:StyleID="HeaderEmerald"><Data ss:Type="String">Run (ft)</Data></Cell>
        <Cell ss:StyleID="HeaderEmerald"><Data ss:Type="String">Cut Len (ft)</Data></Cell>
        <Cell ss:StyleID="HeaderEmerald"><Data ss:Type="String">TIA-568 Status</Data></Cell>
        <Cell ss:StyleID="HeaderEmerald"><Data ss:Type="String">Switch End Label Text</Data></Cell>
        <Cell ss:StyleID="HeaderEmerald"><Data ss:Type="String">Device End Label Text</Data></Cell>
      </Row>

      ${rowsXml}

      <!-- Total Row -->
      <Row ss:Height="24">
        <Cell ss:MergeAcross="7" ss:StyleID="RowTotal"><Data ss:Type="String">TOTAL CABLING REQUIREMENTS (${sched.length} Total Field Pulls)</Data></Cell>
        <Cell ss:StyleID="RowTotal"><Data ss:Type="Number">${totalCutFt}</Data></Cell>
        <Cell ss:StyleID="RowTotal"><Data ss:Type="String">${Math.ceil(totalCutFt / 1000)} Spools</Data></Cell>
        <Cell ss:MergeAcross="1" ss:StyleID="RowTotal"><Data ss:Type="String">1,000 ft Reelex Spool Calculation</Data></Cell>
      </Row>
    </Table>
  </Worksheet>`;
  },

  /**
   * Tab 3: Switch Port Matrix & VLAN Schedule (Live PortEngine Integration)
   */
  generatePortMatrixWorksheetXml(bom) {
    let rowsXml = "";
    if (typeof PortEngine !== "undefined" && typeof PortEngine.autoSyncAllSwitchPorts === "function") {
      try {
        PortEngine.autoSyncAllSwitchPorts();
      } catch (e) {
        console.warn("[WorkbookExport] PortEngine sync warning:", e);
      }
    }

    const bomById = new Map();
    bom.forEach(item => {
      if (item && item.instanceId) bomById.set(item.instanceId, item);
    });

    const switches = bom.filter(i => {
      if (!i || i.parentInstanceId) return false;
      if (typeof isNetworkSwitchItem === "function") return isNetworkSwitchItem(i);
      const role = (i.role || "").toLowerCase();
      return role === "access" || role === "core" || role === "aggregation" || role.includes("switch") || (i.category || "").toLowerCase().includes("switch") || (i.model || "").toLowerCase().includes("switch");
    });

    let totalPortsExported = 0;
    let totalActivePorts = 0;
    let totalPoeWattsAllocated = 0;

    switches.forEach((sw, sIdx) => {
      const swName = sw.friendlyName || sw.model || `SW-${sIdx + 1}`;
      const closet = sw.closetName || sw.rackId || "MDF";
      const uSlot = sw.rackSlot ? `U${sw.rackSlot}` : "Rack";
      const ports = (typeof PortEngine !== "undefined" && typeof PortEngine.initSwitchPorts === "function")
        ? PortEngine.initSwitchPorts(sw)
        : (Array.isArray(sw.portsList) ? sw.portsList : []);

      ports.forEach((portObj, pIdx) => {
        totalPortsExported++;
        const pNum = portObj.portNumber || (pIdx + 1);
        const isUplink = Boolean(portObj.isUplink || portObj.type === "uplink" || (portObj.media && String(portObj.media).toLowerCase().includes("sfp")));
        const ifaceLabel = portObj.label || (isUplink ? `Te 1/1/${pNum}` : `Gi 1/0/${pNum}`);
        const speedStr = portObj.speed || (isUplink ? (sw.uplinkSpeed || "10 Gbps") : "1 Gbps");
        const targetDev = portObj.connectedDeviceId ? bomById.get(portObj.connectedDeviceId) : null;

        let vlan = 1;
        let vlanName = isUplink ? "Untagged Uplink (Flat)" : "Untagged (Spare)";
        let role = isUplink ? "Spare Uplink" : "Spare Access Port";
        let poeAlloc = 0;
        let connectedDrop = "Spare Available";

        if (targetDev) {
          totalActivePorts++;
          const tagPrefix = targetDev.deviceNumber ? `${targetDev.deviceNumber} — ` : "";
          connectedDrop = `${tagPrefix}${targetDev.friendlyName || targetDev.model || "Endpoint"}`;
          role = targetDev.role || targetDev.category || "Connected Endpoint";

          if (typeof getProjectVlanDetailsForDevice === "function") {
            const vDet = getProjectVlanDetailsForDevice(targetDev, portObj, isUplink);
            vlan = vDet.vlanId || 1;
            vlanName = vDet.vlanName || "Untagged (Flat Network)";
          } else {
            vlan = parseInt(portObj.vlan, 10) || 1;
            vlanName = "Untagged (Flat Network)";
          }

          const pwrSource = (typeof PortEngine !== "undefined" && typeof PortEngine.getDevicePowerSource === "function")
            ? PortEngine.getDevicePowerSource(targetDev)
            : (targetDev.powerSource || "poe_switch");
          if (!isUplink && pwrSource === "poe_switch") {
            poeAlloc = parseFloat(portObj.poeOutputWatts || targetDev.poeWattsDrawn || targetDev.powerConsumptionWatts || targetDev.baseWatts || 15.4) || 0;
          }
        } else if (portObj.status === "occupied" || portObj.connectedDeviceName) {
          totalActivePorts++;
          connectedDrop = portObj.connectedDeviceName || "Patched Endpoint";
          role = portObj.role || (isUplink ? "Uplink Trunk" : "Patched Port");
          if (typeof getProjectVlanDetailsForDevice === "function") {
            const vDet = getProjectVlanDetailsForDevice(null, portObj, isUplink);
            vlan = vDet.vlanId || 1;
            vlanName = vDet.vlanName || "Untagged (Flat Network)";
          } else {
            vlan = parseInt(portObj.vlan, 10) || 1;
            vlanName = "Untagged (Flat Network)";
          }
          poeAlloc = parseFloat(portObj.poeOutputWatts || 0) || 0;
        }

        totalPoeWattsAllocated += poeAlloc;

        rowsXml += `
          <Row ss:Height="19">
            <Cell ss:StyleID="CellLeft"><Data ss:Type="String">${this.xmlEscape(swName)}</Data></Cell>
            <Cell ss:StyleID="CellLeft"><Data ss:Type="String">${this.xmlEscape(closet)} (${this.xmlEscape(uSlot)})</Data></Cell>
            <Cell ss:StyleID="CellCenter"><Data ss:Type="String">${this.xmlEscape(sw.sku || sw.model)}</Data></Cell>
            <Cell ss:StyleID="CellCode"><Data ss:Type="String">${this.xmlEscape(ifaceLabel)}</Data></Cell>
            <Cell ss:StyleID="CellCenter"><Data ss:Type="String">${this.xmlEscape(speedStr)}</Data></Cell>
            <Cell ss:StyleID="CellInteger"><Data ss:Type="Number">${vlan}</Data></Cell>
            <Cell ss:StyleID="CellLeft"><Data ss:Type="String">${this.xmlEscape(vlanName)}</Data></Cell>
            <Cell ss:StyleID="CellLeft"><Data ss:Type="String">${this.xmlEscape(connectedDrop)}</Data></Cell>
            <Cell ss:StyleID="CellCenter"><Data ss:Type="String">${this.xmlEscape(role)}</Data></Cell>
            <Cell ss:StyleID="CellRight"><Data ss:Type="Number">${poeAlloc.toFixed(1)}</Data></Cell>
          </Row>
        `;
      });
    });

    return `
  <Worksheet ss:Name="3. Switch Port Matrix">
    <Table ss:DefaultColumnWidth="75" ss:DefaultRowHeight="18">
      <Column ss:Width="140"/>
      <Column ss:Width="110"/>
      <Column ss:Width="140"/>
      <Column ss:Width="85"/>
      <Column ss:Width="75"/>
      <Column ss:Width="60"/>
      <Column ss:Width="120"/>
      <Column ss:Width="140"/>
      <Column ss:Width="140"/>
      <Column ss:Width="80"/>

      <Row ss:Height="28">
        <Cell ss:MergeAcross="9" ss:StyleID="TitleBanner">
          <Data ss:Type="String">  ORION SECURITY SOLUTIONS — SWITCH PORT MATRIX &amp; VLAN MAPPING</Data>
        </Cell>
      </Row>
      <Row ss:Height="18">
        <Cell ss:MergeAcross="9" ss:StyleID="MetaSubtitle">
          <Data ss:Type="String">  802.1Q VLAN Segregation  |  802.3af/at/bt PoE Allocations  |  Live PortEngine Schedule (${totalActivePorts}/${totalPortsExported} Ports Patched)</Data>
        </Cell>
      </Row>
      <Row ss:Height="10"/>

      <!-- Table Header -->
      <Row ss:Height="24">
        <Cell ss:StyleID="HeaderIndigo"><Data ss:Type="String">Switch Device Name</Data></Cell>
        <Cell ss:StyleID="HeaderIndigo"><Data ss:Type="String">Closet / Rack Slot</Data></Cell>
        <Cell ss:StyleID="HeaderIndigo"><Data ss:Type="String">Hardware SKU</Data></Cell>
        <Cell ss:StyleID="HeaderIndigo"><Data ss:Type="String">Physical Port</Data></Cell>
        <Cell ss:StyleID="HeaderIndigo"><Data ss:Type="String">Link Speed</Data></Cell>
        <Cell ss:StyleID="HeaderIndigo"><Data ss:Type="String">VLAN ID</Data></Cell>
        <Cell ss:StyleID="HeaderIndigo"><Data ss:Type="String">Network Segment</Data></Cell>
        <Cell ss:StyleID="HeaderIndigo"><Data ss:Type="String">Connected Field Drop</Data></Cell>
        <Cell ss:StyleID="HeaderIndigo"><Data ss:Type="String">Endpoint Role</Data></Cell>
        <Cell ss:StyleID="HeaderIndigo"><Data ss:Type="String">PoE Alloc (W)</Data></Cell>
      </Row>

      ${rowsXml}

      <!-- Total Row -->
      <Row ss:Height="24">
        <Cell ss:MergeAcross="6" ss:StyleID="RowTotal"><Data ss:Type="String">PORT MATRIX TOTALS (${switches.length} Switches | ${totalActivePorts} Active / ${totalPortsExported - totalActivePorts} Spare Ports)</Data></Cell>
        <Cell ss:MergeAcross="1" ss:StyleID="RowTotal"><Data ss:Type="String">Total Active PoE Draw:</Data></Cell>
        <Cell ss:StyleID="RowTotal"><Data ss:Type="Number">${totalPoeWattsAllocated.toFixed(1)}</Data></Cell>
      </Row>
    </Table>
  </Worksheet>`;
  },

  /**
   * Tab 4: Rack Elevation & Dual A+B Power Schedules
   */
  generateRackScheduleWorksheetXml(bom) {
    let rowsXml = "";
    const mountedItems = bom.filter(i => {
      if (!i || i.parentInstanceId || i.isEnclosureFrame || i.isServerBuildOption) return false;
      const cat = String(i.category || "").toLowerCase();
      const role = String(i.role || "").toLowerCase();
      if (cat === "software" || cat === "license" || cat === "licensing" || cat === "vms_software" || /license|subscription|maintenance/i.test(role)) return false;
      if (role === "stacking cable" || role === "stackpower cable" || role === "uplink interconnect") return false;
      if ((role === "camera" || role === "surveillance" || role === "reader") && !i.rackSlot) return false;
      return Boolean(i.rackSlot) || (Number(i.rackUnits) > 0 && !/camera|access_control|cabling/i.test(cat));
    });

    mountedItems.forEach(item => {
      const name = item.friendlyName || item.model || "Rack Device";
      const closet = item.closetName || item.rackId || "MDF • Main Telecom";
      const uSlot = item.rackSlot ? `U${item.rackSlot}` : ((Number(item.rackUnits) === 0) ? "0U / DIN" : "Unmounted");
      const stackUnits = (item.stackedUnits && item.stackedUnits >= 2) ? item.stackedUnits : 1;
      const effectiveUnits = stackUnits >= 2 ? Math.max(stackUnits, parseInt(item.qty, 10) || 1) : (parseInt(item.qty, 10) || 1);
      const singleHeight = typeof getRackItemHeight === "function"
        ? getRackItemHeight(item)
        : ((parseInt(item.rackUnits, 10) || 0) * stackUnits);
      const ruHeight = stackUnits >= 2
        ? (singleHeight + Math.max(0, effectiveUnits - stackUnits) * (parseInt(item.rackUnits, 10) || 0))
        : (singleHeight * effectiveUnits);

      const unitOpWatts = this.getItemOperatingWatts(item);
      const baseW = unitOpWatts * effectiveUnits;
      const poeW = (parseFloat(item.poeBudget) || 0) * effectiveUnits;
      const btu = Math.round(baseW * 3.412);

      const isPassive = baseW === 0 && poeW === 0 && !this.isUpsOrPduOrPsuItem(item);
      const hasRedundantPsu = Boolean(
        item.dualPsu ||
        item.dualPowerSupply ||
        item.hasRedundantPsu ||
        (item.secondaryPsuSku && item.secondaryPsuSku !== "none") ||
        (Number(item.psuCount) >= 2)
      );
      const feedA = isPassive ? "Passive (No AC)" : (item.pduFeedA || (hasRedundantPsu ? "PDU-A (Primary AC)" : "PDU-A"));
      const feedB = isPassive ? "N/A" : (hasRedundantPsu ? (item.pduFeedB || "PDU-B (Redundant AC)") : "N/A (Single Cord)");
      const redundancyStatus = isPassive ? "Passive Infrastructure" : (hasRedundantPsu ? "A+B Redundant" : "Single Point of Failure (SPOF)");

      rowsXml += `
        <Row ss:Height="20">
          <Cell ss:StyleID="CellLeft"><Data ss:Type="String">${this.xmlEscape(closet)}</Data></Cell>
          <Cell ss:StyleID="CellCenter"><Data ss:Type="String">${this.xmlEscape(uSlot)}</Data></Cell>
          <Cell ss:StyleID="CellCenter"><Data ss:Type="Number">${ruHeight}</Data></Cell>
          <Cell ss:StyleID="CellLeft"><Data ss:Type="String">${this.xmlEscape(name)}</Data></Cell>
          <Cell ss:StyleID="CellCode"><Data ss:Type="String">${this.xmlEscape(item.sku || item.model)}</Data></Cell>
          <Cell ss:StyleID="CellRight"><Data ss:Type="Number">${baseW.toFixed(1)}</Data></Cell>
          <Cell ss:StyleID="CellRight"><Data ss:Type="Number">${poeW.toFixed(1)}</Data></Cell>
          <Cell ss:StyleID="CellInteger"><Data ss:Type="Number">${btu}</Data></Cell>
          <Cell ss:StyleID="CellLeft"><Data ss:Type="String">${this.xmlEscape(feedA)}</Data></Cell>
          <Cell ss:StyleID="CellLeft"><Data ss:Type="String">${this.xmlEscape(feedB)}</Data></Cell>
          <Cell ss:StyleID="CellCenter"><Data ss:Type="String">${this.xmlEscape(redundancyStatus)}</Data></Cell>
        </Row>
      `;
    });

    return `
  <Worksheet ss:Name="4. Rack &amp; Power Elevation">
    <Table ss:DefaultColumnWidth="75" ss:DefaultRowHeight="18">
      <Column ss:Width="140"/>
      <Column ss:Width="65"/>
      <Column ss:Width="50"/>
      <Column ss:Width="160"/>
      <Column ss:Width="130"/>
      <Column ss:Width="75"/>
      <Column ss:Width="75"/>
      <Column ss:Width="80"/>
      <Column ss:Width="130"/>
      <Column ss:Width="130"/>
      <Column ss:Width="140"/>

      <Row ss:Height="28">
        <Cell ss:MergeAcross="10" ss:StyleID="TitleBanner">
          <Data ss:Type="String">  ORION SECURITY SOLUTIONS — RACK ELEVATION &amp; DUAL A+B POWER SCHEDULE</Data>
        </Cell>
      </Row>
      <Row ss:Height="18">
        <Cell ss:MergeAcross="10" ss:StyleID="MetaSubtitle">
          <Data ss:Type="String">  EIA-310-D 19\" Rails  |  Dual A+B Branch Circuits  |  Thermal Dissipation BTU/hr</Data>
        </Cell>
      </Row>
      <Row ss:Height="10"/>

      <!-- Table Header -->
      <Row ss:Height="24">
        <Cell ss:StyleID="HeaderNavy"><Data ss:Type="String">Telecom Enclosure</Data></Cell>
        <Cell ss:StyleID="HeaderNavy"><Data ss:Type="String">U-Slot</Data></Cell>
        <Cell ss:StyleID="HeaderNavy"><Data ss:Type="String">RU</Data></Cell>
        <Cell ss:StyleID="HeaderNavy"><Data ss:Type="String">Mounted Hardware Description</Data></Cell>
        <Cell ss:StyleID="HeaderNavy"><Data ss:Type="String">Manufacturer SKU</Data></Cell>
        <Cell ss:StyleID="HeaderNavy"><Data ss:Type="String">Base (W)</Data></Cell>
        <Cell ss:StyleID="HeaderNavy"><Data ss:Type="String">PoE (W)</Data></Cell>
        <Cell ss:StyleID="HeaderNavy"><Data ss:Type="String">Heat (BTU/hr)</Data></Cell>
        <Cell ss:StyleID="HeaderNavy"><Data ss:Type="String">Primary AC (Feed A)</Data></Cell>
        <Cell ss:StyleID="HeaderNavy"><Data ss:Type="String">Secondary AC (Feed B)</Data></Cell>
        <Cell ss:StyleID="HeaderNavy"><Data ss:Type="String">Power Redundancy</Data></Cell>
      </Row>

      ${rowsXml}
    </Table>
  </Worksheet>`;
  }
};

window.EngineeringWorkbookExporter = EngineeringWorkbookExporter;
window.exportProjectEngineeringWorkbook = () => EngineeringWorkbookExporter.exportWorkbook();
