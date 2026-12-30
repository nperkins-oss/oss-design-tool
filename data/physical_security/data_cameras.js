// =========================================================================
// DATA: ENTERPRISE IP SURVEILLANCE CAMERAS, MOUNTS & GENERIC DESIGN TEMPLATES
// NetSelect Enterprise Architecture
// =========================================================================

const GENERIC_CAMERA_TYPES = [
  {
    "id": "gen-cam-2mp-1080p",
    "sku": "GEN-CAM-2MP-1080P",
    "genericTypeId": "gen-cam-2mp-1080p",
    "isGenericCamera": true,
    "vendor": "Generic (Initial Design)",
    "model": "Single-Sensor 2MP (1080p) Camera",
    "shortLabel": "Single-Sensor 2MP (1080p)",
    "role": "Camera",
    "category": "cameras",
    "formFactor": "Single-Sensor Fixed",
    "resolution": "2MP (1080p FHD)",
    "sensorMegapixels": 2,
    "mpPerHead": 2,
    "heads": 1,
    "defaultFps": 15,
    "compression": "H.265 / H.264",
    "streamBitrateMbps": 2.3,
    "poeStandard": "802.3af",
    "poeClass": "Class 3 (15.4W)",
    "poeTierKey": "af",
    "powerConsumptionWatts": 9,
    "maxPowerWatts": 12.95,
    "fieldOfViewDeg": 100,
    "budgetaryMsrp": 650,
    "msrp": 650,
    "recommendedUpgradeSkus": [
      "02327-001",
      "XNO-6080R"
    ],
    "keyFeatures": [
      "Standard 1080p (2MP) single-sensor IP camera baseline for initial design",
      "IEEE 802.3af PoE Class 3 (9.0W typical / 12.95W max budget allocation)",
      "Counts as 1 video stream @ 2MP in the Storage & Genetec Archiver Calculator"
    ]
  },
  {
    "id": "gen-cam-4mp-2k",
    "sku": "GEN-CAM-4MP-2K",
    "genericTypeId": "gen-cam-4mp-2k",
    "isGenericCamera": true,
    "vendor": "Generic (Initial Design)",
    "model": "Single-Sensor 4MP (2K QHD) Camera",
    "shortLabel": "Single-Sensor 4MP (2K)",
    "role": "Camera",
    "category": "cameras",
    "formFactor": "Single-Sensor Fixed",
    "resolution": "4MP (2K QHD)",
    "sensorMegapixels": 4,
    "mpPerHead": 4,
    "heads": 1,
    "defaultFps": 15,
    "compression": "H.265 / H.264",
    "streamBitrateMbps": 3.3,
    "poeStandard": "802.3af",
    "poeClass": "Class 3 (15.4W)",
    "poeTierKey": "af",
    "powerConsumptionWatts": 10.5,
    "maxPowerWatts": 12.95,
    "fieldOfViewDeg": 100,
    "budgetaryMsrp": 795,
    "msrp": 795,
    "recommendedUpgradeSkus": [
      "02331-001",
      "5.0C-H5A-DO1",
      "02327-001"
    ],
    "keyFeatures": [
      "Standard 4MP (2K QHD) single-sensor IP camera baseline for initial design",
      "IEEE 802.3af PoE Class 3 (10.5W typical / 12.95W max budget allocation)",
      "Counts as 1 video stream @ 4MP in the Storage & Genetec Archiver Calculator"
    ]
  },
  {
    "id": "gen-cam-5mp",
    "sku": "GEN-CAM-5MP",
    "genericTypeId": "gen-cam-5mp",
    "isGenericCamera": true,
    "vendor": "Generic (Initial Design)",
    "model": "Single-Sensor 5MP Camera",
    "shortLabel": "Single-Sensor 5MP",
    "role": "Camera",
    "category": "cameras",
    "formFactor": "Single-Sensor Fixed",
    "resolution": "5MP (2592x1944)",
    "sensorMegapixels": 5,
    "mpPerHead": 5,
    "heads": 1,
    "defaultFps": 15,
    "compression": "H.265 / H.264",
    "streamBitrateMbps": 4.1,
    "poeStandard": "802.3af",
    "poeClass": "Class 3 (15.4W)",
    "poeTierKey": "af",
    "powerConsumptionWatts": 11,
    "maxPowerWatts": 12.95,
    "fieldOfViewDeg": 95,
    "budgetaryMsrp": 950,
    "msrp": 950,
    "recommendedUpgradeSkus": [
      "5.0C-H5A-DO1",
      "XNV-8081Z"
    ],
    "keyFeatures": [
      "Standard 5MP single-sensor IP camera baseline for initial design",
      "IEEE 802.3af PoE Class 3 (11.0W typical / 12.95W max budget allocation)",
      "Counts as 1 video stream @ 5MP in the Storage & Genetec Archiver Calculator"
    ]
  },
  {
    "id": "gen-cam-8mp-4k",
    "sku": "GEN-CAM-8MP-4K",
    "genericTypeId": "gen-cam-8mp-4k",
    "isGenericCamera": true,
    "vendor": "Generic (Initial Design)",
    "model": "Single-Sensor 8MP (4K UHD) Camera",
    "shortLabel": "Single-Sensor 8MP (4K)",
    "role": "Camera",
    "category": "cameras",
    "formFactor": "Single-Sensor 4K",
    "resolution": "8MP (4K UHD)",
    "sensorMegapixels": 8,
    "mpPerHead": 8,
    "heads": 1,
    "defaultFps": 15,
    "compression": "H.265 / H.264",
    "streamBitrateMbps": 6.2,
    "poeStandard": "802.3at",
    "poeClass": "Class 4 (30W PoE+)",
    "poeTierKey": "at",
    "powerConsumptionWatts": 15,
    "maxPowerWatts": 25.5,
    "fieldOfViewDeg": 100,
    "budgetaryMsrp": 1250,
    "msrp": 1250,
    "recommendedUpgradeSkus": [
      "02131-001",
      "NDV-5704-AL",
      "XNP-9250R"
    ],
    "keyFeatures": [
      "4K UHD (8MP) single-sensor IP camera baseline with IR/heater headroom",
      "IEEE 802.3at PoE+ Class 4 (15.0W typical / 25.5W max budget allocation)",
      "Counts as 1 video stream @ 8MP (4K) in the Storage & Genetec Archiver Calculator"
    ]
  },
  {
    "id": "gen-cam-6mp-360",
    "sku": "GEN-CAM-6MP-360",
    "genericTypeId": "gen-cam-6mp-360",
    "isGenericCamera": true,
    "vendor": "Generic (Initial Design)",
    "model": "6MP 360° Fisheye Panoramic Camera",
    "shortLabel": "6MP 360° Fisheye",
    "role": "Camera",
    "category": "cameras",
    "formFactor": "360° Panoramic Fisheye",
    "resolution": "6MP 360° Panoramic",
    "sensorMegapixels": 6,
    "mpPerHead": 6,
    "heads": 1,
    "defaultFps": 15,
    "compression": "H.265 / H.264",
    "streamBitrateMbps": 4.8,
    "poeStandard": "802.3af",
    "poeClass": "Class 3 (15.4W)",
    "poeTierKey": "af",
    "powerConsumptionWatts": 11.5,
    "maxPowerWatts": 12.95,
    "fieldOfViewDeg": 360,
    "budgetaryMsrp": 750,
    "msrp": 750,
    "recommendedUpgradeSkus": [
      "02329-001",
      "02330-001"
    ],
    "keyFeatures": [
      "6MP 360° hemispherical fisheye camera baseline for full-room overview",
      "IEEE 802.3af PoE Class 3 (11.5W typical / 12.95W max budget allocation)",
      "Counts as 1 video stream @ 6MP in the Storage & Genetec Archiver Calculator"
    ]
  },
  {
    "id": "gen-cam-12mp-360",
    "sku": "GEN-CAM-12MP-360",
    "genericTypeId": "gen-cam-12mp-360",
    "isGenericCamera": true,
    "vendor": "Generic (Initial Design)",
    "model": "12MP 360° Fisheye Panoramic Camera",
    "shortLabel": "12MP 360° Fisheye",
    "role": "Camera",
    "category": "cameras",
    "formFactor": "360° Panoramic Fisheye",
    "resolution": "12MP 360° Panoramic",
    "sensorMegapixels": 12,
    "mpPerHead": 12,
    "heads": 1,
    "defaultFps": 15,
    "compression": "H.265 / H.264",
    "streamBitrateMbps": 8.5,
    "poeStandard": "802.3at",
    "poeClass": "Class 4 (30W PoE+)",
    "poeTierKey": "at",
    "powerConsumptionWatts": 16,
    "maxPowerWatts": 25.5,
    "fieldOfViewDeg": 360,
    "budgetaryMsrp": 950,
    "msrp": 950,
    "recommendedUpgradeSkus": [
      "02330-001",
      "02329-001"
    ],
    "keyFeatures": [
      "12MP high-resolution 360° fisheye camera baseline with IR illumination",
      "IEEE 802.3at PoE+ Class 4 (16.0W typical / 25.5W max budget allocation)",
      "Counts as 1 video stream @ 12MP in the Storage & Genetec Archiver Calculator"
    ]
  },
  {
    "id": "gen-cam-dual-1080p",
    "sku": "GEN-CAM-DUAL-1080P",
    "genericTypeId": "gen-cam-dual-1080p",
    "isGenericCamera": true,
    "vendor": "Generic (Initial Design)",
    "model": "Dual-Sensor 1080P (2x 2MP) Camera",
    "shortLabel": "Dual-Sensor 1080P (2x 2MP)",
    "role": "Camera",
    "category": "cameras",
    "formFactor": "Multi-Sensor (Dual-Head)",
    "resolution": "Dual 1080P (2x 2MP)",
    "sensorMegapixels": 4,
    "mpPerHead": 2,
    "heads": 2,
    "defaultFps": 15,
    "compression": "H.265 / H.264",
    "streamBitrateMbps": 4.6,
    "poeStandard": "802.3at",
    "poeClass": "Class 4 (30W PoE+)",
    "poeTierKey": "at",
    "powerConsumptionWatts": 16.5,
    "maxPowerWatts": 25.5,
    "fieldOfViewDeg": 180,
    "budgetaryMsrp": 995,
    "msrp": 995,
    "recommendedUpgradeSkus": [
      "02483-001",
      "02813-001"
    ],
    "keyFeatures": [
      "Bi-directional / hallway Dual-Sensor (2x 2MP 1080p) camera baseline on a single IP drop",
      "IEEE 802.3at PoE+ Class 4 (16.5W typical / 25.5W max budget allocation)",
      "Counts as 2 video streams @ 2MP each in the Storage & Genetec Archiver Calculator"
    ]
  },
  {
    "id": "gen-cam-quad-4mp",
    "sku": "GEN-CAM-QUAD-4MP",
    "genericTypeId": "gen-cam-quad-4mp",
    "isGenericCamera": true,
    "vendor": "Generic (Initial Design)",
    "model": "Quad-Sensor 4MP (4x 4MP / 16MP) Multi-Imager",
    "shortLabel": "Quad-Sensor 4MP (4x 4MP)",
    "role": "Camera",
    "category": "cameras",
    "formFactor": "Multi-Sensor (Quad-Head)",
    "resolution": "Quad 4MP (4x 4MP / 16MP)",
    "sensorMegapixels": 16,
    "mpPerHead": 4,
    "heads": 4,
    "defaultFps": 15,
    "compression": "H.265 / H.264",
    "streamBitrateMbps": 13.2,
    "poeStandard": "802.3at",
    "poeClass": "Class 4 (30W PoE+)",
    "poeTierKey": "at",
    "powerConsumptionWatts": 22,
    "maxPowerWatts": 25.5,
    "fieldOfViewDeg": 270,
    "budgetaryMsrp": 1695,
    "msrp": 1695,
    "recommendedUpgradeSkus": [
      "02813-001",
      "PNM-9322VQP"
    ],
    "keyFeatures": [
      "Quad-head (4x 4MP = 16MP) 180°/270°/360° multi-sensor camera on a single network drop",
      "IEEE 802.3at PoE+ Class 4 (22.0W typical / 25.5W max budget allocation)",
      "Counts as 4 video streams @ 4MP each in the Storage & Genetec Archiver Calculator"
    ]
  },
  {
    "id": "gen-cam-5sensor-ptz",
    "sku": "GEN-CAM-5SENS-PTZ",
    "genericTypeId": "gen-cam-5sensor-ptz",
    "isGenericCamera": true,
    "vendor": "Generic (Initial Design)",
    "model": "5-Sensor Multi-Imager with PTZ (4x Panoramic + PTZ, 60W PoE++)",
    "shortLabel": "5-Sensor + PTZ (60W PoE++)",
    "role": "Camera",
    "category": "cameras",
    "formFactor": "Multi-Sensor + PTZ Combo",
    "resolution": "5-Sensor + PTZ (4x 5MP + PTZ)",
    "sensorMegapixels": 24,
    "mpPerHead": 5,
    "heads": 5,
    "defaultFps": 15,
    "compression": "H.265 / H.264",
    "streamBitrateMbps": 20.5,
    "poeStandard": "802.3bt",
    "poeClass": "Class 6 (60W PoE++)",
    "poeTierKey": "bt60",
    "powerConsumptionWatts": 48,
    "maxPowerWatts": 60,
    "fieldOfViewDeg": 360,
    "budgetaryMsrp": 3650,
    "msrp": 3650,
    "recommendedUpgradeSkus": [
      "PNM-9322VQP",
      "XNP-9250R"
    ],
    "keyFeatures": [
      "4x multi-directional overview sensors plus 1x motorized optical zoom PTZ on a single drop",
      "Requires IEEE 802.3bt Type 3 (60W PoE++ Class 6 — 48W typical / 60W max)",
      "Counts as 5 video streams in the Storage & Genetec Archiver Calculator"
    ]
  },
  {
    "id": "gen-cam-ptz",
    "sku": "GEN-CAM-PTZ",
    "genericTypeId": "gen-cam-ptz",
    "isGenericCamera": true,
    "vendor": "Generic (Initial Design)",
    "model": "PTZ Pan-Tilt-Zoom Camera (PoE+ / PoE++)",
    "shortLabel": "PTZ Camera (30x Optical)",
    "role": "Camera",
    "category": "cameras",
    "formFactor": "PTZ (Pan-Tilt-Zoom)",
    "resolution": "4MP / 8MP PTZ",
    "sensorMegapixels": 4,
    "mpPerHead": 4,
    "heads": 1,
    "defaultFps": 30,
    "compression": "H.265 / H.264",
    "streamBitrateMbps": 5.5,
    "poeStandard": "802.3at",
    "poeClass": "Class 4 (30W PoE+)",
    "poeTierKey": "at",
    "powerConsumptionWatts": 22,
    "maxPowerWatts": 30,
    "fieldOfViewDeg": 65,
    "budgetaryMsrp": 1895,
    "msrp": 1895,
    "recommendedUpgradeSkus": [
      "XNP-9250R",
      "XNV-8081Z"
    ],
    "keyFeatures": [
      "Motorized Pan-Tilt-Zoom (PTZ) camera baseline (30fps continuous motion tracking)",
      "IEEE 802.3at PoE+ Class 4 (22.0W typical / 30.0W max budget allocation)",
      "Counts as 1 high-frame-rate PTZ video stream in the Storage & Genetec Archiver Calculator"
    ]
  },
  {
    "id": "gen-cam-lpr-60w",
    "sku": "GEN-CAM-LPR-60W",
    "genericTypeId": "gen-cam-lpr-60w",
    "isGenericCamera": true,
    "vendor": "Generic (Initial Design)",
    "model": "LPR / ANPR License Plate Camera (60W PoE++)",
    "shortLabel": "LPR Camera (60W PoE++)",
    "role": "Camera",
    "category": "cameras",
    "formFactor": "Bullet (LPR / High-Power IR)",
    "resolution": "4MP High-FPS LPR (60fps)",
    "sensorMegapixels": 4,
    "mpPerHead": 4,
    "heads": 1,
    "defaultFps": 30,
    "compression": "H.265 / H.264",
    "streamBitrateMbps": 6.5,
    "poeStandard": "802.3bt",
    "poeClass": "Class 6 (60W PoE++)",
    "poeTierKey": "bt60",
    "powerConsumptionWatts": 45,
    "maxPowerWatts": 60,
    "fieldOfViewDeg": 35,
    "budgetaryMsrp": 1650,
    "msrp": 1650,
    "recommendedUpgradeSkus": [
      "01751-001",
      "02331-001"
    ],
    "keyFeatures": [
      "Dedicated LPR / ANPR vehicle capture camera with high-output pulsed IR & environmental heater",
      "Requires IEEE 802.3bt Type 3 (60W PoE++ Class 6 — 45W typical / 60W max budget allocation)",
      "Counts as 1 high-bitrate LPR stream in the Storage & Genetec Archiver Calculator"
    ]
  }
];

