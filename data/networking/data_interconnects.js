// =========================================================================
// DATA: MODULAR SLEDS, LICENSES, POWER SUPPLIES, OPTICS & INTERCONNECTS
// =========================================================================

// ==========================================
// 1. MODULAR UPLINK EXPANSION SLEDS
// ==========================================
const MODULAR_UPLINK_CATALOG = {
  // Cisco Catalyst Modular Sleds (9300 / 9300X / MS390)
  "C9300-NM-8X": { sku: "C9300-NM-8X", name: "Cisco 8x 10G SFP+ Network Module", vendor: "Cisco", speed: "10G", ports: 8, msrp: 2400, image: "assets/images/products/ruckus_icx_4x10gf.webp" },
  "C9300-NM-4G": { sku: "C9300-NM-4G", name: "Cisco 4x 1G SFP Network Module", vendor: "Cisco", speed: "1G", ports: 4, msrp: 650, image: "assets/images/products/ruckus_icx_4x10gf.webp" },
  "C9300-NM-2Q": { sku: "C9300-NM-2Q", name: "Cisco 2x 40G QSFP+ Network Module", vendor: "Cisco", compatibleVendors: ["Cisco", "Meraki"], speed: "40G", ports: 2, msrp: 3000, datasheetPath: "Datasheets/Network/Cisco/nb-06-cat9300-swit-ser-cte-en.pdf", image: "assets/images/products/ruckus_icx7650_2x40gq.webp" },
  "C9300-NM-2Q-M": { sku: "C9300-NM-2Q-M", name: "Cisco Catalyst 9300-M 2x 40G QSFP+ Network Module", vendor: "Cisco", compatibleVendors: ["Cisco", "Meraki"], speed: "40G", ports: 2, msrp: 3000, datasheetPath: "Datasheets/Network/Cisco/Cisco Catalyst Cloud Managed Accessories Datasheet.pdf", image: "assets/images/products/ruckus_icx7650_2x40gq.webp" },
  "C9300-NM-4M": { sku: "C9300-NM-4M", name: "Cisco 4x Multi-Gigabit Network Module", vendor: "Cisco", speed: "10G", ports: 4, msrp: 1500, image: "assets/images/products/ruckus_icx_4x10gf.webp" },
  "C9300-NM-2Y": { sku: "C9300-NM-2Y", name: "Cisco 2x 25G/10G/1G SFP28 Network Module (Catalyst 9300)", vendor: "Cisco", speed: "25G", ports: 2, msrp: 2100, image: "assets/images/products/ruckus_icx7550_4x25gf.webp" },
  "C9300-NM-2Y-M": { sku: "C9300-NM-2Y-M", name: "Cisco Meraki 2x 25G/10G SFP28 Network Module", vendor: "Cisco", compatibleVendors: ["Cisco", "Meraki"], speed: "25G", ports: 2, msrp: 2100, image: "assets/images/products/ruckus_icx7550_4x25gf.webp" },
  "C9300-NM-8X-M": { sku: "C9300-NM-8X-M", name: "Cisco Meraki 8x 10G SFP+ Network Module", vendor: "Cisco", compatibleVendors: ["Cisco", "Meraki"], speed: "10G", ports: 8, msrp: 2400, image: "assets/images/products/ruckus_icx_4x10gf.webp" },
  "C9300-NM-4M-M": { sku: "C9300-NM-4M-M", name: "Cisco Meraki 4x Multi-Gigabit Network Module", vendor: "Cisco", compatibleVendors: ["Cisco", "Meraki"], speed: "10G", ports: 4, msrp: 1500, image: "assets/images/products/ruckus_icx_4x10gf.webp" },
  "C9300X-NM-8Y": { sku: "C9300X-NM-8Y", name: "Cisco 8x 10G/25G SFP28 Network Module", vendor: "Cisco", speed: "25G", ports: 8, msrp: 3200, image: "assets/images/products/ruckus_icx7550_4x25gf.webp" },
  "C9300X-NM-8Y-M": { sku: "C9300X-NM-8Y-M", name: "Cisco Meraki 8x 10G/25G SFP28 Network Module (C9300X-M)", vendor: "Cisco", compatibleVendors: ["Cisco", "Meraki"], speed: "25G", ports: 8, msrp: 3200, image: "assets/images/products/ruckus_icx7550_4x25gf.webp" },
  "C9300X-NM-2C": { sku: "C9300X-NM-2C", name: "Cisco 2x 40G/100G QSFP28 Network Module", vendor: "Cisco", speed: "100G", ports: 2, msrp: 4500, image: "assets/images/products/ruckus_icx7650_1x100gq.webp" },
  "C9300X-NM-2C-M": { sku: "C9300X-NM-2C-M", name: "Cisco Meraki 2x 40G/100G QSFP28 Network Module (C9300X-M)", vendor: "Cisco", compatibleVendors: ["Cisco", "Meraki"], speed: "100G", ports: 2, msrp: 4500, image: "assets/images/products/ruckus_icx7650_1x100gq.webp" },
  "C9300X-NM-4C": { sku: "C9300X-NM-4C", name: "Cisco 4x 40G/100G QSFP28 Network Module (9300X-HX/TX/24Y)", vendor: "Cisco", speed: "100G", ports: 4, msrp: 5800, image: "assets/images/products/ruckus_icx7650_1x100gq.webp" },
  "C9350-NM-4C": { sku: "C9350-NM-4C", name: "Cisco C9350 4x 40G/100G QSFP28 Network Module (-48HX/-48TX/-24Y)", vendor: "Cisco", speed: "100G", ports: 4, connector: "QSFP28", mediaType: "qsfp28_100g", msrp: 5900, datasheetPath: "Datasheets/Network/Cisco/c9350-series-smart-switches-ds.pdf", image: "assets/images/products/cisco-c9350-nm-4c.webp" },
  "C9350-NM-8L": { sku: "C9350-NM-8L", name: "Cisco C9350 8x 10G/25G/50G SFP56 Network Module (-48HX/-48TX/-24Y)", vendor: "Cisco", speed: "50G", ports: 8, connector: "SFP56", mediaType: "sfp56_50g", msrp: 4800, datasheetPath: "Datasheets/Network/Cisco/c9350-series-smart-switches-ds.pdf", image: "assets/images/products/cisco-c9350-nm-8l.webp" },
  "C9350-NM-2C": { sku: "C9350-NM-2C", name: "Cisco C9350 2x 40G/100G QSFP28 Network Module", vendor: "Cisco", speed: "100G", ports: 2, connector: "QSFP28", mediaType: "qsfp28_100g", msrp: 4500, datasheetPath: "Datasheets/Network/Cisco/c9350-series-smart-switches-ds.pdf", image: "assets/images/products/cisco-c9350-nm-2c.webp" },
  "C9350-NM-8Y": { sku: "C9350-NM-8Y", name: "Cisco C9350 8x 1G/10G/25G SFP28 Network Module", vendor: "Cisco", speed: "25G", ports: 8, connector: "SFP28", mediaType: "sfp28_25g", msrp: 3300, datasheetPath: "Datasheets/Network/Cisco/c9350-series-smart-switches-ds.pdf", image: "assets/images/products/cisco-c9350-nm-8y.webp" },
  "C9350-NM-8M": { sku: "C9350-NM-8M", name: "Cisco C9350 8x 10G Multigigabit (100M/1G/2.5G/5G/10G) RJ-45 Network Module", vendor: "Cisco", speed: "10G", ports: 8, connector: "RJ-45", mediaType: "rj45_10g", isCopperUplink: true, msrp: 2600, datasheetPath: "Datasheets/Network/Cisco/c9350-series-smart-switches-ds.pdf", image: "assets/images/products/cisco-c9350-nm-8m.webp" },
  "C9350-NM-BLANK": { sku: "C9350-NM-BLANK=", name: "Cisco Catalyst 9350 Network Module Blank Cover Plate", vendor: "Cisco", speed: "N/A", ports: 0, msrp: 45, datasheetPath: "Datasheets/Network/Cisco/c9350-series-smart-switches-ds.pdf", image: "assets/images/products/unifi_uacc_rack_panel_ocd.webp" },
  "MA-MOD-BLANK": { sku: "MA-MOD-BLANK", name: "Meraki MS390 Modular Uplink Blank Cover Plate", vendor: "Meraki", compatibleVendors: ["Meraki", "Cisco"], speed: "N/A", ports: 0, msrp: 35, datasheetPath: "Datasheets/Network/Cisco/Cisco Meraki MS390 Datasheet.pdf", image: "assets/images/products/unifi_uacc_rack_panel_ocd.webp" },
  "C9300-NM-BLANK": { sku: "C9300-NM-BLANK=", name: "Cisco Catalyst 9300 Network Module Blank Cover Plate", vendor: "Cisco", speed: "N/A", ports: 0, msrp: 45, image: "assets/images/products/unifi_uacc_rack_panel_ocd.webp" },
  "MA-MOD-4X10G": { sku: "MA-MOD-4X10G", name: "Meraki 4x 10G SFP+ Modular Uplink Card (MS390)", vendor: "Meraki", compatibleVendors: ["Meraki", "Cisco"], speed: "10G", ports: 4, msrp: 1200, image: "assets/images/products/ruckus_icx_4x10gf.webp" },
  "MA-MOD-8X10G": { sku: "MA-MOD-8X10G", name: "Meraki 8x 10G SFP+ Modular Uplink Card (MS390)", vendor: "Meraki", compatibleVendors: ["Meraki", "Cisco"], speed: "10G", ports: 8, msrp: 2400, image: "assets/images/products/ruckus_icx_4x10gf.webp" },
  "MA-MOD-2X40G": { sku: "MA-MOD-2X40G", name: "Meraki 2x 40G QSFP+ Modular Uplink Card (MS390)", vendor: "Meraki", compatibleVendors: ["Meraki", "Cisco"], speed: "40G", ports: 2, msrp: 3000, image: "assets/images/products/ruckus_icx7650_2x40gq.webp" },

  // Juniper EX4400 Extension Modules
  "EX4400-EM-4Y": { sku: "EX4400-EM-4Y", name: "Juniper 4x 10G/25G SFP28 Uplink Module", vendor: "Juniper", speed: "25G", ports: 4, msrp: 1850, image: "assets/images/products/juniper_ex4400_em_4y.webp" },
  "EX4400-EM-1C": { sku: "EX4400-EM-1C", name: "Juniper 1x 100G QSFP28 Uplink Module", vendor: "Juniper", speed: "100G", ports: 1, msrp: 2400, image: "assets/images/products/juniper_ex4400_em_1c.webp" },
  "EX4400-EM-4S": { sku: "EX4400-EM-4S", name: "Juniper 4x 1G/10G SFP+ Uplink Module", vendor: "Juniper", speed: "10G", ports: 4, msrp: 1200, image: "assets/images/products/juniper_ex4400_em_4s.webp" },

  // Juniper EX4300 Extension Modules
  "EX-UM-4X4SFP": { sku: "EX-UM-4X4SFP", name: "Juniper 4x 1G/10G SFP+ Uplink Module (EX4300)", vendor: "Juniper", speed: "10G", ports: 4, msrp: 1450, image: "assets/images/products/juniper_ex4400_em_4s.webp" },
  "EX-UM-2QSFP": { sku: "EX-UM-2QSFP", name: "Juniper 2x 40G QSFP+ Uplink Module (EX4300)", vendor: "Juniper", speed: "40G", ports: 2, msrp: 2200, image: "assets/images/products/juniper_ex4400_em_1c.webp" },
  "EX-UM-8X8SFP": { sku: "EX-UM-8X8SFP", name: "Juniper 8x 1G/10G SFP+ Uplink Module (EX4300-32F)", vendor: "Juniper", speed: "10G", ports: 8, msrp: 2600, image: "assets/images/products/juniper_ex4400_em_4s.webp" },
  "EX-UM-4SFPP-MR": { sku: "EX-UM-4SFPP-MR", name: "Juniper 4x 1G/10G SFP+ Multirate Uplink Module (EX4300-48MP)", vendor: "Juniper", speed: "10G", ports: 4, msrp: 1850, image: "assets/images/products/juniper_ex4400_em_4s.webp" },
  "EX-UM-2QSFP-MR": { sku: "EX-UM-2QSFP-MR", name: "Juniper 2x 40G QSFP+ / 100G QSFP28 Multirate Module (EX4300-48MP)", vendor: "Juniper", speed: "100G", ports: 2, msrp: 3200, image: "assets/images/products/juniper_ex4400_em_1c.webp" },

  // Ruckus ICX 7650 & 7550 Expansion Modules
  "ICX-4X10GF": { sku: "ICX-4X10GF", name: "Ruckus 4x 10G SFP+ Uplink Module (ICX 7550 / 7650)", vendor: "Ruckus", speed: "10G", ports: 4, msrp: 1100, image: "assets/images/products/ruckus_icx_4x10gf.webp" },
  "ICX-2X100Q": { sku: "ICX-2X100Q", name: "Ruckus 2x 100G QSFP28 Uplink Module (ICX 7550 / 7650)", vendor: "Ruckus", speed: "100G", ports: 2, msrp: 3200, image: "assets/images/products/ruckus_icx7650_1x100gq.webp" },
  "ICX7550-4X25GF": { sku: "ICX7550-4X25GF", name: "Ruckus 4x 10G/25G SFP28 Uplink Module (ICX 7550)", vendor: "Ruckus", speed: "25G", ports: 4, msrp: 2200, image: "assets/images/products/ruckus_icx7550_4x25gf.webp" },
  "ICX7650-2X40GQ": { sku: "ICX7650-2X40GQ", name: "Ruckus 2x 40G QSFP+ Uplink Module (ICX 7650 / 7550)", vendor: "Ruckus", speed: "40G", ports: 2, msrp: 1800, image: "assets/images/products/ruckus_icx7650_2x40gq.webp" },
  "ICX7650-1X100GQ": { sku: "ICX7650-1X100GQ", name: "Ruckus 1x 100G QSFP28 Uplink Module (ICX 7650 / 7550)", vendor: "Ruckus", speed: "100G", ports: 1, msrp: 2400, image: "assets/images/products/ruckus_icx7650_1x100gq.webp" },

  // Ruckus ICX 7450 Expansion Modules
  "ICX7400-4X10GF": { sku: "ICX7400-4X10GF", name: "Ruckus 4x 10G SFP+ Uplink Module (ICX 7450)", vendor: "Ruckus", speed: "10G", ports: 4, msrp: 1100, image: "assets/images/products/ruckus_icx_4x10gf.webp" },
  "ICX7400-1X40GQ": { sku: "ICX7400-1X40GQ", name: "Ruckus 1x 40G QSFP+ Uplink Module (ICX 7450)", vendor: "Ruckus", speed: "40G", ports: 1, msrp: 1450, image: "assets/images/products/ruckus_icx7650_2x40gq.webp" },
  "ICX7400-4X1GF": { sku: "ICX7400-4X1GF", name: "Ruckus 4x 1G SFP Uplink Module (ICX 7450)", vendor: "Ruckus", speed: "1G", ports: 4, msrp: 650, image: "assets/images/products/ruckus_icx_4x10gf.webp" },
  "ICX7400-4X10GC": { sku: "ICX7400-4X10GC", name: "Ruckus 4x 10GBASE-T Copper RJ45 Uplink Module (ICX 7450)", vendor: "Ruckus", speed: "10G", ports: 4, msrp: 1250, image: "assets/images/products/ruckus_icx_4x10gf.webp" },
  "ICX7400-SERVICE-MOD": { sku: "ICX7400-SERVICE-MOD", name: "Ruckus ICX 7450 IPsec VPN Hardware Encryption Service Module", vendor: "Ruckus", speed: "10G", ports: 0, msrp: 1950, image: "assets/images/products/ruckus_icx_4x10gf.webp" },
  "AT-XEM3-12XTm": {"sku":"AT-XEM3-12XTm","name":"Allied Telesis 12x 100M/1G/2.5G/5G/10G Multi-Gigabit RJ-45 Line Card (SBx908 GEN3)","vendor":"Allied Telesis","speed":"10G","ports":12,"connector":"RJ-45","mediaType":"rj45_10g","isCopperUplink":true,"msrp":4200,"datasheetPath":"Datasheets/Network/Allied Telesis/ati-sbx908gen3-ds.pdf","image":"assets/images/products/ruckus_icx_4x10gf.webp"},
  "AT-XEM3-12YS": {"sku":"AT-XEM3-12YS","name":"Allied Telesis 12x 1G/10G/25G SFP28 Line Card (SBx908 GEN3)","vendor":"Allied Telesis","speed":"25G","ports":12,"connector":"SFP28","mediaType":"sfp28_25g","msrp":5400,"datasheetPath":"Datasheets/Network/Allied Telesis/ati-sbx908gen3-ds.pdf","image":"assets/images/products/ruckus_icx7550_4x25gf.webp"},
  "AT-XEM3-8CQ": {"sku":"AT-XEM3-8CQ","name":"Allied Telesis 8x 40G/100G QSFP+/QSFP28 Line Card (SBx908 GEN3)","vendor":"Allied Telesis","speed":"100G","ports":8,"connector":"QSFP28","mediaType":"qsfp28_100g","msrp":8900,"datasheetPath":"Datasheets/Network/Allied Telesis/ati-sbx908gen3-ds.pdf","image":"assets/images/products/ruckus_icx7650_1x100gq.webp"},
  "AT-XEM3-2DQ": {"sku":"AT-XEM3-2DQ","name":"Allied Telesis 2x 400G QSFP-DD Line Card (SBx908 GEN3)","vendor":"Allied Telesis","speed":"400G","ports":2,"connector":"QSFP-DD","mediaType":"qsfp28_100g","msrp":9800,"datasheetPath":"Datasheets/Network/Allied Telesis/ati-sbx908gen3-ds.pdf","image":"assets/images/products/ruckus_icx7650_1x100gq.webp"}
};
window.MODULAR_UPLINK_CATALOG = MODULAR_UPLINK_CATALOG;

// ==========================================
// 2. HARDWARE FEATURE & PERPETUAL LICENSES
// ==========================================
const FEATURE_LICENSE_CATALOG = {
  // Ruckus ICX FastIron Feature Licenses
  "ICX8200-PREM-LIC": { sku: "ICX8200-PREM-LIC", name: "Ruckus ICX 8200 Layer 3 Premium Software License (OSPF, BGP, VRF)", vendor: "Ruckus", msrp: 1650, category: "switch_feature" },
  "ICX7850-PREM-LIC": { sku: "ICX7850-PREM-LIC", name: "Ruckus ICX 7850 Layer 3 Premium License (BGP, VRF-Lite)", vendor: "Ruckus", msrp: 4500, category: "switch_feature" },
  "ICX7650-PREM-LIC": { sku: "ICX7650-PREM-LIC", name: "Ruckus ICX 7650 Advanced L3 License (OSPF, BGP, VRF, PIM)", vendor: "Ruckus", msrp: 2800, category: "switch_feature" },
  "ICX7550-PREM-LIC": { sku: "ICX7550-PREM-LIC", name: "Ruckus ICX 7550 Layer 3 Premium License (full BGP4, VRF-Lite, IPv6)", vendor: "Ruckus", msrp: 2400, category: "switch_feature" },
  "ICX7450-PREM-LIC": { sku: "ICX7450-PREM-LIC", name: "Ruckus ICX 7450 Layer 3 Premium Software License", vendor: "Ruckus", msrp: 1400, category: "switch_feature" },
  "ICX7250-PREM-LIC": { sku: "ICX7250-PREM-LIC", name: "Ruckus ICX 7250 Layer 3 Premium License", vendor: "Ruckus", msrp: 900, category: "switch_feature" },
  "ICX-MACSEC-LIC": { sku: "ICX-MACSEC-LIC", name: "Ruckus ICX 128/256-bit MACsec Hardware Encryption License", vendor: "Ruckus", msrp: 1200, category: "switch_feature" },

  // Allied Telesis Feature Licenses
  "AT-FL-X530-CPOE": { sku: "AT-FL-X530-CPOE", name: "Allied Telesis Continuous PoE License (Zero-Drop Reboot)", vendor: "Allied Telesis", msrp: 500, category: "switch_feature" },
  "AT-FL-X530-01": { sku: "AT-FL-X530-01", name: "Allied Telesis x530 Premium L3 Routing (OSPFv2, BGP4, VRF)", vendor: "Allied Telesis", msrp: 1350, category: "switch_feature" },
  "AT-FL-IE340-01": { sku: "AT-FL-IE340-01", name: "Allied Telesis IE340 Industrial Premium L3 Routing License", vendor: "Allied Telesis", msrp: 650, category: "switch_feature" },
  "AT-IE340-FL01": { sku: "AT-IE340-FL01", name: "Allied Telesis IE340 Industrial Premium L3 Routing License", vendor: "Allied Telesis", msrp: 650, category: "switch_feature" },
  "AT-IE220-FL01": { sku: "AT-IE220-FL01", name: "Allied Telesis IE220 10G Uplink & 95W PoE++ Sourcing License", vendor: "Allied Telesis", msrp: 340, category: "switch_feature" },
  "AT-FL-X320-01": { sku: "AT-FL-X320-01", name: "Allied Telesis x320 Premium L3 & Continuous PoE License", vendor: "Allied Telesis", msrp: 650, category: "switch_feature" },
  "AT-FL-AMF-NODE": { sku: "AT-FL-AMF-NODE", name: "Allied Telesis AMF-Plus Node Permanent License", vendor: "Allied Telesis", msrp: 450, category: "switch_feature" },

  // Juniper Junos Feature Tiers
  "JUNIPER-S-EX-A": { sku: "S-EX-A-C1", name: "Juniper Advanced Junos L3 Routing License (Class 1)", vendor: "Juniper", msrp: 650, category: "switch_feature" },
  "JUNIPER-S-EX-P": { sku: "S-EX-P-C1", name: "Juniper Premium Junos EVPN-VXLAN License (Class 1)", vendor: "Juniper", msrp: 1250, category: "switch_feature" },
  "S-EX-A-C2-P": { sku: "S-EX-A-C2-P", name: "Juniper Advanced Junos L3 Routing License - Class 2 (24 Ports)", vendor: "Juniper", msrp: 850, category: "switch_feature" },
  "S-EX-P-C2-P": { sku: "S-EX-P-C2-P", name: "Juniper Premium Junos EVPN-VXLAN License - Class 2 (24 Ports)", vendor: "Juniper", msrp: 1650, category: "switch_feature" },
  "S-EX-A-C3-P": { sku: "S-EX-A-C3-P", name: "Juniper Advanced Junos L3 Routing License - Class 3 (32/48 Ports)", vendor: "Juniper", msrp: 1250, category: "switch_feature" },
  "S-EX-P-C3-P": { sku: "S-EX-P-C3-P", name: "Juniper Premium Junos EVPN-VXLAN License - Class 3 (32/48 Ports)", vendor: "Juniper", msrp: 2450, category: "switch_feature" },
  "EX-QFX-MACSEC-ACC4": { sku: "EX-QFX-MACSEC-ACC4", name: "Juniper MACsec 128/256-bit Hardware Encryption License (EX Series)", vendor: "Juniper", msrp: 950, category: "switch_feature" },

  // Firewall Threat Protection & UTM Subscriptions
  "LIC-MX67-SEC-1YR": { sku: "LIC-MX67-SEC-1YR", name: "Meraki MX67 Advanced Security License (1-Year)", vendor: "Meraki", compatibleVendors: ["Meraki", "Cisco"], msrp: 995, category: "firewall_utm" },
  "LIC-MX85-SEC-1YR": { sku: "LIC-MX85-SEC-1YR", name: "Meraki MX85 Advanced Security License (1-Year)", vendor: "Meraki", compatibleVendors: ["Meraki", "Cisco"], msrp: 2495, category: "firewall_utm" },
  "LIC-MX105-SEC-1YR": { sku: "LIC-MX105-SEC-1YR", name: "Meraki MX105 Advanced Security License (1-Year)", vendor: "Meraki", compatibleVendors: ["Meraki", "Cisco"], msrp: 4250, category: "firewall_utm" },
  "AT-FL-AR4-UTM-1YR": { sku: "AT-FL-AR4-UTM-1YR", name: "Allied Telesis AR4050S UTM Threat Protection (1-Year)", vendor: "Allied Telesis", msrp: 650, category: "firewall_utm" },
  "AT-FL-AR3-UTM-1YR": { sku: "AT-FL-AR3-UTM-1YR", name: "Allied Telesis AR3050S UTM Threat Protection (1-Year)", vendor: "Allied Telesis", msrp: 480, category: "firewall_utm" },

  // IP Camera Edge Analytics & Cryptographic Feature Licenses
  "AXIS-PD-1CH": { sku: "AXIS-PD-1CH", name: "AXIS Perimeter Defender Edge Intrusion Analytics E-License (0333-606)", vendor: "Axis Communications", msrp: 359, category: "camera_analytics" },
  "AXIS-LPV-LIC": { sku: "AXIS-LPV-LIC", name: "AXIS License Plate Verifier Standalone ACAP E-License (01592-001)", vendor: "Axis Communications", msrp: 349, category: "camera_analytics" },
  "MVC-IVA-PER": { sku: "MVC-IVA-PER", name: "Bosch IVA Pro Perimeter Mission-Critical Camera Analytics License", vendor: "Bosch", msrp: 345, category: "camera_analytics" },
  "MVC-IVA-TRA": { sku: "MVC-IVA-TRA", name: "Bosch IVA Pro Traffic Neural-Network Camera Analytics License", vendor: "Bosch", msrp: 345, category: "camera_analytics" },
  "CAM-FIPS": { sku: "CAM-FIPS", name: "Avigilon H5A FIPS 140-2 Level 1 Cryptographic Camera License", vendor: "Avigilon", msrp: 55, category: "camera_security" }
};
window.FEATURE_LICENSE_CATALOG = FEATURE_LICENSE_CATALOG;

// ==========================================
// 3. MANAGEMENT SUBSCRIPTIONS (MULTI-YEAR TERMS)
// ==========================================
const MGMT_SUBSCRIPTION_CATALOG = {
  "Cisco": {
    "cloud": {
      name: "Cisco Networking Subscription - Meraki Cloud Management",
      terms: {
        "1YR": { sku: "LIC-C9350-1YR", msrp: 460 },
        "3YR": { sku: "LIC-C9350-3YR", msrp: 1150 },
        "5YR": { sku: "LIC-C9350-5YR", msrp: 1750 },
        "7YR": { sku: "LIC-C9350-7YR", msrp: 2380 },
        "10YR": { sku: "LIC-C9350-10YR", msrp: 3200 }
      }
    },
    "catalyst_center": {
      name: "Cisco Networking Subscription - Catalyst Center DNA Advantage (On-Prem)",
      switchOnly: true,
      terms: {
        "1YR": { sku: "C9350-DNA-A-1Y", msrp: 460 },
        "3YR": { sku: "C9350-DNA-A-3Y", msrp: 1150 },
        "5YR": { sku: "C9350-DNA-A-5Y", msrp: 1750 }
      }
    },
    "catalyst_essentials": {
      name: "Cisco Networking Subscription - Catalyst Center DNA Essentials (On-Prem L2/PoE)",
      switchOnly: true,
      terms: {
        "1YR": { sku: "C9350-DNA-E-1Y", msrp: 195 },
        "3YR": { sku: "C9350-DNA-E-3Y", msrp: 485 },
        "5YR": { sku: "C9350-DNA-E-5Y", msrp: 745 }
      }
    },
    "standalone": {
      name: "Cisco IOS XE Autonomous CLI (Network Essentials/Advantage Included / $0)",
      terms: { "PERP": { sku: "IOSXE-BASE", msrp: 0 } }
    }
  },
  "Meraki": {
    "cloud": {
      name: "Meraki Dashboard Enterprise License (Mandatory)",
      terms: {
        "1YR": { sku: "LIC-MS-1YR", msrp: 180 },
        "3YR": { sku: "LIC-MS-3YR", msrp: 360 },
        "5YR": { sku: "LIC-MS-5YR", msrp: 540 },
        "7YR": { sku: "LIC-MS-7YR", msrp: 756 },
        "10YR": { sku: "LIC-MS-10YR", msrp: 1080 }
      }
    },
    "adv_switch": {
      name: "Meraki Advanced Switch License (Adaptive Policy SGT & ThousandEyes)",
      adaptivePolicyOnly: true,
      terms: {
        "1YR": { sku: "LIC-MS390-24A-1YR", msrp: 1015 },
        "3YR": { sku: "LIC-MS390-24A-3YR", msrp: 2030 },
        "5YR": { sku: "LIC-MS390-24A-5YR", msrp: 3045 },
        "7YR": { sku: "LIC-MS390-24A-7YR", msrp: 4263 },
        "10YR": { sku: "LIC-MS390-24A-10YR", msrp: 6090 }
      }
    },
    "adv_security": {
      name: "Meraki MX Advanced Security (Snort IPS, AMP & Content Filtering)",
      firewallOnly: true,
      terms: {
        "1YR": { sku: "LIC-MX-SEC-1YR", msrp: 995 },
        "3YR": { sku: "LIC-MX-SEC-3YR", msrp: 1990 },
        "5YR": { sku: "LIC-MX-SEC-5YR", msrp: 2985 },
        "7YR": { sku: "LIC-MX-SEC-7YR", msrp: 4179 },
        "10YR": { sku: "LIC-MX-SEC-10YR", msrp: 5970 }
      }
    }
  },
  "Ruckus": {
    "cloud": {
      name: "RUCKUS One Cloud Switch Subscription",
      terms: {
        "1YR": { sku: "CLD-SW-1YR", msrp: 95 },
        "3YR": { sku: "CLD-SW-3YR", msrp: 245 },
        "5YR": { sku: "CLD-SW-5YR", msrp: 380 }
      }
    },
    "ruckus_one_prof": {
      name: "RUCKUS One Professional Cloud Subscription",
      terms: {
        "1YR": { sku: "CLD-PROF-APSW-REC1", msrp: 125 },
        "3YR": { sku: "CLD-PROF-APSW-REC3", msrp: 315 },
        "5YR": { sku: "CLD-PROF-APSW-REC5", msrp: 495 }
      }
    },
    "ruckus_one_esnt": {
      name: "RUCKUS One Essentials Cloud Subscription",
      terms: {
        "1YR": { sku: "CLD-ESNT-APSW-REC1", msrp: 85 },
        "3YR": { sku: "CLD-ESNT-APSW-REC3", msrp: 215 },
        "5YR": { sku: "CLD-ESNT-APSW-REC5", msrp: 340 }
      }
    },
    "smartzone": {
      name: "SmartZone ICX Switch Management License",
      terms: { "PERP": { sku: "L09-0001-SGCX", msrp: 145 } }
    },
    "standalone": {
      name: "FastIron Autonomous CLI (Included / $0)",
      terms: { "PERP": { sku: "FASTIRON-BASE", msrp: 0 } }
    }
  },
  "Juniper": {
    "mist_wired": {
      name: "Juniper Mist Wired / WAN Assurance Cloud",
      terms: {
        "1YR": { sku: "SUB-EX-1YR", msrp: 180 },
        "3YR": { sku: "SUB-EX-3YR", msrp: 480 },
        "5YR": { sku: "SUB-EX-5YR", msrp: 720 }
      }
    },
    "srx_standard_sec": {
      name: "Juniper SRX Advanced1 Threat Prevention (IPS & AppSecure NGFW)",
      firewallOnly: true,
      terms: {
        "1YR": { sku: "S-SRX-A1-1", msrp: 550 },
        "3YR": { sku: "S-SRX-A1-3", msrp: 1430 },
        "5YR": { sku: "S-SRX-A1-5", msrp: 2200 }
      }
    },
    "srx_adv_atp": {
      name: "Juniper SRX Premium1 ATP Security Bundle (IPS, SecIntel & Sky ATP)",
      firewallOnly: true,
      terms: {
        "1YR": { sku: "S-SRX-P1-1", msrp: 920 },
        "3YR": { sku: "S-SRX-P1-3", msrp: 2390 },
        "5YR": { sku: "S-SRX-P1-5", msrp: 3680 }
      }
    },
    "standalone": {
      name: "Autonomous Junos CLI (Perpetual / $0)",
      terms: { "PERP": { sku: "JUNOS-BASE", msrp: 0 } }
    }
  },
  "Allied Telesis": {
    "amf_plus": {
      name: "AMF-Plus Master Automation Subscription",
      terms: {
        "1YR": { sku: "AT-SW-APM10-1YR", msrp: 320 },
        "5YR": { sku: "AT-SW-APM10-5YR", msrp: 1280 }
      }
    },
    "standalone": {
      name: "AlliedWare Plus Autonomous CLI (Included / $0)",
      terms: { "PERP": { sku: "AW-BASE", msrp: 0 } }
    }
  },
  "UniFi": {
    "free_central": {
      name: "UniFi OS (Free Controller / $0)",
      terms: { "PERP": { sku: "UNIFI-OS-FREE", msrp: 0 } }
    },
    "cybersecure": {
      name: "UniFi CyberSecure by Proofpoint (Enhanced IDS/IPS Threat Signatures)",
      firewallOnly: true,
      terms: {
        "1YR": { sku: "U-CYBERSECURE-1Y", msrp: 99 },
        "3YR": { sku: "U-CYBERSECURE-3Y", msrp: 297 },
        "5YR": { sku: "U-CYBERSECURE-5Y", msrp: 495 }
      }
    }
  },
  "AMG": {
    "net_hawk": {
      name: "AMG Net-Hawk Unified Monitoring Platform",
      terms: {
        "1YR": { sku: "AMGHWK-25-P1", msrp: 650, datasheetPath: "Datasheets/Network/AMG/AMG Net-Hawk Premium Datasheet D39336-00.pdf" },
        "2YR": { sku: "AMGHWK-25-P2", msrp: 1150, datasheetPath: "Datasheets/Network/AMG/AMG Net-Hawk Premium Datasheet D39336-00.pdf" },
        "3YR": { sku: "AMGHWK-25-P3", msrp: 1550, datasheetPath: "Datasheets/Network/AMG/AMG Net-Hawk Premium Datasheet D39336-00.pdf" }
      }
    },
    "standalone": {
      name: "Air-Gapped Embedded Linux Web/CLI ($0)",
      terms: { "PERP": { sku: "AMG-BASE", msrp: 0 } }
    }
  }
};

