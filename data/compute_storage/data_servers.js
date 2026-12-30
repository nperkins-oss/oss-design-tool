// =========================================================================
// DATA: ENTERPRISE COMPUTE, VMS RECORDING SERVERS, WORKSTATIONS & SOFTWARE
// NetSelect Enterprise Architecture
// =========================================================================

const SERVERS_DATABASE = [
  {
    "id": "dell-r760-vms-enterprise",
    "vendor": "Dell Technologies",
    "model": "Dell PowerEdge R760 2U Enterprise VMS Server",
    "sku": "PE-R760-VMS-2U",
    "role": "Server",
    "category": "servers",
    "serverType": "vms_recording",
    "rackUnits": 2,
    "formFactor": "2U Rackmount",
    "cpu": "2x Intel Xeon Silver 4410Y (24 Cores / 48 Threads)",
    "ramGb": 64,
    "osDrive": "2x 480GB Rear M.2 BOSS-N1 NVMe RAID-1",
    "storageBays": "12x 3.5\" Hot-Swap SAS/SATA (10x 12TB Populated) + 2x Rear M.2 BOSS NVMe",
    "driveBays": 12,
    "driveBayCount": 12,
    "rawStorageTb": 120,
    "usableStorageTb": 96,
    "raidLevel": "RAID-6 Hardware (PERC H755)",
    "ports": 4,
    "portSpeed": "10G",
    "portFormFactorSummary": "2x 10GbE SFP+ optical ports + 2x 1GbE RJ45 Base-T",
    "uplinksSummary": "2x 10GbE SFP+ LACP Ingest Trunk",
    "maxIngestBandwidthMbps": 850,
    "supportedCameras": 128,
    "dualPsu": true,
    "psuWattage": 800,
    "baseWatts": 320,
    "maxPowerWatts": 550,
    "heatOutputBtu": 1876,
    "depthInches": 29.85,
    "weightLbs": 65,
    "mounting": "19\" Rackmount (2U)",
    "msrp": 11450,
    "hostedRoles": [
      "VMS Ingest & Recording",
      "AI Video Analytics"
    ],
    "supportedVmsEngines": [
      "Milestone XProtect Corporate",
      "Genetec Security Center Omnicast",
      "Hanwha WAVE",
      "ExacqVision"
    ],
    "keyFeatures": [
      "Enterprise dual-socket Intel Xeon platform with 96TB usable RAID-6 video storage",
      "Redundant 800W hot-plug Platinum power supplies with failover",
      "High-throughput 850 Mbps continuous recording ingress with dedicated OS SSDs",
      "Integrated Dell Remote Access Controller 9 (iDRAC9 Enterprise) with out-of-band IPMI"
    ],
    "datasheetPath": "Datasheets/Compute/Dell/Dell PowerEdge R760 - Datasheet.pdf",
    "image": "assets/images/products/dell_poweredge_r760.webp",
    "compatibleAccessories": [
      {
        "sku": "DELL-IDRAC9-ENT",
        "name": "Dell iDRAC9 Enterprise 16G Out-of-Band Remote KVM & Virtual Media License",
        "msrp": 295,
        "category": "Out-of-Band Mgmt",
        "vendor": "Dell Technologies"
      },
      {
        "sku": "DELL-IDRAC9-DC",
        "name": "Dell iDRAC9 Datacenter 16G Telemetry & Thermal Airflow Management License",
        "msrp": 545,
        "category": "Out-of-Band Mgmt",
        "vendor": "Dell Technologies"
      },
      {
        "sku": "DELL-770-BBIC",
        "name": "Dell PowerEdge 2U ReadyRails B6 Sliding Rails w/ Cable Management Arm",
        "msrp": 185,
        "category": "Mounting Hardware",
        "vendor": "Dell Technologies"
      },
      {
        "sku": "DELL-BCM57414-25G",
        "name": "Dell Broadcom 57414 Dual-Port 10/25GbE SFP28 OCP 3.0 Adapter",
        "msrp": 465,
        "category": "Network Adapter",
        "vendor": "Dell Technologies"
      },
      {
        "sku": "DELL-BEZEL-2U",
        "name": "Dell PowerEdge 2U LCD Locking Security Front Bezel",
        "msrp": 135,
        "category": "Security Bezel",
        "vendor": "Dell Technologies"
      }
    ]
  },
  {
    "id": "bcd-aurora-1u-nvr",
    "vendor": "BCDVideo",
    "model": "BCDVideo BCD104-EVS 1U 4-Bay Enterprise Video Recording Server",
    "sku": "BCD-104-E-1U-32T",
    "role": "Server",
    "category": "servers",
    "serverType": "vms_recording",
    "rackUnits": 1,
    "formFactor": "1U Rackmount",
    "cpu": "2x Intel Xeon Silver 4210 (20 Cores / 40 Threads @ 3.20 GHz, Passmark 23,437)",
    "ramGb": 32,
    "osDrive": "2x M.2 NVMe SSDs (RAID 1 OS)",
    "storageBays": "4x 3.5\" Hot-Swappable Enterprise SAS Bays + 2x M.2 OS SSD Slots",
    "driveBays": 4,
    "driveBayCount": 4,
    "rawStorageTb": 32,
    "usableStorageTb": 24,
    "raidLevel": "RAID-5 Hardware (PERC H730P 2GB NV Cache)",
    "ports": 4,
    "portSpeed": "10G",
    "portFormFactorSummary": "2x 10GbE SFP+ Ports + 2x 1GbE RJ45 Ports + iDRAC Express",
    "uplinksSummary": "2x 10GbE SFP+ LACP Trunk",
    "maxIngestBandwidthMbps": 450,
    "supportedCameras": 64,
    "dualPsu": true,
    "psuWattage": 550,
    "baseWatts": 220,
    "maxPowerWatts": 440,
    "heatOutputBtu": 1500,
    "depthInches": 28.13,
    "weightLbs": 38.9,
    "mounting": "19\" Rackmount (1U)",
    "msrp": 6850,
    "hostedRoles": [
      "VMS Ingest & Recording"
    ],
    "supportedVmsEngines": [
      "Milestone XProtect",
      "Hanwha WAVE",
      "Axis Camera Station",
      "Avigilon Unity"
    ],
    "keyFeatures": [
      "Enterprise 1U 4-bay rackmount video server (Dual Xeon Silver 4210, 32GB DDR4, 2x M.2 RAID-1 OS SSDs)",
      "Dedicated 24TB usable RAID-5 (32TB raw SAS, PERC H730P 2GB NV cache) with 2x 10GbE SFP+ + 2x 1GbE RJ45",
      "Dual hot-swap 550W 80 Plus Platinum redundant power supplies (1,500 Max BTU/hr)",
      "5-Year Next Business Day on-site hardware warranty with Keep Your Hard Drive"
    ],
    "datasheetPath": "Datasheets/Compute/BCDVideo/BCDVideo Aurora BCD104-E 1U NVR - Datasheet.pdf",
    "image": "assets/images/products/bcdvideo_bcd104_1u.webp",
    "compatibleAccessories": [
      {
        "sku": "BCD-IDRAC9-ENT",
        "name": "BCDVideo iDRAC9 Enterprise Out-of-Band Remote Management Upgrade",
        "msrp": 295,
        "category": "Out-of-Band Mgmt",
        "vendor": "BCDVideo"
      },
      {
        "sku": "BCD-RAILS-1U",
        "name": "BCDVideo 1U Toolless Sliding Rackmount Rail Kit",
        "msrp": 155,
        "category": "Mounting Hardware",
        "vendor": "BCDVideo"
      },
      {
        "sku": "BCD-NIC-2X10GSFP",
        "name": "BCDVideo Dual-Port 10GbE SFP+ Low-Profile PCIe Network Adapter",
        "msrp": 445,
        "category": "Network Adapter",
        "vendor": "BCDVideo"
      },
      {
        "sku": "BCD-BEZEL-1U",
        "name": "BCDVideo 1U Locking Security Front Bezel",
        "msrp": 135,
        "category": "Security Bezel",
        "vendor": "BCDVideo"
      }
    ]
  },
  {
    "id": "supermicro-4u-san-storage",
    "vendor": "Supermicro",
    "model": "Supermicro SuperStorage 6049P 4U High-Density Storage Server",
    "sku": "SS-6049P-E1CR24H",
    "role": "Server",
    "category": "servers",
    "serverType": "high_density_storage",
    "rackUnits": 4,
    "formFactor": "4U Rackmount",
    "cpu": "2x Intel Xeon Gold 5220R (48 Cores / 96 Threads, Dual Socket P LGA 3647)",
    "ramGb": 128,
    "osDrive": "2x Onboard NVMe M.2 OS SSDs",
    "storageBays": "24x 3.5\" Hot-Swap SAS-3 12Gb/s Bays + 2x Onboard NVMe M.2",
    "driveBays": 24,
    "driveBayCount": 24,
    "rawStorageTb": 432,
    "usableStorageTb": 360,
    "raidLevel": "RAID-60 Hardware (Broadcom 3108 SAS3 12Gb/s AOC-S3108L-H8iR)",
    "ports": 4,
    "portSpeed": "25G",
    "portFormFactorSummary": "2x 25GbE SFP28 PCIe AOC + 2x 10GBase-T RJ45 (Intel X722) + Dedicated IPMI",
    "uplinksSummary": "2x 25GbE SFP28 Campus Core Backbone",
    "maxIngestBandwidthMbps": 2400,
    "supportedCameras": 350,
    "dualPsu": true,
    "psuWattage": 1200,
    "baseWatts": 550,
    "maxPowerWatts": 980,
    "heatOutputBtu": 3344,
    "depthInches": 27.5,
    "weightLbs": 102.5,
    "mounting": "19\" Rackmount (4U)",
    "msrp": 24900,
    "hostedRoles": [
      "VMS Ingest & Recording",
      "Long-Term SAN Archive"
    ],
    "supportedVmsEngines": [
      "Milestone XProtect Corporate",
      "Genetec Security Center Archiver",
      "Qognify Ocularis"
    ],
    "keyFeatures": [
      "Massive 360TB usable RAID-60 long-term storage array (432TB raw SAS3 12Gb/s via Broadcom 3108 HW RAID)",
      "Dual 10GBase-T onboard LAN + Dual 25G SFP28 uplinks supporting up to 2.4 Gbps concurrent ingress",
      "Dual 1200W Titanium-Level (96% efficiency) redundant hot-swap power supplies (27.5\" depth, 102.5 lbs)",
      "Integrated IPMI 2.0 (ASPEED AST2500 BMC) with virtual media over LAN and KVM-over-LAN support"
    ],
    "datasheetPath": "Datasheets/Compute/Supermicro/Supermicro SuperStorage 6049P-E1CR24H - Datasheet.pdf",
    "image": "assets/images/products/supermicro_6049p.webp",
    "compatibleAccessories": [
      {
        "sku": "SFT-OOB-LIC",
        "name": "Supermicro Out-of-Band BIOS & IPMI Remote Management Node License",
        "msrp": 195,
        "category": "Out-of-Band Mgmt",
        "vendor": "Supermicro"
      },
      {
        "sku": "SFT-DCMS-Single",
        "name": "Supermicro DataCenter Management Suite (DCMS) Single-Node License",
        "msrp": 295,
        "category": "Out-of-Band Mgmt",
        "vendor": "Supermicro"
      },
      {
        "sku": "BTR-TFM8G-LSICVM02",
        "name": "Supermicro CacheVault Flash SuperCap Protection Module for Broadcom 3108 RAID",
        "msrp": 185,
        "category": "RAID Protection",
        "vendor": "Supermicro"
      },
      {
        "sku": "MCP-290-00057-0N",
        "name": "Supermicro 4U CSE-847 Quick-Release Heavy-Duty Sliding Rack Rail Set",
        "msrp": 165,
        "category": "Mounting Hardware",
        "vendor": "Supermicro"
      },
      {
        "sku": "AOC-STGN-i2S",
        "name": "Supermicro Dual-Port 10GbE SFP+ (Intel 82599ES) PCIe Network Adapter",
        "msrp": 285,
        "category": "Network Adapter",
        "vendor": "Supermicro"
      }
    ]
  },
  {
    "id": "hpe-dl380-access-security-host",
    "vendor": "HPE",
    "model": "HPE ProLiant DL380 Gen11 Access & Identity Host",
    "sku": "P52534-B21-AC",
    "role": "Server",
    "category": "servers",
    "serverType": "access_security_host",
    "rackUnits": 2,
    "formFactor": "2U Rackmount",
    "cpu": "1x Intel Xeon Silver 4410Y (12 Cores / 24 Threads)",
    "ramGb": 32,
    "osDrive": "HPE NS204i-u Gen11 NVMe Hot-Plug Boot Device (RAID 1)",
    "storageBays": "8x 2.5\" SFF Enterprise SAS SSDs",
    "driveBays": 8,
    "driveBayCount": 8,
    "rawStorageTb": 7.68,
    "usableStorageTb": 3.84,
    "raidLevel": "RAID-10 Solid State Array",
    "ports": 4,
    "portSpeed": "10G",
    "portFormFactorSummary": "2x 10GbE SFP+ cages + 2x 1GbE RJ45",
    "uplinksSummary": "2x 10GbE SFP+ Core Trunk",
    "maxIngestBandwidthMbps": 200,
    "supportedAccessDoors": 512,
    "dualPsu": true,
    "psuWattage": 800,
    "baseWatts": 240,
    "maxPowerWatts": 420,
    "heatOutputBtu": 1433,
    "depthInches": 28,
    "weightLbs": 48,
    "mounting": "19\" Rackmount (2U)",
    "msrp": 8950,
    "hostedRoles": [
      "Access Control Engine",
      "Directory / IAM Authentication"
    ],
    "supportedAccessEngines": [
      "Lenel OnGuard",
      "Software House C•CURE 9000",
      "Genetec Synergis",
      "Avigilon Unity Access"
    ],
    "keyFeatures": [
      "Enterprise SQL and transaction-optimized platform for mission-critical access control",
      "High-IOPS all-flash RAID-10 storage for sub-millisecond card badge authorization",
      "HPE iLO 6 Silicon Root of Trust security architecture preventing unauthorized firmware",
      "Dual redundant 800W Flex Slot Platinum hot-plug power supplies"
    ],
    "datasheetPath": "Datasheets/Compute/HPE/HPE ProLiant DL380 Gen11 - Datasheet.pdf",
    "image": "assets/images/products/hpe_dl380_gen11.webp",
    "compatibleAccessories": [
      {
        "sku": "BD505A",
        "name": "HPE iLO Advanced 1-Server License with 3-Year Support & Updates",
        "msrp": 365,
        "category": "Out-of-Band Mgmt",
        "vendor": "HPE"
      },
      {
        "sku": "P52341-B21",
        "name": "HPE ProLiant DL380 Gen11 2U SFF/LFF Easy Install Sliding Rail Kit",
        "msrp": 175,
        "category": "Mounting Hardware",
        "vendor": "HPE"
      },
      {
        "sku": "P26262-B21",
        "name": "HPE Ethernet 10/25Gb 2-Port SFP28 BCM57414 OCP3 Network Adapter",
        "msrp": 485,
        "category": "Network Adapter",
        "vendor": "HPE"
      },
      {
        "sku": "P50450-B21",
        "name": "HPE ProLiant Gen11 2U Locking Security Bezel Kit",
        "msrp": 115,
        "category": "Security Bezel",
        "vendor": "HPE"
      }
    ]
  },
  {
    "id": "genetec-sv-300e-sff",
    "vendor": "Genetec",
    "model": "Streamvault SV-300E Small Form Factor All-in-One Appliance",
    "sku": "SV-300E-SFF-16T-I5",
    "role": "Compute & Storage",
    "category": "servers",
    "serverType": "nvr_vms",
    "applianceSeries": "SV-300E",
    "isStreamvault": true,
    "rackUnits": 0,
    "formFactor": "Small Form Factor Desktop (0U)",
    "cpu": "Intel Core i5 (Passmark 13,346) w/ Intel Arc Xe2 Graphics",
    "ramGb": 32,
    "osDrive": "1x 256GB 2.5\" SATA SSD",
    "storageBays": "Up to 3x 3.5\" Dell Enterprise SATA Bays (JBOD) + 1x 256GB 2.5\" OS SSD",
    "driveBayCount": 3,
    "maxDriveSizeTb": 20,
    "raidSupport": "JBOD",
    "usableStorageTb": 16,
    "rawStorageTb": 16,
    "maxStorageTb": 60,
    "maxThroughputMbps": 250,
    "maxIngestBandwidthMbps": 180,
    "maxRecordMbps": 180,
    "maxRedirectMbps": 50,
    "maxPlaybackMbps": 20,
    "maxCameras": 32,
    "maxCameraChannels": 32,
    "maxReaders": 100,
    "maxAlprUnits": 32,
    "ports": 1,
    "portSpeed": "1G",
    "portFormFactorSummary": "1x 1GbE RJ45 + 3x DisplayPort",
    "portsBreakdown": {
      "rj45_1g": 1,
      "rj45_2_5g": 0,
      "rj45_10g": 0,
      "sfp_plus_10g": 0,
      "sfp28_25g": 0
    },
    "dualPsu": false,
    "psuWattage": 360,
    "baseWatts": 95,
    "maxPowerWatts": 360,
    "heatOutputBtu": 955,
    "depthInches": 11.54,
    "weightLbs": 14.51,
    "mounting": "Desktop / Shelf Mount (0U)",
    "msrp": 2950,
    "hostedRoles": [
      "Security Center All-in-One",
      "Directory",
      "Omnicast Archiver",
      "Synergis",
      "AutoVu"
    ],
    "supportedVms": [
      "Genetec Security Center 5.13 / 5.14"
    ],
    "eligibleForAioLicense": true,
    "buildOptions": {
      "formFactors": [
        "SV-300E (SFF • 360W PSU • 3x DP)",
        "SV-300E-T4 (Tower • 500W PSU • 2x DP)"
      ],
      "storageVariants": [
        {
          "label": "8 TB Raw / 8 TB Usable (JBOD)",
          "rawTb": 8,
          "usableTb": 8,
          "msrpDelta": -400
        },
        {
          "label": "16 TB Raw / 16 TB Usable (JBOD)",
          "rawTb": 16,
          "usableTb": 16,
          "msrpDelta": 0
        },
        {
          "label": "32 TB Raw / 32 TB Usable (JBOD)",
          "rawTb": 32,
          "usableTb": 32,
          "msrpDelta": 650
        },
        {
          "label": "48 TB Raw / 48 TB Usable (JBOD)",
          "rawTb": 48,
          "usableTb": 48,
          "msrpDelta": 1300
        },
        {
          "label": "60 TB Raw / 60 TB Usable (JBOD Max)",
          "rawTb": 60,
          "usableTb": 60,
          "msrpDelta": 1850
        }
      ],
      "raidOptions": [
        "JBOD"
      ],
      "cpuOptions": [
        "Intel Core i5 (Passmark 13,346) w/ Intel Arc Xe2 GPU"
      ],
      "ramOptions": [
        "32 GB DDR5"
      ],
      "nicOptions": [
        "1x 1GbE RJ45 Onboard"
      ],
      "warrantyOptions": [
        "3-Year Hardware Warranty (Standard)",
        "5-Year Extended Warranty w/ Keep Your Hard Drive (+$350)"
      ]
    },
    "compatibleAccessories": [
      {
        "sku": "SV-ACC-5YR-WARR",
        "name": "Streamvault 3-to-5 Year Warranty & Keep Your Drive Extension",
        "msrp": 350
      },
      {
        "sku": "SV-ACC-DP-HDMI",
        "name": "Active DisplayPort 1.4 to HDMI 2.0 4K Adapter",
        "msrp": 45
      }
    ],
    "keyFeatures": [
      "Turnkey Genetec Streamvault All-in-One SFF appliance (Windows 11 IoT Enterprise) pre-hardened with 200+ cybersecurity controls and Arctic Wolf Aurora Protect ML antivirus",
      "Supports up to 32 cameras, 100 access control readers, or 32 ALPR cameras (eligible for $120 GSC-SV-AIO-1C camera licenses)",
      "Up to 60 TB raw JBOD storage (3.5\" Dell Enterprise SATA) with 1x 256GB 2.5\" OS SSD, TPM 2.0 FIPS 140-2, and 3x DisplayPort outputs",
      "3-Year Genetec hardware warranty with Keep Your Drive service (upgradeable to 5-Year)"
    ],
    "datasheetPath": "Datasheets/Genetec/Datasheet_EN_Streamvault-SV-300E.pdf",
    "image": "assets/images/products/bcdvideo_bcd104_1u.webp"
  },
  {
    "id": "genetec-sv-300e-t4",
    "vendor": "Genetec",
    "model": "Streamvault SV-300E-T4 Tower All-in-One Appliance (Up to 60TB)",
    "sku": "SV-300E-T4-32T-I5",
    "role": "Compute & Storage",
    "category": "servers",
    "serverType": "nvr_vms",
    "applianceSeries": "SV-300E",
    "isStreamvault": true,
    "rackUnits": 0,
    "formFactor": "Tower All-in-One Appliance (0U)",
    "cpu": "Intel Core i5 (Passmark 13,346) w/ Intel Arc Xe2 Graphics",
    "ramGb": 32,
    "osDrive": "1x 256GB 2.5\" SATA SSD",
    "storageBays": "Up to 4x 3.5\" Dell Enterprise SATA Bays (Up to 60TB JBOD) + 1x 256GB 2.5\" OS SSD",
    "driveBayCount": 4,
    "maxDriveSizeTb": 20,
    "raidSupport": "JBOD",
    "usableStorageTb": 32,
    "rawStorageTb": 32,
    "maxStorageTb": 60,
    "maxThroughputMbps": 250,
    "maxIngestBandwidthMbps": 180,
    "maxRecordMbps": 180,
    "maxRedirectMbps": 50,
    "maxPlaybackMbps": 20,
    "maxCameras": 32,
    "maxCameraChannels": 32,
    "maxReaders": 100,
    "maxAlprUnits": 32,
    "ports": 1,
    "portSpeed": "1G",
    "portFormFactorSummary": "1x 1GbE RJ45 + 2x DisplayPort",
    "portsBreakdown": {
      "rj45_1g": 1,
      "rj45_2_5g": 0,
      "rj45_10g": 0,
      "sfp_plus_10g": 0,
      "sfp28_25g": 0
    },
    "dualPsu": false,
    "psuWattage": 500,
    "baseWatts": 115,
    "maxPowerWatts": 500,
    "heatOutputBtu": 1200,
    "depthInches": 17.24,
    "weightLbs": 50.7,
    "mounting": "Tower / Floor / Deskside (0U)",
    "msrp": 3550,
    "hostedRoles": [
      "Security Center All-in-One",
      "Directory",
      "Omnicast Archiver",
      "Synergis",
      "AutoVu"
    ],
    "supportedVms": [
      "Genetec Security Center 5.13 / 5.14"
    ],
    "eligibleForAioLicense": true,
    "buildOptions": {
      "formFactors": [
        "SV-300E-T4 (Tower • 500W PSU • 2x DP)",
        "SV-300E (SFF • 360W PSU • 3x DP)"
      ],
      "storageVariants": [
        {
          "label": "16 TB Raw / 16 TB Usable (JBOD)",
          "rawTb": 16,
          "usableTb": 16,
          "msrpDelta": -600
        },
        {
          "label": "32 TB Raw / 32 TB Usable (JBOD)",
          "rawTb": 32,
          "usableTb": 32,
          "msrpDelta": 0
        },
        {
          "label": "48 TB Raw / 48 TB Usable (JBOD)",
          "rawTb": 48,
          "usableTb": 48,
          "msrpDelta": 650
        },
        {
          "label": "60 TB Raw / 60 TB Usable (JBOD Max)",
          "rawTb": 60,
          "usableTb": 60,
          "msrpDelta": 1200
        }
      ],
      "raidOptions": [
        "JBOD"
      ],
      "cpuOptions": [
        "Intel Core i5 (Passmark 13,346) w/ Intel Arc Xe2 GPU"
      ],
      "ramOptions": [
        "32 GB DDR5"
      ],
      "nicOptions": [
        "1x 1GbE RJ45 Onboard"
      ]
    },
    "compatibleAccessories": [
      {
        "sku": "SV-ACC-5YR-WARR",
        "name": "Streamvault 3-to-5 Year Warranty & Keep Your Drive Extension",
        "msrp": 350
      }
    ],
    "keyFeatures": [
      "Tower variant (SV-300E-T4) of the Streamvault 300E series featuring a 500W power supply and expanded 3.5\" drive capacity up to 60 TB",
      "Supports up to 32 cameras, 100 readers, and 32 ALPR cameras (eligible for $120 GSC-SV-AIO-1C camera licenses)",
      "Windows 11 IoT Enterprise, 32GB DDR5 RAM, Intel Arc Xe2 GPU (2x DisplayPort), and Arctic Wolf Aurora Protect ML cybersecurity"
    ],
    "datasheetPath": "Datasheets/Genetec/Datasheet_EN_Streamvault-SV-300E.pdf",
    "image": "assets/images/products/bcdvideo_bcd104_1u.webp"
  },
  {
    "id": "genetec-sv-350e-tower",
    "vendor": "Genetec",
    "model": "Streamvault SV-350E Tower RAID-5 Unified Security Appliance",
    "sku": "SV-350E-T-29T-XEON",
    "role": "Compute & Storage",
    "category": "servers",
    "serverType": "nvr_vms",
    "applianceSeries": "SV-350E",
    "isStreamvault": true,
    "rackUnits": 0,
    "formFactor": "Mid-Tower Appliance (0U)",
    "cpu": "Intel Xeon E-2226G (3.40 GHz, 6 Cores, Passmark 10,935)",
    "ramGb": 32,
    "osDrive": "1x 256GB M.2 SSD",
    "storageBays": "3x 3.5\" Enterprise SATA Bays (Hardware RAID 5) + 1x 256GB M.2 OS SSD",
    "driveBayCount": 3,
    "maxDriveSizeTb": 16,
    "raidSupport": "RAID 5",
    "usableStorageTb": 29,
    "rawStorageTb": 48,
    "maxStorageTb": 48,
    "maxThroughputMbps": 350,
    "maxIngestBandwidthMbps": 250,
    "maxRecordMbps": 250,
    "maxRedirectMbps": 75,
    "maxPlaybackMbps": 25,
    "maxCameras": 50,
    "maxCameraChannels": 50,
    "maxReaders": 100,
    "maxAlprUnits": 32,
    "ports": 2,
    "portSpeed": "1G",
    "portFormFactorSummary": "2x 1GbE RJ45 + 1x VGA",
    "portsBreakdown": {
      "rj45_1g": 2,
      "rj45_2_5g": 0,
      "rj45_10g": 0,
      "sfp_plus_10g": 0,
      "sfp28_25g": 0
    },
    "dualPsu": false,
    "psuWattage": 365,
    "baseWatts": 120,
    "maxPowerWatts": 365,
    "heatOutputBtu": 989,
    "depthInches": 14.1,
    "weightLbs": 26.8,
    "mounting": "Tower / Floor / Shelf (0U)",
    "msrp": 4450,
    "hostedRoles": [
      "Security Center Unified Server",
      "Directory",
      "Omnicast Archiver",
      "Synergis"
    ],
    "supportedVms": [
      "Genetec Security Center 5.13 / 5.14"
    ],
    "buildOptions": {
      "storageVariants": [
        {
          "label": "12 TB Raw / 7.2 TB Usable (3x 4TB RAID 5)",
          "rawTb": 12,
          "usableTb": 7.2,
          "msrpDelta": -950
        },
        {
          "label": "24 TB Raw / 14.5 TB Usable (3x 8TB RAID 5)",
          "rawTb": 24,
          "usableTb": 14.5,
          "msrpDelta": -500
        },
        {
          "label": "36 TB Raw / 21.8 TB Usable (3x 12TB RAID 5)",
          "rawTb": 36,
          "usableTb": 21.8,
          "msrpDelta": -250
        },
        {
          "label": "48 TB Raw / 29.0 TB Usable (3x 16TB RAID 5)",
          "rawTb": 48,
          "usableTb": 29,
          "msrpDelta": 0
        }
      ],
      "raidOptions": [
        "RAID 5 (Hardware RAID w/ 8GB NVRAM)"
      ],
      "cpuOptions": [
        "Intel Xeon E-2226G 3.40 GHz (Passmark 10,935)"
      ],
      "ramOptions": [
        "16 GB DDR4",
        "32 GB DDR4 (Recommended)",
        "64 GB DDR4 Max (+$380)"
      ],
      "nicOptions": [
        "2x 1GbE RJ45 Onboard"
      ]
    },
    "compatibleAccessories": [
      {
        "sku": "SV-350E-RAM-64G",
        "name": "Upgrade SV-350E Memory to 64 GB DDR4",
        "msrp": 380
      },
      {
        "sku": "SV-ACC-5YR-WARR",
        "name": "Streamvault 3-to-5 Year Warranty & Keep Your Drive Extension",
        "msrp": 420
      }
    ],
    "keyFeatures": [
      "Hardware RAID-5 protection (8GB NVRAM controller) delivering up to 29 TB usable (48 TB raw) storage in a quiet mid-tower footprint (989 BTU/hr)",
      "Configurable up to 64 GB DDR4 RAM; validated for up to 50 cameras, 100 readers, and 32 ALPR units",
      "3-year hardware warranty with Genetec Assurance and 1-year advance replacement"
    ],
    "datasheetPath": "Datasheets/Genetec/Datasheet_EN_Streamvault-SV-350E.pdf",
    "image": "assets/images/products/bcdvideo_bcd104_1u.webp"
  },
  {
    "id": "genetec-sv-1041e-t3",
    "vendor": "Genetec",
    "model": "Streamvault SV-1041E-T3 Tower Turnkey Security Appliance (620 Mbps)",
    "sku": "SV-1041E-T3-32T-E2436",
    "role": "Compute & Storage",
    "category": "servers",
    "serverType": "nvr_vms",
    "applianceSeries": "SV-1000E",
    "isStreamvault": true,
    "rackUnits": 0,
    "formFactor": "Tower Appliance (0U)",
    "cpu": "Intel Xeon E-2436 (6 Cores / 12 Threads, Passmark 22,775)",
    "ramGb": 32,
    "osDrive": "1x 480GB M.2 SSD",
    "storageBays": "3x 3.5\" Hot-Swap Enterprise SATA Bays (PERC H755 8GB RAID 5) + 1x 480GB M.2 OS SSD",
    "driveBayCount": 3,
    "maxDriveSizeTb": 24,
    "raidSupport": "RAID 5",
    "usableStorageTb": 31.94,
    "rawStorageTb": 48,
    "maxStorageTb": 48,
    "maxThroughputMbps": 620,
    "maxIngestBandwidthMbps": 400,
    "maxRecordMbps": 400,
    "maxRedirectMbps": 200,
    "maxPlaybackMbps": 20,
    "maxCameras": 150,
    "maxCameraChannels": 150,
    "maxReaders": 2000,
    "maxAlprUnits": 35,
    "ports": 2,
    "portSpeed": "1G",
    "portFormFactorSummary": "2x 1GbE RJ45 + iDRAC Basic (Enterprise Option)",
    "portsBreakdown": {
      "rj45_1g": 2,
      "rj45_2_5g": 0,
      "rj45_10g": 0,
      "sfp_plus_10g": 0,
      "sfp28_25g": 0
    },
    "dualPsu": false,
    "psuWattage": 500,
    "baseWatts": 160,
    "maxPowerWatts": 500,
    "heatOutputBtu": 1706,
    "depthInches": 17,
    "weightLbs": 25.74,
    "mounting": "Tower / Deskside (0U)",
    "msrp": 6450,
    "hostedRoles": [
      "Omnicast Archiver",
      "Directory",
      "Synergis Access Control"
    ],
    "supportedVms": [
      "Genetec Security Center 5.13 / 5.14"
    ],
    "buildOptions": {
      "formFactors": [
        "SV-1041E-T3 (Tower 3-Bay • Xeon E-2436 • 32GB • PERC H755 RAID 5)",
        "SV-1041E-RS2 (1U Short-Depth 2-Bay • Xeon E-2434 • 16GB • PERC H355 JBOD/RAID 1)"
      ],
      "storageVariants": [
        {
          "label": "24 TB Raw / 15.9 TB Usable (3x 8TB RAID 5)",
          "rawTb": 24,
          "usableTb": 15.9,
          "msrpDelta": -900
        },
        {
          "label": "36 TB Raw / 23.9 TB Usable (3x 12TB RAID 5)",
          "rawTb": 36,
          "usableTb": 23.9,
          "msrpDelta": -450
        },
        {
          "label": "48 TB Raw / 31.94 TB Usable (3x 16TB RAID 5)",
          "rawTb": 48,
          "usableTb": 31.94,
          "msrpDelta": 0
        }
      ],
      "raidOptions": [
        "RAID 5 (Dell PERC H755 8GB NV Cache)"
      ],
      "cpuOptions": [
        "Intel Xeon E-2436 (6C/12T • Passmark 22,775)"
      ],
      "ramOptions": [
        "32 GB DDR5 (2x 16GB)"
      ],
      "nicOptions": [
        "2x 1GbE RJ45 Onboard"
      ],
      "idracOptions": [
        "iDRAC9 Basic (Standard)",
        "iDRAC9 Enterprise Upgrade (+$295)"
      ]
    },
    "compatibleAccessories": [
      {
        "sku": "SV-IDRAC9-ENT",
        "name": "Dell iDRAC9 Enterprise Out-of-Band Management Upgrade License",
        "msrp": 295
      },
      {
        "sku": "SV-1000E-5YR-WARR",
        "name": "Upgrade SV-1000E 3-Year to 5-Year NBD On-Site Warranty w/ KYHD",
        "msrp": 550
      }
    ],
    "keyFeatures": [
      "Windows Server IoT 2025 appliance with guaranteed 620 Mbps total throughput (400 Mbps Recording + 200 Mbps Redirection + 20 Mbps Playback)",
      "Supports up to 150 cameras, 2,000 readers, or 35 ALPR cameras with Dell PERC H755 8GB RAID-5 controller",
      "Up to 48 TB raw / 31.94 TB usable RAID-5 capacity (8TB/12TB/16TB/20TB/24TB hot-swap SATA options) with 480GB M.2 OS SSD and 3-Year NBD KYHD warranty"
    ],
    "datasheetPath": "Datasheets/Genetec/Datasheet_EN_Streamvault-SV-1000E.pdf",
    "image": "assets/images/products/bcdvideo_bcd104_1u.webp"
  },
  {
    "id": "genetec-sv-1041e-rs2",
    "vendor": "Genetec",
    "model": "Streamvault SV-1041E-RS2 1U Short-Depth Rackmount Appliance (620 Mbps)",
    "sku": "SV-1041E-RS2-16T-E2434",
    "role": "Compute & Storage",
    "category": "servers",
    "serverType": "nvr_vms",
    "applianceSeries": "SV-1000E",
    "isStreamvault": true,
    "rackUnits": 1,
    "formFactor": "1U Short-Depth Rackmount (19.55\")",
    "cpu": "Intel Xeon E-2434 (4 Cores / 8 Threads, Passmark 16,187)",
    "ramGb": 16,
    "osDrive": "1x 480GB M.2 SSD",
    "storageBays": "2x 3.5\" Hot-Swap Enterprise SATA Bays (PERC H355 JBOD / Optional RAID 1) + 1x 480GB M.2 OS SSD",
    "driveBayCount": 2,
    "maxDriveSizeTb": 24,
    "raidSupport": "JBOD (Default), RAID 1 (Optional)",
    "usableStorageTb": 16,
    "rawStorageTb": 32,
    "maxStorageTb": 32,
    "maxThroughputMbps": 620,
    "maxIngestBandwidthMbps": 400,
    "maxRecordMbps": 400,
    "maxRedirectMbps": 200,
    "maxPlaybackMbps": 20,
    "maxCameras": 150,
    "maxCameraChannels": 150,
    "maxReaders": 2000,
    "maxAlprUnits": 35,
    "ports": 2,
    "portSpeed": "1G",
    "portFormFactorSummary": "2x 1GbE RJ45 + iDRAC Basic (Enterprise Option)",
    "portsBreakdown": {
      "rj45_1g": 2,
      "rj45_2_5g": 0,
      "rj45_10g": 0,
      "sfp_plus_10g": 0,
      "sfp28_25g": 0
    },
    "dualPsu": false,
    "psuWattage": 450,
    "baseWatts": 150,
    "maxPowerWatts": 450,
    "heatOutputBtu": 1535,
    "depthInches": 19.55,
    "weightLbs": 20.83,
    "mounting": "19\" Short-Depth 2-Post / 4-Post Rack (1U)",
    "msrp": 6850,
    "hostedRoles": [
      "Omnicast Archiver",
      "Directory",
      "IDF / Closet Edge NVR"
    ],
    "supportedVms": [
      "Genetec Security Center 5.13 / 5.14"
    ],
    "buildOptions": {
      "storageVariants": [
        {
          "label": "8 TB Raw / 8 TB JBOD (1x 8TB)",
          "rawTb": 8,
          "usableTb": 8,
          "msrpDelta": -950
        },
        {
          "label": "16 TB Raw / 16 TB JBOD or 8 TB RAID 1 (2x 8TB)",
          "rawTb": 16,
          "usableTb": 16,
          "msrpDelta": -450
        },
        {
          "label": "24 TB Raw / 12 TB RAID 1 or 24 TB JBOD (2x 12TB)",
          "rawTb": 24,
          "usableTb": 12,
          "msrpDelta": -200
        },
        {
          "label": "32 TB Raw / 16 TB RAID 1 or 31.94 TB JBOD (2x 16TB)",
          "rawTb": 32,
          "usableTb": 16,
          "msrpDelta": 0
        }
      ],
      "raidOptions": [
        "JBOD (Default — up to 31.94 TB Usable)",
        "RAID 1 Mirrored (Optional — up to 16 TB Usable on PERC H355)"
      ],
      "cpuOptions": [
        "Intel Xeon E-2434 (4C/8T • Passmark 16,187)"
      ],
      "ramOptions": [
        "16 GB DDR5 (1x 16GB)",
        "32 GB DDR5 (2x 16GB Upgrade +$240)"
      ],
      "nicOptions": [
        "2x 1GbE RJ45 Onboard"
      ],
      "idracOptions": [
        "iDRAC9 Basic (Standard)",
        "iDRAC9 Enterprise Upgrade (+$295)"
      ]
    },
    "compatibleAccessories": [
      {
        "sku": "SV-IDRAC9-ENT",
        "name": "Dell iDRAC9 Enterprise Out-of-Band Management Upgrade License",
        "msrp": 295
      },
      {
        "sku": "SV-1000E-RAILS",
        "name": "1U Short-Depth Sliding Rack Rail Kit (SV-1041E-RS2)",
        "msrp": 165
      },
      {
        "sku": "SV-1000E-5YR-WARR",
        "name": "Upgrade SV-1000E 3-Year to 5-Year NBD On-Site Warranty w/ KYHD",
        "msrp": 550
      }
    ],
    "keyFeatures": [
      "Compact 19.55-inch short-depth 1U chassis (20.83 lbs, 450W PSU) designed for shallow IDF telecom racks",
      "Windows Server IoT 2025 with guaranteed 620 Mbps throughput (400 Mbps Recording + 200 Mbps Redirection + 20 Mbps Playback)",
      "2x 3.5\" enterprise hot-swap bays on Dell PERC H355 supporting up to 32 TB raw (31.94 TB JBOD or 16 TB RAID 1)"
    ],
    "datasheetPath": "Datasheets/Genetec/Datasheet_EN_Streamvault-SV-1000E.pdf",
    "image": "assets/images/products/bcdvideo_bcd104_1u.webp"
  },
  {
    "id": "genetec-sv-2041e-r6s",
    "vendor": "Genetec",
    "model": "Streamvault SV-2041E-R6S 1U 6-Bay 2.5\" Directory & Enterprise Appliance (930 Mbps)",
    "sku": "SV-2041E-R6S-E2436",
    "role": "Compute & Storage",
    "category": "servers",
    "serverType": "nvr_vms",
    "applianceSeries": "SV-2000E",
    "isStreamvault": true,
    "rackUnits": 1,
    "formFactor": "1U Rackmount (6x 2.5\" Bays)",
    "cpu": "Intel Xeon E-2436 (6 Cores / 12 Threads, Passmark 22,775)",
    "ramGb": 32,
    "osDrive": "2x 480GB Hot-Swap SSD RAID 1 (PERC H355)",
    "storageBays": "Up to 6x 2.5\" Hot-Swap Bays (2x 480GB SSD RAID 1 OS Included, PERC H355)",
    "driveBayCount": 6,
    "maxDriveSizeTb": 4,
    "raidSupport": "RAID 1 (PERC H355)",
    "usableStorageTb": 4,
    "rawStorageTb": 8,
    "maxStorageTb": 24,
    "maxThroughputMbps": 930,
    "maxIngestBandwidthMbps": 500,
    "maxRecordMbps": 500,
    "maxRedirectMbps": 230,
    "maxPlaybackMbps": 200,
    "maxCameras": 300,
    "maxCameraChannels": 300,
    "maxReaders": 2000,
    "maxAlprUnits": 75,
    "ports": 2,
    "portSpeed": "1G",
    "portFormFactorSummary": "2x 1GbE RJ45 + iDRAC9 Enterprise (2x PCIe LP Expansion Slots)",
    "portsBreakdown": {
      "rj45_1g": 2,
      "rj45_2_5g": 0,
      "rj45_10g": 0,
      "sfp_plus_10g": 0,
      "sfp28_25g": 0
    },
    "dualPsu": true,
    "psuWattage": 600,
    "baseWatts": 190,
    "maxPowerWatts": 600,
    "heatOutputBtu": 2047,
    "depthInches": 20.43,
    "weightLbs": 29.17,
    "mounting": "19\" 4-Post Rackmount (1U)",
    "msrp": 7850,
    "hostedRoles": [
      "Dedicated Directory Server",
      "Synergis Access Manager",
      "AutoVu ALPR Manager",
      "Mission Control (1-4 Operators)"
    ],
    "supportedVms": [
      "Genetec Security Center 5.13 / 5.14"
    ],
    "buildOptions": {
      "formFactors": [
        "SV-2041E-R6S (1U 6x 2.5\" SFF • Directory/Core Host)",
        "SV-2041E-R4 (1U 4x 3.5\" LFF • up to 80TB Raw)",
        "SV-2041E-R15 (2U 15x 3.5\" LFF • up to 360TB Raw)"
      ],
      "storageVariants": [
        {
          "label": "2x 480 GB Hot-Swap SSD RAID 1 (Dedicated Directory / Core Host)",
          "rawTb": 0.96,
          "usableTb": 0.48,
          "msrpDelta": -600
        },
        {
          "label": "4 TB Usable SSD RAID 1 + 2x 480GB OS RAID 1",
          "rawTb": 8,
          "usableTb": 4,
          "msrpDelta": 0
        },
        {
          "label": "8 TB Usable SSD RAID 1 + 2x 480GB OS RAID 1",
          "rawTb": 16,
          "usableTb": 8,
          "msrpDelta": 950
        }
      ],
      "raidOptions": [
        "RAID 1 (Dell PERC H355)"
      ],
      "cpuOptions": [
        "Intel Xeon E-2436 (6C/12T • Passmark 22,775)"
      ],
      "ramOptions": [
        "32 GB DDR5 (Standard)",
        "64 GB DDR5 Upgrade (+$450)"
      ],
      "nicOptions": [
        "2x 1GbE RJ45 Onboard",
        "Add 2x 10GbE RJ45 PCIe LP Card (+$490)",
        "Add 2x 10/25GbE SFP28 PCIe LP Card (+$590)"
      ]
    },
    "compatibleAccessories": [
      {
        "sku": "SV-NIC-10G-RJ45",
        "name": "Dual-Port 10GbE RJ45 Low-Profile PCIe Network Adapter",
        "msrp": 490
      },
      {
        "sku": "SV-NIC-25G-SFP28",
        "name": "Dual-Port 10/25GbE SFP28 Low-Profile PCIe Network Adapter",
        "msrp": 590
      },
      {
        "sku": "SV-BEZEL-1U",
        "name": "Streamvault 1U Locking Security Front Bezel",
        "msrp": 145
      },
      {
        "sku": "SV-RAILS-1U",
        "name": "Streamvault 1U Sliding ReadyRails Rackmount Kit",
        "msrp": 175,
        "category": "Mounting Hardware",
        "vendor": "Genetec"
      },
      {
        "sku": "SV-IDRAC9-ENT",
        "name": "Dell iDRAC9 Enterprise Out-of-Band Management Upgrade License (Streamvault)",
        "msrp": 295,
        "category": "Out-of-Band Mgmt",
        "vendor": "Genetec"
      }
    ],
    "keyFeatures": [
      "Dedicated 1U 6x 2.5\" bay Streamvault (SV-2041E-R6S) engineered for isolated Directory, Synergis Access Manager (up to 2,000 readers), and SQL roles",
      "Windows Server IoT 2025, Intel Xeon E-2436 (Passmark 22,775), 32GB DDR5 RAM, 2x 480GB hot-swap SSD RAID 1 on PERC H355, and iDRAC9 Enterprise",
      "Dual redundant 600W hot-swap PSUs, 2x PCIe LP expansion slots, and 5-Year NBD On-Site Warranty with Keep Your Hard Drive"
    ],
    "datasheetPath": "Datasheets/Genetec/Datasheet_EN_Streamvault-SV-2000E.pdf",
    "image": "assets/images/products/bcdvideo_bcd104_1u.webp"
  },
  {
    "id": "genetec-sv-2041e-r4",
    "vendor": "Genetec",
    "model": "Streamvault SV-2041E-R4 1U 4-Bay Enterprise Archiver Appliance (930 Mbps)",
    "sku": "SV-2041E-R4-60T-E2436",
    "role": "Compute & Storage",
    "category": "servers",
    "serverType": "nvr_vms",
    "applianceSeries": "SV-2000E",
    "isStreamvault": true,
    "rackUnits": 1,
    "formFactor": "1U Rackmount (4x 3.5\" Bays)",
    "cpu": "Intel Xeon E-2436 (6 Cores / 12 Threads, Passmark 22,775)",
    "ramGb": 32,
    "osDrive": "2x 480GB Hot-Swap SSD RAID 1",
    "storageBays": "4x 3.5\" Hot-Swap Enterprise NLSAS/HDD Bays (PERC H755 8GB) + 2x 480GB Hot-Swap SSD RAID 1 OS",
    "driveBayCount": 4,
    "maxDriveSizeTb": 24,
    "raidSupport": "RAID 5, RAID 6 (RAID 10 Optional)",
    "usableStorageTb": 59.88,
    "rawStorageTb": 80,
    "maxStorageTb": 80,
    "maxThroughputMbps": 930,
    "maxIngestBandwidthMbps": 500,
    "maxRecordMbps": 500,
    "maxRedirectMbps": 230,
    "maxPlaybackMbps": 200,
    "maxCameras": 300,
    "maxCameraChannels": 300,
    "maxReaders": 2000,
    "maxAlprUnits": 75,
    "ports": 2,
    "portSpeed": "1G",
    "portFormFactorSummary": "2x 1GbE RJ45 + iDRAC9 Enterprise (2x PCIe LP Slots for Optional 10/25GbE)",
    "portsBreakdown": {
      "rj45_1g": 2,
      "rj45_2_5g": 0,
      "rj45_10g": 0,
      "sfp_plus_10g": 0,
      "sfp28_25g": 0
    },
    "dualPsu": true,
    "psuWattage": 600,
    "baseWatts": 220,
    "maxPowerWatts": 600,
    "heatOutputBtu": 2047,
    "depthInches": 20.43,
    "weightLbs": 29.17,
    "mounting": "19\" 4-Post Rackmount (1U)",
    "msrp": 9850,
    "hostedRoles": [
      "Omnicast Archiver",
      "Directory",
      "Synergis Access Control",
      "AutoVu LPR"
    ],
    "supportedVms": [
      "Genetec Security Center 5.13 / 5.14"
    ],
    "buildOptions": {
      "formFactors": [
        "SV-2041E-R4 (1U 4x 3.5\" Bays • up to 80TB Raw)",
        "SV-2041E-R6S (1U 6x 2.5\" Bays • Directory/Core)",
        "SV-2041E-R15 (2U 15x 3.5\" Bays • up to 360TB Raw)"
      ],
      "storageVariants": [
        {
          "label": "48 TB Raw / 36 TB RAID 5 or 24 TB RAID 6 (4x 12TB)",
          "rawTb": 48,
          "usableTb": 36,
          "msrpDelta": -1400
        },
        {
          "label": "64 TB Raw / 48 TB RAID 5 or 32 TB RAID 6 (4x 16TB)",
          "rawTb": 64,
          "usableTb": 48,
          "msrpDelta": -700
        },
        {
          "label": "80 TB Raw / 59.88 TB RAID 5 or 40 TB RAID 6 (4x 20TB)",
          "rawTb": 80,
          "usableTb": 59.88,
          "msrpDelta": 0
        }
      ],
      "raidOptions": [
        "RAID 5 (Default — 3 Data + 1 Parity)",
        "RAID 6 (2 Data + 2 Parity)",
        "RAID 10 (Mirrored Stripes — Optional)"
      ],
      "cpuOptions": [
        "Intel Xeon E-2436 (6C/12T • Passmark 22,775)"
      ],
      "ramOptions": [
        "32 GB DDR5 (Standard)",
        "64 GB DDR5 Upgrade (+$450)"
      ],
      "nicOptions": [
        "2x 1GbE RJ45 Onboard (Standard)",
        "Add 2x 10GbE RJ45 PCIe LP Card (+$490)",
        "Add 2x 10/25GbE SFP28 PCIe LP Card (+$590)"
      ]
    },
    "compatibleAccessories": [
      {
        "sku": "SV-NIC-10G-RJ45",
        "name": "Dual-Port 10GbE RJ45 Low-Profile PCIe Network Adapter",
        "msrp": 490
      },
      {
        "sku": "SV-NIC-25G-SFP28",
        "name": "Dual-Port 10/25GbE SFP28 Low-Profile PCIe Network Adapter",
        "msrp": 590
      },
      {
        "sku": "SV-BEZEL-1U",
        "name": "Streamvault 1U Locking Security Front Bezel",
        "msrp": 145
      },
      {
        "sku": "SV-RAILS-1U",
        "name": "Streamvault 1U Sliding ReadyRails Rackmount Kit",
        "msrp": 175,
        "category": "Mounting Hardware",
        "vendor": "Genetec"
      },
      {
        "sku": "SV-IDRAC9-ENT",
        "name": "Dell iDRAC9 Enterprise Out-of-Band Management Upgrade License (Streamvault)",
        "msrp": 295,
        "category": "Out-of-Band Mgmt",
        "vendor": "Genetec"
      }
    ],
    "keyFeatures": [
      "Windows Server IoT 2025 appliance with guaranteed 930 Mbps total throughput (500 Mbps Recording + 230 Mbps Redirection + 200 Mbps Playback)",
      "Supports a full 300-camera Genetec Archiver role with up to 80 TB raw / 59.88 TB usable RAID-5 storage (12TB/16TB/20TB/24TB hot-swap NLSAS/HDDs)",
      "Dual redundant 600W hot-plug PSUs, 2x 480GB hot-swap SSD RAID-1 OS drives, PERC H755 8GB RAID controller, iDRAC9 Enterprise, and 5-Year NBD KYHD Warranty"
    ],
    "datasheetPath": "Datasheets/Genetec/Datasheet_EN_Streamvault-SV-2000E.pdf",
    "image": "assets/images/products/bcdvideo_bcd104_1u.webp"
  },
  {
    "id": "genetec-sv-2041e-r15",
    "vendor": "Genetec",
    "model": "Streamvault SV-2041E-R15 2U 15-Bay High-Capacity Archiver (2,480 Mbps)",
    "sku": "SV-2041E-R15-311T-4416",
    "role": "Compute & Storage",
    "category": "servers",
    "serverType": "nvr_vms",
    "applianceSeries": "SV-2000E",
    "isStreamvault": true,
    "rackUnits": 2,
    "formFactor": "2U Rackmount (15x 3.5\" Bays)",
    "cpu": "Intel Xeon Silver 4416+ (2.0 GHz, 20 Cores / 40 Threads, Passmark 44,140)",
    "ramGb": 32,
    "osDrive": "2x 480GB M.2 NVMe RAID 1 (Hot-Swappable)",
    "storageBays": "15x 3.5\" Hot-Swap Enterprise NLSAS/HDD Bays (PERC H755 8GB) + 2x 480GB M.2 NVMe RAID 1 OS",
    "driveBayCount": 15,
    "maxDriveSizeTb": 24,
    "raidSupport": "RAID 5, RAID 6 (RAID 10 Optional)",
    "usableStorageTb": 311,
    "rawStorageTb": 360,
    "maxStorageTb": 360,
    "maxThroughputMbps": 2480,
    "maxIngestBandwidthMbps": 1900,
    "maxRecordMbps": 1900,
    "maxRedirectMbps": 380,
    "maxPlaybackMbps": 200,
    "maxCameras": 800,
    "maxCameraChannels": 800,
    "maxReaders": 2000,
    "maxAlprUnits": 75,
    "ports": 4,
    "portSpeed": "25G",
    "portFormFactorSummary": "2x 1GbE RJ45 + 2x 10/25GbE SFP28 + iDRAC9 Enterprise",
    "portsBreakdown": {
      "rj45_1g": 2,
      "rj45_2_5g": 0,
      "rj45_10g": 0,
      "sfp_plus_10g": 0,
      "sfp28_25g": 2
    },
    "dualPsu": true,
    "psuWattage": 1100,
    "baseWatts": 420,
    "maxPowerWatts": 1100,
    "heatOutputBtu": 3753,
    "depthInches": 28.2,
    "weightLbs": 69.58,
    "mounting": "19\" 4-Post Sliding Rails (2U)",
    "msrp": 22400,
    "hostedRoles": [
      "Multi-Role Omnicast Archiver",
      "Standby Failover Archiver",
      "Directory"
    ],
    "supportedVms": [
      "Genetec Security Center 5.13 / 5.14"
    ],
    "buildOptions": {
      "storageVariants": [
        {
          "label": "144 TB Raw / 120 TB Usable RAID 6 (12x 12TB)",
          "rawTb": 144,
          "usableTb": 120,
          "msrpDelta": -6200
        },
        {
          "label": "180 TB Raw / 156 TB Usable RAID 6 (15x 12TB)",
          "rawTb": 180,
          "usableTb": 156,
          "msrpDelta": -4800
        },
        {
          "label": "240 TB Raw / 208 TB Usable RAID 6 (15x 16TB)",
          "rawTb": 240,
          "usableTb": 208,
          "msrpDelta": -3100
        },
        {
          "label": "300 TB Raw / 260 TB Usable RAID 6 (15x 20TB)",
          "rawTb": 300,
          "usableTb": 260,
          "msrpDelta": -1500
        },
        {
          "label": "360 TB Raw / 311 TB Usable RAID 6 (15x 24TB Max)",
          "rawTb": 360,
          "usableTb": 311,
          "msrpDelta": 0
        }
      ],
      "raidOptions": [
        "RAID 6 (Recommended — Dual Parity)",
        "RAID 5 (Single Parity)",
        "RAID 10 (Mirrored Stripes — Optional)"
      ],
      "cpuOptions": [
        "Intel Xeon Silver 4416+ 2.0 GHz (20C/40T • Passmark 44,140)"
      ],
      "ramOptions": [
        "32 GB DDR5 (Standard)",
        "64 GB DDR5 Upgrade (+$450)",
        "128 GB DDR5 Upgrade (+$1,150)"
      ],
      "nicOptions": [
        "2x 1GbE RJ45 + 2x 10/25GbE SFP28 (Standard)",
        "Add 2nd Dual-Port 10/25GbE SFP28 Card (+$590)"
      ]
    },
    "compatibleAccessories": [
      {
        "sku": "SV-SFP28-10G-SR",
        "name": "10GBASE-SR SFP+ Optical Transceiver Module (Pair)",
        "msrp": 190
      },
      {
        "sku": "SV-SFP28-25G-SR",
        "name": "25GBASE-SR SFP28 Optical Transceiver Module (Pair)",
        "msrp": 340
      },
      {
        "sku": "SV-BEZEL-2U",
        "name": "Streamvault 2U Locking Security Front Bezel",
        "msrp": 175
      },
      {
        "sku": "SV-RAILS-2U",
        "name": "Streamvault 2U Heavy-Duty Sliding ReadyRails Rackmount Kit",
        "msrp": 195,
        "category": "Mounting Hardware",
        "vendor": "Genetec"
      },
      {
        "sku": "SV-IDRAC9-ENT",
        "name": "Dell iDRAC9 Enterprise Out-of-Band Management Upgrade License (Streamvault)",
        "msrp": 295,
        "category": "Out-of-Band Mgmt",
        "vendor": "Genetec"
      }
    ],
    "keyFeatures": [
      "Windows Server IoT 2025 appliance with guaranteed 2,480 Mbps throughput (1,900 Mbps Recording + 380 Mbps Redirection + 200 Mbps Playback) up to 800 cameras",
      "15x 3.5\" hot-swap bays supporting 12TB/16TB/20TB/24TB Enterprise NLSAS/HDDs up to 360 TB raw / 311 TB usable RAID-6",
      "Dual 10/25GbE SFP28 + Dual 1GbE RJ45, Dual 480GB M.2 NVMe RAID-1 OS drives, iDRAC9 Enterprise, and dual 1100W redundant PSUs (5-Yr NBD KYHD Warranty)"
    ],
    "datasheetPath": "Datasheets/Genetec/Datasheet_EN_Streamvault-SV-2000E.pdf",
    "image": "assets/images/products/dell_poweredge_r760.webp"
  },
  {
    "id": "genetec-sv-4041ex-r6s",
    "vendor": "Genetec",
    "model": "Streamvault SV-4041EX-R6S 1U Dual-Xeon High-Performance Core & Mission Control Host",
    "sku": "SV-4041EX-R6S-2X4410Y",
    "role": "Compute & Storage",
    "category": "servers",
    "serverType": "nvr_vms",
    "applianceSeries": "SV-4000E",
    "isStreamvault": true,
    "rackUnits": 1,
    "formFactor": "1U Rackmount (Up to 8x 2.5\" Bays)",
    "cpu": "Dual Intel Xeon Silver 4410Y (24 Cores / 48 Threads Total, Passmark 29,585)",
    "ramGb": 64,
    "osDrive": "2x 480GB Hot-Swap SATA SSD RAID 1",
    "storageBays": "Up to 8x 2.5\" Hot-Swap Bays (2x 480GB SATA SSD RAID 1 OS Included, PERC H755 8GB)",
    "driveBayCount": 8,
    "maxDriveSizeTb": 4,
    "raidSupport": "RAID 1 (PERC H755 8GB NV Cache)",
    "usableStorageTb": 4,
    "rawStorageTb": 8,
    "maxStorageTb": 32,
    "maxThroughputMbps": 4135,
    "maxIngestBandwidthMbps": 3465,
    "maxRecordMbps": 3465,
    "maxRedirectMbps": 470,
    "maxPlaybackMbps": 200,
    "maxCameras": 1050,
    "maxCameraChannels": 1050,
    "maxReaders": 2000,
    "maxAlprUnits": 75,
    "ports": 4,
    "portSpeed": "25G",
    "portFormFactorSummary": "2x 1GbE RJ45 + 2x 10/25GbE SFP28 + iDRAC9 Enterprise",
    "portsBreakdown": {
      "rj45_1g": 2,
      "rj45_2_5g": 0,
      "rj45_10g": 0,
      "sfp_plus_10g": 0,
      "sfp28_25g": 2
    },
    "dualPsu": true,
    "psuWattage": 800,
    "baseWatts": 340,
    "maxPowerWatts": 800,
    "heatOutputBtu": 2730,
    "depthInches": 29.46,
    "weightLbs": 48.3,
    "mounting": "19\" 4-Post Rackmount (1U)",
    "msrp": 14900,
    "hostedRoles": [
      "High-Performance Directory",
      "Mission Control Incident Manager (5+ Operators)",
      "SAN-Attached Archiver",
      "SQL Server Standard Host"
    ],
    "supportedVms": [
      "Genetec Security Center 5.13 / 5.14"
    ],
    "buildOptions": {
      "formFactors": [
        "SV-4041EX-R6S (1U 8x 2.5\" SFF • Dual Xeon Silver 4410Y • 2x 800W)",
        "SV-4041EX-R28 (2U 28x 3.5\" LFF • Dual Xeon Gold 5416S • up to 672TB Raw)"
      ],
      "storageVariants": [
        {
          "label": "2x 480 GB Hot-Swap SSD RAID 1 (Core / Mission Control / SAN Head-End)",
          "rawTb": 0.96,
          "usableTb": 0.48,
          "msrpDelta": -900
        },
        {
          "label": "8 TB Raw / 4 TB Usable SSD RAID 1 (4x 2TB SSD)",
          "rawTb": 8,
          "usableTb": 4,
          "msrpDelta": 0
        },
        {
          "label": "16 TB Raw / 8 TB Usable SSD RAID 1 (4x 4TB SSD)",
          "rawTb": 16,
          "usableTb": 8,
          "msrpDelta": 1200
        }
      ],
      "raidOptions": [
        "RAID 1 (Dell PERC H755 8GB NV Cache)"
      ],
      "cpuOptions": [
        "Dual Intel Xeon Silver 4410Y (24C/48T Total • Passmark 29,585)"
      ],
      "ramOptions": [
        "64 GB DDR5 (Standard)",
        "128 GB DDR5 Upgrade (+$850)"
      ],
      "nicOptions": [
        "2x 1GbE RJ45 + 2x 10/25GbE SFP28 (Standard)",
        "Add 2nd Dual 10/25GbE SFP28 Card (+$590)"
      ]
    },
    "compatibleAccessories": [
      {
        "sku": "SV-SFP28-10G-SR",
        "name": "10GBASE-SR SFP+ Optical Transceiver Module (Pair)",
        "msrp": 190
      },
      {
        "sku": "SV-SFP28-25G-SR",
        "name": "25GBASE-SR SFP28 Optical Transceiver Module (Pair)",
        "msrp": 340
      },
      {
        "sku": "SV-BEZEL-1U",
        "name": "Streamvault 1U Locking Security Front Bezel",
        "msrp": 145
      },
      {
        "sku": "SV-RAILS-1U",
        "name": "Streamvault 1U Sliding ReadyRails Rackmount Kit",
        "msrp": 175,
        "category": "Mounting Hardware",
        "vendor": "Genetec"
      },
      {
        "sku": "SV-IDRAC9-ENT",
        "name": "Dell iDRAC9 Enterprise Out-of-Band Management Upgrade License (Streamvault)",
        "msrp": 295,
        "category": "Out-of-Band Mgmt",
        "vendor": "Genetec"
      }
    ],
    "keyFeatures": [
      "1U Dual-Socket Streamvault (SV-4041EX-R6S) with Dual Intel Xeon Silver 4410Y CPUs and 64GB DDR5 RAM for High-Performance Directory, Mission Control (5+ operators), and SAN head-end roles",
      "Up to 8x 2.5\" bays with Dell PERC H755 (8GB NV cache), 2x 480GB hot-swap OS SSDs in RAID 1, and 2x 10/25GbE SFP28 + 2x 1GbE RJ45",
      "Dual redundant 800W hot-swap PSUs, iDRAC9 Enterprise, and 5-Year Warranty with Keep Your Hard Drive and Genetec Assurance"
    ],
    "datasheetPath": "Datasheets/Genetec/Datasheet_EN_Streamvault-SV-4000E.pdf",
    "image": "assets/images/products/hpe_dl380_gen11.webp"
  },
  {
    "id": "genetec-sv-4041ex-r28",
    "vendor": "Genetec",
    "model": "Streamvault SV-4041EX-R28 2U 28-Bay High-Density Enterprise Archiver (4,135 Mbps)",
    "sku": "SV-4041EX-R28-575T-2X5416S",
    "role": "Compute & Storage",
    "category": "servers",
    "serverType": "nvr_vms",
    "applianceSeries": "SV-4000E",
    "isStreamvault": true,
    "rackUnits": 2,
    "formFactor": "2U High-Density Rackmount (28x 3.5\" Bays)",
    "cpu": "Dual Intel Xeon Gold 5416S (32 Cores / 64 Threads Total, Passmark 36,391)",
    "ramGb": 64,
    "osDrive": "2x 480GB Hot-Swap M.2 NVMe RAID 1",
    "storageBays": "28x 3.5\" Hot-Swap Enterprise NLSAS/HDD Bays (PERC H755 8GB RAID 6/60) + 2x 480GB M.2 NVMe OS",
    "driveBayCount": 28,
    "maxDriveSizeTb": 24,
    "raidSupport": "RAID 6, RAID 60",
    "usableStorageTb": 574.85,
    "rawStorageTb": 672,
    "maxStorageTb": 672,
    "maxThroughputMbps": 4135,
    "maxIngestBandwidthMbps": 3465,
    "maxRecordMbps": 3465,
    "maxRedirectMbps": 470,
    "maxPlaybackMbps": 200,
    "maxCameras": 1050,
    "maxCameraChannels": 1050,
    "maxReaders": 2000,
    "maxAlprUnits": 75,
    "ports": 4,
    "portSpeed": "25G",
    "portFormFactorSummary": "2x 1GbE RJ45 + 2x 10/25GbE SFP28 + iDRAC9 Enterprise",
    "portsBreakdown": {
      "rj45_1g": 2,
      "rj45_2_5g": 0,
      "rj45_10g": 0,
      "sfp_plus_10g": 0,
      "sfp28_25g": 2
    },
    "dualPsu": true,
    "psuWattage": 1400,
    "baseWatts": 680,
    "maxPowerWatts": 1400,
    "heatOutputBtu": 4777,
    "depthInches": 35.74,
    "weightLbs": 88.18,
    "mounting": "19\" Deep 4-Post Rackmount (2U • 35.74\" Depth)",
    "msrp": 38900,
    "hostedRoles": [
      "High-Density Multi-Role Archiver",
      "Enterprise Failover Archiver",
      "Aux Archiver"
    ],
    "supportedVms": [
      "Genetec Security Center 5.13 / 5.14"
    ],
    "buildOptions": {
      "formFactors": [
        "SV-4041EX-R28 (2U 28x 3.5\" Bays • up to 672TB Raw)",
        "SV-4041EX-R6S (1U 8x 2.5\" Bays • Core/SAN Host)"
      ],
      "storageVariants": [
        {
          "label": "384 TB Raw / 320 TB Usable RAID 60 (24x 16TB)",
          "rawTb": 384,
          "usableTb": 320,
          "msrpDelta": -9500
        },
        {
          "label": "448 TB Raw / 384 TB Usable RAID 60 (28x 16TB)",
          "rawTb": 448,
          "usableTb": 384,
          "msrpDelta": -6800
        },
        {
          "label": "560 TB Raw / 480 TB Usable RAID 60 (28x 20TB)",
          "rawTb": 560,
          "usableTb": 480,
          "msrpDelta": -3400
        },
        {
          "label": "672 TB Raw / 574.85 TB Usable RAID 60 (28x 24TB Max)",
          "rawTb": 672,
          "usableTb": 574.85,
          "msrpDelta": 0
        }
      ],
      "raidOptions": [
        "RAID 60 (Recommended for 24–28 Drives)",
        "RAID 6 (Dual Parity)"
      ],
      "cpuOptions": [
        "Dual Intel Xeon Gold 5416S (32C/64T Total • Passmark 36,391)"
      ],
      "ramOptions": [
        "64 GB DDR5 (Standard)",
        "128 GB DDR5 Upgrade (+$850)"
      ],
      "nicOptions": [
        "2x 1GbE RJ45 + 2x 10/25GbE SFP28 (Standard)",
        "Add 2nd Dual 10/25GbE SFP28 Card (+$590)"
      ]
    },
    "compatibleAccessories": [
      {
        "sku": "SV-SFP28-25G-SR",
        "name": "25GBASE-SR SFP28 Optical Transceiver Module (Pair)",
        "msrp": 340
      },
      {
        "sku": "SV-BEZEL-2U",
        "name": "Streamvault 2U Locking Security Front Bezel",
        "msrp": 175
      },
      {
        "sku": "SV-RAILS-2U",
        "name": "Streamvault 2U Heavy-Duty Sliding ReadyRails Rackmount Kit",
        "msrp": 195,
        "category": "Mounting Hardware",
        "vendor": "Genetec"
      },
      {
        "sku": "SV-IDRAC9-ENT",
        "name": "Dell iDRAC9 Enterprise Out-of-Band Management Upgrade License (Streamvault)",
        "msrp": 295,
        "category": "Out-of-Band Mgmt",
        "vendor": "Genetec"
      }
    ],
    "keyFeatures": [
      "Flagship 28-bay 2U Streamvault (Windows Server IoT 2025) delivering 4,135 Mbps total throughput (3,465 Mbps Recording) and up to 1,050 cameras, 2,000 readers, 75 ALPR",
      "Up to 672 TB raw / 574.85 TB usable RAID-6/60 capacity across 28x 16TB/20TB/24TB Enterprise NLSAS/HDD drives",
      "Dual Xeon Gold 5416S processors, 64GB DDR5 ECC RAM, Dual 480GB M.2 NVMe OS SSDs, iDRAC9 Enterprise, and dual 1400W redundant PSUs (5-Yr KYHD & Genetec Assurance)"
    ],
    "datasheetPath": "Datasheets/Genetec/Datasheet_EN_Streamvault-SV-4000E.pdf",
    "image": "assets/images/products/dell_poweredge_r760xd2.webp"
  },
  {
    "id": "genetec-sv-7041ex-r6s",
    "vendor": "Genetec",
    "model": "Streamvault SV-7041EX-R6S 1U Enterprise SAN/NAS Head-End & Directory Host (2,500 Mbps)",
    "sku": "SV-7041EX-R6S-2X4416",
    "role": "Compute & Storage",
    "category": "servers",
    "serverType": "nvr_vms",
    "applianceSeries": "SV-7000EX",
    "isStreamvault": true,
    "rackUnits": 1,
    "formFactor": "1U Compute & SAN/NAS Head-End Rackmount",
    "cpu": "Dual Intel Xeon Silver 4416+ (40 Cores / 80 Threads Total, Passmark 65,576)",
    "ramGb": 64,
    "osDrive": "2x 480GB Hot-Swap SSD RAID 1 (PERC H355)",
    "storageBays": "2x 480GB Hot-Swap SSD RAID 1 OS Array (PERC H355) + External SAN / NAS Storage",
    "driveBayCount": 6,
    "maxDriveSizeTb": 4,
    "raidSupport": "RAID 1 (OS on PERC H355) + External iSCSI / Fibre Channel SAN / NAS",
    "usableStorageTb": 0.48,
    "rawStorageTb": 0.96,
    "maxStorageTb": 24,
    "maxThroughputMbps": 2500,
    "maxIngestBandwidthMbps": 1900,
    "maxRecordMbps": 1900,
    "maxRedirectMbps": 400,
    "maxPlaybackMbps": 200,
    "maxCameras": 1000,
    "maxCameraChannels": 1000,
    "maxReaders": 2000,
    "maxAlprUnits": 75,
    "ports": 6,
    "portSpeed": "25G",
    "portFormFactorSummary": "2x 1GbE RJ45 + 4x 10/25GbE SFP28 + iDRAC9 Enterprise",
    "portsBreakdown": {
      "rj45_1g": 2,
      "rj45_2_5g": 0,
      "rj45_10g": 0,
      "sfp_plus_10g": 0,
      "sfp28_25g": 4
    },
    "dualPsu": true,
    "psuWattage": 800,
    "baseWatts": 340,
    "maxPowerWatts": 800,
    "heatOutputBtu": 2730,
    "depthInches": 26.03,
    "weightLbs": 40.23,
    "mounting": "19\" 4-Post Rackmount (1U)",
    "msrp": 16500,
    "hostedRoles": [
      "Enterprise Directory Host",
      "SAN/NAS-Attached Archiver Head-End",
      "Mission Control High-Performance Host",
      "SQL Server Cluster Node"
    ],
    "supportedVms": [
      "Genetec Security Center 5.13 / 5.14"
    ],
    "buildOptions": {
      "storageVariants": [
        {
          "label": "2x 480 GB Hot-Swap SSD RAID 1 + External SAN/NAS",
          "rawTb": 0.96,
          "usableTb": 0.48,
          "msrpDelta": 0
        }
      ],
      "raidOptions": [
        "RAID 1 (PERC H355 OS) + External SAN/NAS"
      ],
      "cpuOptions": [
        "Dual Intel Xeon Silver 4416+ (40C/80T Total • Passmark 65,576)"
      ],
      "ramOptions": [
        "64 GB DDR5 (Standard)",
        "128 GB DDR5 Upgrade (+$850)"
      ],
      "nicOptions": [
        "2x 1GbE RJ45 + 4x 10/25GbE SFP28 (Standard)",
        "Add 16Gb Fibre Channel Dual-Port HBA (+$1,250)"
      ]
    },
    "compatibleAccessories": [
      {
        "sku": "SV-HBA-16G-FC",
        "name": "Dual-Port 16Gb Fibre Channel PCIe Low-Profile HBA",
        "msrp": 1250
      },
      {
        "sku": "SV-SFP28-25G-SR",
        "name": "25GBASE-SR SFP28 Optical Transceiver Module (Pair)",
        "msrp": 340
      },
      {
        "sku": "SV-RAILS-1U",
        "name": "Streamvault 1U Sliding ReadyRails Rackmount Kit",
        "msrp": 175,
        "category": "Mounting Hardware",
        "vendor": "Genetec"
      },
      {
        "sku": "SV-IDRAC9-ENT",
        "name": "Dell iDRAC9 Enterprise Out-of-Band Management Upgrade License (Streamvault)",
        "msrp": 295,
        "category": "Out-of-Band Mgmt",
        "vendor": "Genetec"
      }
    ],
    "keyFeatures": [
      "Dedicated 1U dual-Xeon compute & SAN/NAS head-end (Passmark 65,576) supporting 2,500 Mbps (1,000 cameras), 2,000 readers, or 75 ALPR cameras",
      "Quad 10/25GbE SFP28 ports + Dual 1GbE RJ45 for high-availability iSCSI/NAS storage arrays and Mission Control 3.4.1 High-Performance deployments",
      "Windows Server IoT 2025, 64GB DDR5 RAM, 2x 480GB hot-swap RAID-1 OS SSDs, Dual 800W redundant PSUs, and 5-Year NBD KYHD Warranty"
    ],
    "datasheetPath": "Datasheets/Genetec/Datasheet_EN_Streamvault-SV-7000EX.pdf",
    "image": "assets/images/products/hpe_dl380_gen11.webp"
  },
  {
    "id": "genetec-sva-100-analytics",
    "vendor": "Genetec",
    "model": "Streamvault SVA-100 Micro Video Analytics Appliance (20 Streams)",
    "sku": "SVA-100-I5-8G",
    "role": "Compute & Storage",
    "category": "servers",
    "serverType": "analytics_server",
    "applianceSeries": "SVA-100",
    "isStreamvault": true,
    "rackUnits": 0,
    "formFactor": "Micro Compact Appliance (0U • 6.9\" x 7.0\" x 1.3\")",
    "cpu": "Intel Core i5-7500T (3.30 GHz)",
    "ramGb": 8,
    "gpu": "Intel HD Graphics 630 (2x DisplayPort + 1x VGA)",
    "osDrive": "1x 256GB SSD",
    "storageBays": "1x 256GB OS SSD",
    "driveBays": 1,
    "driveBayCount": 1,
    "maxDriveSizeTb": 0.256,
    "raidSupport": "Single OS SSD",
    "usableStorageTb": 0.256,
    "rawStorageTb": 0.256,
    "maxStorageTb": 0.256,
    "maxThroughputMbps": 120,
    "maxAnalyticsStreams": 20,
    "ports": 1,
    "portSpeed": "1G",
    "portFormFactorSummary": "1x 1GbE RJ45 + 2x DP + 1x VGA",
    "portsBreakdown": {
      "rj45_1g": 1,
      "rj45_2_5g": 0,
      "rj45_10g": 0,
      "sfp_plus_10g": 0,
      "sfp28_25g": 0
    },
    "dualPsu": false,
    "psuWattage": 65,
    "baseWatts": 35,
    "maxPowerWatts": 65,
    "heatOutputBtu": 222,
    "depthInches": 7,
    "weightLbs": 2.9,
    "mounting": "Micro Desktop / VESA Mount (0U)",
    "msrp": 2650,
    "hostedRoles": [
      "KiwiVision Video Analytics",
      "Privacy Protector (20 VGA / 9 720p)",
      "Intrusion Detector (8 VGA / 3 720p)"
    ],
    "supportedVms": [
      "Genetec Security Center KiwiVision"
    ],
    "keyFeatures": [
      "Compact micro video analytics appliance (2.9 lbs, 65W external PSU) for branch KiwiVision deployments",
      "Supports up to 20 Privacy Protector streams or 8 Intrusion Detector streams at VGA (9 Privacy / 3 Intrusion at 720p)",
      "Intel Core i5-7500T, 8GB DDR4 RAM, 256GB SSD, and 3-year warranty with 1-year advance replacement"
    ],
    "datasheetPath": "Datasheets/Genetec/Datasheet_EN_Streamvault-SVA-100.pdf",
    "image": "assets/images/products/bcdvideo_bcd104_1u.webp",
    "compatibleAccessories": [
      {
        "sku": "SVA-100-VESA",
        "name": "Streamvault SVA-100 / 100E Behind-Monitor & Wall VESA Mounting Bracket",
        "msrp": 75,
        "category": "Mounting Hardware",
        "vendor": "Genetec"
      },
      {
        "sku": "SV-ACC-5YR-WARR",
        "name": "Streamvault 3-to-5 Year Warranty & Keep Your Drive Extension",
        "msrp": 350,
        "category": "Warranty / KYHD",
        "vendor": "Genetec"
      },
      {
        "sku": "SV-ACC-DP-HDMI",
        "name": "Active DisplayPort 1.4 to HDMI 2.0 4K Adapter",
        "msrp": 45,
        "category": "Display Adapter",
        "vendor": "Genetec"
      }
    ]
  },
  {
    "id": "genetec-sva-100e-analytics",
    "vendor": "Genetec",
    "model": "Streamvault SVA-100E Compact Video Analytics Appliance (28 Streams)",
    "sku": "SVA-100E-I5-16G",
    "role": "Compute & Storage",
    "category": "servers",
    "serverType": "analytics_server",
    "applianceSeries": "SVA-100E",
    "isStreamvault": true,
    "rackUnits": 0,
    "formFactor": "Micro Desktop / VESA Mount (0U • 1.4\" x 7.0\" x 7.2\")",
    "cpu": "Intel Core i5 (Passmark 13,354)",
    "ramGb": 16,
    "gpu": "Intel Integrated Graphics (1x HDMI + 1x DP + 1x VGA)",
    "osDrive": "1x 256GB SSD",
    "storageBays": "1x 256GB OS SSD",
    "driveBays": 1,
    "driveBayCount": 1,
    "maxDriveSizeTb": 1,
    "raidSupport": "Single OS SSD",
    "usableStorageTb": 0.256,
    "rawStorageTb": 0.256,
    "maxStorageTb": 1,
    "maxThroughputMbps": 150,
    "maxAnalyticsStreams": 28,
    "ports": 1,
    "portSpeed": "1G",
    "portFormFactorSummary": "1x 1GbE RJ45 + 1x HDMI + 1x DP + 1x VGA",
    "portsBreakdown": {
      "rj45_1g": 1,
      "rj45_2_5g": 0,
      "rj45_10g": 0,
      "sfp_plus_10g": 0,
      "sfp28_25g": 0
    },
    "dualPsu": false,
    "psuWattage": 65,
    "baseWatts": 40,
    "maxPowerWatts": 65,
    "heatOutputBtu": 222,
    "depthInches": 7.2,
    "weightLbs": 2.6,
    "mounting": "Micro Desktop / VESA / Wall (0U)",
    "msrp": 3250,
    "hostedRoles": [
      "KiwiVision Video Analytics",
      "Privacy Protector (28 VGA / 14 720p)",
      "Object Detection (16 VGA / 6 720p)",
      "Perimeter Intrusion (8 VGA / 3 720p)"
    ],
    "supportedVms": [
      "Genetec Security Center KiwiVision"
    ],
    "buildOptions": {
      "ramOptions": [
        "8 GB DDR4",
        "16 GB DDR4 (Max Recommended)"
      ]
    },
    "keyFeatures": [
      "Dedicated micro appliance (2.6 lbs, 65W external PSU) for Genetec KiwiVision video analytics at the edge or IDF closet",
      "Supports up to 28 Privacy Protector streams, 16 Object/Stopped Vehicle streams, or 8 Perimeter/Area/Direction streams (VGA); 14 / 6 / 3 at 720p",
      "Windows 10 IoT Enterprise LTSC, Intel Core i5 (Passmark 13,354), up to 16GB DDR4, 256GB SSD, and 3-year NBD on-site warranty w/ 1-yr advance replacement"
    ],
    "datasheetPath": "Datasheets/Genetec/Datasheet_EN_Streamvault-SVA-100E.pdf",
    "image": "assets/images/products/bcdvideo_bcd104_1u.webp",
    "compatibleAccessories": [
      {
        "sku": "SVA-100-VESA",
        "name": "Streamvault SVA-100 / 100E Behind-Monitor & Wall VESA Mounting Bracket",
        "msrp": 75,
        "category": "Mounting Hardware",
        "vendor": "Genetec"
      },
      {
        "sku": "SV-ACC-5YR-WARR",
        "name": "Streamvault 3-to-5 Year Warranty & Keep Your Drive Extension",
        "msrp": 350,
        "category": "Warranty / KYHD",
        "vendor": "Genetec"
      },
      {
        "sku": "SV-ACC-DP-HDMI",
        "name": "Active DisplayPort 1.4 to HDMI 2.0 4K Adapter",
        "msrp": 45,
        "category": "Display Adapter",
        "vendor": "Genetec"
      }
    ]
  },
  {
    "id": "genetec-sva-1000e-analytics",
    "vendor": "Genetec",
    "model": "Streamvault SVA-1000E 1U Rackmount GPU Video Analytics Appliance (75 Streams)",
    "sku": "SVA-1000E-1U-P2200",
    "role": "Compute & Storage",
    "category": "servers",
    "serverType": "analytics_server",
    "applianceSeries": "SVA-1000E",
    "isStreamvault": true,
    "rackUnits": 1,
    "formFactor": "1U Rackmount (23.19\" Depth)",
    "cpu": "Intel Core i7 (Passmark 15,928)",
    "ramGb": 16,
    "gpu": "NVIDIA Quadro P2200 GPU Accelerator (4x DisplayPort 1.4)",
    "gpuModel": "NVIDIA Quadro P2200",
    "osDrive": "2x 256GB SSD RAID-1",
    "storageBays": "2x 256GB SSD (RAID 1 OS Array)",
    "driveBays": 2,
    "driveBayCount": 2,
    "maxDriveSizeTb": 2,
    "raidSupport": "RAID 1 (OS SSDs)",
    "usableStorageTb": 0.256,
    "rawStorageTb": 0.512,
    "maxStorageTb": 2,
    "maxThroughputMbps": 450,
    "maxAnalyticsStreams": 75,
    "ports": 2,
    "portSpeed": "10G",
    "portFormFactorSummary": "1x 1GbE RJ45 + 1x 10GbE RJ45",
    "portsBreakdown": {
      "rj45_1g": 1,
      "rj45_2_5g": 0,
      "rj45_10g": 1,
      "sfp_plus_10g": 0,
      "sfp28_25g": 0
    },
    "dualPsu": true,
    "psuWattage": 550,
    "baseWatts": 180,
    "maxPowerWatts": 550,
    "heatOutputBtu": 1876,
    "depthInches": 23.19,
    "weightLbs": 28,
    "mounting": "19\" Rackmount (1U)",
    "msrp": 6950,
    "hostedRoles": [
      "KiwiVision Video Analytics",
      "Privacy Protector (75 VGA / 42 720p)",
      "Object & Intrusion Detection",
      "Corsight / BriefCam GPU Node"
    ],
    "supportedVms": [
      "Genetec Security Center KiwiVision"
    ],
    "keyFeatures": [
      "1U rackmount GPU-accelerated analytics server with Intel Core i7 (Passmark 15,928), 16GB DDR4, NVIDIA Quadro P2200, and 10GbE + 1GbE RJ45 NICs",
      "Processes up to 75 Privacy Protector, 29 Perimeter Intrusion, or 25 Object/Stopped Vehicle streams (VGA); 42 / 13 / 9 at 720p",
      "Mirrored 256GB RAID-1 OS SSDs and dual redundant hot-swap 550W 80PLUS Platinum PSUs with 5-year NBD KYHD hardware warranty"
    ],
    "datasheetPath": "Datasheets/Genetec/Datasheet_EN_Streamvault-SVA-1000E.pdf",
    "image": "assets/images/products/bcdvideo_bcd104_1u.webp",
    "compatibleAccessories": [
      {
        "sku": "SVA-1000E-RAILS",
        "name": "Streamvault SVA-1000E 1U Sliding Rackmount Rail Kit",
        "msrp": 165,
        "category": "Mounting Hardware",
        "vendor": "Genetec"
      },
      {
        "sku": "SV-IDRAC9-ENT",
        "name": "Dell iDRAC9 Enterprise Out-of-Band Management Upgrade License (Streamvault)",
        "msrp": 295,
        "category": "Out-of-Band Mgmt",
        "vendor": "Genetec"
      },
      {
        "sku": "SV-NIC-10G-SFP",
        "name": "Streamvault Dual-Port 10GbE SFP+ Low-Profile PCIe Network Adapter",
        "msrp": 520,
        "category": "Network Adapter",
        "vendor": "Genetec"
      },
      {
        "sku": "SV-BEZEL-1U",
        "name": "Streamvault 1U Locking Security Front Bezel",
        "msrp": 145,
        "category": "Security Bezel",
        "vendor": "Genetec"
      }
    ]
  },
  {
    "id": "genetec-svr-101a-rugged",
    "vendor": "Genetec",
    "model": "Streamvault SVR-101A Compact Ruggedized In-Vehicle / Fleet Appliance (Up to 8TB SSD)",
    "sku": "SVR-101A-4T-4S-I5",
    "role": "Compute & Storage",
    "category": "servers",
    "serverType": "nvr_vms",
    "applianceSeries": "SVR-101A",
    "isStreamvault": true,
    "rackUnits": 0,
    "formFactor": "Fanless Ruggedized Vehicle / Fleet Appliance (0U • 7.09\" x 5.91\" x 2.56\")",
    "cpu": "6th/7th Gen Intel Core i5 (35W Embedded)",
    "ramGb": 16,
    "osDrive": "1x mSATA OS SSD",
    "storageBays": "1x 9.5mm 2.5\" SATA + 1x Full mSATA + 1x Half mSATA (2TB / 4TB / 8TB High-End SSD SKUs)",
    "driveBays": 2,
    "driveBayCount": 2,
    "maxDriveSizeTb": 8,
    "raidSupport": "Solid-State Fleet Storage",
    "usableStorageTb": 3.84,
    "rawStorageTb": 4,
    "maxStorageTb": 8,
    "maxThroughputMbps": 120,
    "maxIngestBandwidthMbps": 80,
    "maxRecordMbps": 80,
    "maxRedirectMbps": 40,
    "maxCameras": 8,
    "maxCameraChannels": 8,
    "ports": 2,
    "portSpeed": "1G",
    "portFormFactorSummary": "2x 1GbE RJ45 + 1x DB9 Serial + 1x DB9 8-bit DIO + 4x Antenna Openings",
    "portsBreakdown": {
      "rj45_1g": 2,
      "rj45_2_5g": 0,
      "rj45_10g": 0,
      "sfp_plus_10g": 0,
      "sfp28_25g": 0
    },
    "dualPsu": false,
    "psuWattage": 85,
    "baseWatts": 35,
    "maxPowerWatts": 85,
    "heatOutputBtu": 290,
    "depthInches": 5.91,
    "weightLbs": 3.77,
    "mounting": "Vehicle / Wall / NEMA Enclosure (9–36V DC w/ Smart Ignition)",
    "msrp": 3850,
    "hostedRoles": [
      "In-Vehicle Fleet Archiver",
      "Mobile AutoVu / Transit NVR"
    ],
    "supportedVms": [
      "Genetec Security Center 5.13 / 5.14"
    ],
    "buildOptions": {
      "storageVariants": [
        {
          "label": "SVR-101A-2T-2S-I5 (2 TB Raw / 1.92 TB Usable High-End SSD)",
          "rawTb": 2,
          "usableTb": 1.92,
          "msrpDelta": -550
        },
        {
          "label": "SVR-101A-4T-4S-I5 (4 TB Raw / 3.84 TB Usable High-End SSD)",
          "rawTb": 4,
          "usableTb": 3.84,
          "msrpDelta": 0
        },
        {
          "label": "SVR-101A-8T-8S-I5 (8 TB Raw / 7.68 TB Usable High-End SSD)",
          "rawTb": 8,
          "usableTb": 7.68,
          "msrpDelta": 850
        }
      ],
      "warrantyOptions": [
        "3-Year Warranty + 3-Year Genetec Advantage Included (Base SKU)",
        "5-Year Warranty + 5-Year Genetec Advantage Included (-5Y SKU +$490)"
      ]
    },
    "compatibleAccessories": [
      {
        "sku": "SVR-ACC-WIFI",
        "name": "Streamvault SVR Integrated Wi-Fi Module & Antenna Kit",
        "msrp": 245
      },
      {
        "sku": "SVR-ACC-GPS",
        "name": "Streamvault SVR GPS Receiver Module & SMA Antenna",
        "msrp": 195
      },
      {
        "sku": "SVR-ACC-ANTIVIBE",
        "name": "MIL-STD-810G Anti-Vibration Vehicle Mounting Bracket Kit",
        "msrp": 165
      }
    ],
    "keyFeatures": [
      "Ultra-compact (3.77 lbs) MIL-STD-810G & ISO 7637-2 certified in-vehicle Streamvault operating from -40°C to +60°C (-40°F to 140°F)",
      "9–36V DC terminal block input with Smart Ignition Management, 2x 1GbE RJ45, 8-bit programmable DIO, and 4x antenna openings",
      "Available in 2TB (SVR-101A-2T-2S-I5), 4TB (SVR-101A-4T-4S-I5), and 8TB (SVR-101A-8T-8S-I5) SSD configurations; includes 3-Yr (or 5-Yr) Genetec Advantage"
    ],
    "datasheetPath": "Datasheets/Genetec/Datasheet_EN_Streamvault-SVR-101A.pdf",
    "image": "assets/images/products/bcdvideo_bcd104_1u.webp"
  },
  {
    "id": "genetec-svr-101ar-rail",
    "vendor": "Genetec",
    "model": "Streamvault SVR-101AR Rail-Certified (EN 50155) In-Vehicle Appliance (Up to 16TB SSD)",
    "sku": "SVR-101AR-8T-I7",
    "role": "Compute & Storage",
    "category": "servers",
    "serverType": "nvr_vms",
    "applianceSeries": "SVR-101AR",
    "isStreamvault": true,
    "rackUnits": 0,
    "formFactor": "EN 50155 Rail-Certified Fanless Appliance (0U • 9.45\" x 7.17\" x 2.8\")",
    "cpu": "13th/14th Gen Intel Core i5 or Core i7 (35W TDP)",
    "ramGb": 16,
    "osDrive": "1x PCIe Gen4x4 M.2 2280 NVMe SSD",
    "storageBays": "2x 2.5\" SATA SSD Bays (Up to 16TB SSD) + 1x PCIe Gen4x4 M.2 2280 NVMe OS SSD",
    "driveBays": 2,
    "driveBayCount": 2,
    "maxDriveSizeTb": 8,
    "raidSupport": "RAID 0, RAID 1, JBOD (Solid-State)",
    "usableStorageTb": 8,
    "rawStorageTb": 8,
    "maxStorageTb": 16,
    "maxThroughputMbps": 160,
    "maxIngestBandwidthMbps": 100,
    "maxRecordMbps": 100,
    "maxRedirectMbps": 60,
    "maxCameras": 12,
    "maxCameraChannels": 12,
    "ports": 3,
    "portSpeed": "2.5G",
    "portFormFactorSummary": "1x 2.5GbE RJ45 + 2x 2.5GbE M12 (X-Code) + 5kV Isolated 6-In/2-Out DIO",
    "portsBreakdown": {
      "rj45_1g": 0,
      "rj45_2_5g": 3,
      "rj45_10g": 0,
      "sfp_plus_10g": 0,
      "sfp28_25g": 0
    },
    "dualPsu": false,
    "psuWattage": 110,
    "baseWatts": 45,
    "maxPowerWatts": 110,
    "heatOutputBtu": 375,
    "depthInches": 7.17,
    "weightLbs": 8.2,
    "mounting": "Rolling Stock / Rail / Transit Enclosure (24–110V DC w/ Smart Ignition)",
    "msrp": 5250,
    "hostedRoles": [
      "EN 50155 Rail & Rolling Stock Archiver",
      "Transit Fleet Telemetry & Video Host"
    ],
    "supportedVms": [
      "Genetec Security Center 5.13 / 5.14"
    ],
    "buildOptions": {
      "cpuOptions": [
        "13th/14th Gen Intel Core i5 (35W TDP)",
        "13th/14th Gen Intel Core i7 (35W TDP • +$450)"
      ],
      "storageVariants": [
        {
          "label": "4 TB SSD (2x 2TB 2.5\" SATA SSD)",
          "rawTb": 4,
          "usableTb": 4,
          "msrpDelta": -600
        },
        {
          "label": "8 TB SSD (2x 4TB 2.5\" SATA SSD)",
          "rawTb": 8,
          "usableTb": 8,
          "msrpDelta": 0
        },
        {
          "label": "16 TB SSD Max (2x 8TB 2.5\" SATA SSD)",
          "rawTb": 16,
          "usableTb": 16,
          "msrpDelta": 1100
        }
      ]
    },
    "keyFeatures": [
      "Railway & rolling-stock certified (EN 50155:2021, EN 50121-3-2, EN/IEC 61373 Cat 1 Class B shock/vibration, EN 45545-2:2020 fire protection)",
      "Full-range 24–110 VDC power input with Smart Ignition, 1x 2.5GbE RJ45 + 2x ruggedized 2.5GbE M12 (X-Code) ports, and 5kV isolated 6-in/2-out DIO",
      "13th/14th Gen Intel Core i5/i7, 16GB DDR5, Gen4 NVMe OS SSD, up to 16TB 2.5\" SSDs, and bundled Wi-Fi, GPS, Accelerometer, TPM 2.0, and Anti-Vibe kits"
    ],
    "datasheetPath": "Datasheets/Genetec/Datasheet_EN_Streamvault-SVR-101AR.pdf",
    "image": "assets/images/products/bcdvideo_bcd104_1u.webp",
    "compatibleAccessories": [
      {
        "sku": "SVR-ACC-WIFI",
        "name": "Streamvault SVR Integrated Wi-Fi Module & Antenna Kit",
        "msrp": 245,
        "category": "Wireless Module",
        "vendor": "Genetec"
      },
      {
        "sku": "SVR-ACC-GPS",
        "name": "Streamvault SVR GPS & Accelerometer Module Kit",
        "msrp": 295,
        "category": "GNSS / Telemetry",
        "vendor": "Genetec"
      },
      {
        "sku": "SVR-ACC-ANTIVIBE",
        "name": "MIL-STD-810G / EN 61373 Anti-Vibration Rail Mounting Bracket Kit",
        "msrp": 165,
        "category": "Mounting Hardware",
        "vendor": "Genetec"
      },
      {
        "sku": "SVR-ACC-WIDETEMP-SSD",
        "name": "Wide-Temperature (-40°C to +70°C) Industrial SSD Upgrade",
        "msrp": 650,
        "category": "Industrial Storage",
        "vendor": "Genetec"
      }
    ]
  },
  {
    "id": "genetec-svr-300a-rugged",
    "vendor": "Genetec",
    "model": "Streamvault SVR-300A Ruggedized Fleet Appliance w/ 8-Port RJ45 PoE+ Switch (Up to 8TB SSD)",
    "sku": "SVR-300A-8POE-8T",
    "role": "Compute & Storage",
    "category": "servers",
    "serverType": "nvr_vms",
    "applianceSeries": "SVR-300A",
    "isStreamvault": true,
    "rackUnits": 0,
    "formFactor": "Fanless Ruggedized Vehicle / Wall Appliance (0U • 11.2\" x 8.26\" x 3.13\")",
    "cpu": "Intel Core i5-7500T (3.30 GHz) or Core i7-7700T (3.80 GHz) 35W",
    "ramGb": 16,
    "osDrive": "1x 256GB M.2 SSD",
    "storageBays": "1x mSATA + 2x 15mm 2.5\" SSD Bays (Up to 8TB SSD) + 1x 256GB M.2 OS SSD",
    "driveBays": 2,
    "driveBayCount": 2,
    "maxDriveSizeTb": 4,
    "raidSupport": "RAID 0, RAID 1, JBOD (Solid-State)",
    "usableStorageTb": 8,
    "rawStorageTb": 8,
    "maxStorageTb": 8,
    "maxThroughputMbps": 160,
    "maxIngestBandwidthMbps": 80,
    "maxRecordMbps": 80,
    "maxRedirectMbps": 80,
    "maxCameras": 8,
    "maxCameraChannels": 8,
    "ports": 8,
    "portSpeed": "1G",
    "portFormFactorSummary": "8x 1GbE RJ45 PoE/PoE+ (200W Max Budget) + 2x Front SIM Slots + 5x SMA Antenna",
    "portsBreakdown": {
      "rj45_1g": 8,
      "rj45_2_5g": 0,
      "rj45_10g": 0,
      "sfp_plus_10g": 0,
      "sfp28_25g": 0
    },
    "dualPsu": false,
    "psuWattage": 240,
    "baseWatts": 80,
    "maxPowerWatts": 240,
    "heatOutputBtu": 819,
    "depthInches": 8.26,
    "weightLbs": 11.24,
    "mounting": "Vehicle / Wall / NEMA Pole Enclosure (9–36V DC • Nominal 24V 10A)",
    "msrp": 5450,
    "hostedRoles": [
      "Rugged Edge Archiver",
      "Integrated 8-Port RJ45 PoE+ Switch (200W)",
      "AutoVu / Bus & Fleet NVR"
    ],
    "supportedVms": [
      "Genetec Security Center 5.13 / 5.14"
    ],
    "buildOptions": {
      "cpuOptions": [
        "Option 1: Intel Core i5-7500T (3.30 GHz, 35W)",
        "Option 2: Intel Core i7-7700T (3.80 GHz, 35W • +$400)"
      ],
      "storageVariants": [
        {
          "label": "2 TB SSD (2x 1TB 2.5\" SSD)",
          "rawTb": 2,
          "usableTb": 2,
          "msrpDelta": -900
        },
        {
          "label": "4 TB SSD (2x 2TB 2.5\" SSD)",
          "rawTb": 4,
          "usableTb": 4,
          "msrpDelta": -450
        },
        {
          "label": "8 TB SSD Max (2x 4TB 2.5\" SSD)",
          "rawTb": 8,
          "usableTb": 8,
          "msrpDelta": 0
        }
      ]
    },
    "compatibleAccessories": [
      {
        "sku": "SVR-ACC-WIFI",
        "name": "Streamvault SVR Wi-Fi Module Kit",
        "msrp": 245
      },
      {
        "sku": "SVR-ACC-GPS",
        "name": "Streamvault SVR GPS Module Kit",
        "msrp": 195
      },
      {
        "sku": "SVR-ACC-ANTIVIBE",
        "name": "Anti-Vibration Mounting Kit",
        "msrp": 165
      }
    ],
    "keyFeatures": [
      "Wide-temperature (-40°C to +50°C) fanless ruggedized appliance (11.24 lbs, IP40, IEC 60068-2-27/64 shock/vibration) with 9–36V DC input",
      "Built-in 8-port RJ45 PoE/PoE+ switch (200W max budget), 2 front-accessible SIM card slots, 5x SMA antenna connectors, and 5kV isolated 6-in/2-out DIO",
      "Configurable with Intel Core i5-7500T or Core i7-7700T, 16GB DDR4, 256GB M.2 OS SSD, and 1x mSATA + 2x 15mm 2.5\" bays (up to 8 TB SSD)"
    ],
    "datasheetPath": "Datasheets/Genetec/Datasheet_EN_Streamvault-SVR-300A.pdf",
    "image": "assets/images/products/bcdvideo_bcd104_1u.webp"
  },
  {
    "id": "genetec-svr-300ar-rail",
    "vendor": "Genetec",
    "model": "Streamvault SVR-300AR Rail-Certified (EN 50155) Appliance w/ 8x M12 PoE+ Ports (4TB SSD)",
    "sku": "SVR-300AR-8M12-4T",
    "role": "Compute & Storage",
    "category": "servers",
    "serverType": "nvr_vms",
    "applianceSeries": "SVR-300AR",
    "isStreamvault": true,
    "rackUnits": 0,
    "formFactor": "EN 50155 Rail-Certified Appliance w/ M12 PoE+ (0U)",
    "cpu": "Intel Core i5-7500T (3.30 GHz) or Core i7-7700T (3.80 GHz) 35W",
    "ramGb": 16,
    "osDrive": "1x 256GB M.2 SSD",
    "storageBays": "1x mSATA + 2x 15mm 2.5\" SSD Bays (Up to 4TB SSD) + 1x 256GB M.2 OS SSD",
    "driveBays": 2,
    "driveBayCount": 2,
    "maxDriveSizeTb": 2,
    "raidSupport": "RAID 0, RAID 1, JBOD",
    "usableStorageTb": 4,
    "rawStorageTb": 4,
    "maxStorageTb": 4,
    "maxThroughputMbps": 160,
    "maxIngestBandwidthMbps": 80,
    "maxRecordMbps": 80,
    "maxRedirectMbps": 80,
    "maxCameras": 8,
    "maxCameraChannels": 8,
    "ports": 8,
    "portSpeed": "1G",
    "portFormFactorSummary": "8x M12 PoE/PoE+ Ports (200W Max Budget) + 2x Front SIM Slots + 5x SMA Antenna",
    "portsBreakdown": {
      "rj45_1g": 8,
      "rj45_2_5g": 0,
      "rj45_10g": 0,
      "sfp_plus_10g": 0,
      "sfp28_25g": 0
    },
    "dualPsu": false,
    "psuWattage": 240,
    "baseWatts": 80,
    "maxPowerWatts": 240,
    "heatOutputBtu": 819,
    "depthInches": 8.26,
    "weightLbs": 11.24,
    "mounting": "Rail / Rolling Stock / Transit Enclosure (9–36V DC)",
    "msrp": 5950,
    "hostedRoles": [
      "EN 50155 Rail Archiver",
      "8-Port M12 PoE+ Switch (200W)"
    ],
    "supportedVms": [
      "Genetec Security Center 5.13 / 5.14"
    ],
    "buildOptions": {
      "cpuOptions": [
        "Option 1: Intel Core i5-7500T (3.30 GHz, 35W)",
        "Option 2: Intel Core i7-7700T (3.80 GHz, 35W • +$400)"
      ],
      "storageVariants": [
        {
          "label": "2 TB SSD (2x 1TB 2.5\" SSD)",
          "rawTb": 2,
          "usableTb": 2,
          "msrpDelta": -450
        },
        {
          "label": "4 TB SSD Max (2x 2TB 2.5\" SSD)",
          "rawTb": 4,
          "usableTb": 4,
          "msrpDelta": 0
        }
      ]
    },
    "compatibleAccessories": [
      {
        "sku": "SVR-ACC-WIFI",
        "name": "Streamvault SVR Wi-Fi Module Kit",
        "msrp": 245
      },
      {
        "sku": "SVR-ACC-GPS",
        "name": "Streamvault SVR GPS Module Kit",
        "msrp": 195
      }
    ],
    "keyFeatures": [
      "EN 50155 rail-compliant ruggedized appliance featuring 8x locking M12 PoE/PoE+ ports (200W budget) for vibration-proof train and light-rail camera connections",
      "Configurable with Intel Core i5-7500T or Core i7-7700T, 16GB DDR4, 256GB M.2 OS SSD, and up to 4 TB SSD across 2x 2.5\" bays + 1x mSATA"
    ],
    "datasheetPath": "Datasheets/Genetec/Datasheet_EN_Streamvault-SVR-300AR.pdf",
    "image": "assets/images/products/bcdvideo_bcd104_1u.webp"
  },
  {
    "id": "genetec-svr-301ar-rail",
    "vendor": "Genetec",
    "model": "Streamvault SVR-301AR High-Capacity Rail Appliance w/ 8x M12 PoE+ Ports (Up to 32TB SSD)",
    "sku": "SVR-301AR-8M12-16T",
    "role": "Compute & Storage",
    "category": "servers",
    "serverType": "nvr_vms",
    "applianceSeries": "SVR-301AR",
    "isStreamvault": true,
    "rackUnits": 0,
    "formFactor": "EN 50155 & EN 45545 Rail Appliance (4x 2.5\" Bays)",
    "cpu": "Intel Core i5-7500T (3.30 GHz) or Core i7-7700T (3.80 GHz) 35W",
    "ramGb": 16,
    "osDrive": "1x 256GB M.2 SSD",
    "storageBays": "1x mSATA + 4x 15mm 2.5\" SSD Bays (Up to 32TB SSD) + 1x 256GB M.2 OS SSD",
    "driveBays": 4,
    "driveBayCount": 4,
    "maxDriveSizeTb": 8,
    "raidSupport": "RAID 0, RAID 1, RAID 5, RAID 10",
    "usableStorageTb": 16,
    "rawStorageTb": 16,
    "maxStorageTb": 32,
    "maxThroughputMbps": 160,
    "maxIngestBandwidthMbps": 80,
    "maxRecordMbps": 80,
    "maxRedirectMbps": 80,
    "maxCameras": 8,
    "maxCameraChannels": 8,
    "ports": 8,
    "portSpeed": "1G",
    "portFormFactorSummary": "8x M12 PoE/PoE+ Ports (200W Budget) + 2x Isolated 6-In/2-Out DIO + 5x SMA Antenna",
    "portsBreakdown": {
      "rj45_1g": 8,
      "rj45_2_5g": 0,
      "rj45_10g": 0,
      "sfp_plus_10g": 0,
      "sfp28_25g": 0
    },
    "dualPsu": false,
    "psuWattage": 240,
    "baseWatts": 90,
    "maxPowerWatts": 240,
    "heatOutputBtu": 819,
    "depthInches": 8.26,
    "weightLbs": 11.24,
    "mounting": "Rail / Rolling Stock / Transit Enclosure (9–36V DC)",
    "msrp": 6950,
    "hostedRoles": [
      "High-Capacity EN 50155 / EN 45545 Rail Archiver",
      "8-Port M12 PoE+ Switch (200W)"
    ],
    "supportedVms": [
      "Genetec Security Center 5.13 / 5.14"
    ],
    "buildOptions": {
      "cpuOptions": [
        "Option 1: Intel Core i5-7500T (3.30 GHz, 35W)",
        "Option 2: Intel Core i7-7700T (3.80 GHz, 35W • +$400)"
      ],
      "storageVariants": [
        {
          "label": "8 TB SSD (4x 2TB 2.5\" SSD)",
          "rawTb": 8,
          "usableTb": 8,
          "msrpDelta": -900
        },
        {
          "label": "16 TB SSD (4x 4TB 2.5\" SSD)",
          "rawTb": 16,
          "usableTb": 16,
          "msrpDelta": 0
        },
        {
          "label": "32 TB SSD Max (4x 8TB 2.5\" SSD)",
          "rawTb": 32,
          "usableTb": 32,
          "msrpDelta": 1600
        }
      ]
    },
    "compatibleAccessories": [
      {
        "sku": "SVR-ACC-WIDETEMP-SSD",
        "name": "Wide-Temperature (-40°C to +70°C) Industrial SSD Upgrade",
        "msrp": 650
      },
      {
        "sku": "SVR-ACC-WIFI",
        "name": "Streamvault SVR Wi-Fi Module Kit",
        "msrp": 245
      },
      {
        "sku": "SVR-ACC-GPS",
        "name": "Streamvault SVR GPS & Accelerometer Module Kit",
        "msrp": 295
      }
    ],
    "keyFeatures": [
      "EN 50155 and EN 45545 rail-certified appliance with 8x M12 PoE/PoE+ ports (200W) and expanded 4x 15mm 2.5\" SSD bays supporting up to 32 TB solid-state storage",
      "Includes 2x terminal block 5kV isolated 6-in/2-out DIO, 5x SMA antenna connectors, and optional wide-temperature storage drives"
    ],
    "datasheetPath": "Datasheets/Genetec/Datasheet_EN_Streamvault-SVR-301AR.pdf",
    "image": "assets/images/products/bcdvideo_bcd104_1u.webp"
  },
  {
    "id": "genetec-svr-500a-rugged",
    "vendor": "Genetec",
    "model": "Streamvault SVR-500A Ruggedized Fleet Appliance w/ 16-Port RJ45 PoE+ Switch (Up to 32TB SSD)",
    "sku": "SVR-500A-16POE-16T",
    "role": "Compute & Storage",
    "category": "servers",
    "serverType": "nvr_vms",
    "applianceSeries": "SVR-500A",
    "isStreamvault": true,
    "rackUnits": 0,
    "formFactor": "Ruggedized EN 45545 Edge / Fleet Appliance (0U • 11.2\" x 8.26\" x 3.13\")",
    "cpu": "Intel Core i5-7500T (3.30 GHz) or Core i7-7700T (3.80 GHz) 35W",
    "ramGb": 16,
    "osDrive": "1x 256GB M.2 SSD",
    "storageBays": "1x mSATA + 4x 15mm 2.5\" SSD Bays (Up to 32TB SSD) + 1x 256GB M.2 OS SSD",
    "driveBays": 4,
    "driveBayCount": 4,
    "maxDriveSizeTb": 8,
    "raidSupport": "RAID 0, RAID 1, RAID 5, RAID 10",
    "usableStorageTb": 24,
    "rawStorageTb": 32,
    "maxStorageTb": 32,
    "maxThroughputMbps": 160,
    "maxIngestBandwidthMbps": 80,
    "maxRecordMbps": 80,
    "maxRedirectMbps": 80,
    "maxCameras": 16,
    "maxCameraChannels": 16,
    "ports": 16,
    "portSpeed": "1G",
    "portFormFactorSummary": "16x 1GbE RJ45 PoE/PoE+ Ports (200W Max Budget) + 5x SMA Antenna + 5kV DIO",
    "portsBreakdown": {
      "rj45_1g": 16,
      "rj45_2_5g": 0,
      "rj45_10g": 0,
      "sfp_plus_10g": 0,
      "sfp28_25g": 0
    },
    "dualPsu": false,
    "psuWattage": 240,
    "baseWatts": 95,
    "maxPowerWatts": 240,
    "heatOutputBtu": 819,
    "depthInches": 8.26,
    "weightLbs": 11.24,
    "mounting": "Vehicle / Wall / NEMA Enclosure (9–36V DC • Nominal 24V 10A)",
    "msrp": 7250,
    "hostedRoles": [
      "Rugged Edge Archiver",
      "Integrated 16-Port RJ45 PoE+ Switch (200W)",
      "Substation / Transit NVR"
    ],
    "supportedVms": [
      "Genetec Security Center 5.13 / 5.14"
    ],
    "buildOptions": {
      "cpuOptions": [
        "Option 1: Intel Core i5-7500T (3.30 GHz, 35W)",
        "Option 2: Intel Core i7-7700T (3.80 GHz, 35W • +$400)"
      ],
      "storageVariants": [
        {
          "label": "8 TB Raw SSD (4x 2TB 2.5\" SSD)",
          "rawTb": 8,
          "usableTb": 6,
          "msrpDelta": -1400
        },
        {
          "label": "16 TB Raw SSD (4x 4TB 2.5\" SSD)",
          "rawTb": 16,
          "usableTb": 12,
          "msrpDelta": -700
        },
        {
          "label": "32 TB Raw SSD Max (4x 8TB 2.5\" SSD • 24TB RAID 5)",
          "rawTb": 32,
          "usableTb": 24,
          "msrpDelta": 0
        }
      ]
    },
    "compatibleAccessories": [
      {
        "sku": "SVR-ACC-WIFI",
        "name": "Streamvault SVR Wi-Fi Module Kit",
        "msrp": 245
      },
      {
        "sku": "SVR-ACC-GPS",
        "name": "Streamvault SVR GPS & Accelerometer Module Kit",
        "msrp": 295
      }
    ],
    "keyFeatures": [
      "Ruggedized -40°C to +50°C (EN 45545, IP40) Streamvault appliance (11.24 lbs, 9–36V DC) with integrated 16-port RJ45 PoE/PoE+ switch (200W budget)",
      "1x mSATA + 4x 15mm 2.5\" SSD bays supporting up to 32 TB raw / 24 TB usable RAID-5 solid-state retention",
      "Configurable with Intel Core i5-7500T or Core i7-7700T, 16GB DDR4, 256GB M.2 OS SSD, and 5x SMA antenna ports"
    ],
    "datasheetPath": "Datasheets/Genetec/Datasheet_EN_Streamvault-SVR-500A.pdf",
    "image": "assets/images/products/bcdvideo_bcd104_1u.webp"
  },
  {
    "id": "milestone-husky-ivo-150d",
    "vendor": "Milestone Systems",
    "model": "Milestone Husky IVO 150D Desktop NVR Appliance (4TB–16TB)",
    "sku": "HIVO-150D-16TB",
    "role": "Compute & Storage",
    "category": "servers",
    "serverType": "nvr_vms",
    "applianceSeries": "Husky IVO 150D",
    "isHusky": true,
    "isMilestoneHusky": true,
    "rackUnits": 0,
    "formFactor": "Desktop Small Form Factor (0U)",
    "cpu": "Intel Pentium Gold G7400 (3.7 GHz, 2P Cores / 4 Threads)",
    "ramGb": 16,
    "osDrive": "1x 256GB NVMe M.2 PCIe SSD",
    "storageBays": "1x 3.5\" Internal Enterprise 24/7 Bay (4TB / 8TB / 12TB / 16TB)",
    "driveBayCount": 1,
    "maxDriveSizeTb": 16,
    "raidSupport": "Single Drive (JBOD)",
    "usableStorageTb": 16,
    "rawStorageTb": 16,
    "maxStorageTb": 16,
    "maxThroughputMbps": 150,
    "maxIngestBandwidthMbps": 150,
    "maxCameras": 20,
    "maxCameraChannels": 20,
    "ports": 2,
    "portSpeed": "2.5G",
    "portFormFactorSummary": "1x 2.5GbE RJ45 + 1x 1GbE RJ45",
    "portsBreakdown": {
      "rj45_1g": 1,
      "rj45_2_5g": 1,
      "rj45_10g": 0,
      "sfp_plus_10g": 0,
      "sfp28_25g": 0
    },
    "dualPsu": false,
    "psuWattage": 300,
    "baseWatts": 95,
    "maxPowerWatts": 300,
    "heatOutputBtu": 1024,
    "depthInches": 11.5,
    "weightLbs": 9.3,
    "mounting": "Desktop / Shelf (0U)",
    "warranty": "5-Year Full System Warranty (incl. HDDs) with Next Business Day Onsite Support",
    "msrp": 2350,
    "hostedRoles": [
      "XProtect Recording Server",
      "XProtect Management Server",
      "Branch Site NVR"
    ],
    "supportedVms": [
      "Milestone XProtect Express+",
      "Milestone XProtect Professional+",
      "Milestone XProtect Expert",
      "Milestone XProtect Corporate"
    ],
    "buildOptions": {
      "storageCapacitiesTb": [
        4,
        8,
        12,
        16
      ],
      "raidOptions": [
        "JBOD (Single Drive)"
      ],
      "cpuOptions": [
        "Intel Pentium Gold G7400 (2P/4T, Intel Quick Sync Video)"
      ],
      "ramOptionsGb": [
        16
      ],
      "osOptions": [
        "Windows 10 IoT Enterprise 2021 LTSC Value"
      ]
    },
    "compatibleAccessories": [
      {
        "sku": "HEMS-150D-5Y-KYHD",
        "name": "Husky Extended Maintenance Service — Keep Your Hard Drive (5-Year)",
        "msrp": 125,
        "category": "Warranty / KYHD"
      }
    ],
    "keyFeatures": [
      "Compact desktop XProtect appliance rated for up to 150 Mbps recording throughput and up to 20 channels (1080p @ 30 FPS, 5–6 Mbps/ch w/ VMD)",
      "1x 256GB NVMe M.2 OS SSD + configurable 4TB / 8TB / 12TB / 16TB Dell Enterprise 24/7 video drive, 16GB DDR4 RAM, and Intel Quick Sync Video",
      "1x 2.5GbE RJ45 + 1x 1GbE RJ45 network interfaces, 3x DisplayPort 1.4a outputs, and 5-Year Full System NBD Onsite Warranty"
    ],
    "datasheetPath": "Datasheets/Milestone/1_Husky IVO 150D Specification Sheet.pdf",
    "image": "assets/images/products/bcdvideo_bcd104_1u.webp"
  },
  {
    "id": "milestone-husky-ivo-350t",
    "vendor": "Milestone Systems",
    "model": "Milestone Husky IVO 350T Tower NVR Appliance (8TB–32TB Raw)",
    "sku": "HIVO-350T-32TB",
    "role": "Compute & Storage",
    "category": "servers",
    "serverType": "nvr_vms",
    "applianceSeries": "Husky IVO 350T",
    "isHusky": true,
    "isMilestoneHusky": true,
    "rackUnits": 0,
    "formFactor": "Tower Appliance (0U)",
    "cpu": "12th Gen Intel Core i3-12100 (4P Cores / 8 Threads)",
    "ramGb": 32,
    "osDrive": "1x 256GB NVMe M.2 PCIe SSD",
    "storageBays": "2x 3.5\" Internal Enterprise 24/7 Bays (8TB / 16TB / 24TB / 32TB Raw)",
    "driveBayCount": 2,
    "maxDriveSizeTb": 16,
    "raidSupport": "RAID 0, RAID 1 (Intel RST) / JBOD",
    "usableStorageTb": 32,
    "rawStorageTb": 32,
    "maxStorageTb": 32,
    "maxThroughputMbps": 360,
    "maxIngestBandwidthMbps": 360,
    "maxCameras": 50,
    "maxCameraChannels": 50,
    "ports": 2,
    "portSpeed": "2.5G",
    "portFormFactorSummary": "1x 2.5GbE RJ45 + 1x 1GbE RJ45",
    "portsBreakdown": {
      "rj45_1g": 1,
      "rj45_2_5g": 1,
      "rj45_10g": 0,
      "sfp_plus_10g": 0,
      "sfp28_25g": 0
    },
    "dualPsu": false,
    "psuWattage": 500,
    "baseWatts": 140,
    "maxPowerWatts": 500,
    "heatOutputBtu": 1706,
    "depthInches": 11.8,
    "weightLbs": 14.1,
    "mounting": "Tower / Deskside (0U)",
    "warranty": "5-Year Full System Warranty (incl. HDDs) with Next Business Day Onsite Support",
    "msrp": 4450,
    "hostedRoles": [
      "XProtect All-in-One Server",
      "XProtect Recording Server",
      "Local 4-Channel Smart Client Viewer"
    ],
    "supportedVms": [
      "Milestone XProtect Express+",
      "Milestone XProtect Professional+",
      "Milestone XProtect Expert",
      "Milestone XProtect Corporate"
    ],
    "buildOptions": {
      "storageCapacitiesTb": [
        8,
        16,
        24,
        32
      ],
      "raidOptions": [
        "JBOD / RAID 0 (Full Capacity)",
        "RAID 1 (50% Usable Mirror — 16TB/32TB Raw Only)"
      ],
      "cpuOptions": [
        "12th Gen Intel Core i3-12100 (4P/8T, Intel Quick Sync Video)"
      ],
      "ramOptionsGb": [
        32
      ],
      "osOptions": [
        "Windows 10 IoT Enterprise 2021 LTSC Value"
      ]
    },
    "compatibleAccessories": [
      {
        "sku": "HEMS-350T-5Y-KYHD",
        "name": "Husky Extended Maintenance Service — Keep Your Hard Drive (5-Year)",
        "msrp": 250,
        "category": "Warranty / KYHD"
      }
    ],
    "keyFeatures": [
      "Tower XProtect appliance rated for up to 360 Mbps recording throughput and up to 50 channels (1080p @ 30 FPS w/ VMD)",
      "2x 3.5\" bays supporting 8TB, 16TB, 24TB, or 32TB raw (up to 32TB JBOD/RAID-0 or 16TB RAID-1), 32GB DDR5 RAM, and 256GB NVMe OS SSD",
      "Supports local XProtect Smart Client live view/playback for up to 4 channels without affecting recording performance; 5-Year NBD Onsite Warranty"
    ],
    "datasheetPath": "Datasheets/Milestone/3_Husky IVO 350T Specification Sheet.pdf",
    "image": "assets/images/products/bcdvideo_bcd104_1u.webp"
  },
  {
    "id": "milestone-husky-ivo-350r",
    "vendor": "Milestone Systems",
    "model": "Milestone Husky IVO 350R 1U Rackmount NVR Appliance (8TB–32TB Raw)",
    "sku": "HIVO-350R-32TB",
    "role": "Compute & Storage",
    "category": "servers",
    "serverType": "nvr_vms",
    "applianceSeries": "Husky IVO 350R",
    "isHusky": true,
    "isMilestoneHusky": true,
    "rackUnits": 1,
    "formFactor": "1U Rackmount",
    "cpu": "Intel Xeon E-2434 (3.4 GHz, 4 Cores / 8 Threads)",
    "ramGb": 32,
    "osDrive": "1x 240GB NVMe M.2 SSD",
    "storageBays": "2x 3.5\" Enterprise 24/7 Bays (8TB / 16TB / 24TB / 32TB Raw)",
    "driveBayCount": 2,
    "maxDriveSizeTb": 16,
    "raidSupport": "Windows Storage Spaces Mirror (RAID 1) / Simple (JBOD)",
    "usableStorageTb": 32,
    "rawStorageTb": 32,
    "maxStorageTb": 32,
    "maxThroughputMbps": 360,
    "maxIngestBandwidthMbps": 360,
    "maxCameras": 50,
    "maxCameraChannels": 50,
    "ports": 2,
    "portSpeed": "1G",
    "portFormFactorSummary": "2x 1GbE RJ45 + 1x 1GbE iDRAC9 Enterprise",
    "portsBreakdown": {
      "rj45_1g": 2,
      "rj45_2_5g": 0,
      "rj45_10g": 0,
      "sfp_plus_10g": 0,
      "sfp28_25g": 0
    },
    "dualPsu": false,
    "psuWattage": 450,
    "baseWatts": 155,
    "maxPowerWatts": 450,
    "heatOutputBtu": 1725,
    "depthInches": 22.2,
    "weightLbs": 27.5,
    "mounting": "19\" Rackmount (1U — Sliding Rails Included)",
    "warranty": "5-Year Full System Warranty (incl. HDDs) with Next Business Day Onsite Support",
    "msrp": 5650,
    "hostedRoles": [
      "XProtect Recording Server",
      "XProtect Management Server",
      "1U Branch Rack NVR"
    ],
    "supportedVms": [
      "Milestone XProtect Express+",
      "Milestone XProtect Professional+",
      "Milestone XProtect Expert",
      "Milestone XProtect Corporate"
    ],
    "buildOptions": {
      "storageCapacitiesTb": [
        8,
        16,
        24,
        32
      ],
      "raidOptions": [
        "Windows Storage Spaces Simple (JBOD)",
        "Windows Storage Spaces Mirror (RAID 1 — 16TB/32TB Raw Only)"
      ],
      "cpuOptions": [
        "Intel Xeon E-2434 (4C/8T — Note: No Intel Quick Sync iGPU)"
      ],
      "ramOptionsGb": [
        32
      ],
      "osOptions": [
        "Windows Server IoT 2022 for Storage"
      ]
    },
    "compatibleAccessories": [
      {
        "sku": "HEMS-350R-5Y-KYHD",
        "name": "Husky Extended Maintenance Service — Keep Your Hard Drive for 350R (5-Year)",
        "msrp": 325,
        "category": "Warranty / KYHD"
      },
      {
        "sku": "HUSKY-RAILS-1U",
        "name": "Milestone Husky 1U Sliding Rackmount Rail Kit (Spare / Replacement)",
        "msrp": 165,
        "category": "Mounting Hardware",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HUSKY-BEZEL-1U",
        "name": "Milestone Husky 1U Locking Security Front Bezel",
        "msrp": 145,
        "category": "Security Bezel",
        "vendor": "Milestone Systems"
      }
    ],
    "keyFeatures": [
      "Compact 1U rackmount appliance (Dell PowerEdge R260 base) rated for up to 360 Mbps throughput and 50 channels",
      "Intel Xeon E-2434 CPU, 32GB DDR5 ECC RAM, 240GB NVMe OS SSD, and iDRAC9 Enterprise remote out-of-band management",
      "Windows Server IoT 2022 for Storage with 5-Year Full System Warranty (including HDDs) and Next Business Day onsite support"
    ],
    "datasheetPath": "Datasheets/Milestone/5_Husky IVO 350R Specification Sheet.pdf",
    "image": "assets/images/products/bcdvideo_bcd104_1u.webp"
  },
  {
    "id": "milestone-husky-ivo-700r",
    "vendor": "Milestone Systems",
    "model": "Milestone Husky IVO 700R 1U Rackmount NVR Appliance (16TB–64TB Raw / RAID 0/1/5/6/10)",
    "sku": "HIVO-700R-64TB",
    "role": "Compute & Storage",
    "category": "servers",
    "serverType": "nvr_vms",
    "applianceSeries": "Husky IVO 700R",
    "isHusky": true,
    "isMilestoneHusky": true,
    "rackUnits": 1,
    "formFactor": "1U Rackmount",
    "cpu": "Intel Xeon E-2436 (2.9 GHz, 6 Cores / 12 Threads)",
    "ramGb": 32,
    "osDrive": "2x 480GB NVMe M.2 RAID-1 (Dell BOSS-N1)",
    "storageBays": "4x 3.5\" Hot-Plug Enterprise 24/7 Bays (16TB / 32TB / 48TB / 64TB Raw)",
    "driveBayCount": 4,
    "maxDriveSizeTb": 16,
    "raidSupport": "Hardware RAID 0, 1, 5, 6, 10 (Dell PERC H755)",
    "usableStorageTb": 48,
    "rawStorageTb": 64,
    "maxStorageTb": 64,
    "maxThroughputMbps": 720,
    "maxIngestBandwidthMbps": 720,
    "maxCameras": 100,
    "maxCameraChannels": 100,
    "ports": 6,
    "portSpeed": "1G",
    "portFormFactorSummary": "6x 1GbE RJ45 + 1x 1GbE iDRAC9 Enterprise",
    "portsBreakdown": {
      "rj45_1g": 6,
      "rj45_2_5g": 0,
      "rj45_10g": 0,
      "sfp_plus_10g": 0,
      "sfp28_25g": 0
    },
    "dualPsu": true,
    "psuWattage": 600,
    "baseWatts": 220,
    "maxPowerWatts": 600,
    "heatOutputBtu": 2250,
    "depthInches": 22.2,
    "weightLbs": 29.2,
    "mounting": "19\" Rackmount (1U — Sliding Rails Included)",
    "warranty": "5-Year Full System Warranty (incl. HDDs) with Next Business Day Onsite Support",
    "msrp": 9850,
    "hostedRoles": [
      "XProtect Recording Server",
      "XProtect Failover Recording Server",
      "XProtect Management Server"
    ],
    "supportedVms": [
      "Milestone XProtect Express+",
      "Milestone XProtect Professional+",
      "Milestone XProtect Expert",
      "Milestone XProtect Corporate"
    ],
    "buildOptions": {
      "storageCapacitiesTb": [
        16,
        32,
        48,
        64
      ],
      "raidOptions": [
        "RAID 5 (Dell PERC H755 — Up to 48TB Usable)",
        "RAID 6 (Dell PERC H755 — Up to 32TB Usable)",
        "RAID 10 (Dell PERC H755 — Up to 32TB Usable)",
        "RAID 0 (Up to 64TB Raw)"
      ],
      "cpuOptions": [
        "Intel Xeon E-2436 (6C/12T — Optional NVIDIA T1000 GPU for VMD)"
      ],
      "ramOptionsGb": [
        32
      ],
      "gpuOptions": [
        "None (Standard)",
        "NVIDIA T1000 8GB (Hardware-Accelerated VMD in XProtect Expert/Corporate)"
      ],
      "osOptions": [
        "Windows Server IoT 2022 for Storage (2x 480GB NVMe RAID-1 BOSS)"
      ]
    },
    "compatibleAccessories": [
      {
        "sku": "HEMS-700R-5Y-KYHD",
        "name": "Husky Extended Maintenance Service — Keep Your Hard Drive for 700R (5-Year)",
        "msrp": 450,
        "category": "Warranty / KYHD"
      },
      {
        "sku": "HIVO-GPU-T1000",
        "name": "NVIDIA T1000 8GB GPU Kit for Hardware-Accelerated Server VMD",
        "msrp": 590,
        "category": "GPU Acceleration"
      },
      {
        "sku": "HUSKY-RAILS-1U",
        "name": "Milestone Husky 1U Sliding Rackmount Rail Kit (Spare / Replacement)",
        "msrp": 165,
        "category": "Mounting Hardware",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HUSKY-BEZEL-1U",
        "name": "Milestone Husky 1U Locking Security Front Bezel",
        "msrp": 145,
        "category": "Security Bezel",
        "vendor": "Milestone Systems"
      }
    ],
    "keyFeatures": [
      "High-density 1U rackmount appliance (Dell PowerEdge R360 base) rated for up to 720 Mbps recording throughput and 100 channels",
      "Hardware Dell PERC H755 RAID controller (RAID 0/1/5/6/10) with 4x hot-plug 3.5\" bays (16TB, 32TB, 48TB, or 64TB raw / 48TB RAID-5 / 32TB RAID-6)",
      "Mirrored 2x 480GB NVMe RAID-1 OS drives (BOSS-N1), 6x 1GbE NICs, iDRAC9 Enterprise, Dual Redundant 600W hot-plug PSUs, and optional NVIDIA T1000 GPU"
    ],
    "datasheetPath": "Datasheets/Milestone/6_Husky IVO 700R Specification Sheet.pdf",
    "image": "assets/images/products/bcdvideo_bcd104_1u.webp"
  },
  {
    "id": "milestone-husky-ivo-1000r",
    "vendor": "Milestone Systems",
    "model": "Milestone Husky IVO 1000R 2U Rackmount NVR Appliance (32TB–128TB Raw / RAID 5/6/10)",
    "sku": "HIVO-1000R-128TB",
    "role": "Compute & Storage",
    "category": "servers",
    "serverType": "nvr_vms",
    "applianceSeries": "Husky IVO 1000R",
    "isHusky": true,
    "isMilestoneHusky": true,
    "rackUnits": 2,
    "formFactor": "2U Rackmount",
    "cpu": "Intel Xeon Silver 4410Y (12 Cores / 24 Threads, 30MB Cache)",
    "ramGb": 32,
    "osDrive": "2x 240GB NVMe M.2 RAID-1 (Dell BOSS-N1)",
    "storageBays": "8x 3.5\" Hot-Plug Enterprise 24/7 Bays (32TB / 64TB / 96TB / 128TB Raw)",
    "driveBayCount": 8,
    "maxDriveSizeTb": 16,
    "raidSupport": "Hardware RAID 0, 1, 5, 6, 10 (Dell PERC H755)",
    "usableStorageTb": 96,
    "rawStorageTb": 128,
    "maxStorageTb": 128,
    "maxThroughputMbps": 1080,
    "maxIngestBandwidthMbps": 1080,
    "maxCameras": 150,
    "maxCameraChannels": 150,
    "ports": 6,
    "portSpeed": "1G",
    "portFormFactorSummary": "6x 1GbE RJ45 (Optional 2x 10GbE RJ45/SFP+) + 1x 1GbE iDRAC9 Enterprise",
    "portsBreakdown": {
      "rj45_1g": 6,
      "rj45_2_5g": 0,
      "rj45_10g": 0,
      "sfp_plus_10g": 0,
      "sfp28_25g": 0
    },
    "dualPsu": true,
    "psuWattage": 800,
    "baseWatts": 290,
    "maxPowerWatts": 800,
    "heatOutputBtu": 3000,
    "depthInches": 26.6,
    "weightLbs": 63.1,
    "mounting": "19\" Rackmount (2U — Sliding Rails Included)",
    "warranty": "5-Year Full System Warranty (incl. HDDs) with Next Business Day Onsite Support",
    "msrp": 15900,
    "hostedRoles": [
      "Enterprise XProtect Recording Server",
      "XProtect Failover Recording Server",
      "XProtect Management Server"
    ],
    "supportedVms": [
      "Milestone XProtect Professional+",
      "Milestone XProtect Expert",
      "Milestone XProtect Corporate"
    ],
    "buildOptions": {
      "storageCapacitiesTb": [
        32,
        64,
        96,
        128
      ],
      "raidOptions": [
        "RAID 6 (Dell PERC H755 — Up to 96TB Usable)",
        "RAID 5 (Dell PERC H755 — Up to 112TB Usable)",
        "RAID 10 (Dell PERC H755 — Up to 64TB Usable)"
      ],
      "cpuOptions": [
        "Intel Xeon Silver 4410Y (12C/24T)"
      ],
      "ramOptionsGb": [
        32,
        64
      ],
      "nicOptions": [
        "6x 1GbE RJ45 (Standard)",
        "2x 10GbE RJ45 + 6x 1GbE RJ45",
        "2x 10GbE SFP+ + 6x 1GbE RJ45"
      ],
      "gpuOptions": [
        "None (Standard)",
        "NVIDIA T1000 8GB (Hardware-Accelerated VMD in XProtect Expert/Corporate)"
      ]
    },
    "compatibleAccessories": [
      {
        "sku": "HEMS-1000R-5Y-KYHD",
        "name": "Husky Extended Maintenance Service — Keep Your Hard Drive for 1000R (5-Year)",
        "msrp": 650,
        "category": "Warranty / KYHD"
      },
      {
        "sku": "HIVO-NIC-2X10GBT",
        "name": "Dual-Port 10GbE RJ45 PCIe Network Adapter Upgrade",
        "msrp": 650,
        "category": "Network Adapter"
      },
      {
        "sku": "HIVO-NIC-2X10GSFP",
        "name": "Dual-Port 10GbE SFP+ PCIe Network Adapter Upgrade",
        "msrp": 690,
        "category": "Network Adapter"
      },
      {
        "sku": "HIVO-GPU-T1000",
        "name": "NVIDIA T1000 8GB GPU Kit for Hardware-Accelerated Server VMD",
        "msrp": 590,
        "category": "GPU Acceleration"
      },
      {
        "sku": "HUSKY-RAILS-2U",
        "name": "Milestone Husky 2U Heavy-Duty Sliding Rackmount Rail Kit (Spare / Replacement)",
        "msrp": 195,
        "category": "Mounting Hardware",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HUSKY-BEZEL-2U",
        "name": "Milestone Husky 2U Locking Security Front Bezel",
        "msrp": 175,
        "category": "Security Bezel",
        "vendor": "Milestone Systems"
      }
    ],
    "keyFeatures": [
      "Enterprise 2U rackmount appliance (Dell PowerEdge R760xs base) rated for up to 1,080 Mbps recording throughput and 150 channels",
      "8x 3.5\" hot-plug bays with Dell PERC H755 hardware RAID (32TB, 64TB, 96TB, or 128TB raw / 112TB RAID-5 / 96TB RAID-6)",
      "Intel Xeon Silver 4410Y 12-Core CPU, 32GB DDR5 ECC RAM, 2x NVMe RAID-1 OS SSDs, Dual Redundant 800W Platinum PSUs, and 5-Year NBD Warranty"
    ],
    "datasheetPath": "Datasheets/Milestone/7_Husky IVO 1000R Specification Sheet.pdf",
    "image": "assets/images/products/dell_poweredge_r760.webp"
  },
  {
    "id": "milestone-husky-ivo-1800r-192tb",
    "vendor": "Milestone Systems",
    "model": "Milestone Husky IVO 1800R 2U High-Density NVR Appliance (48TB–192TB Raw / 12-Bay)",
    "sku": "HIVO-1800R-192TB",
    "role": "Compute & Storage",
    "category": "servers",
    "serverType": "nvr_vms",
    "applianceSeries": "Husky IVO 1800R",
    "isHusky": true,
    "isMilestoneHusky": true,
    "rackUnits": 2,
    "formFactor": "2U High-Density Rackmount",
    "cpu": "Intel Xeon Silver 4410Y (12 Cores / 24 Threads, 30MB Cache)",
    "ramGb": 32,
    "osDrive": "2x 480GB NVMe M.2 RAID-1 (Dell BOSS-N1)",
    "storageBays": "12x or 24x 3.5\" Hot-Plug Bays (48TB / 96TB / 144TB / 192TB / 288TB / 384TB Raw)",
    "driveBayCount": 12,
    "maxDriveSizeTb": 16,
    "raidSupport": "Hardware RAID 0, 1, 5, 6, 10, 50, 60 (Dell PERC H965i)",
    "usableStorageTb": 160,
    "rawStorageTb": 192,
    "maxStorageTb": 384,
    "maxThroughputMbps": 1800,
    "maxIngestBandwidthMbps": 1800,
    "maxCameras": 250,
    "maxCameraChannels": 250,
    "ports": 4,
    "portSpeed": "10G",
    "portFormFactorSummary": "2x 10GbE RJ45/SFP+ + 2x 1GbE RJ45 + 1x 1GbE iDRAC9 Enterprise",
    "portsBreakdown": {
      "rj45_1g": 2,
      "rj45_2_5g": 0,
      "rj45_10g": 2,
      "sfp_plus_10g": 0,
      "sfp28_25g": 0
    },
    "dualPsu": true,
    "psuWattage": 1100,
    "baseWatts": 420,
    "maxPowerWatts": 1100,
    "heatOutputBtu": 4125,
    "depthInches": 34.4,
    "weightLbs": 102,
    "mounting": "19\" Rackmount (2U — Sliding Rails Included)",
    "warranty": "5-Year Full System Warranty (incl. HDDs) with Next Business Day Onsite Support",
    "msrp": 23800,
    "hostedRoles": [
      "High-Capacity XProtect Recording Server",
      "XProtect Failover Recording Server",
      "Multi-Stage Archive Server"
    ],
    "supportedVms": [
      "Milestone XProtect Professional+",
      "Milestone XProtect Expert",
      "Milestone XProtect Corporate"
    ],
    "buildOptions": {
      "storageCapacitiesTb": [
        48,
        96,
        144,
        192
      ],
      "raidOptions": [
        "RAID 6 (Dell PERC H965i — 160TB Usable @ 192TB Raw)",
        "RAID 5 (Dell PERC H965i — 176TB Usable @ 192TB Raw)",
        "RAID 60 (Dell PERC H965i)",
        "RAID 10 (Dell PERC H965i)"
      ],
      "cpuOptions": [
        "Intel Xeon Silver 4410Y (12C/24T)"
      ],
      "ramOptionsGb": [
        32,
        64
      ],
      "nicOptions": [
        "2x 10GbE RJ45 + 2x 1GbE RJ45 (Standard)",
        "2x 10GbE SFP+ + 2x 1GbE RJ45"
      ],
      "gpuOptions": [
        "None (Standard)",
        "NVIDIA T1000 8GB (Hardware-Accelerated VMD in XProtect Expert/Corporate)"
      ]
    },
    "compatibleAccessories": [
      {
        "sku": "HEMS-1800R-5Y-KYHD",
        "name": "Husky Extended Maintenance Service — Keep Your Hard Drive for 1800R (5-Year)",
        "msrp": 950,
        "category": "Warranty / KYHD"
      },
      {
        "sku": "HIVO-NIC-2X10GSFP",
        "name": "Dual-Port 10GbE SFP+ Optical Network Option",
        "msrp": 690,
        "category": "Network Adapter"
      },
      {
        "sku": "HIVO-GPU-T1000",
        "name": "NVIDIA T1000 8GB GPU Kit for Hardware-Accelerated Server VMD",
        "msrp": 590,
        "category": "GPU Acceleration"
      },
      {
        "sku": "HUSKY-RAILS-2U",
        "name": "Milestone Husky 2U Heavy-Duty Sliding Rackmount Rail Kit (Spare / Replacement)",
        "msrp": 195,
        "category": "Mounting Hardware",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HUSKY-BEZEL-2U",
        "name": "Milestone Husky 2U Locking Security Front Bezel",
        "msrp": 175,
        "category": "Security Bezel",
        "vendor": "Milestone Systems"
      }
    ],
    "keyFeatures": [
      "Flagship 2U XProtect recording server (Dell PowerEdge R760xd2 base) delivering 1,800 Mbps recording throughput and up to 250 channels",
      "12x 16TB enterprise drives (48TB, 96TB, 144TB, or 192TB raw / 160TB RAID-6 usable) managed by Dell PERC H965i hardware RAID controller",
      "Dual 10GbE RJ45/SFP+ + Dual 1GbE RJ45 network interfaces, 2x 480GB NVMe RAID-1 OS drives, and Dual Redundant 1100W Titanium PSUs"
    ],
    "datasheetPath": "Datasheets/Milestone/8_Husky IVO 1800R Specification Sheet.pdf",
    "image": "assets/images/products/dell_poweredge_r760.webp"
  },
  {
    "id": "milestone-husky-ivo-1800r-384tb",
    "vendor": "Milestone Systems",
    "model": "Milestone Husky IVO 1800R 2U Max-Capacity NVR Appliance (288TB–384TB Raw / 24-Bay)",
    "sku": "HIVO-1800R-384TB",
    "role": "Compute & Storage",
    "category": "servers",
    "serverType": "nvr_vms",
    "applianceSeries": "Husky IVO 1800R",
    "isHusky": true,
    "isMilestoneHusky": true,
    "rackUnits": 2,
    "formFactor": "2U 24-Bay High-Density Rackmount",
    "cpu": "Intel Xeon Silver 4410Y (12 Cores / 24 Threads, 30MB Cache)",
    "ramGb": 32,
    "osDrive": "2x 480GB NVMe M.2 RAID-1 (Dell BOSS-N1)",
    "storageBays": "24x 3.5\" Hot-Plug Enterprise 24/7 Bays (288TB / 384TB Raw)",
    "driveBayCount": 24,
    "maxDriveSizeTb": 16,
    "raidSupport": "Hardware RAID 0, 1, 5, 6, 10, 50, 60 (Dell PERC H965i)",
    "usableStorageTb": 352,
    "rawStorageTb": 384,
    "maxStorageTb": 384,
    "maxThroughputMbps": 1800,
    "maxIngestBandwidthMbps": 1800,
    "maxCameras": 250,
    "maxCameraChannels": 250,
    "ports": 4,
    "portSpeed": "10G",
    "portFormFactorSummary": "2x 10GbE RJ45/SFP+ + 2x 1GbE RJ45 + 1x 1GbE iDRAC9 Enterprise",
    "portsBreakdown": {
      "rj45_1g": 2,
      "rj45_2_5g": 0,
      "rj45_10g": 2,
      "sfp_plus_10g": 0,
      "sfp28_25g": 0
    },
    "dualPsu": true,
    "psuWattage": 1100,
    "baseWatts": 480,
    "maxPowerWatts": 1100,
    "heatOutputBtu": 4125,
    "depthInches": 34.4,
    "weightLbs": 102,
    "mounting": "19\" Rackmount (2U — Sliding Rails Included)",
    "warranty": "5-Year Full System Warranty (incl. HDDs) with Next Business Day Onsite Support",
    "msrp": 34900,
    "hostedRoles": [
      "Ultra-Dense XProtect Recording Server",
      "XProtect Failover Recording Server",
      "Long-Retention Archive Server"
    ],
    "supportedVms": [
      "Milestone XProtect Professional+",
      "Milestone XProtect Expert",
      "Milestone XProtect Corporate"
    ],
    "buildOptions": {
      "storageCapacitiesTb": [
        288,
        384
      ],
      "raidOptions": [
        "RAID 6 (Dell PERC H965i — 352TB Usable @ 384TB Raw)",
        "RAID 60 (Dell PERC H965i — 320TB Usable @ 384TB Raw)",
        "RAID 50 (Dell PERC H965i — 352TB Usable @ 384TB Raw)"
      ],
      "cpuOptions": [
        "Intel Xeon Silver 4410Y (12C/24T)"
      ],
      "ramOptionsGb": [
        32,
        64
      ],
      "nicOptions": [
        "2x 10GbE RJ45 + 2x 1GbE RJ45 (Standard)",
        "2x 10GbE SFP+ + 2x 1GbE RJ45"
      ],
      "gpuOptions": [
        "None (Standard)",
        "NVIDIA T1000 8GB (Hardware-Accelerated VMD in XProtect Expert/Corporate)"
      ]
    },
    "compatibleAccessories": [
      {
        "sku": "HEMS-1800R-5Y-KYHD",
        "name": "Husky Extended Maintenance Service — Keep Your Hard Drive for 1800R (5-Year)",
        "msrp": 950,
        "category": "Warranty / KYHD"
      },
      {
        "sku": "HIVO-NIC-2X10GSFP",
        "name": "Dual-Port 10GbE SFP+ Optical Network Option",
        "msrp": 690,
        "category": "Network Adapter"
      },
      {
        "sku": "HIVO-GPU-T1000",
        "name": "NVIDIA T1000 8GB GPU Kit for Hardware-Accelerated Server VMD",
        "msrp": 590,
        "category": "GPU Acceleration"
      },
      {
        "sku": "HUSKY-RAILS-2U",
        "name": "Milestone Husky 2U Heavy-Duty Sliding Rackmount Rail Kit (Spare / Replacement)",
        "msrp": 195,
        "category": "Mounting Hardware",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HUSKY-BEZEL-2U",
        "name": "Milestone Husky 2U Locking Security Front Bezel",
        "msrp": 175,
        "category": "Security Bezel",
        "vendor": "Milestone Systems"
      }
    ],
    "keyFeatures": [
      "Maximum-density 24-bay 2U Husky IVO 1800R populated with 24x 12TB (288TB) or 24x 16TB drives (384TB raw / 352TB RAID-6 / 320TB RAID-60)",
      "Sustains 1,800 Mbps recording throughput across up to 250 channels with Dual 10GbE + Dual 1GbE NICs",
      "Dell PERC H965i hardware RAID, 2x 480GB NVMe RAID-1 OS array, iDRAC9 Enterprise, and Dual 1100W Titanium PSUs"
    ],
    "datasheetPath": "Datasheets/Milestone/8_Husky IVO 1800R Specification Sheet.pdf",
    "image": "assets/images/products/dell_poweredge_r760.webp"
  },
  {
    "id": "milestone-husky-gw-gwd-2tb",
    "vendor": "Milestone Systems",
    "model": "Milestone Husky GW GWD Desktop Cloud Storage Gateway (2TB Buffer / 35 Ch)",
    "sku": "HGWD-2TB",
    "role": "Compute & Storage",
    "category": "servers",
    "serverType": "cloud_gateway",
    "applianceSeries": "Husky GW GWD",
    "isHusky": true,
    "isMilestoneHusky": true,
    "isCloudGateway": true,
    "rackUnits": 0,
    "formFactor": "Desktop Small Form Factor (0U)",
    "cpu": "Intel Core i3-12100",
    "ramGb": 8,
    "osDrive": "1x 256GB Boot SSD (Ubuntu Linux)",
    "storageBays": "1x 2TB 3.5\" HDD (7-Day Local Cloud Buffer)",
    "driveBayCount": 1,
    "maxDriveSizeTb": 2,
    "raidSupport": "Single Drive",
    "usableStorageTb": 2,
    "rawStorageTb": 2,
    "maxStorageTb": 2,
    "maxThroughputMbps": 90,
    "maxIngestBandwidthMbps": 90,
    "maxCameras": 35,
    "maxCameraChannels": 35,
    "ports": 2,
    "portSpeed": "2.5G",
    "portFormFactorSummary": "1x 2.5GbE RJ45 + 1x 1GbE RJ45",
    "portsBreakdown": {
      "rj45_1g": 1,
      "rj45_2_5g": 1,
      "rj45_10g": 0,
      "sfp_plus_10g": 0,
      "sfp28_25g": 0
    },
    "dualPsu": false,
    "psuWattage": 300,
    "baseWatts": 85,
    "maxPowerWatts": 300,
    "heatOutputBtu": 1024,
    "depthInches": 11.5,
    "weightLbs": 12.4,
    "mounting": "Desktop (0U)",
    "warranty": "5-Year Full System NBD Onsite Warranty",
    "msrp": 1650,
    "hostedRoles": [
      "Arcules Cloud Gateway",
      "Hybrid XProtect Cloud Connector"
    ],
    "supportedVms": [
      "Milestone Arcules VSaaS",
      "Milestone XProtect Hybrid"
    ],
    "keyFeatures": [
      "Turnkey Ubuntu Linux desktop cloud gateway for Milestone Arcules supporting up to 35 channels (90 Mbps) with 7-day local backup buffer",
      "Intel Core i3-12100, 8GB DDR4 RAM, 256GB boot SSD, 2TB buffer HDD, and 5-year Next Business Day onsite warranty"
    ],
    "datasheetPath": "Datasheets/Milestone/Specification Sheet Husky GW GWD GWDE.pdf",
    "image": "assets/images/products/bcdvideo_bcd104_1u.webp",
    "compatibleAccessories": [
      {
        "sku": "HEMS-GWD-5Y-KYHD",
        "name": "Husky Extended Maintenance Service — Keep Your Hard Drive for Husky GW Desktop (5-Year)",
        "msrp": 125,
        "category": "Warranty / KYHD",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HGW-SFF-WALLMNT",
        "name": "Milestone Husky GW Desktop SFF Wall / Under-Desk Mounting Bracket",
        "msrp": 85,
        "category": "Mounting Hardware",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HUSKY-ACC-DP-HDMI",
        "name": "Milestone Husky Active DisplayPort 1.4 to HDMI 2.0 4K Adapter",
        "msrp": 45,
        "category": "Display Adapter",
        "vendor": "Milestone Systems"
      }
    ]
  },
  {
    "id": "milestone-husky-gw-gwde-8tb",
    "vendor": "Milestone Systems",
    "model": "Milestone Husky GW GWDE Desktop Edge Storage Gateway (8TB Local / 30 Ch)",
    "sku": "HGWDE-8TB",
    "role": "Compute & Storage",
    "category": "servers",
    "serverType": "cloud_gateway",
    "applianceSeries": "Husky GW GWDE",
    "isHusky": true,
    "isMilestoneHusky": true,
    "isCloudGateway": true,
    "rackUnits": 0,
    "formFactor": "Desktop Small Form Factor (0U)",
    "cpu": "Intel Core i3-12100",
    "ramGb": 8,
    "osDrive": "1x 256GB Boot SSD (Ubuntu Linux)",
    "storageBays": "1x 8TB 3.5\" HDD (30-Day Local Edge Retention)",
    "driveBayCount": 1,
    "maxDriveSizeTb": 8,
    "raidSupport": "Single Drive",
    "usableStorageTb": 8,
    "rawStorageTb": 8,
    "maxStorageTb": 8,
    "maxThroughputMbps": 70,
    "maxIngestBandwidthMbps": 70,
    "maxCameras": 30,
    "maxCameraChannels": 30,
    "ports": 2,
    "portSpeed": "2.5G",
    "portFormFactorSummary": "1x 2.5GbE RJ45 + 1x 1GbE RJ45",
    "portsBreakdown": {
      "rj45_1g": 1,
      "rj45_2_5g": 1,
      "rj45_10g": 0,
      "sfp_plus_10g": 0,
      "sfp28_25g": 0
    },
    "dualPsu": false,
    "psuWattage": 300,
    "baseWatts": 85,
    "maxPowerWatts": 300,
    "heatOutputBtu": 1024,
    "depthInches": 11.5,
    "weightLbs": 12.4,
    "mounting": "Desktop (0U)",
    "warranty": "5-Year Full System NBD Onsite Warranty",
    "msrp": 1990,
    "hostedRoles": [
      "Arcules Edge Storage Gateway",
      "Hybrid XProtect Cloud Connector"
    ],
    "supportedVms": [
      "Milestone Arcules VSaaS",
      "Milestone XProtect Hybrid"
    ],
    "keyFeatures": [
      "Desktop edge-storage gateway for Milestone Arcules supporting up to 30 channels (70 Mbps) with 30-day local 8TB retention",
      "Cloud-managed VSaaS operation with local LAN video retention and 5-year Next Business Day onsite warranty"
    ],
    "datasheetPath": "Datasheets/Milestone/Specification Sheet Husky GW GWD GWDE.pdf",
    "image": "assets/images/products/bcdvideo_bcd104_1u.webp",
    "compatibleAccessories": [
      {
        "sku": "HEMS-GWD-5Y-KYHD",
        "name": "Husky Extended Maintenance Service — Keep Your Hard Drive for Husky GW Desktop (5-Year)",
        "msrp": 125,
        "category": "Warranty / KYHD",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HGW-SFF-WALLMNT",
        "name": "Milestone Husky GW Desktop SFF Wall / Under-Desk Mounting Bracket",
        "msrp": 85,
        "category": "Mounting Hardware",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HUSKY-ACC-DP-HDMI",
        "name": "Milestone Husky Active DisplayPort 1.4 to HDMI 2.0 4K Adapter",
        "msrp": 45,
        "category": "Display Adapter",
        "vendor": "Milestone Systems"
      }
    ]
  },
  {
    "id": "milestone-husky-gw-gwr-16tb",
    "vendor": "Milestone Systems",
    "model": "Milestone Husky GW GWR 1U Rack Cloud Storage Gateway (16TB RAID-10 / 90 Ch)",
    "sku": "HGWR-16TB",
    "role": "Compute & Storage",
    "category": "servers",
    "serverType": "cloud_gateway",
    "applianceSeries": "Husky GW GWR",
    "isHusky": true,
    "isMilestoneHusky": true,
    "isCloudGateway": true,
    "rackUnits": 1,
    "formFactor": "1U Rackmount",
    "cpu": "Intel Xeon E-2434",
    "ramGb": 32,
    "osDrive": "2x 480GB RAID-1 Boot SSDs (Ubuntu Linux)",
    "storageBays": "4x 8TB 3.5\" HDDs (32TB Raw / 16TB Usable RAID 10)",
    "driveBayCount": 4,
    "maxDriveSizeTb": 8,
    "raidSupport": "RAID 10",
    "usableStorageTb": 16,
    "rawStorageTb": 32,
    "maxStorageTb": 32,
    "maxThroughputMbps": 186,
    "maxIngestBandwidthMbps": 186,
    "maxCameras": 90,
    "maxCameraChannels": 90,
    "ports": 2,
    "portSpeed": "1G",
    "portFormFactorSummary": "2x 1GbE RJ45 + 1x 1GbE iDRAC",
    "portsBreakdown": {
      "rj45_1g": 2,
      "rj45_2_5g": 0,
      "rj45_10g": 0,
      "sfp_plus_10g": 0,
      "sfp28_25g": 0
    },
    "dualPsu": true,
    "psuWattage": 600,
    "baseWatts": 210,
    "maxPowerWatts": 600,
    "heatOutputBtu": 2047,
    "depthInches": 22.2,
    "weightLbs": 29.2,
    "mounting": "19\" Rackmount (1U)",
    "warranty": "5-Year Full System NBD Onsite Warranty",
    "msrp": 6450,
    "hostedRoles": [
      "Arcules 1U Cloud Gateway",
      "Enterprise Hybrid Cloud Bridge"
    ],
    "supportedVms": [
      "Milestone Arcules VSaaS",
      "Milestone XProtect Hybrid"
    ],
    "keyFeatures": [
      "1U rackmount cloud gateway supporting up to 90 channels (186 Mbps) with 16TB RAID-10 local 7-day backup buffer",
      "Intel Xeon E-2434, 32GB RAM, 2x 480GB RAID-1 OS drives, iDRAC remote management, and Dual Redundant 600W PSUs"
    ],
    "datasheetPath": "Datasheets/Milestone/Specification Sheet Husky GW GWR GWRE.pdf",
    "image": "assets/images/products/bcdvideo_bcd104_1u.webp",
    "compatibleAccessories": [
      {
        "sku": "HEMS-GWR-5Y-KYHD",
        "name": "Husky Extended Maintenance Service — Keep Your Hard Drive for Husky GW 1U Rack (5-Year)",
        "msrp": 325,
        "category": "Warranty / KYHD",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HUSKY-RAILS-1U",
        "name": "Milestone Husky 1U Sliding Rackmount Rail Kit",
        "msrp": 165,
        "category": "Mounting Hardware",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HUSKY-IDRAC9-ENT",
        "name": "Milestone Husky iDRAC9 Enterprise Out-of-Band Management License",
        "msrp": 295,
        "category": "Out-of-Band Mgmt",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HUSKY-BEZEL-1U",
        "name": "Milestone Husky 1U Locking Security Front Bezel",
        "msrp": 145,
        "category": "Security Bezel",
        "vendor": "Milestone Systems"
      }
    ]
  },
  {
    "id": "milestone-husky-gw-gwre-32tb",
    "vendor": "Milestone Systems",
    "model": "Milestone Husky GW GWRE 1U Rack Edge Storage Gateway (32TB RAID-10 / 90 Ch)",
    "sku": "HGWRE-32TB",
    "role": "Compute & Storage",
    "category": "servers",
    "serverType": "cloud_gateway",
    "applianceSeries": "Husky GW GWRE",
    "isHusky": true,
    "isMilestoneHusky": true,
    "isCloudGateway": true,
    "rackUnits": 1,
    "formFactor": "1U Rackmount",
    "cpu": "Intel Xeon E-2434",
    "ramGb": 32,
    "osDrive": "2x 480GB RAID-1 Boot SSDs (Ubuntu Linux)",
    "storageBays": "4x 16TB 3.5\" HDDs (64TB Raw / 32TB Usable RAID 10)",
    "driveBayCount": 4,
    "maxDriveSizeTb": 16,
    "raidSupport": "RAID 10",
    "usableStorageTb": 32,
    "rawStorageTb": 64,
    "maxStorageTb": 64,
    "maxThroughputMbps": 120,
    "maxIngestBandwidthMbps": 120,
    "maxCameras": 90,
    "maxCameraChannels": 90,
    "ports": 2,
    "portSpeed": "1G",
    "portFormFactorSummary": "2x 1GbE RJ45 + 1x 1GbE iDRAC",
    "portsBreakdown": {
      "rj45_1g": 2,
      "rj45_2_5g": 0,
      "rj45_10g": 0,
      "sfp_plus_10g": 0,
      "sfp28_25g": 0
    },
    "dualPsu": true,
    "psuWattage": 600,
    "baseWatts": 220,
    "maxPowerWatts": 600,
    "heatOutputBtu": 2047,
    "depthInches": 22.2,
    "weightLbs": 29.2,
    "mounting": "19\" Rackmount (1U)",
    "warranty": "5-Year Full System NBD Onsite Warranty",
    "msrp": 8250,
    "hostedRoles": [
      "Arcules 1U Edge Storage Gateway",
      "Enterprise Hybrid Cloud Bridge"
    ],
    "supportedVms": [
      "Milestone Arcules VSaaS",
      "Milestone XProtect Hybrid"
    ],
    "keyFeatures": [
      "1U rackmount edge-storage gateway supporting up to 90 channels (120 Mbps) with 32TB RAID-10 local 30-day retention",
      "Intel Xeon E-2434, 32GB RAM, 2x 480GB RAID-1 OS drives, iDRAC, and Dual Redundant 600W PSUs"
    ],
    "datasheetPath": "Datasheets/Milestone/Specification Sheet Husky GW GWR GWRE.pdf",
    "image": "assets/images/products/bcdvideo_bcd104_1u.webp",
    "compatibleAccessories": [
      {
        "sku": "HEMS-GWR-5Y-KYHD",
        "name": "Husky Extended Maintenance Service — Keep Your Hard Drive for Husky GW 1U Rack (5-Year)",
        "msrp": 325,
        "category": "Warranty / KYHD",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HUSKY-RAILS-1U",
        "name": "Milestone Husky 1U Sliding Rackmount Rail Kit",
        "msrp": 165,
        "category": "Mounting Hardware",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HUSKY-IDRAC9-ENT",
        "name": "Milestone Husky iDRAC9 Enterprise Out-of-Band Management License",
        "msrp": 295,
        "category": "Out-of-Band Mgmt",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HUSKY-BEZEL-1U",
        "name": "Milestone Husky 1U Locking Security Front Bezel",
        "msrp": 145,
        "category": "Security Bezel",
        "vendor": "Milestone Systems"
      }
    ]
  },
  {
    "id": "milestone-husky-xa-20t",
    "vendor": "Milestone Systems",
    "model": "Milestone Husky XA 20T Tower BriefCam Video Analytics Server (Windows • 8TB • 20 Ch)",
    "sku": "HXA20T-8TB-G1WS",
    "role": "Compute & Storage",
    "category": "servers",
    "serverType": "analytics_gpu",
    "applianceSeries": "Husky XA 20T",
    "isHusky": true,
    "isMilestoneHusky": true,
    "rackUnits": 0,
    "formFactor": "Tower Analytics Server (0U)",
    "cpu": "Intel Core i9-12900",
    "ramGb": 128,
    "gpu": "1x NVIDIA RTX 4000 Ada",
    "osDrive": "1x 512GB NVMe Boot SSD (Windows 11 IoT Enterprise LTSC)",
    "storageBays": "1x 8TB 3.5\" HDD + 512GB Boot SSD",
    "driveBayCount": 1,
    "maxDriveSizeTb": 8,
    "raidSupport": "Single Drive",
    "usableStorageTb": 8,
    "rawStorageTb": 8,
    "maxStorageTb": 8,
    "maxThroughputMbps": 200,
    "maxCameras": 20,
    "maxCameraChannels": 20,
    "ports": 2,
    "portSpeed": "2.5G",
    "portFormFactorSummary": "1x 2.5GbE RJ45 + 1x 1GbE RJ45",
    "portsBreakdown": {
      "rj45_1g": 1,
      "rj45_2_5g": 1,
      "rj45_10g": 0,
      "sfp_plus_10g": 0,
      "sfp28_25g": 0
    },
    "dualPsu": false,
    "psuWattage": 500,
    "baseWatts": 240,
    "maxPowerWatts": 500,
    "heatOutputBtu": 1706,
    "depthInches": 11.84,
    "weightLbs": 15.87,
    "mounting": "Tower (0U)",
    "warranty": "5-Year Full System NBD Onsite Warranty",
    "msrp": 9450,
    "hostedRoles": [
      "BriefCam Video Analytics Server (Up to 20 Real-Time 1080p Ch)",
      "XProtect Rapid REVIEW Engine"
    ],
    "supportedVms": [
      "Milestone XProtect + BriefCam"
    ],
    "buildOptions": {
      "storageCapacitiesTb": [
        0,
        8
      ],
      "osOptions": [
        "Windows 11 IoT Enterprise LTSC (HXA20T-8TB-G1WS — 128GB RAM, 8TB Storage)",
        "Linux Ubuntu 22.04 OX6 (HXA20T-0TB-G1LX — 64GB RAM, 0TB Storage)"
      ]
    },
    "keyFeatures": [
      "Turnkey tower AI video analytics appliance optimized for BriefCam OX5 (up to 20 real-time 1080p channels)",
      "Intel Core i9-12900, 128GB RAM, NVIDIA RTX 4000 Ada GPU, Windows 11 IoT Enterprise LTSC, and 8TB storage"
    ],
    "datasheetPath": "Datasheets/Milestone/Specification Sheet Husky XA 20T.pdf",
    "image": "assets/images/products/bcdvideo_bcd104_1u.webp",
    "compatibleAccessories": [
      {
        "sku": "HEMS-XA20T-5Y-KYHD",
        "name": "Husky Extended Maintenance Service — Keep Your Hard Drive for Husky XA 20T (5-Year)",
        "msrp": 250,
        "category": "Warranty / KYHD",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HUSKY-ACC-DP-HDMI",
        "name": "Milestone Husky Active DisplayPort 1.4 to HDMI 2.0 4K Adapter",
        "msrp": 45,
        "category": "Display Adapter",
        "vendor": "Milestone Systems"
      }
    ]
  },
  {
    "id": "milestone-husky-xa-20t-lx",
    "vendor": "Milestone Systems",
    "model": "Milestone Husky XA 20T Tower BriefCam OX6 Analytics Server (Linux • 0TB • 20 Ch)",
    "sku": "HXA20T-0TB-G1LX",
    "role": "Compute & Storage",
    "category": "servers",
    "serverType": "analytics_gpu",
    "applianceSeries": "Husky XA 20T",
    "isHusky": true,
    "isMilestoneHusky": true,
    "rackUnits": 0,
    "formFactor": "Tower Analytics Server (0U)",
    "cpu": "Intel Core i9-12900",
    "ramGb": 64,
    "gpu": "1x NVIDIA RTX 4000 Ada",
    "osDrive": "1x 512GB NVMe Boot SSD (Ubuntu Linux 22.04 OX6)",
    "storageBays": "512GB Boot SSD (0TB Video Storage — OX6 Processing Node)",
    "driveBayCount": 0,
    "maxDriveSizeTb": 0,
    "raidSupport": "OS SSD",
    "usableStorageTb": 0.5,
    "rawStorageTb": 0.5,
    "maxStorageTb": 8,
    "maxThroughputMbps": 200,
    "maxCameras": 20,
    "maxCameraChannels": 20,
    "ports": 2,
    "portSpeed": "2.5G",
    "portFormFactorSummary": "1x 2.5GbE RJ45 + 1x 1GbE RJ45",
    "portsBreakdown": {
      "rj45_1g": 1,
      "rj45_2_5g": 1,
      "rj45_10g": 0,
      "sfp_plus_10g": 0,
      "sfp28_25g": 0
    },
    "dualPsu": false,
    "psuWattage": 500,
    "baseWatts": 225,
    "maxPowerWatts": 500,
    "heatOutputBtu": 1706,
    "depthInches": 11.84,
    "weightLbs": 15.87,
    "mounting": "Tower (0U)",
    "warranty": "5-Year Full System NBD Onsite Warranty",
    "msrp": 8850,
    "hostedRoles": [
      "BriefCam OX6 Linux Processing Server (Up to 20 Real-Time 1080p Ch)"
    ],
    "supportedVms": [
      "Milestone XProtect + BriefCam OX6"
    ],
    "keyFeatures": [
      "Dedicated Linux Ubuntu 22.04 (OX6) tower BriefCam processing node (HXA20T-0TB-G1LX) for up to 20 real-time 1080p channels",
      "Intel Core i9-12900, 64GB RAM, NVIDIA RTX 4000 Ada GPU, and 512GB NVMe boot SSD"
    ],
    "datasheetPath": "Datasheets/Milestone/Specification Sheet Husky XA 20T.pdf",
    "image": "assets/images/products/bcdvideo_bcd104_1u.webp",
    "compatibleAccessories": [
      {
        "sku": "HEMS-XA20T-5Y-KYHD",
        "name": "Husky Extended Maintenance Service — Keep Your Hard Drive for Husky XA 20T (5-Year)",
        "msrp": 250,
        "category": "Warranty / KYHD",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HUSKY-ACC-DP-HDMI",
        "name": "Milestone Husky Active DisplayPort 1.4 to HDMI 2.0 4K Adapter",
        "msrp": 45,
        "category": "Display Adapter",
        "vendor": "Milestone Systems"
      }
    ]
  },
  {
    "id": "milestone-husky-xa-20r",
    "vendor": "Milestone Systems",
    "model": "Milestone Husky XA 20R 1U Rackmount BriefCam Video Analytics Server (Windows • 8TB • 20 Ch)",
    "sku": "HXA20R-8TB-G1WS",
    "role": "Compute & Storage",
    "category": "servers",
    "serverType": "analytics_gpu",
    "applianceSeries": "Husky XA 20R",
    "isHusky": true,
    "isMilestoneHusky": true,
    "rackUnits": 1,
    "formFactor": "1U Rackmount",
    "cpu": "Intel Xeon E-2488 (8 Cores / 16 Threads)",
    "ramGb": 128,
    "gpu": "1x NVIDIA RTX A1000",
    "osDrive": "2x 960GB RAID-1 Boot SSDs (Windows Server 2022)",
    "storageBays": "1x 8TB 3.5\" HDD + 2x 960GB RAID-1 Boot SSDs",
    "driveBayCount": 1,
    "maxDriveSizeTb": 8,
    "raidSupport": "RAID 1 (Boot)",
    "usableStorageTb": 8,
    "rawStorageTb": 8,
    "maxStorageTb": 8,
    "maxThroughputMbps": 200,
    "maxCameras": 20,
    "maxCameraChannels": 20,
    "ports": 2,
    "portSpeed": "1G",
    "portFormFactorSummary": "2x 1GbE RJ45 + 1x 1GbE iDRAC",
    "portsBreakdown": {
      "rj45_1g": 2,
      "rj45_2_5g": 0,
      "rj45_10g": 0,
      "sfp_plus_10g": 0,
      "sfp28_25g": 0
    },
    "dualPsu": true,
    "psuWattage": 600,
    "baseWatts": 260,
    "maxPowerWatts": 600,
    "heatOutputBtu": 2250,
    "depthInches": 22.2,
    "weightLbs": 29.8,
    "mounting": "19\" Rackmount (1U)",
    "warranty": "5-Year Full System NBD Onsite Warranty",
    "msrp": 11250,
    "hostedRoles": [
      "BriefCam 1U Analytics Server (Up to 20 Real-Time 1080p Ch)",
      "XProtect Rapid REVIEW Engine"
    ],
    "supportedVms": [
      "Milestone XProtect + BriefCam"
    ],
    "buildOptions": {
      "storageCapacitiesTb": [
        8
      ],
      "osOptions": [
        "Windows Server 2022 (HXA20R-8TB-G1WS)",
        "Linux Ubuntu 22.04 OX6 (HXA20R-8TB-G1LX)"
      ]
    },
    "keyFeatures": [
      "1U rackmount BriefCam AI analytics server supporting up to 20 real-time 1080p channels",
      "Intel Xeon E-2488, 128GB RAM, NVIDIA RTX A1000 GPU, 2x 960GB RAID-1 boot SSDs, 8TB HDD, and Dual Redundant 600W PSUs"
    ],
    "datasheetPath": "Datasheets/Milestone/Specification Sheet Husky XA 20R.pdf",
    "image": "assets/images/products/bcdvideo_bcd104_1u.webp",
    "compatibleAccessories": [
      {
        "sku": "HEMS-XA20R-5Y-KYHD",
        "name": "Husky Extended Maintenance Service — Keep Your Hard Drive for Husky XA 20R (5-Year)",
        "msrp": 395,
        "category": "Warranty / KYHD",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HUSKY-RAILS-1U",
        "name": "Milestone Husky 1U Sliding Rackmount Rail Kit",
        "msrp": 165,
        "category": "Mounting Hardware",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HUSKY-IDRAC9-ENT",
        "name": "Milestone Husky iDRAC9 Enterprise Out-of-Band Management License",
        "msrp": 295,
        "category": "Out-of-Band Mgmt",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HIVO-NIC-2X10GSFP",
        "name": "Dual-Port 10GbE SFP+ PCIe Network Adapter Upgrade",
        "msrp": 690,
        "category": "Network Adapter",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HIVO-NIC-2X10GBT",
        "name": "Dual-Port 10GbE RJ45 PCIe Network Adapter Upgrade",
        "msrp": 650,
        "category": "Network Adapter",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HUSKY-BEZEL-1U",
        "name": "Milestone Husky 1U Locking Security Front Bezel",
        "msrp": 145,
        "category": "Security Bezel",
        "vendor": "Milestone Systems"
      }
    ]
  },
  {
    "id": "milestone-husky-xa-20r-lx",
    "vendor": "Milestone Systems",
    "model": "Milestone Husky XA 20R 1U Rackmount BriefCam OX6 Analytics Server (Linux • 8TB • 20 Ch)",
    "sku": "HXA20R-8TB-G1LX",
    "role": "Compute & Storage",
    "category": "servers",
    "serverType": "analytics_gpu",
    "applianceSeries": "Husky XA 20R",
    "isHusky": true,
    "isMilestoneHusky": true,
    "rackUnits": 1,
    "formFactor": "1U Rackmount",
    "cpu": "Intel Xeon E-2488 (8 Cores / 16 Threads)",
    "ramGb": 128,
    "gpu": "1x NVIDIA RTX A1000",
    "osDrive": "2x 960GB RAID-1 Boot SSDs (Ubuntu Linux 22.04 OX6)",
    "storageBays": "1x 8TB 3.5\" HDD + 2x 960GB RAID-1 Boot SSDs",
    "driveBayCount": 1,
    "maxDriveSizeTb": 8,
    "raidSupport": "RAID 1 (Boot)",
    "usableStorageTb": 8,
    "rawStorageTb": 8,
    "maxStorageTb": 8,
    "maxThroughputMbps": 200,
    "maxCameras": 20,
    "maxCameraChannels": 20,
    "ports": 2,
    "portSpeed": "1G",
    "portFormFactorSummary": "2x 1GbE RJ45 + 1x 1GbE iDRAC",
    "portsBreakdown": {
      "rj45_1g": 2,
      "rj45_2_5g": 0,
      "rj45_10g": 0,
      "sfp_plus_10g": 0,
      "sfp28_25g": 0
    },
    "dualPsu": true,
    "psuWattage": 600,
    "baseWatts": 260,
    "maxPowerWatts": 600,
    "heatOutputBtu": 2250,
    "depthInches": 22.2,
    "weightLbs": 29.8,
    "mounting": "19\" Rackmount (1U)",
    "warranty": "5-Year Full System NBD Onsite Warranty",
    "msrp": 10950,
    "hostedRoles": [
      "BriefCam 1U OX6 Linux Analytics Server (Up to 20 Real-Time 1080p Ch)"
    ],
    "supportedVms": [
      "Milestone XProtect + BriefCam OX6"
    ],
    "keyFeatures": [
      "1U rackmount Linux Ubuntu 22.04 (OX6) BriefCam AI analytics server (HXA20R-8TB-G1LX) supporting up to 20 real-time 1080p channels",
      "Intel Xeon E-2488, 128GB RAM, NVIDIA RTX A1000 GPU, 2x 960GB RAID-1 boot SSDs, 8TB HDD, and Dual Redundant 600W PSUs"
    ],
    "datasheetPath": "Datasheets/Milestone/Specification Sheet Husky XA 20R.pdf",
    "image": "assets/images/products/bcdvideo_bcd104_1u.webp",
    "compatibleAccessories": [
      {
        "sku": "HEMS-XA20R-5Y-KYHD",
        "name": "Husky Extended Maintenance Service — Keep Your Hard Drive for Husky XA 20R (5-Year)",
        "msrp": 395,
        "category": "Warranty / KYHD",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HUSKY-RAILS-1U",
        "name": "Milestone Husky 1U Sliding Rackmount Rail Kit",
        "msrp": 165,
        "category": "Mounting Hardware",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HUSKY-IDRAC9-ENT",
        "name": "Milestone Husky iDRAC9 Enterprise Out-of-Band Management License",
        "msrp": 295,
        "category": "Out-of-Band Mgmt",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HIVO-NIC-2X10GSFP",
        "name": "Dual-Port 10GbE SFP+ PCIe Network Adapter Upgrade",
        "msrp": 690,
        "category": "Network Adapter",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HIVO-NIC-2X10GBT",
        "name": "Dual-Port 10GbE RJ45 PCIe Network Adapter Upgrade",
        "msrp": 650,
        "category": "Network Adapter",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HUSKY-BEZEL-1U",
        "name": "Milestone Husky 1U Locking Security Front Bezel",
        "msrp": 145,
        "category": "Security Bezel",
        "vendor": "Milestone Systems"
      }
    ]
  },
  {
    "id": "milestone-husky-xa-50r-8tb-lx",
    "vendor": "Milestone Systems",
    "model": "Milestone Husky XA 50R 2U Dual-GPU BriefCam OX6 Analytics Server (Linux • 8TB • 50 Ch)",
    "sku": "HXA50R-8TB-G2LX",
    "role": "Compute & Storage",
    "category": "servers",
    "serverType": "analytics_gpu",
    "applianceSeries": "Husky XA 50R",
    "isHusky": true,
    "isMilestoneHusky": true,
    "rackUnits": 2,
    "formFactor": "2U Rackmount",
    "cpu": "2x Intel Xeon Silver 4410Y (Dual Socket, 24 Cores / 48 Threads)",
    "ramGb": 384,
    "gpu": "2x NVIDIA RTX 4000 Ada",
    "osDrive": "2x 960GB RAID-1 Boot SSDs (Ubuntu Linux 22.04 OX6)",
    "storageBays": "1x 8TB 3.5\" HDD + 11 Empty Bays (12-Bay Chassis)",
    "driveBayCount": 12,
    "maxDriveSizeTb": 8,
    "raidSupport": "Single Drive / Hardware RAID",
    "usableStorageTb": 8,
    "rawStorageTb": 8,
    "maxStorageTb": 48,
    "maxThroughputMbps": 500,
    "maxCameras": 50,
    "maxCameraChannels": 50,
    "ports": 2,
    "portSpeed": "1G",
    "portFormFactorSummary": "2x 1GbE RJ45 + 1x 1GbE iDRAC",
    "portsBreakdown": {
      "rj45_1g": 2,
      "rj45_2_5g": 0,
      "rj45_10g": 0,
      "sfp_plus_10g": 0,
      "sfp28_25g": 0
    },
    "dualPsu": true,
    "psuWattage": 1400,
    "baseWatts": 560,
    "maxPowerWatts": 1400,
    "heatOutputBtu": 5250,
    "depthInches": 28.98,
    "weightLbs": 82.2,
    "mounting": "19\" Rackmount (2U)",
    "warranty": "5-Year Full System NBD Onsite Warranty",
    "msrp": 23900,
    "hostedRoles": [
      "High-Density BriefCam OX6 Linux Analytics Server (Up to 50 Real-Time 1080p Ch)"
    ],
    "supportedVms": [
      "Milestone XProtect + BriefCam OX6"
    ],
    "keyFeatures": [
      "Linux Ubuntu 22.04 (OX6) 2U BriefCam analytics appliance (HXA50R-8TB-G2LX) supporting up to 50 real-time 1080p channels",
      "Dual Intel Xeon Silver 4410Y CPUs, 384GB RAM, Dual NVIDIA RTX 4000 Ada GPUs, 1x 8TB HDD, and Dual 1400W PSUs"
    ],
    "datasheetPath": "Datasheets/Milestone/Specification Sheet Husky XA 50R.pdf",
    "image": "assets/images/products/dell_poweredge_r760.webp",
    "compatibleAccessories": [
      {
        "sku": "HEMS-XA50R-5Y-KYHD",
        "name": "Husky Extended Maintenance Service — Keep Your Hard Drive for Husky XA 50R (5-Year)",
        "msrp": 750,
        "category": "Warranty / KYHD",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HUSKY-RAILS-2U",
        "name": "Milestone Husky 2U Heavy-Duty Sliding Rackmount Rail Kit",
        "msrp": 195,
        "category": "Mounting Hardware",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HUSKY-IDRAC9-ENT",
        "name": "Milestone Husky iDRAC9 Enterprise Out-of-Band Management License",
        "msrp": 295,
        "category": "Out-of-Band Mgmt",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HIVO-NIC-2X10GSFP",
        "name": "Dual-Port 10GbE SFP+ PCIe Network Adapter Upgrade",
        "msrp": 690,
        "category": "Network Adapter",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HUSKY-NIC-2X25GSFP28",
        "name": "Milestone Husky Dual-Port 25GbE SFP28 Optical PCIe Network Adapter",
        "msrp": 790,
        "category": "Network Adapter",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HUSKY-BEZEL-2U",
        "name": "Milestone Husky 2U Locking Security Front Bezel",
        "msrp": 175,
        "category": "Security Bezel",
        "vendor": "Milestone Systems"
      }
    ]
  },
  {
    "id": "milestone-husky-xa-50r-16tb",
    "vendor": "Milestone Systems",
    "model": "Milestone Husky XA 50R 2U Dual-GPU BriefCam Analytics Server (Windows • 16TB • 50 Ch)",
    "sku": "HXA50R-16TB-G2WS",
    "role": "Compute & Storage",
    "category": "servers",
    "serverType": "analytics_gpu",
    "applianceSeries": "Husky XA 50R",
    "isHusky": true,
    "isMilestoneHusky": true,
    "rackUnits": 2,
    "formFactor": "2U Rackmount",
    "cpu": "2x Intel Xeon Silver 4410Y (Dual Socket, 24 Cores / 48 Threads)",
    "ramGb": 384,
    "gpu": "2x NVIDIA RTX 4000 Ada",
    "osDrive": "2x 960GB RAID-1 Boot SSDs (Windows Server IoT Standard 2022)",
    "storageBays": "4x 4TB 3.5\" HDDs (16TB Raw in 12-Bay Chassis)",
    "driveBayCount": 12,
    "maxDriveSizeTb": 4,
    "raidSupport": "Hardware RAID",
    "usableStorageTb": 12,
    "rawStorageTb": 16,
    "maxStorageTb": 48,
    "maxThroughputMbps": 500,
    "maxCameras": 50,
    "maxCameraChannels": 50,
    "ports": 2,
    "portSpeed": "1G",
    "portFormFactorSummary": "2x 1GbE RJ45 + 1x 1GbE iDRAC",
    "portsBreakdown": {
      "rj45_1g": 2,
      "rj45_2_5g": 0,
      "rj45_10g": 0,
      "sfp_plus_10g": 0,
      "sfp28_25g": 0
    },
    "dualPsu": true,
    "psuWattage": 1400,
    "baseWatts": 570,
    "maxPowerWatts": 1400,
    "heatOutputBtu": 5250,
    "depthInches": 28.98,
    "weightLbs": 82.2,
    "mounting": "19\" Rackmount (2U)",
    "warranty": "5-Year Full System NBD Onsite Warranty",
    "msrp": 25200,
    "hostedRoles": [
      "High-Density BriefCam Analytics Server (Up to 50 Real-Time 1080p Ch)",
      "XProtect Rapid REVIEW Engine"
    ],
    "supportedVms": [
      "Milestone XProtect + BriefCam"
    ],
    "keyFeatures": [
      "Windows Server IoT Standard 2022 2U BriefCam analytics appliance (HXA50R-16TB-G2WS) with 4x 4TB HDDs supporting up to 50 real-time 1080p channels",
      "Dual Intel Xeon Silver 4410Y CPUs, 384GB RAM, Dual NVIDIA RTX 4000 Ada GPUs, 2x 960GB RAID-1 boot SSDs, and Dual 1400W PSUs"
    ],
    "datasheetPath": "Datasheets/Milestone/Specification Sheet Husky XA 50R.pdf",
    "image": "assets/images/products/dell_poweredge_r760.webp",
    "compatibleAccessories": [
      {
        "sku": "HEMS-XA50R-5Y-KYHD",
        "name": "Husky Extended Maintenance Service — Keep Your Hard Drive for Husky XA 50R (5-Year)",
        "msrp": 750,
        "category": "Warranty / KYHD",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HUSKY-RAILS-2U",
        "name": "Milestone Husky 2U Heavy-Duty Sliding Rackmount Rail Kit",
        "msrp": 195,
        "category": "Mounting Hardware",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HUSKY-IDRAC9-ENT",
        "name": "Milestone Husky iDRAC9 Enterprise Out-of-Band Management License",
        "msrp": 295,
        "category": "Out-of-Band Mgmt",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HIVO-NIC-2X10GSFP",
        "name": "Dual-Port 10GbE SFP+ PCIe Network Adapter Upgrade",
        "msrp": 690,
        "category": "Network Adapter",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HUSKY-NIC-2X25GSFP28",
        "name": "Milestone Husky Dual-Port 25GbE SFP28 Optical PCIe Network Adapter",
        "msrp": 790,
        "category": "Network Adapter",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HUSKY-BEZEL-2U",
        "name": "Milestone Husky 2U Locking Security Front Bezel",
        "msrp": 175,
        "category": "Security Bezel",
        "vendor": "Milestone Systems"
      }
    ]
  },
  {
    "id": "milestone-husky-xa-50r",
    "vendor": "Milestone Systems",
    "model": "Milestone Husky XA 50R 2U Dual-GPU BriefCam Analytics Server (Windows • 32TB • 50 Ch)",
    "sku": "HXA50R-32TB-G2WS",
    "role": "Compute & Storage",
    "category": "servers",
    "serverType": "analytics_gpu",
    "applianceSeries": "Husky XA 50R",
    "isHusky": true,
    "isMilestoneHusky": true,
    "rackUnits": 2,
    "formFactor": "2U Rackmount",
    "cpu": "2x Intel Xeon Silver 4410Y (Dual Socket, 24 Cores / 48 Threads)",
    "ramGb": 384,
    "gpu": "2x NVIDIA RTX 4000 Ada",
    "osDrive": "2x 960GB RAID-1 Boot SSDs (Windows Server IoT Standard 2022)",
    "storageBays": "8x 4TB 3.5\" HDDs (32TB Raw in 12-Bay Chassis; 8TB/16TB/32TB/48TB options)",
    "driveBayCount": 12,
    "maxDriveSizeTb": 4,
    "raidSupport": "Hardware RAID",
    "usableStorageTb": 28,
    "rawStorageTb": 32,
    "maxStorageTb": 48,
    "maxThroughputMbps": 500,
    "maxCameras": 50,
    "maxCameraChannels": 50,
    "ports": 2,
    "portSpeed": "1G",
    "portFormFactorSummary": "2x 1GbE RJ45 + 1x 1GbE iDRAC",
    "portsBreakdown": {
      "rj45_1g": 2,
      "rj45_2_5g": 0,
      "rj45_10g": 0,
      "sfp_plus_10g": 0,
      "sfp28_25g": 0
    },
    "dualPsu": true,
    "psuWattage": 1400,
    "baseWatts": 580,
    "maxPowerWatts": 1400,
    "heatOutputBtu": 5250,
    "depthInches": 28.98,
    "weightLbs": 82.2,
    "mounting": "19\" Rackmount (2U)",
    "warranty": "5-Year Full System NBD Onsite Warranty",
    "msrp": 26500,
    "hostedRoles": [
      "High-Density BriefCam Analytics Server (Up to 50 Real-Time 1080p Ch)",
      "XProtect Rapid REVIEW Engine"
    ],
    "supportedVms": [
      "Milestone XProtect + BriefCam"
    ],
    "buildOptions": {
      "storageCapacitiesTb": [
        8,
        16,
        32,
        48
      ],
      "osOptions": [
        "Linux Ubuntu 22.04 OX6 — 8TB (HXA50R-8TB-G2LX)",
        "Windows Server IoT Standard 2022 — 16TB (HXA50R-16TB-G2WS)",
        "Windows Server IoT Standard 2022 — 32TB (HXA50R-32TB-G2WS)",
        "Windows Server IoT Standard 2022 — 48TB (HXA50R-48TB-G2WS)"
      ]
    },
    "keyFeatures": [
      "High-capacity 2U BriefCam analytics appliance (8x 4TB HDDs) supporting up to 50 real-time 1080p video analytics channels",
      "Dual Intel Xeon Silver 4410Y CPUs, 384GB RAM, Dual NVIDIA RTX 4000 Ada GPUs, 2x 960GB RAID-1 boot SSDs, and Dual 1400W PSUs"
    ],
    "datasheetPath": "Datasheets/Milestone/Specification Sheet Husky XA 50R.pdf",
    "image": "assets/images/products/dell_poweredge_r760.webp",
    "compatibleAccessories": [
      {
        "sku": "HEMS-XA50R-5Y-KYHD",
        "name": "Husky Extended Maintenance Service — Keep Your Hard Drive for Husky XA 50R (5-Year)",
        "msrp": 750,
        "category": "Warranty / KYHD",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HUSKY-RAILS-2U",
        "name": "Milestone Husky 2U Heavy-Duty Sliding Rackmount Rail Kit",
        "msrp": 195,
        "category": "Mounting Hardware",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HUSKY-IDRAC9-ENT",
        "name": "Milestone Husky iDRAC9 Enterprise Out-of-Band Management License",
        "msrp": 295,
        "category": "Out-of-Band Mgmt",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HIVO-NIC-2X10GSFP",
        "name": "Dual-Port 10GbE SFP+ PCIe Network Adapter Upgrade",
        "msrp": 690,
        "category": "Network Adapter",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HUSKY-NIC-2X25GSFP28",
        "name": "Milestone Husky Dual-Port 25GbE SFP28 Optical PCIe Network Adapter",
        "msrp": 790,
        "category": "Network Adapter",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HUSKY-BEZEL-2U",
        "name": "Milestone Husky 2U Locking Security Front Bezel",
        "msrp": 175,
        "category": "Security Bezel",
        "vendor": "Milestone Systems"
      }
    ]
  },
  {
    "id": "milestone-husky-xa-50r-48tb",
    "vendor": "Milestone Systems",
    "model": "Milestone Husky XA 50R 2U Dual-GPU BriefCam Analytics Server (Windows • 48TB • 50 Ch)",
    "sku": "HXA50R-48TB-G2WS",
    "role": "Compute & Storage",
    "category": "servers",
    "serverType": "analytics_gpu",
    "applianceSeries": "Husky XA 50R",
    "isHusky": true,
    "isMilestoneHusky": true,
    "rackUnits": 2,
    "formFactor": "2U Rackmount",
    "cpu": "2x Intel Xeon Silver 4410Y (Dual Socket, 24 Cores / 48 Threads)",
    "ramGb": 384,
    "gpu": "2x NVIDIA RTX 4000 Ada",
    "osDrive": "2x 960GB RAID-1 Boot SSDs (Windows Server IoT Standard 2022)",
    "storageBays": "12x 4TB 3.5\" HDDs (48TB Raw)",
    "driveBayCount": 12,
    "maxDriveSizeTb": 4,
    "raidSupport": "Hardware RAID",
    "usableStorageTb": 44,
    "rawStorageTb": 48,
    "maxStorageTb": 48,
    "maxThroughputMbps": 500,
    "maxCameras": 50,
    "maxCameraChannels": 50,
    "ports": 2,
    "portSpeed": "1G",
    "portFormFactorSummary": "2x 1GbE RJ45 + 1x 1GbE iDRAC",
    "portsBreakdown": {
      "rj45_1g": 2,
      "rj45_2_5g": 0,
      "rj45_10g": 0,
      "sfp_plus_10g": 0,
      "sfp28_25g": 0
    },
    "dualPsu": true,
    "psuWattage": 1400,
    "baseWatts": 590,
    "maxPowerWatts": 1400,
    "heatOutputBtu": 5250,
    "depthInches": 28.98,
    "weightLbs": 82.2,
    "mounting": "19\" Rackmount (2U)",
    "warranty": "5-Year Full System NBD Onsite Warranty",
    "msrp": 28400,
    "hostedRoles": [
      "Max-Storage BriefCam Analytics Server (Up to 50 Real-Time 1080p Ch)",
      "XProtect Rapid REVIEW Engine"
    ],
    "supportedVms": [
      "Milestone XProtect + BriefCam"
    ],
    "keyFeatures": [
      "Maximum-capacity 48TB (12x 4TB HDDs) Windows Server IoT Standard 2022 2U BriefCam analytics appliance (HXA50R-48TB-G2WS) supporting up to 50 real-time 1080p channels",
      "Dual Intel Xeon Silver 4410Y CPUs, 384GB RAM, Dual NVIDIA RTX 4000 Ada GPUs, 2x 960GB RAID-1 boot SSDs, and Dual 1400W PSUs"
    ],
    "datasheetPath": "Datasheets/Milestone/Specification Sheet Husky XA 50R.pdf",
    "image": "assets/images/products/dell_poweredge_r760.webp",
    "compatibleAccessories": [
      {
        "sku": "HEMS-XA50R-5Y-KYHD",
        "name": "Husky Extended Maintenance Service — Keep Your Hard Drive for Husky XA 50R (5-Year)",
        "msrp": 750,
        "category": "Warranty / KYHD",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HUSKY-RAILS-2U",
        "name": "Milestone Husky 2U Heavy-Duty Sliding Rackmount Rail Kit",
        "msrp": 195,
        "category": "Mounting Hardware",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HUSKY-IDRAC9-ENT",
        "name": "Milestone Husky iDRAC9 Enterprise Out-of-Band Management License",
        "msrp": 295,
        "category": "Out-of-Band Mgmt",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HIVO-NIC-2X10GSFP",
        "name": "Dual-Port 10GbE SFP+ PCIe Network Adapter Upgrade",
        "msrp": 690,
        "category": "Network Adapter",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HUSKY-NIC-2X25GSFP28",
        "name": "Milestone Husky Dual-Port 25GbE SFP28 Optical PCIe Network Adapter",
        "msrp": 790,
        "category": "Network Adapter",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HUSKY-BEZEL-2U",
        "name": "Milestone Husky 2U Locking Security Front Bezel",
        "msrp": 175,
        "category": "Security Bezel",
        "vendor": "Milestone Systems"
      }
    ]
  },
  {
    "id": "milestone-husky-xe-700r",
    "vendor": "Milestone Systems",
    "model": "Milestone Husky XE 700R 1U BriefCam Database & Research Server (16TB)",
    "sku": "HXE700R-16TB-00WS",
    "role": "Compute & Storage",
    "category": "servers",
    "serverType": "analytics_server",
    "applianceSeries": "Husky XE 700R",
    "isHusky": true,
    "isMilestoneHusky": true,
    "rackUnits": 1,
    "formFactor": "1U Rackmount",
    "cpu": "Intel Xeon E-2436 (6 Cores / 12 Threads)",
    "ramGb": 64,
    "osDrive": "2x 960GB RAID-1 Boot SSDs (Windows Server 2022)",
    "storageBays": "4x 4TB 3.5\" HDDs (16TB Raw) + 2x 960GB RAID-1 Boot SSDs",
    "driveBayCount": 4,
    "maxDriveSizeTb": 4,
    "raidSupport": "Hardware RAID",
    "usableStorageTb": 12,
    "rawStorageTb": 16,
    "maxStorageTb": 16,
    "maxThroughputMbps": 500,
    "maxCameras": 100,
    "maxCameraChannels": 100,
    "ports": 6,
    "portSpeed": "1G",
    "portFormFactorSummary": "6x 1GbE RJ45 + 1x 1GbE iDRAC",
    "portsBreakdown": {
      "rj45_1g": 6,
      "rj45_2_5g": 0,
      "rj45_10g": 0,
      "sfp_plus_10g": 0,
      "sfp28_25g": 0
    },
    "dualPsu": true,
    "psuWattage": 600,
    "baseWatts": 220,
    "maxPowerWatts": 600,
    "heatOutputBtu": 2250,
    "depthInches": 22.2,
    "weightLbs": 29.2,
    "mounting": "19\" Rackmount (1U)",
    "warranty": "5-Year Full System NBD Onsite Warranty",
    "msrp": 9200,
    "hostedRoles": [
      "BriefCam Database & Research Server"
    ],
    "supportedVms": [
      "Milestone XProtect + BriefCam"
    ],
    "keyFeatures": [
      "Dedicated 1U BriefCam Database and Research Server with Intel Xeon E-2436, 64GB DDR5 RAM, 2x 960GB RAID-1 SSDs, and 4x 4TB HDDs",
      "6x 1GbE RJ45 interfaces, iDRAC remote management, Dual Redundant 600W PSUs, and 5-year NBD onsite warranty"
    ],
    "datasheetPath": "Datasheets/Milestone/Specification Sheet Husky XE 700R.pdf",
    "image": "assets/images/products/bcdvideo_bcd104_1u.webp",
    "compatibleAccessories": [
      {
        "sku": "HEMS-XE700R-5Y-KYHD",
        "name": "Husky Extended Maintenance Service — Keep Your Hard Drive for Husky XE 700R/RE (5-Year)",
        "msrp": 450,
        "category": "Warranty / KYHD",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HUSKY-RAILS-1U",
        "name": "Milestone Husky 1U Sliding Rackmount Rail Kit",
        "msrp": 165,
        "category": "Mounting Hardware",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HUSKY-IDRAC9-ENT",
        "name": "Milestone Husky iDRAC9 Enterprise Out-of-Band Management License",
        "msrp": 295,
        "category": "Out-of-Band Mgmt",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HIVO-NIC-2X10GSFP",
        "name": "Dual-Port 10GbE SFP+ PCIe Network Adapter Upgrade",
        "msrp": 690,
        "category": "Network Adapter",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HIVO-NIC-2X10GBT",
        "name": "Dual-Port 10GbE RJ45 PCIe Network Adapter Upgrade",
        "msrp": 650,
        "category": "Network Adapter",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HUSKY-BEZEL-1U",
        "name": "Milestone Husky 1U Locking Security Front Bezel",
        "msrp": 145,
        "category": "Security Bezel",
        "vendor": "Milestone Systems"
      }
    ]
  },
  {
    "id": "milestone-husky-xe-700re",
    "vendor": "Milestone Systems",
    "model": "Milestone Husky XE 700RE 1U BriefCam Video Synopsis Server (32TB)",
    "sku": "HXE700RE-32TB-00WS",
    "role": "Compute & Storage",
    "category": "servers",
    "serverType": "analytics_server",
    "applianceSeries": "Husky XE 700RE",
    "isHusky": true,
    "isMilestoneHusky": true,
    "rackUnits": 1,
    "formFactor": "1U Rackmount",
    "cpu": "Intel Xeon E-2436 (6 Cores / 12 Threads)",
    "ramGb": 128,
    "osDrive": "2x 480GB RAID-1 Boot SSDs (Windows Server 2022)",
    "storageBays": "4x 8TB 3.5\" HDDs (32TB Raw) + 2x 480GB RAID-1 Boot SSDs",
    "driveBayCount": 4,
    "maxDriveSizeTb": 8,
    "raidSupport": "Hardware RAID",
    "usableStorageTb": 24,
    "rawStorageTb": 32,
    "maxStorageTb": 32,
    "maxThroughputMbps": 500,
    "maxCameras": 100,
    "maxCameraChannels": 100,
    "ports": 6,
    "portSpeed": "1G",
    "portFormFactorSummary": "6x 1GbE RJ45 + 1x 1GbE iDRAC",
    "portsBreakdown": {
      "rj45_1g": 6,
      "rj45_2_5g": 0,
      "rj45_10g": 0,
      "sfp_plus_10g": 0,
      "sfp28_25g": 0
    },
    "dualPsu": true,
    "psuWattage": 600,
    "baseWatts": 230,
    "maxPowerWatts": 600,
    "heatOutputBtu": 2250,
    "depthInches": 22.2,
    "weightLbs": 29.2,
    "mounting": "19\" Rackmount (1U)",
    "warranty": "5-Year Full System NBD Onsite Warranty",
    "msrp": 10950,
    "hostedRoles": [
      "BriefCam Video Synopsis Server"
    ],
    "supportedVms": [
      "Milestone XProtect + BriefCam"
    ],
    "keyFeatures": [
      "Dedicated 1U BriefCam Video Synopsis Server with Intel Xeon E-2436, 128GB DDR5 RAM, 2x 480GB RAID-1 SSDs, and 4x 8TB HDDs",
      "6x 1GbE RJ45 interfaces, iDRAC remote management, Dual Redundant 600W PSUs, and 5-year NBD onsite warranty"
    ],
    "datasheetPath": "Datasheets/Milestone/Specification Sheet Husky XE 700RE.pdf",
    "image": "assets/images/products/bcdvideo_bcd104_1u.webp",
    "compatibleAccessories": [
      {
        "sku": "HEMS-XE700R-5Y-KYHD",
        "name": "Husky Extended Maintenance Service — Keep Your Hard Drive for Husky XE 700R/RE (5-Year)",
        "msrp": 450,
        "category": "Warranty / KYHD",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HUSKY-RAILS-1U",
        "name": "Milestone Husky 1U Sliding Rackmount Rail Kit",
        "msrp": 165,
        "category": "Mounting Hardware",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HUSKY-IDRAC9-ENT",
        "name": "Milestone Husky iDRAC9 Enterprise Out-of-Band Management License",
        "msrp": 295,
        "category": "Out-of-Band Mgmt",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HIVO-NIC-2X10GSFP",
        "name": "Dual-Port 10GbE SFP+ PCIe Network Adapter Upgrade",
        "msrp": 690,
        "category": "Network Adapter",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HIVO-NIC-2X10GBT",
        "name": "Dual-Port 10GbE RJ45 PCIe Network Adapter Upgrade",
        "msrp": 650,
        "category": "Network Adapter",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HUSKY-BEZEL-1U",
        "name": "Milestone Husky 1U Locking Security Front Bezel",
        "msrp": 145,
        "category": "Security Bezel",
        "vendor": "Milestone Systems"
      }
    ]
  }
];
if (typeof window !== "undefined") { window.SERVERS_DATABASE = SERVERS_DATABASE; }

const WORKSTATIONS_DATABASE = [
  {
    "id": "milestone-husky-ivo-150d-vs",
    "vendor": "Milestone Systems",
    "model": "Milestone Husky IVO 150D Viewing Station (Desktop SFF • NVIDIA RTX A400)",
    "sku": "HIVO-150D-VS",
    "role": "Workstation",
    "category": "workstations",
    "serverType": "soc_workstation",
    "isHusky": true,
    "isMilestoneHusky": true,
    "rackUnits": 0,
    "formFactor": "Desktop Small Form Factor (0U)",
    "cpu": "Intel Pentium Gold G7400 (3.7 GHz, 2P Cores / 4 Threads)",
    "ramGb": 16,
    "gpu": "NVIDIA RTX A400 4GB GDDR6 (4x Mini DisplayPort 1.4)",
    "maxMonitors": 2,
    "decodeStreams1080p": 16,
    "maxDecodedStreams1080p": 16,
    "decodeStreams720p": 32,
    "osDrive": "1x 256GB NVMe M.2 PCIe SSD",
    "storageBays": "256GB NVMe OS SSD + 4TB–16TB 3.5\" Local Video Drive",
    "ports": 2,
    "portSpeed": "2.5G",
    "portFormFactorSummary": "1x 2.5GbE RJ45 + 1x 1GbE RJ45",
    "dualPsu": false,
    "psuWattage": 300,
    "baseWatts": 95,
    "maxPowerWatts": 300,
    "heatOutputBtu": 1024,
    "depthInches": 11.53,
    "weightLbs": 9.27,
    "warranty": "5-Year Full System NBD Onsite Warranty",
    "msrp": 2690,
    "hostedRoles": [
      "XProtect Smart Client Viewing Station",
      "1-to-2 Monitor 4K Guard Desk",
      "Hybrid Local NVR + Viewing Station"
    ],
    "buildOptions": {
      "storageCapacitiesTb": [
        4,
        8,
        12,
        16
      ],
      "gpuOptions": [
        "NVIDIA RTX A400 4GB GDDR6 (4x Mini-DP 1.4 — Up to 2x 4K Monitors recommended)"
      ]
    },
    "compatibleAccessories": [
      {
        "sku": "HEMS-150D-5Y-KYHD",
        "name": "Husky Extended Maintenance Service — Keep Your Hard Drive (5-Year)",
        "msrp": 125,
        "category": "Warranty / KYHD"
      },
      {
        "sku": "HUSKY-VS-MDP-HDMI",
        "name": "Milestone Husky Viewing Station Active Mini-DP to HDMI 2.0 4K Adapter (Pair)",
        "msrp": 65,
        "category": "Display Adapter",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HUSKY-ACC-DP-HDMI",
        "name": "Milestone Husky Active DisplayPort 1.4 to HDMI 2.0 4K Adapter",
        "msrp": 45,
        "category": "Display Adapter",
        "vendor": "Milestone Systems"
      }
    ],
    "keyFeatures": [
      "Official Milestone Husky IVO 150D Viewing Station with dedicated NVIDIA RTX A400 4GB GPU (4x latching Mini-DP 1.4)",
      "Validated in XProtect Smart Client for 4x4 (16 streams) of 1080p H.264/H.265 on 1x 4K monitor, or 2x2 per monitor (8 streams) on 2x 4K monitors",
      "Includes 16GB DDR4 RAM, 256GB NVMe SSD, 4TB–16TB local storage drive, and 5-Year Full System NBD Onsite Warranty"
    ],
    "datasheetPath": "Datasheets/Milestone/2_Husky IVO 150D Viewing Station Specification Sheet.pdf",
    "image": "assets/images/products/bcdvideo_bcd104_1u.webp"
  },
  {
    "id": "milestone-husky-ivo-350t-vs",
    "vendor": "Milestone Systems",
    "model": "Milestone Husky IVO 350T Viewing Station (Tower • NVIDIA RTX A1000 8GB)",
    "sku": "HIVO-350T-VS",
    "role": "Workstation",
    "category": "workstations",
    "serverType": "soc_workstation",
    "isHusky": true,
    "isMilestoneHusky": true,
    "rackUnits": 0,
    "formFactor": "Tower Workstation (0U)",
    "cpu": "12th Gen Intel Core i3-12100 (3.3 GHz, 4P Cores / 8 Threads)",
    "ramGb": 32,
    "gpu": "NVIDIA RTX A1000 8GB GDDR6 (4x Mini DisplayPort 1.4)",
    "maxMonitors": 4,
    "decodeStreams1080p": 36,
    "maxDecodedStreams1080p": 36,
    "decodeStreams720p": 64,
    "osDrive": "1x 256GB NVMe M.2 PCIe SSD",
    "storageBays": "256GB NVMe OS SSD + 8TB–32TB (2x 3.5\" RAID 0/1) Local Storage",
    "ports": 2,
    "portSpeed": "2.5G",
    "portFormFactorSummary": "1x 2.5GbE RJ45 + 1x 1GbE RJ45",
    "dualPsu": false,
    "psuWattage": 500,
    "baseWatts": 165,
    "maxPowerWatts": 500,
    "heatOutputBtu": 1706,
    "depthInches": 11.84,
    "weightLbs": 14.13,
    "warranty": "5-Year Full System NBD Onsite Warranty",
    "msrp": 4890,
    "hostedRoles": [
      "XProtect Smart Client Multi-Monitor Station",
      "Up to 4x 4K Display Operator Workstation"
    ],
    "buildOptions": {
      "storageCapacitiesTb": [
        8,
        16,
        24,
        32
      ],
      "raidOptions": [
        "JBOD / RAID 0",
        "RAID 1 (16TB/32TB Raw)"
      ],
      "gpuOptions": [
        "NVIDIA RTX A1000 8GB GDDR6 (4x Mini-DP 1.4 — Up to 4x 4K Monitors)"
      ]
    },
    "compatibleAccessories": [
      {
        "sku": "HEMS-350T-5Y-KYHD",
        "name": "Husky Extended Maintenance Service — Keep Your Hard Drive (5-Year)",
        "msrp": 250,
        "category": "Warranty / KYHD"
      },
      {
        "sku": "HUSKY-VS-MDP-HDMI",
        "name": "Milestone Husky Viewing Station Active Mini-DP to HDMI 2.0 4K Adapter (Pair)",
        "msrp": 65,
        "category": "Display Adapter",
        "vendor": "Milestone Systems"
      },
      {
        "sku": "HUSKY-ACC-DP-HDMI",
        "name": "Milestone Husky Active DisplayPort 1.4 to HDMI 2.0 4K Adapter",
        "msrp": 45,
        "category": "Display Adapter",
        "vendor": "Milestone Systems"
      }
    ],
    "keyFeatures": [
      "Official Milestone Husky IVO 350T Viewing Station with NVIDIA RTX A1000 8GB GDDR6 GPU supporting up to 4x 4K monitors",
      "Validated in XProtect Smart Client for up to 36x 1080p (H.264) / 25x 1080p (H.265) / 16x 4K (H.265) streams on 1x 4K monitor, or 18x 1080p across 2x 4K monitors",
      "12th Gen Intel Core i3-12100, 32GB DDR5 RAM, 1x 2.5GbE + 1x 1GbE NICs, and 5-Year Full System NBD Onsite Warranty"
    ],
    "datasheetPath": "Datasheets/Milestone/4_Husky IVO 350T Viewing Station Specification Sheet.pdf",
    "image": "assets/images/products/bcdvideo_bcd104_1u.webp"
  },
  {
    "id": "genetec-svw-100e-micro",
    "vendor": "Genetec",
    "model": "Genetec Streamvault SVW-100E Micro Dual-Monitor Workstation",
    "sku": "SVW-100E-MFF-U7",
    "role": "Workstation",
    "category": "workstations",
    "serverType": "soc_workstation",
    "isStreamvault": true,
    "rackUnits": 0,
    "formFactor": "Micro Form Factor (0U — 1.42\" × 7.01\" × 7.17\")",
    "cpu": "Intel Core Ultra 7 265T vPro (20 Cores)",
    "ramGb": 32,
    "gpu": "Intel Graphics for Core Ultra 7 (1x HDMI + 1x DisplayPort)",
    "maxMonitors": 2,
    "decodeStreams1080p": 20,
    "maxDecodedStreams1080p": 20,
    "decodeStreams720p": 49,
    "osDrive": "1x 1TB M.2 NVMe SSD",
    "storageBays": "1x 1TB M.2 NVMe OS SSD",
    "ports": 1,
    "portSpeed": "1G",
    "portFormFactorSummary": "1x 1GbE RJ45",
    "dualPsu": false,
    "psuWattage": 90,
    "baseWatts": 45,
    "maxPowerWatts": 90,
    "heatOutputBtu": 307,
    "depthInches": 7.01,
    "weightLbs": 3.09,
    "warranty": "5-Year Genetec Warranty with Next Business Day On-Site Service & KYHD",
    "msrp": 2150,
    "hostedRoles": [
      "Security Desk Operator Client",
      "Guard Desk Dual-Monitor Viewer"
    ],
    "buildOptions": {
      "cpuOptions": [
        "Intel Core Ultra 7 265T vPro (20 Cores)"
      ],
      "ramOptionsGb": [
        32
      ],
      "gpuOptions": [
        "Intel Graphics for Core Ultra 7 (1x HDMI + 1x DisplayPort)"
      ]
    },
    "compatibleAccessories": [
      {
        "sku": "SVW-100E-VESA",
        "name": "Behind-Monitor VESA Mounting Bracket for SVW-100E Micro",
        "msrp": 75,
        "category": "Mounting Hardware"
      },
      {
        "sku": "SVW-MDP-HDMI-4K",
        "name": "Streamvault SVW Active Mini-DisplayPort to HDMI 2.0 4K Adapter (Pair)",
        "msrp": 65,
        "category": "Display Adapter",
        "vendor": "Genetec"
      }
    ],
    "keyFeatures": [
      "Ultra-compact Micro Form Factor (1.42\" x 7.01\" x 7.17\", 3.09 lbs, 90W external PSU) Streamvault Security Desk workstation",
      "Decodes up to 49 HD (720p), 20 Full HD (1080p), or 5 4K UHD camera streams across 2 displays (1x HDMI + 1x DisplayPort)",
      "Intel Core Ultra 7 265T vPro processor, 32GB (2x 16GB) DDR5 RAM, 1TB M.2 SSD, TPM 2.0 FIPS 140-2, and 5-year KYHD warranty"
    ],
    "datasheetPath": "Datasheets/Genetec/Datasheet_EN_Streamvault-SVW-100E.pdf",
    "image": "assets/images/products/bcdvideo_bcd104_1u.webp"
  },
  {
    "id": "genetec-svw-300e-sf1",
    "vendor": "Genetec",
    "model": "Genetec Streamvault SVW-300E-SF1 Small Form Factor 4-Monitor Workstation",
    "sku": "SVW-300E-SF1-U7-RTX2000E",
    "role": "Workstation",
    "category": "workstations",
    "serverType": "soc_workstation",
    "isStreamvault": true,
    "rackUnits": 0,
    "formFactor": "Small Form Factor Workstation (0U — 3.7\" × 11.5\" × 11.4\")",
    "cpu": "Intel Core Ultra 7 265 (20 Cores)",
    "ramGb": 32,
    "gpu": "NVIDIA RTX 2000E Ada 16GB (4x Mini-DP 1.4)",
    "maxMonitors": 4,
    "decodeStreams1080p": 32,
    "maxDecodedStreams1080p": 32,
    "decodeStreams720p": 66,
    "osDrive": "1x 512GB M.2 PCIe NVMe SSD",
    "storageBays": "512GB M.2 PCIe NVMe SSD",
    "ports": 2,
    "portSpeed": "1G",
    "portFormFactorSummary": "1x 1GbE RJ45 (Optional 2nd 1GbE RJ45 NIC)",
    "dualPsu": false,
    "psuWattage": 260,
    "baseWatts": 135,
    "maxPowerWatts": 260,
    "heatOutputBtu": 887,
    "depthInches": 11.5,
    "weightLbs": 11.42,
    "warranty": "5-Year Genetec Warranty with Next Business Day On-Site Service & KYHD",
    "msrp": 3150,
    "hostedRoles": [
      "Security Desk 4-Monitor Client",
      "Compact SOC Operator Station"
    ],
    "buildOptions": {
      "cpuOptions": [
        "Intel Core Ultra 7 265 (20 Cores)"
      ],
      "ramOptionsGb": [
        16,
        32
      ],
      "gpuOptions": [
        "1x NVIDIA T1000 8GB (4x Mini-DP 1.4)",
        "1x NVIDIA RTX 2000E Ada 16GB (4x Mini-DP 1.4)"
      ],
      "nicOptions": [
        "1x 1GbE RJ45 (Standard)",
        "2x 1GbE RJ45 (Dual NIC Option)"
      ]
    },
    "compatibleAccessories": [
      {
        "sku": "SVW-NIC-1G",
        "name": "Additional 1GbE RJ45 PCIe Network Interface Card",
        "msrp": 145,
        "category": "Network Adapter"
      },
      {
        "sku": "SVW-MDP-HDMI-4K",
        "name": "Streamvault SVW Active Mini-DisplayPort to HDMI 2.0 4K Adapter (Pair)",
        "msrp": 65,
        "category": "Display Adapter",
        "vendor": "Genetec"
      }
    ],
    "keyFeatures": [
      "Compact Small Form Factor (SVW-300E-SF1 • 11.42 lbs, 260W PSU) Streamvault workstation supporting up to 4 independent 4K monitors",
      "Configurable with NVIDIA T1000 8GB or NVIDIA RTX 2000E Ada 16GB GPU and optional 2nd 1GbE NIC",
      "Intel Core Ultra 7 265 processor, 32GB DDR5 RAM, 512GB NVMe SSD, and 5-Year Genetec KYHD Warranty"
    ],
    "datasheetPath": "Datasheets/Genetec/Datasheet_EN_Streamvault-SVW-300E.pdf",
    "image": "assets/images/products/bcdvideo_bcd104_1u.webp"
  },
  {
    "id": "genetec-svw-300e-t3",
    "vendor": "Genetec",
    "model": "Genetec Streamvault SVW-300E-T3 Multi-Monitor Tower Workstation (Up to 8 Monitors)",
    "sku": "SVW-300E-T3-U7-2XT1000",
    "role": "Workstation",
    "category": "workstations",
    "serverType": "soc_workstation",
    "isStreamvault": true,
    "rackUnits": 0,
    "formFactor": "Tower Workstation (0U — 6.89\" × 17.12\" × 14.17\")",
    "cpu": "Intel Core Ultra 7 265 (20 Cores)",
    "ramGb": 32,
    "gpu": "2x NVIDIA T1000 8GB GDDR6 (Up to 8x Mini-DP 1.4)",
    "maxMonitors": 8,
    "decodeStreams1080p": 42,
    "maxDecodedStreams1080p": 42,
    "decodeStreams720p": 86,
    "osDrive": "1x 512GB M.2 PCIe NVMe SSD",
    "storageBays": "512GB M.2 PCIe NVMe SSD",
    "ports": 2,
    "portSpeed": "1G",
    "portFormFactorSummary": "1x 1GbE RJ45 (Optional 2nd 1GbE NIC)",
    "dualPsu": false,
    "psuWattage": 550,
    "baseWatts": 180,
    "maxPowerWatts": 550,
    "heatOutputBtu": 1877,
    "depthInches": 17.12,
    "weightLbs": 20.06,
    "warranty": "5-Year Genetec Warranty with Next Business Day On-Site Service & KYHD",
    "msrp": 3950,
    "hostedRoles": [
      "Security Desk Client",
      "4-to-8 Monitor SOC Operator Station"
    ],
    "buildOptions": {
      "cpuOptions": [
        "Intel Core Ultra 7 265 (20 Cores)"
      ],
      "ramOptionsGb": [
        16,
        32
      ],
      "gpuOptions": [
        "1x NVIDIA T1000 8GB (Up to 4 Monitors)",
        "2x NVIDIA T1000 8GB (Up to 8 Monitors — 42x 1080p / 86x 720p)",
        "1x NVIDIA RTX 2000E Ada 16GB (Up to 4 Monitors)",
        "2x NVIDIA RTX 2000E Ada 16GB (Up to 8 Monitors)"
      ],
      "nicOptions": [
        "1x 1GbE RJ45 (Standard)",
        "2x 1GbE RJ45 (Dual NIC Option)"
      ]
    },
    "compatibleAccessories": [
      {
        "sku": "SVW-300E-GPU-2X2000E",
        "name": "Upgrade to Dual NVIDIA RTX 2000E Ada 16GB GPUs (8x Mini-DP 1.4)",
        "msrp": 850,
        "category": "GPU Upgrade"
      },
      {
        "sku": "SVW-NIC-1G",
        "name": "Additional 1GbE RJ45 PCIe Network Interface Card",
        "msrp": 145,
        "category": "Network Adapter"
      },
      {
        "sku": "SVW-MDP-HDMI-4K",
        "name": "Streamvault SVW Active Mini-DisplayPort to HDMI 2.0 4K Adapter (Pair)",
        "msrp": 65,
        "category": "Display Adapter",
        "vendor": "Genetec"
      }
    ],
    "keyFeatures": [
      "Certified Streamvault SVW-300E-T3 tower workstation (20.06 lbs, 550W PSU) supporting up to 8 monitors via dual NVIDIA T1000 8GB or dual RTX 2000E Ada 16GB GPUs",
      "Validated for up to 42 Full HD (1080p), 86 HD (720p), or 14 4K UHD simultaneous camera streams in Security Desk",
      "Intel Core Ultra 7 265 20-Core processor with 32GB memory and 5-Year NBD KYHD Warranty"
    ],
    "datasheetPath": "Datasheets/Genetec/Datasheet_EN_Streamvault-SVW-300E.pdf",
    "image": "assets/images/products/bcdvideo_bcd104_1u.webp"
  },
  {
    "id": "genetec-svw-502e-soc-workstation",
    "vendor": "Genetec",
    "model": "Genetec Streamvault SVW-500E High-Performance Video Wall Workstation (Tower / 2U Rack)",
    "sku": "SVW-500E-R-XEON-2XRTX4000",
    "role": "Workstation",
    "category": "workstations",
    "serverType": "video_wall_decoder",
    "isStreamvault": true,
    "rackUnits": 2,
    "formFactor": "2U Rackmount (SVW-500E-R) or Tower (SVW-500E-T • 6.79\" × 16.90\" × 16.29\")",
    "cpu": "Intel Xeon W-2465X (16 Cores / 32 Threads, Passmark 46,367)",
    "ramGb": 32,
    "gpu": "2x NVIDIA RTX 4000 Ada 20GB (8x DisplayPort 1.4a)",
    "maxMonitors": 8,
    "decodeStreams1080p": 68,
    "maxDecodedStreams1080p": 68,
    "decodeStreams720p": 136,
    "osDrive": "1x 1TB NVMe M.2 SSD",
    "storageBays": "1x 1TB NVMe M.2 PCIe Gen4 OS SSD",
    "ports": 2,
    "portSpeed": "10G",
    "portFormFactorSummary": "1x 10GbE RJ45 + 1x 1GbE RJ45",
    "dualPsu": false,
    "psuWattage": 1350,
    "baseWatts": 350,
    "maxPowerWatts": 1350,
    "heatOutputBtu": 4606,
    "depthInches": 16.9,
    "weightLbs": 47.8,
    "warranty": "5-Year Genetec Warranty with Next Business Day On-Site Service & KYHD",
    "msrp": 7850,
    "hostedRoles": [
      "8-Monitor SOC Video Wall Operator",
      "Security Desk High-Density Client"
    ],
    "buildOptions": {
      "chassisOptions": [
        "SVW-500E-R (2U Rackmount w/ Sliding Rails)",
        "SVW-500E-T (Tower Workstation)"
      ],
      "cpuOptions": [
        "Intel Xeon W-2465X (16C/32T, Passmark 46,367)"
      ],
      "ramOptionsGb": [
        32
      ],
      "gpuOptions": [
        "1x NVIDIA RTX 4000 Ada 20GB (Up to 4 Monitors)",
        "2x NVIDIA RTX 4000 Ada 20GB (Up to 8 Monitors — 136x 720p / 68x 1080p / 26x 4K)"
      ]
    },
    "compatibleAccessories": [
      {
        "sku": "SVW-500E-RAILS",
        "name": "2U Sliding Rackmount Rail Kit for SVW-500E-R",
        "msrp": 195,
        "category": "Mounting Hardware"
      },
      {
        "sku": "SVW-MDP-HDMI-4K",
        "name": "Streamvault SVW Active Mini-DisplayPort to HDMI 2.0 4K Adapter (Pair)",
        "msrp": 65,
        "category": "Display Adapter",
        "vendor": "Genetec"
      }
    ],
    "keyFeatures": [
      "Flagship Streamvault SVW-500E workstation (47.80 lbs, 1,350W PSU; available as 2U Rackmount SVW-500E-R or Tower SVW-500E-T)",
      "Guaranteed performance up to 136 HD streams, 68 Full HD streams, or 26 4K UHD streams across up to 8 monitors",
      "Intel Xeon W-2465X 16-Core processor (Passmark 46,367), 32GB ECC RAM, 1TB SSD, 2x NVIDIA RTX 4000 Ada GPUs, Windows 11 IoT Enterprise, and 5-Yr KYHD Warranty"
    ],
    "datasheetPath": "Datasheets/Genetec/Datasheet_EN_Streamvault-SVW-500E.pdf",
    "image": "assets/images/products/bcdvideo_bcd104_1u.webp"
  },
  {
    "id": "dell-precision-3680-soc-tower",
    "vendor": "Dell Technologies",
    "model": "Dell Precision 3680 Tower Security Operator Workstation",
    "sku": "PREC-3680-SOC-4M",
    "role": "Workstation",
    "category": "workstations",
    "serverType": "soc_workstation",
    "rackUnits": 0,
    "formFactor": "Tower Workstation (0U)",
    "cpu": "Intel Core i7-14700 (20 Cores / 28 Threads)",
    "ramGb": 32,
    "gpu": "NVIDIA T1000 8GB GDDR6 (4x Mini-DP 1.4)",
    "maxMonitors": 4,
    "decodeStreams1080p": 48,
    "maxDecodedStreams1080p": 48,
    "osDrive": "1x 512GB M.2 PCIe Gen4 NVMe SSD",
    "storageBays": "512GB M.2 PCIe NVMe SSD",
    "ports": 2,
    "portSpeed": "1G",
    "portFormFactorSummary": "1x 1GbE RJ45 + Optional 2.5GbE NIC",
    "dualPsu": false,
    "psuWattage": 500,
    "baseWatts": 150,
    "maxPowerWatts": 460,
    "heatOutputBtu": 1569,
    "depthInches": 16.54,
    "weightLbs": 19.3,
    "msrp": 2890,
    "hostedRoles": [
      "Security Desk Client",
      "Multi-Monitor Guard Station"
    ],
    "keyFeatures": [
      "Enterprise operator workstation engineered for 24/7 Security Operations Center (SOC) viewing",
      "NVIDIA T1000 8GB workstation graphics driving 4 independent 4K displays simultaneously",
      "Windows 11 Pro for Workstations with 3-Year Dell ProSupport Next Business Day On-Site"
    ],
    "datasheetPath": "Datasheets/Genetec/SystemRequirements.pdf",
    "image": "assets/images/products/dell_poweredge_r760.webp",
    "compatibleAccessories": [
      {
        "sku": "DELL-DP-HDMI-4K",
        "name": "Dell Active DisplayPort 1.4 to HDMI 2.0 4K Monitor Adapter",
        "msrp": 39,
        "category": "Display Adapter",
        "vendor": "Dell Technologies"
      },
      {
        "sku": "DELL-P3680-RMK",
        "name": "Dell Precision Tower 4U Sliding Rackmount Conversion Tray Kit",
        "msrp": 245,
        "category": "Mounting Hardware",
        "vendor": "Dell Technologies"
      },
      {
        "sku": "DELL-NIC-X710-10G",
        "name": "Dell Intel X710 Dual-Port 10GbE SFP+ PCIe Workstation NIC",
        "msrp": 365,
        "category": "Network Adapter",
        "vendor": "Dell Technologies"
      }
    ]
  },
  {
    "id": "bcd-aurora-rackmount-workstation-2u",
    "vendor": "BCDVideo",
    "model": "BCDVideo Aurora 2U Rackmount Video Wall & Viewing Station",
    "sku": "BCD204-VW-I9-A4000",
    "role": "Workstation",
    "category": "workstations",
    "serverType": "video_wall_decoder",
    "rackUnits": 2,
    "formFactor": "2U Rackmount",
    "cpu": "Intel Core i9-13900K (24 Cores / 32 Threads)",
    "ramGb": 64,
    "gpu": "2x NVIDIA RTX A4000 16GB (8x DisplayPort 1.4a)",
    "maxMonitors": 8,
    "decodeStreams1080p": 128,
    "maxDecodedStreams1080p": 128,
    "osDrive": "2x 1TB NVMe M.2 RAID-1 OS Array",
    "storageBays": "2x 1TB NVMe M.2 RAID-1 OS Array",
    "ports": 2,
    "portSpeed": "10G",
    "portFormFactorSummary": "2x 10GbE RJ45 High-Bandwidth Client NICs",
    "dualPsu": true,
    "psuWattage": 800,
    "baseWatts": 340,
    "maxPowerWatts": 650,
    "heatOutputBtu": 2218,
    "depthInches": 25.5,
    "weightLbs": 42,
    "msrp": 8450,
    "hostedRoles": [
      "8-Display Video Wall Decoder",
      "Rackmount Command Center Client"
    ],
    "keyFeatures": [
      "2U rackmount video wall processor with dual NVIDIA RTX A4000 GPUs supporting up to 8x 4K displays",
      "Dual 10GbE network interfaces and redundant 800W hot-swap power supplies for 24/7 command centers",
      "Validated for Genetec Security Center Federation, Milestone XProtect Smart Wall, and KVM extension"
    ],
    "datasheetPath": "Datasheets/Compute/BCDVideo/BCDVideo Aurora BCD104-E 1U NVR - Datasheet.pdf",
    "image": "assets/images/products/bcdvideo_bcd104_1u.webp",
    "compatibleAccessories": [
      {
        "sku": "BCD-RAILS-2U",
        "name": "BCDVideo Aurora 2U Sliding Video Wall Workstation Rail Kit",
        "msrp": 185,
        "category": "Mounting Hardware",
        "vendor": "BCDVideo"
      },
      {
        "sku": "BCD-MDP-HDMI-4K",
        "name": "BCDVideo Active Mini-DisplayPort to HDMI 2.0 4K Adapter (4-Pack)",
        "msrp": 120,
        "category": "Display Adapter",
        "vendor": "BCDVideo"
      },
      {
        "sku": "BCD-NIC-2X10GSFP",
        "name": "BCDVideo Dual-Port 10GbE SFP+ Low-Profile PCIe Network Adapter",
        "msrp": 445,
        "category": "Network Adapter",
        "vendor": "BCDVideo"
      }
    ]
  }
];

const SOFTWARE_DATABASE = {
  "vms": [
    {
      "id": "genetec-gsc-base-s-513",
      "vendor": "Genetec",
      "model": "Genetec Security Center Unified Base Standard Package (SC 5.13 / 5.14)",
      "sku": "GSC-BASE-S",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Base Server License",
      "tier": "Standard",
      "maxCameras": 100,
      "maxReaders": 100,
      "maxClients": 25,
      "maxArchivers": 1,
      "msrp": 0,
      "description": "New unified Security Center 5.13/5.14 Standard Base Package ($0.00). Bundles Omnicast Standard, Synergis Standard (1 Access Manager + Badge Designer), AutoVu Standard Base, 25 Security Desk/Web clients, and 1 Active Directory integration.",
      "keyFeatures": [
        "Unified $0.00 Base Package including Omnicast Standard, Synergis Standard, and AutoVu Standard base modules",
        "Supports up to 100 cameras, 100 readers, 25 concurrent Security Desk/Web clients, and 1 Archiver",
        "Includes 1 Active Directory integration, Plan Manager Basic, Alarm Management, and Edge Recording/Trickling at no base cost"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-gsc-base-e-513",
      "vendor": "Genetec",
      "model": "Genetec Security Center Unified Base Enterprise Package (SC 5.13 / 5.14)",
      "sku": "GSC-BASE-E",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Base Server License",
      "tier": "Enterprise",
      "msrp": 0,
      "description": "New unified Security Center 5.13/5.14 Enterprise Base Package ($0.00). Bundles Omnicast Enterprise, Synergis Enterprise, AutoVu Standard Base, Standby Failover Cameras, Failover Directory Role, Plan Manager Advanced (Unlimited Entities + GIS), Unlimited Client Site Login License, Threat Level, and Unlimited Active Directory / ADFS.",
      "keyFeatures": [
        "Unified $0.00 Enterprise Base Package including Omnicast Enterprise, Synergis Enterprise, and AutoVu Standard base modules",
        "Includes FREE Standby Failover Cameras, FREE Failover Directory Role, and FREE Unlimited Security Desk/Web Client Site Login License",
        "Includes FREE Plan Manager Advanced (GIS + Unlimited Entities), Threat Level Module, and Unlimited Active Directory / ADFS connections"
      ],
      "datasheetPath": "Datasheets/Genetec/SystemRequirements.pdf"
    },
    {
      "id": "genetec-gsc-om-s-base",
      "vendor": "Genetec",
      "model": "Genetec Omnicast Standard Base Package (Legacy SC 5.10–5.12)",
      "sku": "GSC-Om-S",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Base Server License",
      "tier": "Standard",
      "maxCameras": 50,
      "maxClients": 5,
      "maxArchivers": 1,
      "msrp": 590,
      "description": "Legacy Security Center 5.10–5.12 Omnicast Standard base package (up to 50 cameras, 5 clients, 1 Archiver). Replaced by $0 GSC-BASE-S in SC 5.13+.",
      "keyFeatures": [
        "Legacy SC 5.10–5.12 base package (up to 50 cameras, 1 Archiver, 5 concurrent clients)",
        "Note: In SC 5.13+, use GSC-BASE-S ($0.00) which expands limits to 100 cameras, 25 clients, and includes AD + AutoVu Base"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-gsc-om-p-base",
      "vendor": "Genetec",
      "model": "Genetec Omnicast Professional Base Package (Legacy SC 5.10–5.12)",
      "sku": "GSC-Om-P",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Base Server License",
      "tier": "Professional",
      "maxCameras": 100,
      "maxClients": 10,
      "msrp": 1750,
      "description": "Legacy Security Center 5.10–5.12 Omnicast Professional base package (up to 100 cameras, 10 clients). Retired in SC 5.13+ in favor of GSC-BASE-S ($0) and GSC-BASE-E ($0).",
      "keyFeatures": [
        "Legacy SC 5.10–5.12 Professional tier supporting up to 100 cameras and 10 clients",
        "Requires GSC-Om-P-1C ($260) camera connections and ADV-CAM-P maintenance for existing Pro system expansions"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-gsc-base-514",
      "vendor": "Genetec",
      "model": "Genetec Omnicast Enterprise Base Package (Legacy SC 5.10–5.12)",
      "sku": "GSC-Om-E",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Base Server License",
      "tier": "Enterprise",
      "msrp": 3650,
      "description": "Legacy Security Center 5.10–5.12 Omnicast Enterprise base package ($3,650). Replaced by $0 GSC-BASE-E in SC 5.13+ which also bundles Failover Cameras, Failover Directory, Plan Manager Advanced Unlimited, Unlimited Clients, and AD.",
      "keyFeatures": [
        "Legacy SC 5.10–5.12 Omnicast Enterprise base package ($3,650)",
        "Note: In SC 5.13+, use GSC-BASE-E ($0.00) which includes Omnicast Enterprise, Synergis Enterprise, Failover, Plan Manager Unlimited, and Site Client License"
      ],
      "datasheetPath": "Datasheets/Genetec/SystemRequirements.pdf"
    },
    {
      "id": "genetec-gsc-sv-aio-1c",
      "vendor": "Genetec",
      "model": "Genetec Streamvault All-in-One — 1 Camera Connection License",
      "sku": "GSC-SV-AIO-1C",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Per-Camera License",
      "tier": "Streamvault AIO",
      "msrp": 120,
      "description": "Special discounted camera connection license exclusively for Streamvault SV-100 / SV-300E All-in-One appliances (up to 32 cameras max).",
      "keyFeatures": [
        "Exclusively for Streamvault SV-300E / SV-100 All-in-One appliances (up to 32 cameras)",
        "No separate Omnicast Base fee required when deployed on a qualifying Streamvault AIO appliance",
        "Pairs with ADV-CAM-AIO-1Y ($25/yr) or ADV-CAM-AIO-3Y ($60) / 5Y ($85) Advantage maintenance"
      ],
      "datasheetPath": "Datasheets/Genetec/Datasheet_EN_Streamvault-SV-300E.pdf"
    },
    {
      "id": "genetec-gsc-om-s-1c",
      "vendor": "Genetec",
      "model": "Genetec Omnicast Standard — 1 Camera Connection License",
      "sku": "GSC-Om-S-1C",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Per-Camera License",
      "tier": "Standard",
      "msrp": 200,
      "description": "Single IP camera connection license for Genetec Security Center Standard (GSC-BASE-S, up to 100 cameras max).",
      "keyFeatures": [
        "Licenses 1 IP camera on Genetec Security Center Standard (GSC-BASE-S)",
        "Supports H.264, H.265, Edge Recording, Trickling, and Camera Dewarping",
        "Pairs with ADV-CAM-S-1Y ($35/yr) / 3Y ($85) / 5Y ($130) Advantage maintenance"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-gsc-1cam-lic",
      "vendor": "Genetec",
      "model": "Genetec Omnicast Enterprise — 1 Camera Connection License",
      "sku": "GSC-Om-E-1C",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Per-Camera License",
      "tier": "Enterprise",
      "msrp": 325,
      "description": "Single IP camera connection license for Genetec Security Center Enterprise (GSC-BASE-E, supports single-sensor and single-IP multi-sensor cameras).",
      "keyFeatures": [
        "Licenses 1 IP camera or single-IP multi-sensor camera on Genetec Security Center Enterprise",
        "Supports H.264, H.265, Auxiliary Archiving, Standby Failover, and Cloud Archives",
        "Pairs with ADV-CAM-E-1Y ($55/yr) / 3Y ($135) / 5Y ($190) Advantage maintenance"
      ],
      "datasheetPath": "Datasheets/Genetec/SystemRequirements.pdf"
    },
    {
      "id": "genetec-gsc-om-s-1pac",
      "vendor": "Genetec",
      "model": "Genetec Omnicast Standard — 1 Analog Encoder Camera Connection",
      "sku": "GSC-OM-S-1PAC",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Per-Camera License",
      "tier": "Standard",
      "msrp": 60,
      "description": "Single analog camera channel connection (via supported video encoders) for Genetec Security Center Standard (GSC-BASE-S).",
      "keyFeatures": [
        "Discounted analog encoder channel connection for coax-to-IP migration deployments",
        "Compatible with Axis, Bosch, and Hanwha multi-channel video encoders"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-gsc-om-e-1pac",
      "vendor": "Genetec",
      "model": "Genetec Omnicast Enterprise — 1 Analog Encoder Camera Connection",
      "sku": "GSC-OM-E-1PAC",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Per-Camera License",
      "tier": "Enterprise",
      "msrp": 100,
      "description": "Single analog camera channel connection (via supported video encoders) for Genetec Security Center Enterprise (GSC-BASE-E).",
      "keyFeatures": [
        "Discounted analog encoder channel connection for Enterprise coax-to-IP migrations",
        "Supports full Enterprise archiving, failover, and federated viewing"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-gsc-om-e-1dv",
      "vendor": "Genetec",
      "model": "Genetec Omnicast Enterprise — 1 DVR/NVR Camera Input Connection",
      "sku": "GSC-Om-E-1DV",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Per-Camera License",
      "tier": "Enterprise",
      "msrp": 130,
      "description": "Single third-party DVR/NVR camera input connection for Genetec Security Center Enterprise.",
      "keyFeatures": [
        "Integrates legacy DVR/NVR camera channels into Security Desk for unified live and playback viewing"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-gsc-om-1bwc",
      "vendor": "Genetec",
      "model": "Genetec Omnicast — 1 Body-Worn Camera Connection License",
      "sku": "GSC-OM-E-1BWC",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Per-Camera License",
      "msrp": 325,
      "description": "Single body-wearable camera connection license (1 required per body-worn camera holder).",
      "keyFeatures": [
        "Automated docking station video offload and metadata ingestion into Security Center Archivers"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-gsc-sy-s-1re",
      "vendor": "Genetec",
      "model": "Genetec Synergis Standard — 1 Reader Connection (Genetec Hardware)",
      "sku": "GSC-SY-S-1RE",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Access Reader License",
      "tier": "Standard",
      "msrp": 65,
      "description": "Single Synergis Standard reader connection when access control hardware (Cloud Link / Axis Powered by Genetec / Mercury) is purchased from Genetec.",
      "keyFeatures": [
        "Discounted $65/reader connection when paired with Genetec-supplied Synergis hardware",
        "Requires ADV-RDR-S-1Y ($15/yr), 3Y ($35), or 5Y ($55) Advantage maintenance"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-gsc-sy-e-1re",
      "vendor": "Genetec",
      "model": "Genetec Synergis Enterprise — 1 Reader Connection (Genetec Hardware)",
      "sku": "GSC-SY-E-1RE",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Access Reader License",
      "tier": "Enterprise",
      "msrp": 125,
      "description": "Single Synergis Enterprise reader connection when access control hardware (Cloud Link / Axis Powered by Genetec / Mercury) is purchased from Genetec.",
      "keyFeatures": [
        "Discounted $125/reader connection when paired with Genetec-supplied Synergis hardware",
        "Requires ADV-RDR-E-1Y ($25/yr), 3Y ($60), or 5Y ($90) Advantage maintenance"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-gsc-sy-s-1r",
      "vendor": "Genetec",
      "model": "Genetec Synergis Standard — 1 External Reader Connection (Non-Genetec HW)",
      "sku": "GSC-Sy-S-1R",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Access Reader License",
      "tier": "Standard",
      "msrp": 175,
      "description": "Single Synergis Standard external reader connection required when access control hardware is not purchased from Genetec.",
      "keyFeatures": [
        "Supports third-party or existing Mercury/HID/Axis controllers on Synergis Standard (up to 100 readers)",
        "Requires ADV-RDR-S-1Y ($15/yr), 3Y ($35), or 5Y ($55) Advantage maintenance"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-gsc-sy-e-1r",
      "vendor": "Genetec",
      "model": "Genetec Synergis Enterprise — 1 External Reader Connection (Non-Genetec HW)",
      "sku": "GSC-Sy-E-1R",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Access Reader License",
      "tier": "Enterprise",
      "msrp": 260,
      "description": "Single Synergis Enterprise external reader connection required when access control hardware is not purchased from Genetec.",
      "keyFeatures": [
        "Supports third-party or existing controllers on Synergis Enterprise with Global Cardholder & Threat Level support",
        "Requires ADV-RDR-E-1Y ($25/yr), 3Y ($60), or 5Y ($90) Advantage maintenance"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-gsc-sy-1wr",
      "vendor": "Genetec",
      "model": "Genetec Synergis — 1 Wireless / PoE Electronic Lock Connection",
      "sku": "GSC-SY-E-1WR",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Access Reader License",
      "msrp": 90,
      "description": "Single license connection for supported wireless or PoE electronic locks (Assa Abloy Aperio, Schlage NDE/LE, SimonsVoss, Salto).",
      "keyFeatures": [
        "Discounted $90/lock connection for wireless/PoE electronic locks in Synergis"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-gsc-sy-vis-s",
      "vendor": "Genetec",
      "model": "Genetec Synergis Standard — Visitor Management Module",
      "sku": "GSC-Sy-S-Vis",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Access Add-On",
      "tier": "Standard",
      "msrp": 1000,
      "description": "Visitor Management Module for Synergis Standard enabling visitor pre-registration, check-in, badge printing, and escort tracking.",
      "keyFeatures": [
        "Native Security Desk visitor check-in/check-out workflow and temporary credential issuance"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-gsc-sy-vis-e",
      "vendor": "Genetec",
      "model": "Genetec Synergis Enterprise — Visitor Management Module",
      "sku": "GSC-Sy-E-Vis",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Access Add-On",
      "tier": "Enterprise",
      "msrp": 3000,
      "description": "Enterprise Visitor Management Module for Synergis Enterprise supporting multi-lobby visitor registration, badge printing, and host notifications.",
      "keyFeatures": [
        "Enterprise-wide visitor management across unlimited lobbies and Security Desk workstations"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-gsc-failover-1cam",
      "vendor": "Genetec",
      "model": "Genetec Omnicast Standby Archiver Failover — 1 Camera License",
      "sku": "GSC-Om-E-1FC",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Failover Add-On",
      "tier": "Enterprise",
      "msrp": 23,
      "description": "Hot-standby Archiver failover license per camera for mission-critical zero-downtime video retention (Enterprise tier).",
      "keyFeatures": [
        "Enables automatic hot-standby Archiver takeover if primary Archiver server or volume goes offline",
        "Seamless timeline stitching inside Genetec Security Desk"
      ],
      "datasheetPath": "Datasheets/Genetec/SystemRequirements.pdf"
    },
    {
      "id": "genetec-gsc-1fod",
      "vendor": "Genetec",
      "model": "Genetec Security Center Failover Directory License",
      "sku": "GSC-1FOD",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Failover Add-On",
      "tier": "Enterprise",
      "msrp": 1000,
      "description": "Enables a hot-standby Failover Directory role in Genetec Security Center Enterprise to guarantee continuous system login and orchestration.",
      "keyFeatures": [
        "Automatic real-time database synchronization and instant Directory failover",
        "Eliminates single point of failure for user authentication, schedules, and role management"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-gsc-standby-svr",
      "vendor": "Genetec",
      "model": "Genetec Security Center Standby Server License (HA Clustering)",
      "sku": "GSC-StandbyServer",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Failover Add-On",
      "tier": "Enterprise",
      "msrp": 1500,
      "description": "Standby server license for third-party fault-tolerant / high-availability clustering (NEC ExpressCluster / Windows Failover Cluster).",
      "keyFeatures": [
        "Authorizes a redundant hot-standby server node for third-party HA clustering",
        "Supports Directory and Archiver high-availability failover architectures"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-gsc-1u-client",
      "vendor": "Genetec",
      "model": "Genetec Security Desk / Web Client — 1 Additional User Connection",
      "sku": "GSC-1U",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Client License",
      "msrp": 300,
      "description": "Adds 1 concurrent Security Desk operator workstation or Web Client connection beyond the 5 connections included in the Base Package.",
      "keyFeatures": [
        "Licenses 1 additional concurrent Security Desk or Web Client operator session",
        "Note: Base packages already include 5 free concurrent Security Desk connections"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-gsc-1stu-site",
      "vendor": "Genetec",
      "model": "Genetec Unlimited Security Desk Client Connections — Site License",
      "sku": "GSC-1STU",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Client License",
      "tier": "Enterprise",
      "msrp": 12000,
      "description": "Enterprise site license granting unlimited concurrent Security Desk and Web Client connections (cost-effective at >45 workstations).",
      "keyFeatures": [
        "Unlimited concurrent Security Desk and Web Client operator sessions across the enterprise",
        "Requires Security Center Enterprise tier"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-gsc-1wu",
      "vendor": "Genetec",
      "model": "Genetec Security Center — 1 Web Client Connection",
      "sku": "GSC-1WU",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Client License",
      "msrp": 200,
      "description": "Single concurrent browser-based Security Center Web Client connection (included free at $0.00 in Enterprise GSC-BASE-E or when GSC-1STU Unlimited Client Site License is active).",
      "keyFeatures": [
        "Licenses 1 concurrent HTML5 Web Client connection for browser-based live video, playback, and alarm monitoring",
        "Included at $0.00 in Security Center Enterprise Base Package (GSC-BASE-E) and GSC-1STU Site License"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-gsc-1mobileu",
      "vendor": "Genetec",
      "model": "Genetec Mobile App — 1 Concurrent User Connection",
      "sku": "GSC-1MobileU",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Client License",
      "msrp": 250,
      "description": "Single concurrent user connection for the Genetec Mobile iOS/Android app (live/playback viewing, PTZ control, and mobile camera streaming).",
      "keyFeatures": [
        "Supports Genetec Mobile on iOS and Android smartphones/tablets",
        "Includes live video, timeline playback, alarm handling, and door unlock controls"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-pm-std-50",
      "vendor": "Genetec",
      "model": "Genetec Plan Manager Standard — Up to 50 Entities",
      "sku": "GSC-PM-STD-50",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Map Add-On",
      "msrp": 2350,
      "description": "Interactive vector/CAD floorplan mapping module for Security Desk supporting up to 50 total mapped entities (cameras, doors, intercoms).",
      "keyFeatures": [
        "Dynamic camera FOV cones, live inline video popups, and interactive alarm pinpointing on floorplans",
        "Licensed for up to 50 total system entities"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-pm-std-100",
      "vendor": "Genetec",
      "model": "Genetec Plan Manager Standard — Up to 100 Entities",
      "sku": "GSC-PM-STD-100",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Map Add-On",
      "msrp": 4250,
      "description": "Interactive vector/CAD floorplan mapping module for Security Desk supporting up to 100 total mapped entities.",
      "keyFeatures": [
        "Dynamic camera FOV cones, live inline video popups, and multi-floor navigation",
        "Licensed for up to 100 total system entities"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-pm-std-250",
      "vendor": "Genetec",
      "model": "Genetec Plan Manager Standard — Up to 250 Entities",
      "sku": "GSC-PM-STD-250",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Map Add-On",
      "msrp": 7050,
      "description": "Interactive vector/CAD floorplan mapping module for Security Desk supporting up to 250 total mapped entities.",
      "keyFeatures": [
        "Supports PDF, CAD, and raster floorplans with live device status and FOV cones",
        "Licensed for up to 250 total system entities"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-pm-std-500",
      "vendor": "Genetec",
      "model": "Genetec Plan Manager Standard — Up to 500 Entities",
      "sku": "GSC-PM-STD-500",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Map Add-On",
      "msrp": 9400,
      "description": "Interactive vector/CAD floorplan mapping module for Security Desk supporting up to 500 total mapped entities.",
      "keyFeatures": [
        "Supports PDF, CAD, and raster floorplans with live device status and FOV cones",
        "Licensed for up to 500 total system entities"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-pm-std-1000",
      "vendor": "Genetec",
      "model": "Genetec Plan Manager Standard — Up to 1,000 Entities",
      "sku": "GSC-PM-STD-1000",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Map Add-On",
      "msrp": 18800,
      "description": "Interactive vector/CAD floorplan mapping module for Security Desk supporting up to 1,000 total mapped entities.",
      "keyFeatures": [
        "Enterprise campus mapping with dynamic zoom layers and alarm tracking",
        "Licensed for up to 1,000 total system entities"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-pm-std-site",
      "vendor": "Genetec",
      "model": "Genetec Plan Manager Standard — Unlimited Site License",
      "sku": "GSC-PM-STD-SiteLicense",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Map Add-On",
      "msrp": 28250,
      "description": "Unlimited entity site license for Genetec Plan Manager interactive mapping across the entire enterprise.",
      "keyFeatures": [
        "Supports unlimited cameras, doors, intrusion zones, and intercoms on interactive maps",
        "Can be paired with GSC-PM-Advanced ($4,750) for Esri ArcGIS / Bing / Google GIS maps"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-ad-integration",
      "vendor": "Genetec",
      "model": "Genetec Active Directory User & Cardholder Synchronization",
      "sku": "GSC-1AD-USCH",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Enterprise Add-On",
      "msrp": 1720,
      "description": "Enables automated Active Directory (AD) synchronization for both Security Center operator accounts and Synergis cardholders.",
      "keyFeatures": [
        "Single Sign-On (SSO) and automated group-based privilege provisioning from Windows Active Directory",
        "Included in Enterprise or orderable as a unified AD User + Cardholder integration package"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-federation",
      "vendor": "Genetec",
      "model": "Genetec Security Center Federation Connection License",
      "sku": "GSC-1SCFED",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Enterprise Add-On",
      "msrp": 1000,
      "description": "Federates a remote Genetec Security Center site (>20 entities) into a central Enterprise head-end for unified monitoring and reporting.",
      "keyFeatures": [
        "Centralized monitoring, alarm handling, and reporting across multi-site Security Center systems",
        "For remote sites with <=20 entities, GSC-1SCFED-20 ($600) is also available"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-federation-20",
      "vendor": "Genetec",
      "model": "Genetec Security Center Federation Connection — Small Site (≤20 Entities)",
      "sku": "GSC-1SCFED-20",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Enterprise Add-On",
      "msrp": 600,
      "description": "Federates a small remote Genetec Security Center site (20 or fewer cameras/readers/LPR entities) into a central Enterprise head-end.",
      "keyFeatures": [
        "Cost-optimized Federation connection for branch sites with up to 20 total entities"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-kiwivision-privacy-1c",
      "vendor": "Genetec",
      "model": "Genetec KiwiVision Privacy Protector — 1 Camera Stream License",
      "sku": "GSC-OM-1PP300+",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Analytics License",
      "msrp": 250,
      "description": "Real-time dynamic pixelation/blurring of people and faces in live and recorded video to enforce privacy compliance.",
      "keyFeatures": [
        "Dynamically masks individuals in live video while preserving raw unmasked stream for authorized forensic export",
        "Runs on Streamvault SVA-100E (up to 28 streams) or SVA-1000E (up to 75 streams)"
      ],
      "datasheetPath": "Datasheets/Genetec/Datasheet_EN_Streamvault-SVA-1000E.pdf"
    },
    {
      "id": "genetec-kiwivision-security-1c",
      "vendor": "Genetec",
      "model": "Genetec KiwiVision Security Analytics (Single Scenario) — 1 Camera License",
      "sku": "GSC-OM-1VAS300+",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Analytics License",
      "msrp": 450,
      "description": "Licenses 1 camera stream for 1 KiwiVision Security scenario (Perimeter, Area, Direction, Object, Stopped Vehicle, or Tailgating).",
      "keyFeatures": [
        "Server-side video analytics for perimeter intrusion, loitering, tailgating, or object detection",
        "Runs on Streamvault SVA-100E or SVA-1000E analytics appliances"
      ],
      "datasheetPath": "Datasheets/Genetec/Datasheet_EN_Streamvault-SVA-1000E.pdf"
    },
    {
      "id": "genetec-kiwivision-vasu-1c",
      "vendor": "Genetec",
      "model": "Genetec KiwiVision Security Analytics (Unlimited Scenarios) — 1 Camera License",
      "sku": "GSC-OM-1VASU300+",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Analytics License",
      "msrp": 850,
      "description": "Licenses 1 camera stream for unlimited simultaneous KiwiVision Security scenarios (Perimeter, Area, Direction, Object, Stopped Vehicle, Tailgating).",
      "keyFeatures": [
        "Enables multiple simultaneous security analytics rules on a single camera stream"
      ],
      "datasheetPath": "Datasheets/Genetec/Datasheet_EN_Streamvault-SVA-1000E.pdf"
    },
    {
      "id": "genetec-kiwivision-pc-1c",
      "vendor": "Genetec",
      "model": "Genetec KiwiVision People Counter & Crowd Estimation — 1 Camera License",
      "sku": "GSC-OM-1PC300+",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Analytics License",
      "msrp": 450,
      "description": "Enables KiwiVision People Counter and Crowd Estimation analytics for 1 camera connection.",
      "keyFeatures": [
        "Directional people counting, occupancy tracking, and crowd density estimation"
      ],
      "datasheetPath": "Datasheets/Genetec/Datasheet_EN_Streamvault-SVA-1000E.pdf"
    },
    {
      "id": "genetec-autovu-base",
      "vendor": "Genetec",
      "model": "Genetec AutoVu Standard ALPR Base Package",
      "sku": "GSC-Av-S",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "LPR License",
      "msrp": 1495,
      "description": "Base software package for Genetec AutoVu Automatic License Plate Recognition (ALPR) hotlist matching, read archiving, and reporting.",
      "keyFeatures": [
        "Included at $0.00 in SC 5.13/5.14 GSC-BASE-S and GSC-BASE-E",
        "Requires GSC-Av-S-1SHP ($500) per fixed LPR camera connection"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-autovu-1shp",
      "vendor": "Genetec",
      "model": "Genetec AutoVu Fixed Sharp LPR — 1 Camera Connection License",
      "sku": "GSC-Av-S-1SHP",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "LPR License",
      "msrp": 500,
      "description": "Single fixed ALPR camera connection license for Genetec AutoVu (pairs with ADV-LPR-F maintenance).",
      "keyFeatures": [
        "Licenses 1 fixed LPR camera stream for license plate recognition and vehicle metadata capture",
        "Requires ADV-LPR-F-1Y ($80/yr), 3Y ($192), or 5Y ($280) Advantage maintenance"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-autovu-1patroller",
      "vendor": "Genetec",
      "model": "Genetec AutoVu Mobile Patroller — 1 Vehicle Connection License",
      "sku": "GSC-Av-S-1PATROLLER",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "LPR License",
      "msrp": 500,
      "description": "Single Genetec AutoVu Patroller mobile ALPR vehicle connection to Security Center.",
      "keyFeatures": [
        "Wireless hotlist synchronization and mobile ALPR read/hit offload to Security Center",
        "Requires ADV-LPR-M-1Y ($200/yr), 3Y ($480), or 5Y ($700) Advantage maintenance"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-sipelia-1sip",
      "vendor": "Genetec",
      "model": "Genetec Sipelia Communications Management — 1 Unified SIP Device Connection (SC 5.11–5.14)",
      "sku": "GSC-SIPELIA-1SIP",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Intercom License",
      "msrp": 250,
      "description": "Unified Sipelia 2.14+ SIP device connection license for Security Center 5.11–5.14 ($250 MSRP). Includes Sipelia Base Plugin, bidirectional audio/video Call Recording, Sipelia Server Failover, SIP Trunking, and Public Address (PA) paging in a single per-device SKU.",
      "keyFeatures": [
        "Unified SC 5.11–5.14 Sipelia SKU: includes Base, Call Recording, Failover, SIP Trunking, and Public Address without separate Base/STD/ADV/Trunk/PA SKUs",
        "Max 1 Sipelia Server role per Directory (dedicated expansion server recommended; native SIP video up to 720p — enroll 1080p+ intercom cameras as video units)",
        "Pairs with ADV-SIP-1Y ($40/yr), 3Y ($95), or 5Y ($140) Advantage maintenance"
      ],
      "datasheetPath": "Datasheets/Genetec/Plugins/EN.Sipelia User Guide 2.14.0.0.pdf"
    },
    {
      "id": "genetec-gsc-1ap-panel",
      "vendor": "Genetec",
      "model": "Genetec Intrusion Alarm Panel Connection (Bosch / DMP / Honeywell / DSC)",
      "sku": "GSC-1AP-Bosch",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Intrusion License",
      "msrp": 350,
      "description": "Single intrusion alarm control panel connection (Bosch B/G/MAP5000, DMP, Honeywell, DSC PowerSeries) in Security Center 5.13/5.14.",
      "keyFeatures": [
        "Arm/disarm intrusion areas, bypass zones, and link panel alarms to cameras in Security Desk",
        "No separate GSC-AP-Base required in SC 5.13+; pairs with ADV-1AP-1Y ($65), 3Y ($160), or 5Y ($230)"
      ],
      "datasheetPath": "Datasheets/Genetec/SupportedPlugins.pdf"
    },
    {
      "id": "genetec-gsc-iiot-1d",
      "vendor": "Genetec",
      "model": "Genetec Industrial IoT (BACnet / Modbus / SNMP / MQTT) — 1 Device Connection",
      "sku": "GSC-IIOT-1D",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "IIoT Plugin",
      "msrp": 149,
      "description": "Single Industrial IoT device connection for BACnet, Modbus, OPC Client, SNMP, MQTT, or TCP/HTTP integration.",
      "keyFeatures": [
        "Brings building management, environmental, power, and industrial telemetry into Security Center"
      ],
      "datasheetPath": "Datasheets/Genetec/SupportedPlugins.pdf"
    },
    {
      "id": "genetec-gsc-iiot-site",
      "vendor": "Genetec",
      "model": "Genetec Industrial IoT Plugin — Unlimited Site License (BACnet / Modbus / OPC / SNMP)",
      "sku": "GSC-IIOT",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "IIoT Plugin",
      "msrp": 6000,
      "description": "Unlimited site license for Genetec Industrial IoT plugin (BACnet, Modbus, OPC, HTTP, MQTT, SNMP, TCP) with unlimited data points.",
      "keyFeatures": [
        "Unlimited IIoT device and data point connections across all supported industrial/building protocols"
      ],
      "datasheetPath": "Datasheets/Genetec/SupportedPlugins.pdf"
    },
    {
      "id": "genetec-rsa-standard",
      "vendor": "Genetec",
      "model": "Genetec Restricted Security Area (RSA) Surveillance — Standard Package",
      "sku": "GSC-GAP-RSA-STA",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Perimeter RSA License",
      "msrp": 1000,
      "description": "Restricted Security Area (RSA) Surveillance Standard Package. Enables radar, LiDAR, and fence intrusion sensor event/alarm ingestion for Event-to-Action (no map target tracking; fence length not licensed).",
      "keyFeatures": [
        "Connects supported LiDAR, radar, and fence intrusion sensors into Security Center Event-to-Action triggers"
      ],
      "datasheetPath": "Datasheets/Genetec/Plugins/Genetec_RSA_Surveillance_Plugin_Datasheet.pdf"
    },
    {
      "id": "genetec-rsa-pro",
      "vendor": "Genetec",
      "model": "Genetec Restricted Security Area (RSA) Surveillance — Professional Package",
      "sku": "GSC-GAP-RSA-PRO",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Perimeter RSA License",
      "msrp": 7000,
      "description": "Restricted Security Area (RSA) Surveillance Professional Package. Full-featured dynamic map target tracking and PTZ handoff, capped at 20 Short-Range Sensors (SRS), 5 Radars (RAD), and 1 Fence PIDS (FEN) up to 10 km.",
      "keyFeatures": [
        "Dynamic map target tracking, threat fusion, and automatic PTZ slew-to-cue (up to 20 SRS, 5 Radars, 1 Fence PIDS up to 10 km)"
      ],
      "datasheetPath": "Datasheets/Genetec/Plugins/Genetec_RSA_Surveillance_Plugin_Datasheet.pdf"
    },
    {
      "id": "genetec-rsa-ent",
      "vendor": "Genetec",
      "model": "Genetec Restricted Security Area (RSA) Surveillance — Enterprise Package",
      "sku": "GSC-GAP-RSA-ENT",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Perimeter RSA License",
      "msrp": 14000,
      "description": "Restricted Security Area (RSA) Surveillance Enterprise Package. Unrestricted target tracking across unlimited Short-Range Sensors, Radars, and multi-zone Perimeter Fence systems.",
      "keyFeatures": [
        "Unlimited SRS, RAD, and FEN sensor capacity with flight/drone tracking and automated multi-PTZ target handoff"
      ],
      "datasheetPath": "Datasheets/Genetec/Plugins/Genetec_RSA_Surveillance_Plugin_Datasheet.pdf"
    },
    {
      "id": "genetec-cloud-archive-perf-1tb",
      "vendor": "Genetec",
      "model": "Genetec Cloud Archives — 1 TB Performance Tier (Cool-LRS, 1-Year US)",
      "sku": "SCS-CSP-USA-1TB-1Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Cloud Storage Subscription",
      "msrp": 257,
      "description": "1 TB of Genetec Cloud Archives storage in Performance Tier (Cool-LRS, min 30-day retention) for 1 year in US datacenter.",
      "keyFeatures": [
        "Instant on-demand video retrieval from cloud storage directly inside Security Desk"
      ],
      "datasheetPath": "Datasheets/Genetec/SystemRequirements.pdf"
    },
    {
      "id": "genetec-cloud-archive-lt-1tb",
      "vendor": "Genetec",
      "model": "Genetec Cloud Archives — 1 TB Long-Term Tier (Archive-LRS, 1-Year US)",
      "sku": "SCS-CSA-USA-1TB-1Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Cloud Storage Subscription",
      "msrp": 122,
      "description": "1 TB of Genetec Cloud Archives storage in Long-Term Tier (Archive-LRS, min 180-day retention) for 1 year in US datacenter.",
      "keyFeatures": [
        "Low-cost long-term compliance video retention in US cloud datacenter"
      ],
      "datasheetPath": "Datasheets/Genetec/SystemRequirements.pdf"
    },
    {
      "id": "genetec-clearance-1cam-1y",
      "vendor": "Genetec",
      "model": "Genetec Clearance Digital Evidence Management — 1 Camera Subscription (1-Year)",
      "sku": "CLR-1CCST1-US-1Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Evidence Management",
      "msrp": 24,
      "description": "Genetec Clearance camera subscription (1-Year) including unlimited users, unlimited cases, and 1 GB cloud evidence storage per camera.",
      "keyFeatures": [
        "Browser-based digital evidence management, redaction, and secure external sharing from Security Center"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-adv-cam-aio-1y",
      "vendor": "Genetec",
      "model": "Genetec Advantage Maintenance — 1 Streamvault AIO Camera (1-Year)",
      "sku": "ADV-CAM-AIO-1Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Annual SMA",
      "tier": "Streamvault AIO",
      "termYears": 1,
      "msrp": 25,
      "description": "Mandatory Genetec Advantage Software Maintenance Agreement (SMA) per Streamvault All-in-One camera connection (1-Year).",
      "keyFeatures": [
        "Includes Security Center version upgrades, firmware packs, and System Availability Monitor (SAM)"
      ],
      "datasheetPath": "Datasheets/Genetec/Datasheet_EN_Streamvault-SV-300E.pdf"
    },
    {
      "id": "genetec-adv-cam-aio-3y",
      "vendor": "Genetec",
      "model": "Genetec Advantage Maintenance — 1 Streamvault AIO Camera (3-Year)",
      "sku": "ADV-CAM-AIO-3Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Multi-Year SMA",
      "tier": "Streamvault AIO",
      "termYears": 3,
      "msrp": 60,
      "description": "3-Year Genetec Advantage Software Maintenance Agreement per Streamvault All-in-One camera connection.",
      "keyFeatures": [
        "3-Year multi-year discounted SMA for Streamvault AIO cameras"
      ],
      "datasheetPath": "Datasheets/Genetec/Datasheet_EN_Streamvault-SV-300E.pdf"
    },
    {
      "id": "genetec-adv-cam-aio-5y",
      "vendor": "Genetec",
      "model": "Genetec Advantage Maintenance — 1 Streamvault AIO Camera (5-Year)",
      "sku": "ADV-CAM-AIO-5Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Multi-Year SMA",
      "tier": "Streamvault AIO",
      "termYears": 5,
      "msrp": 85,
      "description": "5-Year Genetec Advantage Software Maintenance Agreement per Streamvault All-in-One camera connection.",
      "keyFeatures": [
        "5-Year multi-year discounted SMA for Streamvault AIO cameras"
      ],
      "datasheetPath": "Datasheets/Genetec/Datasheet_EN_Streamvault-SV-300E.pdf"
    },
    {
      "id": "genetec-adv-cam-s-1y",
      "vendor": "Genetec",
      "model": "Genetec Advantage Maintenance — 1 Omnicast Standard Camera (1-Year)",
      "sku": "ADV-CAM-S-1Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Annual SMA",
      "tier": "Standard",
      "termYears": 1,
      "msrp": 35,
      "description": "Mandatory Genetec Advantage Software Maintenance Agreement (SMA) per Omnicast Standard camera connection (1-Year).",
      "keyFeatures": [
        "Includes Security Center version upgrades, driver packs, and System Availability Monitor (SAM)"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-adv-cam-s-3y",
      "vendor": "Genetec",
      "model": "Genetec Advantage Maintenance — 1 Omnicast Standard Camera (3-Year)",
      "sku": "ADV-CAM-S-3Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Multi-Year SMA",
      "tier": "Standard",
      "termYears": 3,
      "msrp": 85,
      "description": "3-Year Genetec Advantage Software Maintenance Agreement (SMA) per Omnicast Standard camera connection.",
      "keyFeatures": [
        "Saves $20 per camera compared to three 1-year renewals"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-adv-cam-s-5y",
      "vendor": "Genetec",
      "model": "Genetec Advantage Maintenance — 1 Omnicast Standard Camera (5-Year)",
      "sku": "ADV-CAM-S-5Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Multi-Year SMA",
      "tier": "Standard",
      "termYears": 5,
      "msrp": 130,
      "description": "5-Year Genetec Advantage Software Maintenance Agreement (SMA) per Omnicast Standard camera connection.",
      "keyFeatures": [
        "Saves $45 per camera compared to five 1-year renewals"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-advantage-1cam-1yr",
      "vendor": "Genetec",
      "model": "Genetec Advantage Maintenance — 1 Omnicast Enterprise Camera (1-Year)",
      "sku": "ADV-CAM-E-1Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Annual SMA",
      "tier": "Enterprise",
      "termYears": 1,
      "msrp": 55,
      "description": "Mandatory 1-Year Genetec Advantage Software Maintenance Agreement (SMA) per Omnicast Enterprise camera connection.",
      "keyFeatures": [
        "Includes major/minor Security Center version upgrades, firmware driver packs, and technical support",
        "Access to Genetec System Availability Monitor (SAM) cloud health telemetry"
      ],
      "datasheetPath": "Datasheets/Genetec/SystemRequirements.pdf"
    },
    {
      "id": "genetec-adv-cam-e-3y",
      "vendor": "Genetec",
      "model": "Genetec Advantage Maintenance — 1 Omnicast Enterprise Camera (3-Year)",
      "sku": "ADV-CAM-E-3Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Multi-Year SMA",
      "tier": "Enterprise",
      "termYears": 3,
      "msrp": 135,
      "description": "3-Year Genetec Advantage Software Maintenance Agreement (SMA) per Omnicast Enterprise camera connection (includes multi-year discount).",
      "keyFeatures": [
        "3 years of major/minor Security Center software upgrades and cloud health monitoring",
        "Saves $30 per camera compared to three 1-year renewals"
      ],
      "datasheetPath": "Datasheets/Genetec/SystemRequirements.pdf"
    },
    {
      "id": "genetec-adv-cam-e-5y",
      "vendor": "Genetec",
      "model": "Genetec Advantage Maintenance — 1 Omnicast Enterprise Camera (5-Year)",
      "sku": "ADV-CAM-E-5Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Multi-Year SMA",
      "tier": "Enterprise",
      "termYears": 5,
      "msrp": 190,
      "description": "5-Year Genetec Advantage Software Maintenance Agreement (SMA) per Omnicast Enterprise camera connection (matches 5-year Streamvault warranty).",
      "keyFeatures": [
        "5 years of major/minor Security Center software upgrades and cloud health monitoring",
        "Saves $85 per camera compared to five 1-year renewals; aligns with 5-year Streamvault hardware warranty"
      ],
      "datasheetPath": "Datasheets/Genetec/SystemRequirements.pdf"
    },
    {
      "id": "genetec-adv-rdr-s-1y",
      "vendor": "Genetec",
      "model": "Genetec Advantage Maintenance — 1 Synergis Standard Reader (1-Year)",
      "sku": "ADV-RDR-S-1Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Annual SMA",
      "tier": "Standard",
      "termYears": 1,
      "msrp": 15,
      "description": "Mandatory 1-Year Genetec Advantage SMA per Synergis Standard reader connection.",
      "keyFeatures": [
        "Includes Synergis Softwire updates and reader/controller firmware packs"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-adv-rdr-s-3y",
      "vendor": "Genetec",
      "model": "Genetec Advantage Maintenance — 1 Synergis Standard Reader (3-Year)",
      "sku": "ADV-RDR-S-3Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Multi-Year SMA",
      "tier": "Standard",
      "termYears": 3,
      "msrp": 35,
      "description": "3-Year Genetec Advantage SMA per Synergis Standard reader connection.",
      "keyFeatures": [
        "Multi-year discounted SMA for Synergis Standard readers"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-adv-rdr-s-5y",
      "vendor": "Genetec",
      "model": "Genetec Advantage Maintenance — 1 Synergis Standard Reader (5-Year)",
      "sku": "ADV-RDR-S-5Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Multi-Year SMA",
      "tier": "Standard",
      "termYears": 5,
      "msrp": 55,
      "description": "5-Year Genetec Advantage SMA per Synergis Standard reader connection.",
      "keyFeatures": [
        "Multi-year discounted SMA for Synergis Standard readers"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-adv-rdr-e-1y",
      "vendor": "Genetec",
      "model": "Genetec Advantage Maintenance — 1 Synergis Enterprise Reader (1-Year)",
      "sku": "ADV-RDR-E-1Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Annual SMA",
      "tier": "Enterprise",
      "termYears": 1,
      "msrp": 25,
      "description": "Mandatory 1-Year Genetec Advantage SMA per Synergis Enterprise reader connection.",
      "keyFeatures": [
        "Includes Synergis Enterprise upgrades and Softwire firmware packs"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-adv-rdr-e-3y",
      "vendor": "Genetec",
      "model": "Genetec Advantage Maintenance — 1 Synergis Enterprise Reader (3-Year)",
      "sku": "ADV-RDR-E-3Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Multi-Year SMA",
      "tier": "Enterprise",
      "termYears": 3,
      "msrp": 60,
      "description": "3-Year Genetec Advantage SMA per Synergis Enterprise reader connection.",
      "keyFeatures": [
        "Saves $15/reader vs three 1-year renewals"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-adv-rdr-e-5y",
      "vendor": "Genetec",
      "model": "Genetec Advantage Maintenance — 1 Synergis Enterprise Reader (5-Year)",
      "sku": "ADV-RDR-E-5Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Multi-Year SMA",
      "tier": "Enterprise",
      "termYears": 5,
      "msrp": 90,
      "description": "5-Year Genetec Advantage SMA per Synergis Enterprise reader connection.",
      "keyFeatures": [
        "Saves $35/reader vs five 1-year renewals"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-adv-lpr-f-1y",
      "vendor": "Genetec",
      "model": "Genetec Advantage Maintenance — 1 Fixed Sharp LPR Camera (1-Year)",
      "sku": "ADV-LPR-F-1Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Annual SMA",
      "termYears": 1,
      "msrp": 80,
      "description": "1-Year Genetec Advantage Software Maintenance Agreement for 1 Fixed AutoVu Sharp LPR connection.",
      "keyFeatures": [
        "Includes AutoVu neural network OCR updates and plate library updates"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-adv-lpr-f-3y",
      "vendor": "Genetec",
      "model": "Genetec Advantage Maintenance — 1 Fixed Sharp LPR Camera (3-Year)",
      "sku": "ADV-LPR-F-3Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Multi-Year SMA",
      "termYears": 3,
      "msrp": 192,
      "description": "3-Year Genetec Advantage Software Maintenance Agreement for 1 Fixed AutoVu Sharp LPR connection.",
      "keyFeatures": [
        "Multi-year discounted SMA for AutoVu Fixed LPR"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-adv-lpr-f-5y",
      "vendor": "Genetec",
      "model": "Genetec Advantage Maintenance — 1 Fixed Sharp LPR Camera (5-Year)",
      "sku": "ADV-LPR-F-5Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Multi-Year SMA",
      "termYears": 5,
      "msrp": 280,
      "description": "5-Year Genetec Advantage Software Maintenance Agreement for 1 Fixed AutoVu Sharp LPR connection.",
      "keyFeatures": [
        "Multi-year discounted SMA for AutoVu Fixed LPR"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-adv-sip-1y",
      "vendor": "Genetec",
      "model": "Genetec Advantage Maintenance — 1 Sipelia Intercom Connection (1-Year)",
      "sku": "ADV-SIP-1Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Annual SMA",
      "termYears": 1,
      "msrp": 40,
      "description": "1-Year Genetec Advantage SMA per Sipelia SIP Intercom connection.",
      "keyFeatures": [
        "Mandatory annual SMA for GSC-SIPELIA-1SIP intercom stations"
      ],
      "datasheetPath": "Datasheets/Genetec/SupportedPlugins.pdf"
    },
    {
      "id": "genetec-adv-sip-3y",
      "vendor": "Genetec",
      "model": "Genetec Advantage Maintenance — 1 Sipelia Intercom Connection (3-Year)",
      "sku": "ADV-SIP-3Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Multi-Year SMA",
      "termYears": 3,
      "msrp": 95,
      "description": "3-Year Genetec Advantage SMA per Sipelia SIP Intercom connection.",
      "keyFeatures": [
        "3-Year discounted SMA for Sipelia intercom stations"
      ],
      "datasheetPath": "Datasheets/Genetec/SupportedPlugins.pdf"
    },
    {
      "id": "genetec-adv-sip-5y",
      "vendor": "Genetec",
      "model": "Genetec Advantage Maintenance — 1 Sipelia Intercom Connection (5-Year)",
      "sku": "ADV-SIP-5Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Multi-Year SMA",
      "termYears": 5,
      "msrp": 140,
      "description": "5-Year Genetec Advantage SMA per Sipelia SIP Intercom connection.",
      "keyFeatures": [
        "5-Year discounted SMA for Sipelia intercom stations"
      ],
      "datasheetPath": "Datasheets/Genetec/SupportedPlugins.pdf"
    },
    {
      "id": "genetec-adv-1ap-1y",
      "vendor": "Genetec",
      "model": "Genetec Advantage Maintenance — 1 Intrusion Alarm Panel (1-Year)",
      "sku": "ADV-1AP-1Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Annual SMA",
      "termYears": 1,
      "msrp": 65,
      "description": "Mandatory 1-Year Genetec Advantage SMA per Intrusion Alarm Panel connection.",
      "keyFeatures": [
        "Includes intrusion panel plugin updates and technical support"
      ],
      "datasheetPath": "Datasheets/Genetec/SupportedPlugins.pdf"
    },
    {
      "id": "genetec-adv-1ap-3y",
      "vendor": "Genetec",
      "model": "Genetec Advantage Maintenance — 1 Intrusion Alarm Panel (3-Year)",
      "sku": "ADV-1AP-3Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Multi-Year SMA",
      "termYears": 3,
      "msrp": 160,
      "description": "3-Year Genetec Advantage SMA per Intrusion Alarm Panel connection.",
      "keyFeatures": [
        "3-Year discounted SMA for Intrusion Alarm Panel connections"
      ],
      "datasheetPath": "Datasheets/Genetec/SupportedPlugins.pdf"
    },
    {
      "id": "genetec-adv-1ap-5y",
      "vendor": "Genetec",
      "model": "Genetec Advantage Maintenance — 1 Intrusion Alarm Panel (5-Year)",
      "sku": "ADV-1AP-5Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Multi-Year SMA",
      "termYears": 5,
      "msrp": 230,
      "description": "5-Year Genetec Advantage SMA per Intrusion Alarm Panel connection.",
      "keyFeatures": [
        "5-Year discounted SMA for Intrusion Alarm Panel connections"
      ],
      "datasheetPath": "Datasheets/Genetec/SupportedPlugins.pdf"
    },
    {
      "id": "genetec-adv-option-247-1y",
      "vendor": "Genetec",
      "model": "Genetec Advantage 24/7 Technical Assistance Center Option (1-Year)",
      "sku": "ADV-OPTION-247-1Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "24/7 TAC Support",
      "termYears": 1,
      "msrp": 6000,
      "description": "24/7/365 Genetec Technical Assistance Center (TAC) support option with 30-minute SLA callback (1-Year).",
      "keyFeatures": [
        "24/7 emergency TAC support with 30-minute guaranteed specialist callback"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-adv-option-247-3y",
      "vendor": "Genetec",
      "model": "Genetec Advantage 24/7 Technical Assistance Center Option (3-Year)",
      "sku": "ADV-OPTION-247-3Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "24/7 TAC Support",
      "termYears": 3,
      "msrp": 14400,
      "description": "24/7/365 Genetec Technical Assistance Center (TAC) support option with 30-minute SLA callback (3-Year).",
      "keyFeatures": [
        "Saves $3,600 vs three annual 24/7 support renewals"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-adv-option-247-5y",
      "vendor": "Genetec",
      "model": "Genetec Advantage 24/7 Technical Assistance Center Option (5-Year)",
      "sku": "ADV-OPTION-247-5Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "24/7 Technical Assistance Support",
      "termYears": 5,
      "msrp": 21000,
      "description": "24/7/365 Genetec Technical Assistance Center (TAC) support option with 30-minute SLA callback (5-Year).",
      "keyFeatures": [
        "Saves $9,000 vs five annual 24/7 support renewals"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-gsc-1sdk",
      "vendor": "Genetec",
      "model": "Genetec Security Center — 1 Generic Software Development Kit (SDK) Connection",
      "sku": "GSC-1SDK",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Software Development Kit Connection",
      "msrp": 250,
      "description": "One (1) generic Genetec Software Development Kit (SDK) connection for custom or third-party integrations.",
      "keyFeatures": [
        "Standard per-connection SDK license ($250 MSRP) used across 380+ certified third-party partner integrations",
        "Supports WebSDK and .NET SDK connections to Security Center Directory"
      ],
      "datasheetPath": "Datasheets/Genetec/SupportedPlugins.pdf"
    },
    {
      "id": "genetec-sdk-lsp-netlink",
      "vendor": "Genetec",
      "model": "Genetec Software Development Kit Connection — LifeSafety Power NetLink Integration",
      "sku": "GSC-1SDK-LSP-NETLINK",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Partner Software Development Kit Connection",
      "msrp": 250,
      "description": "One (1) Genetec Software Development Kit (SDK) connection for LifeSafety Power NetLink intelligent power supply monitoring.",
      "keyFeatures": [
        "Monitors AC/battery fault states, voltage/current telemetry, and remote power cycling in Security Desk"
      ],
      "datasheetPath": "Datasheets/Genetec/SupportedPlugins.pdf"
    },
    {
      "id": "genetec-sdk-amg-ndm",
      "vendor": "Genetec",
      "model": "Genetec Software Development Kit Connection — AMG Network Device Management",
      "sku": "GSC-1SDK-AMG-NDM",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Partner Software Development Kit Connection",
      "msrp": 250,
      "description": "One (1) Genetec Software Development Kit (SDK) connection for AMG Systems Network Device Management.",
      "keyFeatures": [
        "Integrates AMG managed industrial switches and PoE port diagnostics into Security Center"
      ],
      "datasheetPath": "Datasheets/Genetec/SupportedPlugins.pdf"
    },
    {
      "id": "genetec-sdk-allied-streamconnect",
      "vendor": "Genetec",
      "model": "Genetec Software Development Kit Connection — Allied Telesis StreamConnect v2.1",
      "sku": "GSC-1SDK-ALLIEDTELESIS-STREAMC",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Partner Software Development Kit Connection",
      "msrp": 250,
      "description": "One (1) Genetec Software Development Kit (SDK) connection instance for Allied Telesis StreamConnect v2.1 PoE switch management. Each unit adds 1 connection instance to the shared license pool (1 per Main/Expansion Archiver server + 1 per open ATI Switch Management task or Security Desk Monitoring tile widget; default 4 instances).",
      "keyFeatures": [
        "Shared license pool: 1 instance per Main/Expansion Archiver server + 1 per open Config Tool/Security Desk Switch Management task or Monitoring tile widget",
        "Requires Security Center 5.13.2.0+ and AlliedWare Plus 5.5.4+; supports Security Center Federation (v2.1+); not supported on VCS stacked switches"
      ],
      "datasheetPath": "Datasheets/Genetec/Plugins/StreamConnect_for_Genetec_v2_1_User_Guide.pdf"
    },
    {
      "id": "genetec-sdk-suprema-biostar",
      "vendor": "Genetec",
      "model": "Genetec Software Development Kit Connection — Suprema Plugin for Genetec (1 License = 2 Connections)",
      "sku": "GSC-1SDK-SUPREMA-READ",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Partner Software Development Kit Connection",
      "msrp": 250,
      "description": "One (1) Genetec SDK Connection license for Suprema Plugin for Genetec (GSC-1SDK-SUPREMA-READ, EN 102.00.SPG Page 16). One license supports 2 connections. Requires 3x GSC-1SDK-SUPREMA-READ per Server (2 Config Tool logins + 1 Security Desk login + 1 Suprema Extractor Plugin + 1 Suprema Device Plugin supporting up to 4 Cloud Links / 256 Suprema devices).",
      "keyFeatures": [
        "1 GSC-1SDK-SUPREMA-READ license supports 2 SDK connections; 3 licenses required per Genetec Server",
        "1 Suprema Device Plugin supports up to 4 dedicated Synergis Cloud Links (up to 256 Suprema devices; 50 recommended per Cloud Link)",
        "Also requires Suprema INT_GEN_GSC plugin license and 1x GSC-Sy-X-1R(E) reader license per door"
      ],
      "datasheetPath": "Datasheets/Genetec/Plugins/Suprema_Genetec_Security_Center_Integration.pdf"
    },
    {
      "id": "genetec-sy-e-1gchm",
      "vendor": "Genetec",
      "model": "Genetec Synergis Enterprise — 1 Global Cardholder Synchronizer / Management Connection",
      "sku": "GSC-Sy-E-1GCHM",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Global Cardholder Synchronizer License",
      "msrp": 1950,
      "description": "One (1) Global Cardholder Management (Global Cardholder Synchronizer) connection per remote Security Center system connecting to the central Synergis Enterprise system.",
      "keyFeatures": [
        "Synchronizes cardholders, credentials, and access groups across multiple independent Security Center systems",
        "Central system must be Synergis Enterprise; 1 license required per remote system connecting"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-sy-e-1gchmstu",
      "vendor": "Genetec",
      "model": "Genetec Synergis Enterprise — Global Cardholder Synchronizer Unlimited Site License",
      "sku": "GSC-SY-E-1GCHMSTU",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Global Cardholder Synchronizer Site License",
      "msrp": 78000,
      "description": "Unlimited Site License for Security Center Global Cardholder Management (Global Cardholder Synchronizer) connections across 40+ remote systems.",
      "keyFeatures": [
        "Unlimited remote Security Center system connections for global cardholder & credential synchronization"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-sdk-controlid-idbridge",
      "vendor": "Genetec",
      "model": "Genetec Software Development Kit Connection — Control iD iDBridge",
      "sku": "GSC-1SDK-CONTROLID-IDBRIDGE",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Partner Software Development Kit Connection",
      "msrp": 250,
      "description": "One (1) Genetec Software Development Kit (SDK) connection for Control iD with iDBridge middleware.",
      "keyFeatures": [
        "Synchronizes Control iD iDFace and iDAccess biometric readers with Synergis cardholders and access rules"
      ],
      "datasheetPath": "Datasheets/Genetec/Plugins/Genetec_Identity_Biometrics_Plugins_Datasheet.pdf"
    },
    {
      "id": "genetec-sdk-princeton-identity",
      "vendor": "Genetec",
      "model": "Genetec Software Development Kit Connection — Princeton Identity Access Control Suite",
      "sku": "GSC-1SDK-PRINCETONIDENTITY-ACS",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Partner Software Development Kit Connection",
      "msrp": 250,
      "description": "One (1) Genetec Software Development Kit (SDK) connection for Princeton Identity with Access Control Suite (Iris & Facial Biometrics).",
      "keyFeatures": [
        "Synchronizes Princeton Identity IOM Access200 iris and face biometric templates with Security Center"
      ],
      "datasheetPath": "Datasheets/Genetec/Plugins/Genetec_Identity_Biometrics_Plugins_Datasheet.pdf"
    },
    {
      "id": "genetec-sdk-corsight-ai",
      "vendor": "Genetec",
      "model": "Genetec Software Development Kit Connection — Corsight AI Fortify (Syfty Suite v1.1)",
      "sku": "GSC-1SDK-BAPS-SYFTYCORSIGHTAI",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Partner Software Development Kit Connection",
      "msrp": 250,
      "description": "One (1) Genetec Software Development Kit (SDK) connection for Syfty Suite v1.1 / Corsight AI Fortify real-time facial recognition (Default: 2 connections per server for Syfty Event Processor ServiceHost + Syfty Overlay Service / Plugin Role).",
      "keyFeatures": [
        "Syfty Suite v1.1: Web/Config Tool Dashboard (port 5200), Event Processor ServiceHost (SSE stream), Overlay Service, and Syfty AI Report task",
        "Requires H.264 high-res stream codec (H.265/MJPEG not supported) and Genetec Media Gateway role with RTSPS (Require TLS) disabled"
      ],
      "datasheetPath": "Datasheets/Genetec/Plugins/Corsight Syfty Genetec - User Guide 2026.pdf"
    },
    {
      "id": "genetec-sdk-briefcam",
      "vendor": "Genetec",
      "model": "Genetec Software Development Kit Connection — BriefCam Video Synopsis & Analytics",
      "sku": "GSC-1SDK-BRIEFCAM",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Partner Software Development Kit Connection",
      "msrp": 250,
      "description": "One (1) Genetec Software Development Kit (SDK) connection for BriefCam Video Synopsis (REVIEW / RESEARCH / RESPOND).",
      "keyFeatures": [
        "Formula: 1 for VSServer + 1 per Fetching/GPU node + 1 per Security Desk Embedded Viewer client (+1 spare)"
      ],
      "datasheetPath": "Datasheets/Genetec/Plugins/BriefCam_Corsight_Video_Analytics_Genetec_Integration.pdf"
    },
    {
      "id": "genetec-sdk-telaeris-xpressentry",
      "vendor": "Genetec",
      "model": "Genetec Software Development Kit Connection — Telaeris XpressEntry Handheld Badge & Mustering",
      "sku": "GSC-1SDK-TELAERIS-XPRESSENTRY",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Partner Software Development Kit Connection",
      "msrp": 250,
      "description": "One (1) Genetec Software Development Kit (SDK) connection for Telaeris XpressEntry Server handheld badge verification and emergency mustering.",
      "keyFeatures": [
        "Bi-directional cardholder, credential, and Synergis Cloud Link RIO activity synchronization with XpressEntry handhelds"
      ],
      "datasheetPath": "Datasheets/Genetec/Plugins/Telaeris_XPressEntry_Genetec_Integration.pdf"
    },
    {
      "id": "genetec-sdk-advancis-winguard",
      "vendor": "Genetec",
      "model": "Genetec Software Development Kit Connection — Advancis WinGuard PSIM Interface",
      "sku": "GSC-1SDK-ADVANCIS-WINGUARD",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Partner Software Development Kit Connection",
      "msrp": 250,
      "description": "One (1) Genetec Software Development Kit (SDK) connection for Advancis WinGuard Physical Security Information Management (PSIM) adapter.",
      "keyFeatures": [
        "Bi-directional video, access control, intrusion alarm, and dynamic state integration between Security Center and WinGuard"
      ],
      "datasheetPath": "Datasheets/Genetec/Plugins/Advancis_WinGuard_PSIM_Genetec_Integration.pdf"
    },
    {
      "id": "genetec-sdk-hid-is",
      "vendor": "Genetec",
      "model": "Genetec Software Development Kit Connection — HID Integration Services / Origo / FARGO",
      "sku": "GSC-1SDK-HID-IS",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Partner Software Development Kit Connection",
      "msrp": 250,
      "description": "One (1) Genetec Software Development Kit (SDK) connection for HID Integration Services, mobile credentials, and FARGO badge printing.",
      "keyFeatures": [
        "Synchronizes Synergis cardholders with HID Origo Mobile Access and HID SAFE / pivCLASS / FARGO"
      ],
      "datasheetPath": "Datasheets/Genetec/SupportedPlugins.pdf"
    },
    {
      "id": "genetec-sdk-schlage-wifilock",
      "vendor": "Genetec",
      "model": "Genetec Software Development Kit Connection — Schlage NDE/LE Wi-Fi Lock Server",
      "sku": "GSC-1SDK-SCHLAGE-WIFILOCK",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Partner Software Development Kit Connection",
      "msrp": 250,
      "description": "One (1) Genetec Software Development Kit (SDK) connection for Allegion Schlage NDE/LE Wi-Fi Lock Server.",
      "keyFeatures": [
        "Integrates Schlage NDE/LE wireless locks with Synergis cardholders and schedules"
      ],
      "datasheetPath": "Datasheets/Genetec/SupportedPlugins.pdf"
    },
    {
      "id": "genetec-sdk-aa-accentra",
      "vendor": "Genetec",
      "model": "Genetec Software Development Kit Connection — Assa Abloy Accentra",
      "sku": "GSC-1SDK-AA-ACCENTRA",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Partner Software Development Kit Connection",
      "msrp": 250,
      "description": "One (1) Genetec Software Development Kit (SDK) connection for Assa Abloy Accentra multi-family/commercial lock integration.",
      "keyFeatures": [
        "Synchronizes Assa Abloy Accentra electronic lock events and credentials with Security Center"
      ],
      "datasheetPath": "Datasheets/Genetec/SupportedPlugins.pdf"
    },
    {
      "id": "genetec-sdk-alcatraz-rock",
      "vendor": "Genetec",
      "model": "Genetec Software Development Kit Connection — Alcatraz AI The Rock Facial Authentication",
      "sku": "GSC-1SDK-ALCATRAZ-ROCK",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Partner Software Development Kit Connection",
      "msrp": 250,
      "description": "One (1) Genetec Software Development Kit (SDK) connection for Alcatraz AI The Rock 3D facial authentication.",
      "keyFeatures": [
        "Synchronizes cardholder profiles and tailgating alerts with Alcatraz AI The Rock"
      ],
      "datasheetPath": "Datasheets/Genetec/SupportedPlugins.pdf"
    },
    {
      "id": "genetec-sdk-raptor-connect",
      "vendor": "Genetec",
      "model": "Genetec Software Development Kit Connection — Raptor / Envoy / iLobby Visitor Management",
      "sku": "GSC-1SDK-RAPTOR-CONNECT",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Partner Software Development Kit Connection",
      "msrp": 250,
      "description": "One (1) Genetec Software Development Kit (SDK) connection for third-party Visitor Management (Raptor Connect, Envoy, iLobby, PassagePoint).",
      "keyFeatures": [
        "Automates visitor check-in credential provisioning and lockdown integration with Synergis"
      ],
      "datasheetPath": "Datasheets/Genetec/SupportedPlugins.pdf"
    },
    {
      "id": "genetec-sdk-omnilert-gundetect",
      "vendor": "Genetec",
      "model": "Genetec Software Development Kit Connection — Omnilert / Amberbox / EAGL Gunshot Detection",
      "sku": "GSC-1SDK-OMNILERT-GUNDETECT",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Partner Software Development Kit Connection",
      "msrp": 250,
      "description": "One (1) Genetec Software Development Kit (SDK) connection for visual/acoustic firearm and gunshot detection.",
      "keyFeatures": [
        "Triggers immediate camera call-up, door lockdown, and alarm workflows in Security Center"
      ],
      "datasheetPath": "Datasheets/Genetec/SupportedPlugins.pdf"
    },
    {
      "id": "genetec-sdk-senstar-nms",
      "vendor": "Genetec",
      "model": "Genetec Software Development Kit Connection — Senstar Network Manager Perimeter",
      "sku": "GSC-1SDK-SENSTAR-NMS",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Partner Software Development Kit Connection",
      "msrp": 250,
      "description": "One (1) Genetec Software Development Kit (SDK) connection for Senstar Network Manager perimeter intrusion sensors.",
      "keyFeatures": [
        "Integrates Senstar FiberPatrol, FlexZone, and OmniTrax perimeter zones into Security Center"
      ],
      "datasheetPath": "Datasheets/Genetec/SupportedPlugins.pdf"
    },
    {
      "id": "genetec-sdk-commend-duetto",
      "vendor": "Genetec",
      "model": "Genetec Software Development Kit Connection — Commend Intercom Interface",
      "sku": "GSC-1SDK-COMMEND-DUETTO",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Partner Software Development Kit Connection",
      "msrp": 250,
      "description": "One (1) Genetec Software Development Kit (SDK) connection for Commend Duetto / Symphony intercom interface.",
      "keyFeatures": [
        "Integrates Commend intercom call events, audio matrix states, and door release commands"
      ],
      "datasheetPath": "Datasheets/Genetec/SupportedPlugins.pdf"
    },
    {
      "id": "genetec-sipelia-base",
      "vendor": "Genetec",
      "model": "Genetec Sipelia — Communications Management Base Package",
      "sku": "GSC-Sipelia-Base",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Intercom Base Package",
      "msrp": 1500,
      "description": "Genetec Sipelia Base Package required when deploying Sipelia Standard/Advanced intercom stations or SIP trunks.",
      "keyFeatures": [
        "Enables Sipelia Plugin role on Security Center and operator VoIP call management in Security Desk"
      ],
      "datasheetPath": "Datasheets/Genetec/Plugins/Genetec_Sipelia_User_Guide.pdf"
    },
    {
      "id": "genetec-sipelia-1sip-std",
      "vendor": "Genetec",
      "model": "Genetec Sipelia — 1 Standard Intercom Station Connection",
      "sku": "GSC-Sipelia-1SIP-STD",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Intercom Station License",
      "msrp": 160,
      "description": "One (1) Sipelia Standard Connection to an SIP Intercom Station (requires GSC-Sipelia-Base).",
      "keyFeatures": [
        "Enables SIP intercom registration, ring groups, and audio/video call handling in Security Desk"
      ],
      "datasheetPath": "Datasheets/Genetec/Plugins/Genetec_Sipelia_User_Guide.pdf"
    },
    {
      "id": "genetec-adv-sip-s-1y",
      "vendor": "Genetec",
      "model": "Genetec Advantage Maintenance — 1 Sipelia Standard Intercom Connection (1-Year)",
      "sku": "ADV-SIP-S-1Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Annual Software Maintenance Agreement",
      "termYears": 1,
      "msrp": 25,
      "description": "1-Year Genetec Advantage Software Maintenance Agreement for 1 Sipelia Standard Intercom connection.",
      "keyFeatures": [
        "Mandatory Advantage maintenance for GSC-Sipelia-1SIP-STD (1-Year)"
      ],
      "datasheetPath": "Datasheets/Genetec/Plugins/Genetec_Sipelia_User_Guide.pdf"
    },
    {
      "id": "genetec-adv-sip-s-3y",
      "vendor": "Genetec",
      "model": "Genetec Advantage Maintenance — 1 Sipelia Standard Intercom Connection (3-Year)",
      "sku": "ADV-SIP-S-3Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Multi-Year Software Maintenance Agreement",
      "termYears": 3,
      "msrp": 60,
      "description": "3-Year Genetec Advantage Software Maintenance Agreement for 1 Sipelia Standard Intercom connection.",
      "keyFeatures": [
        "Mandatory Advantage maintenance for GSC-Sipelia-1SIP-STD (3-Year)"
      ],
      "datasheetPath": "Datasheets/Genetec/Plugins/Genetec_Sipelia_User_Guide.pdf"
    },
    {
      "id": "genetec-adv-sip-s-5y",
      "vendor": "Genetec",
      "model": "Genetec Advantage Maintenance — 1 Sipelia Standard Intercom Connection (5-Year)",
      "sku": "ADV-SIP-S-5Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Multi-Year Software Maintenance Agreement",
      "termYears": 5,
      "msrp": 87.5,
      "description": "5-Year Genetec Advantage Software Maintenance Agreement for 1 Sipelia Standard Intercom connection.",
      "keyFeatures": [
        "Mandatory Advantage maintenance for GSC-Sipelia-1SIP-STD (5-Year)"
      ],
      "datasheetPath": "Datasheets/Genetec/Plugins/Genetec_Sipelia_User_Guide.pdf"
    },
    {
      "id": "genetec-sipelia-1sip-adv",
      "vendor": "Genetec",
      "model": "Genetec Sipelia — 1 Advanced Intercom Add-On Connection (Failover & Call Recording)",
      "sku": "GSC-Sipelia-1SIP-ADV",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Intercom Advanced Add-On License",
      "msrp": 100,
      "description": "Advanced Add-on for 1 Sipelia Standard Connection providing Sipelia role failover and bidirectional audio/video call session recording (requires matching count of GSC-Sipelia-1SIP-STD).",
      "keyFeatures": [
        "Enables call session recording and Sipelia Plugin role failover; STD and ADV counts must match across system"
      ],
      "datasheetPath": "Datasheets/Genetec/Plugins/Genetec_Sipelia_User_Guide.pdf"
    },
    {
      "id": "genetec-adv-sip-a-1y",
      "vendor": "Genetec",
      "model": "Genetec Advantage Maintenance — 1 Sipelia Advanced Intercom Add-On (1-Year)",
      "sku": "ADV-SIP-A-1Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Annual Software Maintenance Agreement",
      "termYears": 1,
      "msrp": 15,
      "description": "1-Year Genetec Advantage Software Maintenance Agreement for 1 Sipelia Advanced Intercom add-on connection.",
      "keyFeatures": [
        "Mandatory Advantage maintenance for GSC-Sipelia-1SIP-ADV (1-Year)"
      ],
      "datasheetPath": "Datasheets/Genetec/Plugins/Genetec_Sipelia_User_Guide.pdf"
    },
    {
      "id": "genetec-adv-sip-a-3y",
      "vendor": "Genetec",
      "model": "Genetec Advantage Maintenance — 1 Sipelia Advanced Intercom Add-On (3-Year)",
      "sku": "ADV-SIP-A-3Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Multi-Year Software Maintenance Agreement",
      "termYears": 3,
      "msrp": 36,
      "description": "3-Year Genetec Advantage Software Maintenance Agreement for 1 Sipelia Advanced Intercom add-on connection.",
      "keyFeatures": [
        "Mandatory Advantage maintenance for GSC-Sipelia-1SIP-ADV (3-Year)"
      ],
      "datasheetPath": "Datasheets/Genetec/Plugins/Genetec_Sipelia_User_Guide.pdf"
    },
    {
      "id": "genetec-adv-sip-a-5y",
      "vendor": "Genetec",
      "model": "Genetec Advantage Maintenance — 1 Sipelia Advanced Intercom Add-On (5-Year)",
      "sku": "ADV-SIP-A-5Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Multi-Year Software Maintenance Agreement",
      "termYears": 5,
      "msrp": 52.5,
      "description": "5-Year Genetec Advantage Software Maintenance Agreement for 1 Sipelia Advanced Intercom add-on connection.",
      "keyFeatures": [
        "Mandatory Advantage maintenance for GSC-Sipelia-1SIP-ADV (5-Year)"
      ],
      "datasheetPath": "Datasheets/Genetec/Plugins/Genetec_Sipelia_User_Guide.pdf"
    },
    {
      "id": "genetec-rsa-1srs",
      "vendor": "Genetec",
      "model": "Genetec Restricted Security Area (RSA) — 1 Short-Range Tracking Sensor Connection (Quanergy LiDAR / Axis / Optex)",
      "sku": "GSC-GAP-RSA-1SRS",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "RSA Sensor Connection",
      "msrp": 175,
      "description": "One (1) Short-Range Tracking Sensor (SRS) connection for Restricted Security Area Surveillance (Quanergy M8 LiDAR / Qortex DTC, Axis D2xxx/Q1xxx/Perimeter Defender, Bosch IVA, Optex PIE-1, SightLogix, Ouster, Opsys, Magos SR-150/250/500).",
      "keyFeatures": [
        "1 license per LiDAR, laser, or short-range radar/video sensor; requires RSA Base Package"
      ],
      "datasheetPath": "Datasheets/Genetec/Plugins/Quanergy_Genetec_RSA_Integration.pdf"
    },
    {
      "id": "genetec-rsa-1rad",
      "vendor": "Genetec",
      "model": "Genetec Restricted Security Area (RSA) — 1 Radar Tracking Connection (SpotterRF / FLIR / Echodyne / Navtech)",
      "sku": "GSC-GAP-RSA-1RAD",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "RSA Radar Connection",
      "msrp": 1000,
      "description": "One (1) Radar Tracking connection for Restricted Security Area Surveillance (SpotterRF / Spotter Global C/CK/A/3D Series, Teledyne FLIR Ranger, Echodyne EchoGuard, Navtech Witness, Dedrone, Magos SR-1000).",
      "keyFeatures": [
        "1 license per ground or air tracking radar; requires RSA Base Package"
      ],
      "datasheetPath": "Datasheets/Genetec/Plugins/Genetec_RSA_Surveillance_Plugin_Datasheet.pdf"
    },
    {
      "id": "genetec-rsa-1fen",
      "vendor": "Genetec",
      "model": "Genetec Restricted Security Area (RSA) — 1 Perimeter Fence Intrusion System Connection (Southwest Microwave / Senstar)",
      "sku": "GSC-GAP-RSA-1FEN",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "RSA Perimeter Fence Connection",
      "msrp": 2000,
      "description": "One (1) Perimeter Fence Intrusion Detection System (PIDS) connection for Restricted Security Area Surveillance (Southwest Microwave INTREPID MicroPoint POE-S / 316-336 POE-S / Model 390-395, Senstar FiberPatrol/OmniTrax/FlexZone, Fiber SenSys EchoPoint, FFT Aura).",
      "keyFeatures": [
        "1 license per PIDS controller/headend; pinpoints fence intrusion coordinates on Security Center maps"
      ],
      "datasheetPath": "Datasheets/Genetec/Plugins/Genetec_RSA_Surveillance_Plugin_Datasheet.pdf"
    },
    {
      "id": "genetec-rsa-1km",
      "vendor": "Genetec",
      "model": "Genetec Restricted Security Area (RSA) — Up to 1 Kilometer Monitored Fence License",
      "sku": "GSC-GAP-RSA-1KM",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "RSA Fence Length License",
      "msrp": 2000,
      "description": "License for up to 1 km of monitored perimeter fence in Restricted Security Area Surveillance (requires GSC-GAP-RSA-1FEN in RSA Enterprise).",
      "keyFeatures": [
        "Covers up to 1 km of PIDS fence tracking in RSA Enterprise"
      ],
      "datasheetPath": "Datasheets/Genetec/Plugins/Genetec_RSA_Surveillance_Plugin_Datasheet.pdf"
    },
    {
      "id": "genetec-rsa-10km",
      "vendor": "Genetec",
      "model": "Genetec Restricted Security Area (RSA) — Up to 10 Kilometers Monitored Fence License",
      "sku": "GSC-GAP-RSA-10KM",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "RSA Fence Length License",
      "msrp": 5000,
      "description": "License for up to 10 km of monitored perimeter fence in Restricted Security Area Surveillance (requires GSC-GAP-RSA-1FEN in RSA Enterprise).",
      "keyFeatures": [
        "Covers up to 10 km of PIDS fence tracking in RSA Enterprise"
      ],
      "datasheetPath": "Datasheets/Genetec/Plugins/Genetec_RSA_Surveillance_Plugin_Datasheet.pdf"
    },
    {
      "id": "genetec-rsa-100km",
      "vendor": "Genetec",
      "model": "Genetec Restricted Security Area (RSA) — Up to 100 Kilometers Monitored Fence License",
      "sku": "GSC-GAP-RSA-100KM",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "RSA Fence Length License",
      "msrp": 15000,
      "description": "License for up to 100 km of monitored perimeter fence in Restricted Security Area Surveillance (requires GSC-GAP-RSA-1FEN in RSA Enterprise).",
      "keyFeatures": [
        "Covers up to 100 km of PIDS fence tracking in RSA Enterprise"
      ],
      "datasheetPath": "Datasheets/Genetec/Plugins/Genetec_RSA_Surveillance_Plugin_Datasheet.pdf"
    },
    {
      "id": "genetec-plugin-swm-rpmii",
      "vendor": "Genetec",
      "model": "Genetec Security Center — Southwest Microwave INTREPID RPM II Plugin (Per 5 RPM II Units)",
      "sku": "GSC-1PSWM-RPMII",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Perimeter Protection Plugin",
      "msrp": 6500,
      "description": "One (1) Southwest Microwave Remote Polling Module II (RPM II) plugin license supporting up to 5 INTREPID Series II RPM II units.",
      "keyFeatures": [
        "1 plugin license per 5 Southwest Microwave RPM II modules; requires Security Center Pro or Enterprise"
      ],
      "datasheetPath": "Datasheets/Genetec/Plugins/Genetec_RSA_Surveillance_Plugin_Datasheet.pdf"
    },
    {
      "id": "genetec-plugin-singlecard",
      "vendor": "Genetec",
      "model": "Genetec Security Center — Card Synchronization Plugin (Per 2 External Data Sources)",
      "sku": "GSC-1PSINGLECARD",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Identity Synchronization Plugin",
      "msrp": 4000,
      "description": "One (1) Software Single Card Solution (Card Synchronization 4.1.1) plugin license for up to 2 external data sources (SQL Server, Azure SQL, Microsoft Entra ID Graph API, Oracle 12c, ODBC, CSV).",
      "keyFeatures": [
        "Synchronizes cardholders, credentials, and access groups from 2 external HR/identity data sources"
      ],
      "datasheetPath": "Datasheets/Genetec/Plugins/Genetec_Identity_Biometrics_Plugins_Datasheet.pdf"
    },
    {
      "id": "genetec-plugin-morpho-biometrics",
      "vendor": "Genetec",
      "model": "Genetec Security Center — IDEMIA MorphoManager Biometrics Plugin",
      "sku": "GSC-1PMORPHOBIOMETRICS",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Biometric Integration Plugin",
      "msrp": 2500,
      "description": "One (1) IDEMIA Morpho Biometrics 3.1 Plugin license per Security Center system (certified with MorphoManager 9.8.6, 14.6.0.23, 15.3, and 16.6).",
      "keyFeatures": [
        "Synchronizes Synergis cardholders and biometric templates with IDEMIA MorphoWave, VisionPass, and Sigma readers"
      ],
      "datasheetPath": "Datasheets/Genetec/Plugins/Genetec_Identity_Biometrics_Plugins_Datasheet.pdf"
    },
    {
      "id": "genetec-plugin-idscanner",
      "vendor": "Genetec",
      "model": "Genetec Security Center — Document / Passport / Driver's License ID Scanner Plugin (Per Workstation)",
      "sku": "GSC-1PIDSCANNER",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Identity Enrollment Plugin",
      "msrp": 500,
      "description": "One (1) Document (Passport / Driver's License) ID Scanner 3.4.0 Plugin license per Security Desk client workstation.",
      "keyFeatures": [
        "Optical OCR/barcode capture of passports and driver's licenses directly into Synergis cardholder & visitor records"
      ],
      "datasheetPath": "Datasheets/Genetec/Plugins/Genetec_Identity_Biometrics_Plugins_Datasheet.pdf"
    },
    {
      "id": "genetec-plugin-medeco-base",
      "vendor": "Genetec",
      "model": "Genetec Security Center — Medeco XT Intelligent Key Management Base Plugin",
      "sku": "GSC-1PMEDECOBASE",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Intelligent Key Base Plugin",
      "msrp": 1000,
      "description": "One (1) Medeco XT 3.1.1 Base intelligent key management plugin per Security Center system (requires GSC-1P-OFFLINELOCK-1L per Medeco cylinder/lock).",
      "keyFeatures": [
        "Manages Medeco XT G2/G3S/G4 keys, USB/IPD programming stations, and cylinder audit trails in Security Center"
      ],
      "datasheetPath": "Datasheets/Genetec/Plugins/Genetec_Medeco_Key_Asset_Management_Datasheet.pdf"
    },
    {
      "id": "genetec-plugin-offlinelock-1l",
      "vendor": "Genetec",
      "model": "Genetec Security Center — 1 Medeco XT / CLIQ Offline Intelligent Lock Cylinder Connection",
      "sku": "GSC-1P-OFFLINELOCK-1L",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Offline Intelligent Lock Connection",
      "msrp": 40,
      "description": "One (1) Offline Lock connection license per Medeco XT or ASSA ABLOY CLIQ intelligent lock/cylinder (requires GSC-1PMEDECOBASE).",
      "keyFeatures": [
        "1 license required per Medeco XT cylinder/padlock"
      ],
      "datasheetPath": "Datasheets/Genetec/Plugins/Genetec_Medeco_Key_Asset_Management_Datasheet.pdf"
    },
    {
      "id": "genetec-clearid-id-1y",
      "vendor": "Genetec",
      "model": "Genetec ClearID — 1 Active Identity Subscription (1-Year, 1 to 19,999 Tier)",
      "sku": "CID-IDENTITY-1Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "ClearID Identity Subscription",
      "termYears": 1,
      "msrp": 7,
      "description": "One (1) Genetec ClearID active identity license for 1 year (Volume tier: 1 to 19,999 identities; $5/id at 20k+, $4/id at 50k+, $2.50/id at 100k+).",
      "keyFeatures": [
        "Cloud-automated physical identity lifecycle, self-service access requests, area owner approvals, and Synergis synchronization"
      ],
      "datasheetPath": "Datasheets/Genetec/Plugins/Genetec_ClearID_Plugin_Datasheet.pdf"
    },
    {
      "id": "genetec-clearid-id-3y",
      "vendor": "Genetec",
      "model": "Genetec ClearID — 1 Active Identity Subscription (3-Year, 1 to 19,999 Tier)",
      "sku": "CID-IDENTITY-3Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "ClearID Identity Subscription",
      "termYears": 3,
      "msrp": 18.06,
      "description": "One (1) Genetec ClearID active identity license for 3 years (Volume tier: 1 to 19,999 identities; $12.90/id at 20k+, $10.32/id at 50k+, $6.45/id at 100k+).",
      "keyFeatures": [
        "3-Year ClearID identity lifecycle & governance subscription"
      ],
      "datasheetPath": "Datasheets/Genetec/Plugins/Genetec_ClearID_Plugin_Datasheet.pdf"
    },
    {
      "id": "genetec-clearid-id-5y",
      "vendor": "Genetec",
      "model": "Genetec ClearID — 1 Active Identity Subscription (5-Year, 1 to 19,999 Tier)",
      "sku": "CID-IDENTITY-5Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "ClearID Identity Subscription",
      "termYears": 5,
      "msrp": 28,
      "description": "One (1) Genetec ClearID active identity license for 5 years (Volume tier: 1 to 19,999 identities; $20/id at 20k+, $16/id at 50k+, $10/id at 100k+).",
      "keyFeatures": [
        "5-Year ClearID identity lifecycle & governance subscription"
      ],
      "datasheetPath": "Datasheets/Genetec/Plugins/Genetec_ClearID_Plugin_Datasheet.pdf"
    },
    {
      "id": "genetec-clearid-kiosk-1y",
      "vendor": "Genetec",
      "model": "Genetec ClearID — 1 Self-Service Visitor Kiosk License (1-Year)",
      "sku": "CID-KIOSK-LIC-1Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "ClearID Visitor Kiosk Subscription",
      "termYears": 1,
      "msrp": 2000,
      "description": "One (1) Genetec ClearID Self-Service Visitor Kiosk license for 1 year.",
      "keyFeatures": [
        "Enables iPad self-service visitor check-in and badge printing kiosk"
      ],
      "datasheetPath": "Datasheets/Genetec/Plugins/Genetec_ClearID_Plugin_Datasheet.pdf"
    },
    {
      "id": "genetec-clearid-kiosk-3y",
      "vendor": "Genetec",
      "model": "Genetec ClearID — 1 Self-Service Visitor Kiosk License (3-Year)",
      "sku": "CID-KIOSK-LIC-3Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "ClearID Visitor Kiosk Subscription",
      "termYears": 3,
      "msrp": 5100,
      "description": "One (1) Genetec ClearID Self-Service Visitor Kiosk license for 3 years.",
      "keyFeatures": [
        "Enables iPad self-service visitor check-in and badge printing kiosk (3-Year)"
      ],
      "datasheetPath": "Datasheets/Genetec/Plugins/Genetec_ClearID_Plugin_Datasheet.pdf"
    },
    {
      "id": "genetec-clearid-kiosk-5y",
      "vendor": "Genetec",
      "model": "Genetec ClearID — 1 Self-Service Visitor Kiosk License (5-Year)",
      "sku": "CID-KIOSK-LIC-5Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "ClearID Visitor Kiosk Subscription",
      "termYears": 5,
      "msrp": 8000,
      "description": "One (1) Genetec ClearID Self-Service Visitor Kiosk license for 5 years.",
      "keyFeatures": [
        "Enables iPad self-service visitor check-in and badge printing kiosk (5-Year)"
      ],
      "datasheetPath": "Datasheets/Genetec/Plugins/Genetec_ClearID_Plugin_Datasheet.pdf"
    },
    {
      "id": "genetec-gsc-1mobilestu",
      "vendor": "Genetec",
      "model": "Genetec Security Center — Unlimited Mobile Application Site License",
      "sku": "GSC-1MobileSTU",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Site Client License",
      "msrp": 10000,
      "description": "Unlimited Site License for Genetec Mobile iOS/Android application connections (cost-effective at 40+ mobile users).",
      "keyFeatures": [
        "Unlimited concurrent Genetec Mobile app connections across the site; replaces individual $250 GSC-1MobileU licenses"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-gsc-sv-aio-1r",
      "vendor": "Genetec",
      "model": "Genetec Streamvault All-in-One — 1 Synergis Access Control Reader Connection",
      "sku": "GSC-SV-AIO-1R",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Access Control Reader License",
      "tier": "AIO",
      "msrp": 175,
      "description": "One (1) Synergis Access Control Reader connection for Streamvault All-in-One Appliances (SV-100E & SV-300E).",
      "keyFeatures": [
        "Discounted Streamvault All-in-One reader connection ($175 MSRP)"
      ],
      "datasheetPath": "Datasheets/Genetec/Datasheet_EN_Streamvault-SV-300E.pdf"
    },
    {
      "id": "genetec-adv-rdr-aio-1y",
      "vendor": "Genetec",
      "model": "Genetec Advantage Maintenance — 1 Streamvault All-in-One Reader (1-Year)",
      "sku": "ADV-RDR-AIO-1Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Annual Software Maintenance Agreement",
      "tier": "AIO",
      "termYears": 1,
      "msrp": 9,
      "description": "Mandatory 1-Year Genetec Advantage Software Maintenance Agreement per Streamvault All-in-One reader connection.",
      "keyFeatures": [
        "1-Year Advantage Software Maintenance Agreement for GSC-SV-AIO-1R"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-adv-rdr-aio-3y",
      "vendor": "Genetec",
      "model": "Genetec Advantage Maintenance — 1 Streamvault All-in-One Reader (3-Year)",
      "sku": "ADV-RDR-AIO-3Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Multi-Year Software Maintenance Agreement",
      "tier": "AIO",
      "termYears": 3,
      "msrp": 22,
      "description": "3-Year Genetec Advantage Software Maintenance Agreement per Streamvault All-in-One reader connection.",
      "keyFeatures": [
        "3-Year discounted Software Maintenance Agreement for GSC-SV-AIO-1R"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-adv-rdr-aio-5y",
      "vendor": "Genetec",
      "model": "Genetec Advantage Maintenance — 1 Streamvault All-in-One Reader (5-Year)",
      "sku": "ADV-RDR-AIO-5Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Multi-Year Software Maintenance Agreement",
      "tier": "AIO",
      "termYears": 5,
      "msrp": 30,
      "description": "5-Year Genetec Advantage Software Maintenance Agreement per Streamvault All-in-One reader connection.",
      "keyFeatures": [
        "5-Year discounted Software Maintenance Agreement for GSC-SV-AIO-1R"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-gsc-sv-aio-1pac",
      "vendor": "Genetec",
      "model": "Genetec Streamvault All-in-One — 1 Analog Video Encoder Channel Connection",
      "sku": "GSC-SV-AIO-1PAC",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Analog Encoder License",
      "tier": "AIO",
      "msrp": 36,
      "description": "One (1) analog video encoder channel connection for Streamvault All-in-One Appliances.",
      "keyFeatures": [
        "Discounted analog encoder channel connection for Streamvault SV-100E/SV-300E"
      ],
      "datasheetPath": "Datasheets/Genetec/Datasheet_EN_Streamvault-SV-300E.pdf"
    },
    {
      "id": "genetec-intrusion-dmp",
      "vendor": "Genetec",
      "model": "Genetec Security Center — 1 Digital Monitoring Products (DMP XR150/XR500/XR550) Intrusion Panel Connection",
      "sku": "GSC-1AP-DMP",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Intrusion Alarm Panel License",
      "msrp": 350,
      "description": "One (1) Digital Monitoring Products (DMP XR500N, XR500E, XR150DN, XR550DN, XR550INT) intrusion alarm panel connection in Security Center (DMP Extension 4.5.0). Max 100 DMP panels / 8,800 entities / 70 events/sec per Intrusion Manager role (up to 20 roles / 2,000 panels per Directory).",
      "keyFeatures": [
        "1 license per DMP panel; GSC-AP-BASE included at $0 in SC 5.11+; max 100 DMP panels & 8,800 entities per Intrusion Manager role",
        "Requires Synergis for DMP user/cardholder sync (Wiegand H10302 37-bit) and Omnicast Pro/Enterprise for camera-to-area linking (Note: XR150FC/XR550FC FIRE keypads incompatible)",
        "Pairs with ADV-1AP-1Y ($65/yr), 3Y ($160), or 5Y ($230) Advantage maintenance"
      ],
      "datasheetPath": "Datasheets/Genetec/Plugins/EN.DMP Intrusion Panel Extension Guide 4.5.0.pdf"
    },
    {
      "id": "genetec-intrusion-dsc",
      "vendor": "Genetec",
      "model": "Genetec Security Center — 1 Digital Security Controls (DSC PowerSeries) Intrusion Alarm Panel Connection",
      "sku": "GSC-1AP-DSC",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Intrusion Alarm Panel License",
      "msrp": 350,
      "description": "One (1) Digital Security Controls (DSC PowerSeries Neo/Pro) intrusion alarm panel connection in Security Center.",
      "keyFeatures": [
        "1 part per DSC panel; no separate Intrusion Base license required in Security Center 5.11+"
      ],
      "datasheetPath": "Datasheets/Genetec/SupportedPlugins.pdf"
    },
    {
      "id": "genetec-intrusion-honeywell",
      "vendor": "Genetec",
      "model": "Genetec Security Center — 1 Honeywell Vista / Dimension Intrusion Alarm Panel Connection",
      "sku": "GSC-1AP-CDC3-HW",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Intrusion Alarm Panel License",
      "msrp": 350,
      "description": "One (1) Honeywell Vista / Galaxy Dimension intrusion alarm panel connection in Security Center.",
      "keyFeatures": [
        "1 part per Honeywell panel; no separate Intrusion Base license required in Security Center 5.11+"
      ],
      "datasheetPath": "Datasheets/Genetec/SupportedPlugins.pdf"
    },
    {
      "id": "genetec-intrusion-bosch-map5000",
      "vendor": "Genetec",
      "model": "Genetec Security Center — 1 Bosch MAP5000 Intrusion Alarm Panel Connection",
      "sku": "GSC-1AP-BOSCHMAP5000",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Intrusion Alarm Panel License",
      "msrp": 350,
      "description": "One (1) Bosch MAP5000 modular intrusion alarm panel connection in Security Center.",
      "keyFeatures": [
        "1 part per Bosch MAP5000 panel"
      ],
      "datasheetPath": "Datasheets/Genetec/SupportedPlugins.pdf"
    },
    {
      "id": "genetec-intrusion-vanderbilt-spc",
      "vendor": "Genetec",
      "model": "Genetec Security Center — 1 Vanderbilt SPC Intrusion Alarm Panel Connection",
      "sku": "GSC-1AP-CDC2-SPC",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Intrusion Alarm Panel License",
      "msrp": 350,
      "description": "One (1) Vanderbilt SPC intrusion alarm panel connection in Security Center.",
      "keyFeatures": [
        "1 part per Vanderbilt SPC panel"
      ],
      "datasheetPath": "Datasheets/Genetec/SupportedPlugins.pdf"
    },
    {
      "id": "genetec-sipelia-1trunk",
      "vendor": "Genetec",
      "model": "Genetec Sipelia — 1 Session Initiation Protocol (SIP) Trunk Connection",
      "sku": "GSC-Sipelia-1Trunk",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Intercom SIP Trunk License",
      "msrp": 550,
      "description": "One (1) Session Initiation Protocol (SIP) trunk connection to an external hardware intercom server or VoIP PBX provider.",
      "keyFeatures": [
        "Bridges Sipelia Communications Management with Cisco CallManager, Avaya, Commend, Zenitel, or VoIP PBX trunks"
      ],
      "datasheetPath": "Datasheets/Genetec/Plugins/Genetec_Sipelia_User_Guide.pdf"
    },
    {
      "id": "genetec-sipelia-1pa",
      "vendor": "Genetec",
      "model": "Genetec Sipelia — 1 Public Address (PA) System Connection",
      "sku": "GSC-SIPELIA-1PA",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Public Address License",
      "msrp": 550,
      "description": "One (1) Public Address (PA) system connection per Security Center system.",
      "keyFeatures": [
        "Enables live voice paging and pre-recorded emergency broadcast announcements from Security Desk"
      ],
      "datasheetPath": "Datasheets/Genetec/Plugins/Genetec_Sipelia_User_Guide.pdf"
    },
    {
      "id": "genetec-stratocast-fed",
      "vendor": "Genetec",
      "model": "Genetec Omnicast — 1 Stratocast Hybrid Cloud Site Federation Connection",
      "sku": "GSC-Om-E-1CCFED",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Hybrid Cloud Federation License",
      "msrp": 125,
      "description": "One (1) Federation connection for a remote site using Stratocast cloud-connected cameras.",
      "keyFeatures": [
        "Federates remote Stratocast cloud camera sites into central Security Center Enterprise"
      ],
      "datasheetPath": "Datasheets/Genetec/ProductCompatability.pdf"
    },
    {
      "id": "genetec-plugin-elevator-dispatch",
      "vendor": "Genetec",
      "model": "Genetec Security Center — 1 Elevator Destination Dispatch Plugin (Otis Compass / KONE / TKE / MCE)",
      "sku": "GSC-1POTIS-COMPASS",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Elevator Dispatch Plugin",
      "msrp": 8000,
      "description": "One (1) Elevator Destination Dispatch System Plugin (Otis Compass GSC-1POTIS-COMPASS, KONE GSC-1P-KONE, ThyssenKrupp GSC-1P-TKDISPATCH, or MCE Sentry GSC-1P-MCESENTRY).",
      "keyFeatures": [
        "Integrates high-rise elevator destination dispatch kiosks and turnstiles with Synergis cardholder access groups"
      ],
      "datasheetPath": "Datasheets/Genetec/Plugins/Advancis_WinGuard_PSIM_Genetec_Integration.pdf"
    },
    {
      "id": "genetec-plugin-opc-server",
      "vendor": "Genetec",
      "model": "Genetec Security Center — 1 Open Platform Communications (OPC) Server Plugin",
      "sku": "GSC-1POPC-S",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Building Automation Plugin",
      "msrp": 8000,
      "description": "One (1) Open Platform Communications (OPC) Server Plugin exposing Security Center entities and states to SCADA/BMS systems.",
      "keyFeatures": [
        "Exposes Security Center alarms, doors, and camera states to external SCADA and Building Management Systems"
      ],
      "datasheetPath": "Datasheets/Genetec/Plugins/Advancis_WinGuard_PSIM_Genetec_Integration.pdf"
    },
    {
      "id": "genetec-plugin-keycabinet-base",
      "vendor": "Genetec",
      "model": "Genetec Security Center — 1 Key & Asset Management Base Plugin (Morse Watchmans / Traka / Deister)",
      "sku": "GSC-1P-KEYCABINETBASE",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Key Cabinet Management Plugin",
      "msrp": 1500,
      "description": "One (1) Key and Asset Management Base Plugin per Security Center system (use with per-cabinet connections at $500/cabinet).",
      "keyFeatures": [
        "Synchronizes Synergis cardholders and key privileges with Morse Watchmans KeyWatcher, Traka, and Deister ProxSafe"
      ],
      "datasheetPath": "Datasheets/Genetec/Plugins/Genetec_Medeco_Key_Asset_Management_Datasheet.pdf"
    },
    {
      "id": "genetec-plugin-keycabinet-1cab",
      "vendor": "Genetec",
      "model": "Genetec Security Center — 1 Key Cabinet Connection (Morse Watchmans / Traka / Deister / SAM)",
      "sku": "GSC-1PKEYWATCHER",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Key Cabinet Connection",
      "msrp": 500,
      "description": "One (1) Key Cabinet Connection license for Morse Watchmans KeyWatcher, Traka, Deister ProxSafe, or Key Systems SAM.",
      "keyFeatures": [
        "Requires 1x GSC-1P-KEYCABINETBASE ($1,500) per system"
      ],
      "datasheetPath": "Datasheets/Genetec/Plugins/Genetec_Medeco_Key_Asset_Management_Datasheet.pdf"
    },
    {
      "id": "genetec-adv-mc-1opp-1y",
      "vendor": "Genetec",
      "model": "Genetec Mission Control — 1 Concurrent Operator Connection & Maintenance (1-Year)",
      "sku": "ADV-MC-1OPP-1Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Mission Control Operator License",
      "termYears": 1,
      "msrp": 3000,
      "description": "Genetec Mission Control 3.4.1.0 collaborative decision management and Standard Operating Procedure (SOP) automation per concurrent operator (1-Year, up to 300 max concurrent connections). Incident Manager role must NOT be co-hosted on the Directory server; SQL Server Standard required above 50 GB (~150 KB/incident); HA requires 3-node RabbitMQ 3.13.7.19 cluster.",
      "keyFeatures": [
        "Includes GSC-MC-1Opp ($0 Base) + mandatory 1-Year Mission Control Operator Advantage ($3,000)",
        "Requires SC Enterprise 5.14; 1–4 operators = Xeon E-2434 16GB RAM; 5+ operators = Dual Xeon Silver 4416+ 40-Core 64GB RAM 10GbE; isolate Incident Manager from Directory"
      ],
      "datasheetPath": "Datasheets/Genetec/Plugins/EN.Genetec Mission Control Deployment Guide 3.4.1.0.pdf"
    },
    {
      "id": "genetec-adv-mc-1opp-3y",
      "vendor": "Genetec",
      "model": "Genetec Mission Control — 1 Concurrent Operator Connection & Maintenance (3-Year)",
      "sku": "ADV-MC-1OPP-3Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Mission Control Operator License",
      "termYears": 3,
      "msrp": 7200,
      "description": "Genetec Mission Control 3.4.1.0 collaborative decision management per concurrent operator (3-Year). Incident Manager role must NOT be co-hosted on the Directory server.",
      "keyFeatures": [
        "Includes GSC-MC-1Opp ($0 Base) + mandatory 3-Year Mission Control Operator Advantage ($7,200)",
        "Requires SC Enterprise 5.14; 3-node RabbitMQ 3.13.7.19 cluster required for RabbitMQ HA failover"
      ],
      "datasheetPath": "Datasheets/Genetec/Plugins/EN.Genetec Mission Control Deployment Guide 3.4.1.0.pdf"
    },
    {
      "id": "genetec-adv-mc-1opp-5y",
      "vendor": "Genetec",
      "model": "Genetec Mission Control — 1 Concurrent Operator Connection & Maintenance (5-Year)",
      "sku": "ADV-MC-1OPP-5Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Mission Control Operator License",
      "termYears": 5,
      "msrp": 10500,
      "description": "Genetec Mission Control 3.4.1.0 collaborative decision management per concurrent operator (5-Year). Incident Manager role must NOT be co-hosted on the Directory server.",
      "keyFeatures": [
        "Includes GSC-MC-1Opp ($0 Base) + mandatory 5-Year Mission Control Operator Advantage ($10,500)",
        "Requires SC Enterprise 5.14; SQL Server Standard required when Incident Document DB exceeds SQL Express 50GB limit"
      ],
      "datasheetPath": "Datasheets/Genetec/Plugins/EN.Genetec Mission Control Deployment Guide 3.4.1.0.pdf"
    },
    {
      "id": "milestone-xpexplus-bl",
      "vendor": "Milestone Systems",
      "model": "Milestone XProtect Express+ — Base Server License (Up to 48 Cameras, 1 Recording Server)",
      "sku": "XPEXPLUSBL",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Base Server License",
      "tier": "Express+",
      "maxCameras": 48,
      "maxArchivers": 1,
      "msrp": 29,
      "description": "Milestone XProtect Express+ Base License (per system). Supports up to 48 IP cameras on a single Recording Server with unrestricted Smart/Web/Mobile clients and hardware-accelerated VMD (Intel Quick Sync).",
      "keyFeatures": [
        "Supports up to 48 IP devices on 1 Recording Server with unrestricted Smart Client, Web Client, and Mobile users",
        "Supports H.264, H.265, AV1, Intel Quick Sync VMD, and Milestone Interconnect (as remote site)",
        "Pairs with XPEXPLUSDL ($109/device) and MCPL-XPEXPLUSDL Care Plus ($19.80/yr per device)"
      ],
      "datasheetPath": "Datasheets/Milestone/Milestone XProtect Express+ Specification Sheet 2026 R2.pdf"
    },
    {
      "id": "milestone-xpexplus-dl",
      "vendor": "Milestone Systems",
      "model": "Milestone XProtect Express+ — 1 Device Connection License",
      "sku": "XPEXPLUSDL",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Per-Camera License",
      "tier": "Express+",
      "msrp": 109,
      "description": "Single IP device connection license for Milestone XProtect Express+ (1 license per IP camera or supported multi-sensor camera up to 16 channels).",
      "keyFeatures": [
        "Licenses 1 IP camera or supported multi-channel device on XProtect Express+",
        "Pairs with MCPL-XPEXPLUSDL Care Plus ($1.65/mo • $19.80/yr with 10%–25% multi-year discounts)"
      ],
      "datasheetPath": "Datasheets/Milestone/Milestone XProtect Express+ Specification Sheet 2026 R2.pdf"
    },
    {
      "id": "milestone-mcpl-xpexplus-1y",
      "vendor": "Milestone Systems",
      "model": "Milestone Care Plus for XProtect Express+ Device License (1-Year)",
      "sku": "MCPL-XPEXPLUSDL-1Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Software Maintenance (Care Plus)",
      "tier": "Express+",
      "termYears": 1,
      "msrp": 19.8,
      "description": "1-Year Milestone Care Plus software maintenance per XProtect Express+ Device License ($1.65/mo × 12 months). Includes all R1/R2/R3 software upgrades, Customer Dashboard, and Smart Connect.",
      "keyFeatures": [
        "Full access to all 3 annual XProtect product releases, patches, and device pack updates",
        "Multi-year discounts: 2Y (10% off), 3Y (15% off), 4Y (20% off), 5Y (25% off)"
      ],
      "datasheetPath": "Datasheets/Milestone/Milestone XProtect Comparison Chart 2026 R1.pdf"
    },
    {
      "id": "milestone-xppplus-bl",
      "vendor": "Milestone Systems",
      "model": "Milestone XProtect Professional+ — Base Server License (Unrestricted Cameras & Servers)",
      "sku": "XPPPLUSBL",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Base Server License",
      "tier": "Professional+",
      "msrp": 566,
      "description": "Milestone XProtect Professional+ Base License (per system). Supports unrestricted IP cameras and unrestricted Recording Servers across multiple sites with Edge Storage, SVQR, and GIS Smart Map.",
      "keyFeatures": [
        "Centrally managed multi-server, multi-site VMS supporting unrestricted cameras and Recording Servers",
        "Includes Edge Storage with Scalable Video Quality Recording (SVQR), GIS Smart Map, and up to 3 Smart Client profiles",
        "Pairs with XPPPLUSDL ($192/device) and MCPL-XPPPLUSDL Care Plus ($35.64/yr per device)"
      ],
      "datasheetPath": "Datasheets/Milestone/Milestone XProtect Professional+ Specification Sheet 2026 R2.pdf"
    },
    {
      "id": "milestone-xppplus-dl",
      "vendor": "Milestone Systems",
      "model": "Milestone XProtect Professional+ — 1 Device Connection License",
      "sku": "XPPPLUSDL",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Per-Camera License",
      "tier": "Professional+",
      "msrp": 192,
      "description": "Single IP device connection license for Milestone XProtect Professional+ (1 license per IP camera or supported multi-sensor camera).",
      "keyFeatures": [
        "Licenses 1 IP camera or supported multi-channel camera on XProtect Professional+",
        "Pairs with MCPL-XPPPLUSDL Care Plus ($2.97/mo • $35.64/yr with 10%–25% multi-year discounts)"
      ],
      "datasheetPath": "Datasheets/Milestone/Milestone XProtect Professional+ Specification Sheet 2026 R2.pdf"
    },
    {
      "id": "milestone-mcpl-xppplus-1y",
      "vendor": "Milestone Systems",
      "model": "Milestone Care Plus for XProtect Professional+ Device License (1-Year)",
      "sku": "MCPL-XPPPLUSDL-1Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Software Maintenance (Care Plus)",
      "tier": "Professional+",
      "termYears": 1,
      "msrp": 35.64,
      "description": "1-Year Milestone Care Plus software maintenance per XProtect Professional+ Device License ($2.97/mo × 12 months).",
      "keyFeatures": [
        "Full software upgrade rights, Customer Dashboard system health monitoring, and Milestone Interconnect eligibility"
      ],
      "datasheetPath": "Datasheets/Milestone/Milestone XProtect Comparison Chart 2026 R1.pdf"
    },
    {
      "id": "milestone-xpet-bl",
      "vendor": "Milestone Systems",
      "model": "Milestone XProtect Expert — Base Server License (Includes Hot/Cold Failover Recording Servers)",
      "sku": "XPETBL",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Base Server License",
      "tier": "Expert",
      "msrp": 2267,
      "description": "Milestone XProtect Expert Base License (per system). Includes unrestricted Hot Standby and Cold Standby Failover Recording Servers, NVIDIA GPU-accelerated VMD, Multi-Stage Storage Grooming, AES-256 Media DB Encryption, and CAD/Google/Bing Smart Map.",
      "keyFeatures": [
        "Includes FREE Hot Standby (1:1) and Cold Standby (N:1 Failover Group) Failover Recording Servers at $0 additional license cost",
        "Hardware-accelerated VMD on NVIDIA GPUs + Intel Quick Sync, Multi-Stage Storage & Grooming, and AES-256 DB Encryption",
        "Requires minimum 1-Year Care Plus (MCPL-XPETDL) on initial purchase"
      ],
      "datasheetPath": "Datasheets/Milestone/Milestone XProtect Expert Specification Sheet 2026 R2.pdf"
    },
    {
      "id": "milestone-xpet-dl",
      "vendor": "Milestone Systems",
      "model": "Milestone XProtect Expert — 1 Device Connection License",
      "sku": "XPETDL",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Per-Camera License",
      "tier": "Expert",
      "msrp": 305,
      "description": "Single IP device connection license for Milestone XProtect Expert (1 license per IP camera or supported multi-sensor camera).",
      "keyFeatures": [
        "Licenses 1 IP camera or supported multi-channel device on XProtect Expert with built-in Failover Recording Server protection",
        "Mandatory 1-Year minimum Care Plus (MCPL-XPETDL @ $4.59/mo • $55.08/yr) on initial purchase"
      ],
      "datasheetPath": "Datasheets/Milestone/Milestone XProtect Expert Specification Sheet 2026 R2.pdf"
    },
    {
      "id": "milestone-mcpl-xpet-1y",
      "vendor": "Milestone Systems",
      "model": "Milestone Care Plus for XProtect Expert Device License (1-Year — Mandatory Min)",
      "sku": "MCPL-XPETDL-1Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Software Maintenance (Care Plus)",
      "tier": "Expert",
      "termYears": 1,
      "msrp": 55.08,
      "description": "1-Year Milestone Care Plus software maintenance per XProtect Expert Device License ($4.59/mo × 12 months; mandatory minimum 1-year on initial purchase).",
      "keyFeatures": [
        "Mandatory 1-Year minimum Care Plus on XProtect Expert initial purchase; 10%–25% built-in discounts for 2–5 year terms"
      ],
      "datasheetPath": "Datasheets/Milestone/Milestone XProtect Expert Specification Sheet 2026 R2.pdf"
    },
    {
      "id": "milestone-xpcobt-bl",
      "vendor": "Milestone Systems",
      "model": "Milestone XProtect Corporate — Base Server License (Includes Smart Wall, Incident Manager & Failover)",
      "sku": "XPCOBT",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Base Server License",
      "tier": "Corporate",
      "msrp": 3610,
      "description": "Flagship Milestone XProtect Corporate Base License (per system). Includes XProtect Smart Wall ($15,799 value), XProtect Incident Manager ($9,975 value), Hot/Cold Failover Recording Servers, Milestone Federated Architecture, Evidence Lock, 2FA, and Tiered Management Rights.",
      "keyFeatures": [
        "Bundles XProtect Smart Wall (unlimited video walls) and XProtect Incident Manager at $0 additional cost",
        "Includes unrestricted Hot/Cold Failover Recording Servers, Milestone Federated Architecture (Central/Remote), and Evidence Lock",
        "Requires minimum 1-Year Care Plus (MCPL-XPCODL) on initial purchase"
      ],
      "datasheetPath": "Datasheets/Milestone/Milestone XProtect Corporate Specification Sheet 2026 R2.pdf"
    },
    {
      "id": "milestone-xprotect-corp-dev",
      "vendor": "Milestone Systems",
      "model": "Milestone XProtect Corporate — 1 Device Connection License",
      "sku": "XPCODL",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Per-Camera License",
      "tier": "Corporate",
      "msrp": 373,
      "description": "Single IP device connection license for Milestone XProtect Corporate (Jan 2027 Price List SKU: XPCODL).",
      "keyFeatures": [
        "Supports unrestricted Recording Servers, Hot/Cold Failover Recording Servers, Smart Wall, and Evidence Lock",
        "Mandatory 1-Year minimum Care Plus (MCPL-XPCODL @ $5.67/mo • $68.04/yr) on initial purchase"
      ],
      "datasheetPath": "Datasheets/Milestone/Milestone XProtect Corporate Specification Sheet 2026 R2.pdf"
    },
    {
      "id": "milestone-mcpl-xpco-1y",
      "vendor": "Milestone Systems",
      "model": "Milestone Care Plus for XProtect Corporate Device License (1-Year — Mandatory Min)",
      "sku": "MCPL-XPCODL-1Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Software Maintenance (Care Plus)",
      "tier": "Corporate",
      "termYears": 1,
      "msrp": 68.04,
      "description": "1-Year Milestone Care Plus software maintenance per XProtect Corporate Device License ($5.67/mo × 12 months; mandatory minimum 1-year on initial purchase).",
      "keyFeatures": [
        "Mandatory 1-Year minimum Care Plus on XProtect Corporate initial purchase; 10%–25% built-in discounts for 2–5 year terms"
      ],
      "datasheetPath": "Datasheets/Milestone/Milestone XProtect Corporate Specification Sheet 2026 R2.pdf"
    },
    {
      "id": "milestone-xpcomidl",
      "vendor": "Milestone Systems",
      "model": "Milestone XProtect Interconnect — 1 Remote Device License (Corporate Central)",
      "sku": "XPCOMIDL",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Enterprise Add-On",
      "tier": "Corporate",
      "msrp": 77.76,
      "description": "Licenses 1 remote camera channel from an interconnected Milestone XProtect Express+/Professional+/Expert/Husky site into a central XProtect Corporate system.",
      "keyFeatures": [
        "Connects remote XProtect or Husky sites into XProtect Corporate central operations ($77.76 per interconnected camera)"
      ],
      "datasheetPath": "Datasheets/Milestone/Milestone XProtect Corporate Specification Sheet 2026 R2.pdf"
    },
    {
      "id": "milestone-xpabl",
      "vendor": "Milestone Systems",
      "model": "Milestone XProtect Access — Base License",
      "sku": "XPABL",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Access Add-On",
      "msrp": 129,
      "description": "Base software license for Milestone XProtect Access enabling unified access control door/reader management inside XProtect Smart Client.",
      "keyFeatures": [
        "Integrates access control systems (AXIS Secure Entry, LenelS2, Genetec/Mercury, Gallagher, HID, ASSA ABLOY) into XProtect Smart Client",
        "Pairs with XPADL ($39/reader) or XPSEADL ($89/door for AXIS Secure Entry)"
      ],
      "datasheetPath": "Datasheets/Milestone/Milestone XProtect Comparison Chart 2026 R1.pdf"
    },
    {
      "id": "milestone-xpadl",
      "vendor": "Milestone Systems",
      "model": "Milestone XProtect Access — 1 Reader / Door Device License",
      "sku": "XPADL",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Access Reader License",
      "msrp": 39,
      "description": "Single reader/door device connection license for Milestone XProtect Access (requires XPABL Base License).",
      "keyFeatures": [
        "Licenses 1 access control reader/door connection in XProtect Access ($39.00 MSRP)"
      ],
      "datasheetPath": "Datasheets/Milestone/Milestone XProtect Comparison Chart 2026 R1.pdf"
    },
    {
      "id": "milestone-xpseabl",
      "vendor": "Milestone Systems",
      "model": "AXIS Secure Entry for Milestone XProtect — Base License ($0.00)",
      "sku": "XPSEABL",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Access Add-On",
      "msrp": 0,
      "description": "Dedicated base license ($0.00) for native AXIS A1610 / A1210 / A1001 network door controller management inside Milestone XProtect (no separate XPABL required).",
      "keyFeatures": [
        "Native cardholder, access rule, and door schedule management for Axis Network Door Controllers directly inside XProtect Management Client"
      ],
      "datasheetPath": "Datasheets/Milestone/Milestone XProtect Comparison Chart 2026 R1.pdf"
    },
    {
      "id": "milestone-xpseadl",
      "vendor": "Milestone Systems",
      "model": "AXIS Secure Entry for Milestone XProtect — 1 Door License",
      "sku": "XPSEADL",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Access Reader License",
      "msrp": 89,
      "description": "Single door license for AXIS Secure Entry inside Milestone XProtect (requires XPSEABL $0 Base License).",
      "keyFeatures": [
        "Licenses 1 Axis Network Door Controller door in XProtect ($89.00 MSRP)"
      ],
      "datasheetPath": "Datasheets/Milestone/Milestone XProtect Comparison Chart 2026 R1.pdf"
    },
    {
      "id": "milestone-xplprbl",
      "vendor": "Milestone Systems",
      "model": "Milestone XProtect LPR — Base Server License (Includes 1 Country/State Library)",
      "sku": "XPLPRBL",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "LPR License",
      "msrp": 300,
      "description": "Base license for Milestone XProtect LPR automatic license plate recognition engine (includes 1 country/state plate library).",
      "keyFeatures": [
        "Includes 1 country/state plate recognition module; pairs with XPLPRCL ($1,295 per LPR camera) and XPLPRLL ($645 per additional country/region library)"
      ],
      "datasheetPath": "Datasheets/Milestone/Milestone XProtect Comparison Chart 2026 R1.pdf"
    },
    {
      "id": "milestone-xplprcl",
      "vendor": "Milestone Systems",
      "model": "Milestone XProtect LPR — 1 Camera Connection License",
      "sku": "XPLPRCL",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "LPR License",
      "msrp": 1295,
      "description": "Single LPR camera license for Milestone XProtect LPR (requires XPLPRBL Base License).",
      "keyFeatures": [
        "Licenses 1 camera stream for XProtect LPR vehicle plate recognition and match lists"
      ],
      "datasheetPath": "Datasheets/Milestone/Milestone XProtect Comparison Chart 2026 R1.pdf"
    },
    {
      "id": "milestone-xplprll",
      "vendor": "Milestone Systems",
      "model": "Milestone XProtect LPR — Additional Country / State Module License",
      "sku": "XPLPRLL",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "LPR License",
      "msrp": 645,
      "description": "Additional country/region license plate library module for Milestone XProtect LPR.",
      "keyFeatures": [
        "Adds 1 country/region LPR plate recognition grammar beyond the 1 included in XPLPRBL"
      ],
      "datasheetPath": "Datasheets/Milestone/Milestone XProtect Comparison Chart 2026 R1.pdf"
    },
    {
      "id": "milestone-xpswbl",
      "vendor": "Milestone Systems",
      "model": "Milestone XProtect Smart Wall — Base License (Included in Corporate; Add-On for Expert)",
      "sku": "XPSWBL",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Enterprise Add-On",
      "tier": "Expert",
      "msrp": 15799,
      "description": "Hardware-independent video wall add-on for XProtect Expert supporting unlimited Smart Walls and displays (Included at $0.00 in XProtect Corporate).",
      "keyFeatures": [
        "Unrestricted Smart Walls and displays (up to 100 concurrent items per display); included free in XProtect Corporate"
      ],
      "datasheetPath": "Datasheets/Milestone/Milestone XProtect Comparison Chart 2026 R1.pdf"
    },
    {
      "id": "milestone-xpimbl",
      "vendor": "Milestone Systems",
      "model": "Milestone XProtect Incident Manager — Base License (Included in Corporate)",
      "sku": "XPIMBL",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Enterprise Add-On",
      "msrp": 9975,
      "description": "Incident documentation and case management add-on for XProtect Express+, Professional+, and Expert (Included at $0.00 in XProtect Corporate).",
      "keyFeatures": [
        "Links video sequences, audio, and operator notes into structured incident reports; included free in XProtect Corporate"
      ],
      "datasheetPath": "Datasheets/Milestone/Milestone XProtect Comparison Chart 2026 R1.pdf"
    },
    {
      "id": "milestone-xpmsfsl",
      "vendor": "Milestone Systems",
      "model": "Milestone XProtect Management Server Failover License (Expert & Corporate)",
      "sku": "XPMSFSL",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Failover Add-On",
      "msrp": 7650,
      "description": "Provides automated high-availability failover for the XProtect Management Server in XProtect Expert and XProtect Corporate deployments.",
      "keyFeatures": [
        "Eliminates single point of failure for Management Server authentication and system configuration (Note: Failover Recording Servers are already free in Expert/Corporate)"
      ],
      "datasheetPath": "Datasheets/Milestone/Milestone XProtect Comparison Chart 2026 R1.pdf"
    },
    {
      "id": "milestone-xptbs",
      "vendor": "Milestone Systems",
      "model": "Milestone XProtect Transact — Base License (Includes 1 POS/ATM Connection)",
      "sku": "XPTBS",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Enterprise Add-On",
      "msrp": 299,
      "description": "Point-of-Sale (POS) and ATM transaction receipt overlay and search base license (includes 1 transaction source connection).",
      "keyFeatures": [
        "Synchronizes POS/ATM receipt line items with camera video streams; includes 1 connection license"
      ],
      "datasheetPath": "Datasheets/Milestone/Milestone XProtect Comparison Chart 2026 R1.pdf"
    },
    {
      "id": "milestone-xptc1",
      "vendor": "Milestone Systems",
      "model": "Milestone XProtect Transact — 1 Additional POS/ATM Connection License",
      "sku": "XPTC1",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Enterprise Add-On",
      "msrp": 269,
      "description": "Licenses 1 additional POS register or ATM transaction source in Milestone XProtect Transact.",
      "keyFeatures": [
        "Adds 1 POS/ATM transaction connection to XProtect Transact"
      ],
      "datasheetPath": "Datasheets/Milestone/Milestone XProtect Comparison Chart 2026 R1.pdf"
    },
    {
      "id": "milestone-xprrdl",
      "vendor": "Milestone Systems",
      "model": "Milestone XProtect Rapid REVIEW (Powered by BriefCam) — 1 Device Expansion License",
      "sku": "XPRRDL",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Analytics License",
      "msrp": 220,
      "description": "Forensic Video Synopsis and deep-learning search expansion license per camera for XProtect Rapid REVIEW / BriefCam deployments.",
      "keyFeatures": [
        "Enables Video Synopsis, multi-camera object tracking, and attribute search; pairs with Husky XA 20T/20R/50R analytics appliances"
      ],
      "datasheetPath": "Datasheets/Milestone/BriefCam_Brochure_A4 1.pdf"
    },
    {
      "id": "milestone-xphadl",
      "vendor": "Milestone Systems",
      "model": "Milestone XProtect Hospital Assist — 1 Patient Room Device License",
      "sku": "XPHADL",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Analytics License",
      "msrp": 499,
      "description": "Remote patient monitoring, privacy blur, and fall detection license per camera for healthcare facilities.",
      "keyFeatures": [
        "Enables multi-patient virtual observation, two-way audio, and automatic privacy masking inside Smart Client"
      ],
      "datasheetPath": "Datasheets/Milestone/Milestone XProtect Comparison Chart 2026 R1.pdf"
    },
    {
      "id": "milestone-xprsl",
      "vendor": "Milestone Systems",
      "model": "Milestone XProtect Retail — Server Base License",
      "sku": "XPRSL",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Enterprise Add-On",
      "msrp": 4500,
      "description": "Milestone XProtect Retail Server Base License enabling advanced retail POS exception reporting, loss-prevention investigation, and register analytics.",
      "keyFeatures": [
        "Advanced retail POS exception filtering, shrink analytics, and transaction video correlation; pairs with XPRCL ($300/connection)"
      ],
      "datasheetPath": "Datasheets/Milestone/Milestone XProtect Comparison Chart 2026 R1.pdf"
    },
    {
      "id": "milestone-xprcl",
      "vendor": "Milestone Systems",
      "model": "Milestone XProtect Retail — 1 Cash Register / Terminal Connection License",
      "sku": "XPRCL",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Enterprise Add-On",
      "msrp": 300,
      "description": "Licenses 1 POS terminal or cash register connection in Milestone XProtect Retail (requires XPRSL Server License).",
      "keyFeatures": [
        "Connects 1 retail POS terminal or self-checkout lane to XProtect Retail ($300.00 MSRP)"
      ],
      "datasheetPath": "Datasheets/Milestone/Milestone XProtect Comparison Chart 2026 R1.pdf"
    },
    {
      "id": "milestone-mcpr-xpexplus-1y",
      "vendor": "Milestone Systems",
      "model": "Milestone Care Premium 24/7 Support for XProtect Express+ Device License (1-Year)",
      "sku": "MCPR-XPEXPLUSDL-1Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "24/7 Care Premium Support",
      "tier": "Express+",
      "termYears": 1,
      "msrp": 9.72,
      "description": "1-Year Milestone Care Premium 24/7/365 direct-to-Milestone technical support add-on per XProtect Express+ Device License ($0.81/mo × 12 months; requires active Care Plus).",
      "keyFeatures": [
        "24/7/365 direct access to Milestone Support Engineers with prioritized SLA response (requires active Care Plus)"
      ],
      "datasheetPath": "Datasheets/Milestone/Milestone XProtect Comparison Chart 2026 R1.pdf"
    },
    {
      "id": "milestone-mcpr-xppplus-1y",
      "vendor": "Milestone Systems",
      "model": "Milestone Care Premium 24/7 Support for XProtect Professional+ Device License (1-Year)",
      "sku": "MCPR-XPPPLUSDL-1Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "24/7 Care Premium Support",
      "tier": "Professional+",
      "termYears": 1,
      "msrp": 17.28,
      "description": "1-Year Milestone Care Premium 24/7/365 direct-to-Milestone technical support add-on per XProtect Professional+ Device License ($1.44/mo × 12 months; requires active Care Plus).",
      "keyFeatures": [
        "24/7/365 direct access to Milestone Support Engineers with prioritized SLA response (requires active Care Plus)"
      ],
      "datasheetPath": "Datasheets/Milestone/Milestone XProtect Comparison Chart 2026 R1.pdf"
    },
    {
      "id": "milestone-mcpr-xpet-1y",
      "vendor": "Milestone Systems",
      "model": "Milestone Care Premium 24/7 Support for XProtect Expert Device License (1-Year)",
      "sku": "MCPR-XPETDL-1Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "24/7 Care Premium Support",
      "tier": "Expert",
      "termYears": 1,
      "msrp": 28.08,
      "description": "1-Year Milestone Care Premium 24/7/365 direct-to-Milestone technical support add-on per XProtect Expert Device License ($2.34/mo × 12 months; requires active Care Plus).",
      "keyFeatures": [
        "24/7/365 direct access to Milestone Support Engineers with prioritized SLA response (requires active Care Plus)"
      ],
      "datasheetPath": "Datasheets/Milestone/Milestone XProtect Comparison Chart 2026 R1.pdf"
    },
    {
      "id": "milestone-mcpr-xpco-1y",
      "vendor": "Milestone Systems",
      "model": "Milestone Care Premium 24/7 Support for XProtect Corporate Device License (1-Year)",
      "sku": "MCPR-XPCODL-1Y",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "24/7 Care Premium Support",
      "tier": "Corporate",
      "termYears": 1,
      "msrp": 34.56,
      "description": "1-Year Milestone Care Premium 24/7/365 direct-to-Milestone technical support add-on per XProtect Corporate Device License ($2.88/mo × 12 months; requires active Care Plus).",
      "keyFeatures": [
        "24/7/365 direct access to Milestone Support Engineers with prioritized SLA response (requires active Care Plus)"
      ],
      "datasheetPath": "Datasheets/Milestone/Milestone XProtect Comparison Chart 2026 R1.pdf"
    },
    {
      "id": "milestone-hems-150d-5y-kyhd",
      "vendor": "Milestone Systems",
      "model": "Milestone Husky Extended Maintenance — Keep Your Hard Drive for Husky IVO 150D / 150D VS (5-Year)",
      "sku": "HEMS-150D-5Y-KYHD",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Husky Extended Warranty (KYHD)",
      "termYears": 5,
      "msrp": 125,
      "description": "5-Year Keep Your Hard Drive (KYHD) extended maintenance service for Milestone Husky IVO 150D and 150D Viewing Station. Defective drives are retained on-site for strict data privacy compliance.",
      "keyFeatures": [
        "Retain failed/replaced OS and video storage drives on-site during the 5-year Husky IVO 150D warranty period"
      ],
      "datasheetPath": "Datasheets/Milestone/1_Husky IVO 150D Specification Sheet.pdf"
    },
    {
      "id": "milestone-hems-350t-5y-kyhd",
      "vendor": "Milestone Systems",
      "model": "Milestone Husky Extended Maintenance — Keep Your Hard Drive for Husky IVO 350T / 350T VS (5-Year)",
      "sku": "HEMS-350T-5Y-KYHD",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Husky Extended Warranty (KYHD)",
      "termYears": 5,
      "msrp": 250,
      "description": "5-Year Keep Your Hard Drive (KYHD) extended maintenance service for Milestone Husky IVO 350T and 350T Viewing Station.",
      "keyFeatures": [
        "Retain failed/replaced OS and video storage drives on-site during the 5-year Husky IVO 350T warranty period"
      ],
      "datasheetPath": "Datasheets/Milestone/3_Husky IVO 350T Specification Sheet.pdf"
    },
    {
      "id": "milestone-hems-350r-5y-kyhd",
      "vendor": "Milestone Systems",
      "model": "Milestone Husky Extended Maintenance — Keep Your Hard Drive for Husky IVO 350R (5-Year)",
      "sku": "HEMS-350R-5Y-KYHD",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Husky Extended Warranty (KYHD)",
      "termYears": 5,
      "msrp": 325,
      "description": "5-Year Keep Your Hard Drive (KYHD) extended maintenance service for Milestone Husky IVO 350R 1U rackmount appliance.",
      "keyFeatures": [
        "Retain failed/replaced OS and video storage drives on-site during the 5-year Husky IVO 350R warranty period"
      ],
      "datasheetPath": "Datasheets/Milestone/5_Husky IVO 350R Specification Sheet.pdf"
    },
    {
      "id": "milestone-hems-700r-5y-kyhd",
      "vendor": "Milestone Systems",
      "model": "Milestone Husky Extended Maintenance — Keep Your Hard Drive for Husky IVO 700R (5-Year)",
      "sku": "HEMS-700R-5Y-KYHD",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Husky Extended Warranty (KYHD)",
      "termYears": 5,
      "msrp": 450,
      "description": "5-Year Keep Your Hard Drive (KYHD) extended maintenance service for Milestone Husky IVO 700R 1U rackmount appliance.",
      "keyFeatures": [
        "Retain failed/replaced OS and video storage drives on-site during the 5-year Husky IVO 700R warranty period"
      ],
      "datasheetPath": "Datasheets/Milestone/6_Husky IVO 700R Specification Sheet.pdf"
    },
    {
      "id": "milestone-hems-1000r-5y-kyhd",
      "vendor": "Milestone Systems",
      "model": "Milestone Husky Extended Maintenance — Keep Your Hard Drive for Husky IVO 1000R (5-Year)",
      "sku": "HEMS-1000R-5Y-KYHD",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Husky Extended Warranty (KYHD)",
      "termYears": 5,
      "msrp": 650,
      "description": "5-Year Keep Your Hard Drive (KYHD) extended maintenance service for Milestone Husky IVO 1000R 2U rackmount appliance.",
      "keyFeatures": [
        "Retain failed/replaced OS and video storage drives on-site during the 5-year Husky IVO 1000R warranty period"
      ],
      "datasheetPath": "Datasheets/Milestone/7_Husky IVO 1000R Specification Sheet.pdf"
    },
    {
      "id": "milestone-hems-1800r-5y-kyhd",
      "vendor": "Milestone Systems",
      "model": "Milestone Husky Extended Maintenance — Keep Your Hard Drive for Husky IVO 1800R (5-Year)",
      "sku": "HEMS-1800R-5Y-KYHD",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Husky Extended Warranty (KYHD)",
      "termYears": 5,
      "msrp": 950,
      "description": "5-Year Keep Your Hard Drive (KYHD) extended maintenance service for Milestone Husky IVO 1800R 2U rackmount appliance.",
      "keyFeatures": [
        "Retain failed/replaced OS and video storage drives on-site during the 5-year Husky IVO 1800R warranty period"
      ],
      "datasheetPath": "Datasheets/Milestone/8_Husky IVO 1800R Specification Sheet.pdf"
    },
    {
      "id": "milestone-xpembl",
      "vendor": "Milestone Systems",
      "model": "Milestone XProtect Evidence Manager — Base License ($0.00)",
      "sku": "XPEMBL",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Evidence Management",
      "msrp": 0,
      "description": "Base software license ($0.00) for Milestone XProtect Evidence Manager digital evidence management and secure external sharing.",
      "keyFeatures": [
        "Centralized chain-of-custody digital evidence management; pairs with XPEMDP ($68/device) and XPEMSL ($68/50GB)"
      ],
      "datasheetPath": "Datasheets/Milestone/Milestone XProtect Comparison Chart 2026 R1.pdf"
    },
    {
      "id": "milestone-xpemdp",
      "vendor": "Milestone Systems",
      "model": "Milestone XProtect Evidence Manager — 1 Device Pack License",
      "sku": "XPEMDP",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Evidence Management",
      "msrp": 68,
      "description": "Single device connection pack for Milestone XProtect Evidence Manager ($68.00 MSRP).",
      "keyFeatures": [
        "Enables secure evidence export and case management per licensed XProtect device"
      ],
      "datasheetPath": "Datasheets/Milestone/Milestone XProtect Comparison Chart 2026 R1.pdf"
    },
    {
      "id": "milestone-xpemsl",
      "vendor": "Milestone Systems",
      "model": "Milestone XProtect Evidence Manager — 50 GB Cloud Storage License",
      "sku": "XPEMSL",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Evidence Management",
      "msrp": 68,
      "description": "Adds 50 GB of cloud evidence repository storage for Milestone XProtect Evidence Manager ($68.00 MSRP).",
      "keyFeatures": [
        "50 GB cloud evidence storage block for XProtect Evidence Manager"
      ],
      "datasheetPath": "Datasheets/Milestone/Milestone XProtect Comparison Chart 2026 R1.pdf"
    },
    {
      "id": "milestone-xpempssm",
      "vendor": "Milestone Systems",
      "model": "Milestone XProtect Evidence Manager — Public Portal & Sharing Module",
      "sku": "XPEMPSSM",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Evidence Management",
      "msrp": 225,
      "description": "Public evidence submission portal and external sharing module for Milestone XProtect Evidence Manager.",
      "keyFeatures": [
        "Allows external stakeholders and law enforcement to securely receive or submit digital evidence"
      ],
      "datasheetPath": "Datasheets/Milestone/Milestone XProtect Comparison Chart 2026 R1.pdf"
    },
    {
      "id": "milestone-xpemai",
      "vendor": "Milestone Systems",
      "model": "Milestone XProtect Evidence Manager — AI Redaction & Transcription Module",
      "sku": "XPEMAI",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Evidence Management",
      "msrp": 225,
      "description": "Automated AI video redaction (faces, license plates, objects) and audio transcription module for XProtect Evidence Manager.",
      "keyFeatures": [
        "Automated AI-assisted video privacy redaction before external evidence release"
      ],
      "datasheetPath": "Datasheets/Milestone/Milestone XProtect Comparison Chart 2026 R1.pdf"
    },
    {
      "id": "milestone-xpemps",
      "vendor": "Milestone Systems",
      "model": "Milestone XProtect Evidence Manager — Dedicated Private Storage Connector",
      "sku": "XPEMPS",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Evidence Management",
      "msrp": 11250,
      "description": "Enterprise connector allowing XProtect Evidence Manager to store digital evidence in customer-owned private cloud / on-prem S3 storage.",
      "keyFeatures": [
        "Bring-Your-Own-Storage (BYOS) connector for XProtect Evidence Manager ($11,250 MSRP)"
      ],
      "datasheetPath": "Datasheets/Milestone/Milestone XProtect Comparison Chart 2026 R1.pdf"
    },
    {
      "id": "milestone-xpemgcs",
      "vendor": "Milestone Systems",
      "model": "Milestone XProtect Evidence Manager — Government Cloud Compliance Package",
      "sku": "XPEMGCS",
      "role": "Software License",
      "category": "vms_software",
      "type": "license",
      "licenseType": "Evidence Management",
      "msrp": 11250,
      "description": "Government cloud compliance and CJIS-aligned evidence hosting package for XProtect Evidence Manager.",
      "keyFeatures": [
        "Dedicated government-compliant cloud deployment tier for XProtect Evidence Manager ($11,250 MSRP)"
      ],
      "datasheetPath": "Datasheets/Milestone/Milestone XProtect Comparison Chart 2026 R1.pdf"
    }
  ],
  "os": [
    {
      "id": "ms-win-svr-2022-std-16c",
      "vendor": "Microsoft",
      "model": "Windows Server 2022 Standard Edition (16-Core License Pack)",
      "sku": "9EM-00765",
      "role": "OS / Hypervisor",
      "category": "os_virtualization",
      "type": "license",
      "licenseType": "Server OS License",
      "msrp": 1069,
      "description": "Microsoft Windows Server 2022 Standard 16-Core base license for VMS Archiver and Directory hosts (certified for Genetec Security Center 5.14).",
      "keyFeatures": [
        "Certified operating system for Genetec Security Center 5.14 Directory and Archiver roles",
        "Includes license rights for 2 Operating System Environments (OSEs / VMs) or 1 physical host",
        "Supports NTFS 64K allocation unit volumes up to 30 TB per Genetec Archiver role best practice"
      ],
      "datasheetPath": "Datasheets/Genetec/SystemRequirements.pdf"
    },
    {
      "id": "ms-sql-svr-2025-express",
      "vendor": "Microsoft",
      "model": "Microsoft SQL Server 2025 Express Edition (50 GB Cap — Included Default)",
      "sku": "SQL-2025-EXP",
      "role": "OS / Hypervisor",
      "category": "os_virtualization",
      "type": "license",
      "licenseType": "Database License",
      "msrp": 0,
      "description": "Included free with Genetec Security Center 5.13/5.14. Supports databases up to 50 GB for Single Directory or Directory-Only (Backup & Restore) Core Failover.",
      "keyFeatures": [
        "Included at $0.00 by default with expanded 50 GB max database size cap in SQL Server 2025",
        "Supports Core Failover: None and Core Failover: Directory Only (Backup & Restore)"
      ],
      "datasheetPath": "Datasheets/Genetec/SystemRequirements.pdf"
    },
    {
      "id": "ms-sql-svr-2022-std-4c",
      "vendor": "Microsoft",
      "model": "Microsoft SQL Server Standard Edition (Server + 5 CALs — Full HA Failover)",
      "sku": "7NQ-01025",
      "role": "OS / Hypervisor",
      "category": "os_virtualization",
      "type": "license",
      "licenseType": "Database License",
      "msrp": 1418,
      "description": "Required when Core Failover is set to Full (SQL High Availability / Always On / Clustering) or when database size exceeds the 50 GB SQL 2025 Express cap.",
      "keyFeatures": [
        "Enables Full Core Failover with SQL High Availability / Clustering / Mirroring",
        "Removes the 50 GB database size cap of SQL Server 2025 Express"
      ],
      "datasheetPath": "Datasheets/Genetec/SystemRequirements.pdf"
    },
    {
      "id": "vmware-vsphere-8-std-1yr",
      "vendor": "VMware by Broadcom",
      "model": "VMware vSphere 8 Standard Subscription (Per Core, 1-Year)",
      "sku": "VS8-STD-SUB-1Y",
      "role": "OS / Hypervisor",
      "category": "os_virtualization",
      "type": "license",
      "licenseType": "Hypervisor License",
      "msrp": 95,
      "description": "Enterprise Type-1 hypervisor license for virtualized VMS Directory, Media Router, and Failover Archiver clusters.",
      "keyFeatures": [
        "Supports vMotion live migration and vSphere High Availability (HA) for virtualized VMS roles",
        "Validated with Genetec Security Center 5.14 virtualization guidelines"
      ],
      "datasheetPath": "Datasheets/Genetec/SystemRequirements.pdf"
    },
    {
      "id": "win-svr-2022-std-2c-addon",
      "vendor": "Microsoft",
      "model": "Windows Server 2022/2025 Standard Additional 2-Core License Pack (>16 Cores)",
      "sku": "9EM-00653",
      "role": "OS / Hypervisor",
      "category": "os_virtualization",
      "type": "license",
      "licenseType": "Operating System Core Add-On",
      "msrp": 145,
      "description": "Incremental 2-core Microsoft Windows Server Standard license pack required whenever dual-socket VMS or database servers exceed the base 16 physical CPU cores.",
      "keyFeatures": [
        "Licenses 2 additional physical processor cores beyond the 16-core base pack (9EM-00765)",
        "Stackable to license 20-core, 24-core, 32-core, or 64-core dual-Xeon VMS recording & analytics servers"
      ],
      "datasheetPath": "Datasheets/Genetec/SystemRequirements.pdf"
    },
    {
      "id": "win-svr-2022-dc-16c",
      "vendor": "Microsoft",
      "model": "Windows Server 2022/2025 Datacenter Edition (16-Core Unlimited VM Host Pack)",
      "sku": "9EA-01288",
      "role": "OS / Hypervisor",
      "category": "os_virtualization",
      "type": "license",
      "licenseType": "Operating System License",
      "msrp": 6155,
      "description": "16-core Windows Server Datacenter Edition license permitting unlimited Windows Server virtual machines on a virtualized VMS Directory / Failover host.",
      "keyFeatures": [
        "Unlimited Windows Server guest OSEs / VMs on the licensed 16-core physical host",
        "Includes Storage Spaces Direct, Shielded VMs, and Software-Defined Networking"
      ],
      "datasheetPath": "Datasheets/Genetec/SystemRequirements.pdf"
    },
    {
      "id": "win-svr-2022-dev-cal-5pk",
      "vendor": "Microsoft",
      "model": "Windows Server 2022/2025 Client Access License — 5-Device CAL Pack",
      "sku": "R18-06466",
      "role": "OS / Hypervisor",
      "category": "os_virtualization",
      "type": "license",
      "licenseType": "Client Access License (CAL)",
      "msrp": 195,
      "description": "5-Device Windows Server Client Access License pack for SOC operator workstations and multi-shift viewing stations accessing Windows VMS servers.",
      "keyFeatures": [
        "Ideal for 24/7 Security Operations Centers (SOCs) where multiple shifts share operator workstations"
      ],
      "datasheetPath": "Datasheets/Genetec/SystemRequirements.pdf"
    },
    {
      "id": "win-svr-2022-usr-cal-5pk",
      "vendor": "Microsoft",
      "model": "Windows Server 2022/2025 Client Access License — 5-User CAL Pack",
      "sku": "R18-06498",
      "role": "OS / Hypervisor",
      "category": "os_virtualization",
      "type": "license",
      "licenseType": "Client Access License (CAL)",
      "msrp": 245,
      "description": "5-User Windows Server Client Access License pack for security administrators accessing VMS servers from laptops, tablets, and workstations.",
      "keyFeatures": [
        "Licenses 5 named security administrators or investigators across unlimited client endpoints"
      ],
      "datasheetPath": "Datasheets/Genetec/SystemRequirements.pdf"
    },
    {
      "id": "ms-sql-svr-cal-5pk",
      "vendor": "Microsoft",
      "model": "Microsoft SQL Server Standard Additional 5-Client CAL Pack",
      "sku": "359-07120",
      "role": "OS / Hypervisor",
      "category": "os_virtualization",
      "type": "license",
      "licenseType": "Database CAL Pack",
      "msrp": 1150,
      "description": "Additional 5-client CAL pack for Microsoft SQL Server Standard (7NQ-01025) when more than 5 VMS roles/operators connect to the central SQL cluster.",
      "keyFeatures": [
        "Expands SQL Server Standard Server+CAL deployments by 5 additional client or role connections"
      ],
      "datasheetPath": "Datasheets/Genetec/SystemRequirements.pdf"
    }
  ]
};

if (typeof window !== "undefined") {
  window.WORKSTATIONS_DATABASE = WORKSTATIONS_DATABASE;
  window.SOFTWARE_DATABASE = SOFTWARE_DATABASE;
}