const CAMERAS_DATABASE = [
  {
    "id": "axis-p3265-lve-dome",
    "vendor": "Axis Communications",
    "model": "Axis P3265-LVE 2MP Fixed Dome Camera",
    "sku": "02327-001",
    "depthInches": 4.09,
    "ndaa": true,
    "role": "Camera",
    "category": "cameras",
    "formFactor": "Dome (Vandal-Resistant)",
    "resolution": "2MP (1080p @ 60fps)",
    "sensorMegapixels": 2,
    "mpPerHead": 2,
    "heads": 1,
    "defaultFps": 60,
    "compression": "H.265 / H.264 / Zipstream",
    "streamBitrateMbps": 3.5,
    "poeStandard": "802.3af",
    "poeClass": "Class 3",
    "powerConsumptionWatts": 4.8,
    "maxPowerWatts": 10.7,
    "irIllumination": true,
    "irRangeMeters": 40,
    "lens": "3.4-8.9mm Varifocal",
    "lensType": "Varifocal 3.4-8.9mm, F1.8 (Remote Zoom & Focus, P-Iris)",
    "fieldOfViewDeg": 100,
    "ipRating": "IP66 / NEMA 4X",
    "ikRating": "IK10 Vandal-Proof",
    "operatingTempMinC": -40,
    "operatingTempMaxC": 50,
    "weightLbs": 1.8,
    "msrp": 699,
    "taa": true,
    "deepLearningAnalytics": true,
    "keyFeatures": [
      "Lightfinder 2.0 and Forensic WDR (up to 120 dB) for extreme low-light clarity",
      "OptimizedIR up to 40 meters (130 ft) without ambient light",
      "Axis ARTPEC-8 chip with deep learning processing unit (DLPU) for object classification",
      "Standard 802.3af PoE Class 3 (4.8W typical / 10.7W max draw)"
    ],
    "datasheetPath": "Datasheets/Physical Security/Axis/Axis P3265-LVE - Datasheet.pdf",
    "image": "assets/images/products/axis_p3265_lve.webp",
    "compatibleMounts": [
      "5504-821",
      "02247-001",
      "5504-671",
      "01165-001",
      "5017-641",
      "5507-271"
    ],
    "compatibleAccessories": [
      "01513-001",
      "01470-001",
      "01491-001",
      "01809-001"
    ],
    "featureLicenses": [
      "AXIS-LPV-LIC"
    ]
  },
  {
    "id": "axis-q3538-lve-4k-dome",
    "vendor": "Axis Communications",
    "model": "Axis Q3538-LVE 4K AI Dome Camera",
    "sku": "02131-001",
    "depthInches": 4.9,
    "ndaa": true,
    "role": "Camera",
    "category": "cameras",
    "formFactor": "Dome (Ultra High-Res)",
    "resolution": "4K (8MP @ 60fps)",
    "sensorMegapixels": 8,
    "mpPerHead": 8,
    "heads": 1,
    "defaultFps": 60,
    "compression": "H.265 / H.264 / Zipstream",
    "streamBitrateMbps": 8.5,
    "poeStandard": "802.3at",
    "poeClass": "Class 4",
    "powerConsumptionWatts": 9,
    "maxPowerWatts": 23,
    "irIllumination": true,
    "irRangeMeters": 40,
    "lens": "6.2-12.9mm Varifocal",
    "lensType": "Varifocal 6.2-12.9mm, F1.6-2.9 (Remote Zoom & Focus, P-Iris)",
    "fieldOfViewDeg": 103,
    "ipRating": "IP66 / IP6K9K / NEMA 4X",
    "ikRating": "IK10+ Vandal-Proof (50 Joules)",
    "operatingTempMinC": -50,
    "operatingTempMaxC": 60,
    "weightLbs": 4.6,
    "msrp": 1489,
    "taa": true,
    "deepLearningAnalytics": true,
    "keyFeatures": [
      "Superior 1/1.2\" 4K UHD sensor with ARTPEC-8 edge deep learning analytics and IR-shielded dome",
      "Built-in heater for harsh -50°C to +60°C deployments with OptimizedIR up to 40m (130 ft)",
      "Electronic image stabilization (EIS) for high-vibration bridge and pole mounts",
      "PoE+ 802.3at Class 4 power delivery (9.0W typical / 23.0W max with heater & IR active)"
    ],
    "datasheetPath": "Datasheets/Physical Security/Axis/Axis Q3538-LVE - Datasheet.pdf",
    "image": "assets/images/products/axis_q3538_lve.webp",
    "compatibleMounts": [
      "5504-821",
      "5504-671",
      "01165-001",
      "5017-641",
      "5507-271"
    ],
    "compatibleAccessories": [
      "5506-951",
      "01470-001",
      "01809-001",
      "02114-001"
    ],
    "featureLicenses": [
      "AXIS-PD-1CH"
    ]
  },
  {
    "id": "hanwha-xnv-8081z-4k-ptz",
    "vendor": "Hanwha Vision",
    "model": "Hanwha XNV-8081Z 5MP PTRZ Vandal Dome",
    "sku": "XNV-8081Z",
    "depthInches": 4.9,
    "ndaa": true,
    "role": "Camera",
    "category": "cameras",
    "formFactor": "Dome (PTRZ Motorized)",
    "resolution": "5MP (2560 x 1920 @ 30fps)",
    "sensorMegapixels": 5,
    "mpPerHead": 5,
    "heads": 1,
    "defaultFps": 30,
    "compression": "H.265 / H.264 / WiseStream II",
    "streamBitrateMbps": 4.5,
    "poeStandard": "802.3af",
    "poeClass": "Class 3",
    "powerConsumptionWatts": 5.47,
    "maxPowerWatts": 12.3,
    "irIllumination": false,
    "lens": "3.9-9.4mm Motorized PTRZ",
    "lensType": "Motorized PTRZ 3.9-9.4mm (2.4x Zoom, F1.3-2.4, P-Iris)",
    "fieldOfViewDeg": 92.1,
    "ipRating": "IP67 / IP66 / IP6K9K / NEMA 4X",
    "ikRating": "IK10+ Vandal-Proof",
    "operatingTempMinC": -50,
    "operatingTempMaxC": 60,
    "weightLbs": 3.86,
    "msrp": 1250,
    "taa": true,
    "deepLearningAnalytics": false,
    "keyFeatures": [
      "Remote PTRZ (Pan, Tilt, Rotate, Zoom) allows 100% hands-free FOV adjustment from software",
      "150dB / 120dB true WDR with 1/1.8\" low-light CMOS sensor (0.07 Lux Color / 0.007 Lux B/W)",
      "Dual microSD/SDHC/SDXC memory slots for up to 512GB edge recording redundancy",
      "IEEE 802.3af PoE Class 3 certified power consumption (5.47W typical / 12.3W max)"
    ],
    "datasheetPath": "Datasheets/Physical Security/Hanwha/Hanwha XNV-8081Z - Datasheet.pdf",
    "image": "assets/images/products/hanwha_xnv_8081z.webp",
    "compatibleMounts": [
      "SBP-300WMW1",
      "SBP-390WMW2",
      "SBP-300CMW",
      "SBP-300PMW2",
      "SBP-300KMW1",
      "SBP-300LMW"
    ],
    "compatibleAccessories": [
      "SBP-187HMW",
      "SBP-300BW",
      "01491-001",
      "01809-001"
    ]
  },
  {
    "id": "hanwha-xno-6080r-bullet",
    "vendor": "Hanwha Vision",
    "model": "Hanwha XNO-6080R 2MP Outdoor Bullet Camera",
    "sku": "XNO-6080R",
    "depthInches": 13.3,
    "ndaa": true,
    "role": "Camera",
    "category": "cameras",
    "formFactor": "Bullet",
    "resolution": "2MP (1080p @ 60fps)",
    "sensorMegapixels": 2,
    "mpPerHead": 2,
    "heads": 1,
    "defaultFps": 60,
    "compression": "H.265 / H.264 / WiseStream II",
    "streamBitrateMbps": 3.2,
    "poeStandard": "802.3af",
    "poeClass": "Class 3",
    "powerConsumptionWatts": 8.5,
    "maxPowerWatts": 12.95,
    "irIllumination": true,
    "irRangeMeters": 50,
    "lens": "2.8-12mm Motorized",
    "lensType": "Varifocal 2.8-12mm Motorized Zoom",
    "fieldOfViewDeg": 109,
    "ipRating": "IP67 / NEMA 4X",
    "ikRating": "IK10 Vandal-Proof",
    "operatingTempMinC": -40,
    "operatingTempMaxC": 55,
    "weightLbs": 2.8,
    "msrp": 650,
    "taa": true,
    "deepLearningAnalytics": false,
    "keyFeatures": [
      "Long-range 50m IR illumination ideal for building perimeters and fence lines",
      "Hallway view support (90°/270° image rotation) for narrow corridors and alleys",
      "Defog and digital image stabilization with built-in gyro sensor",
      "Standard 802.3af PoE Class 3 power delivery"
    ],
    "compatibleMounts": [
      "SBP-300PMW2",
      "SBP-300KMW1"
    ],
    "compatibleAccessories": [
      "SBP-300BW",
      "01491-001"
    ]
  },
  {
    "id": "avigilon-5c-h5a-do1-dome",
    "vendor": "Avigilon",
    "model": "Avigilon 5.0C-H5A-DO1 5MP Outdoor Dome",
    "sku": "5.0C-H5A-DO1",
    "depthInches": 4.8,
    "ndaa": true,
    "role": "Camera",
    "category": "cameras",
    "formFactor": "Dome (Vandal-Proof)",
    "resolution": "5MP (2592 x 1944 @ 30fps)",
    "sensorMegapixels": 5,
    "mpPerHead": 5,
    "heads": 1,
    "defaultFps": 30,
    "compression": "H.265 / H.264 / HDSM SmartCodec",
    "streamBitrateMbps": 5.5,
    "poeStandard": "802.3af",
    "poeClass": "Class 3",
    "powerConsumptionWatts": 11,
    "maxPowerWatts": 13,
    "irIllumination": true,
    "irRangeMeters": 35,
    "lens": "3.3-9mm Varifocal",
    "lensType": "Varifocal 3.3-9mm Remote Focus & Zoom, P-Iris",
    "fieldOfViewDeg": 92,
    "ipRating": "IP66 / IP67",
    "ikRating": "IK10 Vandal-Proof",
    "operatingTempMinC": -40,
    "operatingTempMaxC": 65,
    "weightLbs": 3.06,
    "msrp": 1120,
    "taa": true,
    "deepLearningAnalytics": true,
    "keyFeatures": [
      "Next-Generation Video Analytics (NGVA) for enhanced object detection and facial appearance search",
      "High Definition Stream Management (HDSM) SmartCodec drastically minimizes bandwidth without fidelity loss",
      "Impact-resistant cast aluminum housing rated IP66/IP67 and IK10 (3.06 lbs)",
      "Operates seamlessly on IEEE 802.3af Class 3 PoE (11W IR off / 13W max with IR)"
    ],
    "datasheetPath": "Datasheets/Physical Security/Avigilon/Avigilon H5A Dome Series - Datasheet.pdf",
    "image": "assets/images/products/avigilon_h5a_dome.webp",
    "compatibleMounts": [
      "H4A-MT-WALL1",
      "PLMT-1001",
      "CRNMT-1001"
    ],
    "compatibleAccessories": [
      "H4A-MT-NPTA1",
      "H4A-DO-JBOX1",
      "01809-001"
    ],
    "featureLicenses": [
      "CAM-FIPS"
    ]
  },
  {
    "id": "bosch-flexidome-5100i-4k",
    "vendor": "Bosch",
    "model": "Bosch FLEXIDOME indoor 5100i 4K IR Dome",
    "sku": "NDV-5704-AL",
    "depthInches": 4.3,
    "ndaa": true,
    "role": "Camera",
    "category": "cameras",
    "formFactor": "Dome (Indoor)",
    "resolution": "4K (8MP @ 30fps)",
    "sensorMegapixels": 8,
    "mpPerHead": 8,
    "heads": 1,
    "defaultFps": 30,
    "compression": "H.265 / H.264 / Intelligent Dynamic Noise Reduction",
    "streamBitrateMbps": 6,
    "poeStandard": "802.3af",
    "poeClass": "Class 3",
    "powerConsumptionWatts": 6.62,
    "maxPowerWatts": 10.59,
    "irIllumination": true,
    "irRangeMeters": 45,
    "lens": "3.2-10.5mm Motorized",
    "lensType": "Motorized Varifocal 3.2-10.5mm, F1.6, P-Iris",
    "fieldOfViewDeg": 105,
    "ipRating": "IP54",
    "ikRating": "IK10 Vandal-Resistant",
    "operatingTempMinC": -20,
    "operatingTempMaxC": 50,
    "weightLbs": 2.2,
    "msrp": 1040,
    "taa": true,
    "deepLearningAnalytics": true,
    "keyFeatures": [
      "IVA Pro Buildings built-in deep learning object classification (persons and vehicles)",
      "High Dynamic Range (HDR 120 dB) 8MP UHD sensor for challenging architectural lighting",
      "Modular 3.2-10.5mm P-Iris optics (105°–31° HFOV) for rapid tool-less field installation",
      "IEEE 802.3af Class 3 PoE power consumption (6.62W IR off / 10.59W max IR on)"
    ],
    "datasheetPath": "Datasheets/Physical Security/Bosch/Bosch FLEXIDOME IP 5000i - Datasheet.pdf",
    "image": "assets/images/products/bosch_ndv_5704_al.webp",
    "compatibleMounts": [
      "NDA-U-WMT",
      "NDA-U-PMT",
      "NDA-U-PMAL",
      "NDA-U-CMT",
      "NDA-U-RMT"
    ],
    "compatibleAccessories": [
      "NDA-5080-PIP",
      "NDA-U-CBB",
      "MSD-256G"
    ],
    "featureLicenses": [
      "MVC-IVA-PER",
      "MVC-IVA-TRA"
    ]
  },
  {
    "id": "axis-m4317-plve-6mp-360",
    "vendor": "Axis Communications",
    "model": "Axis M4317-PLVE 6MP 360° Panoramic Dome",
    "sku": "02329-001",
    "depthInches": 2.8,
    "ndaa": true,
    "role": "Camera",
    "category": "cameras",
    "formFactor": "360° Panoramic Fisheye",
    "resolution": "6MP 360° (30fps)",
    "sensorMegapixels": 6,
    "mpPerHead": 6,
    "heads": 1,
    "defaultFps": 30,
    "compression": "H.265 / H.264 / Zipstream",
    "streamBitrateMbps": 4.8,
    "poeStandard": "802.3af",
    "poeClass": "Class 3",
    "powerConsumptionWatts": 8.5,
    "maxPowerWatts": 12.95,
    "irIllumination": true,
    "irRangeMeters": 20,
    "lens": "1.1mm 360° Fisheye",
    "lensType": "1.1mm Stereographic 360° Fisheye",
    "fieldOfViewDeg": 360,
    "ipRating": "IP66 / NEMA 4X",
    "ikRating": "IK10 Vandal-Proof",
    "operatingTempMinC": -40,
    "operatingTempMaxC": 50,
    "weightLbs": 1.9,
    "msrp": 749,
    "taa": true,
    "deepLearningAnalytics": true,
    "keyFeatures": [
      "Complete 180°/360° overview with stereographic lens and Sharpdome 360 IR",
      "Built-in deep learning processing unit (DLPU) for edge analytics",
      "Standard IEEE 802.3af PoE Class 3 (8.5W typical)"
    ],
    "compatibleMounts": [
      "5504-821",
      "02247-001",
      "5504-671",
      "01165-001",
      "5017-641"
    ],
    "compatibleAccessories": [
      "01460-001",
      "01470-001",
      "01491-001",
      "01809-001"
    ]
  },
  {
    "id": "axis-m4318-plve-12mp-360",
    "vendor": "Axis Communications",
    "model": "Axis M4318-PLVE 12MP 360° Panoramic Dome",
    "sku": "02330-001",
    "depthInches": 2.8,
    "ndaa": true,
    "role": "Camera",
    "category": "cameras",
    "formFactor": "360° Panoramic Fisheye",
    "resolution": "12MP 360° (30fps)",
    "sensorMegapixels": 12,
    "mpPerHead": 12,
    "heads": 1,
    "defaultFps": 30,
    "compression": "H.265 / H.264 / Zipstream",
    "streamBitrateMbps": 8.5,
    "poeStandard": "802.3at",
    "poeClass": "Class 4",
    "powerConsumptionWatts": 11.4,
    "maxPowerWatts": 16.2,
    "irIllumination": true,
    "irRangeMeters": 20,
    "lens": "1.2mm 360° Fisheye",
    "lensType": "1.2mm Stereographic 360° Fisheye",
    "fieldOfViewDeg": 360,
    "ipRating": "IP66 / NEMA 4X",
    "ikRating": "IK10 Vandal-Proof",
    "operatingTempMinC": -40,
    "operatingTempMaxC": 50,
    "weightLbs": 1.9,
    "msrp": 949,
    "taa": true,
    "deepLearningAnalytics": true,
    "keyFeatures": [
      "High-density 12MP 360° panoramic overview with individually controllable IR LEDs",
      "Support for up to four individually dewarped view areas",
      "IEEE 802.3at PoE+ Class 4 power delivery"
    ],
    "compatibleMounts": [
      "5504-821",
      "02247-001",
      "5504-671",
      "01165-001",
      "5017-641"
    ],
    "compatibleAccessories": [
      "01460-001",
      "01470-001",
      "01809-001",
      "02114-001"
    ]
  },
  {
    "id": "axis-p4705-plve-dual-2mp",
    "vendor": "Axis Communications",
    "model": "Axis P4705-PLVE Dual-Sensor 2x 2MP (1080p) Dome",
    "sku": "02483-001",
    "depthInches": 3.5,
    "ndaa": true,
    "role": "Camera",
    "category": "cameras",
    "formFactor": "Multi-Sensor (Dual-Head)",
    "resolution": "2x 2MP (Dual 1080p @ 60fps)",
    "sensorMegapixels": 4,
    "mpPerHead": 2,
    "heads": 2,
    "defaultFps": 60,
    "compression": "H.265 / H.264 / Zipstream",
    "streamBitrateMbps": 5,
    "poeStandard": "802.3at",
    "poeClass": "Class 4",
    "powerConsumptionWatts": 11.2,
    "maxPowerWatts": 19.6,
    "irIllumination": true,
    "irRangeMeters": 25,
    "lens": "2x 3.3-8.1mm Varifocal",
    "lensType": "2x Varifocal 3.3-8.1mm Remote Zoom",
    "fieldOfViewDeg": 180,
    "ipRating": "IP66 / IP67 / NEMA 4X",
    "ikRating": "IK10 Vandal-Proof",
    "operatingTempMinC": -30,
    "operatingTempMaxC": 50,
    "weightLbs": 2.4,
    "msrp": 999,
    "taa": true,
    "deepLearningAnalytics": true,
    "keyFeatures": [
      "Dual-sensor 2x 2MP multidirectional camera with 360° IR on a single IP address",
      "Ideal for hallways, intersections, and building corners",
      "IEEE 802.3at PoE+ Class 4 power delivery"
    ],
    "compatibleMounts": [
      "5504-821",
      "5504-671",
      "01165-001",
      "5017-641"
    ],
    "compatibleAccessories": [
      "01460-001",
      "01470-001",
      "01809-001"
    ]
  },
  {
    "id": "axis-p3737-ple-quad-5mp",
    "vendor": "Axis Communications",
    "model": "Axis P3737-PLE Quad-Sensor (4x 5MP) Multi-Imager",
    "sku": "02813-001",
    "depthInches": 3.6,
    "ndaa": true,
    "role": "Camera",
    "category": "cameras",
    "formFactor": "Multi-Sensor (Quad-Head)",
    "resolution": "4x 5MP (20MP Quad Multi-Sensor)",
    "sensorMegapixels": 20,
    "mpPerHead": 5,
    "heads": 4,
    "defaultFps": 20,
    "compression": "H.265 / H.264 / Zipstream",
    "streamBitrateMbps": 13.5,
    "poeStandard": "802.3at",
    "poeClass": "Class 4",
    "powerConsumptionWatts": 18,
    "maxPowerWatts": 25.5,
    "irIllumination": true,
    "irRangeMeters": 30,
    "lens": "4x 3.2-8.1mm Motorized",
    "lensType": "4x Motorized Varifocal 3.2-8.1mm",
    "fieldOfViewDeg": 270,
    "ipRating": "IP66 / IP67 / NEMA 4X",
    "ikRating": "IK10 Vandal-Proof",
    "operatingTempMinC": -30,
    "operatingTempMaxC": 50,
    "weightLbs": 4.8,
    "msrp": 1699,
    "taa": true,
    "deepLearningAnalytics": true,
    "keyFeatures": [
      "Four flexible varifocal camera heads on a single network drop and single VMS license",
      "360° IR illumination with individually controllable LEDs",
      "IEEE 802.3at PoE+ Class 4 (18W typical / 25.5W max)"
    ],
    "compatibleMounts": [
      "5504-821",
      "5504-671",
      "01165-001",
      "5017-641",
      "5507-271"
    ],
    "compatibleAccessories": [
      "5507-641",
      "01470-001",
      "01809-001",
      "02114-001"
    ]
  },
  {
    "id": "hanwha-pnm-9322vqp-5sensor-ptz",
    "vendor": "Hanwha Vision",
    "model": "Hanwha PNM-9322VQP 4-Sensor Panoramic + 32x PTZ Combo",
    "sku": "PNM-9322VQP",
    "depthInches": 11.8,
    "ndaa": true,
    "role": "Camera",
    "category": "cameras",
    "formFactor": "Multi-Sensor + PTZ Combo",
    "resolution": "5-Sensor (4x 5MP + 2MP 32x PTZ)",
    "sensorMegapixels": 22,
    "mpPerHead": 5,
    "heads": 5,
    "defaultFps": 30,
    "compression": "H.265 / H.264 / WiseStream II",
    "streamBitrateMbps": 20.5,
    "poeStandard": "802.3bt",
    "poeClass": "Class 6 (60W)",
    "powerConsumptionWatts": 46,
    "maxPowerWatts": 60,
    "irIllumination": false,
    "lens": "4x Modular + 32x PTZ",
    "lensType": "4x Modular Multi-Directional + 32x Optical Zoom PTZ",
    "fieldOfViewDeg": 360,
    "ipRating": "IP66",
    "ikRating": "IK10 Vandal-Proof",
    "operatingTempMinC": -40,
    "operatingTempMaxC": 55,
    "weightLbs": 12.1,
    "msrp": 3850,
    "taa": true,
    "deepLearningAnalytics": true,
    "keyFeatures": [
      "4x multi-directional overview sensors (up to 4x 5MP) seamlessly hand off targets to integrated 2MP 32x PTZ (22MP total)",
      "Requires HPoE / IEEE 802.3bt Type 3 60W PoE++ (46W typical, 60W max with heater)",
      "Single IP cable run supports 5 concurrent camera streams"
    ],
    "compatibleMounts": [
      "SBP-390WMW2",
      "SBP-300WMW1",
      "SBP-300CMW",
      "SBP-300PMW2",
      "SBP-300KMW1",
      "SBP-300LMW"
    ],
    "compatibleAccessories": [
      "SBP-329HMW",
      "SBP-300BW",
      "02114-001"
    ]
  },
  {
    "id": "axis-q1700-le-lpr-60w",
    "vendor": "Axis Communications",
    "model": "Axis Q1700-LE Dedicated License Plate (LPR) Camera",
    "sku": "01751-001",
    "depthInches": 16,
    "ndaa": true,
    "role": "Camera",
    "category": "cameras",
    "formFactor": "Bullet (LPR / High-Power IR)",
    "resolution": "4MP High-FPS LPR (60fps)",
    "sensorMegapixels": 4,
    "mpPerHead": 4,
    "heads": 1,
    "defaultFps": 60,
    "compression": "H.265 / H.264 / Zipstream",
    "streamBitrateMbps": 6.5,
    "poeStandard": "802.3bt",
    "poeClass": "Class 6 (60W)",
    "powerConsumptionWatts": 42,
    "maxPowerWatts": 60,
    "irIllumination": true,
    "irRangeMeters": 100,
    "lens": "18-137mm 8x LPR",
    "lensType": "18-137mm Telephoto 8x Optical Zoom LPR Lens",
    "fieldOfViewDeg": 35,
    "ipRating": "IP66 / NEMA 4X",
    "ikRating": "IK10 Vandal-Proof",
    "operatingTempMinC": -40,
    "operatingTempMaxC": 60,
    "weightLbs": 5.3,
    "msrp": 1649,
    "taa": true,
    "deepLearningAnalytics": true,
    "keyFeatures": [
      "Purpose-built LPR/ANPR camera for high-speed vehicle plate capture day and night",
      "High-power pulsed IR + Arctic temperature control rated up to 60W PoE++ (802.3bt)",
      "Built-in License Plate Verifier and Genetec AutoVu / SharpV workflow compatibility"
    ],
    "compatibleMounts": [
      "5505-081",
      "5017-641",
      "5507-271"
    ],
    "compatibleAccessories": [
      "01470-001",
      "01491-001",
      "01809-001"
    ],
    "featureLicenses": [
      "AXIS-LPV-LIC"
    ]
  },
  {
    "id": "hanwha-xnp-9250r",
    "vendor": "Hanwha Vision",
    "model": "Hanwha XNP-9250R 4K 25x IR PTZ Camera",
    "sku": "XNP-9250R",
    "depthInches": 11.55,
    "ndaa": true,
    "role": "Camera",
    "category": "cameras",
    "formFactor": "PTZ (Pan-Tilt-Zoom)",
    "resolution": "4K (3840 x 2160 @ 30fps)",
    "sensorMegapixels": 8,
    "mpPerHead": 8,
    "heads": 1,
    "defaultFps": 30,
    "compression": "H.265 / H.264 / WiseStream II",
    "streamBitrateMbps": 8,
    "poeStandard": "802.3bt",
    "poeClass": "Class 6 (60W)",
    "powerConsumptionWatts": 20,
    "maxPowerWatts": 40,
    "irIllumination": true,
    "irRangeMeters": 200,
    "lens": "5-125mm 25x Optical PTZ",
    "lensType": "Motorized 5-125mm (25x Optical Zoom, F1.6-3.73)",
    "fieldOfViewDeg": 57.42,
    "ipRating": "IP66 / NEMA 4X",
    "ikRating": "IK10 Vandal-Proof",
    "operatingTempMinC": -40,
    "operatingTempMaxC": 55,
    "weightLbs": 7.05,
    "msrp": 2890,
    "taa": true,
    "deepLearningAnalytics": true,
    "keyFeatures": [
      "4K UHD 25x optical zoom (5–125mm, 57.42°–2.71° HFOV) high-speed endless 360° PTZ (700°/sec pan)",
      "Long-range 200m (656 ft) Wise IR night vision with spin-dry water removal and lens heater",
      "Intelligent AI analytics with Person/Vehicle object auto-tracking and target lock tracking",
      "IEEE 802.3bt Type 3 Class 6 PoE++ power delivery (20W typical / 40W max)"
    ],
    "datasheetPath": "Datasheets/Physical Security/Hanwha/Hanwha XNP-9250R - Datasheet.pdf",
    "image": "assets/images/products/hanwha_xnp_9250r.webp",
    "compatibleMounts": [
      "SBP-390WMW2",
      "SBP-300WMW1",
      "SBP-300CMW",
      "SBP-300PMW2",
      "SBP-300KMW1",
      "SBP-300LMW"
    ],
    "compatibleAccessories": [
      "SBP-156HMW",
      "SBP-300BW",
      "01809-001",
      "02114-001"
    ]
  },
  {
    "id": "axis-q1656-dle",
    "vendor": "Axis Communications",
    "model": "Axis Q1656-DLE 4MP Radar-Video Fusion Outdoor Camera",
    "sku": "02331-001",
    "depthInches": 15.9,
    "ndaa": true,
    "role": "Camera",
    "category": "cameras",
    "formFactor": "Bullet (Radar-Video Fusion)",
    "resolution": "4MP Quad HD (2688 x 1512 @ 60fps)",
    "sensorMegapixels": 4,
    "mpPerHead": 4,
    "heads": 1,
    "defaultFps": 60,
    "compression": "H.265 / H.264 / Zipstream",
    "streamBitrateMbps": 4.5,
    "poeStandard": "802.3at",
    "poeClass": "Class 4",
    "powerConsumptionWatts": 10,
    "maxPowerWatts": 25.5,
    "irIllumination": true,
    "irRangeMeters": 38,
    "lens": "3.9-10mm i-CS + 61GHz Radar",
    "lensType": "Varifocal 3.9-10mm, F1.5 i-CS Lens (Remote Zoom & Focus, P-Iris) + 61 GHz FMCW Radar",
    "fieldOfViewDeg": 96,
    "ipRating": "IP66 / NEMA 4X",
    "ikRating": "IK08 Impact-Resistant",
    "operatingTempMinC": -40,
    "operatingTempMaxC": 60,
    "weightLbs": 11,
    "msrp": 2399,
    "taa": true,
    "deepLearningAnalytics": true,
    "keyFeatures": [
      "Fuses 1/1.8\" 4MP Lightfinder 2.0 video with 61 GHz FMCW radar (95° detection up to 60m person / 90m vehicle, up to 55 km/h)",
      "Axis ARTPEC-8 DLPU + AXIS Object Analytics & Speed Monitor with PTZ Slew-to-Cue and Genetec RSA compatibility",
      "OptimizedIR up to 38m (125 ft) plus built-in 18m (60 ft) white deterrence LED",
      "IEEE 802.3at Type 2 Class 4 PoE+ (10W typical / 25.5W max) with 10-28VDC power redundancy"
    ],
    "datasheetPath": "Datasheets/Physical Security/Axis/Axis Q1656-DLE - Datasheet.pdf",
    "image": "assets/images/products/axis_q1656_dle.webp",
    "compatibleMounts": [
      "5505-081",
      "5017-641",
      "5507-271"
    ],
    "compatibleAccessories": [
      "01470-001",
      "01809-001",
      "02114-001"
    ],
    "featureLicenses": [
      "AXIS-PD-1CH"
    ]
  }
];