// ==========================================
// 4. POWER SUPPLIES & RPS MODULES
// ==========================================
const POWER_SUPPLY_CATALOG = {
  // Cisco Catalyst & Meraki Modular Power Supplies & High-Amperage Cables
  "PWR-C2-1600WAC": { sku: "PWR-C2-1600WAC", name: "Cisco C9350 1600W AC Platinum Modular PSU (Type-C2, 55V StackPower+)", vendor: "Cisco", msrp: 1650, category: "internal_psu", wattage: 1600, poeBudgetContribution: 1600, weightLbs: 3.1,
        datasheetPath: "Datasheets/Network/Cisco/c9350-series-smart-switches-ds.pdf",
        image: "assets/images/products/cisco-pwr-c2-1600wac.webp"
    },
  "PWR-C2-850WAC": { sku: "PWR-C2-850WAC", name: "Cisco C9350 850W AC Platinum Modular PSU (Type-C2, 55V StackPower+)", vendor: "Cisco", msrp: 1050, category: "internal_psu", wattage: 850, poeBudgetContribution: 850, weightLbs: 2.6,
        datasheetPath: "Datasheets/Network/Cisco/c9350-series-smart-switches-ds.pdf",
        image: "assets/images/products/cisco-pwr-c2-850wac.webp"
    },
  "PWR-C2-500WAC": { sku: "PWR-C2-500WAC", name: "Cisco C9350 500W AC Platinum Modular PSU (Type-C2 Data/Fiber)", vendor: "Cisco", msrp: 650, category: "internal_psu", wattage: 500, poeBudgetContribution: 0, weightLbs: 2.5,
        datasheetPath: "Datasheets/Network/Cisco/c9350-series-smart-switches-ds.pdf",
        image: "assets/images/products/cisco-pwr-c2-500wac.webp"
    },
  "PWR-C1-1900WAC-P": { sku: "PWR-C1-1900WAC-P", name: "Cisco 1900W AC Platinum PSU (Catalyst 9300 / 9300X, 230V/115V C21)", vendor: "Cisco", compatibleVendors: ["Cisco", "Meraki"], msrp: 1600, category: "internal_psu", wattage: 1900, poeBudgetContribution: 1440, requiresHighAmpCord: "C9K-PWR-CAB-AC-US", weightLbs: 3.1,
        datasheetPath: "Datasheets/Network/Cisco/Cisco Catalyst Cloud Managed Accessories Datasheet.pdf",
        image: "assets/images/products/ruckus_rps_poe.webp"
    },
  "PWR-C1-1900WAC-P-O": { sku: "PWR-C1-1900WAC-P-O", name: "Cisco 1900W AC Primary PSU Factory Upgrade Option (-O, Catalyst 9300 / 9300X)", vendor: "Cisco", compatibleVendors: ["Cisco", "Meraki"], msrp: 750, fullMsrp: 1600, isPrimaryUpgradeOption: true, category: "internal_psu", wattage: 1900, poeBudgetContribution: 1440, requiresHighAmpCord: "C9K-PWR-CAB-AC-US", weightLbs: 3.1,
        datasheetPath: "Datasheets/Network/Cisco/nb-06-cat9300-swit-ser-cte-en.pdf",
        image: "assets/images/products/ruckus_rps_poe.webp"
    },
  "PWR-C1-1900WAC-P-M": { sku: "PWR-C1-1900WAC-P-M", name: "Cisco Catalyst 1900W AC Power Supply (Catalyst 9300-M / 9300X-M, C21)", vendor: "Cisco", compatibleVendors: ["Cisco", "Meraki"], msrp: 1650, category: "internal_psu", wattage: 1900, poeBudgetContribution: 1440, requiresHighAmpCord: "C9K-PWR-CAB-AC-US", weightLbs: 3.1,
        datasheetPath: "Datasheets/Network/Cisco/Cisco Catalyst Cloud Managed Accessories Datasheet.pdf",
        image: "assets/images/products/ruckus_rps_poe.webp"
    },
  "PWR-C1-1900WAC-P-M-O": { sku: "PWR-C1-1900WAC-P-M-O", name: "Cisco Catalyst 1900W AC Primary PSU Factory Upgrade (-O, C9300-M / C9300X-M)", vendor: "Cisco", compatibleVendors: ["Cisco", "Meraki"], msrp: 800, fullMsrp: 1650, isPrimaryUpgradeOption: true, category: "internal_psu", wattage: 1900, poeBudgetContribution: 1440, requiresHighAmpCord: "C9K-PWR-CAB-AC-US", weightLbs: 3.1,
        datasheetPath: "Datasheets/Network/Cisco/Cisco Catalyst Cloud Managed Accessories Datasheet.pdf",
        image: "assets/images/products/ruckus_rps_poe.webp"
    },
  "PWR-C1-1100WAC-P": { sku: "PWR-C1-1100WAC-P", name: "Cisco 1100W AC Platinum PSU (Catalyst 9300 / 9300L / 9300X)", vendor: "Cisco", compatibleVendors: ["Cisco", "Meraki"], msrp: 1200, category: "internal_psu", wattage: 1100, poeBudgetContribution: 822, weightLbs: 3.1,
        datasheetPath: "Datasheets/Network/Cisco/Cisco Catalyst Cloud Managed Accessories Datasheet.pdf",
        image: "assets/images/products/ruckus_rps_poe.webp"
    },
  "PWR-C1-1100WAC-P-O": { sku: "PWR-C1-1100WAC-P-O", name: "Cisco 1100W AC Primary PSU Factory Upgrade Option (-O, Catalyst 9300 / 9300L)", vendor: "Cisco", compatibleVendors: ["Cisco", "Meraki"], msrp: 350, fullMsrp: 1200, isPrimaryUpgradeOption: true, category: "internal_psu", wattage: 1100, poeBudgetContribution: 822, weightLbs: 3.1,
        datasheetPath: "Datasheets/Network/Cisco/nb-06-cat9300-swit-ser-cte-en.pdf",
        image: "assets/images/products/ruckus_rps_poe.webp"
    },
  "PWR-C1-1100WAC-P-M": { sku: "PWR-C1-1100WAC-P-M", name: "Cisco Catalyst 1100W AC Power Supply (C9300-M / C9300L-M / C9300X-M / MS390)", vendor: "Cisco", compatibleVendors: ["Cisco", "Meraki"], msrp: 1250, category: "internal_psu", wattage: 1100, poeBudgetContribution: 822, weightLbs: 3.1,
        datasheetPath: "Datasheets/Network/Cisco/Cisco Catalyst Cloud Managed Accessories Datasheet.pdf",
        image: "assets/images/products/ruckus_rps_poe.webp"
    },
  "PWR-C1-1100WAC-P-M-O": { sku: "PWR-C1-1100WAC-P-M-O", name: "Cisco Catalyst 1100W AC Primary PSU Factory Upgrade (-O, C9300-M / C9300L-M)", vendor: "Cisco", compatibleVendors: ["Cisco", "Meraki"], msrp: 400, fullMsrp: 1250, isPrimaryUpgradeOption: true, category: "internal_psu", wattage: 1100, poeBudgetContribution: 822, weightLbs: 3.1,
        datasheetPath: "Datasheets/Network/Cisco/Cisco Catalyst 9300-M Datasheet.pdf",
        image: "assets/images/products/ruckus_rps_poe.webp"
    },
  "MA-PWR-C1-1100WAC": { sku: "MA-PWR-1100WAC", name: "Meraki MS390 1100W Modular AC Power Supply", vendor: "Meraki", compatibleVendors: ["Meraki", "Cisco"], msrp: 1200, category: "internal_psu", wattage: 1100, poeBudgetContribution: 800, weightLbs: 3.1,
        datasheetPath: "Datasheets/Network/Cisco/Cisco Meraki MS Accessories Datasheet.pdf",
        image: "assets/images/products/ruckus_rps_poe.webp"
    },
  "MA-PWR-1100WAC": { sku: "MA-PWR-1100WAC", name: "Meraki MS390 1100W Modular AC Power Supply", vendor: "Meraki", compatibleVendors: ["Meraki", "Cisco"], msrp: 1200, category: "internal_psu", wattage: 1100, poeBudgetContribution: 800, weightLbs: 3.1,
        datasheetPath: "Datasheets/Network/Cisco/Cisco Meraki MS Accessories Datasheet.pdf",
        image: "assets/images/products/ruckus_rps_poe.webp"
    },
  "PWR-C1-715WAC-P": { sku: "PWR-C1-715WAC-P", name: "Cisco 715W AC Platinum PSU (Catalyst 9300)", vendor: "Cisco", msrp: 850, category: "internal_psu", wattage: 715, poeBudgetContribution: 437, weightLbs: 2.8,
        datasheetPath: "Datasheets/Network/Cisco/Cisco Catalyst Cloud Managed Accessories Datasheet.pdf",
        image: "assets/images/products/ruckus_rps_poe.webp"
    },
  "PWR-C1-715WAC-P-M": { sku: "PWR-C1-715WAC-P-M", name: "Cisco Meraki 715W AC Secondary PSU (C9300L / MS390)", vendor: "Cisco", compatibleVendors: ["Cisco", "Meraki"], msrp: 850, category: "internal_psu", wattage: 715, poeBudgetContribution: 437, weightLbs: 2.8,
        datasheetPath: "Datasheets/Network/Cisco/Cisco Catalyst Cloud Managed Accessories Datasheet.pdf",
        image: "assets/images/products/ruckus_rps_poe.webp"
    },
  "MA-PWR-715WAC": { sku: "MA-PWR-715WAC", name: "Meraki MS390 715W Modular AC Power Supply", vendor: "Meraki", compatibleVendors: ["Meraki", "Cisco"], msrp: 850, category: "internal_psu", wattage: 715, poeBudgetContribution: 437, weightLbs: 2.8,
        datasheetPath: "Datasheets/Network/Cisco/Cisco Meraki MS Accessories Datasheet.pdf",
        image: "assets/images/products/ruckus_rps_poe.webp"
    },
  "PWR-C1-350WAC-P": { sku: "PWR-C1-350WAC-P", name: "Cisco 350W AC Platinum PSU (Catalyst 9300 Data)", vendor: "Cisco", msrp: 550, category: "internal_psu", wattage: 350, poeBudgetContribution: 0, weightLbs: 2.6,
        datasheetPath: "Datasheets/Network/Cisco/Cisco Catalyst Cloud Managed Accessories Datasheet.pdf",
        image: "assets/images/products/ruckus_rps_ac.webp"
    },
  "PWR-C1-350WAC-P-M": { sku: "PWR-C1-350WAC-P-M", name: "Cisco Meraki 350W AC Secondary PSU (C9300-M Data)", vendor: "Cisco", compatibleVendors: ["Cisco", "Meraki"], msrp: 575, category: "internal_psu", wattage: 350, poeBudgetContribution: 0, weightLbs: 2.6,
        datasheetPath: "Datasheets/Network/Cisco/Cisco Catalyst Cloud Managed Accessories Datasheet.pdf",
        image: "assets/images/products/ruckus_rps_ac.webp"
    },
  "MA-PWR-350WAC": { sku: "MA-PWR-350WAC", name: "Meraki MS390 350W Modular AC Power Supply", vendor: "Meraki", compatibleVendors: ["Meraki", "Cisco"], msrp: 550, category: "internal_psu", wattage: 350, poeBudgetContribution: 0, weightLbs: 2.6,
        datasheetPath: "Datasheets/Network/Cisco/Cisco Meraki MS Accessories Datasheet.pdf",
        image: "assets/images/products/ruckus_rps_ac.webp"
    },
  "MA-PWR-250WAC": { sku: "MA-PWR-250WAC", name: "Meraki 250W Modular AC Power Supply (MS250 / MS350 Data)", vendor: "Meraki", compatibleVendors: ["Meraki", "Cisco"], msrp: 450, category: "internal_psu", wattage: 250, poeBudgetContribution: 0, weightLbs: 2.4,
        datasheetPath: "Datasheets/Network/Cisco/Cisco Meraki MS Accessories Datasheet.pdf",
        image: "assets/images/products/ruckus_rps_ac.webp"
    },
  "MA-PWR-640WAC": { sku: "MA-PWR-640WAC", name: "Meraki 640W Modular AC PoE+ Power Supply (MS250 / MS350 LP)", vendor: "Meraki", compatibleVendors: ["Meraki", "Cisco"], msrp: 750, category: "internal_psu", wattage: 640, poeBudgetContribution: 370, weightLbs: 2.7,
        datasheetPath: "Datasheets/Network/Cisco/Cisco Meraki MS Accessories Datasheet.pdf",
        image: "assets/images/products/ruckus_rps_poe.webp"
    },
  "MA-PWR-1025WAC": { sku: "MA-PWR-1025WAC", name: "Meraki 1025W Modular AC PoE+ Power Supply (MS250 / MS350 FP / MS355)", vendor: "Meraki", compatibleVendors: ["Meraki", "Cisco"], msrp: 1150, category: "internal_psu", wattage: 1025, poeBudgetContribution: 740, weightLbs: 3.0,
        datasheetPath: "Datasheets/Network/Cisco/Cisco Meraki MS Accessories Datasheet.pdf",
        image: "assets/images/products/ruckus_rps_poe.webp"
    },
  "PWR-MS320-1025WAC": { sku: "PWR-MS320-1025WAC", name: "Meraki 1025W Hot-Swappable AC Power Supply (MS320-48 / MS350-48)", vendor: "Meraki", msrp: 1150, category: "internal_psu", wattage: 1025, poeBudgetContribution: 740, weightLbs: 3.0,
        datasheetPath: "Datasheets/Network/Cisco/Cisco Meraki MS Accessories Datasheet.pdf",
        image: "assets/images/products/ruckus_rps_poe.webp"
    },
  "MA-PWR-150WAC-ADP": { sku: "MA-PWR-150WAC-ADP", name: "Meraki 150W External AC Power Adapter (MS130-8X)", vendor: "Meraki", msrp: 165, category: "external_brick", wattage: 150, poeBudgetContribution: 120, weightLbs: 1.4,
        datasheetPath: "Datasheets/Network/Cisco/Cisco Meraki MS Accessories Datasheet.pdf",
        image: "assets/images/products/unifi_uacc_adapter_210w.webp"
    },
  "MA-PWR-300WAC-ADP": { sku: "MA-PWR-300WAC-ADP", name: "Meraki 300W External AC Power Adapter (MS130-12X)", vendor: "Meraki", msrp: 275, category: "external_brick", wattage: 300, poeBudgetContribution: 240, weightLbs: 1.9,
        datasheetPath: "Datasheets/Network/Cisco/Cisco Meraki MS Accessories Datasheet.pdf",
        image: "assets/images/products/unifi_uacc_adapter_210w.webp"
    },
  "MA-PWR-300W-INDADP": { sku: "MA-PWR-300W-INDADP", name: "Meraki 300W Ruggedized Industrial Power Adapter (MS130R-8P)", vendor: "Meraki", msrp: 345, category: "external_brick", wattage: 300, poeBudgetContribution: 240, weightLbs: 2.2,
        datasheetPath: "Datasheets/Network/Cisco/Cisco Meraki MS Accessories Datasheet.pdf",
        image: "assets/images/products/unifi_uacc_adapter_210w.webp"
    },
  "PWR-C5-600WAC": { sku: "PWR-C5-600WAC", name: "Cisco Catalyst 9200L 600W AC Secondary Power Supply", vendor: "Cisco", msrp: 695, category: "internal_psu", wattage: 600, poeBudgetContribution: 370, weightLbs: 2.4,
        datasheetPath: "Datasheets/Network/Cisco/Cisco Catalyst 9200L-M Datasheet.pdf",
        image: "assets/images/products/ruckus_rps_poe.webp"
    },
  "PWR-C5-600WAC-M": { sku: "PWR-C5-600WAC-M", name: "Cisco Meraki C9200L 600W AC Secondary Power Supply", vendor: "Cisco", compatibleVendors: ["Cisco", "Meraki"], msrp: 695, category: "internal_psu", wattage: 600, poeBudgetContribution: 370, weightLbs: 2.4,
        datasheetPath: "Datasheets/Network/Cisco/Cisco Catalyst 9200L-M Datasheet.pdf",
        image: "assets/images/products/ruckus_rps_poe.webp"
    },
  "PWR-C5-1KWAC": { sku: "PWR-C5-1KWAC", name: "Cisco Catalyst 9200L 1000W AC Secondary Power Supply", vendor: "Cisco", msrp: 1095, category: "internal_psu", wattage: 1000, poeBudgetContribution: 740, weightLbs: 2.6,
        datasheetPath: "Datasheets/Network/Cisco/Cisco Catalyst 9200L-M Datasheet.pdf",
        image: "assets/images/products/ruckus_rps_poe.webp"
    },
  "PWR-C5-1KWAC-M": { sku: "PWR-C5-1KWAC-M", name: "Cisco Meraki C9200L 1000W AC Secondary Power Supply", vendor: "Cisco", compatibleVendors: ["Cisco", "Meraki"], msrp: 1095, category: "internal_psu", wattage: 1000, poeBudgetContribution: 740, weightLbs: 2.6,
        datasheetPath: "Datasheets/Network/Cisco/Cisco Catalyst 9200L-M Datasheet.pdf",
        image: "assets/images/products/ruckus_rps_poe.webp"
    },
  "PWR-C1-715WDC": { sku: "PWR-C1-715WDC", name: "Cisco 715W DC Power Supply (Catalyst 9300 -48VDC)", vendor: "Cisco", msrp: 1100, category: "internal_psu", wattage: 715, poeBudgetContribution: 437, weightLbs: 2.8,
        datasheetPath: "Datasheets/Network/Cisco/nb-06-cat9300-swit-ser-cte-en.pdf",
        image: "assets/images/products/juniper_jpsu_dc.webp"
    },
  "PWR-C1-1100WDC": { sku: "PWR-C1-1100WDC", name: "Cisco 1100W DC Power Supply (Catalyst 9300 -48VDC)", vendor: "Cisco", msrp: 1450, category: "internal_psu", wattage: 1100, poeBudgetContribution: 800, weightLbs: 3.1,
        datasheetPath: "Datasheets/Network/Cisco/nb-06-cat9300-swit-ser-cte-en.pdf",
        image: "assets/images/products/juniper_jpsu_dc.webp"
    },
  "C9K-PWR-CAB-AC-US": { sku: "C9K-PWR-CAB-AC-US", name: "Cisco High-Amperage C21 AC Power Cord (NEMA 5-20P)", vendor: "Cisco", msrp: 65, category: "power_cord", wattage: 0, poeBudgetContribution: 0, weightLbs: 0.8,
        datasheetPath: "Datasheets/Network/Cisco/Cisco Catalyst Cloud Managed Accessories Datasheet.pdf",
        image: "assets/images/products/unifi_usp_cable.webp"
    },
  "C9K-PWR-CAB-AC-BL": { sku: "C9K-PWR-CAB-AC-BL", name: "Cisco High-Amperage C20-to-C21 Jumper Cord (Rack PDU)", vendor: "Cisco", msrp: 75, category: "power_cord", wattage: 0, poeBudgetContribution: 0, weightLbs: 0.8,
        datasheetPath: "Datasheets/Network/Cisco/Cisco Catalyst Cloud Managed Accessories Datasheet.pdf",
        image: "assets/images/products/unifi_usp_cable.webp"
    },

  // Juniper Networks Modular Power Supplies (AC & DC)
  "JPSU-2000-C-AC-AFO": { sku: "JPSU-2000-C-AC-AFO", name: "Juniper 2000W AC Platinum PSU (EX4400 High PoE)", vendor: "Juniper", msrp: 1850, category: "internal_psu", wattage: 2000, poeBudgetContribution: 1800, weightLbs: 2.4,
        datasheetPath: "Datasheets/Network/Juniper/ex4400-hardware-guide.pdf",
        image: "assets/images/products/juniper_jpsu_ac.webp"
    },
  "JPSU-1600-C-AC-AFO": { sku: "JPSU-1600-C-AC-AFO", name: "Juniper 1600W AC Redundant PSU (EX4400-48P/48MP PoE++)", vendor: "Juniper", msrp: 1450, category: "internal_psu", wattage: 1600, poeBudgetContribution: 1310, weightLbs: 2.3,
        datasheetPath: "Datasheets/Network/Juniper/ex4400-hardware-guide.pdf",
        image: "assets/images/products/juniper_jpsu_ac.webp"
    },
  "JPSU-1050-C-AC-AFO": { sku: "JPSU-1050-C-AC-AFO", name: "Juniper 1050W AC Redundant PSU (EX4400-24P/24MP PoE++)", vendor: "Juniper", msrp: 1050, category: "internal_psu", wattage: 1050, poeBudgetContribution: 783, weightLbs: 2.2,
        datasheetPath: "Datasheets/Network/Juniper/ex4400-hardware-guide.pdf",
        image: "assets/images/products/juniper_jpsu_ac.webp"
    },
  "JPSU-920-AC-AFO": { sku: "JPSU-920-AC-AFO", name: "Juniper 920W AC Redundant PSU Front-to-Back (EX4100-24P/48P)", vendor: "Juniper", msrp: 950, category: "internal_psu", wattage: 920, poeBudgetContribution: 740, weightLbs: 2.2,
        datasheetPath: "Datasheets/Network/Juniper/ex4100-hardware-guide.pdf",
        image: "assets/images/products/juniper_jpsu_ac.webp"
    },
  "JPSU-920-AC-AFI": { sku: "JPSU-920-AC-AFI", name: "Juniper 920W AC Redundant PSU Back-to-Front (EX4400)", vendor: "Juniper", msrp: 950, category: "internal_psu", wattage: 920, poeBudgetContribution: 740, weightLbs: 2.2,
        datasheetPath: "Datasheets/Network/Juniper/ex4400-hardware-guide.pdf",
        image: "assets/images/products/juniper_jpsu_ac.webp"
    },
  "JPSU-600-AC-AFO": { sku: "JPSU-600-AC-AFO", name: "Juniper 600W AC Redundant PSU (EX3400-24P)", vendor: "Juniper", msrp: 650, category: "internal_psu", wattage: 600, poeBudgetContribution: 370, weightLbs: 2.0,
        datasheetPath: "Datasheets/Network/Juniper/ex3400-hardware-guide.pdf",
        image: "assets/images/products/juniper_jpsu_ac.webp"
    },
  "JPSU-550-C-AC-AFO": { sku: "JPSU-550-C-AC-AFO", name: "Juniper 550W AC Redundant PSU (EX4400 Data AFO)", vendor: "Juniper", msrp: 650, category: "internal_psu", wattage: 550, poeBudgetContribution: 0, weightLbs: 2.0,
        datasheetPath: "Datasheets/Network/Juniper/ex4400-hardware-guide.pdf",
        image: "assets/images/products/juniper_jpsu_ac.webp"
    },
  "JPSU-550-C-AC-AFI": { sku: "JPSU-550-C-AC-AFI", name: "Juniper 550W AC Redundant PSU (EX4400 Data AFI)", vendor: "Juniper", msrp: 650, category: "internal_psu", wattage: 550, poeBudgetContribution: 0, weightLbs: 2.0,
        datasheetPath: "Datasheets/Network/Juniper/ex4400-hardware-guide.pdf",
        image: "assets/images/products/juniper_jpsu_ac.webp"
    },
  "JPSU-150-AC-AFO": { sku: "JPSU-150-AC-AFO", name: "Juniper 150W AC Redundant PSU (EX4100/EX3400 Data)", vendor: "Juniper", msrp: 350, category: "internal_psu", wattage: 150, poeBudgetContribution: 0, weightLbs: 1.8,
        datasheetPath: "Datasheets/Network/Juniper/ex4100-hardware-guide.pdf",
        image: "assets/images/products/juniper_jpsu_ac.webp"
    },
  "JPSU-350-AC-AFO": { sku: "JPSU-350-AC-AFO", name: "Juniper 350W AC Redundant PSU (EX4300 Data AFO)", vendor: "Juniper", msrp: 450, category: "internal_psu", wattage: 350, poeBudgetContribution: 0, weightLbs: 2.0,
        datasheetPath: "Datasheets/Network/Juniper/ex4300-hardware-guide.pdf",
        image: "assets/images/products/juniper_jpsu_ac.webp"
    },
  "JPSU-350-AC-AFI": { sku: "JPSU-350-AC-AFI", name: "Juniper 350W AC Redundant PSU (EX4300 Data AFI)", vendor: "Juniper", msrp: 450, category: "internal_psu", wattage: 350, poeBudgetContribution: 0, weightLbs: 2.0,
        datasheetPath: "Datasheets/Network/Juniper/ex4300-hardware-guide.pdf",
        image: "assets/images/products/juniper_jpsu_ac.webp"
    },
  "JPSU-715-AC-AFO": { sku: "JPSU-715-AC-AFO", name: "Juniper 715W AC Redundant PSU (EX4300-24P AFO)", vendor: "Juniper", msrp: 750, category: "internal_psu", wattage: 715, poeBudgetContribution: 565, weightLbs: 2.2,
        datasheetPath: "Datasheets/Network/Juniper/ex4300-hardware-guide.pdf",
        image: "assets/images/products/juniper_jpsu_ac.webp"
    },
  "JPSU-715-AC-AFI": { sku: "JPSU-715-AC-AFI", name: "Juniper 715W AC Redundant PSU (EX4300-24P AFI)", vendor: "Juniper", msrp: 750, category: "internal_psu", wattage: 715, poeBudgetContribution: 565, weightLbs: 2.2,
        datasheetPath: "Datasheets/Network/Juniper/ex4300-hardware-guide.pdf",
        image: "assets/images/products/juniper_jpsu_ac.webp"
    },
  "JPSU-1100-AC-AFO": { sku: "JPSU-1100-AC-AFO", name: "Juniper 1100W AC Redundant PSU (EX4300-48P AFO)", vendor: "Juniper", msrp: 1100, category: "internal_psu", wattage: 1100, poeBudgetContribution: 950, weightLbs: 2.5,
        datasheetPath: "Datasheets/Network/Juniper/ex4300-hardware-guide.pdf",
        image: "assets/images/products/juniper_jpsu_ac.webp"
    },
  "JPSU-1100-AC-AFI": { sku: "JPSU-1100-AC-AFI", name: "Juniper 1100W AC Redundant PSU (EX4300-48P AFI)", vendor: "Juniper", msrp: 1100, category: "internal_psu", wattage: 1100, poeBudgetContribution: 950, weightLbs: 2.5,
        datasheetPath: "Datasheets/Network/Juniper/ex4300-hardware-guide.pdf",
        image: "assets/images/products/juniper_jpsu_ac.webp"
    },
  "JPSU-550-C-DC-AFO": { sku: "JPSU-550-C-DC-AFO", name: "Juniper 550W DC Redundant PSU (EX4400 -48VDC)", vendor: "Juniper", msrp: 850, category: "internal_psu", wattage: 550, poeBudgetContribution: 0, weightLbs: 2.0,
        datasheetPath: "Datasheets/Network/Juniper/ex4400-hardware-guide.pdf",
        image: "assets/images/products/juniper_jpsu_dc.webp"
    },
  "JPSU-650-AC-AFO": { sku: "JPSU-650-AC-AFO", name: "Juniper 650W AC Redundant PSU Front-to-Back Airflow (EX4600/4650, QFX5110/5120)", vendor: "Juniper", msrp: 750, category: "internal_psu", wattage: 650, poeBudgetContribution: 0, weightLbs: 2.4,
        datasheetPath: "Datasheets/Network/Juniper/ex4600-hardware-guide.pdf",
        image: "assets/images/products/juniper_jpsu_ac.webp"
    },
  "JPSU-650W-AC-AFO": { sku: "JPSU-650W-AC-AFO", name: "Juniper 650W AC Redundant PSU Front-to-Back Airflow (EX4600/4650, QFX5110/5120)", vendor: "Juniper", msrp: 750, category: "internal_psu", wattage: 650, poeBudgetContribution: 0, weightLbs: 2.4,
        datasheetPath: "Datasheets/Network/Juniper/ex4600-hardware-guide.pdf",
        image: "assets/images/products/juniper_jpsu_ac.webp"
    },
  "JPSU-650-AC-AFI": { sku: "JPSU-650-AC-AFI", name: "Juniper 650W AC Redundant PSU Back-to-Front Airflow (EX4600/4650, QFX5110/5120)", vendor: "Juniper", msrp: 750, category: "internal_psu", wattage: 650, poeBudgetContribution: 0, weightLbs: 2.4,
        datasheetPath: "Datasheets/Network/Juniper/ex4600-hardware-guide.pdf",
        image: "assets/images/products/juniper_jpsu_ac.webp"
    },
  "JPSU-650W-AC-AFI": { sku: "JPSU-650W-AC-AFI", name: "Juniper 650W AC Redundant PSU Back-to-Front Airflow (EX4600/4650, QFX5110/5120)", vendor: "Juniper", msrp: 750, category: "internal_psu", wattage: 650, poeBudgetContribution: 0, weightLbs: 2.4,
        datasheetPath: "Datasheets/Network/Juniper/ex4600-hardware-guide.pdf",
        image: "assets/images/products/juniper_jpsu_ac.webp"
    },
  "JPSU-850-AC-AFO": { sku: "JPSU-850-AC-AFO", name: "Juniper 850W AC Redundant PSU Front-to-Back Airflow (QFX5200)", vendor: "Juniper", msrp: 950, category: "internal_psu", wattage: 850, poeBudgetContribution: 0, weightLbs: 2.6,
        datasheetPath: "Datasheets/Network/Juniper/qfx5200-hardware-guide.pdf",
        image: "assets/images/products/juniper_jpsu_ac.webp"
    },
  "JPSU-850W-AC-AFO": { sku: "JPSU-850W-AC-AFO", name: "Juniper 850W AC Redundant PSU Front-to-Back Airflow (QFX5200)", vendor: "Juniper", msrp: 950, category: "internal_psu", wattage: 850, poeBudgetContribution: 0, weightLbs: 2.6,
        datasheetPath: "Datasheets/Network/Juniper/qfx5200-hardware-guide.pdf",
        image: "assets/images/products/juniper_jpsu_ac.webp"
    },
  "JPSU-850-AC-AFI": { sku: "JPSU-850-AC-AFI", name: "Juniper 850W AC Redundant PSU Back-to-Front Airflow (QFX5200)", vendor: "Juniper", msrp: 950, category: "internal_psu", wattage: 850, poeBudgetContribution: 0, weightLbs: 2.6,
        datasheetPath: "Datasheets/Network/Juniper/qfx5200-hardware-guide.pdf",
        image: "assets/images/products/juniper_jpsu_ac.webp"
    },
  "JPSU-850W-AC-AFI": { sku: "JPSU-850W-AC-AFI", name: "Juniper 850W AC Redundant PSU Back-to-Front Airflow (QFX5200)", vendor: "Juniper", msrp: 950, category: "internal_psu", wattage: 850, poeBudgetContribution: 0, weightLbs: 2.6,
        datasheetPath: "Datasheets/Network/Juniper/qfx5200-hardware-guide.pdf",
        image: "assets/images/products/juniper_jpsu_ac.webp"
    },
  "JPSU-H-340W-E-AC": { sku: "JPSU-H-340W-E-AC", name: "Juniper 340W External Hardened AC PSU (EX4100-H-12MP)", vendor: "Juniper", msrp: 650, category: "external_brick", wattage: 340, poeBudgetContribution: 240, weightLbs: 3.1,
        datasheetPath: "Datasheets/Network/Juniper/ex4100-h-hardware-guide.pdf",
        image: "assets/images/products/juniper_jpsu_ac.webp"
    },
  "JPSU-H-340W-AC": { sku: "JPSU-H-340W-AC", name: "Juniper 340W Internal Hardened AC PSU (EX4100-H-24MP)", vendor: "Juniper", msrp: 750, category: "internal_hardened", wattage: 340, poeBudgetContribution: 240, weightLbs: 2.8,
        datasheetPath: "Datasheets/Network/Juniper/ex4100-h-hardware-guide.pdf",
        image: "assets/images/products/juniper_jpsu_ac.webp"
    },

  // Ruckus CommScope Modular Power Supplies
  "RPS22-E": { sku: "RPS22-E", name: "Ruckus 1000W/1200W AC Redundant PoE PSU Exhaust (ICX 7550)", vendor: "Ruckus", msrp: 950, category: "internal_psu", wattage: 1200, poeBudgetContribution: 960, weightLbs: 2.5,
        datasheetPath: "Datasheets/Network/Ruckus/RUCKUS ICX 7550 Switch Data Sheet.pdf",
        image: "assets/images/products/ruckus_rps_poe.webp"
    },
  "RPS22-I": { sku: "RPS22-I", name: "Ruckus 1000W/1200W AC Redundant PoE PSU Intake (ICX 7550)", vendor: "Ruckus", msrp: 950, category: "internal_psu", wattage: 1200, poeBudgetContribution: 960, weightLbs: 2.5,
        datasheetPath: "Datasheets/Network/Ruckus/RUCKUS ICX 7550 Switch Data Sheet.pdf",
        image: "assets/images/products/ruckus_rps_poe.webp"
    },
  "RPS21-E": { sku: "RPS21-E", name: "Ruckus 400W AC Redundant Non-PoE PSU Exhaust (ICX 7550)", vendor: "Ruckus", msrp: 550, category: "internal_psu", wattage: 400, poeBudgetContribution: 0, weightLbs: 2.2,
        datasheetPath: "Datasheets/Network/Ruckus/RUCKUS ICX 7550 Switch Data Sheet.pdf",
        image: "assets/images/products/ruckus_rps_ac.webp"
    },
  "RPS21-I": { sku: "RPS21-I", name: "Ruckus 400W AC Redundant Non-PoE PSU Intake (ICX 7550)", vendor: "Ruckus", msrp: 550, category: "internal_psu", wattage: 400, poeBudgetContribution: 0, weightLbs: 2.2,
        datasheetPath: "Datasheets/Network/Ruckus/RUCKUS ICX 7550 Switch Data Sheet.pdf",
        image: "assets/images/products/ruckus_rps_ac.webp"
    },
  "RPS21DC-E": { sku: "RPS21DC-E", name: "Ruckus 400W DC Redundant Non-PoE PSU (ICX 7550 -48VDC)", vendor: "Ruckus", msrp: 750, category: "internal_psu", wattage: 400, poeBudgetContribution: 0, weightLbs: 2.2,
        datasheetPath: "Datasheets/Network/Ruckus/RUCKUS ICX 7550 Switch Data Sheet.pdf",
        image: "assets/images/products/ruckus_rps_ac.webp"
    },
  "RPS20-E": { sku: "RPS20-E", name: "Ruckus 920W AC Redundant PoE Power Supply Exhaust (ICX 7150-48ZP)", vendor: "Ruckus", msrp: 795, category: "internal_psu", wattage: 920, poeBudgetContribution: 740, weightLbs: 2.4, datasheetPath: "Datasheets/Network/Ruckus/RUCKUS ICX 7150 Switch Data Sheet.pdf", image: "assets/images/products/ruckus_rps_poe.webp" },
  "RPS24-E": { sku: "RPS24-E", name: "Ruckus 1200W AC Redundant PoE++ Power Supply Exhaust (ICX 8200-24XP2 / 48NP2)", vendor: "Ruckus", msrp: 950, category: "internal_psu", wattage: 1200, poeBudgetContribution: 950, weightLbs: 2.6, datasheetPath: "Datasheets/Network/Ruckus/RUCKUS ICX 8200 Data Sheet.pdf", image: "assets/images/products/ruckus_rps_poe.webp" },
  "RPS23-E": { sku: "RPS23-E", name: "Ruckus 1000W AC Redundant PSU (ICX 7650 / 8200)", vendor: "Ruckus", msrp: 850, category: "internal_psu", wattage: 1000, poeBudgetContribution: 740, weightLbs: 2.5,
        datasheetPath: "Datasheets/Network/Ruckus/RUCKUS ICX 8200 Data Sheet.pdf",
        image: "assets/images/products/ruckus_rps_poe.webp"
    },
  "RPS19-E": { sku: "RPS19-E", name: "Ruckus 920W/650W AC Redundant Power Supply Exhaust (ICX 7150-48ZP / 7850)", vendor: "Ruckus", msrp: 795, category: "internal_psu", wattage: 920, poeBudgetContribution: 740, weightLbs: 2.4,
        datasheetPath: "Datasheets/Network/Ruckus/RUCKUS ICX 7150 Switch Data Sheet.pdf",
        image: "assets/images/products/ruckus_rps_poe.webp"
    },
  "RPS19-I": { sku: "RPS19-I", name: "Ruckus 920W/650W AC Redundant Power Supply Intake (ICX 7150-48ZP / 7850)", vendor: "Ruckus", msrp: 795, category: "internal_psu", wattage: 920, poeBudgetContribution: 740, weightLbs: 2.4,
        datasheetPath: "Datasheets/Network/Ruckus/RUCKUS ICX 7150 Switch Data Sheet.pdf",
        image: "assets/images/products/ruckus_rps_poe.webp"
    },
  "RPS9+": { sku: "RPS9+", name: "Ruckus 500W AC Redundant Power Supply (ICX 7750)", vendor: "Ruckus", msrp: 695, category: "internal_psu", wattage: 500, poeBudgetContribution: 0, weightLbs: 2.4,
        datasheetPath: "Datasheets/Network/Ruckus/RUCKUS ICX Switch Family Data Sheet.pdf",
        image: "assets/images/products/ruckus_rps_ac.webp"
    },
  "RPS9E": { sku: "RPS9E", name: "Ruckus 500W AC Redundant Power Supply Exhaust (ICX 7750)", vendor: "Ruckus", msrp: 695, category: "internal_psu", wattage: 500, poeBudgetContribution: 0, weightLbs: 2.4,
        datasheetPath: "Datasheets/Network/Ruckus/RUCKUS ICX Switch Family Data Sheet.pdf",
        image: "assets/images/products/ruckus_rps_ac.webp"
    },
  "RPS9I": { sku: "RPS9I", name: "Ruckus 500W AC Redundant Power Supply Intake (ICX 7750)", vendor: "Ruckus", msrp: 695, category: "internal_psu", wattage: 500, poeBudgetContribution: 0, weightLbs: 2.4,
        datasheetPath: "Datasheets/Network/Ruckus/RUCKUS ICX Switch Family Data Sheet.pdf",
        image: "assets/images/products/ruckus_rps_ac.webp"
    },
  "RPS16": { sku: "RPS16", name: "Ruckus 1000W AC Redundant PoE Power Supply (ICX 7450 / 7650)", vendor: "Ruckus", msrp: 850, category: "internal_psu", wattage: 1000, poeBudgetContribution: 740, weightLbs: 2.5,
        datasheetPath: "Datasheets/Network/Ruckus/RUCKUS ICX 7450 Switch Data Sheet.pdf",
        image: "assets/images/products/ruckus_rps_poe.webp"
    },
  "RPS16-E": { sku: "RPS16-E", name: "Ruckus 1000W AC Redundant PoE PSU Exhaust (ICX 7450 / 7650)", vendor: "Ruckus", msrp: 850, category: "internal_psu", wattage: 1000, poeBudgetContribution: 740, weightLbs: 2.5,
        datasheetPath: "Datasheets/Network/Ruckus/RUCKUS ICX 7450 Switch Data Sheet.pdf",
        image: "assets/images/products/ruckus_rps_poe.webp"
    },
  "RPS16-I": { sku: "RPS16-I", name: "Ruckus 1000W AC Redundant PoE PSU Intake (ICX 7450 / 7650)", vendor: "Ruckus", msrp: 850, category: "internal_psu", wattage: 1000, poeBudgetContribution: 740, weightLbs: 2.5,
        datasheetPath: "Datasheets/Network/Ruckus/RUCKUS ICX 7450 Switch Data Sheet.pdf",
        image: "assets/images/products/ruckus_rps_poe.webp"
    },
  "RPS15": { sku: "RPS15", name: "Ruckus 250W AC Redundant Non-PoE PSU (ICX 7450 / 7650)", vendor: "Ruckus", msrp: 450, category: "internal_psu", wattage: 250, poeBudgetContribution: 0, weightLbs: 2.1,
        datasheetPath: "Datasheets/Network/Ruckus/RUCKUS ICX 7450 Switch Data Sheet.pdf",
        image: "assets/images/products/ruckus_rps_ac.webp"
    },
  "RPS15-E": { sku: "RPS15-E", name: "Ruckus 250W AC Redundant Non-PoE PSU Exhaust (ICX 7450 / 7650)", vendor: "Ruckus", msrp: 450, category: "internal_psu", wattage: 250, poeBudgetContribution: 0, weightLbs: 2.1,
        datasheetPath: "Datasheets/Network/Ruckus/RUCKUS ICX 7450 Switch Data Sheet.pdf",
        image: "assets/images/products/ruckus_rps_ac.webp"
    },
  "RPS16DC": { sku: "RPS16DC", name: "Ruckus 510W DC Redundant PoE PSU (ICX 7450 / 7650 -48VDC)", vendor: "Ruckus", msrp: 950, category: "internal_psu", wattage: 510, poeBudgetContribution: 390, weightLbs: 2.4,
        datasheetPath: "Datasheets/Network/Ruckus/RUCKUS ICX 7450 Switch Data Sheet.pdf",
        image: "assets/images/products/ruckus_rps_poe.webp"
    },
  "RPS16DC-E": { sku: "RPS16DC-E", name: "Ruckus 510W DC Redundant PoE PSU Exhaust (ICX 7450 / 7650 -48VDC)", vendor: "Ruckus", msrp: 950, category: "internal_psu", wattage: 510, poeBudgetContribution: 390, weightLbs: 2.4,
        datasheetPath: "Datasheets/Network/Ruckus/RUCKUS ICX 7450 Switch Data Sheet.pdf",
        image: "assets/images/products/ruckus_rps_poe.webp"
    },

  // Hot-Swappable Cooling Fan Modules (Cisco, Juniper, Ruckus, UniFi)
  "C9350-FAN-I": { sku: "C9350-FAN-I", name: "Cisco C9350 Hot-Swappable Type-I Fan Unit (Spare)", vendor: "Cisco", msrp: 110, category: "fan_module", wattage: 5, poeBudgetContribution: 0, weightLbs: 0.4,
        datasheetPath: "Datasheets/Network/Cisco/c9350-series-smart-switches-ds.pdf",
        image: "assets/images/products/cisco-c9350-fan-i.webp"
    },
  "FAN-T2": { sku: "FAN-T2", name: "Cisco Catalyst 9300 Hot-Swap Fan Module (Spare)", vendor: "Cisco", msrp: 95, category: "fan_module", wattage: 5, poeBudgetContribution: 0, weightLbs: 0.4,
        datasheetPath: "Datasheets/Network/Cisco/nb-06-cat9300-swit-ser-cte-en.pdf",
        image: "assets/images/products/unifi_uacc_fan_4020.webp"
    },
  "FAN-T2-M": { sku: "FAN-T2-M", name: "Cisco Catalyst / Meraki System Fan Module (C9300-M / C9300L-M / C9300X-M / MS390)", vendor: "Cisco", compatibleVendors: ["Cisco", "Meraki"], msrp: 95, category: "fan_module", wattage: 5, poeBudgetContribution: 0, weightLbs: 0.4,
        datasheetPath: "Datasheets/Network/Cisco/Cisco Catalyst Cloud Managed Accessories Datasheet.pdf",
        image: "assets/images/products/unifi_uacc_fan_4020.webp"
    },
  "MA-FAN-16K": { sku: "MA-FAN-16K", name: "Meraki 16K RPM Front-to-Back System Cooling Fan (MS410-16)", vendor: "Meraki", msrp: 115, category: "fan_module", wattage: 5, poeBudgetContribution: 0, weightLbs: 0.4,
        datasheetPath: "Datasheets/Network/Cisco/Cisco Meraki MS Accessories Datasheet.pdf",
        image: "assets/images/products/unifi_uacc_fan_4020.webp"
    },
  "EX4400-FAN-AFO": { sku: "EX4400-FAN-AFO", name: "Juniper EX4400 Hot-Swap Fan Tray (Front-to-Back Airflow)", vendor: "Juniper", msrp: 120, category: "fan_module", wattage: 5, poeBudgetContribution: 0, weightLbs: 0.5,
        datasheetPath: "Datasheets/Network/Juniper/ex4400-hardware-guide.pdf",
        image: "assets/images/products/juniper_ex_fan.webp"
    },
  "EX4400-FAN-AFI": { sku: "EX4400-FAN-AFI", name: "Juniper EX4400 Hot-Swap Fan Tray (Back-to-Front Airflow)", vendor: "Juniper", msrp: 120, category: "fan_module", wattage: 5, poeBudgetContribution: 0, weightLbs: 0.5,
        datasheetPath: "Datasheets/Network/Juniper/ex4400-hardware-guide.pdf",
        image: "assets/images/products/juniper_ex_fan.webp"
    },
  "EX4300-FAN": { sku: "EX4300-FAN", name: "Juniper EX4300 Hot-Swap Fan Module (Front-to-Back Airflow)", vendor: "Juniper", msrp: 95, category: "fan_module", wattage: 5, poeBudgetContribution: 0, weightLbs: 0.4,
        datasheetPath: "Datasheets/Network/Juniper/ex4300-hardware-guide.pdf",
        image: "assets/images/products/juniper_ex_fan.webp"
    },
  "EX4300-FAN-AFI": { sku: "EX4300-FAN-AFI", name: "Juniper EX4300 Hot-Swap Fan Module (Back-to-Front Airflow)", vendor: "Juniper", msrp: 95, category: "fan_module", wattage: 5, poeBudgetContribution: 0, weightLbs: 0.4,
        datasheetPath: "Datasheets/Network/Juniper/ex4300-hardware-guide.pdf",
        image: "assets/images/products/juniper_ex_fan.webp"
    },
  "ICX-FAN12-E": { sku: "ICX-FAN12-E", name: "Ruckus ICX 7550/7650/7850 Fan Tray Exhaust (Front-to-Back)", vendor: "Ruckus", msrp: 125, category: "fan_module", wattage: 5, poeBudgetContribution: 0, weightLbs: 0.5,
        datasheetPath: "Datasheets/Network/Ruckus/RUCKUS ICX 7550 Switch Data Sheet.pdf",
        image: "assets/images/products/unifi_uacc_fan_4020.webp"
    },
  "ICX-FAN12-I": { sku: "ICX-FAN12-I", name: "Ruckus ICX 7550/7650/7850 Fan Tray Intake (Back-to-Front)", vendor: "Ruckus", msrp: 125, category: "fan_module", wattage: 5, poeBudgetContribution: 0, weightLbs: 0.5,
        datasheetPath: "Datasheets/Network/Ruckus/RUCKUS ICX 7550 Switch Data Sheet.pdf",
        image: "assets/images/products/unifi_uacc_fan_4020.webp"
    },
  "ICX-FAN10-E": { sku: "ICX-FAN10-E", name: "Ruckus ICX 7450 Hot-Swap Fan Tray Exhaust (Front-to-Back)", vendor: "Ruckus", msrp: 95, category: "fan_module", wattage: 5, poeBudgetContribution: 0, weightLbs: 0.4,
        datasheetPath: "Datasheets/Network/Ruckus/RUCKUS ICX 7450 Switch Data Sheet.pdf",
        image: "assets/images/products/unifi_uacc_fan_4020.webp"
    },
  "ICX-FAN10-I": { sku: "ICX-FAN10-I", name: "Ruckus ICX 7450 Hot-Swap Fan Tray Intake (Back-to-Front)", vendor: "Ruckus", msrp: 95, category: "fan_module", wattage: 5, poeBudgetContribution: 0, weightLbs: 0.4,
        datasheetPath: "Datasheets/Network/Ruckus/RUCKUS ICX 7450 Switch Data Sheet.pdf",
        image: "assets/images/products/unifi_uacc_fan_4020.webp"
    },
  "UACC-Fan-4020": { sku: "UACC-Fan-4020", name: "UniFi Hot-Swappable Fan Module (40x20mm)", vendor: "UniFi", msrp: 49, category: "fan_module", wattage: 2, poeBudgetContribution: 0, weightLbs: 0.2,
        datasheetPath: "Datasheets/Network/Ubiquiti/UniFi Enterprise Campus 48S PoE - Tech Specs - Accessories.pdf",
        image: "assets/images/products/unifi_uacc_fan_4020.webp"
    },

  // Allied Telesis Modular Power
  "AT-PWR100-AC": { sku: "AT-PWR100-AC", name: "Allied Telesis 100W Hot-Swap AC System Power Supply (x530 Fiber Series)", vendor: "Allied Telesis", msrp: 340, category: "internal_psu", wattage: 100, poeBudgetContribution: 0, weightLbs: 1.8,
        datasheetPath: "Datasheets/Network/Allied Telesis/ati-x530series-ds.pdf",
        image: "assets/images/products/ruckus_rps_ac.webp"
    },
  "AT-PWR600-AC": { sku: "AT-PWR600-AC", name: "Allied Telesis 600W Hot-Swap AC System Power Supply (x950 Series)", vendor: "Allied Telesis", msrp: 850, category: "internal_psu", wattage: 600, poeBudgetContribution: 0, weightLbs: 1.85,
        datasheetPath: "Datasheets/Network/Allied Telesis/ati-x950series-ds.pdf",
        image: "assets/images/products/ruckus_rps_ac.webp"
    },
  "AT-PWR800": { sku: "AT-PWR800-80", name: "Allied Telesis 800W AC Redundant PSU (x530 / x930 Series)", vendor: "Allied Telesis", msrp: 750, category: "internal_psu", wattage: 800, poeBudgetContribution: 500, weightLbs: 2.5,
        datasheetPath: "Datasheets/Network/Allied Telesis/ati-x930series-ds.pdf",
        image: "assets/images/products/ruckus_rps_poe.webp"
    },
  "AT-PWR1200": { sku: "AT-PWR1200", name: "Allied Telesis 1200W AC Redundant PoE++ Power Supply (x530DP / x930 Series)", vendor: "Allied Telesis", msrp: 1150, category: "internal_psu", wattage: 1200, poeBudgetContribution: 740, weightLbs: 2.8,
        datasheetPath: "Datasheets/Network/Allied Telesis/ati-x530series-ds.pdf",
        image: "assets/images/products/ruckus_rps_poe.webp"
    },
  "AT-PWR250-AC": { sku: "AT-PWR250-AC", name: "Allied Telesis 250W AC Redundant System Power Supply (x930 / x530)", vendor: "Allied Telesis", msrp: 450, category: "internal_psu", wattage: 250, poeBudgetContribution: 0, weightLbs: 2.1,
        datasheetPath: "Datasheets/Network/Allied Telesis/ati-x930series-ds.pdf",
        image: "assets/images/products/ruckus_rps_ac.webp"
    },
  "AT-PWR150-AC": { sku: "AT-PWR150-AC", name: "Allied Telesis 150W AC Redundant System Power Supply (x930)", vendor: "Allied Telesis", msrp: 380, category: "internal_psu", wattage: 150, poeBudgetContribution: 0, weightLbs: 1.9,
        datasheetPath: "Datasheets/Network/Allied Telesis/ati-x930series-ds.pdf",
        image: "assets/images/products/ruckus_rps_ac.webp"
    },
  "AT-PWR300": { sku: "AT-PWR300-30", name: "Allied Telesis 300W External PSU (x320 / GS980EM)", vendor: "Allied Telesis", msrp: 380, category: "external_brick", wattage: 300, poeBudgetContribution: 240, weightLbs: 2.4,
        datasheetPath: "Datasheets/Network/Allied Telesis/ati-gs980em-series-ds.pdf",
        image: "assets/images/products/unifi_uacc_adapter_210w.webp"
    },
  "AT-PWR05": { sku: "AT-PWR05", name: "Allied Telesis 480W Industrial DIN Rail DC Power Supply (IE340 / IE220)", vendor: "Allied Telesis", msrp: 390, category: "din_psu", wattage: 480, poeBudgetContribution: 370, weightLbs: 2.6,
        datasheetPath: "Datasheets/Network/Allied Telesis/ati-ie340series-ds.pdf",
        image: "assets/images/products/meanwell_ndr_120_48.webp"
    },

  // AMG Industrial DIN Rail Power Supplies & UPS (Genuine Manufacturer Catalog)
  "AMGPSU-I12-P24A": { sku: "AMGPSU-I12-P24A", name: "AMG 24W 12VDC Industrial DIN Rail PSU", vendor: "AMG", msrp: 75, category: "din_psu", wattage: 24, poeBudgetContribution: 0, weightLbs: 0.45, depthInches: 3.9,
        datasheetPath: "Datasheets/Network/AMG/AMGPSU-I12-P24A Datasheet D39310-03.pdf",
        image: "assets/images/products/amgpsu_i12_p24a.webp"
    },
  "AMGPSU-I12-P54": { sku: "AMGPSU-I12-P54", name: "AMG 54W 12VDC Industrial DIN Rail PSU", vendor: "AMG", msrp: 110, category: "din_psu", wattage: 54, poeBudgetContribution: 0, weightLbs: 0.65, depthInches: 4.0,
        datasheetPath: "Datasheets/Network/AMG/AMGPSU-I[12_24_48]-P[54_60] Datasheet D39169-08.pdf",
        image: "assets/images/products/amgpsu_i48_p60.webp"
    },
  "AMGPSU-I24-P60": { sku: "AMGPSU-I24-P60", name: "AMG 60W 24VDC Industrial DIN Rail PSU", vendor: "AMG", msrp: 120, category: "din_psu", wattage: 60, poeBudgetContribution: 0, weightLbs: 0.7, depthInches: 4.0,
        datasheetPath: "Datasheets/Network/AMG/AMGPSU-I[12_24_48]-P[54_60] Datasheet D39169-08.pdf",
        image: "assets/images/products/amgpsu_i48_p60.webp"
    },
  "AMGPSU-I24-P120": { sku: "AMGPSU-I24-P120", name: "AMG 120W 24VDC Industrial DIN Rail PSU", vendor: "AMG", msrp: 180, category: "din_psu", wattage: 120, poeBudgetContribution: 0, weightLbs: 1.2, depthInches: 4.5,
        datasheetPath: "Datasheets/Network/AMG/AMGPSU-I48-P120 Datasheet D39170-03.pdf",
        image: "assets/images/products/amgpsu_i48_p120.webp"
    },
  "AMGPSU-I48-P60": { sku: "AMGPSU-I48-P60", name: "AMG 60W Industrial DIN Rail PSU (48-56VDC)", vendor: "AMG", msrp: 140, category: "din_psu", wattage: 60, poeBudgetContribution: 60, weightLbs: 0.75, depthInches: 4.0,
        datasheetPath: "Datasheets/Network/AMG/AMGPSU-I[12_24_48]-P[54_60] Datasheet D39169-08.pdf",
        image: "assets/images/products/amgpsu_i48_p60.webp"
    },
  "AMGPSU-I48-P120": { sku: "AMGPSU-I48-P120", name: "AMG 120W Industrial DIN Rail PSU (48-56VDC)", vendor: "AMG", msrp: 195, category: "din_psu", wattage: 120, poeBudgetContribution: 120, weightLbs: 1.3, depthInches: 4.5,
        datasheetPath: "Datasheets/Network/AMG/AMGPSU-I48-P120 Datasheet D39170-03.pdf",
        image: "assets/images/products/amgpsu_i48_p120.webp"
    },
  "AMGPSU-I48-P120A": { sku: "AMGPSU-I48-P120A", name: "AMG 120W Industrial High-Efficiency DIN Rail PSU (48-56VDC)", vendor: "AMG", msrp: 210, category: "din_psu", wattage: 120, poeBudgetContribution: 120, weightLbs: 1.3, depthInches: 4.5,
        datasheetPath: "Datasheets/Network/AMG/AMGPSU-I48-P120A Datasheet D39312-03.pdf",
        image: "assets/images/products/amgpsu_i48_p120a.webp"
    },
  "AMGPSU-I48-P120-IEC": { sku: "AMGPSU-I48-P120-IEC", name: "AMG 120W Industrial DIN Rail PSU with C14 IEC Mains", vendor: "AMG", msrp: 230, category: "din_psu", wattage: 120, poeBudgetContribution: 120, weightLbs: 1.4, depthInches: 4.5,
        datasheetPath: "Datasheets/Network/AMG/AMGPSU-I48-P120-IEC Datasheet D39235-03.pdf",
        image: "assets/images/products/amgpsu_i48_p120_iec.webp"
    },
  "AMGPSU-I48-P240": { sku: "AMGPSU-I48-P240", name: "AMG 240W Industrial DIN Rail PSU (48-56VDC)", vendor: "AMG", msrp: 250, category: "din_psu", wattage: 240, poeBudgetContribution: 240, weightLbs: 1.85, depthInches: 4.5,
        datasheetPath: "Datasheets/Network/AMG/AMGPSU-I48-P240 Datasheet D39171-03.pdf",
        image: "assets/images/products/amgpsu_i48_p240.webp"
    },
  "AMGPSU-I48-P240A": { sku: "AMGPSU-I48-P240A", name: "AMG 240W Industrial High-Efficiency DIN Rail PSU (48-56VDC)", vendor: "AMG", msrp: 260, category: "din_psu", wattage: 240, poeBudgetContribution: 240, weightLbs: 1.85, depthInches: 4.5,
        datasheetPath: "Datasheets/Network/AMG/AMGPSU-I48-P240A Datasheet D39313-03.pdf",
        image: "assets/images/products/amgpsu_i48_p240a.webp"
    },
  "AMGPSU-I48-P240A-IEC": { sku: "AMGPSU-I48-P240A-IEC", name: "AMG 240W Industrial DIN Rail PSU with C14 IEC Mains", vendor: "AMG", msrp: 280, category: "din_psu", wattage: 240, poeBudgetContribution: 240, weightLbs: 1.95, depthInches: 4.5,
        datasheetPath: "Datasheets/Network/AMG/AMGPSU-I48-P240A-IEC Datasheet D39316-03.pdf",
        image: "assets/images/products/amgpsu_i48_p240a_iec.webp"
    },
  "AMGPSU-I48-P290": { sku: "AMGPSU-I48-P290", name: "AMG 290W Industrial DIN Rail PSU (48-56VDC)", vendor: "AMG", msrp: 310, category: "din_psu", wattage: 290, poeBudgetContribution: 290, weightLbs: 2.1, depthInches: 4.8,
        datasheetPath: "Datasheets/Network/AMG/AMGPSU-I48-P290 Datasheet D39297-04.pdf",
        image: "assets/images/products/amgpsu_i48_p290.webp"
    },
  "AMGPSU-I48-P480": { sku: "AMGPSU-I48-P480", name: "AMG 480W Industrial High-Power DIN Rail PSU (48-56VDC)", vendor: "AMG", msrp: 390, category: "din_psu", wattage: 480, poeBudgetContribution: 480, weightLbs: 2.65, depthInches: 5.0,
        datasheetPath: "Datasheets/Network/AMG/AMGPSU-I48-P480 Datasheet D39172-04.pdf",
        image: "assets/images/products/amgpsu_i48_p480.webp"
    },
  "AMGPSU-I48-P480A": { sku: "AMGPSU-I48-P480A", name: "AMG 480W Industrial High-Power DIN Rail PSU (48-56VDC)", vendor: "AMG", msrp: 420, category: "din_psu", wattage: 480, poeBudgetContribution: 480, weightLbs: 2.65, depthInches: 5.0,
        datasheetPath: "Datasheets/Network/AMG/AMGPSU-I48-P480A Datasheet D39314-04.pdf",
        image: "assets/images/products/amgpsu_i48_p480a.webp"
    },
  "AMGPSU-I48-P480A-IEC": { sku: "AMGPSU-I48-P480A-IEC", name: "AMG 480W Industrial DIN Rail PSU with C14 IEC Mains", vendor: "AMG", msrp: 450, category: "din_psu", wattage: 480, poeBudgetContribution: 480, weightLbs: 2.75, depthInches: 5.0,
        datasheetPath: "Datasheets/Network/AMG/AMGPSU-I48-P480A-IEC Datasheet D39317-04.pdf",
        image: "assets/images/products/amgpsu_i48_p480a_iec.webp"
    },
  "AMGPSU-I48-P530": { sku: "AMGPSU-I48-P530", name: "AMG 530W Industrial Ultra High-Power DIN Rail PSU (48-56VDC)", vendor: "AMG", msrp: 495, category: "din_psu", wattage: 530, poeBudgetContribution: 530, weightLbs: 2.9, depthInches: 5.0,
        datasheetPath: "Datasheets/Network/AMG/AMGPSU-I48-P530 Datasheet D39298-02.pdf",
        image: "assets/images/products/amgpsu_i48_p530.webp"
    },
  "AMGUPS-I48-P240": { sku: "AMGUPS-I48-P240", name: "AMG 240W Industrial DIN Rail UPS Controller (48-56VDC)", vendor: "AMG", msrp: 480, category: "din_psu", wattage: 240, poeBudgetContribution: 240, weightLbs: 2.1, depthInches: 4.8,
        datasheetPath: "Datasheets/Network/AMG/AMGUPS-I48-P240 Datasheet D39268-03.pdf",
        image: "assets/images/products/amgups_i48_p240.webp"
    },
  "AMGPSU-W12-P25": { sku: "AMGPSU-W12-P25", name: "AMG 25W 12VDC Commercial Wall-Mount Plug-In Power Adapter", vendor: "AMG", msrp: 45, category: "external_brick", wattage: 25, poeBudgetContribution: 0, weightLbs: 0.4,
        datasheetPath: "Datasheets/Network/AMG/AMGPSU-W12-P25 Datasheet D39289-02.pdf",
        image: "assets/images/products/amgpsu_w12_p25.webp"
    },
  // Mean Well / Fortinet Industrial & Redundant PSUs
  "NDR-120-48": { sku: "NDR-120-48", name: "Mean Well 120W 48VDC Slim Industrial DIN Rail PSU", vendor: "Mean Well", msrp: 49, category: "din_psu", wattage: 120, poeBudgetContribution: 120, weightLbs: 1.32, depthInches: 4.47,
        datasheetPath: "Datasheets/Infrastructure/Mean Well/Mean Well NDR-120 Series - Datasheet.pdf",
        image: "assets/images/products/meanwell_ndr_120_48.webp"
    },
  "NDR-240-48": { sku: "NDR-240-48", name: "Mean Well 240W 48VDC Slim Industrial DIN Rail PSU", vendor: "Mean Well", msrp: 79, category: "din_psu", wattage: 240, poeBudgetContribution: 240, weightLbs: 2.2, depthInches: 4.47,
        datasheetPath: "Datasheets/Infrastructure/Mean Well/Mean Well NDR-240 Series - Datasheet.pdf",
        image: "assets/images/products/meanwell_ndr_240_48.webp"
    },
  "SP-FG60F-PDC": { sku: "SP-FG60F-PDC", name: "Fortinet Dual Power Adapter & Cable Kit (FortiGate 60F/80F)", vendor: "Fortinet", msrp: 95, category: "external_brick", wattage: 60, poeBudgetContribution: 0, weightLbs: 0.7,
        datasheetPath: "Datasheets/Network/Fortinet/FortiGate 60F Series - Datasheet.pdf",
        image: "assets/images/products/unifi_uacc_adapter_60w.webp"
    },
  // Backward-compatibility aliases
  "AMGPSU-148-P240A": { sku: "AMGPSU-148-P240A", name: "AMG 240W Industrial DIN Rail PSU (48-56VDC)", vendor: "AMG", msrp: 260, category: "din_psu", wattage: 240, poeBudgetContribution: 240, weightLbs: 1.85, depthInches: 4.5,
        datasheetPath: "Datasheets/Network/AMG/AMGPSU-I48-P240A Datasheet D39313-03.pdf",
        image: "assets/images/products/amgpsu_i48_p240a.webp"
    },
  "AMGPSU-148-P480A": { sku: "AMGPSU-148-P480A", name: "AMG 480W Industrial High-Power DIN Rail PSU (48-56VDC)", vendor: "AMG", msrp: 420, category: "din_psu", wattage: 480, poeBudgetContribution: 480, weightLbs: 2.65, depthInches: 5.0,
        datasheetPath: "Datasheets/Network/AMG/AMGPSU-I48-P480A Datasheet D39314-04.pdf",
        image: "assets/images/products/amgpsu_i48_p480a.webp"
    },
  "USP-RPS": { sku: "USP-RPS", name: "UniFi SmartPower Redundant DC Power System", vendor: "UniFi", msrp: 399, category: "dc_rps", wattage: 950, poeBudgetContribution: 0, weightLbs: 12.13, depthInches: 12.8,
        datasheetPath: "Datasheets/Network/Ubiquiti/UniFi Redundant Power - Tech Specs.pdf",
        image: "assets/images/products/unifi_usp_rps.webp"
    },
  "USP-Cable": { sku: "USP-Cable", name: "UniFi SmartPower DC Redundant Power Cable (1.5m)", vendor: "UniFi", msrp: 29, category: "power_cord", wattage: 0, poeBudgetContribution: 0, weightLbs: 1.12,
        datasheetPath: "Datasheets/Network/Ubiquiti/UniFi SmartPower Cable - Tech Specs.pdf",
        image: "assets/images/products/unifi_usp_cable.webp"
    },
  "UACC-Adapter-AC-210W": { sku: "UACC-Adapter-AC-210W", name: "UniFi 210W AC Power Adapter (54VDC)", vendor: "UniFi", msrp: 59, category: "external_brick", wattage: 210, poeBudgetContribution: 196, weightLbs: 1.59, depthInches: 6.3,
        datasheetPath: "Datasheets/Network/Ubiquiti/UniFi 210W AC Power Adapter - Tech Specs.pdf",
        image: "assets/images/products/unifi_uacc_adapter_210w.webp"
    },

  // UniFi Enterprise Modular Power Supplies
  "UACC-PSU-54V-1200W": { sku: "UACC-PSU-54V-1200W", name: "UniFi 1,200W 54V Hot-Swappable AC Power Supply Module", vendor: "UniFi", msrp: 299, category: "internal_psu", wattage: 1200, poeBudgetContribution: 720, weightLbs: 1.65,
        datasheetPath: "Datasheets/Network/Ubiquiti/UniFi Hot-Swappable Power Supply 1200W - Tech Specs.pdf",
        image: "assets/images/products/unifi_uacc_psu_54v_1200w.webp"
    },
  "UACC-PSU-54V-600W": { sku: "UACC-PSU-54V-600W", name: "UniFi 600W 54V Hot-Swappable AC Power Supply Module", vendor: "UniFi", msrp: 199, category: "internal_psu", wattage: 600, poeBudgetContribution: 370, weightLbs: 1.65,
        datasheetPath: "Datasheets/Network/Ubiquiti/UniFi Hot-Swappable Power Supply 600W - Tech Specs.pdf",
        image: "assets/images/products/unifi_uacc_psu_54v_600w.webp"
    },
  "UACC-PSU-12V-550W": { sku: "UACC-PSU-12V-550W", name: "UniFi 550W 12V Hot-Swappable AC Power Supply Module", vendor: "UniFi", msrp: 149, category: "internal_psu", wattage: 550, poeBudgetContribution: 0, weightLbs: 1.64,
        datasheetPath: "Datasheets/Network/Ubiquiti/UniFi Hot-Swappable Power Supply 550W - Tech Specs.pdf",
        image: "assets/images/products/unifi_uacc_psu_12v_550w.webp"
    },
  "UACC-PSU-UDW": { sku: "UACC-PSU-UDW", name: "UniFi Dream Wall 550W Hot-Swappable Redundant Power Module", vendor: "UniFi", msrp: 149, category: "internal_psu", wattage: 550, poeBudgetContribution: 0, weightLbs: 1.65, datasheetPath: "Datasheets/Network/Ubiquiti/UniFi Dream Wall - Tech Specs - Accessories.pdf", image: "assets/images/products/unifi_uacc_psu_12v_550w.webp" },
  "UACC-PSU-12V-150W": { sku: "UACC-PSU-12V-150W", name: "UniFi 150W 12V Hot-Swappable AC Power Supply Module", vendor: "UniFi", msrp: 99, category: "internal_psu", wattage: 150, poeBudgetContribution: 0, weightLbs: 1.62,
        datasheetPath: "Datasheets/Network/Ubiquiti/UniFi Hot-Swappable Power Supply 150W - Tech Specs.pdf",
        image: "assets/images/products/unifi_uacc_psu_12v_150w.webp"
    },

  // Cisco Catalyst Expansion Blank Covers & Console Cables
  "C9300-NM-BLANK=": {
    sku: "C9300-NM-BLANK=",
    name: "Cisco Catalyst 9300 Network Module Blank Cover Plate",
    vendor: "Cisco",
    compatibleVendors: ["Cisco", "Meraki"],
    msrp: 35,
    category: "blank_cover",
    wattage: 0,
    poeBudgetContribution: 0,
    weightLbs: 0.25,
    description: "Protective EMI/airflow blank faceplate cover for unpopulated Catalyst 9300 / 9300-M / MS390 modular uplink expansion bays (middle stack members)",
    datasheetPath: "Datasheets/Network/Cisco/nb-06-cat9300-swit-ser-cte-en.pdf",
    image: "assets/images/products/cisco-c9350-nm-8y.webp"
  },
  "CAB-CONSOLE-USB-M": {
    sku: "CAB-CONSOLE-USB-M",
    name: "Cisco Catalyst / Meraki USB Type-A to Mini-B Console Cable (6ft)",
    vendor: "Cisco",
    compatibleVendors: ["Cisco", "Meraki"],
    msrp: 35,
    category: "power_cord",
    wattage: 0,
    poeBudgetContribution: 0,
    weightLbs: 0.2,
    description: "6-foot USB Type-A to Mini-B out-of-band CLI console management cable for Cisco Catalyst 9200/9300/9500 and Catalyst-M switches",
    datasheetPath: "Datasheets/Network/Cisco/Cisco Catalyst Cloud Managed Accessories Datasheet.pdf",
    image: "assets/images/products/unifi_usp_cable.webp"
  },
  "CAB-CONSOLE-RJ45": {
    sku: "CAB-CONSOLE-RJ45",
    name: "Cisco RJ-45 to DB9 Rollover Console Management Cable (6ft)",
    vendor: "Cisco",
    compatibleVendors: ["Cisco", "Meraki"],
    msrp: 30,
    category: "power_cord",
    wattage: 0,
    poeBudgetContribution: 0,
    weightLbs: 0.2,
    description: "Standard 6-foot light-blue Cisco RJ-45 to DB9 serial console management rollover cable",
    datasheetPath: "Datasheets/Network/Cisco/nb-06-cat9300-swit-ser-cte-en.pdf",
    image: "assets/images/products/unifi_usp_cable.webp"
  },
  "AT-PWRSYS5-10": {"sku":"AT-PWRSYS5-10","name":"Allied Telesis 1600W Hot-Swap AC System Power Supply (x980-32DQ)","vendor":"Allied Telesis","msrp":1650,"category":"internal_psu","wattage":1600,"poeBudgetContribution":0,"weightLbs":3.2,"datasheetPath":"Datasheets/Network/Allied Telesis/ati-x980-series-ds.pdf","image":"assets/images/products/ruckus_rps_ac.webp"},
  "AT-PWRSYS4-10": {"sku":"AT-PWRSYS4-10","name":"Allied Telesis 800W Hot-Swap AC System Power Supply (x980-32CQ)","vendor":"Allied Telesis","msrp":1150,"category":"internal_psu","wattage":800,"poeBudgetContribution":0,"weightLbs":2.8,"datasheetPath":"Datasheets/Network/Allied Telesis/ati-x980-series-ds.pdf","image":"assets/images/products/ruckus_rps_ac.webp"},
  "AT-SBxPWRSYS2": {"sku":"AT-SBxPWRSYS2","name":"Allied Telesis 1200W Hot-Swappable AC System Power Supply (SBx908 GEN3)","vendor":"Allied Telesis","msrp":1650,"category":"internal_psu","wattage":1200,"poeBudgetContribution":0,"weightLbs":4.18,"datasheetPath":"Datasheets/Network/Allied Telesis/ati-sbx908gen3-ds.pdf","image":"assets/images/products/ruckus_rps_ac.webp"},
  "AMG2004A": {"sku":"AMG2004A","name":"AMG 30W 15VDC Industrial DIN Rail Power Supply (-40°C to +70°C, AMG9000 Series)","vendor":"AMG","msrp":135,"category":"din_psu","wattage":30,"poeBudgetContribution":0,"weightLbs":0.65,"depthInches":4.0,"datasheetPath":"Datasheets/Network/AMG/AMG2004A Datasheet D24343-01.pdf","image":"assets/images/products/amgpsu_i12_p24a.webp"},
  "AMG2012": {"sku":"AMG2012","name":"AMG 240W 48-56VDC Industrial DIN Rail PoE Power Supply (-40°C to +70°C, AMG9000 Series)","vendor":"AMG","msrp":285,"category":"din_psu","wattage":240,"poeBudgetContribution":240,"weightLbs":1.85,"depthInches":4.5,"datasheetPath":"Datasheets/Network/AMG/AMG2012 Datasheet D24244-03.pdf","image":"assets/images/products/amgpsu_i48_p240.webp"},
  "AMG2013": {"sku":"AMG2013","name":"AMG 480W 48-56VDC Industrial DIN Rail PoE++ Power Supply (-40°C to +70°C, AMG9000 Series)","vendor":"AMG","msrp":435,"category":"din_psu","wattage":480,"poeBudgetContribution":480,"weightLbs":2.65,"depthInches":5.0,"datasheetPath":"Datasheets/Network/AMG/AMG2013 Datasheet D24245-03.pdf","image":"assets/images/products/amgpsu_i48_p480.webp"},
  "AMG2019": {"sku":"AMG2019","name":"AMG 120W 48-56VDC Industrial DIN Rail PoE Power Supply (-40°C to +70°C, AMG9000 Series)","vendor":"AMG","msrp":210,"category":"din_psu","wattage":120,"poeBudgetContribution":120,"weightLbs":1.35,"depthInches":4.5,"datasheetPath":"Datasheets/Network/AMG/AMG2019 Datasheet D24243-03.pdf","image":"assets/images/products/amgpsu_i48_p120.webp"},
  "AMGPSU-I12-P24": {"sku":"AMGPSU-I12-P24","name":"AMG 24W 12VDC Industrial DIN Rail PSU (-40°C to +70°C)","vendor":"AMG","msrp":72,"category":"din_psu","wattage":24,"poeBudgetContribution":0,"weightLbs":0.45,"depthInches":3.9,"datasheetPath":"Datasheets/Network/AMG/AMGPSU-I[12_24]-P[24_36] Datasheet D39168-06.pdf","image":"assets/images/products/amgpsu_i12_p24a.webp"},
  "AMGPSU-I24-P36": {"sku":"AMGPSU-I24-P36","name":"AMG 36W 24VDC Industrial DIN Rail PSU (-40°C to +70°C)","vendor":"AMG","msrp":85,"category":"din_psu","wattage":36,"poeBudgetContribution":0,"weightLbs":0.5,"depthInches":3.9,"datasheetPath":"Datasheets/Network/AMG/AMGPSU-I[12_24]-P[24_36] Datasheet D39168-06.pdf","image":"assets/images/products/amgpsu_i12_p24a.webp"},
  "AMGPSU-I48-P60A": {"sku":"AMGPSU-I48-P60A","name":"AMG 60W Industrial High-Efficiency DIN Rail PSU (48-55VDC)","vendor":"AMG","msrp":145,"category":"din_psu","wattage":60,"poeBudgetContribution":60,"weightLbs":0.75,"depthInches":4,"datasheetPath":"Datasheets/Network/AMG/AMGPSU-I48-P60A Datasheet D39311-03.pdf","image":"assets/images/products/amgpsu_i48_p60.webp"},
  "AMGPSU-I48L-P120": {"sku":"AMGPSU-I48L-P120","name":"AMG 120W Light Industrial DIN Rail PSU (48-55VDC)","vendor":"AMG","msrp":165,"category":"din_psu","wattage":120,"poeBudgetContribution":120,"weightLbs":1.15,"depthInches":4.3,"datasheetPath":"Datasheets/Network/AMG/AMGPSU-I48L-P120 Datasheet D39173-02.pdf","image":"assets/images/products/amgpsu_i48_p120.webp"},
  "AMGPSU-I48-P145": {"sku":"AMGPSU-I48-P145","name":"AMG 145W Industrial DIN Rail PSU (48-55VDC)","vendor":"AMG","msrp":225,"category":"din_psu","wattage":145,"poeBudgetContribution":145,"weightLbs":1.32,"depthInches":4.06,"datasheetPath":"Datasheets/Network/AMG/AMGPSU-I48-P145 Datasheet D39296-04.pdf","image":"assets/images/products/amgpsu_i48_p120a.webp"},
  "AMGPSU-I48-P120A-IEC": {"sku":"AMGPSU-I48-P120A-IEC","name":"AMG 120W Industrial DIN Rail PSU with C14 IEC Mains (Ultra-Slim)","vendor":"AMG","msrp":235,"category":"din_psu","wattage":120,"poeBudgetContribution":120,"weightLbs":1.4,"depthInches":4.5,"datasheetPath":"Datasheets/Network/AMG/AMGPSU-I48-P120A-IEC Datasheet D39315-03.pdf","image":"assets/images/products/amgpsu_i48_p120_iec.webp"},
  "AMGPSU-I48-P240-IEC": {"sku":"AMGPSU-I48-P240-IEC","name":"AMG 240W Industrial DIN Rail PSU with C14 IEC Mains","vendor":"AMG","msrp":275,"category":"din_psu","wattage":240,"poeBudgetContribution":240,"weightLbs":1.9,"depthInches":4.5,"datasheetPath":"Datasheets/Network/AMG/AMGPSU-I48-P240-IEC Datasheet D39236-03.pdf","image":"assets/images/products/amgpsu_i48_p240a_iec.webp"},
  "AMGPSU-I48-P480-IEC": {"sku":"AMGPSU-I48-P480-IEC","name":"AMG 480W Industrial DIN Rail PSU with C14 IEC Mains","vendor":"AMG","msrp":445,"category":"din_psu","wattage":480,"poeBudgetContribution":480,"weightLbs":2.7,"depthInches":5,"datasheetPath":"Datasheets/Network/AMG/AMGPSU-I48-P480-IEC Datasheet D39237-04.pdf","image":"assets/images/products/amgpsu_i48_p480a_iec.webp"},
  "AMGPSU-T12-P15": {"sku":"AMGPSU-T12-P15","name":"AMG 15W 12VDC Compact Industrial DIN Rail PSU","vendor":"AMG","msrp":65,"category":"din_psu","wattage":15,"poeBudgetContribution":0,"weightLbs":0.35,"depthInches":3.6,"datasheetPath":"Datasheets/Network/AMG/AMGPSU-T12-P15 Datasheet D39348-03.pdf","image":"assets/images/products/amgpsu_t24_p24.webp"},
  "AMGPSU-T48-P60": {"sku":"AMGPSU-T48-P60","name":"AMG 60W 48-55VDC Compact Industrial DIN Rail PSU","vendor":"AMG","msrp":135,"category":"din_psu","wattage":60,"poeBudgetContribution":60,"weightLbs":0.65,"depthInches":3.8,"datasheetPath":"Datasheets/Network/AMG/AMGPSU-T48-P60 Datasheet D39349-03.pdf","image":"assets/images/products/amgpsu_t24_p24.webp"}
};
window.POWER_SUPPLY_CATALOG = POWER_SUPPLY_CATALOG;

