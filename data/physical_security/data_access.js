// =========================================================================
// DATA: ENTERPRISE ACCESS CONTROL HARDWARE, POWER MODULES & CREDENTIALS
// NetSelect Enterprise Architecture
// =========================================================================

const ACCESS_CONTROL_DATABASE = [
  {
    "id": "mercury-lp1502-poe-controller",
    "vendor": "Mercury Security",
    "model": "Mercury LP1502 Intelligent Controller (2-Door / 4-Reader)",
    "sku": "LP1502-POE",
    "role": "Access Control",
    "category": "access_control",
    "controllerType": "intelligent_controller",
    "doorCapacity": 2,
    "readerCapacity": 4,
    "readerProtocols": [
      "OSDP v2 Secure Channel",
      "Wiegand"
    ],
    "powerSource": "external_dc",
    "directDc": true,
    "voltageVdc": "12-24VDC",
    "currentDrawMa": "500mA (Board) / 1100mA w/ 2 Readers (1370mA Max w/ USB) @ 12-24VDC",
    "powerConsumptionWatts": 13.2,
    "maxPowerWatts": 16.4,
    "strikeOutputPower": "4x Form-C Dry Relays (5A @ 30VDC NO / 3A NC); 12-24VDC Reader Out @ 300mA/port",
    "auxiliaryInputs": 8,
    "relayOutputs": 4,
    "onboardDatabase": "240,000 Cardholders / 50,000 Transaction Buffer",
    "mounting": "Trove / DIN / Backplate",
    "weightLbs": 0.56,
    "depthInches": 1,
    "operatingTempMinC": 0,
    "operatingTempMaxC": 70,
    "certifications": [
      "UL 294 Recognized",
      "FCC Part 15 Class A",
      "CE",
      "RoHS",
      "FIPS 140-2 / NIST Certified Encryption"
    ],
    "supportedEngines": [
      "Lenel OnGuard",
      "Software House C•CURE",
      "Genetec Synergis",
      "Avigilon Unity",
      "Gallagher",
      "Milestone XProtect Access"
    ],
    "msrp": 1450,
    "taa": true,
    "ndaa": true,
    "datasheetPath": "Datasheets/Access Control/Mercury/Mercury LP1502 - Datasheet.pdf",
    "image": "assets/images/products/mercury_lp1502.webp",
    "keyFeatures": [
      "Open-architecture intelligent 2-door / 4-reader controller (expands up to 64 doors/openings via RS-485) with OSDP v2 Secure Channel",
      "12–24VDC enclosure powered (500mA board / 1.1A w/ 2x 300mA readers = 13.2W @ 12VDC) with 4x 5A Form-C dry lock/aux relays",
      "Onboard 10/100Base-TX Ethernet host interface protected by TLS 1.2/1.1 or AES-256/128 encryption and 802.1X",
      "240,000 cardholder capacity, 50,000 transaction buffer, and embedded FIPS 140-2 cryptographic memory chip (9 oz / 0.56 lbs)"
    ],
    "compatibleAccessories": [
      "MR52-S3",
      "MR50-S3",
      "AL1024ULXB2",
      "ACM8",
      "PD8UL",
      "LSP-C8",
      "LSP-D8P",
      "BT126",
      "BT1212"
    ]
  },
  {
    "id": "mercury-mr52-s3-subcontroller",
    "vendor": "Mercury Security",
    "model": "Mercury MR52-S3B Serial Door Sub-Controller (2-Door / 4-Reader)",
    "sku": "MR52-S3",
    "role": "Access Control",
    "category": "access_control",
    "controllerType": "sub_controller",
    "doorCapacity": 2,
    "readerCapacity": 4,
    "readerProtocols": [
      "OSDP v2 Secure Channel",
      "Wiegand"
    ],
    "powerSource": "external_dc",
    "directDc": true,
    "voltageVdc": "12-24VDC",
    "currentDrawMa": "550mA (Board) / 1150mA Max w/ 2 Readers @ 12-24VDC",
    "powerConsumptionWatts": 13.8,
    "auxiliaryInputs": 8,
    "relayOutputs": 6,
    "mounting": "Trove / DIN / Backplate",
    "weightLbs": 0.69,
    "depthInches": 1,
    "operatingTempMinC": 0,
    "operatingTempMaxC": 70,
    "certifications": [
      "UL 294 7th Ed. Recognized",
      "ULC 60839-11-1 Grade 2",
      "FCC Part 15 Class A",
      "CE",
      "RoHS"
    ],
    "supportedEngines": [
      "Lenel OnGuard",
      "Software House C•CURE",
      "Genetec Synergis",
      "Avigilon Unity",
      "Milestone XProtect Access"
    ],
    "msrp": 680,
    "taa": true,
    "ndaa": true,
    "datasheetPath": "Datasheets/Access Control/Mercury/Mercury MR52-S3 - Datasheet.pdf",
    "image": "assets/images/products/mercury_mr52_s3.webp",
    "keyFeatures": [
      "2-Door / 4-Reader expansion sub-controller connecting via multi-drop 2-wire RS-485 (up to 4,000 ft) to LP1502/LP2500/LP4502 master",
      "High-security OSDP v2 encrypted reader channels (300mA max per reader port; 550mA board draw / 13.8W total @ 12VDC)",
      "Six heavy-duty Form-C relays (5A @ 30VDC NO / 3A NC) plus 8 supervised inputs and dedicated cabinet tamper/power fault inputs (11 oz / 0.69 lbs)"
    ],
    "compatibleAccessories": [
      "ACM8",
      "PD8UL",
      "LSP-C8",
      "LSP-D8P",
      "BT126",
      "BT1212"
    ]
  },
  {
    "id": "axis-a1001-network-controller",
    "vendor": "Axis Communications",
    "model": "Axis A1001 Network Door Controller (PoE IP Edge)",
    "sku": "0540-001",
    "role": "Access Control",
    "category": "access_control",
    "controllerType": "edge_controller",
    "doorCapacity": 2,
    "readerCapacity": 2,
    "readerProtocols": [
      "OSDP",
      "RS-485",
      "Wiegand"
    ],
    "powerSource": "poe_switch",
    "poeStandard": "802.3af",
    "poeClass": "Class 3",
    "powerConsumptionWatts": 12.95,
    "maxPowerWatts": 26,
    "strikeOutputPower": "12VDC up to 7.5W total output load on PoE Class 3 (14W on 10-30VDC Aux Input)",
    "auxiliaryInputs": 4,
    "relayOutputs": 1,
    "mounting": "Wall / Plenum / DIN",
    "weightLbs": 1.48,
    "depthInches": 1.85,
    "operatingTempMinC": 0,
    "operatingTempMaxC": 50,
    "certifications": [
      "UL 294 6th Ed. Listed",
      "UL 2043 Plenum Rated",
      "EN 50133-1",
      "FCC Part 15 Class B",
      "CE",
      "RoHS"
    ],
    "supportedEngines": [
      "Axis Camera Station Access",
      "Genetec Synergis",
      "Milestone XProtect Access",
      "Milestone AXIS Secure Entry"
    ],
    "msrp": 890,
    "taa": true,
    "ndaa": true,
    "datasheetPath": "Datasheets/Access Control/Axis/Axis A1001 - Datasheet.pdf",
    "image": "assets/images/products/axis_a1001.webp",
    "keyFeatures": [
      "Native IP-to-the-door edge controller powered via IEEE 802.3af/at Type 1 Class 3 PoE (12.95W PD / 7.5W max 12VDC output load) or 10–30VDC (26W max / 14W output load)",
      "Controls 1 door with entry/exit readers or 2 doors with 1 reader each (2x reader ports, 2x door monitor blocks, 12VDC lock output + Form-C relay)",
      "UL 294 6th Edition Listed and UL 2043 plenum-rated housing for above-ceiling deployment directly at the doorway"
    ],
    "compatibleAccessories": [
      "BT126",
      "40NKS-00-000000",
      "9600-630",
      "DS160",
      "180-12"
    ]
  },
  {
    "id": "hid-signo-40-smart-reader",
    "vendor": "HID Global",
    "model": "HID Signo 40 Smart Card Wallswitch Reader",
    "sku": "40NKS-00-000000",
    "role": "Access Control",
    "category": "access_control",
    "controllerType": "reader",
    "readerProtocols": [
      "OSDP v2 Secure Channel",
      "Wiegand",
      "Clock-and-Data"
    ],
    "powerSource": "controller_dc",
    "voltageVdc": "12VDC",
    "currentDrawMa": "65mA Standby / 75mA Max Avg / 250mA Peak @ 12VDC (45mA IPM)",
    "powerConsumptionWatts": 0.9,
    "maxPowerWatts": 3,
    "supportedCredentials": [
      "Seos",
      "iCLASS SE / SR / iCLASS",
      "MIFARE Classic & DESFire EV1/EV2",
      "HID Mobile Access (BLE/NFC)",
      "125 kHz HID / Indala / AWID / EM Prox"
    ],
    "mounting": "Single Gang Wallbox",
    "weightLbs": 0.31,
    "depthInches": 0.77,
    "ipRating": "IP65 Weatherproof",
    "operatingTempMinC": -35,
    "operatingTempMaxC": 66,
    "certifications": [
      "UL 294 Outdoor & Indoor",
      "cUL",
      "FCC",
      "CE",
      "RoHS",
      "EAL5+ Secure Element"
    ],
    "msrp": 320,
    "taa": true,
    "ndaa": true,
    "datasheetPath": "Datasheets/Access Control/HID/HID Signo 40 - Datasheet.pdf",
    "image": "assets/images/products/hid_signo_20.webp",
    "keyFeatures": [
      "Universal smart card, 125 kHz migration, & mobile credential reader supporting native Bluetooth Low Energy (BLE) and NFC (Apple Wallet ECP)",
      "Bi-directional OSDP v2 Secure Channel encryption with EAL5+ certified secure element hardware",
      "12VDC operation: 65mA standby / 75mA max avg (0.9W) / 250mA peak (3.0W), with Intelligent Power Management (45mA) saving up to 43% standby draw",
      "Rugged UL94 V0 polycarbonate enclosure rated IP65 & UL 294 Outdoor (-35°C to +66°C; 4.94 oz / 0.31 lbs)"
    ],
    "compatibleAccessories": [
      "5006PGGMN-25",
      "MID-SUB-100"
    ]
  },
  {
    "id": "hes-9600-rim-strike",
    "vendor": "HES (ASSA ABLOY)",
    "model": "HES 9600 Surface-Mounted Rim Exit Electric Strike",
    "sku": "9600-630",
    "role": "Access Control",
    "category": "access_control",
    "controllerType": "door_lock",
    "lockType": "electric_strike",
    "failSecure": true,
    "powerSource": "controller_dc",
    "voltageVdc": "12/24VDC Dual Voltage",
    "currentDrawMa": "500mA @ 12VDC / 250mA @ 24VDC",
    "powerConsumptionWatts": 6,
    "holdingForceLbs": 2000,
    "operationMode": "Field Selectable Fail-Secure / Fail-Safe",
    "mounting": "Surface-Mount (No Frame Cutting Required)",
    "weightLbs": 2,
    "depthInches": 0.75,
    "finish": "630 Satin Stainless Steel",
    "certifications": [
      "UL 1034 Burglary-Resistant Outdoor",
      "UL 294 Listed",
      "UL 305 Listed",
      "ANSI/BHMA A156.31 Grade 1",
      "ASTM E330 Windstorm",
      "RoHS"
    ],
    "msrp": 525,
    "taa": true,
    "ndaa": true,
    "datasheetPath": "Datasheets/Access Control/HES/HES 9600 - Datasheet.pdf",
    "image": "assets/images/products/hes_9600.webp",
    "keyFeatures": [
      "Windstorm-rated (ASTM E330) surface-mounted electric strike for rim exit crash bars up to 3/4\" throw Pullman latchbolt",
      "Completely surface-mounted 3/4\" thick stainless steel housing onto metal or wood jambs — zero frame cutting required",
      "2,000 lbs static strength, 120 ft-lbs dynamic strength, and 1,000,000-cycle endurance (ANSI/BHMA A156.31 Grade 1)",
      "Field-selectable Fail-Secure or Fail-Safe and dual-voltage 12/24VDC continuous duty (500mA @ 12VDC / 250mA @ 24VDC = 6.0W)"
    ]
  },
  {
    "id": "hes-1006-mortise-strike",
    "vendor": "HES (ASSA ABLOY)",
    "model": "HES 1006 Series Heavy-Duty Electric Strike (Mortise/Cylindrical)",
    "sku": "1006CLB-630",
    "role": "Access Control",
    "category": "access_control",
    "controllerType": "door_lock",
    "lockType": "electric_strike",
    "failSecure": true,
    "powerSource": "controller_dc",
    "voltageVdc": "12/24VDC Dual Voltage",
    "currentDrawMa": "480mA @ 12VDC / 240mA @ 24VDC",
    "powerConsumptionWatts": 5.76,
    "holdingForceLbs": 2500,
    "operationMode": "Fail-Secure (Standard; Optional Fail-Safe 'F' Variant)",
    "mounting": "ANSI 4-7/8\" Hollow Metal / Wood Jamb Mortise",
    "weightLbs": 2.5,
    "depthInches": 1.69,
    "finish": "630 Satin Stainless Steel",
    "certifications": [
      "UL 10C Fire-Rated",
      "NFPA-252 Fire Door Compliant",
      "UL 1034 Burglary-Resistant Outdoor",
      "UL 294 Listed",
      "ANSI/BHMA A156.31 Grade 1",
      "ASTM E330",
      "RoHS"
    ],
    "msrp": 645,
    "taa": true,
    "ndaa": true,
    "datasheetPath": "Datasheets/Access Control/HES/HES 1006 - Datasheet.pdf",
    "image": "assets/images/products/hes_1006.webp",
    "keyFeatures": [
      "Heavy-duty stainless steel dual interlocking plunger strike: 2,500 lbs rated static strength (factory tested >3,000 lbs), 350 ft-lbs dynamic, UL 10C fire-rated",
      "CLB Complete Latchbolt Pac includes J, K, KD, and KM faceplates for cylindrical and mortise locksets up to 3/4\" latchbolt (1-11/16\" / 1.69\" body depth)",
      "Factory tested to exceed 1,000,000 cycles of continuous heavy commercial door operation",
      "Dual-voltage 12/24VDC coil (480mA @ 12VDC / 240mA @ 24VDC = 5.76W)"
    ]
  },
  {
    "id": "securitron-m62-maglock",
    "vendor": "Securitron (ASSA ABLOY)",
    "model": "Securitron M62 1,200 lb Weatherproof Magnalock",
    "sku": "M62",
    "role": "Access Control",
    "category": "access_control",
    "controllerType": "door_lock",
    "lockType": "maglock",
    "failSecure": false,
    "powerSource": "external_dc",
    "directDc": true,
    "voltageVdc": "12/24VDC Auto-Sensing",
    "currentDrawMa": "250mA @ 12VDC / 150mA @ 24VDC",
    "powerConsumptionWatts": 3.6,
    "holdingForceLbs": 1200,
    "operationMode": "Fail-Safe (Requires Fire Alarm Drop & REX)",
    "mounting": "Direct / Header Bracket Mount",
    "weightLbs": 6,
    "depthInches": 1.75,
    "ipRating": "NEMA 4X / IP66 Weatherproof Potted",
    "certifications": [
      "UL 10C Fire-Rated Accessory",
      "UL 294 Listed",
      "ANSI/BHMA A156.23 Grade 1"
    ],
    "msrp": 690,
    "taa": true,
    "ndaa": true,
    "datasheetPath": "Datasheets/Access Control/Securitron/Securitron M62 - Datasheet.pdf",
    "image": "assets/images/products/securitron_m62.webp",
    "keyFeatures": [
      "1,200 lbs (544 kg) holding force electromagnetic lock (8\" L x 3\" H x 1.75\" D) for perimeter gates and hollow metal doors",
      "Fully sealed weatherproof stainless steel housing (NEMA 4X) for outdoor and harsh industrial environments",
      "Automatic dual-voltage 12/24VDC (250mA / 3.0W @ 12VDC; 150mA / 3.6W @ 24VDC) with instant release circuit",
      "Strictly Fail-Safe: requires life-safety Request-to-Exit (REX) and FACP fire relay drop per IBC/NFPA 101"
    ],
    "compatibleAccessories": [
      "ACM8",
      "LSP-C8",
      "DS160"
    ]
  },
  {
    "id": "bosch-ds160-rex-sensor",
    "vendor": "Bosch Security",
    "model": "Bosch DS160 High-Performance Request-to-Exit (REX) PIR Detector",
    "sku": "DS160",
    "role": "Access Control",
    "category": "access_control",
    "controllerType": "rex_sensor",
    "powerSource": "controller_dc",
    "voltageVdc": "12-30VAC/VDC",
    "currentDrawMa": "8mA Standby / 39mA Max @ 12VDC",
    "powerConsumptionWatts": 0.47,
    "relayOutputs": 2,
    "mounting": "Header / Ceiling / Wall Mount above Door",
    "weightLbs": 0.35,
    "depthInches": 1.75,
    "operatingTempMinC": -29,
    "operatingTempMaxC": 49,
    "certifications": [
      "UL 294 Listed"
    ],
    "msrp": 135,
    "taa": true,
    "ndaa": true,
    "datasheetPath": "Datasheets/Access Control/Bosch/Bosch DS160 - Datasheet.pdf",
    "image": "assets/images/products/bosch_ds160.webp",
    "keyFeatures": [
      "Industry-standard Request-to-Exit (REX) PIR motion sensor with Sequential Logic Input (SLI) security",
      "Wrap-around coverage pattern (8 ft x 10 ft typical) with precise louver control to prevent false door-forced-open (DFO) alarms",
      "Dual Form-C 1A @ 30VAC/VDC latchable relays (0.5–64s) for simultaneous access panel REX shunting and lock control (1.80\" H x 6.75\" W x 1.75\" D)",
      "Integrated adjustable 85 dB sounder alert for door-held-open (DHO) local audible warning"
    ]
  },
  {
    "id": "gri-180-12-dps-contact",
    "vendor": "George Risk Industries (GRI)",
    "model": "GRI 180-12 3/4\" Recessed Steel Door Position Switch (DPS)",
    "sku": "180-12",
    "role": "Access Control",
    "category": "access_control",
    "controllerType": "dps_contact",
    "powerSource": "passive",
    "powerConsumptionWatts": 0,
    "switchType": "Closed Loop (Form A Reed Switch, Up to 1/2\" Gap on Steel)",
    "mounting": "3/4\" Recessed Hollow Metal Frame",
    "weightLbs": 0.1,
    "depthInches": 1.13,
    "certifications": [
      "UL 10C Fire-Rated",
      "UL / ULC Listed"
    ],
    "msrp": 28,
    "taa": true,
    "ndaa": true,
    "datasheetPath": "Datasheets/Access Control/GRI/GRI 180-12 - Datasheet.pdf",
    "image": "assets/images/products/gri_180_12.webp",
    "keyFeatures": [
      "Recessed 3/4\" diameter Form A closed-loop magnetic reed contact (10W max, 200VDC, 0.4A) engineered for commercial steel door frames",
      "Maintains up to 1/2\" standard gap on heavy ferrous steel frames without demagnetization",
      "UL 10C Fire-Rated and UL/ULC Approved for hollow metal fire doors",
      "12\" #22 AWG leads with ruggedized self-locking one-piece retaining ribs"
    ]
  },
  {
    "id": "sentrol-1078c-dps-contact",
    "vendor": "Interlogix / Sentrol",
    "model": "Sentrol 1078C 3/4\" Steel Door Recessed Magnetic Contact",
    "sku": "1078C-N",
    "role": "Access Control",
    "category": "access_control",
    "controllerType": "dps_contact",
    "powerSource": "passive",
    "powerConsumptionWatts": 0,
    "switchType": "SPST Form A Closed Loop (Up to 3/8\" Gap on Steel / 7/8\" on Wood)",
    "mounting": "3/4\" Recessed Steel Door & Frame",
    "weightLbs": 0.1,
    "depthInches": 1.13,
    "certifications": [
      "UL 634 Listed",
      "cUL Listed"
    ],
    "msrp": 26,
    "taa": true,
    "ndaa": true,
    "datasheetPath": "Datasheets/Access Control/Sentrol/Sentrol 1078C - Datasheet.pdf",
    "image": "assets/images/products/sentrol_1078c.webp",
    "keyFeatures": [
      "Heavy-duty unibody 3/4\" x 1-1/8\" recessed Form A closed-loop magnetic contact (7.5W, 100V AC/DC, 0.5A max) for steel door frames",
      "Maintains up to 3/8\" make gap in steel (7/8\" in wood) with included 1921C magnet",
      "Encapsulated hermetically sealed reed switch prevents moisture and corrosion failure"
    ]
  },
  {
    "id": "genetec-synergis-cloudlink",
    "vendor": "Genetec",
    "model": "Genetec Synergis Cloud Link PoE+ Intelligent IoT Gateway Appliance",
    "sku": "SY-CLOUDLINK",
    "role": "Access Control",
    "category": "access_control",
    "controllerType": "intelligent_gateway",
    "doorCapacity": 32,
    "readerCapacity": 256,
    "readerProtocols": [
      "OSDP v2 Secure Channel",
      "RS-485",
      "IP TLS 1.3"
    ],
    "powerSource": "poe_switch",
    "poeStandard": "802.3at",
    "poeClass": "Class 4",
    "powerConsumptionWatts": 25,
    "maxPowerWatts": 25.5,
    "mounting": "Trove / DIN / Wall / Rack Shelf",
    "weightLbs": 1.9,
    "depthInches": 2.1,
    "certifications": [
      "UL 294 Listed",
      "FCC Part 15 Class B",
      "CE",
      "FIPS 140-2"
    ],
    "supportedEngines": [
      "Genetec Synergis",
      "Genetec Security Center SaaS"
    ],
    "msrp": 1495,
    "taa": true,
    "ndaa": true,
    "datasheetPath": "Datasheets/Genetec/SystemRequirements.pdf",
    "keyFeatures": [
      "Intelligent PoE+ IoT access control gateway appliance bridging up to 32 Mercury LP/MP panels (up to 256 readers) or 30 Axis A1001/A1601 controllers to Security Center",
      "Offline survivability for up to 600,000 cardholders and 150,000 offline events during WAN/server outages",
      "Powered over IEEE 802.3at PoE+ (25.5W max) or 12-24VDC enclosure power"
    ],
    "compatibleAccessories": [
      "LP1502-POE",
      "MR52-S3",
      "MR50-S3",
      "BT126",
      "BT1212"
    ]
  },
  {
    "id": "mercury-mr50-s3-subcontroller",
    "vendor": "Mercury Security",
    "model": "Mercury MR50-S3 Single-Door Compact RS-485 Sub-Controller",
    "sku": "MR50-S3",
    "role": "Access Control",
    "category": "access_control",
    "controllerType": "sub_controller",
    "doorCapacity": 1,
    "readerCapacity": 2,
    "readerProtocols": [
      "OSDP v2 Secure Channel",
      "Wiegand"
    ],
    "powerSource": "external_dc",
    "directDc": true,
    "voltageVdc": "12-24VDC",
    "currentDrawMa": "150mA (Board) / 450mA w/ Reader @ 12-24VDC",
    "powerConsumptionWatts": 5.4,
    "auxiliaryInputs": 2,
    "relayOutputs": 2,
    "mounting": "Single-Gang Box / DIN / Trove Backplate",
    "weightLbs": 0.25,
    "depthInches": 0.9,
    "operatingTempMinC": 0,
    "operatingTempMaxC": 70,
    "certifications": [
      "UL 294 Recognized",
      "CE",
      "RoHS"
    ],
    "supportedEngines": [
      "Lenel OnGuard",
      "Genetec Synergis",
      "Avigilon Unity",
      "Milestone XProtect Access"
    ],
    "msrp": 395,
    "taa": true,
    "ndaa": true,
    "compatibleAccessories": [
      "BT126",
      "BT1212",
      "ACM8",
      "PD8UL"
    ],
    "keyFeatures": [
      "Compact single-door RS-485 sub-controller supporting 1 reader (or In/Out paired OSDP readers) back to LP1502/LP4502",
      "2x Form-C relay outputs and 2x supervised inputs for DPS and REX monitoring"
    ]
  },
  {
    "id": "altronix-bt126-sla-7ah",
    "vendor": "Altronix",
    "model": "12VDC 7Ah Sealed Lead-Acid (SLA) Access Control Standby Battery",
    "sku": "BT126",
    "role": "Access Control Accessory",
    "category": "access_control",
    "controllerType": "standby_battery",
    "powerSource": "passive",
    "powerConsumptionWatts": 0,
    "voltageVdc": "12VDC (Use 2x in Series for 24VDC UL 294 4-Hr Standby)",
    "mounting": "Enclosure Bottom Shelf (Trove / LifeSafety Power)",
    "weightLbs": 4.8,
    "depthInches": 2.56,
    "msrp": 38,
    "taa": true,
    "ndaa": true,
    "keyFeatures": [
      "Maintenance-free 12VDC 7Ah AGM sealed lead-acid battery for UL 294 access control standby",
      "Pair 2x BT126 in series for 24VDC lock power supplies (Altronix AL1024ULXB2 / LSP FPO75 & FPO150)"
    ]
  },
  {
    "id": "altronix-bt1212-sla-12ah",
    "vendor": "Altronix",
    "model": "12VDC 12Ah Extended Sealed Lead-Acid (SLA) Standby Battery",
    "sku": "BT1212",
    "role": "Access Control Accessory",
    "category": "access_control",
    "controllerType": "standby_battery",
    "powerSource": "passive",
    "powerConsumptionWatts": 0,
    "voltageVdc": "12VDC (Use 2x in Series for 24VDC Extended Standby)",
    "mounting": "Enclosure Bottom Shelf (Trove2 / Trove3 / LSP E4)",
    "weightLbs": 8.4,
    "depthInches": 3.86,
    "msrp": 65,
    "taa": true,
    "ndaa": true,
    "keyFeatures": [
      "High-capacity 12VDC 12Ah AGM standby battery for multi-door enclosures requiring 4–24 hour UL 294 backup",
      "F2 faston spade terminals compatible with Altronix and LifeSafety Power battery harnesses"
    ]
  },
  {
    "id": "altronix-al1024ulxb2",
    "vendor": "Altronix",
    "model": "Altronix AL1024ULXB2 24VDC @ 10A Power Supply / Charger Board",
    "sku": "AL1024ULXB2",
    "role": "Access Control Accessory",
    "category": "access_control",
    "controllerType": "power_module",
    "powerSource": "passive",
    "powerConsumptionWatts": 0,
    "voltageVdc": "24VDC @ 10A Continuous",
    "mounting": "Altronix Trove1 / Trove2 / Trove3 Backplane",
    "weightLbs": 1.6,
    "depthInches": 1.8,
    "certifications": [
      "UL 294 Listed",
      "UL 1481",
      "CSFM"
    ],
    "msrp": 245,
    "taa": true,
    "ndaa": true,
    "keyFeatures": [
      "Delivers 24VDC @ 10A continuous lock & panel supply current with built-in SLA battery charger and AC/battery supervision",
      "Mounts directly onto Trove1, Trove2, and Trove3 pre-tapped standoffs"
    ]
  },
  {
    "id": "altronix-acm8",
    "vendor": "Altronix",
    "model": "Altronix ACM8 8-Output Fused Access Power Controller (FACP Fire Disconnect)",
    "sku": "ACM8",
    "role": "Access Control Accessory",
    "category": "access_control",
    "controllerType": "power_module",
    "powerSource": "passive",
    "powerConsumptionWatts": 0,
    "relayOutputs": 8,
    "mounting": "Altronix Trove Backplane",
    "weightLbs": 0.9,
    "depthInches": 1.5,
    "certifications": [
      "UL 294 Listed"
    ],
    "msrp": 145,
    "taa": true,
    "ndaa": true,
    "keyFeatures": [
      "8 independently controlled Fail-Safe or Fail-Secure fused lock power outputs (2.5A per output)",
      "Integrated FACP Fire Alarm Interface (FAI) master disconnect for NFPA 101 / IBC maglock life-safety release"
    ]
  },
  {
    "id": "altronix-pd8ul",
    "vendor": "Altronix",
    "model": "Altronix PD8UL 8-Output Fused Auxiliary Power Distribution Module",
    "sku": "PD8UL",
    "role": "Access Control Accessory",
    "category": "access_control",
    "controllerType": "power_module",
    "powerSource": "passive",
    "powerConsumptionWatts": 0,
    "mounting": "Altronix Trove Backplane",
    "weightLbs": 0.4,
    "depthInches": 1.2,
    "certifications": [
      "UL 294 Recognized"
    ],
    "msrp": 58,
    "taa": true,
    "ndaa": true,
    "keyFeatures": [
      "Distributes single 12VDC or 24VDC power supply output across 8 individually fused reader/panel branches"
    ]
  },
  {
    "id": "lsp-c8-lock-controller",
    "vendor": "LifeSafety Power",
    "model": "LifeSafety Power C8 8-Relay FAI Lock Control Distribution Module",
    "sku": "LSP-C8",
    "role": "Access Control Accessory",
    "category": "access_control",
    "controllerType": "power_module",
    "powerSource": "passive",
    "powerConsumptionWatts": 0,
    "relayOutputs": 8,
    "mounting": "LifeSafety Power ProWire / FlexPower Enclosure",
    "weightLbs": 0.7,
    "depthInches": 1.4,
    "certifications": [
      "UL 294 Listed"
    ],
    "msrp": 165,
    "taa": true,
    "ndaa": true,
    "keyFeatures": [
      "8 fused 3A lock control relay outputs jumper-selectable for 12VDC/24VDC B1/B2 buses and Fail-Safe FACP fire drop"
    ]
  },
  {
    "id": "lsp-d8p-aux-dist",
    "vendor": "LifeSafety Power",
    "model": "LifeSafety Power D8P 8-Output Class 2 Power-Limited PTC Distribution Module",
    "sku": "LSP-D8P",
    "role": "Access Control Accessory",
    "category": "access_control",
    "controllerType": "power_module",
    "powerSource": "passive",
    "powerConsumptionWatts": 0,
    "mounting": "LifeSafety Power ProWire / FlexPower Enclosure",
    "weightLbs": 0.5,
    "depthInches": 1.2,
    "certifications": [
      "UL 294 Listed"
    ],
    "msrp": 85,
    "taa": true,
    "ndaa": true,
    "keyFeatures": [
      "8 auto-resettable Class 2 PTC 2.5A outputs selectable between 12VDC and 24VDC FlexPower buses"
    ]
  },
  {
    "id": "hid-seos-5006-25pk",
    "vendor": "HID Global",
    "model": "HID Seos 5006 8K Composite Smart Cards (Pack of 25)",
    "sku": "5006PGGMN-25",
    "role": "Access Control Accessory",
    "category": "access_control",
    "controllerType": "credentials",
    "powerSource": "passive",
    "powerConsumptionWatts": 0,
    "weightLbs": 0.4,
    "depthInches": 0.1,
    "msrp": 175,
    "taa": true,
    "ndaa": true,
    "keyFeatures": [
      "25-pack of CR80 composite PET/PVC Seos 8K AES-128 mutual-authentication smart credentials for HID Signo readers"
    ]
  },
  {
    "id": "hid-mobile-access-25pk",
    "vendor": "HID Global",
    "model": "HID Mobile Access BLE/NFC Annual Credential Subscription (25-User Pack)",
    "sku": "MID-SUB-100",
    "role": "Access Control Accessory",
    "category": "access_control",
    "controllerType": "credentials",
    "powerSource": "passive",
    "powerConsumptionWatts": 0,
    "weightLbs": 0,
    "depthInches": 0,
    "msrp": 225,
    "taa": true,
    "ndaa": true,
    "keyFeatures": [
      "25-user annual HID Origo Mobile ID subscription pack supporting iOS/Android BLE Twist-and-Go and NFC tap"
    ]
  }
];

if (typeof window !== "undefined") {
  window.ACCESS_CONTROL_DATABASE = ACCESS_CONTROL_DATABASE;
}