const CAMERA_ACCESSORIES_DATABASE = [
  {
    "id": "axis-t91b47-pole",
    "sku": "01165-001",
    "model": "AXIS T91B47 Pole Mount (100–410 mm Steel Straps)",
    "name": "AXIS T91B47 Outdoor Pole Mount Adapter",
    "vendor": "Axis Communications",
    "role": "Mounting Hardware",
    "category": "camera_mount",
    "mountType": "pole",
    "msrp": 99,
    "weightLbs": 1.5,
    "compatibleVendors": [
      "Axis Communications"
    ],
    "compatibleModels": [
      "02327-001",
      "02131-001",
      "02329-001",
      "02330-001",
      "02483-001",
      "02813-001"
    ]
  },
  {
    "id": "axis-t91b67-pole",
    "sku": "5505-081",
    "model": "AXIS T91B67 Heavy-Duty Pole Mount Bracket",
    "name": "AXIS T91B67 Pole Mount for Bullet & Radar-Video Cameras",
    "vendor": "Axis Communications",
    "role": "Mounting Hardware",
    "category": "camera_mount",
    "mountType": "pole",
    "msrp": 119,
    "weightLbs": 2.4,
    "compatibleVendors": [
      "Axis Communications"
    ],
    "compatibleModels": [
      "01751-001",
      "02331-001"
    ]
  },
  {
    "id": "axis-t91a64-corner",
    "sku": "5017-641",
    "model": "AXIS T91A64 Exterior Corner Bracket",
    "name": "AXIS T91A64 Aluminum Corner Mount Bracket",
    "vendor": "Axis Communications",
    "role": "Mounting Hardware",
    "category": "camera_mount",
    "mountType": "corner",
    "msrp": 109,
    "weightLbs": 2.9,
    "compatibleVendors": [
      "Axis Communications"
    ],
    "compatibleModels": [
      "02327-001",
      "02131-001",
      "02329-001",
      "02330-001",
      "02483-001",
      "02813-001",
      "01751-001",
      "02331-001"
    ]
  },
  {
    "id": "axis-t91d61-wall",
    "sku": "5504-821",
    "model": "AXIS T91D61 Wall Mount 1.5\" NPS Arm",
    "name": "AXIS T91D61 Aluminum Wall Gooseneck Mount (1.5\" NPS)",
    "vendor": "Axis Communications",
    "role": "Mounting Hardware",
    "category": "camera_mount",
    "mountType": "wall",
    "msrp": 119,
    "weightLbs": 2.6,
    "compatibleVendors": [
      "Axis Communications"
    ],
    "compatibleModels": [
      "02327-001",
      "02131-001",
      "02329-001",
      "02330-001",
      "02483-001",
      "02813-001"
    ]
  },
  {
    "id": "axis-t91b61-ceiling",
    "sku": "5504-671",
    "model": "AXIS T91B61 Telescopic Ceiling Pendant Mount",
    "name": "AXIS T91B61 Ceiling Pendant Pipe Mount (1.5\" NPS)",
    "vendor": "Axis Communications",
    "role": "Mounting Hardware",
    "category": "camera_mount",
    "mountType": "ceiling",
    "msrp": 129,
    "weightLbs": 3.1,
    "compatibleVendors": [
      "Axis Communications"
    ],
    "compatibleModels": [
      "02327-001",
      "02131-001",
      "02329-001",
      "02330-001",
      "02483-001",
      "02813-001"
    ]
  },
  {
    "id": "axis-t91d62-parapet",
    "sku": "5507-271",
    "model": "AXIS T91D62 Telescopic Rooftop Parapet Mount",
    "name": "AXIS T91D62 Telescopic Parapet Mount (1.5\" NPS)",
    "vendor": "Axis Communications",
    "role": "Mounting Hardware",
    "category": "camera_mount",
    "mountType": "parapet",
    "msrp": 329,
    "weightLbs": 13.8,
    "compatibleVendors": [
      "Axis Communications"
    ],
    "compatibleModels": [
      "02327-001",
      "02131-001",
      "02329-001",
      "02330-001",
      "02483-001",
      "02813-001",
      "01751-001",
      "02331-001"
    ]
  },
  {
    "id": "axis-t94t01d-pendant",
    "sku": "01513-001",
    "model": "AXIS T94T01D Weatherproof Pendant Kit (1.5\" NPS)",
    "name": "AXIS T94T01D Pendant Cap Kit for P3265-LVE",
    "vendor": "Axis Communications",
    "role": "Camera Accessory",
    "category": "pendant_cap",
    "mountType": "pendant_cap",
    "msrp": 59,
    "weightLbs": 0.9,
    "compatibleModels": [
      "02327-001"
    ]
  },
  {
    "id": "axis-t94m01d-pendant",
    "sku": "5506-951",
    "model": "AXIS T94M01D Weatherproof Pendant Kit (1.5\" NPS)",
    "name": "AXIS T94M01D Pendant Cap Kit for Q3538-LVE",
    "vendor": "Axis Communications",
    "role": "Camera Accessory",
    "category": "pendant_cap",
    "mountType": "pendant_cap",
    "msrp": 79,
    "weightLbs": 1.2,
    "compatibleModels": [
      "02131-001"
    ]
  },
  {
    "id": "axis-t94s02l-pendant",
    "sku": "01460-001",
    "model": "AXIS T94S02L Pendant & Conduit Kit",
    "name": "AXIS T94S02L Pendant Adapter Kit for M43 / P47 Series",
    "vendor": "Axis Communications",
    "role": "Camera Accessory",
    "category": "pendant_cap",
    "mountType": "pendant_cap",
    "msrp": 89,
    "weightLbs": 1.1,
    "compatibleModels": [
      "02329-001",
      "02330-001",
      "02483-001"
    ]
  },
  {
    "id": "axis-t94n01d-pendant",
    "sku": "5507-641",
    "model": "AXIS T94N01D Multi-Sensor Pendant Kit (1.5\" NPS)",
    "name": "AXIS T94N01D Pendant Cap Kit for P3737-PLE Quad-Sensor",
    "vendor": "Axis Communications",
    "role": "Camera Accessory",
    "category": "pendant_cap",
    "mountType": "pendant_cap",
    "msrp": 99,
    "weightLbs": 1.6,
    "compatibleModels": [
      "02813-001"
    ]
  },
  {
    "id": "axis-tp3201e-recessed",
    "sku": "02247-001",
    "model": "AXIS TP3201-E Plenum Recessed Drop-Ceiling Mount",
    "name": "AXIS TP3201-E Plenum-Rated Recessed Ceiling Mount",
    "vendor": "Axis Communications",
    "role": "Mounting Hardware",
    "category": "camera_mount",
    "mountType": "ceiling",
    "msrp": 119,
    "weightLbs": 2,
    "compatibleModels": [
      "02327-001",
      "02329-001",
      "02330-001"
    ]
  },
  {
    "id": "axis-t94k01d-backbox",
    "sku": "01470-001",
    "model": "AXIS T94K01D Outdoor 3/4\" Conduit Junction Back Box",
    "name": "AXIS T94K01D Weatherproof Conduit Back Box",
    "vendor": "Axis Communications",
    "role": "Camera Accessory",
    "category": "junction_box",
    "mountType": "junction_box",
    "msrp": 79,
    "weightLbs": 1.3,
    "compatibleModels": [
      "02327-001",
      "02131-001",
      "02329-001",
      "02330-001",
      "02483-001",
      "02813-001",
      "01751-001",
      "02331-001"
    ]
  },
  {
    "id": "hanwha-sbp-187hmw",
    "sku": "SBP-187HMW",
    "model": "Hanwha SBP-187HMW Hanging Pendant Cap (1.5\" PF)",
    "name": "Hanwha SBP-187HMW Hanging Pendant Cap for XNV-8081Z",
    "vendor": "Hanwha Vision",
    "role": "Camera Accessory",
    "category": "pendant_cap",
    "mountType": "pendant_cap",
    "msrp": 45,
    "weightLbs": 0.7,
    "compatibleModels": [
      "XNV-8081Z"
    ]
  },
  {
    "id": "hanwha-sbp-156hmw",
    "sku": "SBP-156HMW",
    "model": "Hanwha SBP-156HMW PTZ Plus Hanging Mount Cap",
    "name": "Hanwha SBP-156HMW Hanging Pendant Adapter for XNP-9250R",
    "vendor": "Hanwha Vision",
    "role": "Camera Accessory",
    "category": "pendant_cap",
    "mountType": "pendant_cap",
    "msrp": 55,
    "weightLbs": 0.9,
    "compatibleModels": [
      "XNP-9250R"
    ]
  },
  {
    "id": "hanwha-sbp-329hmw",
    "sku": "SBP-329HMW",
    "model": "Hanwha SBP-329HMW Multi-Sensor PTZ Hanging Cap",
    "name": "Hanwha SBP-329HMW Hanging Pendant Cap for PNM-9322VQP",
    "vendor": "Hanwha Vision",
    "role": "Camera Accessory",
    "category": "pendant_cap",
    "mountType": "pendant_cap",
    "msrp": 79,
    "weightLbs": 1.5,
    "compatibleModels": [
      "PNM-9322VQP"
    ]
  },
  {
    "id": "hanwha-sbp-300wmw1",
    "sku": "SBP-300WMW1",
    "model": "Hanwha SBP-300WMW1 Aluminum Wall Gooseneck Mount",
    "name": "Hanwha SBP-300WMW1 Wall Mount Arm",
    "vendor": "Hanwha Vision",
    "role": "Mounting Hardware",
    "category": "camera_mount",
    "mountType": "wall",
    "msrp": 79,
    "weightLbs": 1.8,
    "compatibleModels": [
      "XNV-8081Z",
      "PNM-9322VQP",
      "XNP-9250R"
    ]
  },
  {
    "id": "hanwha-sbp-390wmw2",
    "sku": "SBP-390WMW2",
    "model": "Hanwha SBP-390WMW2 Heavy-Duty Wall & Conduit Box Mount",
    "name": "Hanwha SBP-390WMW2 Heavy-Duty Wall & Junction Box Arm",
    "vendor": "Hanwha Vision",
    "role": "Mounting Hardware",
    "category": "camera_mount",
    "mountType": "wall",
    "msrp": 115,
    "weightLbs": 3.4,
    "compatibleModels": [
      "XNV-8081Z",
      "PNM-9322VQP",
      "XNP-9250R"
    ]
  },
  {
    "id": "hanwha-sbp-300bw",
    "sku": "SBP-300BW",
    "model": "Hanwha SBP-300BW Outdoor Conduit Junction Back Box",
    "name": "Hanwha SBP-300BW Weatherproof Conduit Junction Box",
    "vendor": "Hanwha Vision",
    "role": "Camera Accessory",
    "category": "junction_box",
    "mountType": "junction_box",
    "msrp": 65,
    "weightLbs": 1.6,
    "compatibleModels": [
      "XNV-8081Z",
      "XNO-6080R",
      "PNM-9322VQP",
      "XNP-9250R"
    ]
  },
  {
    "id": "hanwha-sbp-300cmw",
    "sku": "SBP-300CMW",
    "model": "Hanwha SBP-300CMW Ceiling Pendant Pipe Mount",
    "name": "Hanwha SBP-300CMW Ceiling Pendant Mount",
    "vendor": "Hanwha Vision",
    "role": "Mounting Hardware",
    "category": "camera_mount",
    "mountType": "ceiling",
    "msrp": 79,
    "weightLbs": 1.9,
    "compatibleModels": [
      "XNV-8081Z",
      "PNM-9322VQP",
      "XNP-9250R"
    ]
  },
  {
    "id": "hanwha-sbp-300pmw2",
    "sku": "SBP-300PMW2",
    "model": "Hanwha SBP-300PMW2 Stainless Steel Pole Mount Adapter",
    "name": "Hanwha SBP-300PMW2 Pole Mount Adapter",
    "vendor": "Hanwha Vision",
    "role": "Mounting Hardware",
    "category": "camera_mount",
    "mountType": "pole",
    "msrp": 85,
    "weightLbs": 2.3,
    "compatibleModels": [
      "XNV-8081Z",
      "XNO-6080R",
      "PNM-9322VQP",
      "XNP-9250R"
    ]
  },
  {
    "id": "hanwha-sbp-300kmw1",
    "sku": "SBP-300KMW1",
    "model": "Hanwha SBP-300KMW1 Exterior Corner Mount Adapter",
    "name": "Hanwha SBP-300KMW1 Corner Mount Bracket",
    "vendor": "Hanwha Vision",
    "role": "Mounting Hardware",
    "category": "camera_mount",
    "mountType": "corner",
    "msrp": 95,
    "weightLbs": 2.8,
    "compatibleModels": [
      "XNV-8081Z",
      "XNO-6080R",
      "PNM-9322VQP",
      "XNP-9250R"
    ]
  },
  {
    "id": "hanwha-sbp-300lmw",
    "sku": "SBP-300LMW",
    "model": "Hanwha SBP-300LMW Rooftop Parapet Mount Assembly",
    "name": "Hanwha SBP-300LMW Parapet Roof Mount",
    "vendor": "Hanwha Vision",
    "role": "Mounting Hardware",
    "category": "camera_mount",
    "mountType": "parapet",
    "msrp": 295,
    "weightLbs": 12.1,
    "compatibleModels": [
      "XNV-8081Z",
      "PNM-9322VQP",
      "XNP-9250R"
    ]
  },
  {
    "id": "avigilon-h4a-mt-wall1",
    "sku": "H4A-MT-WALL1",
    "model": "Avigilon H4A-MT-WALL1 Indoor/Outdoor Pendant Wall Arm",
    "name": "Avigilon H4A/H5A Dome Pendant Wall Mount Arm",
    "vendor": "Avigilon",
    "role": "Mounting Hardware",
    "category": "camera_mount",
    "mountType": "wall",
    "msrp": 88,
    "weightLbs": 2.2,
    "compatibleModels": [
      "5.0C-H5A-DO1"
    ]
  },
  {
    "id": "avigilon-h4a-mt-npta1",
    "sku": "H4A-MT-NPTA1",
    "model": "Avigilon H4A-MT-NPTA1 1.5\" NPT Pendant Adapter",
    "name": "Avigilon H4A/H5A Dome 1.5\" NPT Pendant Cap Adapter",
    "vendor": "Avigilon",
    "role": "Camera Accessory",
    "category": "pendant_cap",
    "mountType": "pendant_cap",
    "msrp": 58,
    "weightLbs": 0.9,
    "compatibleModels": [
      "5.0C-H5A-DO1"
    ]
  },
  {
    "id": "avigilon-plmt-1001",
    "sku": "PLMT-1001",
    "model": "Avigilon PLMT-1001 Aluminum Pole Mount Adapter",
    "name": "Avigilon PLMT-1001 Pole Mount Bracket",
    "vendor": "Avigilon",
    "role": "Mounting Hardware",
    "category": "camera_mount",
    "mountType": "pole",
    "msrp": 95,
    "weightLbs": 2.4,
    "compatibleModels": [
      "5.0C-H5A-DO1"
    ]
  },
  {
    "id": "avigilon-crnmt-1001",
    "sku": "CRNMT-1001",
    "model": "Avigilon CRNMT-1001 Exterior Corner Mount Adapter",
    "name": "Avigilon CRNMT-1001 Exterior Corner Bracket",
    "vendor": "Avigilon",
    "role": "Mounting Hardware",
    "category": "camera_mount",
    "mountType": "corner",
    "msrp": 105,
    "weightLbs": 2.9,
    "compatibleModels": [
      "5.0C-H5A-DO1"
    ]
  },
  {
    "id": "avigilon-h4a-do-jbox1",
    "sku": "H4A-DO-JBOX1",
    "model": "Avigilon H4A-DO-JBOX1 Side-Conduit Junction Box",
    "name": "Avigilon H4A/H5A Outdoor Dome Conduit Junction Box",
    "vendor": "Avigilon",
    "role": "Camera Accessory",
    "category": "junction_box",
    "mountType": "junction_box",
    "msrp": 75,
    "weightLbs": 1.4,
    "compatibleModels": [
      "5.0C-H5A-DO1"
    ]
  },
  {
    "id": "bosch-nda-u-wmt",
    "sku": "NDA-U-WMT",
    "model": "Bosch NDA-U-WMT Universal Pendant Wall Mount",
    "name": "Bosch NDA-U-WMT Universal Pendant Wall Arm",
    "vendor": "Bosch",
    "role": "Mounting Hardware",
    "category": "camera_mount",
    "mountType": "wall",
    "msrp": 89,
    "weightLbs": 2,
    "compatibleModels": [
      "NDV-5704-AL"
    ]
  },
  {
    "id": "bosch-nda-5080-pip",
    "sku": "NDA-5080-PIP",
    "model": "Bosch NDA-5080-PIP Pendant Interface Plate (FLEXIDOME 5100i)",
    "name": "Bosch NDA-5080-PIP Pendant Cap Plate for NDV-5704-AL",
    "vendor": "Bosch",
    "role": "Camera Accessory",
    "category": "pendant_cap",
    "mountType": "pendant_cap",
    "msrp": 48,
    "weightLbs": 0.8,
    "compatibleModels": [
      "NDV-5704-AL"
    ]
  },
  {
    "id": "bosch-nda-u-pmt",
    "sku": "NDA-U-PMT",
    "model": "Bosch NDA-U-PMT Universal Ceiling Pendant Pipe Mount",
    "name": "Bosch NDA-U-PMT Universal Ceiling Pendant Mount",
    "vendor": "Bosch",
    "role": "Mounting Hardware",
    "category": "camera_mount",
    "mountType": "ceiling",
    "msrp": 85,
    "weightLbs": 2.1,
    "compatibleModels": [
      "NDV-5704-AL"
    ]
  },
  {
    "id": "bosch-nda-u-pmal",
    "sku": "NDA-U-PMAL",
    "model": "Bosch NDA-U-PMAL Universal Large Pole Mount Adapter",
    "name": "Bosch NDA-U-PMAL Universal Pole Mount Adapter",
    "vendor": "Bosch",
    "role": "Mounting Hardware",
    "category": "camera_mount",
    "mountType": "pole",
    "msrp": 99,
    "weightLbs": 2.4,
    "compatibleModels": [
      "NDV-5704-AL"
    ]
  },
  {
    "id": "bosch-nda-u-cmt",
    "sku": "NDA-U-CMT",
    "model": "Bosch NDA-U-CMT Universal Corner Mount Adapter",
    "name": "Bosch NDA-U-CMT Universal Corner Mount Bracket",
    "vendor": "Bosch",
    "role": "Mounting Hardware",
    "category": "camera_mount",
    "mountType": "corner",
    "msrp": 99,
    "weightLbs": 2.9,
    "compatibleModels": [
      "NDV-5704-AL"
    ]
  },
  {
    "id": "bosch-nda-u-rmt",
    "sku": "NDA-U-RMT",
    "model": "Bosch NDA-U-RMT Universal Rooftop Parapet Mount",
    "name": "Bosch NDA-U-RMT Universal Parapet Roof Mount",
    "vendor": "Bosch",
    "role": "Mounting Hardware",
    "category": "camera_mount",
    "mountType": "parapet",
    "msrp": 310,
    "weightLbs": 13.5,
    "compatibleModels": [
      "NDV-5704-AL"
    ]
  },
  {
    "id": "bosch-nda-u-cbb",
    "sku": "NDA-U-CBB",
    "model": "Bosch NDA-U-CBB Outdoor Conduit Back Box (148mm, IP66)",
    "name": "Bosch NDA-U-CBB Conduit Back Box",
    "vendor": "Bosch",
    "role": "Camera Accessory",
    "category": "junction_box",
    "mountType": "junction_box",
    "msrp": 69,
    "weightLbs": 1.3,
    "compatibleModels": [
      "NDV-5704-AL"
    ]
  },
  {
    "id": "bosch-msd-256g",
    "sku": "MSD-256G",
    "model": "Bosch MSD-256G 256 GB Industrial IP Security microSDXC Card",
    "name": "Bosch 256 GB Industrial microSDXC Card w/ Health Monitoring",
    "vendor": "Bosch",
    "role": "Edge Storage",
    "category": "edge_storage",
    "msrp": 135,
    "weightLbs": 0.05,
    "compatibleModels": [
      "NDV-5704-AL"
    ]
  },
  {
    "id": "axis-sdxc-128g",
    "sku": "01491-001",
    "model": "AXIS Surveillance Card 128 GB Industrial microSDXC",
    "name": "AXIS 128 GB Industrial Health-Monitored Surveillance microSDXC Card",
    "vendor": "Axis Communications",
    "role": "Edge Storage",
    "category": "edge_storage",
    "msrp": 69,
    "weightLbs": 0.05,
    "compatibleVendors": [
      "Axis Communications",
      "Hanwha Vision",
      "Avigilon",
      "Bosch"
    ]
  },
  {
    "id": "axis-sdxc-256g",
    "sku": "01809-001",
    "model": "AXIS Surveillance Card 256 GB Industrial microSDXC",
    "name": "AXIS 256 GB Industrial Health-Monitored Surveillance microSDXC Card",
    "vendor": "Axis Communications",
    "role": "Edge Storage",
    "category": "edge_storage",
    "msrp": 129,
    "weightLbs": 0.05,
    "compatibleVendors": [
      "Axis Communications",
      "Hanwha Vision",
      "Avigilon",
      "Bosch"
    ]
  },
  {
    "id": "axis-sdxc-512g",
    "sku": "02114-001",
    "model": "AXIS Surveillance Card 512 GB Industrial microSDXC",
    "name": "AXIS 512 GB Industrial Health-Monitored Surveillance microSDXC Card",
    "vendor": "Axis Communications",
    "role": "Edge Storage",
    "category": "edge_storage",
    "msrp": 229,
    "weightLbs": 0.05,
    "compatibleVendors": [
      "Axis Communications",
      "Hanwha Vision",
      "Avigilon",
      "Bosch"
    ]
  }
];

if (typeof window !== "undefined") {
  window.GENERIC_CAMERA_TYPES = GENERIC_CAMERA_TYPES;
  window.CAMERAS_DATABASE = CAMERAS_DATABASE;
  window.CAMERA_ACCESSORIES_DATABASE = CAMERA_ACCESSORIES_DATABASE;
}