// ==========================================
// 4B. MOUNTING HARDWARE & RAIL KITS CATALOG
// ==========================================
const MOUNTING_CATALOG = {
  // AMG Systems Rack Chassis & Mounting Hardware
  "AMG2015": {
    sku: "AMG2015",
    name: "AMG 19\" 3U 14-Slot Rackmount Chassis",
    vendor: "AMG",
    msrp: 380,
    category: "mounting",
    type: "chassis",
    rackUnits: 3,
    weightLbs: 11.5,
    depthInches: 9.8,
    description: "19-inch 3U rackmount chassis accommodating up to 14 AMG mini cards or media converters with dual power options",
        datasheetPath: "Datasheets/Network/AMG/AMG2015 3U Rack Datasheet D18965-02.pdf",
        image: "assets/images/products/amg-2015.webp"
    },
  "AMG2015-DR": {
    sku: "AMG2015-DR",
    name: "AMG 19\" 3U DIN Rail Equipment Rackmount Shelf",
    vendor: "AMG",
    msrp: 260,
    category: "mounting",
    type: "rack_shelf",
    rackUnits: 3,
    weightLbs: 6.2,
    depthInches: 8.5,
    description: "Standard 19-inch 3U rackmount shelf with integrated DIN rail for installing DIN rail switches and power supplies into equipment racks",
        datasheetPath: "Datasheets/Network/AMG/AMG2015-DR 3U Rack Datasheet D18966-02.pdf",
        image: "assets/images/products/amg-2015-dr.webp"
    },
  "AMG2031": {
    sku: "AMG2031",
    name: "AMG 19\" 1U DIN Rail Rackmount Shelf",
    vendor: "AMG",
    msrp: 190,
    category: "mounting",
    type: "rack_shelf",
    rackUnits: 1,
    weightLbs: 3.4,
    depthInches: 7.5,
    description: "19-inch 1U shallow rackmount shelf with recessed DIN rail for compact DIN switches and PSUs",
        datasheetPath: "Datasheets/Network/AMG/AMG2031 1U Rack Datasheet D33276-01.pdf",
        image: "assets/images/products/amg-2031.webp"
    },
  "AMG2035": {
    sku: "AMG2035",
    depthInches: 1.2,
    name: "AMG Side Mounted Wall Bracket Adapter Kit",
    vendor: "AMG",
    msrp: 35,
    category: "mounting",
    type: "wall_bracket",
    weightLbs: 0.3,
    description: "Side mounted wall bracket adapter kit for mounting AMG DIN rail switches and PSUs in depth-restricted enclosures",
        datasheetPath: "Datasheets/Network/AMG/AMG2035 90 Degree Bracket Datasheet D39283-01.pdf",
        image: "assets/images/products/amg-2035.webp"
    },
  "AMG2036-RP-AA": {
    sku: "AMG2036-RP-AA",
    name: "AMG 1U 18-Slot Blade Chassis (Dual AC)",
    vendor: "AMG",
    msrp: 850,
    category: "mounting",
    type: "chassis",
    rackUnits: 1,
    weightLbs: 9.8,
    depthInches: 11.2,
    description: "1U 19-inch 18-slot high density blade rack chassis with dual redundant AC mains power supplies",
        datasheetPath: "Datasheets/Network/AMG/AMG2036 Blade Chassis Datasheet D33818-03.pdf",
        image: "assets/images/products/amg-2036-rp-aa.webp"
    },
  "AMGMNT-MAG": {
    sku: "AMGMNT-MAG-04",
    depthInches: 1.2,
    name: "AMG Heavy-Duty Magnetic Mounting Kit",
    vendor: "AMG",
    msrp: 45,
    category: "mounting",
    type: "magnetic_mount",
    weightLbs: 0.4,
    description: "4x rear-mounted heavy duty neodymium magnets with mounting plates for tool-less installation to steel cabinets",
        datasheetPath: "Datasheets/Network/AMG/AMGMNT-MAG Series Datasheet D39361-00.pdf",
        image: "assets/images/products/amg-mnt-mag-04.webp"
    },

  "UACC-DIN-Rail": {
    sku: "UACC-DIN-Rail",
    depthInches: 1.2,
    name: "UniFi DIN Rail Mount Kit",
    vendor: "UniFi",
    msrp: 19,
    category: "mounting",
    type: "din_rail_mount",
    rackUnits: 0,
    weightLbs: 0.2,
    description: "Standard 35mm (TS-35) DIN rail mounting bracket adapter kit for compact UniFi desktop and edge switches (USW-Ultra, USW-Lite, USW-Flex-Mini, USW-Flex-2.5G)",
        datasheetPath: "Datasheets/Network/Ubiquiti/UniFi Ultra - Tech Specs - Accessories.pdf",
        image: "assets/images/products/unifi_uacc_switch_din.webp"
    },
  "UACC-Switch-DIN": {
    sku: "UACC-Switch-DIN",
    depthInches: 1.2,
    name: "UniFi Compact Switch DIN Rail Mount",
    vendor: "UniFi",
    msrp: 19,
    category: "mounting",
    type: "din_rail_mount",
    rackUnits: 0,
    weightLbs: 0.25,
    description: "Official Ubiquiti 35mm DIN rail mount bracket for USW-Ultra, USW-Flex-2.5G, and compact utility switches",
        datasheetPath: "Datasheets/Network/Ubiquiti/UniFi Ultra - Tech Specs - Accessories.pdf",
        image: "assets/images/products/unifi_uacc_switch_din.webp"
    },
  "UACC-Switch-FM": {
    sku: "UACC-Switch-FM",
    depthInches: 1.2,
    name: "UniFi Compact Switch Floating / Wall Mount",
    vendor: "UniFi",
    msrp: 19,
    category: "mounting",
    type: "wall_bracket",
    rackUnits: 0,
    weightLbs: 0.3,
    description: "Official Ubiquiti floating wall/desk mount bracket for USW-Flex-2.5G-8, USW-Flex-2.5G-8-PoE, and USW-Ultra series",
        datasheetPath: "Datasheets/Network/Ubiquiti/UniFi Ultra - Tech Specs - Accessories.pdf",
        image: "assets/images/products/unifi_uacc_switch_fm.webp"
    },
  "UACC-Flex-DIN": {
    sku: "UACC-Flex-DIN",
    compatibleModels: ["USW-Flex"],
    depthInches: 1.2,
    name: "UniFi Switch Flex DIN Rail Mount Bracket",
    vendor: "UniFi",
    msrp: 19,
    category: "mounting",
    type: "din_rail_mount",
    rackUnits: 0,
    weightLbs: 0.2,
    description: "Heavy-duty 35mm (TS-35) DIN rail mounting bracket custom engineered for the USW-Flex outdoor/edge switch",
        datasheetPath: "Datasheets/Network/Ubiquiti/UniFi Flex - Tech Specs  - Accessories.pdf",
        image: "assets/images/products/unifi_uacc_switch_din.webp"
    },
  "UACC-Rack-Rails-Slide": {
    sku: "UACC-Rack-Rails-Slide",
    name: "UniFi Sliding Rack Rails",
    vendor: "UniFi",
    msrp: 99,
    category: "mounting",
    type: "sliding_rails",
    weightLbs: 5.95,
    depthInches: 25.6,
    description: "Tool-less sliding rail kit for 4-post server racks (25.6\" - 39.4\" depth)",
        datasheetPath: "Datasheets/Network/Ubiquiti/UniFi Sliding Rack Rails - Tech Specs.pdf",
        image: "assets/images/products/unifi_uacc_rack_rails_slide.webp"
    },
  "UACC-Pro-Max-16-RM": {
    sku: "UACC-Pro-Max-16-RM",
    compatibleModels: ["USW-Pro-Max-16", "USW-Pro-Max-16-PoE"],
    name: "UniFi Pro Max 16 Rack Mount Kit",
    vendor: "UniFi",
    msrp: 29, image: "assets/images/products/unifi_uacc_pro_max_16_rm.webp",
    category: "mounting",
    type: "rack_ears",
    rackUnits: 1,
    weightLbs: 1.4,
    depthInches: 7.9,
    description: "Custom 1U rackmount adapter shelf specifically contoured for the USW-Pro-Max-16 switch"
  },
  "UACC-UCG-Industrial-RM": {
    sku: "UACC-UCG-Industrial-RM",
    compatibleModels: ["UCG-Industrial"],
    name: "UniFi Cloud Gateway Industrial 1U Rack Mount Kit",
    vendor: "UniFi",
    msrp: 39,
    category: "mounting",
    type: "rack_ears",
    rackUnits: 1,
    weightLbs: 1.5,
    depthInches: 7.5,
    description: "1U 19-inch rackmount adapter kit for the UniFi Cloud Gateway Industrial (UCG-Industrial)",
        datasheetPath: "Datasheets/Network/Ubiquiti/UniFi Cloud Gateway Industrial - Tech Specs.pdf",
        image: "assets/images/products/unifi_uacc_pro_max_16_rm.webp"
    },
  "SRX300-RMK0": {
    sku: "SRX300-RMK0",
    name: "Juniper SRX300 / SRX320 1U 19-Inch Rack Mount Kit",
    vendor: "Juniper",
    compatibleModels: ["SRX300", "SRX320"],
    msrp: 95,
    category: "mounting",
    type: "rack_kit",
    rackUnits: 1,
    weightLbs: 2.1,
    depthInches: 7.5,
    description: "Official Juniper 1U 19-inch rackmount adapter shelf and power brick tray for SRX300 and SRX320 gateways",
    datasheetPath: "Datasheets/Network/Juniper/srx300-hardware-guide.pdf",
    image: "assets/images/products/unifi_uacc_pro_max_16_rm.webp"
  },
  "AT-RKMT-J15": {
    sku: "AT-RKMT-J15",
    name: "Allied Telesis 19\" 1U Side-by-Side Compact Switch Rack Mount Kit",
    vendor: "Allied Telesis",
    compatibleModels: ["AT-x550-18XSQ", "AT-x550-18XTQ", "AT-x530L-10GHXm", "AT-x530L-18GHXm", "AT-AR2050V-10"],
    msrp: 95,
    category: "mounting",
    type: "rack_kit",
    rackUnits: 1,
    weightLbs: 2.4,
    depthInches: 8.5,
    description: "19-inch 1U equipment rack mount kit for Allied Telesis compact switches and branch routers",
    datasheetPath: "Datasheets/Network/Allied Telesis/ati-x550series-ds.pdf",
    image: "assets/images/products/unifi_uacc_pro_max_16_rm.webp"
  },
  "AT-RKMT-SL01": {
    sku: "AT-RKMT-SL01",
    name: "Allied Telesis Adjustable 4-Post Sliding Rack Mount Kit (x530 / x930 / x950)",
    vendor: "Allied Telesis",
    compatibleSeries: ["AT-X530", "AT-X560", "AT-X930", "AT-X950"],
    msrp: 125,
    category: "mounting",
    type: "sliding_rails",
    rackUnits: 1,
    weightLbs: 3.6,
    depthInches: 18.0,
    description: "Adjustable 4-post sliding rack mount rail kit for Allied Telesis x530, x560, x930, and x950 1U switches",
    datasheetPath: "Datasheets/Network/Allied Telesis/ati-x950series-ds.pdf",
    image: "assets/images/products/unifi_uacc_rack_rails_slide.webp"
  },
  "RM-FR-T10": {
    sku: "RM-FR-T10",
    compatibleModels: ["FG-60F", "FG-80F", "FWF-60F"],
    name: "Rackmount.IT 1U Front-Port Rack Mount Kit for FortiGate 60F/80F",
    vendor: "Fortinet",
    msrp: 149,
    category: "mounting",
    type: "rack_shelf",
    rackUnits: 1,
    weightLbs: 3.1,
    depthInches: 8.5,
    description: "Custom 1U 19-inch rackmount kit with front RJ45 patch pass-through and power supply retention for FortiGate desktop firewalls",
        datasheetPath: "Datasheets/Network/Fortinet/FortiGate 60F Series - Datasheet.pdf",
        image: "assets/images/products/unifi_uacc_pro_max_16_rm.webp"
    },
  "USW-Flex-Utility": {
    sku: "USW-Flex-Utility",
    compatibleModels: ["USW-Flex"],
    name: "UniFi Switch Flex Outdoor Weatherproof Enclosure",
    vendor: "UniFi",
    msrp: 58,
    category: "mounting",
    type: "outdoor_enclosure",
    weightLbs: 3.75,
    depthInches: 2.5,
    description: "Outdoor weatherproof IPX5 enclosure for the USW-Flex switch with 60W PoE adapter",
        datasheetPath: "Datasheets/Network/Ubiquiti/UniFi Flex Utility - Tech Specs.pdf",
        image: "assets/images/products/unifi_usw_flex_utility.webp"
    },
  "UACC-Flex-Utility-Pro": {
    sku: "UACC-Flex-Utility-Pro",
    compatibleModels: ["USW-Flex-2.5G-8-PoE", "USW-Flex-2.5G-8", "USW-Ultra", "USW-Ultra-60W", "USW-Ultra-210W"],
    name: "UniFi Flex Utility Pro Outdoor Enclosure",
    vendor: "UniFi",
    msrp: 99,
    category: "mounting",
    type: "outdoor_enclosure",
    weightLbs: 4.8,
    depthInches: 3.2,
    description: "Heavy-duty weatherproof outdoor enclosure for USW-Flex-2.5G-8-PoE and AC/PoE power adapters",
        datasheetPath: "Datasheets/Network/Ubiquiti/UniFi Flex Utility Pro - Tech Specs.pdf",
        image: "assets/images/products/unifi_uacc_flex_utility_pro.webp"
    },
  "UACC-UTS": {
    sku: "UACC-UTS",
    depthInches: 1.2,
    name: "UniFi Universal Table Stand",
    vendor: "UniFi",
    msrp: 19,
    category: "mounting",
    type: "desktop_stand",
    weightLbs: 0.45,
    description: "Universal weighted desktop table stand for compact switches",
        datasheetPath: "Datasheets/Network/Ubiquiti/UniFi Ultra - Tech Specs - Accessories.pdf",
        image: "assets/images/products/unifi_uacc_uts.webp"
    },
  "UACC-Ultra-WM": {
    sku: "UACC-Ultra-WM",
    compatibleModels: ["USW-Ultra", "USW-Ultra-60W", "USW-Ultra-210W"],
    depthInches: 1.2,
    name: "UniFi Ultra Magnetic / Wall Mount Kit",
    vendor: "UniFi",
    msrp: 19,
    category: "mounting",
    type: "wall_bracket",
    weightLbs: 0.3,
    description: "Wall and magnetic mounting bracket for UniFi Ultra compact switches",
        datasheetPath: "Datasheets/Network/Ubiquiti/UniFi Ultra - Tech Specs - Accessories.pdf",
        image: "assets/images/products/unifi_uacc_switch_fm.webp"
    },
  "UACC-Rack-Shelf-SD": {
    sku: "UACC-Rack-Shelf-SD",
    name: "UniFi 1U Cantilever Shallow Rack Shelf",
    vendor: "UniFi",
    msrp: 49,
    category: "mounting",
    type: "rack_shelf",
    rackUnits: 1,
    weightLbs: 6.0,
    depthInches: 16.9,
    description: "Compact 1U 2-post cantilever shallow depth rack shelf for compact non-rackmount switches",
        datasheetPath: "Datasheets/Network/Ubiquiti/UniFi Sliding Rack Shelf - Tech Specs.pdf",
        image: "assets/images/products/unifi_uacc_rack_shelf_sd.webp"
    },
  "UACC-Rack-Shelf-FD": {
    sku: "UACC-Rack-Shelf-FD",
    name: "UniFi 1U Vented Full Depth Rack Shelf",
    vendor: "UniFi",
    msrp: 69,
    category: "mounting",
    type: "rack_shelf",
    rackUnits: 1,
    weightLbs: 7.9,
    depthInches: 24.4,
    description: "Heavy-duty vented 4-post full depth rack shelf supporting up to 80 kg (176 lb) of non-rackmount equipment",
        datasheetPath: "Datasheets/Network/Ubiquiti/UniFi Fixed Depth Rack Shelf - Tech Specs.pdf",
        image: "assets/images/products/unifi_uacc_rack_shelf_fd.webp"
    },
  "3rd_party_enclosure": {
    sku: "3rd_party_enclosure",
    depthInches: 1.2,
    name: "Inside 3rd-Party / NEMA Enclosure (Included Mount)",
    vendor: "Generic / 3rd Party",
    msrp: 0, image: "assets/images/products/altelix_nf141208.webp",
    category: "mounting",
    type: "enclosure_mount",
    weightLbs: 0,
    description: "Mounted inside an existing or 3rd-party weatherproof outdoor NEMA enclosure using the switch's included mounting plate or magnetic base"
  },
  "NF141208": {
    sku: "NF141208",
    name: "Altelix 14x12x8 NEMA 4X Weatherproof Equipment Enclosure",
    vendor: "Altelix",
    msrp: 149,
    category: "mounting",
    type: "outdoor_enclosure",
    weightLbs: 11.2,
    depthInches: 8.0,
    description: "Vented NEMA 4X / IP66 weatherproof enclosure with aluminum equipment mounting plate",
        datasheetPath: "Datasheets/Infrastructure/Altelix/Altelix NF141208 - Datasheet.pdf",
        image: "assets/images/products/altelix_nf141208.webp"
    },
  "Trove1WP1": {
    sku: "Trove1WP1",
    name: "Altronix Trove1WP Outdoor NEMA 4/11 Security Enclosure",
    vendor: "Altronix",
    msrp: 289,
    category: "mounting",
    type: "outdoor_enclosure",
    weightLbs: 33.4,
    depthInches: 7.88,
    description: "Outdoor weatherproof NEMA 4/11 security enclosure with backplane for edge switches & power",
        datasheetPath: "Datasheets/Infrastructure/Altronix/Altronix Trove1WP - Datasheet.pdf",
        image: "assets/images/products/altronix_trove1wp.webp"
    },

  // Cisco Catalyst / Meraki 4-Post & Recessed Mounts
  "4PT-KIT-T1": {
    sku: "4PT-KIT-T1",
    depthInches: 1.2,
    name: "Cisco Catalyst Universal 4-Post Equipment Rack Mount Kit",
    vendor: "Cisco",
    compatibleVendors: ["Cisco", "Meraki"],
    msrp: 120,
    category: "mounting",
    type: "sliding_rails",
    rackUnits: 1,
    weightLbs: 3.5,
    description: "Heavy-duty adjustable 4-post rack mount kit designed for Catalyst 9300, 9300X, and C9350 Series switches in 24-36 inch deep 19-inch equipment racks",
        datasheetPath: "Datasheets/Network/Cisco/nb-06-cat9300-swit-ser-cte-en.pdf",
        image: "assets/images/products/unifi_uacc_rack_rails_slide.webp"
    },
  "4PT-KIT-T1-M": {
    sku: "4PT-KIT-T1-M",
    depthInches: 1.2,
    name: "Cisco Catalyst 9300-M / 9300L-M Type-1 4-Post Rack Mount Kit",
    vendor: "Cisco",
    compatibleVendors: ["Cisco", "Meraki"],
    msrp: 120,
    category: "mounting",
    type: "sliding_rails",
    rackUnits: 1,
    weightLbs: 3.5,
    description: "Type-1 adjustable 4-post rack mount rail kit for Cisco Catalyst 9300-M, 9300L-M, and Meraki MS390 switches",
    datasheetPath: "Datasheets/Network/Cisco/Cisco Catalyst Cloud Managed Accessories Datasheet.pdf",
    image: "assets/images/products/unifi_uacc_rack_rails_slide.webp"
  },
  "4PT-KIT-T2": {
    sku: "4PT-KIT-T2",
    depthInches: 1.2,
    name: "Cisco Catalyst Type-2 4-Post Equipment Rack Mount Kit",
    vendor: "Cisco",
    compatibleVendors: ["Cisco", "Meraki"],
    msrp: 120,
    category: "mounting",
    type: "sliding_rails",
    rackUnits: 1,
    weightLbs: 3.5,
    description: "Type-2 adjustable 4-post equipment rack mount kit for deep-chassis Cisco Catalyst 9300X and 9500 Series switches",
    datasheetPath: "Datasheets/Network/Cisco/nb-06-cat9300-swit-ser-cte-en.pdf",
    image: "assets/images/products/unifi_uacc_rack_rails_slide.webp"
  },
  "MA-MNT-MID-1": {
    sku: "MA-MNT-MID-1",
    compatibleSeries: ["MS225", "MS250"],
    name: "Meraki Mid-Mount Shallow Rack Mounting Bracket Kit (MS225 / MS250)",
    vendor: "Meraki",
    compatibleVendors: ["Meraki", "Cisco"],
    msrp: 85,
    category: "mounting",
    type: "rack_kit",
    rackUnits: 0,
    weightLbs: 1.4,
    depthInches: 6.0,
    description: "Mid-mount rack bracket kit for shallow switch racks or dual-sided switch installations (MS225/MS250)",
    datasheetPath: "Datasheets/Network/Cisco/Cisco Meraki MS Accessories Datasheet.pdf",
    image: "assets/images/products/unifi_uacc_rack_rails_slide.webp"
  },
  "MA-RCKMNT": {
    sku: "MA-RCKMNT",
    compatibleSeries: ["MS225", "MS250"],
    name: "Meraki 19\" Standard Rack Mount Ears Kit (MS225 / MS250)",
    vendor: "Meraki",
    compatibleVendors: ["Meraki", "Cisco"],
    msrp: 55,
    category: "mounting",
    type: "rack_kit",
    rackUnits: 0,
    weightLbs: 0.9,
    depthInches: 2.0,
    description: "Replacement 19-inch front rack-ear mounting brackets with screws for Meraki MS225 and MS250 switches",
    datasheetPath: "Datasheets/Network/Cisco/Cisco Meraki MS Accessories Datasheet.pdf",
    image: "assets/images/products/unifi_uacc_rack_rails_slide.webp"
  },
  "MA-WMNTBR-PWR-ADP": {
    sku: "MA-WMNTBR-PWR-ADP",
    compatibleModels: ["MS130-8X-HW", "MS130-12X-HW", "MS120-8FP-HW"],
    name: "Meraki Steel Wall Mount Bracket for External 150W/300W Power Adapter",
    vendor: "Meraki",
    compatibleVendors: ["Meraki", "Cisco"],
    msrp: 45,
    category: "mounting",
    type: "wall_bracket",
    rackUnits: 0,
    weightLbs: 1.1,
    depthInches: 3.0,
    description: "Durable steel wall-mount bracket with adjustable clamps for MA-PWR-150WAC-ADP and MA-PWR-300WAC-ADP",
    datasheetPath: "Datasheets/Network/Cisco/Cisco Meraki MS Accessories Datasheet.pdf",
    image: "assets/images/products/unifi_uacc_rack_rails_slide.webp"
  },
  "4PT-KIT-T2-M": {
    sku: "4PT-KIT-T2-M",
    depthInches: 1.2,
    name: "Cisco Catalyst 9300-M 4-Post Equipment Rack Mount Kit",
    vendor: "Meraki",
    compatibleVendors: ["Cisco", "Meraki"],
    msrp: 120,
    category: "mounting",
    type: "sliding_rails",
    rackUnits: 1,
    weightLbs: 3.5,
    description: "Cisco Meraki 4-post equipment rack mount rail kit for C9300-M, C9300L-M, C9300X-M, and MS390 switches",
        datasheetPath: "Datasheets/Network/Cisco/Cisco Catalyst Cloud Managed Accessories Datasheet.pdf",
        image: "assets/images/products/unifi_uacc_rack_rails_slide.webp"
    },
  "19-CMP-KIT-T1": {
    sku: "19-CMP-KIT-T1",
    depthInches: 1.2,
    name: "Cisco 19\" Recessed Rack Mount Extension Kit",
    vendor: "Cisco",
    compatibleVendors: ["Cisco", "Meraki"],
    msrp: 95,
    category: "mounting",
    type: "rack_ears",
    rackUnits: 1,
    weightLbs: 1.2,
    description: "Recesses switch by 2 to 4 inches to allow cabinet door clearance for high-density patch cables and transceivers",
        datasheetPath: "Datasheets/Network/Cisco/nb-06-cat9300-swit-ser-cte-en.pdf",
        image: "assets/images/products/unifi_uacc_pro_max_16_rm.webp"
    },

  // Juniper Networks 4-Post & Wall Mounts
  "EX-4PST-RMK": {
    sku: "EX-4PST-RMK",
    depthInches: 1.2,
    name: "Juniper Adjustable 4-Post Rack Mount Kit (24\"-36\")",
    vendor: "Juniper",
    msrp: 95,
    category: "mounting",
    type: "sliding_rails",
    rackUnits: 1,
    weightLbs: 3.2,
    description: "Adjustable 4-post equipment rail kit for 1U Juniper EX4300, EX4400, and SRX deep-chassis switches",
        datasheetPath: "Datasheets/Network/Juniper/ex4400-hardware-guide.pdf",
        image: "assets/images/products/juniper_ex_4pst_rmk.webp"
    },
  "EX-RMK": {
    sku: "EX-RMK",
    depthInches: 1.2,
    name: "Juniper Standard 19\" 2-Post Replacement Rack Ears",
    vendor: "Juniper",
    msrp: 45,
    category: "mounting",
    type: "rack_ears",
    rackUnits: 1,
    weightLbs: 0.8,
    description: "Replacement 19-inch front mounting brackets and screws for Juniper EX switches",
        datasheetPath: "Datasheets/Network/Juniper/ex4100-hardware-guide.pdf",
        image: "assets/images/products/juniper_ex_4pst_rmk.webp"
    },

  // Ruckus CommScope 4-Post Mounts
  "ICX-RMK-4POST-TL": {
    sku: "ICX-RMK-4POST-TL",
    depthInches: 1.2,
    name: "Ruckus Universal Tool-Less 4-Post Rack Mount Kit",
    vendor: "Ruckus",
    msrp: 110,
    category: "mounting",
    type: "sliding_rails",
    rackUnits: 1,
    weightLbs: 3.4,
    description: "Tool-less 4-post equipment shelf rail kit for ICX 7450, 7550, 7650, and 7850 switches",
        datasheetPath: "Datasheets/Network/Ruckus/RUCKUS ICX 7550 Switch Data Sheet.pdf",
        image: "assets/images/products/unifi_uacc_rack_rails_slide.webp"
    },
  "XBR-R000295": {
    sku: "XBR-R000295",
    depthInches: 1.2,
    name: "Ruckus Universal 4-Post Fixed Rack Mount Kit (24\"-32\")",
    vendor: "Ruckus",
    msrp: 95,
    category: "mounting",
    type: "sliding_rails",
    rackUnits: 1,
    weightLbs: 3.2,
    description: "FRU Universal 4-post fixed rack mount kit for ICX 7450, 7550, 7650, and 7750",
        datasheetPath: "Datasheets/Network/Ruckus/RUCKUS ICX 7450 Switch Data Sheet.pdf",
        image: "assets/images/products/unifi_uacc_rack_rails_slide.webp"
    },
  "EX2300-C-RMK": {
    sku: "EX2300-C-RMK",
    depthInches: 1.2,
    name: "Juniper EX2300-C Compact Switch 19-Inch 1U Rack Mount Kit",
    vendor: "Juniper",
    compatibleModels: ["EX2300-C-12T", "EX2300-C-12P"],
    msrp: 85,
    category: "mounting",
    type: "rack_kit",
    rackUnits: 1,
    weightLbs: 1.4,
    description: "19-inch 1U rack-mount adapter ears for fanless compact Juniper EX2300-C-12T and EX2300-C-12P switches"
  },
  "EX4100-F-12-RMK": {
    sku: "EX4100-F-12-RMK",
    depthInches: 1.2,
    name: "Juniper EX4100-F-12 Compact Switch 19-Inch 1U Rack Mount Kit",
    vendor: "Juniper",
    compatibleModels: ["EX4100-F-12T", "EX4100-F-12P"],
    msrp: 105,
    category: "mounting",
    type: "rack_kit",
    rackUnits: 1,
    weightLbs: 1.5,
    description: "19-inch 1U rack-mount kit for compact Juniper EX4100-F-12T and EX4100-F-12P switches"
  },
  "ICX-RMK-C": {
    sku: "ICX-RMK-C",
    depthInches: 1.2,
    name: "Ruckus ICX Compact Switch 19-Inch 1U Universal Rack Mount Kit",
    vendor: "Ruckus",
    compatibleModels: ["ICX7150-C10ZP", "ICX7150-C12P", "ICX8200-C08PF", "ICX8200-C08ZP", "ICX8100-C08PF", "ICX8100-C16P"],
    msrp: 95,
    category: "mounting",
    type: "rack_kit",
    rackUnits: 1,
    weightLbs: 1.6,
    description: "19-inch 1U rack-mount bracket kit for compact fanless Ruckus ICX 7150-C, 8100-C, and 8200-C switches"
  },
  "AT-RKMT-J14": {
    sku: "AT-RKMT-J14",
    depthInches: 1.2,
    name: "Allied Telesis 19-Inch 1U Half-Width Switch Rack Mount Kit",
    vendor: "Allied Telesis",
    compatibleModels: ["AT-x230-10GP", "AT-x230-10GT", "AT-GS980MX/10HSm", "AT-GS970EMX/10"],
    msrp: 85,
    category: "mounting",
    type: "rack_kit",
    rackUnits: 1,
    weightLbs: 1.5,
    description: "19-inch 1U rack-mount shelf/ear kit for compact 10-port Allied Telesis x230, GS970EMX, and GS980MX switches"
  }
};
window.MOUNTING_CATALOG = MOUNTING_CATALOG;

// ==========================================
// 5. MASTER OPTICS & INTERCONNECT DATABASE
// ==========================================
const OPTICS_LIST = [
  // ----------------------------------------
  // A. Dedicated Proprietary Stacking & StackPower Cables
  // ----------------------------------------
  // Cisco StackPower Cables (Pools power across stack units)
  { vendor: "Cisco", compatibleVendors: ["Cisco", "Meraki"], sku: "CAB-SPWR-35CM", name: "Cisco C9350 StackPower+ 55V Interconnect Cable (35cm)", speed: "Power", speedRank: 0, formFactor: "StackPower", medium: "stackpower", msrp: 110, lengthMeters: 0.35, reach: "35cm", industrial: false, datasheetPath: "Datasheets/Network/Cisco/c9350-series-smart-switches-ds.pdf", image: "assets/images/products/unifi_usp_cable.webp" },
  { vendor: "Cisco", compatibleVendors: ["Cisco", "Meraki"], sku: "CAB-SPWR-100CM", name: "Cisco C9350 StackPower+ 55V Interconnect Cable (100cm)", speed: "Power", speedRank: 0, formFactor: "StackPower", medium: "stackpower", msrp: 160, lengthMeters: 1.0, reach: "100cm", industrial: false, datasheetPath: "Datasheets/Network/Cisco/c9350-series-smart-switches-ds.pdf", image: "assets/images/products/unifi_usp_cable.webp" },
  { vendor: "Cisco", compatibleVendors: ["Cisco", "Meraki"], sku: "CAB-SPWR-30CM", name: "Cisco Catalyst StackPower Cable (30cm)", speed: "Power", speedRank: 0, formFactor: "StackPower", medium: "stackpower", msrp: 95, lengthMeters: 0.3, reach: "30cm", industrial: false, datasheetPath: "Datasheets/Network/Cisco/nb-06-cat9300-swit-ser-cte-en.pdf", image: "assets/images/products/unifi_usp_cable.webp" },
  { vendor: "Cisco", compatibleVendors: ["Cisco", "Meraki"], sku: "CAB-SPWR-150CM", name: "Cisco Catalyst StackPower Cable (150cm)", speed: "Power", speedRank: 0, formFactor: "StackPower", medium: "stackpower", msrp: 145, lengthMeters: 1.5, reach: "150cm", industrial: false, datasheetPath: "Datasheets/Network/Cisco/nb-06-cat9300-swit-ser-cte-en.pdf", image: "assets/images/products/unifi_usp_cable.webp" },
  { vendor: "Meraki", compatibleVendors: ["Cisco", "Meraki"], sku: "CAB-SPWR-30CM-M", name: "Meraki Catalyst 9300-M StackPower Cable (30cm)", speed: "Power", speedRank: 0, formFactor: "StackPower", medium: "stackpower", msrp: 95, lengthMeters: 0.3, reach: "30cm", industrial: false, datasheetPath: "Datasheets/Network/Cisco/Cisco Catalyst Cloud Managed Accessories Datasheet.pdf", image: "assets/images/products/unifi_usp_cable.webp" },
  { vendor: "Meraki", compatibleVendors: ["Cisco", "Meraki"], sku: "CAB-SPWR-150CM-M", name: "Meraki Catalyst 9300-M StackPower Cable (150cm)", speed: "Power", speedRank: 0, formFactor: "StackPower", medium: "stackpower", msrp: 145, lengthMeters: 1.5, reach: "150cm", industrial: false, datasheetPath: "Datasheets/Network/Cisco/Cisco Catalyst Cloud Managed Accessories Datasheet.pdf", image: "assets/images/products/unifi_usp_cable.webp" },

  // Cisco Catalyst StackWise-480 / StackWise-1T Stacking Cables
  { vendor: "Cisco", compatibleVendors: ["Cisco", "Meraki"], sku: "STACK-T1A-50CM", name: "Cisco C9350 StackWise-1.6T Type 1A Stacking Cable (0.5m)", speed: "1600G", speedRank: 1600, formFactor: "Stacking", medium: "stacking", msrp: 225, lengthMeters: 0.5, reach: "0.5m", industrial: false, datasheetPath: "Datasheets/Network/Cisco/c9350-series-smart-switches-ds.pdf", image: "assets/images/products/unifi_uacc_dac_qsfp28.webp" },
  { vendor: "Cisco", compatibleVendors: ["Cisco", "Meraki"], sku: "STACK-T1A-1M", name: "Cisco C9350 StackWise-1.6T Type 1A Stacking Cable (1m)", speed: "1600G", speedRank: 1600, formFactor: "Stacking", medium: "stacking", msrp: 275, lengthMeters: 1, reach: "1m", industrial: false, datasheetPath: "Datasheets/Network/Cisco/c9350-series-smart-switches-ds.pdf", image: "assets/images/products/unifi_uacc_dac_qsfp28.webp" },
  { vendor: "Cisco", compatibleVendors: ["Cisco", "Meraki"], sku: "STACK-T1A-3M", name: "Cisco C9350 StackWise-1.6T Type 1A Stacking Cable (3m)", speed: "1600G", speedRank: 1600, formFactor: "Stacking", medium: "stacking", msrp: 375, lengthMeters: 3, reach: "3m", industrial: false, datasheetPath: "Datasheets/Network/Cisco/c9350-series-smart-switches-ds.pdf", image: "assets/images/products/unifi_uacc_dac_qsfp28.webp" },
  { vendor: "Cisco", compatibleVendors: ["Cisco", "Meraki"], sku: "STACK-T1-50CM", name: "Cisco Catalyst StackWise-480 Stacking Cable (0.5m)", speed: "480G", speedRank: 480, formFactor: "Stacking", medium: "stacking", msrp: 195, lengthMeters: 0.5, reach: "0.5m", industrial: false },
  { vendor: "Cisco", compatibleVendors: ["Cisco", "Meraki"], sku: "STACK-T1-1M", name: "Cisco Catalyst StackWise-480 Stacking Cable (1m)", speed: "480G", speedRank: 480, formFactor: "Stacking", medium: "stacking", msrp: 245, lengthMeters: 1, reach: "1m", industrial: false },
  { vendor: "Cisco", compatibleVendors: ["Cisco", "Meraki"], sku: "STACK-T1-3M", name: "Cisco Catalyst StackWise-480 Stacking Cable (3m)", speed: "480G", speedRank: 480, formFactor: "Stacking", medium: "stacking", msrp: 345, lengthMeters: 3, reach: "3m", industrial: false },
  { vendor: "Meraki", compatibleVendors: ["Cisco", "Meraki"], sku: "STACK-T1-50CM-M", name: "Catalyst Meraki 480G Stacking Cable (0.5m)", speed: "480G", speedRank: 480, formFactor: "Stacking", medium: "stacking", msrp: 195, lengthMeters: 0.5, reach: "0.5m", industrial: false },
  { vendor: "Meraki", compatibleVendors: ["Cisco", "Meraki"], sku: "STACK-T1-1M-M", name: "Catalyst Meraki 480G Stacking Cable (1m)", speed: "480G", speedRank: 480, formFactor: "Stacking", medium: "stacking", msrp: 245, lengthMeters: 1, reach: "1m", industrial: false },
  { vendor: "Meraki", compatibleVendors: ["Cisco", "Meraki"], sku: "STACK-T1-3M-M", name: "Catalyst Meraki 480G Stacking Cable (3m)", speed: "480G", speedRank: 480, formFactor: "Stacking", medium: "stacking", msrp: 345, lengthMeters: 3, reach: "3m", industrial: false },

  // Cisco Catalyst 9300L Type 3A & 9200L Type 4 Stacking Cables
  { vendor: "Meraki", compatibleVendors: ["Cisco", "Meraki"], sku: "STACK-T3A-50CM-M", name: "Catalyst 9300L Type 3A Stacking Cable (0.5m)", speed: "320G", speedRank: 320, formFactor: "Stacking", medium: "stacking", msrp: 175, lengthMeters: 0.5, reach: "0.5m", industrial: false },
  { vendor: "Meraki", compatibleVendors: ["Cisco", "Meraki"], sku: "STACK-T3A-1M-M", name: "Catalyst 9300L Type 3A Stacking Cable (1m)", speed: "320G", speedRank: 320, formFactor: "Stacking", medium: "stacking", msrp: 215, lengthMeters: 1, reach: "1m", industrial: false },
  { vendor: "Meraki", compatibleVendors: ["Cisco", "Meraki"], sku: "STACK-T3A-3M-M", name: "Catalyst 9300L Type 3A Stacking Cable (3m)", speed: "320G", speedRank: 320, formFactor: "Stacking", medium: "stacking", msrp: 315, lengthMeters: 3, reach: "3m", industrial: false },
  { vendor: "Cisco", compatibleVendors: ["Cisco", "Meraki"], sku: "STACK-T4-50CM", name: "Cisco Catalyst StackWise-1T Stacking Cable (0.5m)", speed: "1000G", speedRank: 1000, formFactor: "Stacking", medium: "stacking", msrp: 280, lengthMeters: 0.5, reach: "0.5m", industrial: false },
  { vendor: "Cisco", compatibleVendors: ["Cisco", "Meraki"], sku: "STACK-T4-1M", name: "Cisco Catalyst StackWise-1T Stacking Cable (1m)", speed: "1000G", speedRank: 1000, formFactor: "Stacking", medium: "stacking", msrp: 320, lengthMeters: 1, reach: "1m", industrial: false },
  { vendor: "Cisco", compatibleVendors: ["Cisco", "Meraki"], sku: "STACK-T4-3M", name: "Cisco Catalyst StackWise-1T Stacking Cable (3m)", speed: "1000G", speedRank: 1000, formFactor: "Stacking", medium: "stacking", msrp: 420, lengthMeters: 3, reach: "3m", industrial: false },
  { vendor: "Meraki", compatibleVendors: ["Cisco", "Meraki"], sku: "STACK-T4-50CM-M", name: "Catalyst 9200/9300X Type 4 Stacking Cable (0.5m)", speed: "160G", speedRank: 160, formFactor: "Stacking", medium: "stacking", msrp: 195, lengthMeters: 0.5, reach: "0.5m", industrial: false },
  { vendor: "Meraki", compatibleVendors: ["Cisco", "Meraki"], sku: "STACK-T4-1M-M", name: "Catalyst 9200/9300X Type 4 Stacking Cable (1m)", speed: "160G", speedRank: 160, formFactor: "Stacking", medium: "stacking", msrp: 245, lengthMeters: 1, reach: "1m", industrial: false },
  { vendor: "Meraki", compatibleVendors: ["Cisco", "Meraki"], sku: "STACK-T4-3M-M", name: "Catalyst 9200/9300X Type 4 Stacking Cable (3m)", speed: "160G", speedRank: 160, formFactor: "Stacking", medium: "stacking", msrp: 345, lengthMeters: 3, reach: "3m", industrial: false },
  { sku: "C9300L-STAK-KIT2-M", name: "Cisco Catalyst 9300L-M 320G Stacking Kit (2 Stack Adapters + 0.5m Type-3 Cable)", vendor: "Cisco", compatibleVendors: ["Cisco", "Meraki"], speed: "320G", formFactor: "Stacking Kit", medium: "stacking", reach: "0.5m", lengthMeters: 0.5, msrp: 1150, description: "Hardware stacking kit for Catalyst 9300L-M switches including 2 stack modules and 50cm stacking cable", datasheetPath: "Datasheets/Network/Cisco/Cisco Catalyst Cloud Managed Accessories Datasheet.pdf", image: "assets/images/products/unifi_uacc_dac_qsfp28.webp" },
  { sku: "MA-CBL-120G-50CM", name: "Meraki MS390 120G Hardware Stacking Cable (50cm)", vendor: "Meraki", compatibleVendors: ["Meraki", "Cisco"], speed: "120G", formFactor: "StackWise", medium: "stacking", reach: "0.5m", lengthMeters: 0.5, msrp: 165, description: "High-speed 120G physical stacking cable (0.5m) for Cisco Meraki MS390 switches", datasheetPath: "Datasheets/Network/Cisco/Cisco Catalyst Cloud Managed Accessories Datasheet.pdf", image: "assets/images/products/unifi_uacc_dac_qsfp28.webp" },
  { sku: "MA-CBL-120G-1M", name: "Meraki MS390 120G Hardware Stacking Cable (1m)", vendor: "Meraki", compatibleVendors: ["Meraki", "Cisco"], speed: "120G", formFactor: "StackWise", medium: "stacking", reach: "1m", lengthMeters: 1.0, msrp: 215, description: "High-speed 120G physical stacking cable (1m) for Cisco Meraki MS390 switches", datasheetPath: "Datasheets/Network/Cisco/Cisco Catalyst Cloud Managed Accessories Datasheet.pdf", image: "assets/images/products/unifi_uacc_dac_qsfp28.webp" },
  { sku: "MA-CBL-120G-3M", name: "Meraki MS390 120G Hardware Stacking Cable (3m)", vendor: "Meraki", compatibleVendors: ["Meraki", "Cisco"], speed: "120G", formFactor: "StackWise", medium: "stacking", reach: "3m", lengthMeters: 3.0, msrp: 315, description: "High-speed 120G physical stacking cable (3m) for Cisco Meraki MS390 switches", datasheetPath: "Datasheets/Network/Cisco/Cisco Catalyst Cloud Managed Accessories Datasheet.pdf", image: "assets/images/products/unifi_uacc_dac_qsfp28.webp" },
  { sku: "MA-CBL-SPWR-30CM", name: "Meraki MS390 StackPower Cable (30cm)", vendor: "Meraki", compatibleVendors: ["Meraki", "Cisco"], speed: "StackPower", formFactor: "StackPower", medium: "stackpower", reach: "0.3m", lengthMeters: 0.3, msrp: 95, description: "30cm StackPower power-sharing interconnect cable for Meraki MS390 and Catalyst 9300-M", datasheetPath: "Datasheets/Network/Cisco/Cisco Catalyst Cloud Managed Accessories Datasheet.pdf", image: "assets/images/products/unifi_usp_cable.webp" },
  { sku: "MA-CBL-SPWR-150CM", name: "Meraki MS390 StackPower Cable (150cm)", vendor: "Meraki", compatibleVendors: ["Meraki", "Cisco"], speed: "StackPower", formFactor: "StackPower", medium: "stackpower", reach: "1.5m", lengthMeters: 1.5, msrp: 145, description: "150cm StackPower ring-closing power-sharing cable for Meraki MS390 and Catalyst 9300-M", datasheetPath: "Datasheets/Network/Cisco/Cisco Catalyst Cloud Managed Accessories Datasheet.pdf", image: "assets/images/products/unifi_usp_cable.webp" },
  { sku: "C9200L-STACK-KIT", vendor: "Cisco", compatibleVendors: ["Cisco", "Meraki"], name: "Cisco Catalyst 9200L Stacking Kit (2 Adapters + 1 0.5m Cable)", speed: "80G", speedRank: 80, formFactor: "Stacking", medium: "stacking", msrp: 1050, lengthMeters: 0.5, reach: "0.5m", industrial: false },

  // Meraki MS210/MS225/MS250/MS350/MS355 Hardware Stacking
  { vendor: "Meraki", sku: "MA-CBL-40G-50CM", name: "Meraki 40G Stacking Cable (0.5m, MS210/MS225/MS250/MS350)", speed: "40G", speedRank: 40, formFactor: "Stacking", medium: "stacking", msrp: 145, lengthMeters: 0.5, reach: "0.5m", industrial: false },
  { vendor: "Meraki", sku: "MA-CBL-40G-1M", name: "Meraki 40G Stacking Cable (1m, MS210/MS225/MS250/MS350)", speed: "40G", speedRank: 40, formFactor: "Stacking", medium: "stacking", msrp: 180, lengthMeters: 1, reach: "1m", industrial: false },
  { vendor: "Meraki", sku: "MA-CBL-40G-3M", name: "Meraki 40G Stacking Cable (3m, MS210/MS225/MS250/MS350)", speed: "40G", speedRank: 40, formFactor: "Stacking", medium: "stacking", msrp: 240, lengthMeters: 3, reach: "3m", industrial: false },
  { vendor: "Meraki", sku: "MA-CBL-100G-50CM", name: "Meraki 100G QSFP28 Stacking Cable (0.5m, MS355)", speed: "100G", speedRank: 100, formFactor: "Stacking", medium: "stacking", msrp: 245, lengthMeters: 0.5, reach: "0.5m", industrial: false },
  { vendor: "Meraki", sku: "MA-CBL-100G-1M", name: "Meraki 100G QSFP28 Stacking Cable (1m, MS355)", speed: "100G", speedRank: 100, formFactor: "Stacking", medium: "stacking", msrp: 295, lengthMeters: 1, reach: "1m", industrial: false },
  { vendor: "Meraki", sku: "MA-CBL-100G-3M", name: "Meraki 100G QSFP28 Stacking Cable (3m, MS355)", speed: "100G", speedRank: 100, formFactor: "Stacking", medium: "stacking", msrp: 395, lengthMeters: 3, reach: "3m", industrial: false },
  { vendor: "Meraki", sku: "STACK-DAC-1M", name: "Meraki MS350/MS355 Hardware Stacking Cable (1m)", speed: "40G", speedRank: 40, formFactor: "Stacking", medium: "stacking", msrp: 180, lengthMeters: 1, reach: "1m", industrial: false },
  { vendor: "Meraki", sku: "STACK-DAC-3M", name: "Meraki MS350/MS355 Hardware Stacking Cable (3m)", speed: "40G", speedRank: 40, formFactor: "Stacking", medium: "stacking", msrp: 240, lengthMeters: 3, reach: "3m", industrial: false },

  // Ruckus ICX QSFP+ & QSFP28 Stacking Cables
  { vendor: "Ruckus", sku: "40G-QSFP-C-0051", name: "Ruckus 40G QSFP+ Direct Attach Stacking Cable (0.5m)", speed: "40G", speedRank: 40, formFactor: "DAC", medium: "stacking", msrp: 125, lengthMeters: 0.5, reach: "0.5m", industrial: false },
  { vendor: "Ruckus", sku: "40G-QSFP-C-0101", name: "Ruckus 40G QSFP+ Direct Attach Stacking Cable (1m)", speed: "40G", speedRank: 40, formFactor: "DAC", medium: "stacking", msrp: 150, lengthMeters: 1, reach: "1m", industrial: false },
  { vendor: "Ruckus", sku: "40G-QSFP-C-0301", name: "Ruckus 40G QSFP+ Direct Attach Stacking Cable (3m)", speed: "40G", speedRank: 40, formFactor: "DAC", medium: "stacking", msrp: 195, lengthMeters: 3, reach: "3m", industrial: false },
  { vendor: "Ruckus", sku: "ICX-STACK-0.5M", name: "Ruckus ICX QSFP+ Dedicated Hardware Stacking Cable (0.5m)", speed: "40G", speedRank: 40, formFactor: "Stacking", medium: "stacking", msrp: 125, lengthMeters: 0.5, reach: "0.5m", industrial: false },
  { vendor: "Ruckus", sku: "ICX-STACK-1M", name: "Ruckus ICX QSFP+ Dedicated Hardware Stacking Cable (1m)", speed: "40G", speedRank: 40, formFactor: "Stacking", medium: "stacking", msrp: 145, lengthMeters: 1, reach: "1m", industrial: false },
  { vendor: "Ruckus", sku: "ICX-STACK-3M", name: "Ruckus ICX QSFP+ Dedicated Hardware Stacking Cable (3m)", speed: "40G", speedRank: 40, formFactor: "Stacking", medium: "stacking", msrp: 185, lengthMeters: 3, reach: "3m", industrial: false },

  // Juniper Virtual Chassis Port (VCP) & QSFP+ Stacking Cables
  { vendor: "Juniper", sku: "QFX-QSFP-DAC-50CM", name: "Juniper 40G QSFP+ Virtual Chassis Direct Attach Cable (0.5m)", speed: "40G", speedRank: 40, formFactor: "DAC", medium: "stacking", msrp: 180, lengthMeters: 0.5, reach: "0.5m", industrial: false },
  { vendor: "Juniper", sku: "QFX-QSFP-DAC-1M", name: "Juniper 40G QSFP+ Virtual Chassis Direct Attach Cable (1m)", speed: "40G", speedRank: 40, formFactor: "DAC", medium: "stacking", msrp: 220, lengthMeters: 1, reach: "1m", industrial: false },
  { vendor: "Juniper", sku: "QFX-QSFP-DAC-3M", name: "Juniper 40G QSFP+ Virtual Chassis Direct Attach Cable (3m)", speed: "40G", speedRank: 40, formFactor: "DAC", medium: "stacking", msrp: 275, lengthMeters: 3, reach: "3m", industrial: false },
  { vendor: "Juniper", sku: "EX-CBL-VCP-50CM", name: "Juniper Virtual Chassis Port (VCP) Cable (0.5m)", speed: "40G", speedRank: 40, formFactor: "VCP", medium: "stacking", msrp: 145, lengthMeters: 0.5, reach: "0.5m", industrial: false },
  { vendor: "Juniper", sku: "EX-CBL-VCP-1M", name: "Juniper Virtual Chassis Port (VCP) Cable (1m)", speed: "40G", speedRank: 40, formFactor: "VCP", medium: "stacking", msrp: 175, lengthMeters: 1, reach: "1m", industrial: false },
  { vendor: "Juniper", sku: "EX-CBL-VCP-3M", name: "Juniper Virtual Chassis Port (VCP) Cable (3m)", speed: "40G", speedRank: 40, formFactor: "VCP", medium: "stacking", msrp: 225, lengthMeters: 3, reach: "3m", industrial: false },
  { vendor: "Juniper", sku: "EX-CBL-VCP-5M", name: "Juniper Virtual Chassis Port (VCP) Cable (5m)", speed: "40G", speedRank: 40, formFactor: "VCP", medium: "stacking", msrp: 295, lengthMeters: 5, reach: "5m", industrial: false },
  { vendor: "Juniper", sku: "EX-QSFP-40GE-DAC-50CM", name: "Juniper Virtual Chassis QSFP+ Dedicated Stacking Cable (0.5m)", speed: "40G", speedRank: 40, formFactor: "Stacking", medium: "stacking", msrp: 165, lengthMeters: 0.5, reach: "0.5m", industrial: false },
  { vendor: "Juniper", sku: "EX-QSFP-40GE-DAC-1M", name: "Juniper Virtual Chassis QSFP+ Dedicated Stacking Cable (1m)", speed: "40G", speedRank: 40, formFactor: "Stacking", medium: "stacking", msrp: 195, lengthMeters: 1, reach: "1m", industrial: false },
  { vendor: "Juniper", sku: "EX-QSFP-40GE-DAC-3M", name: "Juniper Virtual Chassis QSFP+ Dedicated Stacking Cable (3m)", speed: "40G", speedRank: 40, formFactor: "Stacking", medium: "stacking", msrp: 245, lengthMeters: 3, reach: "3m", industrial: false },
  { vendor: "Allied Telesis", sku: "AT-STACKQS", name: "Allied Telesis x930/x950 40G QSFP+ Stacking Module & Cable Kit", speed: "40G", speedRank: 40, formFactor: "Stacking", medium: "stacking", msrp: 450, lengthMeters: 1, reach: "1m", industrial: false, datasheetPath: "Datasheets/Network/Allied Telesis/ati-x930series-ds.pdf" },
  { vendor: "Allied Telesis", sku: "AT-StackXG", name: "Allied Telesis x930 Dual 40G HiStack Stacking Module & Cable Kit", speed: "40G", speedRank: 40, formFactor: "Stacking", medium: "stacking", msrp: 450, lengthMeters: 1, reach: "1m", industrial: false, datasheetPath: "Datasheets/Network/Allied Telesis/ati-x930series-ds.pdf" },
  { vendor: "Allied Telesis", sku: "AT-QSFP-DD-1CU", name: "Allied Telesis 400G QSFP-DD Direct Attach Copper / Stacking Cable (1m)", speed: "400G", speedRank: 400, formFactor: "DAC", medium: "stacking", msrp: 495, lengthMeters: 1, reach: "1m", industrial: false, datasheetPath: "Datasheets/Network/Allied Telesis/ati-x980-series-ds.pdf" },
  { vendor: "Fortinet", sku: "FG-TRAN-SFP+SR", name: "Fortinet 10GBASE-SR SFP+ Multi-Mode Transceiver (300m)", speed: "10G", speedRank: 10, formFactor: "SFP+", medium: "mmf", msrp: 550, industrial: false },
  { vendor: "Fortinet", sku: "FG-TRAN-SFP+LR", name: "Fortinet 10GBASE-LR SFP+ Single-Mode Transceiver (10km)", speed: "10G", speedRank: 10, formFactor: "SFP+", medium: "smf", msrp: 950, industrial: false },
  { vendor: "Fortinet", sku: "FG-TRAN-GC", name: "Fortinet 1000BASE-T RJ45 Copper SFP Transceiver", speed: "1G", speedRank: 1, formFactor: "SFP", medium: "copper", msrp: 195, industrial: false },

  // ----------------------------------------
  // B. Direct Attach Copper (DAC) Cables
  // ----------------------------------------
  // 0.5-Meter DAC Cables
  { vendor: "UniFi", sku: "UACC-DAC-SFP10-0.5M", name: "UniFi 10G SFP+ Direct Attach Copper Cable (0.5m)", speed: "10G", speedRank: 10, formFactor: "DAC", medium: "dac", msrp: 20, lengthMeters: 0.5, reach: "0.5m", industrial: false },
  { vendor: "UniFi", sku: "UACC-DAC-SFP28-0.5M", name: "UniFi 25G SFP28 Direct Attach Copper Cable (0.5m)", speed: "25G", speedRank: 25, formFactor: "DAC", medium: "dac", msrp: 32, lengthMeters: 0.5, reach: "0.5m", industrial: false },
  { vendor: "Meraki", sku: "MA-CBL-TA-50CM", name: "Meraki 10G SFP+ Direct Attach Copper Cable (0.5m)", speed: "10G", speedRank: 10, formFactor: "DAC", medium: "dac", msrp: 110, lengthMeters: 0.5, reach: "0.5m", industrial: false },
  { vendor: "Cisco", sku: "SFP-H10GB-CU50CM", name: "Cisco 10GBASE-CU SFP+ Direct Attach Copper Cable (0.5m)", speed: "10G", speedRank: 10, formFactor: "DAC", medium: "dac", msrp: 105, lengthMeters: 0.5, reach: "0.5m", industrial: false },
  { vendor: "Juniper", sku: "EX-SFP-10GE-DAC-50CM", name: "Juniper 10G SFP+ Direct Attach Copper (0.5m)", speed: "10G", speedRank: 10, formFactor: "DAC", medium: "dac", msrp: 95, lengthMeters: 0.5, reach: "0.5m", industrial: false },
  { vendor: "AMG", sku: "AMG-DAC-10G-0.5M", name: "AMG Industrial 10G SFP+ DAC Cable (0.5m)", speed: "10G", speedRank: 10, formFactor: "DAC", medium: "dac", msrp: 75, lengthMeters: 0.5, reach: "0.5m", industrial: true , datasheetPath: "Datasheets/Network/AMG/SFP-DAC-10G Series Datasheet D39265-01.pdf" },

  // 1-Meter DAC Cables
  { vendor: "UniFi", sku: "UACC-DAC-SFP10-1M", name: "UniFi 10G SFP+ Direct Attach Copper Cable (1m)", speed: "10G", speedRank: 10, formFactor: "DAC", medium: "dac", msrp: 25, lengthMeters: 1, reach: "1m", industrial: false },
  { vendor: "UniFi", sku: "UACC-DAC-SFP28-1M", name: "UniFi 25G SFP28 Direct Attach Copper Cable (1m)", speed: "25G", speedRank: 25, formFactor: "DAC", medium: "dac", msrp: 39, lengthMeters: 1, reach: "1m", industrial: false },
  { vendor: "UniFi", sku: "UACC-DAC-QSFP28-1M", name: "UniFi 100G QSFP28 Direct Attach Copper Cable (1m)", speed: "100G", speedRank: 100, formFactor: "DAC", medium: "dac", msrp: 89, lengthMeters: 1, reach: "1m", industrial: false, datasheetPath: "Datasheets/Network/Ubiquiti/UniFi 100G Direct Attach Cable - Tech Specs.pdf" },
  { vendor: "Cisco", sku: "SFP-H10GB-CU1M", name: "Cisco 10GBASE-CU SFP+ Direct Attach Copper Cable (1m)", speed: "10G", speedRank: 10, formFactor: "DAC", medium: "dac", msrp: 115, lengthMeters: 1, reach: "1m", industrial: false },
  { vendor: "Cisco", sku: "QSFP-H40G-CU1M", name: "Cisco 40GBASE-CR4 QSFP+ Direct Attach Copper Cable (1m)", speed: "40G", speedRank: 40, formFactor: "DAC", medium: "dac", msrp: 280, lengthMeters: 1, reach: "1m", industrial: false },
  { vendor: "Meraki", sku: "MA-CBL-TA-1M", name: "Meraki 10G SFP+ Direct Attach Copper Cable (1m)", speed: "10G", speedRank: 10, formFactor: "DAC", medium: "dac", msrp: 120, lengthMeters: 1, reach: "1m", industrial: false },
  { vendor: "Meraki", sku: "SFP-H25G-CU1M", name: "Cisco 25G SFP28 Direct Attach Copper Cable (1m)", speed: "25G", speedRank: 25, formFactor: "DAC", medium: "dac", msrp: 195, lengthMeters: 1, reach: "1m", industrial: false },
  { vendor: "Meraki", sku: "QSFP-100G-CU1M", name: "Cisco 100G QSFP28 Direct Attach Copper Cable (1m)", speed: "100G", speedRank: 100, formFactor: "DAC", medium: "dac", msrp: 340, lengthMeters: 1, reach: "1m", industrial: false },
  { vendor: "Fortinet", sku: "FN-CBL-SFP+1", name: "Fortinet 10G SFP+ Passive Direct Attach Copper Cable (1m)", speed: "10G", speedRank: 10, formFactor: "DAC", medium: "dac", msrp: 95, lengthMeters: 1, reach: "1m", industrial: false },
  { vendor: "Fortinet", sku: "FN-CBL-SFP28-1", name: "Fortinet 25G SFP28 Passive Direct Attach Copper Cable (1m)", speed: "25G", speedRank: 25, formFactor: "DAC", medium: "dac", msrp: 180, lengthMeters: 1, reach: "1m", industrial: false },
  { vendor: "Fortinet", sku: "FN-CBL-QSFP28-1", name: "Fortinet 100G QSFP28 Passive Direct Attach Copper Cable (1m)", speed: "100G", speedRank: 100, formFactor: "DAC", medium: "dac", msrp: 290, lengthMeters: 1, reach: "1m", industrial: false },
  { vendor: "Palo Alto", sku: "PAN-SFP-PLUS-CU-1M", name: "Palo Alto 10G SFP+ Direct Attach Copper Cable (1m)", speed: "10G", speedRank: 10, formFactor: "DAC", medium: "dac", msrp: 110, lengthMeters: 1, reach: "1m", industrial: false },
  { vendor: "Palo Alto", sku: "PAN-SFP28-CU-1M", name: "Palo Alto 25G SFP28 Direct Attach Copper Cable (1m)", speed: "25G", speedRank: 25, formFactor: "DAC", medium: "dac", msrp: 195, lengthMeters: 1, reach: "1m", industrial: false },
  { vendor: "Palo Alto", sku: "PAN-QSFP28-CU-1M", name: "Palo Alto 100G QSFP28 Direct Attach Copper Cable (1m)", speed: "100G", speedRank: 100, formFactor: "DAC", medium: "dac", msrp: 320, lengthMeters: 1, reach: "1m", industrial: false },
  { vendor: "Ruckus", sku: "10G-SFPP-TWX-0101", name: "Ruckus 10G SFP+ Direct Attach Copper Cable (1m)", speed: "10G", speedRank: 10, formFactor: "DAC", medium: "dac", msrp: 95, lengthMeters: 1, reach: "1m", industrial: false },
  { vendor: "Ruckus", sku: "25G-SFP28-TWX-0101", name: "Ruckus 25G SFP28 Direct Attach Copper Cable (1m)", speed: "25G", speedRank: 25, formFactor: "DAC", medium: "dac", msrp: 160, lengthMeters: 1, reach: "1m", industrial: false },
  { vendor: "Ruckus", sku: "100G-QSFP28-TWX-0101", name: "Ruckus 100G QSFP28 Direct Attach Copper Cable (1m)", speed: "100G", speedRank: 100, formFactor: "DAC", medium: "dac", msrp: 290, lengthMeters: 1, reach: "1m", industrial: false },
  { vendor: "Juniper", sku: "EX-SFP-10GE-DAC-1M", name: "Juniper 10G SFP+ Direct Attach Copper (1m)", speed: "10G", speedRank: 10, formFactor: "DAC", medium: "dac", msrp: 110, lengthMeters: 1, reach: "1m", industrial: false },
  { vendor: "Juniper", sku: "JNP-25G-DAC-1M", name: "Juniper 25G SFP28 Direct Attach Copper (1m)", speed: "25G", speedRank: 25, formFactor: "DAC", medium: "dac", msrp: 175, lengthMeters: 1, reach: "1m", industrial: false },
  { vendor: "Juniper", sku: "JNP-100G-DAC-1M", name: "Juniper 100G QSFP28 Direct Attach Copper (1m)", speed: "100G", speedRank: 100, formFactor: "DAC", medium: "dac", msrp: 310, lengthMeters: 1, reach: "1m", industrial: false },
  { vendor: "AMG", sku: "AMG-DAC-10G-1M", name: "AMG Industrial 10G SFP+ DAC Cable (1m)", speed: "10G", speedRank: 10, formFactor: "DAC", medium: "dac", msrp: 85, lengthMeters: 1, reach: "1m", industrial: true , datasheetPath: "Datasheets/Network/AMG/SFP-DAC-10G Series Datasheet D39265-01.pdf" },
  { vendor: "Allied Telesis", sku: "AT-SP10TW1", name: "Allied Telesis 10G SFP+ Direct Attach Cable (1m)", speed: "10G", speedRank: 10, formFactor: "DAC", medium: "dac", msrp: 95, lengthMeters: 1, reach: "1m", industrial: false },
  { vendor: "Allied Telesis", sku: "AT-QSFP28-1CU", name: "Allied Telesis 100G QSFP28 Direct Attach Cable (1m)", speed: "100G", speedRank: 100, formFactor: "DAC", medium: "dac", msrp: 290, lengthMeters: 1, reach: "1m", industrial: false },

  // 2-Meter DAC Cables
  { vendor: "UniFi", sku: "UACC-DAC-SFP10-2M", name: "UniFi 10G SFP+ Direct Attach Copper Cable (2m)", speed: "10G", speedRank: 10, formFactor: "DAC", medium: "dac", msrp: 30, lengthMeters: 2, reach: "2m", industrial: false },
  { vendor: "UniFi", sku: "UACC-DAC-SFP28-2M", name: "UniFi 25G SFP28 Direct Attach Copper Cable (2m)", speed: "25G", speedRank: 25, formFactor: "DAC", medium: "dac", msrp: 45, lengthMeters: 2, reach: "2m", industrial: false },
  { vendor: "UniFi", sku: "UACC-DAC-QSFP28-2M", name: "UniFi 100G QSFP28 Direct Attach Copper Cable (2m)", speed: "100G", speedRank: 100, formFactor: "DAC", medium: "dac", msrp: 119, lengthMeters: 2, reach: "2m", industrial: false, datasheetPath: "Datasheets/Network/Ubiquiti/UniFi 100G Direct Attach Cable - Tech Specs.pdf" },
  { vendor: "Cisco", sku: "SFP-H10GB-CU2M", name: "Cisco 10GBASE-CU SFP+ Direct Attach Copper Cable (2m)", speed: "10G", speedRank: 10, formFactor: "DAC", medium: "dac", msrp: 145, lengthMeters: 2, reach: "2m", industrial: false },
  { vendor: "Cisco", sku: "SFP-H25G-CU2M", name: "Cisco 25G SFP28 Direct Attach Copper Cable (2m)", speed: "25G", speedRank: 25, formFactor: "DAC", medium: "dac", msrp: 220, lengthMeters: 2, reach: "2m", industrial: false },
  { vendor: "Ruckus", sku: "10G-SFPP-TWX-0201", name: "Ruckus 10G SFP+ Direct Attach Copper Cable (2m)", speed: "10G", speedRank: 10, formFactor: "DAC", medium: "dac", msrp: 115, lengthMeters: 2, reach: "2m", industrial: false },
  { vendor: "Juniper", sku: "EX-SFP-10GE-DAC-2M", name: "Juniper 10G SFP+ Direct Attach Copper (2m)", speed: "10G", speedRank: 10, formFactor: "DAC", medium: "dac", msrp: 135, lengthMeters: 2, reach: "2m", industrial: false },
  { vendor: "AMG", sku: "AMG-DAC-10G-2M", name: "AMG Industrial 10G SFP+ DAC Cable (2m)", speed: "10G", speedRank: 10, formFactor: "DAC", medium: "dac", msrp: 95, lengthMeters: 2, reach: "2m", industrial: true , datasheetPath: "Datasheets/Network/AMG/SFP-DAC-10G Series Datasheet D39265-01.pdf" },

  // 3-Meter DAC Cables
  { vendor: "UniFi", sku: "UACC-DAC-SFP10-3M", name: "UniFi 10G SFP+ Direct Attach Copper Cable (3m)", speed: "10G", speedRank: 10, formFactor: "DAC", medium: "dac", msrp: 35, lengthMeters: 3, reach: "3m", industrial: false },
  { vendor: "UniFi", sku: "UACC-DAC-SFP28-3M", name: "UniFi 25G SFP28 Direct Attach Copper Cable (3m)", speed: "25G", speedRank: 25, formFactor: "DAC", medium: "dac", msrp: 52, lengthMeters: 3, reach: "3m", industrial: false },
  { vendor: "UniFi", sku: "UACC-DAC-QSFP28-3M", name: "UniFi 100G QSFP28 Direct Attach Copper Cable (3m)", speed: "100G", speedRank: 100, formFactor: "DAC", medium: "dac", msrp: 149, lengthMeters: 3, reach: "3m", industrial: false, datasheetPath: "Datasheets/Network/Ubiquiti/UniFi 100G Direct Attach Cable - Tech Specs.pdf" },
  { vendor: "Meraki", sku: "MA-CBL-TA-3M", name: "Meraki 10G SFP+ Direct Attach Copper Cable (3m)", speed: "10G", speedRank: 10, formFactor: "DAC", medium: "dac", msrp: 160, lengthMeters: 3, reach: "3m", industrial: false },
  { vendor: "Cisco", sku: "SFP-H10GB-CU3M", name: "Cisco 10GBASE-CU SFP+ Direct Attach Copper Cable (3m)", speed: "10G", speedRank: 10, formFactor: "DAC", medium: "dac", msrp: 165, lengthMeters: 3, reach: "3m", industrial: false },
  { vendor: "Cisco", sku: "SFP-H25G-CU3M", name: "Cisco 25G SFP28 Direct Attach Copper Cable (3m)", speed: "25G", speedRank: 25, formFactor: "DAC", medium: "dac", msrp: 250, lengthMeters: 3, reach: "3m", industrial: false },
  { vendor: "Ruckus", sku: "10G-SFPP-TWX-0301", name: "Ruckus 10G SFP+ Direct Attach Copper Cable (3m)", speed: "10G", speedRank: 10, formFactor: "DAC", medium: "dac", msrp: 135, lengthMeters: 3, reach: "3m", industrial: false },
  { vendor: "Ruckus", sku: "25G-SFP28-TWX-0301", name: "Ruckus 25G SFP28 Direct Attach Copper Cable (3m)", speed: "25G", speedRank: 25, formFactor: "DAC", medium: "dac", msrp: 210, lengthMeters: 3, reach: "3m", industrial: false },
  { vendor: "Ruckus", sku: "100G-QSFP28-TWX-0301", name: "Ruckus 100G QSFP28 Direct Attach Copper Cable (3m)", speed: "100G", speedRank: 100, formFactor: "DAC", medium: "dac", msrp: 380, lengthMeters: 3, reach: "3m", industrial: false },
  { vendor: "Juniper", sku: "EX-SFP-10GE-DAC-3M", name: "Juniper 10G SFP+ Direct Attach Copper (3m)", speed: "10G", speedRank: 10, formFactor: "DAC", medium: "dac", msrp: 155, lengthMeters: 3, reach: "3m", industrial: false },
  { vendor: "Juniper", sku: "JNP-25G-DAC-3M", name: "Juniper 25G SFP28 Direct Attach Copper (3m)", speed: "25G", speedRank: 25, formFactor: "DAC", medium: "dac", msrp: 230, lengthMeters: 3, reach: "3m", industrial: false },
  { vendor: "Juniper", sku: "JNP-100G-DAC-3M", name: "Juniper 100G QSFP28 Direct Attach Copper (3m)", speed: "100G", speedRank: 100, formFactor: "DAC", medium: "dac", msrp: 390, lengthMeters: 3, reach: "3m", industrial: false },
  { vendor: "AMG", sku: "AMG-DAC-10G-3M", name: "AMG Industrial 10G SFP+ DAC Cable (3m)", speed: "10G", speedRank: 10, formFactor: "DAC", medium: "dac", msrp: 110, lengthMeters: 3, reach: "3m", industrial: true , datasheetPath: "Datasheets/Network/AMG/SFP-DAC-10G Series Datasheet D39265-01.pdf" },
  { vendor: "Allied Telesis", sku: "AT-SP10TW3", name: "Allied Telesis 10G SFP+ Direct Attach Cable (3m)", speed: "10G", speedRank: 10, formFactor: "DAC", medium: "dac", msrp: 125, lengthMeters: 3, reach: "3m", industrial: false },

  // 5-Meter DAC Cables
  { vendor: "UniFi", sku: "UACC-DAC-SFP28-5M", name: "UniFi 25G SFP28 Direct Attach Copper Cable (5m)", speed: "25G", speedRank: 25, formFactor: "DAC", medium: "dac", msrp: 69, lengthMeters: 5, reach: "5m", industrial: false },
  { vendor: "Cisco", sku: "SFP-H10GB-CU5M", name: "Cisco 10GBASE-CU SFP+ Direct Attach Copper Cable (5m)", speed: "10G", speedRank: 10, formFactor: "DAC", medium: "dac", msrp: 210, lengthMeters: 5, reach: "5m", industrial: false },
  { vendor: "Cisco", sku: "SFP-H25G-CU5M", name: "Cisco 25G SFP28 Direct Attach Copper Cable (5m)", speed: "25G", speedRank: 25, formFactor: "DAC", medium: "dac", msrp: 310, lengthMeters: 5, reach: "5m", industrial: false },
  { vendor: "Ruckus", sku: "10G-SFPP-TWX-0501", name: "Ruckus 10G SFP+ Direct Attach Copper Cable (5m)", speed: "10G", speedRank: 10, formFactor: "DAC", medium: "dac", msrp: 175, lengthMeters: 5, reach: "5m", industrial: false },
  { vendor: "Juniper", sku: "EX-SFP-10GE-DAC-5M", name: "Juniper 10G SFP+ Direct Attach Copper (5m)", speed: "10G", speedRank: 10, formFactor: "DAC", medium: "dac", msrp: 195, lengthMeters: 5, reach: "5m", industrial: false },
  { vendor: "Allied Telesis", sku: "AT-SP10TW5", name: "Allied Telesis 10G SFP+ Direct Attach Cable (5m)", speed: "10G", speedRank: 10, formFactor: "DAC", medium: "dac", msrp: 165, lengthMeters: 5, reach: "5m", industrial: false },

  // ----------------------------------------
  // C. Multimode Fiber (MMF) Transceivers
  // ----------------------------------------
  { vendor: "UniFi", sku: "UACC-OM-MM-1G-D", name: "UniFi 1G MMF SFP Transceiver (2-Pack)", speed: "1G", speedRank: 1, formFactor: "SFP", medium: "mmf", msrp: 38, packQty: 2, industrial: false , datasheetPath: "Datasheets/Network/Ubiquiti/UniFi 1G Multi-Mode Optical Module - Tech Specs.pdf" },
  { vendor: "UniFi", sku: "UACC-OM-MM-10G-D", name: "UniFi 10G MMF SFP+ Transceiver (2-Pack)", speed: "10G", speedRank: 10, formFactor: "SFP+", medium: "mmf", msrp: 76, packQty: 2, industrial: false,
        datasheetPath: "Datasheets/Network/Ubiquiti/UniFi 10G Multi-Mode Optical Module - Tech Specs.pdf",
        image: "assets/images/products/unifi_uacc_om_mm_10g_d.webp"
    },
  { vendor: "UniFi", sku: "UACC-OM-MM-25G-D", name: "UniFi 25G MMF SFP28 Transceiver (2-Pack)", speed: "25G", speedRank: 25, formFactor: "SFP28", medium: "mmf", wavelength: "850nm", reach: "100m", msrp: 120, packQty: 2, industrial: false },
  { vendor: "UniFi", sku: "UACC-OM-SFP28-SR", name: "UniFi 25G Multi-Mode SFP28 Optical Module (850nm, 100m)", speed: "25G", speedRank: 25, formFactor: "SFP28", medium: "mmf", wavelength: "850nm", reach: "100m", msrp: 49, industrial: false, datasheetPath: "Datasheets/Network/Ubiquiti/UniFi 25G Multi-Mode Optical Module - Tech Specs.pdf", image: "assets/images/products/unifi_uacc_om_sfp28_sr.webp" },
  { vendor: "UniFi", sku: "UACC-OM-MM-100G-D", name: "UniFi 100G MMF QSFP28 Transceiver", speed: "100G", speedRank: 100, formFactor: "QSFP28", medium: "mmf", wavelength: "850nm", reach: "100m", msrp: 299, industrial: false },
  { vendor: "UniFi", sku: "UACC-OM-QSFP28-SR4", name: "UniFi 100G SR4 Multi-Mode QSFP28 Optical Module (850nm, 100m, MPO-12)", speed: "100G", speedRank: 100, formFactor: "QSFP28", medium: "mmf", wavelength: "850nm", reach: "100m", msrp: 199, industrial: false, datasheetPath: "Datasheets/Network/Ubiquiti/UniFi 100G SR4 Multi-Mode Optical Module - Tech Specs.pdf", image: "assets/images/products/unifi_uacc_om_qsfp28_sr4.webp" },
  { vendor: "Cisco", sku: "GLC-SX-MMD", name: "Cisco 1000BASE-SX Multi-Mode SFP Transceiver (850nm, 550m, DOM)", speed: "1G", speedRank: 1, formFactor: "SFP", medium: "mmf", wavelength: "850nm", reach: "550m", msrp: 230, industrial: false },
  { vendor: "Cisco", sku: "SFP-10G-SR", name: "Cisco 10GBASE-SR Multi-Mode SFP+ Transceiver (850nm, 300m)", speed: "10G", speedRank: 10, formFactor: "SFP+", medium: "mmf", wavelength: "850nm", reach: "300m", msrp: 750, industrial: false },
  { vendor: "Cisco", sku: "QSFP-40G-SR4", name: "Cisco 40GBASE-SR4 Multi-Mode QSFP+ Transceiver (850nm, 150m, MPO-12)", speed: "40G", speedRank: 40, formFactor: "QSFP+", medium: "mmf", wavelength: "850nm", reach: "150m", msrp: 1900, industrial: false },
  { vendor: "Fortinet", sku: "FN-TRAN-SX", name: "Fortinet 1GBASE-SX Multi-Mode SFP Transceiver (850nm, 500m)", speed: "1G", speedRank: 1, formFactor: "SFP", medium: "mmf", wavelength: "850nm", reach: "500m", msrp: 180, industrial: false },
  { vendor: "Fortinet", sku: "FN-TRAN-SFP+SR", name: "Fortinet 10GBASE-SR Multi-Mode SFP+ Transceiver (850nm, 300m)", speed: "10G", speedRank: 10, formFactor: "SFP+", medium: "mmf", wavelength: "850nm", reach: "300m", msrp: 550, industrial: false },
  { vendor: "Fortinet", sku: "FN-TRAN-SFP28-SR", name: "Fortinet 25GBASE-SR Multi-Mode SFP28 Transceiver (850nm, 100m)", speed: "25G", speedRank: 25, formFactor: "SFP28", medium: "mmf", wavelength: "850nm", reach: "100m", msrp: 890, industrial: false },
  { vendor: "Fortinet", sku: "FN-TRAN-QSFP28-SR4", name: "Fortinet 100GBASE-SR4 Multi-Mode QSFP28 Transceiver (850nm, 100m, MPO-12)", speed: "100G", speedRank: 100, formFactor: "QSFP28", medium: "mmf", wavelength: "850nm", reach: "100m", msrp: 2200, industrial: false },
  { vendor: "Palo Alto", sku: "PAN-SFP-SX", name: "Palo Alto 1000BASE-SX Multi-Mode SFP Transceiver (850nm, 550m)", speed: "1G", speedRank: 1, formFactor: "SFP", medium: "mmf", wavelength: "850nm", reach: "550m", msrp: 210, industrial: false },
  { vendor: "Palo Alto", sku: "PAN-SFP-PLUS-SR", name: "Palo Alto 10GBASE-SR Multi-Mode SFP+ Transceiver (850nm, 300m)", speed: "10G", speedRank: 10, formFactor: "SFP+", medium: "mmf", wavelength: "850nm", reach: "300m", msrp: 650, industrial: false },
  { vendor: "Palo Alto", sku: "PAN-SFP28-25GBASE-SR", name: "Palo Alto 25GBASE-SR Multi-Mode SFP28 Transceiver (850nm, 100m)", speed: "25G", speedRank: 25, formFactor: "SFP28", medium: "mmf", wavelength: "850nm", reach: "100m", msrp: 950, industrial: false },
  { vendor: "Palo Alto", sku: "PAN-QSFP28-100GBASE-SR4", name: "Palo Alto 100GBASE-SR4 Multi-Mode QSFP28 Transceiver (850nm, 100m, MPO-12)", speed: "100G", speedRank: 100, formFactor: "QSFP28", medium: "mmf", wavelength: "850nm", reach: "100m", msrp: 2500, industrial: false },
  { vendor: "Meraki", sku: "MA-SFP-1GB-SX", name: "Meraki 1G Multi-Mode SFP (SX, 500m)", speed: "1G", speedRank: 1, formFactor: "SFP", medium: "mmf", msrp: 230, industrial: false },
  { vendor: "Meraki", sku: "MA-SFP-10GB-SR", name: "Meraki 10G Multi-Mode SFP+ (SR, 300m)", speed: "10G", speedRank: 10, formFactor: "SFP+", medium: "mmf", msrp: 750, industrial: false },
  { vendor: "Meraki", sku: "SFP-25G-SR-S", name: "Cisco 25G Multi-Mode SFP28 (SR, 100m)", speed: "25G", speedRank: 25, formFactor: "SFP28", medium: "mmf", msrp: 1100, industrial: false },
  { vendor: "Meraki", sku: "MA-QSFP-40G-SR4", name: "Meraki 40G Multi-Mode QSFP+ (SR4)", speed: "40G", speedRank: 40, formFactor: "QSFP+", medium: "mmf", msrp: 1900, industrial: false },
  { vendor: "Meraki", sku: "QSFP-100G-SR4-S", name: "Cisco 100G Multi-Mode QSFP28 (SR4)", speed: "100G", speedRank: 100, formFactor: "QSFP28", medium: "mmf", msrp: 2900, industrial: false },
  { vendor: "Ruckus", sku: "E1MG-SX-OM", name: "Ruckus 1G Multi-Mode SFP (SX, 500m)", speed: "1G", speedRank: 1, formFactor: "SFP", medium: "mmf", msrp: 180, industrial: false },
  { vendor: "Ruckus", sku: "10G-SFPP-SR", name: "Ruckus 10G Multi-Mode SFP+ (SR, 300m)", speed: "10G", speedRank: 10, formFactor: "SFP+", medium: "mmf", msrp: 550, industrial: false },
  { vendor: "Ruckus", sku: "25G-SFP28-SR", name: "Ruckus 25G Multi-Mode SFP28 (SR, 100m)", speed: "25G", speedRank: 25, formFactor: "SFP28", medium: "mmf", msrp: 850, industrial: false },
  { vendor: "Ruckus", sku: "40G-QSFP-SR4", name: "Ruckus 40G Multi-Mode QSFP+ (SR4)", speed: "40G", speedRank: 40, formFactor: "QSFP+", medium: "mmf", msrp: 1400, industrial: false },
  { vendor: "Ruckus", sku: "100G-QSFP28-SR4", name: "Ruckus 100G Multi-Mode QSFP28 (SR4)", speed: "100G", speedRank: 100, formFactor: "QSFP28", medium: "mmf", msrp: 2200, industrial: false },
  { vendor: "Juniper", sku: "EX-SFP-1GE-SX", name: "Juniper 1G Multi-Mode SFP (SX)", speed: "1G", speedRank: 1, formFactor: "SFP", medium: "mmf", msrp: 195, industrial: false },
  { vendor: "Juniper", sku: "EX-SFP-10GE-SR", name: "Juniper 10G Multi-Mode SFP+ (SR)", speed: "10G", speedRank: 10, formFactor: "SFP+", medium: "mmf", msrp: 620, industrial: false },
  { vendor: "Juniper", sku: "SFP-25G-SR", name: "Juniper 25G Multi-Mode SFP28 (SR)", speed: "25G", speedRank: 25, formFactor: "SFP28", medium: "mmf", msrp: 920, industrial: false },
  { vendor: "Juniper", sku: "JNP-QSFP-100G-SR4", name: "Juniper 100G Multi-Mode QSFP28 (SR4)", speed: "100G", speedRank: 100, formFactor: "QSFP28", medium: "mmf", msrp: 2400, industrial: false },
  { vendor: "AMG", sku: "SFP-MM-1G-SX05-85", name: "AMG Industrial 1G MMF SFP (-40°C to +85°C)", speed: "1G", speedRank: 1, formFactor: "SFP", medium: "mmf", msrp: 95, industrial: true , datasheetPath: "Datasheets/Network/AMG/SFP-1G Series Datasheet D39261-04.pdf" },
  { vendor: "AMG", sku: "SFP-MM-2.5G-SX", name: "AMG Industrial 2.5G MMF SFP (-40°C to +85°C)", speed: "2.5G", speedRank: 2.5, formFactor: "SFP", medium: "mmf", msrp: 145, industrial: true , datasheetPath: "Datasheets/Network/AMG/SFP-2.5G Series Datasheet D39263-04.pdf" },
  { vendor: "AMG", sku: "SFP-MM-10G-SR", name: "AMG Industrial 10G MMF SFP+ (-40°C to +85°C)", speed: "10G", speedRank: 10, formFactor: "SFP+", medium: "mmf", msrp: 220, industrial: true , datasheetPath: "Datasheets/Network/AMG/SFP-10G Series Datasheet D39264-04.pdf" },
  { vendor: "AMG", sku: "SFP-CU-1G", name: "AMG Industrial 1000Base-T RJ45 Copper SFP (-40°C to +85°C)", speed: "1G", speedRank: 1, formFactor: "SFP", medium: "copper", msrp: 110, industrial: true , datasheetPath: "Datasheets/Network/AMG/SFP-1G Series Datasheet D39261-04.pdf" },
  { vendor: "AMG", sku: "SFP-CU-10G", name: "AMG Industrial 10GBase-T RJ45 Copper SFP+ (-40°C to +85°C)", speed: "10G", speedRank: 10, formFactor: "SFP+", medium: "copper", msrp: 240, industrial: true , datasheetPath: "Datasheets/Network/AMG/SFP-10G Series Datasheet D39264-04.pdf" },
  { vendor: "AMG", sku: "SFP-ENC-1G", name: "AMG Industrial 1G Hardware Encrypted SFP Transceiver", speed: "1G", speedRank: 1, formFactor: "SFP", medium: "smf", msrp: 850, industrial: true , datasheetPath: "Datasheets/Network/AMG/SFP-ENC-1G Datasheet D39356-03.pdf" },
  { vendor: "Allied Telesis", sku: "AT-SPSX", name: "Allied Telesis 1G Multi-Mode SFP (SX, 550m)", speed: "1G", speedRank: 1, formFactor: "SFP", medium: "mmf", msrp: 160, industrial: false },
  { vendor: "Allied Telesis", sku: "AT-SP10SR", name: "Allied Telesis 10G Multi-Mode SFP+ (SR, 300m)", speed: "10G", speedRank: 10, formFactor: "SFP+", medium: "mmf", msrp: 490, industrial: false },
  { vendor: "Allied Telesis", sku: "AT-QSFP100-SR4", name: "Allied Telesis 100G Multi-Mode QSFP28 (SR4)", speed: "100G", speedRank: 100, formFactor: "QSFP28", medium: "mmf", msrp: 2400, industrial: false },

  // ----------------------------------------
  // D. Single Mode Fiber (SMF) Transceivers
  // ----------------------------------------
  { vendor: "UniFi", sku: "UACC-OM-SM-1G-D", name: "UniFi 1G Single-Mode SFP Transceiver (2-Pack)", speed: "1G", speedRank: 1, formFactor: "SFP", medium: "smf", msrp: 45, packQty: 2, industrial: false },
  { vendor: "UniFi", sku: "UACC-OM-SM-10G-D", name: "UniFi 10G Single-Mode SFP+ Transceiver (2-Pack)", speed: "10G", speedRank: 10, formFactor: "SFP+", medium: "smf", msrp: 95, packQty: 2, industrial: false,
        datasheetPath: "Datasheets/Network/Ubiquiti/UniFi 10G Single-Mode Optical Module - Tech Specs.pdf",
        image: "assets/images/products/unifi_uacc_om_sm_10g_d.webp"
    },
  { vendor: "Meraki", sku: "MA-SFP-1GB-LX", name: "Meraki 1G Single-Mode SFP (LX, 10km)", speed: "1G", speedRank: 1, formFactor: "SFP", medium: "smf", msrp: 450, industrial: false },
  { vendor: "Meraki", sku: "MA-SFP-10GB-LR", name: "Meraki 10G Single-Mode SFP+ (LR, 10km)", speed: "10G", speedRank: 10, formFactor: "SFP+", medium: "smf", msrp: 1400, industrial: false },
  { vendor: "Meraki", sku: "SFP-25G-LR-S", name: "Cisco 25G Single-Mode SFP28 (LR, 10km)", speed: "25G", speedRank: 25, formFactor: "SFP28", medium: "smf", msrp: 2200, industrial: false },
  { vendor: "Ruckus", sku: "E1MG-LX-OM", name: "Ruckus 1G Single-Mode SFP (LX, 10km)", speed: "1G", speedRank: 1, formFactor: "SFP", medium: "smf", msrp: 350, industrial: false },
  { vendor: "Ruckus", sku: "10G-SFPP-LR", name: "Ruckus 10G Single-Mode SFP+ (LR, 10km)", speed: "10G", speedRank: 10, formFactor: "SFP+", medium: "smf", msrp: 1100, industrial: false },
  { vendor: "Ruckus", sku: "100G-QSFP28-LR4", name: "Ruckus 100G Single-Mode QSFP28 (LR4, 10km)", speed: "100G", speedRank: 100, formFactor: "QSFP28", medium: "smf", msrp: 3950, industrial: false },
  { vendor: "Juniper", sku: "EX-SFP-1GE-LX", name: "Juniper 1G Single-Mode SFP (LX)", speed: "1G", speedRank: 1, formFactor: "SFP", medium: "smf", msrp: 380, industrial: false },
  { vendor: "Juniper", sku: "EX-SFP-10GE-LR", name: "Juniper 10G Single-Mode SFP+ (LR)", speed: "10G", speedRank: 10, formFactor: "SFP+", medium: "smf", msrp: 1250, industrial: false },
  { vendor: "Juniper", sku: "JNP-QSFP-100G-LR4", name: "Juniper 100G Single-Mode QSFP28 (LR4, 10km)", speed: "100G", speedRank: 100, formFactor: "QSFP28", medium: "smf", msrp: 4200, industrial: false },
  { vendor: "AMG", sku: "SFP-SM-1G-LX20-31", name: "AMG Industrial 1G SMF SFP (-40°C to +85°C)", speed: "1G", speedRank: 1, formFactor: "SFP", medium: "smf", msrp: 140, industrial: true , datasheetPath: "Datasheets/Network/AMG/SFP-1G Series Datasheet D39261-04.pdf" },
  { vendor: "AMG", sku: "SFP-SM-2.5G-LX", name: "AMG Industrial 2.5G SMF SFP (-40°C to +85°C)", speed: "2.5G", speedRank: 2.5, formFactor: "SFP", medium: "smf", msrp: 195, industrial: true , datasheetPath: "Datasheets/Network/AMG/SFP-2.5G Series Datasheet D39263-04.pdf" },
  { vendor: "AMG", sku: "SFP-SM-10G-LR", name: "AMG Industrial 10G SMF SFP+ (-40°C to +85°C)", speed: "10G", speedRank: 10, formFactor: "SFP+", medium: "smf", msrp: 360, industrial: true , datasheetPath: "Datasheets/Network/AMG/SFP-10G Series Datasheet D39264-04.pdf" },
  { vendor: "AMG", sku: "SFP-CW-1G-EX40-31", name: "AMG Industrial 1G CWDM SFP (40km, 1310nm, -40°C to +85°C)", speed: "1G", speedRank: 1, formFactor: "SFP", medium: "smf", msrp: 320, industrial: true , datasheetPath: "Datasheets/Network/AMG/SFP-CW-1G Series Datasheet D39262-03.pdf" },
  { vendor: "Allied Telesis", sku: "AT-SPLX10", name: "Allied Telesis 1G Single-Mode SFP (LX, 10km)", speed: "1G", speedRank: 1, formFactor: "SFP", medium: "smf", wavelength: "1310nm", reach: "10km", msrp: 280, industrial: false },
  { vendor: "Allied Telesis", sku: "AT-SP10LR", name: "Allied Telesis 10G Single-Mode SFP+ (LR, 10km)", speed: "10G", speedRank: 10, formFactor: "SFP+", medium: "smf", wavelength: "1310nm", reach: "10km", msrp: 980, industrial: false },
  { vendor: "Allied Telesis", sku: "AT-QSFP100-LR4", name: "Allied Telesis 100GBASE-LR4 Single-Mode QSFP28 Transceiver (1310nm, 10km)", speed: "100G", speedRank: 100, formFactor: "QSFP28", medium: "smf", wavelength: "1310nm", reach: "10km", msrp: 4100, industrial: false, datasheetPath: "Datasheets/Network/Allied Telesis/ati-x950series-ds.pdf" },
  { vendor: "UniFi", sku: "UACC-OM-SFP28-LR", name: "UniFi 25G Single-Mode SFP28 Optical Module (1310nm, 10km)", speed: "25G", speedRank: 25, formFactor: "SFP28", medium: "smf", wavelength: "1310nm", reach: "10km", msrp: 79, industrial: false, datasheetPath: "Datasheets/Network/Ubiquiti/UniFi 25G Single-Mode Optical Module - Tech Specs.pdf", image: "assets/images/products/unifi_uacc_om_sfp28_lr.webp" },
  { vendor: "UniFi", sku: "UACC-OM-QSFP28-LR4", name: "UniFi 100G LR4 Single-Mode QSFP28 Optical Module (1310nm LAN-WDM, 10km, Duplex LC)", speed: "100G", speedRank: 100, formFactor: "QSFP28", medium: "smf", wavelength: "1310nm", reach: "10km", msrp: 299, industrial: false, datasheetPath: "Datasheets/Network/Ubiquiti/UniFi 100G LR4 Single-Mode Optical Module - Tech Specs.pdf", image: "assets/images/products/unifi_uacc_om_qsfp28_lr4.webp" },
  { vendor: "Cisco", sku: "GLC-LH-SMD", name: "Cisco 1000BASE-LX/LH Single-Mode SFP Transceiver (1310nm, 10km, DOM)", speed: "1G", speedRank: 1, formFactor: "SFP", medium: "smf", wavelength: "1310nm", reach: "10km", msrp: 450, industrial: false },
  { vendor: "Cisco", sku: "SFP-10G-LR", name: "Cisco 10GBASE-LR Single-Mode SFP+ Transceiver (1310nm, 10km)", speed: "10G", speedRank: 10, formFactor: "SFP+", medium: "smf", wavelength: "1310nm", reach: "10km", msrp: 1400, industrial: false },
  { vendor: "Cisco", sku: "QSFP-40G-LR4", name: "Cisco 40GBASE-LR4 Single-Mode QSFP+ Transceiver (1310nm, 10km, Duplex LC)", speed: "40G", speedRank: 40, formFactor: "QSFP+", medium: "smf", wavelength: "1310nm", reach: "10km", msrp: 3400, industrial: false },
  { vendor: "Cisco", sku: "QSFP-100G-LR4-S", name: "Cisco 100GBASE-LR4 Single-Mode QSFP28 Transceiver (1310nm, 10km, Duplex LC)", speed: "100G", speedRank: 100, formFactor: "QSFP28", medium: "smf", wavelength: "1310nm", reach: "10km", msrp: 4800, industrial: false },
  { vendor: "Fortinet", sku: "FN-TRAN-LX", name: "Fortinet 1GBASE-LX Single-Mode SFP Transceiver (1310nm, 10km)", speed: "1G", speedRank: 1, formFactor: "SFP", medium: "smf", wavelength: "1310nm", reach: "10km", msrp: 320, industrial: false },
  { vendor: "Fortinet", sku: "FN-TRAN-SFP+LR", name: "Fortinet 10GBASE-LR Single-Mode SFP+ Transceiver (1310nm, 10km)", speed: "10G", speedRank: 10, formFactor: "SFP+", medium: "smf", wavelength: "1310nm", reach: "10km", msrp: 950, industrial: false },
  { vendor: "Fortinet", sku: "FN-TRAN-SFP28-LR", name: "Fortinet 25GBASE-LR Single-Mode SFP28 Transceiver (1310nm, 10km)", speed: "25G", speedRank: 25, formFactor: "SFP28", medium: "smf", wavelength: "1310nm", reach: "10km", msrp: 1650, industrial: false },
  { vendor: "Fortinet", sku: "FN-TRAN-QSFP28-LR4", name: "Fortinet 100GBASE-LR4 Single-Mode QSFP28 Transceiver (1310nm, 10km, Duplex LC)", speed: "100G", speedRank: 100, formFactor: "QSFP28", medium: "smf", wavelength: "1310nm", reach: "10km", msrp: 3900, industrial: false },
  { vendor: "Palo Alto", sku: "PAN-SFP-LX", name: "Palo Alto 1000BASE-LX Single-Mode SFP Transceiver (1310nm, 10km)", speed: "1G", speedRank: 1, formFactor: "SFP", medium: "smf", wavelength: "1310nm", reach: "10km", msrp: 390, industrial: false },
  { vendor: "Palo Alto", sku: "PAN-SFP-PLUS-LR", name: "Palo Alto 10GBASE-LR Single-Mode SFP+ Transceiver (1310nm, 10km)", speed: "10G", speedRank: 10, formFactor: "SFP+", medium: "smf", wavelength: "1310nm", reach: "10km", msrp: 1250, industrial: false },
  { vendor: "Palo Alto", sku: "PAN-SFP28-25GBASE-LR", name: "Palo Alto 25GBASE-LR Single-Mode SFP28 Transceiver (1310nm, 10km)", speed: "25G", speedRank: 25, formFactor: "SFP28", medium: "smf", wavelength: "1310nm", reach: "10km", msrp: 1800, industrial: false },

  // ----------------------------------------
  // E. Bi-Directional (BiDi / Simplex LC Single-Strand) Transceivers
  // ----------------------------------------
  { vendor: "UniFi", sku: "UACC-OM-SM-10G-D-BD", name: "UniFi 10G BiDi Single-Mode SFP+ Transceiver Pair (10km, Simplex LC)", speed: "10G", speedRank: 10, formFactor: "SFP+", medium: "smf", msrp: 129, industrial: false, bidi: true, reach: "10km" , datasheetPath: "Datasheets/Network/Ubiquiti/UniFi 10G Bidirectional Single-Mode Optical Module - Tech Specs.pdf" },
  { vendor: "UniFi", sku: "UACC-OM-SM-1G-D-BD", name: "UniFi 1G BiDi Single-Mode SFP Transceiver Pair (3km, Simplex LC)", speed: "1G", speedRank: 1, formFactor: "SFP", medium: "smf", msrp: 65, industrial: false, bidi: true, reach: "3km" , datasheetPath: "Datasheets/Network/Ubiquiti/UniFi 1G Bidirectional Single-Mode Optical Module - Tech Specs.pdf" },
  { vendor: "Cisco", sku: "GLC-BX-D", name: "Cisco 1G Single-Mode BiDi SFP Transceiver (10km, Simplex LC, Downstream)", speed: "1G", speedRank: 1, formFactor: "SFP", medium: "smf", msrp: 295, industrial: false, bidi: true, reach: "10km" },
  { vendor: "Cisco", sku: "GLC-BX-U", name: "Cisco 1G Single-Mode BiDi SFP Transceiver (10km, Simplex LC, Upstream)", speed: "1G", speedRank: 1, formFactor: "SFP", medium: "smf", msrp: 295, industrial: false, bidi: true, reach: "10km" },
  { vendor: "AMG", sku: "SFP-SM-10G-BX10", name: "AMG Industrial 10G BiDi SFP+ Transceiver (10km, Simplex LC, -40°C to +85°C)", speed: "10G", speedRank: 10, formFactor: "SFP+", medium: "smf", msrp: 390, industrial: true, bidi: true, reach: "10km" , datasheetPath: "Datasheets/Network/AMG/SFP-10G Series Datasheet D39264-04.pdf" },
  { vendor: "AMG", sku: "SFP-SM-1G-BX10", name: "AMG Industrial 1G BiDi SFP Transceiver (10km, Simplex LC, -40°C to +85°C)", speed: "1G", speedRank: 1, formFactor: "SFP", medium: "smf", msrp: 165, industrial: true, bidi: true, reach: "10km" , datasheetPath: "Datasheets/Network/AMG/SFP-1G Series Datasheet D39261-04.pdf" },

  // ----------------------------------------
  // F. Extended Reach (40km / 80km ER & ZR) Single-Mode Transceivers
  // ----------------------------------------
  { vendor: "Meraki", sku: "MA-SFP-10GB-ER", name: "Meraki 10G Single-Mode SFP+ (ER, 40km)", speed: "10G", speedRank: 10, formFactor: "SFP+", medium: "smf", msrp: 2600, industrial: false, reach: "40km" },
  { vendor: "Cisco", sku: "SFP-10G-ER", name: "Cisco 10GBASE-ER Single-Mode SFP+ (40km)", speed: "10G", speedRank: 10, formFactor: "SFP+", medium: "smf", msrp: 2450, industrial: false, reach: "40km" },
  { vendor: "Cisco", sku: "SFP-10G-ZR", name: "Cisco 10GBASE-ZR Single-Mode SFP+ (80km)", speed: "10G", speedRank: 10, formFactor: "SFP+", medium: "smf", msrp: 3800, industrial: false, reach: "80km" },
  { vendor: "Juniper", sku: "EX-SFP-10GE-ER", name: "Juniper 10G Single-Mode SFP+ (ER, 40km)", speed: "10G", speedRank: 10, formFactor: "SFP+", medium: "smf", msrp: 2250, industrial: false, reach: "40km" },
  { vendor: "Ruckus", sku: "10G-SFPP-ER", name: "Ruckus 10G Single-Mode SFP+ (ER, 40km)", speed: "10G", speedRank: 10, formFactor: "SFP+", medium: "smf", msrp: 1950, industrial: false, reach: "40km" },
  { vendor: "AMG", sku: "SFP-SM-10G-ER", name: "AMG Industrial 10G SMF SFP+ ER (40km, -40°C to +85°C)", speed: "10G", speedRank: 10, formFactor: "SFP+", medium: "smf", msrp: 680, industrial: true, reach: "40km" , datasheetPath: "Datasheets/Network/AMG/SFP-10G Series Datasheet D39264-04.pdf" },

  // ----------------------------------------
  // G. 3rd-Party Coded Optics & DACs (IronLink MSA & FS.com)
  // ----------------------------------------
  // IronLink 3rd-Party Coded Transceivers & DACs
  { vendor: "IronLink", sku: "IL-SFP-1G-SX", name: "IronLink 1G Multi-Mode SFP Transceiver (850nm, 550m, MSA Coded)", speed: "1G", speedRank: 1, formFactor: "SFP", medium: "mmf", msrp: 16, industrial: false, thirdParty: true },
  { vendor: "IronLink", sku: "IL-SFP-1G-LX", name: "IronLink 1G Single-Mode SFP Transceiver (1310nm, 10km, MSA Coded)", speed: "1G", speedRank: 1, formFactor: "SFP", medium: "smf", msrp: 22, industrial: false, thirdParty: true },
  { vendor: "IronLink", sku: "IL-SFP-1G-T", name: "IronLink 1000BASE-T RJ45 Copper SFP Transceiver (100m, MSA Coded)", speed: "1G", speedRank: 1, formFactor: "SFP", medium: "copper", msrp: 28, industrial: false, thirdParty: true },
  { vendor: "IronLink", sku: "IL-SFP10G-SR", name: "IronLink 10GBASE-SR Multi-Mode SFP+ Transceiver (850nm, 300m, MSA Coded)", speed: "10G", speedRank: 10, formFactor: "SFP+", medium: "mmf", msrp: 26, industrial: false, thirdParty: true },
  { vendor: "IronLink", sku: "IL-SFP10G-LR", name: "IronLink 10GBASE-LR Single-Mode SFP+ Transceiver (1310nm, 10km, MSA Coded)", speed: "10G", speedRank: 10, formFactor: "SFP+", medium: "smf", msrp: 36, industrial: false, thirdParty: true },
  { vendor: "IronLink", sku: "IL-SFP10G-T", name: "IronLink 10GBASE-T RJ45 Copper SFP+ Transceiver (30m, MSA Coded)", speed: "10G", speedRank: 10, formFactor: "SFP+", medium: "copper", msrp: 65, industrial: false, thirdParty: true },
  { vendor: "IronLink", sku: "IL-SFP28-25G-SR", name: "IronLink 25GBASE-SR Multi-Mode SFP28 Transceiver (850nm, 100m, MSA Coded)", speed: "25G", speedRank: 25, formFactor: "SFP28", medium: "mmf", msrp: 48, industrial: false, thirdParty: true },
  { vendor: "IronLink", sku: "IL-SFP28-25G-LR", name: "IronLink 25GBASE-LR Single-Mode SFP28 Transceiver (1310nm, 10km, MSA Coded)", speed: "25G", speedRank: 25, formFactor: "SFP28", medium: "smf", msrp: 78, industrial: false, thirdParty: true },
  { vendor: "IronLink", sku: "IL-QSFP-40G-SR4", name: "IronLink 40GBASE-SR4 Multi-Mode QSFP+ Transceiver (MSA Coded)", speed: "40G", speedRank: 40, formFactor: "QSFP+", medium: "mmf", msrp: 69, industrial: false, thirdParty: true },
  { vendor: "IronLink", sku: "IL-QSFP-40G-LR4", name: "IronLink 40GBASE-LR4 Single-Mode QSFP+ Transceiver (10km, MSA Coded)", speed: "40G", speedRank: 40, formFactor: "QSFP+", medium: "smf", msrp: 145, industrial: false, thirdParty: true },
  { vendor: "IronLink", sku: "IL-QSFP28-100G-SR4", name: "IronLink 100GBASE-SR4 Multi-Mode QSFP28 Transceiver (100m, MSA Coded)", speed: "100G", speedRank: 100, formFactor: "QSFP28", medium: "mmf", msrp: 115, industrial: false, thirdParty: true },
  { vendor: "IronLink", sku: "IL-QSFP28-100G-LR4", name: "IronLink 100GBASE-LR4 Single-Mode QSFP28 Transceiver (10km, MSA Coded)", speed: "100G", speedRank: 100, formFactor: "QSFP28", medium: "smf", msrp: 245, industrial: false, thirdParty: true },
  { vendor: "IronLink", sku: "IL-DAC-10G-0.5M", name: "IronLink 10G SFP+ Passive Direct Attach Copper Twinax Cable (0.5m, MSA Coded)", speed: "10G", speedRank: 10, formFactor: "DAC", medium: "dac", msrp: 16, lengthMeters: 0.5, reach: "0.5m", industrial: false, thirdParty: true },
  { vendor: "IronLink", sku: "IL-DAC-10G-1M", name: "IronLink 10G SFP+ Passive Direct Attach Copper Twinax Cable (1m, MSA Coded)", speed: "10G", speedRank: 10, formFactor: "DAC", medium: "dac", msrp: 19, lengthMeters: 1, reach: "1m", industrial: false, thirdParty: true },
  { vendor: "IronLink", sku: "IL-DAC-10G-2M", name: "IronLink 10G SFP+ Passive Direct Attach Copper Twinax Cable (2m, MSA Coded)", speed: "10G", speedRank: 10, formFactor: "DAC", medium: "dac", msrp: 24, lengthMeters: 2, reach: "2m", industrial: false, thirdParty: true },
  { vendor: "IronLink", sku: "IL-DAC-10G-3M", name: "IronLink 10G SFP+ Passive Direct Attach Copper Twinax Cable (3m, MSA Coded)", speed: "10G", speedRank: 10, formFactor: "DAC", medium: "dac", msrp: 28, lengthMeters: 3, reach: "3m", industrial: false, thirdParty: true },
  { vendor: "IronLink", sku: "IL-DAC-10G-5M", name: "IronLink 10G SFP+ Passive Direct Attach Copper Twinax Cable (5m, MSA Coded)", speed: "10G", speedRank: 10, formFactor: "DAC", medium: "dac", msrp: 36, lengthMeters: 5, reach: "5m", industrial: false, thirdParty: true },
  { vendor: "IronLink", sku: "IL-DAC-25G-1M", name: "IronLink 25G SFP28 Passive Direct Attach Copper Twinax Cable (1m, MSA Coded)", speed: "25G", speedRank: 25, formFactor: "DAC", medium: "dac", msrp: 32, lengthMeters: 1, reach: "1m", industrial: false, thirdParty: true },
  { vendor: "IronLink", sku: "IL-DAC-25G-3M", name: "IronLink 25G SFP28 Passive Direct Attach Copper Twinax Cable (3m, MSA Coded)", speed: "25G", speedRank: 25, formFactor: "DAC", medium: "dac", msrp: 45, lengthMeters: 3, reach: "3m", industrial: false, thirdParty: true },
  { vendor: "IronLink", sku: "IL-DAC-40G-1M", name: "IronLink 40G QSFP+ Passive Direct Attach Copper Twinax Cable (1m, MSA Coded)", speed: "40G", speedRank: 40, formFactor: "DAC", medium: "dac", msrp: 49, lengthMeters: 1, reach: "1m", industrial: false, thirdParty: true },
  { vendor: "IronLink", sku: "IL-DAC-100G-1M", name: "IronLink 100G QSFP28 Passive Direct Attach Copper Twinax Cable (1m, MSA Coded)", speed: "100G", speedRank: 100, formFactor: "DAC", medium: "dac", msrp: 69, lengthMeters: 1, reach: "1m", industrial: false, thirdParty: true },
  { vendor: "IronLink", sku: "IL-DAC-100G-3M", name: "IronLink 100G QSFP28 Passive Direct Attach Copper Twinax Cable (3m, MSA Coded)", speed: "100G", speedRank: 100, formFactor: "DAC", medium: "dac", msrp: 95, lengthMeters: 3, reach: "3m", industrial: false, thirdParty: true },

  // FS.com 3rd-Party Coded Transceivers & DACs
  { vendor: "FS.com", sku: "FS-SFP-1G-SX", name: "FS.com 1000BASE-SX Multi-Mode SFP Transceiver (850nm, 550m, Coded)", speed: "1G", speedRank: 1, formFactor: "SFP", medium: "mmf", msrp: 14, industrial: false, thirdParty: true },
  { vendor: "FS.com", sku: "FS-SFP-1G-LX", name: "FS.com 1000BASE-LX Single-Mode SFP Transceiver (1310nm, 10km, Coded)", speed: "1G", speedRank: 1, formFactor: "SFP", medium: "smf", msrp: 20, industrial: false, thirdParty: true },
  { vendor: "FS.com", sku: "FS-SFP-1G-T", name: "FS.com 1000BASE-T RJ45 Copper SFP Transceiver (100m, Coded)", speed: "1G", speedRank: 1, formFactor: "SFP", medium: "copper", msrp: 26, industrial: false, thirdParty: true },
  { vendor: "FS.com", sku: "FS-SFP-10GSR-85", name: "FS.com 10GBASE-SR Multi-Mode SFP+ Transceiver (850nm, 300m, Coded)", speed: "10G", speedRank: 10, formFactor: "SFP+", medium: "mmf", msrp: 24, industrial: false, thirdParty: true },
  { vendor: "FS.com", sku: "FS-SFP-10GLR-31", name: "FS.com 10GBASE-LR Single-Mode SFP+ Transceiver (1310nm, 10km, Coded)", speed: "10G", speedRank: 10, formFactor: "SFP+", medium: "smf", msrp: 34, industrial: false, thirdParty: true },
  { vendor: "FS.com", sku: "FS-SFP-10G-T", name: "FS.com 10GBASE-T RJ45 Copper SFP+ Transceiver (30m, Coded)", speed: "10G", speedRank: 10, formFactor: "SFP+", medium: "copper", msrp: 62, industrial: false, thirdParty: true },
  { vendor: "FS.com", sku: "FS-SFP28-25GSR-85", name: "FS.com 25GBASE-SR Multi-Mode SFP28 Transceiver (850nm, 100m, Coded)", speed: "25G", speedRank: 25, formFactor: "SFP28", medium: "mmf", msrp: 45, industrial: false, thirdParty: true },
  { vendor: "FS.com", sku: "FS-SFP28-25GLR-31", name: "FS.com 25GBASE-LR Single-Mode SFP28 Transceiver (1310nm, 10km, Coded)", speed: "25G", speedRank: 25, formFactor: "SFP28", medium: "smf", msrp: 75, industrial: false, thirdParty: true },
  { vendor: "FS.com", sku: "FS-QSFP-40GSR4", name: "FS.com 40GBASE-SR4 Multi-Mode QSFP+ Transceiver (Coded)", speed: "40G", speedRank: 40, formFactor: "QSFP+", medium: "mmf", msrp: 65, industrial: false, thirdParty: true },
  { vendor: "FS.com", sku: "FS-QSFP-40GLR4", name: "FS.com 40GBASE-LR4 Single-Mode QSFP+ Transceiver (10km, Coded)", speed: "40G", speedRank: 40, formFactor: "QSFP+", medium: "smf", msrp: 139, industrial: false, thirdParty: true },
  { vendor: "FS.com", sku: "FS-QSFP28-100GSR4", name: "FS.com 100GBASE-SR4 Multi-Mode QSFP28 Transceiver (100m, Coded)", speed: "100G", speedRank: 100, formFactor: "QSFP28", medium: "mmf", msrp: 110, industrial: false, thirdParty: true },
  { vendor: "FS.com", sku: "FS-QSFP28-100GLR4", name: "FS.com 100GBASE-LR4 Single-Mode QSFP28 Transceiver (10km, Coded)", speed: "100G", speedRank: 100, formFactor: "QSFP28", medium: "smf", msrp: 235, industrial: false, thirdParty: true },
  { vendor: "FS.com", sku: "FS-SFPP-PC005", name: "FS.com 10G SFP+ Passive Direct Attach Copper Twinax Cable (0.5m, Coded)", speed: "10G", speedRank: 10, formFactor: "DAC", medium: "dac", msrp: 15, lengthMeters: 0.5, reach: "0.5m", industrial: false, thirdParty: true },
  { vendor: "FS.com", sku: "FS-SFPP-PC01", name: "FS.com 10G SFP+ Passive Direct Attach Copper Twinax Cable (1m, Coded)", speed: "10G", speedRank: 10, formFactor: "DAC", medium: "dac", msrp: 18, lengthMeters: 1, reach: "1m", industrial: false, thirdParty: true },
  { vendor: "FS.com", sku: "FS-SFPP-PC02", name: "FS.com 10G SFP+ Passive Direct Attach Copper Twinax Cable (2m, Coded)", speed: "10G", speedRank: 10, formFactor: "DAC", medium: "dac", msrp: 22, lengthMeters: 2, reach: "2m", industrial: false, thirdParty: true },
  { vendor: "FS.com", sku: "FS-SFPP-PC03", name: "FS.com 10G SFP+ Passive Direct Attach Copper Twinax Cable (3m, Coded)", speed: "10G", speedRank: 10, formFactor: "DAC", medium: "dac", msrp: 26, lengthMeters: 3, reach: "3m", industrial: false, thirdParty: true },
  { vendor: "FS.com", sku: "FS-SFPP-PC05", name: "FS.com 10G SFP+ Passive Direct Attach Copper Twinax Cable (5m, Coded)", speed: "10G", speedRank: 10, formFactor: "DAC", medium: "dac", msrp: 34, lengthMeters: 5, reach: "5m", industrial: false, thirdParty: true },
  { vendor: "FS.com", sku: "FS-S28-PC01", name: "FS.com 25G SFP28 Passive Direct Attach Copper Twinax Cable (1m, Coded)", speed: "25G", speedRank: 25, formFactor: "DAC", medium: "dac", msrp: 29, lengthMeters: 1, reach: "1m", industrial: false, thirdParty: true },
  { vendor: "FS.com", sku: "FS-S28-PC03", name: "FS.com 25G SFP28 Passive Direct Attach Copper Twinax Cable (3m, Coded)", speed: "25G", speedRank: 25, formFactor: "DAC", medium: "dac", msrp: 42, lengthMeters: 3, reach: "3m", industrial: false, thirdParty: true },
  { vendor: "FS.com", sku: "FS-Q-PC01", name: "FS.com 40G QSFP+ Passive Direct Attach Copper Twinax Cable (1m, Coded)", speed: "40G", speedRank: 40, formFactor: "DAC", medium: "dac", msrp: 45, lengthMeters: 1, reach: "1m", industrial: false, thirdParty: true },
  { vendor: "FS.com", sku: "FS-Q28-PC01", name: "FS.com 100G QSFP28 Passive Direct Attach Copper Twinax Cable (1m, Coded)", speed: "100G", speedRank: 100, formFactor: "DAC", medium: "dac", msrp: 65, lengthMeters: 1, reach: "1m", industrial: false, thirdParty: true },
  { vendor: "Cisco", sku: "SFP-50G-SR-S", name: "Cisco 50GBASE-SR Multi-Mode SFP56 Transceiver (100m)", speed: "50G", speedRank: 50, formFactor: "SFP56", medium: "mmf", msrp: 1650, industrial: false, datasheetPath: "Datasheets/Network/Cisco/c9350-series-smart-switches-ds.pdf", image: "assets/images/products/unifi_uacc_om_sfp28_sr.webp" },
  { vendor: "Cisco", sku: "SFP-50G-LR-S", name: "Cisco 50GBASE-LR Single-Mode SFP56 Transceiver (10km)", speed: "50G", speedRank: 50, formFactor: "SFP56", medium: "smf", msrp: 3100, industrial: false, datasheetPath: "Datasheets/Network/Cisco/c9350-series-smart-switches-ds.pdf", image: "assets/images/products/unifi_uacc_om_sfp28_lr.webp" },
  { vendor: "Cisco", sku: "SFP-H50G-CU1M", name: "Cisco 50G SFP56 Passive Direct Attach Copper Cable (1m)", speed: "50G", speedRank: 50, formFactor: "DAC", medium: "dac", msrp: 260, lengthMeters: 1, reach: "1m", industrial: false, datasheetPath: "Datasheets/Network/Cisco/c9350-series-smart-switches-ds.pdf", image: "assets/images/products/unifi_uacc_dac_qsfp28.webp" },
  { vendor: "FS.com", sku: "FS-Q28-PC03", name: "FS.com 100G QSFP28 Passive Direct Attach Copper Twinax Cable (3m, Coded)", speed: "100G", speedRank: 100, formFactor: "DAC", medium: "dac", msrp: 89, lengthMeters: 3, reach: "3m", industrial: false, thirdParty: true },
  {"vendor":"UniFi","sku":"UACC-OM-QSFP28-PSM4","name":"UniFi 100G PSM4 Single-Mode QSFP28 Optical Transceiver (500m, MPO-12)","speed":"100G","speedRank":100,"formFactor":"QSFP28","medium":"smf","msrp":199,"reach":"500m","industrial":false,"datasheetPath":"Datasheets/Network/Ubiquiti/UniFi 100G PSM4 Single-Mode Optical Module - Tech Specs.pdf","image":"assets/images/products/unifi_uacc_om_qsfp28_lr4.webp"},
  {"vendor":"UniFi","sku":"UACC-OM-SFP10-1270","name":"UniFi 10G CWDM Single-Mode SFP+ Optical Module (1270–1610nm, 40km)","speed":"10G","speedRank":10,"formFactor":"SFP+","medium":"smf","msrp":149,"reach":"40km","industrial":false,"datasheetPath":"Datasheets/Network/Ubiquiti/UniFi 10G CWDM Single-Mode Optical Module - Tech Specs.pdf","image":"assets/images/products/unifi_uacc_om_sm_10g_d.webp"},
  {"vendor":"UniFi","sku":"UACC-Uplink-SFP28","name":"UniFi 10G/25G SFP28 Short-Range Direct Attach Uplink Cable (0.15m – 3m)","speed":"25G","speedRank":25,"formFactor":"DAC","medium":"dac","msrp":29,"lengthMeters":0.5,"reach":"0.5m","industrial":false,"datasheetPath":"Datasheets/Network/Ubiquiti/UniFi Uplink Cable - Tech Specs.pdf","image":"assets/images/products/unifi_uacc_dac_sfp28.webp"},
  {"vendor":"AMG","sku":"AMGSFP-VDSL2-C","name":"AMG Industrial Gigabit Ethernet VDSL2 SFP Central Office (Master) Module","speed":"1G","speedRank":1,"formFactor":"SFP","medium":"copper","msrp":265,"reach":"3km","industrial":true,"datasheetPath":"Datasheets/Network/AMG/AMGSFP-VDSL2-C_R Datasheet D39158-03.pdf","image":"assets/images/products/amg-sfp-cu-1g.webp"},
  {"vendor":"AMG","sku":"AMGSFP-VDSL2-R","name":"AMG Industrial Gigabit Ethernet VDSL2 SFP Remote (Subscriber) Module","speed":"1G","speedRank":1,"formFactor":"SFP","medium":"copper","msrp":265,"reach":"3km","industrial":true,"datasheetPath":"Datasheets/Network/AMG/AMGSFP-VDSL2-C_R Datasheet D39158-03.pdf","image":"assets/images/products/amg-sfp-cu-1g.webp"},
  {"vendor":"AMG","sku":"SFP-MM-100M-FX2-31","name":"AMG Industrial 100Base-FX Multi-Mode SFP Transceiver (2km, 1310nm, -40°C to +85°C)","speed":"100M","speedRank":0.1,"formFactor":"SFP","medium":"mmf","msrp":85,"reach":"2km","industrial":true,"datasheetPath":"Datasheets/Network/AMG/SFP-100M Series Datasheet D39260-03.pdf","image":"assets/images/products/amg-sfp-mm-1g.webp"},
  {"vendor":"AMG","sku":"SFP-SM-100M-LX20-31","name":"AMG Industrial 100Base-LX Single-Mode SFP Transceiver (20km, 1310nm, -40°C to +85°C)","speed":"100M","speedRank":0.1,"formFactor":"SFP","medium":"smf","msrp":115,"reach":"20km","industrial":true,"datasheetPath":"Datasheets/Network/AMG/SFP-100M Series Datasheet D39260-03.pdf","image":"assets/images/products/amg-sfp-sm-1g.webp"},
  {"vendor":"AMG","sku":"SFP-AOC-10G-10","name":"AMG Industrial 10G SFP+ Active Optical Cable (AOC, 10m, -40°C to +85°C)","speed":"10G","speedRank":10,"formFactor":"DAC","medium":"dac","msrp":195,"lengthMeters":10,"reach":"10m","industrial":true,"datasheetPath":"Datasheets/Network/AMG/SFP-AOC-10G Series Datasheet D39266-02.pdf","image":"assets/images/products/amg-dac-10g.webp"}
];

// ==========================================
// 6. OPTICS MATRIX LOOKUP (AUTO-CALCULATOR)
// ==========================================
const OPTICS_CATALOG = {
  "UniFi": {
    "1G": {
      "mmf": { sku: "UACC-OM-MM-1G-D", name: "UniFi 1G Multi-Mode SFP (2-Pack)", msrp: 38, packQty: 2 },
      "smf": { sku: "UACC-OM-SM-1G-D", name: "UniFi 1G Single-Mode SFP (2-Pack)", msrp: 45, packQty: 2 },
      "dac": null
    },
    "10G": {
      "mmf": { sku: "UACC-OM-MM-10G-D", name: "UniFi 10G Multi-Mode SFP+ (2-Pack)", msrp: 76, packQty: 2,
        datasheetPath: "Datasheets/Network/Ubiquiti/UniFi 10G Multi-Mode Optical Module - Tech Specs.pdf",
        image: "assets/images/products/unifi_uacc_om_mm_10g_d.webp"
    },
      "smf": { sku: "UACC-OM-SM-10G-D", name: "UniFi 10G Single-Mode SFP+ (2-Pack)", msrp: 95, packQty: 2,
        datasheetPath: "Datasheets/Network/Ubiquiti/UniFi 10G Single-Mode Optical Module - Tech Specs.pdf",
        image: "assets/images/products/unifi_uacc_om_sm_10g_d.webp"
    },
      "dac": { sku: "UACC-DAC-SFP10-1M", name: "UniFi 10G Direct Attach Cable (1m)", msrp: 25 }
    },
    "25G": {
      "mmf": { sku: "UACC-OM-SFP28-SR", name: "UniFi 25G Multi-Mode SFP28", msrp: 49,
        datasheetPath: "Datasheets/Network/Ubiquiti/UniFi 25G Multi-Mode Optical Module - Tech Specs.pdf",
        image: "assets/images/products/unifi_uacc_om_sfp28_sr.webp"
    },
      "smf": { sku: "UACC-OM-SFP28-LR", name: "UniFi 25G Single-Mode SFP28", msrp: 79,
        datasheetPath: "Datasheets/Network/Ubiquiti/UniFi 25G Single-Mode Optical Module - Tech Specs.pdf",
        image: "assets/images/products/unifi_uacc_om_sfp28_lr.webp"
    },
      "dac": { sku: "UACC-DAC-SFP28-1M", name: "UniFi 25G Direct Attach Cable (1m)", msrp: 39 }
    },
    "100G": {
      "mmf": { sku: "UACC-OM-QSFP28-SR4", name: "UniFi 100G Multi-Mode QSFP28 (SR4)", msrp: 199,
        datasheetPath: "Datasheets/Network/Ubiquiti/UniFi 100G SR4 Multi-Mode Optical Module - Tech Specs.pdf",
        image: "assets/images/products/unifi_uacc_om_qsfp28_sr4.webp"
    },
      "smf": { sku: "UACC-OM-QSFP28-LR4", name: "UniFi 100G Single-Mode QSFP28 (LR4)", msrp: 299,
        datasheetPath: "Datasheets/Network/Ubiquiti/UniFi 100G LR4 Single-Mode Optical Module - Tech Specs.pdf",
        image: "assets/images/products/unifi_uacc_om_qsfp28_lr4.webp"
    },
      "dac": { sku: "UACC-DAC-QSFP28-1M", name: "UniFi 100G Direct Attach Cable (1m)", msrp: 89 }
    }
  },
  "Meraki": {
    "1G": {
      "mmf": { sku: "MA-SFP-1GB-SX", name: "Meraki 1G Multi-Mode SFP", msrp: 230 },
      "smf": { sku: "MA-SFP-1GB-LX", name: "Meraki 1G Single-Mode SFP", msrp: 450 },
      "dac": null
    },
    "10G": {
      "mmf": { sku: "MA-SFP-10GB-SR", name: "Meraki 10G Multi-Mode SFP+", msrp: 750 },
      "smf": { sku: "MA-SFP-10GB-LR", name: "Meraki 10G Single-Mode SFP+", msrp: 1400 },
      "dac": { sku: "MA-CBL-TA-1M", name: "Meraki 10G Direct Attach Copper (1m)", msrp: 120 }
    },
    "25G": {
      "mmf": { sku: "SFP-25G-SR-S", name: "Cisco 25G Multi-Mode SFP28", msrp: 1100 },
      "smf": { sku: "SFP-25G-LR-S", name: "Cisco 25G Single-Mode SFP28", msrp: 2200 },
      "dac": { sku: "SFP-H25G-CU1M", name: "Cisco 25G Direct Attach Copper (1m)", msrp: 195 }
    },
    "40G": {
      "mmf": { sku: "MA-QSFP-40G-SR4", name: "Meraki 40G Multi-Mode QSFP+", msrp: 1900 },
      "smf": null,
      "dac": { sku: "MA-CBL-40G-1M", name: "Meraki 40G Direct Attach Copper (1m)", msrp: 180 }
    },
    "100G": {
      "mmf": { sku: "QSFP-100G-SR4-S", name: "Cisco 100G Multi-Mode QSFP28", msrp: 2900 },
      "smf": null,
      "dac": { sku: "QSFP-100G-CU1M", name: "Cisco 100G Direct Attach Copper (1m)", msrp: 340 }
    }
  },
  "Ruckus": {
    "1G": {
      "mmf": { sku: "E1MG-SX-OM", name: "Ruckus 1G Multi-Mode SFP", msrp: 180 },
      "smf": { sku: "E1MG-LX-OM", name: "Ruckus 1G Single-Mode SFP", msrp: 350 },
      "dac": null
    },
    "10G": {
      "mmf": { sku: "10G-SFPP-SR", name: "Ruckus 10G Multi-Mode SFP+", msrp: 550 },
      "smf": { sku: "10G-SFPP-LR", name: "Ruckus 10G Single-Mode SFP+", msrp: 1100 },
      "dac": { sku: "10G-SFPP-TWX-0101", name: "Ruckus 10G Direct Attach Copper (1m)", msrp: 95 }
    },
    "25G": {
      "mmf": { sku: "25G-SFP28-SR", name: "Ruckus 25G Multi-Mode SFP28", msrp: 850 },
      "smf": null,
      "dac": { sku: "25G-SFP28-TWX-0101", name: "Ruckus 25G Direct Attach Copper (1m)", msrp: 160 }
    },
    "40G": {
      "mmf": { sku: "40G-QSFP-SR4", name: "Ruckus 40G Multi-Mode QSFP+", msrp: 1400 },
      "smf": null,
      "dac": null
    },
    "100G": {
      "mmf": { sku: "100G-QSFP28-SR4", name: "Ruckus 100G Multi-Mode QSFP28", msrp: 2200 },
      "smf": { sku: "100G-QSFP28-LR4", name: "Ruckus 100G Single-Mode QSFP28 (10km)", msrp: 3950 },
      "dac": { sku: "100G-QSFP28-TWX-0101", name: "Ruckus 100G Direct Attach Copper (1m)", msrp: 290 }
    }
  },
  "Juniper": {
    "1G": {
      "mmf": { sku: "EX-SFP-1GE-SX", name: "Juniper 1G Multi-Mode SFP", msrp: 195 },
      "smf": { sku: "EX-SFP-1GE-LX", name: "Juniper 1G Single-Mode SFP", msrp: 380 },
      "dac": null
    },
    "10G": {
      "mmf": { sku: "EX-SFP-10GE-SR", name: "Juniper 10G Multi-Mode SFP+", msrp: 620 },
      "smf": { sku: "EX-SFP-10GE-LR", name: "Juniper 10G Single-Mode SFP+", msrp: 1250 },
      "dac": { sku: "EX-SFP-10GE-DAC-1M", name: "Juniper 10G Direct Attach Copper (1m)", msrp: 110 }
    },
    "25G": {
      "mmf": { sku: "SFP-25G-SR", name: "Juniper 25G Multi-Mode SFP28", msrp: 920 },
      "smf": null,
      "dac": { sku: "JNP-25G-DAC-1M", name: "Juniper 25G Direct Attach Copper (1m)", msrp: 175 }
    },
    "100G": {
      "mmf": { sku: "JNP-QSFP-100G-SR4", name: "Juniper 100G Multi-Mode QSFP28", msrp: 2400 },
      "smf": { sku: "JNP-QSFP-100G-LR4", name: "Juniper 100G Single-Mode QSFP28 (10km)", msrp: 4200 },
      "dac": { sku: "JNP-100G-DAC-1M", name: "Juniper 100G Direct Attach Copper (1m)", msrp: 310 }
    }
  },
  "AMG": {
    "1G": {
      "mmf": { sku: "SFP-MM-1G-SX05-85", name: "AMG Industrial 1G MMF SFP", msrp: 95 },
      "smf": { sku: "SFP-SM-1G-LX20-31", name: "AMG Industrial 1G SMF SFP", msrp: 140 },
      "dac": null
    },
    "2.5G": {
      "mmf": { sku: "SFP-MM-2.5G-SX", name: "AMG Industrial 2.5G MMF SFP", msrp: 145 },
      "smf": { sku: "SFP-SM-2.5G-LX", name: "AMG Industrial 2.5G SMF SFP", msrp: 195 },
      "dac": null
    },
    "10G": {
      "mmf": { sku: "SFP-MM-10G-SR", name: "AMG Industrial 10G MMF SFP+", msrp: 220 },
      "smf": { sku: "SFP-SM-10G-LR", name: "AMG Industrial 10G SMF SFP+", msrp: 360 },
      "dac": { sku: "AMG-DAC-10G-1M", name: "AMG Industrial 10G DAC Cable (1m)", msrp: 85 }
    }
  },
  "Allied Telesis": {
    "1G": {
      "mmf": { sku: "AT-SPSX", name: "Allied Telesis 1G Multi-Mode SFP", msrp: 160 },
      "smf": { sku: "AT-SPLX10", name: "Allied Telesis 1G Single-Mode SFP", msrp: 280 },
      "dac": null
    },
    "10G": {
      "mmf": { sku: "AT-SP10SR", name: "Allied Telesis 10G Multi-Mode SFP+", msrp: 490 },
      "smf": { sku: "AT-SP10LR", name: "Allied Telesis 10G Single-Mode SFP+", msrp: 980 },
      "dac": { sku: "AT-SP10TW1", name: "Allied Telesis 10G Direct Attach Cable (1m)", msrp: 95 }
    },
    "100G": {
      "mmf": { sku: "AT-QSFP100-SR4", name: "Allied Telesis 100G Multi-Mode QSFP28", msrp: 2400 },
      "smf": { sku: "AT-QSFP100-LR4", name: "Allied Telesis 100G Single-Mode QSFP28", msrp: 4100 },
      "dac": { sku: "AT-QSFP28-1CU", name: "Allied Telesis 100G Direct Attach Cable (1m)", msrp: 290 }
    }
  },
  "Fortinet": {
    "1G": {
      "mmf": { sku: "FN-TRAN-SX", name: "Fortinet 1G Multi-Mode SFP", msrp: 180 },
      "smf": { sku: "FN-TRAN-LX", name: "Fortinet 1G Single-Mode SFP", msrp: 320 },
      "dac": null
    },
    "10G": {
      "mmf": { sku: "FN-TRAN-SFP+SR", name: "Fortinet 10G Multi-Mode SFP+", msrp: 550 },
      "smf": { sku: "FN-TRAN-SFP+LR", name: "Fortinet 10G Single-Mode SFP+", msrp: 950 },
      "dac": { sku: "FN-CBL-SFP+1", name: "Fortinet 10G Direct Attach Copper (1m)", msrp: 95 }
    },
    "25G": {
      "mmf": { sku: "FN-TRAN-SFP28-SR", name: "Fortinet 25G Multi-Mode SFP28", msrp: 890 },
      "smf": { sku: "FN-TRAN-SFP28-LR", name: "Fortinet 25G Single-Mode SFP28", msrp: 1650 },
      "dac": { sku: "FN-CBL-SFP28-1", name: "Fortinet 25G Direct Attach Copper (1m)", msrp: 180 }
    },
    "100G": {
      "mmf": { sku: "FN-TRAN-QSFP28-SR4", name: "Fortinet 100G Multi-Mode QSFP28", msrp: 2200 },
      "smf": { sku: "FN-TRAN-QSFP28-LR4", name: "Fortinet 100G Single-Mode QSFP28", msrp: 3900 },
      "dac": { sku: "FN-CBL-QSFP28-1", name: "Fortinet 100G Direct Attach Copper (1m)", msrp: 290 }
    }
  },
  "Palo Alto": {
    "1G": {
      "mmf": { sku: "PAN-SFP-SX", name: "Palo Alto 1G Multi-Mode SFP", msrp: 210 },
      "smf": { sku: "PAN-SFP-LX", name: "Palo Alto 1G Single-Mode SFP", msrp: 390 },
      "dac": null
    },
    "10G": {
      "mmf": { sku: "PAN-SFP-PLUS-SR", name: "Palo Alto 10G Multi-Mode SFP+", msrp: 650 },
      "smf": { sku: "PAN-SFP-PLUS-LR", name: "Palo Alto 10G Single-Mode SFP+", msrp: 1250 },
      "dac": { sku: "PAN-SFP-PLUS-CU-1M", name: "Palo Alto 10G Direct Attach Copper (1m)", msrp: 110 }
    },
    "25G": {
      "mmf": { sku: "PAN-SFP28-25GBASE-SR", name: "Palo Alto 25G Multi-Mode SFP28", msrp: 950 },
      "smf": { sku: "PAN-SFP28-25GBASE-LR", name: "Palo Alto 25G Single-Mode SFP28", msrp: 1800 },
      "dac": { sku: "PAN-SFP28-CU-1M", name: "Palo Alto 25G Direct Attach Copper (1m)", msrp: 195 }
    },
    "100G": {
      "mmf": { sku: "PAN-QSFP28-100GBASE-SR4", name: "Palo Alto 100G Multi-Mode QSFP28", msrp: 2500 },
      "smf": null,
      "dac": { sku: "PAN-QSFP28-CU-1M", name: "Palo Alto 100G Direct Attach Copper (1m)", msrp: 320 }
    }
  },
  "Cisco": {
    "1G": {
      "mmf": { sku: "GLC-SX-MMD", name: "Cisco 1000BASE-SX Multi-Mode SFP", msrp: 230 },
      "smf": { sku: "GLC-LH-SMD", name: "Cisco 1000BASE-LX/LH Single-Mode SFP", msrp: 450 },
      "dac": null
    },
    "10G": {
      "mmf": { sku: "SFP-10G-SR", name: "Cisco 10GBASE-SR Multi-Mode SFP+", msrp: 750 },
      "smf": { sku: "SFP-10G-LR", name: "Cisco 10GBASE-LR Single-Mode SFP+", msrp: 1400 },
      "dac": { sku: "SFP-H10GB-CU1M", name: "Cisco 10GBASE-CU SFP+ Direct Attach Copper (1m)", msrp: 115 }
    },
    "25G": {
      "mmf": { sku: "SFP-25G-SR-S", name: "Cisco 25GBASE-SR Multi-Mode SFP28", msrp: 1100 },
      "smf": { sku: "SFP-25G-LR-S", name: "Cisco 25GBASE-LR Single-Mode SFP28", msrp: 2200 },
      "dac": { sku: "SFP-H25G-CU1M", name: "Cisco 25G SFP28 Direct Attach Copper (1m)", msrp: 195 }
    },
    "40G": {
      "mmf": { sku: "QSFP-40G-SR4", name: "Cisco 40GBASE-SR4 Multi-Mode QSFP+", msrp: 1900 },
      "smf": { sku: "QSFP-40G-LR4", name: "Cisco 40GBASE-LR4 Single-Mode QSFP+", msrp: 3400 },
      "dac": { sku: "QSFP-H40G-CU1M", name: "Cisco 40G QSFP+ Direct Attach Copper (1m)", msrp: 280 }
    },
    "50G": {
      "mmf": { sku: "SFP-50G-SR-S", name: "Cisco 50GBASE-SR Multi-Mode SFP56", msrp: 1650 },
      "smf": { sku: "SFP-50G-LR-S", name: "Cisco 50GBASE-LR Single-Mode SFP56", msrp: 3100 },
      "dac": { sku: "SFP-H50G-CU1M", name: "Cisco 50G SFP56 Direct Attach Copper (1m)", msrp: 260 }
    },
    "100G": {
      "mmf": { sku: "QSFP-100G-SR4-S", name: "Cisco 100GBASE-SR4 Multi-Mode QSFP28", msrp: 2900 },
      "smf": { sku: "QSFP-100G-LR4-S", name: "Cisco 100GBASE-LR4 Single-Mode QSFP28", msrp: 4800 },
      "dac": { sku: "QSFP-100G-CU1M", name: "Cisco 100G QSFP28 Direct Attach Copper (1m)", msrp: 340 }
    }
  },
  "IronLink": {
    "1G": {
      "mmf": { sku: "IL-SFP-1G-SX", name: "IronLink 1G Multi-Mode SFP (850nm, 550m)", msrp: 16 },
      "smf": { sku: "IL-SFP-1G-LX", name: "IronLink 1G Single-Mode SFP (1310nm, 10km)", msrp: 22 },
      "dac": null
    },
    "10G": {
      "mmf": { sku: "IL-SFP10G-SR", name: "IronLink 10GBASE-SR Multi-Mode SFP+ (300m)", msrp: 26 },
      "smf": { sku: "IL-SFP10G-LR", name: "IronLink 10GBASE-LR Single-Mode SFP+ (10km)", msrp: 36 },
      "dac": { sku: "IL-DAC-10G-1M", name: "IronLink 10G SFP+ Direct Attach Copper (1m)", msrp: 19 }
    },
    "25G": {
      "mmf": { sku: "IL-SFP28-25G-SR", name: "IronLink 25GBASE-SR Multi-Mode SFP28 (100m)", msrp: 48 },
      "smf": { sku: "IL-SFP28-25G-LR", name: "IronLink 25GBASE-LR Single-Mode SFP28 (10km)", msrp: 78 },
      "dac": { sku: "IL-DAC-25G-1M", name: "IronLink 25G SFP28 Direct Attach Copper (1m)", msrp: 32 }
    },
    "40G": {
      "mmf": { sku: "IL-QSFP-40G-SR4", name: "IronLink 40GBASE-SR4 Multi-Mode QSFP+", msrp: 69 },
      "smf": { sku: "IL-QSFP-40G-LR4", name: "IronLink 40GBASE-LR4 Single-Mode QSFP+ (10km)", msrp: 145 },
      "dac": { sku: "IL-DAC-40G-1M", name: "IronLink 40G QSFP+ Direct Attach Copper (1m)", msrp: 49 }
    },
    "100G": {
      "mmf": { sku: "IL-QSFP28-100G-SR4", name: "IronLink 100GBASE-SR4 Multi-Mode QSFP28 (100m)", msrp: 115 },
      "smf": { sku: "IL-QSFP28-100G-LR4", name: "IronLink 100GBASE-LR4 Single-Mode QSFP28 (10km)", msrp: 245 },
      "dac": { sku: "IL-DAC-100G-1M", name: "IronLink 100G QSFP28 Direct Attach Copper (1m)", msrp: 69 }
    }
  },
  "FS.com": {
    "1G": {
      "mmf": { sku: "FS-SFP-1G-SX", name: "FS.com 1000BASE-SX Multi-Mode SFP (850nm, 550m)", msrp: 14 },
      "smf": { sku: "FS-SFP-1G-LX", name: "FS.com 1000BASE-LX Single-Mode SFP (1310nm, 10km)", msrp: 20 },
      "dac": null
    },
    "10G": {
      "mmf": { sku: "FS-SFP-10GSR-85", name: "FS.com 10GBASE-SR Multi-Mode SFP+ (300m)", msrp: 24 },
      "smf": { sku: "FS-SFP-10GLR-31", name: "FS.com 10GBASE-LR Single-Mode SFP+ (10km)", msrp: 34 },
      "dac": { sku: "FS-SFPP-PC01", name: "FS.com 10G SFP+ Direct Attach Copper (1m)", msrp: 18 }
    },
    "25G": {
      "mmf": { sku: "FS-SFP28-25GSR-85", name: "FS.com 25GBASE-SR Multi-Mode SFP28 (100m)", msrp: 45 },
      "smf": { sku: "FS-SFP28-25GLR-31", name: "FS.com 25GBASE-LR Single-Mode SFP28 (10km)", msrp: 75 },
      "dac": { sku: "FS-S28-PC01", name: "FS.com 25G SFP28 Direct Attach Copper (1m)", msrp: 29 }
    },
    "40G": {
      "mmf": { sku: "FS-QSFP-40GSR4", name: "FS.com 40GBASE-SR4 Multi-Mode QSFP+", msrp: 65 },
      "smf": { sku: "FS-QSFP-40GLR4", name: "FS.com 40GBASE-LR4 Single-Mode QSFP+ (10km)", msrp: 139 },
      "dac": { sku: "FS-Q-PC01", name: "FS.com 40G QSFP+ Direct Attach Copper (1m)", msrp: 45 }
    },
    "100G": {
      "mmf": { sku: "FS-QSFP28-100GSR4", name: "FS.com 100GBASE-SR4 Multi-Mode QSFP28 (100m)", msrp: 110 },
      "smf": { sku: "FS-QSFP28-100GLR4", name: "FS.com 100GBASE-LR4 Single-Mode QSFP28 (10km)", msrp: 235 },
      "dac": { sku: "FS-Q28-PC01", name: "FS.com 100G QSFP28 Direct Attach Copper (1m)", msrp: 65 }
    }
  }
};