// =========================================================================
// DATA: MEDIA CONVERTERS, POE INJECTORS, SPLITTERS, SURGE & TIME SERVERS
// NetSelect Enterprise Architecture
// =========================================================================

const MEDIA_POE_DATABASE = [
  {
    "id": "amg-eoc-7501",
    "sku": "AMG7501-1C-1E",
    "depthInches": 3.9,
    "weightLbs": 0.9,
    "model": "AMG Industrial Ethernet over Coax (EoC) Converter",
    "name": "AMG Industrial Ethernet over Coax (EoC) Converter",
    "vendor": "AMG",
    "category": "media_converter",
    "type": "media_converter",
    "mounting": "DIN-Rail / Wall",
    "msrp": 245,
    "description": "Transmits 100Mbps Ethernet + PoE over legacy RG59/RG6 coaxial cable up to 1,000m (3,280ft). Eliminates the need to re-pull fiber or Cat6.",
    "baseWatts": 5,
    "powerWatts": 5,
    "keyFeatures": [
      "1x 100Base-TX RJ45 + 1x 75Ω BNC Port",
      "Pass-through PoE to remote camera",
      "-40°C to +75°C Industrial Operating Temp",
      "DIN-Rail & Surface Mounting Brackets Included"
    ],
    "image": "assets/images/products/amg-eoc-7501.webp",
    "psuSku": "AMGPSU-I12-P24",
    "compatibleAccessories": [
      "AMGPSU-I12-P24",
      "AMG2035"
    ]
  },
  {
    "id": "amg-sfp-conv-7111",
    "sku": "AMG7111-1S-1C",
    "depthInches": 3.9,
    "weightLbs": 0.9,
    "model": "AMG Industrial 1G SFP Media Converter",
    "name": "AMG Industrial 1G SFP Media Converter",
    "vendor": "AMG",
    "category": "media_converter",
    "type": "media_converter",
    "mounting": "DIN-Rail",
    "msrp": 195,
    "description": "Industrial grade 10/100/1000Base-TX to 100/1000Base-X SFP media converter. Designed for extreme temperature NEMA pole boxes.",
    "baseWatts": 4,
    "powerWatts": 4,
    "keyFeatures": [
      "1x 1GbE RJ45 + 1x 1GbE SFP Slot",
      "12-48VDC Redundant Terminal Power Input",
      "-40°C to +75°C Industrial Operating Temp",
      "DIN-Rail Mountable"
    ],
    "image": "assets/images/products/amg-250-1g-1s.webp",
    "psuSku": "AMGPSU-I12-P24",
    "compatibleAccessories": [
      "AMGPSU-I12-P24",
      "AMG2035"
    ]
  },
  {
    "id": "amg-140-1gr",
    "sku": "AMG140-1GR",
    "datasheetPath": "Datasheets/Network/AMG/AMG140-1GR Series Datasheet D37287-01.pdf",
    "depthInches": 3.5,
    "weightLbs": 0.31,
    "model": "AMG 140-1GR Extend-Net™ Industrial Gigabit Ethernet & PoE+ Repeater",
    "name": "AMG 140-1GR Industrial Gigabit PoE+ Extender (+100m, IP40)",
    "vendor": "AMG",
    "category": "poe_extender",
    "type": "poe_extender",
    "mounting": "Wall / Inline Surface",
    "msrp": 185,
    "description": "Extend-Net™ single-channel industrial Gigabit Ethernet and 30W PoE+ inline repeater (2x 10/100/1000Base-T RJ45). Powered directly via PoE passthrough (1.3W draw) to extend copper PoE camera/AP runs an extra 100m (up to 400m daisy-chained).",
    "baseWatts": 1.3,
    "powerWatts": 1.3,
    "keyFeatures": [
      "2x 10/100/1000Base-T RJ45 ports (PoE+ In / PoE Out) — no local power required (1.3W draw)",
      "Extends Gigabit Ethernet & IEEE 802.3af/at PoE+ an additional 100m per unit",
      "-40°C to +75°C industrial aluminum housing (3.50\" x 1.38\" x 1.26\", 0.31 lbs)"
    ],
    "image": "assets/images/products/amg-140-1gr.webp"
  },
  {
    "id": "amg-160-1f-1ec",
    "sku": "AMG160-1F-1EC",
    "datasheetPath": "Datasheets/Network/AMG/AMG160-1F-1EC Datasheet D37139-04.pdf",
    "depthInches": 3.5,
    "weightLbs": 0.31,
    "model": "AMG Extend-Net Industrial Ethernet over Coax with PoE",
    "name": "AMG Extend-Net Industrial EoC Transceiver (PoE Passthrough)",
    "vendor": "AMG",
    "category": "media_converter",
    "type": "media_converter",
    "mounting": "DIN-Rail / Wall",
    "msrp": 235,
    "description": "Industrial Ethernet and 15W/30W PoE+ extender over 75Ω coaxial cable up to 550m @ 100Mbps or 1,000m @ 10Mbps (-40°C to +75°C). Also hot-swappable in AMG160C 2U 12-slot rack chassis.",
    "baseWatts": 1.5,
    "powerWatts": 1.5,
    "keyFeatures": [
      "1x 10/100Base-TX RJ45 + 1x 75Ω BNC Coax port (up to 550m @ 100Mbps / 1,000m @ 10Mbps)",
      "Line/PoE powered (1.5W max self-consumption) with IEEE 802.3af/at PoE+ passthrough",
      "-40°C to +75°C hardened housing; standalone wall-mount or AMG160C rackmount"
    ],
    "image": "assets/images/products/amg-160-1f-1ec.webp",
    "psuSku": "AMGPSU-I12-P24",
    "compatibleAccessories": [
      "AMGPSU-I12-P24",
      "AMG2035"
    ]
  },
  {
    "id": "amg-172-1g-1v",
    "sku": "AMG172-1G-1V",
    "datasheetPath": "Datasheets/Network/AMG/AMG172 Series Datasheet D39111-10.pdf",
    "depthInches": 2.87,
    "weightLbs": 0.66,
    "model": "AMG Industrial Gigabit VDSL2 Long-Range Extender",
    "name": "AMG Industrial Gigabit VDSL2 / 2-Wire Copper Extender",
    "vendor": "AMG",
    "category": "media_converter",
    "type": "media_converter",
    "mounting": "DIN-Rail / Wall",
    "msrp": 275,
    "description": "Industrial VDSL2 Ethernet extender over single-pair twisted copper (up to 2,700m) or coax (up to 2,000m) with DIP-selectable Master/Remote modes and 1x 10/100/1000Base-T RJ45 port (-20°C to +65°C).",
    "baseWatts": 4.5,
    "powerWatts": 4.5,
    "keyFeatures": [
      "1x 10/100/1000Base-T RJ45 + BNC Coax & RJ11/Terminal Block VDSL2 ports (up to 300Mbps aggregated short-reach)",
      "Extends Ethernet up to 2,700m over UTP or 2,000m over Coax (9-30VDC input, 4.5W max)",
      "-20°C to +65°C hardened DIN-rail / wall-mount metal housing"
    ],
    "image": "assets/images/products/amg-172-1g-1v.webp",
    "psuSku": "AMGPSU-I12-P24",
    "compatibleAccessories": [
      "AMGPSU-I12-P24",
      "AMG2035"
    ]
  },
  {
    "id": "amg-210m-1g-1s",
    "sku": "AMG210M-1G-1S",
    "datasheetPath": "Datasheets/Network/AMG/AMG210M Series Datasheet D39119-07.pdf",
    "depthInches": 2.36,
    "weightLbs": 0.26,
    "model": "AMG 210M Commercial Mini Gigabit SFP Media Converter (AMG210M-1G-1S)",
    "name": "AMG 210M Commercial Mini Gigabit SFP Media Converter (PSU Included)",
    "vendor": "AMG",
    "category": "media_converter",
    "type": "media_converter",
    "mounting": "Surface / Wall / 1U Chassis (AMG210C)",
    "msrp": 175,
    "description": "Ultra-compact commercial-grade (0°C to +50°C) 10/100/1000Base-T to 100/1000Base-X SFP media converter. Includes plug-in 5VDC mains power adapter and fits the AMG210C 1U 12-slot rack chassis.",
    "baseWatts": 2.5,
    "powerWatts": 2.5,
    "keyFeatures": [
      "1x 10/100/1000Base-T RJ45 + 1x 100/1000Base-X dual-speed SFP slot",
      "Includes plug-in 100-240VAC to 5-12VDC power adapter (2.5W max draw)",
      "Commercial 0°C to +50°C rating; standalone wall-mount or AMG210C 1U 12-slot chassis"
    ],
    "image": "assets/images/products/amg-210m-1g-1s.webp",
    "psuSku": "AMGPSU-I12-P24",
    "compatibleAccessories": [
      "AMGPSU-I12-P24",
      "AMG2035"
    ]
  },
  {
    "id": "amg-260m-1g-1s",
    "sku": "AMG260M-1G-1S",
    "datasheetPath": "Datasheets/Network/AMG/AMG260M Series Datasheet D33639-08.pdf",
    "depthInches": 2.24,
    "weightLbs": 0.31,
    "model": "AMG Mini Industrial Gigabit Media Converter",
    "name": "AMG Mini Industrial Gigabit Media Converter",
    "vendor": "AMG",
    "category": "media_converter",
    "type": "media_converter",
    "mounting": "DIN-Rail / Wall / Magnetic",
    "msrp": 210,
    "description": "Ultra-compact industrial miniature Gigabit SFP media converter (31 x 57 x 57 mm, -40°C to +75°C) with 10/100/1000Base-T RJ45, 100/1000Base-X SFP, and 12-48VDC screw-terminal input.",
    "baseWatts": 2.5,
    "powerWatts": 2.5,
    "keyFeatures": [
      "1x 10/100/1000Base-T RJ45 + 1x 100/1000Base-X dual-rate SFP slot",
      "Ultra-miniature 2.24\" x 2.24\" x 1.22\" footprint fits tight camera junction boxes (2.5W max)",
      "-40°C to +75°C industrial rating with DIN-rail, wall, and AMGMNT-MAG-04 magnetic mount support"
    ],
    "image": "assets/images/products/amg-210m-1g-1s.webp",
    "psuSku": "AMGPSU-I12-P24",
    "compatibleAccessories": [
      "AMGPSU-I12-P24",
      "AMG2035"
    ]
  },
  {
    "id": "amg-260m-1gbt-1s-p90",
    "sku": "AMG260M-1GBT-1S-P90",
    "datasheetPath": "Datasheets/Network/AMG/AMG260M Series Datasheet D33639-08.pdf",
    "depthInches": 2.24,
    "weightLbs": 0.31,
    "model": "AMG Mini Industrial 90W PoE Media Converter",
    "name": "AMG Mini Industrial 90W 802.3bt PoE Media Converter",
    "vendor": "AMG",
    "category": "media_converter",
    "type": "media_converter",
    "mounting": "DIN-Rail / Wall / Magnetic",
    "msrp": 320,
    "description": "Ultra-compact industrial miniature Gigabit 90W IEEE 802.3bt PoE++ SFP media converter (31 x 57 x 57 mm, -40°C to +75°C) with Link Fault Pass-Through and DIP-selectable 30W/60W/90W PoE modes.",
    "baseWatts": 2.5,
    "powerWatts": 92.5,
    "keyFeatures": [
      "1x 10/100/1000Base-T w/ 90W IEEE 802.3af/at/bt PoE++ + 1x 100/1000Base-X SFP slot",
      "48-56VDC (30W) / 52-56VDC (60W/90W) 2-way screw terminal input (92.5W max total)",
      "-40°C to +75°C ultra-miniature aluminum housing for outdoor PTZ pole enclosures"
    ],
    "image": "assets/images/products/amg-210m-1g-1s.webp",
    "poeBudget": 90,
    "psuSku": "AMGPSU-I48-P120",
    "compatibleAccessories": [
      "AMGPSU-I48-P120",
      "AMGPSU-I48-P240",
      "AMG2035",
      "AMG110M-1G-SP"
    ]
  },
  {
    "id": "amg-265m-1g-1s",
    "sku": "AMG265M-1G-1S",
    "datasheetPath": "Datasheets/Network/AMG/AMG265M Series Datasheet D33722-04.pdf",
    "depthInches": 4.33,
    "weightLbs": 1.06,
    "model": "AMG Mini AC-Powered Industrial Media Converter",
    "name": "AMG Mini AC-Powered Industrial Media Converter (Direct Mains)",
    "vendor": "AMG",
    "category": "media_converter",
    "type": "media_converter",
    "mounting": "DIN-Rail / Wall",
    "msrp": 245,
    "description": "Compact industrial mains-powered (85-264VAC IEC C14) Gigabit SFP media converter (-30°C to +70°C) eliminating external DC power bricks inside field enclosures.",
    "baseWatts": 2.5,
    "powerWatts": 2.5,
    "keyFeatures": [
      "Direct 85-264VAC IEC C14 mains input (2.5W max draw, no external DC PSU required)",
      "1x 10/100/1000Base-T RJ45 + 1x 100/1000Base-X SFP w/ Link Fault Pass-Through",
      "-30°C to +70°C hardened aluminum housing with DIN-rail and wall brackets"
    ],
    "image": "assets/images/products/amg-210m-1g-1s.webp",
    "psuSku": "AMGPSU-I12-P24",
    "compatibleAccessories": [
      "AMGPSU-I12-P24",
      "AMG2035"
    ]
  },
  {
    "id": "amg-250-1g-1s",
    "sku": "AMG250-1G-1S",
    "datasheetPath": "Datasheets/Network/AMG/AMG250 Series Datasheet D33031-08.pdf",
    "depthInches": 3.46,
    "weightLbs": 1.06,
    "model": "AMG 250-1G-1S Industrial Gigabit Media Converter (1+1)",
    "name": "AMG 250-1G-1S Industrial Gigabit Media Converter (1+1)",
    "vendor": "AMG",
    "category": "media_converter",
    "type": "media_converter",
    "mounting": "DIN-Rail / Wall Mount",
    "msrp": 280,
    "description": "Ultra-compact industrial 10/100/1000Base-T(x) RJ45 to 100/1000Base-Fx SFP media converter. Designed for head-end demarcation or non-PoE edge devices.",
    "baseWatts": 2,
    "powerWatts": 2,
    "keyFeatures": [
      "1x 10/100/1000Base-T(x) RJ45 + 1x 100/1000Base-Fx SFP optical cage",
      "Dual redundant 10-36VDC power inputs with fault alarm relay",
      "-40°C to +75°C fanless hardened industrial operation",
      "Link Fault Pass-Through (LFPT) and 9.2KB jumbo frames"
    ],
    "image": "assets/images/products/amg-250-1g-1s.webp",
    "psuSku": "AMGPSU-I12-P24",
    "compatibleAccessories": [
      "AMGPSU-I12-P24",
      "AMG2035"
    ]
  },
  {
    "id": "amg-250-1gat-1s",
    "sku": "AMG250-1GAT-1S-P30",
    "datasheetPath": "Datasheets/Network/AMG/AMG250 Series Datasheet D33031-08.pdf",
    "depthInches": 3.46,
    "weightLbs": 1.06,
    "model": "AMG 250-1GAT-1S Industrial 30W PoE+ Media Converter (1+1)",
    "name": "AMG 250-1GAT-1S Industrial 30W PoE+ Media Converter (1+1)",
    "vendor": "AMG",
    "category": "media_converter",
    "type": "media_converter",
    "mounting": "DIN-Rail / Wall Mount",
    "msrp": 360,
    "description": "Industrial hardened media converter delivering up to 30W IEEE 802.3at PoE+ power to remote security cameras over copper while linking over fiber SFP.",
    "baseWatts": 2,
    "powerWatts": 32,
    "keyFeatures": [
      "1x 1G RJ45 with 30W 802.3at PoE+ + 1x 100/1000Base-Fx SFP slot",
      "Powers remote IP cameras directly over Cat6 up to 100m",
      "48-56VDC dual terminal power inputs with reverse polarity protection",
      "-40°C to +75°C fanless passive cooling"
    ],
    "image": "assets/images/products/amg-250-1g-1s.webp",
    "poeBudget": 30,
    "psuSku": "AMGPSU-I48-P60",
    "compatibleAccessories": [
      "AMGPSU-I48-P60",
      "AMGPSU-I48-P120",
      "AMG2035"
    ]
  },
  {
    "id": "amg-250-1gbt-1s",
    "sku": "AMG250-1GBT-1S-P90",
    "datasheetPath": "Datasheets/Network/AMG/AMG250 Series Datasheet D33031-08.pdf",
    "depthInches": 3.46,
    "weightLbs": 1.06,
    "model": "AMG 250-1GBT-1S Industrial 90W 802.3bt PoE Media Converter (1+1)",
    "name": "AMG 250-1GBT-1S Industrial 90W 802.3bt PoE Media Converter (1+1)",
    "vendor": "AMG",
    "category": "media_converter",
    "type": "media_converter",
    "mounting": "DIN-Rail / Wall Mount",
    "msrp": 460,
    "description": "Industrial hardened media converter delivering up to 90W IEEE 802.3bt Type 4 PoE power for high-power PTZ cameras, illuminators, and heater enclosures.",
    "baseWatts": 2,
    "powerWatts": 92,
    "keyFeatures": [
      "1x 1G RJ45 with 90W 802.3bt PoE (Mode A & B) + 1x 1G SFP slot",
      "Powers ultra-demanding outdoor PTZ cameras with wipers/blowers",
      "52-56VDC dual redundant power inputs with alarm contact",
      "-40°C to +75°C extreme temperature hardened IP40 aluminum casing"
    ],
    "image": "assets/images/products/amg-250-1g-1s.webp",
    "poeBudget": 90,
    "psuSku": "AMGPSU-I48-P120",
    "compatibleAccessories": [
      "AMGPSU-I48-P120",
      "AMGPSU-I48-P240",
      "AMG2035",
      "AMG110M-1G-SP"
    ]
  },
  {
    "id": "amg-250-1xbt-1xs",
    "sku": "AMG250-1XBT-1XS-P90",
    "datasheetPath": "Datasheets/Network/AMG/AMG250 10G Series Datasheet D33797-01.pdf",
    "depthInches": 3.46,
    "weightLbs": 0.99,
    "model": "AMG 250-1XBT-1XS Industrial 10G 90W PoE Media Converter (1+1)",
    "name": "AMG 250-1XBT-1XS Industrial 10G 90W PoE Media Converter (1+1)",
    "vendor": "AMG",
    "category": "media_converter",
    "type": "media_converter",
    "mounting": "DIN-Rail / Wall Mount",
    "msrp": 790,
    "description": "Industrial 10G Multi-Gigabit media converter delivering up to 90W 802.3bt PoE over 10GBase-T copper while uplinking over 10GBase-R SFP+ optical fiber.",
    "baseWatts": 5,
    "powerWatts": 95,
    "keyFeatures": [
      "1x 1000/10GBase-T RJ45 (90W 802.3bt) + 1x 1000/10GBase-R SFP+ cage",
      "Transparent to VLAN, multicast, and jumbo frame traffic",
      "52-56VDC dual power inputs with reverse polarity protection",
      "-40°C to +75°C fanless industrial rated"
    ],
    "image": "assets/images/products/amg-250-1xbt-1xs.webp",
    "poeBudget": 90,
    "psuSku": "AMGPSU-I48-P120",
    "compatibleAccessories": [
      "AMGPSU-I48-P120",
      "AMGPSU-I48-P240",
      "AMG2035",
      "AMG110M-1G-SP"
    ]
  },
  {
    "id": "amg-250-2g-1s",
    "sku": "AMG250-2G-1S",
    "datasheetPath": "Datasheets/Network/AMG/AMG250 Series Datasheet D33031-08.pdf",
    "depthInches": 3.46,
    "weightLbs": 1.06,
    "model": "AMG 250-2G-1S Dual-Port Industrial Media Converter (2+1)",
    "name": "AMG 250-2G-1S Dual-Port Industrial Media Converter (2+1)",
    "vendor": "AMG",
    "category": "media_converter",
    "type": "media_converter",
    "mounting": "DIN-Rail / Wall Mount",
    "msrp": 340,
    "description": "Compact industrial media converter with two copper RJ45 ports concentrated into a single optical SFP fiber uplink.",
    "baseWatts": 2,
    "powerWatts": 2,
    "keyFeatures": [
      "2x 10/100/1000Base-T(x) RJ45 + 1x 100/1000Base-Fx SFP slot",
      "Aggregates two co-located cameras over a single fiber strand/pair",
      "-40°C to +75°C fanless passive cooling",
      "Dual redundant 10-36VDC power inputs"
    ],
    "image": "assets/images/products/amg-250-2g-1s.webp",
    "psuSku": "AMGPSU-I12-P24",
    "compatibleAccessories": [
      "AMGPSU-I12-P24",
      "AMG2035"
    ]
  },
  {
    "id": "amg-250-2g-2s",
    "sku": "AMG250-2G-2S",
    "datasheetPath": "Datasheets/Network/AMG/AMG250 Series Datasheet D33031-08.pdf",
    "depthInches": 3.46,
    "weightLbs": 1.06,
    "model": "AMG 250-2G-2S Dual-Channel Industrial Media Converter (2+2)",
    "name": "AMG 250-2G-2S Dual-Channel Industrial Media Converter (2+2)",
    "vendor": "AMG",
    "category": "media_converter",
    "type": "media_converter",
    "mounting": "DIN-Rail / Wall Mount",
    "msrp": 420,
    "description": "Dual-channel media converter housing two completely independent, physically isolated copper-to-fiber channels in a single compact DIN-rail chassis.",
    "baseWatts": 4,
    "powerWatts": 4,
    "keyFeatures": [
      "2x 10/100/1000Base-T(x) RJ45 + 2x 100/1000Base-Fx SFP optical cages",
      "Two independent channels providing total physical data separation",
      "Dual redundant 10-36VDC power inputs with fault alarm relay",
      "-40°C to +75°C industrial temperature rated"
    ],
    "image": "assets/images/products/amg-250-2g-2s.webp",
    "psuSku": "AMGPSU-I12-P24",
    "compatibleAccessories": [
      "AMGPSU-I12-P24",
      "AMG2035"
    ]
  },
  {
    "id": "amg-250r-1g-1s",
    "sku": "AMG250R-1G-1S",
    "datasheetPath": "Datasheets/Network/AMG/AMG250R Series Datasheet D33036-07.pdf",
    "depthInches": 6.77,
    "weightLbs": 0.97,
    "model": "AMG 250R-1G-1S Rack-Mount Gigabit Media Converter Blade (1+1)",
    "name": "AMG 250R-1G-1S Rack-Mount Gigabit Media Converter Blade (1+1)",
    "vendor": "AMG",
    "category": "media_converter",
    "type": "media_converter",
    "mounting": "19\" Rack Blade (AMG2015 / AMG2031)",
    "rackUnits": 1,
    "msrp": 260,
    "description": "7HP hot-swappable industrial Gigabit SFP media converter rack card (-40°C to +75°C) for AMG2015 / AMG2015-DR 3U (12-slot) and AMG2031 1U (3-slot) card rack chassis.",
    "baseWatts": 2,
    "powerWatts": 2,
    "keyFeatures": [
      "1x 10/100/1000Base-T RJ45 + 1x 100/1000Base-X SFP on a 7HP (1-slot) rack blade",
      "Hot-swappable into AMG2015/AMG2015-DR 3U 12-slot or AMG2031 1U 3-slot chassis",
      "-40°C to +75°C hardened industrial design (2W max draw)"
    ],
    "image": "assets/images/products/amg-250r-1g-1s.webp",
    "compatibleAccessories": [
      "AMG2015-DR",
      "AMG2031"
    ]
  },
  {
    "id": "amg-250r-4g-4s",
    "sku": "AMG250R-4G-4S",
    "datasheetPath": "Datasheets/Network/AMG/AMG250R Series Datasheet D33036-07.pdf",
    "depthInches": 6.77,
    "weightLbs": 0.97,
    "model": "AMG 250R-4G-4S Quad-Channel Rack-Mount Media Converter Blade (4+4)",
    "name": "AMG 250R-4G-4S Quad-Channel Rack-Mount Media Converter Blade (4+4)",
    "vendor": "AMG",
    "category": "media_converter",
    "type": "media_converter",
    "mounting": "19\" Rack Blade (AMG2015 / AMG2031)",
    "rackUnits": 1,
    "msrp": 690,
    "description": "Quad-channel independent 7HP rack card media converter (4x 10/100/1000Base-T to 4x 100/1000Base-X SFP) achieving up to 48 fiber-to-copper channels in a single 3U 12-slot AMG2015 chassis.",
    "baseWatts": 8,
    "powerWatts": 8,
    "keyFeatures": [
      "4 independent Gigabit RJ45-to-SFP channels in a single 7HP rack slot (up to 48 channels per 3U AMG2015)",
      "Hot-swappable in AMG2015 / AMG2015-DR 3U (12-slot) and AMG2031 1U (3-slot) chassis",
      "-40°C to +75°C industrial operating temperature (8W max)"
    ],
    "image": "assets/images/products/amg-250r-1g-1s.webp",
    "compatibleAccessories": [
      "AMG2015-DR",
      "AMG2031"
    ]
  },
  {
    "id": "amg-255-2gbt-1s",
    "sku": "AMG255-2GBT-1S-P120",
    "datasheetPath": "Datasheets/Network/AMG/AMG255 120W Series Datasheet D33467-03.pdf",
    "depthInches": 3.46,
    "weightLbs": 1.65,
    "model": "AMG 255-2GBT-1S Mains-Powered Dual 90W PoE Media Converter (120W)",
    "name": "AMG 255-2GBT-1S Mains-Powered Dual 90W PoE Media Converter (120W)",
    "vendor": "AMG",
    "category": "media_converter",
    "type": "media_converter",
    "mounting": "DIN-Rail / Wall Mount",
    "msrp": 540,
    "description": "Industrial mains-powered (85-264VAC IEC C14 + redundant 52-56VDC) 2-port Gigabit IEEE 802.3bt PoE++ (up to 90W/port, 120W total PoE budget) + 1x 100/1000Base-X SFP media converter (-40°C to +75°C).",
    "baseWatts": 2,
    "powerWatts": 122,
    "keyFeatures": [
      "Integrated 85-264VAC IEC C14 mains PSU (120W total PoE budget) + redundant 52-56VDC input",
      "2x 10/100/1000Base-T 802.3bt 90W PoE++ RJ45 ports + 1x 100/1000Base-X SFP slot",
      "-40°C to +75°C hardened DIN-rail / wall-mount enclosure"
    ],
    "image": "assets/images/products/amg-255-2gbt-1s.webp",
    "poeBudget": 120,
    "compatibleAccessories": [
      "AMG2035",
      "AMG110M-1G-SP"
    ]
  },
  {
    "id": "unifi-uacc-lre",
    "sku": "UACC-LRE",
    "datasheetPath": "Datasheets/Network/Ubiquiti/UniFi Long-Range Ethernet Repeater - Tech Specs.pdf",
    "depthInches": 1.54,
    "weightLbs": 0.77,
    "model": "UniFi Long-Range Ethernet Repeater",
    "name": "UniFi Long-Range Ethernet Repeater",
    "vendor": "UniFi",
    "category": "media_converter",
    "type": "media_converter",
    "mounting": "Wall / Pole / Outdoor",
    "msrp": 29,
    "description": "IPX5 weatherproof inline Gigabit PoE/PoE+ repeater extending Ethernet and up to 22.5W PoE passthrough an extra 100m (up to 1,000m cascaded) with 10kA surge protection (-40°C to +80°C).",
    "baseWatts": 1.5,
    "powerWatts": 1.5,
    "keyFeatures": [
      "2x GbE RJ45 ports (PoE/PoE+ In, up to 22.5W PoE Out) with 10kA surge protection",
      "IPX5 weatherproof outdoor housing rated -40°C to +80°C",
      "Cascadable up to 1,000m for long perimeter camera runs"
    ],
    "image": "assets/images/products/unifi_uacc_lre.webp",
    "compatibleAccessories": [
      "ETH-SP-G2",
      "UACC-RJ45-Coupler-C6A-Outdoor"
    ]
  },
  {
    "id": "unifi-uacc-poe-plus-plus-10g",
    "sku": "UACC-PoE+++-10G",
    "datasheetPath": "Datasheets/Network/Ubiquiti/UniFi PoE+++ 10G Injector - Tech Specs.pdf",
    "depthInches": 6.5,
    "weightLbs": 0.82,
    "model": "UniFi 10G PoE+++ Midspan Injector (90W)",
    "name": "UniFi 10G PoE+++ Midspan Injector (90W)",
    "vendor": "UniFi",
    "category": "power_injector",
    "type": "poe_injector",
    "mounting": "Wall / Desktop",
    "msrp": 69,
    "description": "Multi-Gigabit 10GbE 802.3bt Type 4 PoE injector delivering up to 90W for PTZ cameras and high-capacity wireless APs.",
    "baseWatts": 0,
    "powerWatts": 90,
    "keyFeatures": [
      "1x 10GbE Data In + 1x 10GbE 90W PoE Out",
      "802.3bt Type 4 (90W) certified",
      "Integrated surge and ESD protection"
    ],
    "image": "assets/images/products/unifi_uacc_poe_plus_plus_10g.webp"
  },
  {
    "id": "unifi-uacc-poe-bt",
    "sku": "U-PoE++",
    "datasheetPath": "Datasheets/Network/Ubiquiti/UniFi PoE++ Injector 60W - Tech Specs.pdf",
    "depthInches": 4.2,
    "weightLbs": 0.46,
    "model": "UniFi PoE++ Midspan Injector (60W)",
    "name": "UniFi PoE++ Midspan Injector (60W)",
    "vendor": "UniFi",
    "category": "power_injector",
    "type": "poe_injector",
    "mounting": "Wall",
    "msrp": 35,
    "description": "Ubiquiti Gigabit 60W PoE++ adapter (48VDC @ 1.25A, 4-pair powering) for high-power UniFi Wi-Fi 7 APs, PTZ cameras, and USW-Flex switches.",
    "baseWatts": 0,
    "powerWatts": 60,
    "keyFeatures": [
      "60W PoE++ output (48VDC @ 1.25A) over Gigabit RJ45",
      "Surge, peak pulse, and overcurrent clamping protection with grounded 3-prong AC cord"
    ],
    "image": "assets/images/products/unifi_uacc_poe_bt.webp"
  },
  {
    "id": "unifi-uacc-poe-at",
    "sku": "U-PoE+",
    "datasheetPath": "Datasheets/Network/Ubiquiti/UniFi PoE+ Injector 30W - Tech Specs.pdf",
    "depthInches": 3.7,
    "weightLbs": 0.34,
    "model": "UniFi PoE+ Midspan Injector (30W)",
    "name": "UniFi PoE+ Midspan Injector (30W)",
    "vendor": "UniFi",
    "category": "power_injector",
    "type": "poe_injector",
    "mounting": "Wall",
    "msrp": 19,
    "description": "Gigabit 802.3at PoE+ midspan power injector delivering up to 30W. Suitable for standalone cameras, wireless links, or VoIP phones.",
    "baseWatts": 0,
    "powerWatts": 30,
    "keyFeatures": [
      "1x GbE Data In + 1x GbE PoE Out",
      "48VDC @ 0.65A (30W Output)",
      "Integrated Grounding & Surge Protection"
    ],
    "image": "assets/images/products/unifi_uacc_poe_at.webp"
  },
  {
    "id": "unifi-u-poe-af",
    "sku": "U-PoE",
    "datasheetPath": "Datasheets/Network/Ubiquiti/UniFi PoE Injector 15W - Tech Specs.pdf",
    "depthInches": 3.4,
    "weightLbs": 0.22,
    "model": "UniFi PoE Midspan Injector (15W)",
    "name": "UniFi PoE Midspan Injector (15W)",
    "vendor": "UniFi",
    "category": "power_injector",
    "type": "poe_injector",
    "mounting": "Wall",
    "msrp": 15,
    "description": "Gigabit 802.3af PoE midspan power injector delivering up to 15W.",
    "baseWatts": 0,
    "powerWatts": 17,
    "image": "assets/images/products/unifi_u_poe_af.webp",
    "poeBudget": 15.4
  },
  {
    "id": "ubnt-eth-sp-g2",
    "sku": "ETH-SP-G2",
    "image": "assets/images/products/ubnt-eth-sp-g2.webp",
    "datasheetPath": "Datasheets/Network/Ubiquiti/Ubiquiti Ethernet Surge Protector Gen2 - Tech Specs.pdf",
    "depthInches": 1.3,
    "weightLbs": 0.18,
    "model": "Ubiquiti Outdoor Ethernet Surge Protector (Gen 2)",
    "name": "Ubiquiti Outdoor Ethernet Surge Protector (Gen 2)",
    "vendor": "UniFi",
    "category": "surge_protector",
    "type": "surge_protector",
    "mounting": "Pole / Wall",
    "msrp": 19,
    "description": "Engineered to protect outdoor Ethernet devices from damaging electrostatic discharge (ESD) and surges up to 10kA.",
    "baseWatts": 0,
    "powerWatts": 0,
    "keyFeatures": [
      "Protects exterior IP cameras and PtP wireless radios",
      "Low cost insurance against lightning strikes and ESD strikes",
      "Two passive RJ45 10/100/1000 ports with ground wire lead"
    ]
  },
  {
    "id": "amg-150-1gat-p30",
    "sku": "AMG150-1GAT-P30",
    "datasheetPath": "Datasheets/Network/AMG/AMG150 1 Port Series Datasheet D33646-05.pdf",
    "depthInches": 3.46,
    "weightLbs": 0.97,
    "model": "AMG Industrial 1-Port Gigabit 30W PoE+ Injector",
    "name": "AMG Industrial 1-Port Gigabit 30W PoE+ Injector DIN",
    "vendor": "AMG",
    "category": "power_injector",
    "type": "poe_injector",
    "mounting": "DIN-Rail / Wall",
    "msrp": 145,
    "description": "Industrial DIN rail 1-port Gigabit 30W IEEE 802.3at PoE+ injector for powering IP cameras and access points in harsh outdoor enclosures.",
    "baseWatts": 2,
    "powerWatts": 32,
    "keyFeatures": [
      "1x 1G Data In + 1x 1G Data & 30W PoE+ Out",
      "48-56VDC dual redundant terminal inputs",
      "-40°C to +75°C fanless passive cooling",
      "Integrated 6kV surge and ESD protection"
    ],
    "image": "assets/images/products/amg-150-1gat-p30.webp",
    "poeBudget": 30,
    "psuSku": "AMGPSU-I48-P60",
    "compatibleAccessories": [
      "AMGPSU-I48-P60",
      "AMGPSU-I48-P120",
      "AMG2035"
    ]
  },
  {
    "id": "amg-150-1gbt-p90",
    "sku": "AMG150-1GBT-P90",
    "datasheetPath": "Datasheets/Network/AMG/AMG150 1 Port Series Datasheet D33646-05.pdf",
    "depthInches": 3.46,
    "weightLbs": 0.97,
    "model": "AMG Industrial 1-Port Gigabit 90W 802.3bt PoE Injector",
    "name": "AMG Industrial 1-Port Gigabit 90W 802.3bt PoE Injector DIN",
    "vendor": "AMG",
    "category": "power_injector",
    "type": "poe_injector",
    "mounting": "DIN-Rail / Wall",
    "msrp": 195,
    "description": "Industrial DIN rail 1-port Gigabit 90W IEEE 802.3bt Type 4 PoE injector designed for high-power PTZ cameras, IR illuminators, and edge heaters.",
    "baseWatts": 2,
    "powerWatts": 92,
    "keyFeatures": [
      "1x GbE Data In + 1x GbE 90W IEEE 802.3af/at/bt Type-4 PoE++ Out",
      "48-56VDC (30W) / 52-56VDC (60W/90W) redundant dual DC terminal inputs w/ 20kA surge protection",
      "-40°C to +75°C DIN-rail / wall-mount hardened housing"
    ],
    "image": "assets/images/products/amg-150-1gat-p30.webp",
    "poeBudget": 90,
    "psuSku": "AMGPSU-I48-P120",
    "compatibleAccessories": [
      "AMGPSU-I48-P120",
      "AMGPSU-I48-P240",
      "AMG2035",
      "AMG110M-1G-SP"
    ]
  },
  {
    "id": "amg-150-1xbt-p90",
    "sku": "AMG150-1XBT-P90",
    "datasheetPath": "Datasheets/Network/AMG/AMG150 1 Port Series Datasheet D33646-05.pdf",
    "depthInches": 3.46,
    "weightLbs": 0.97,
    "model": "AMG Industrial 1-Port 10G Multi-Gigabit 90W PoE Injector",
    "name": "AMG Industrial 1-Port 10G Multi-Gigabit 90W PoE Injector DIN",
    "vendor": "AMG",
    "category": "power_injector",
    "type": "poe_injector",
    "mounting": "DIN-Rail / Wall",
    "msrp": 295,
    "description": "Ultra high-speed 100M/1G/2.5G/5G/10GBase-T industrial 90W IEEE 802.3bt PoE injector for Multi-Gigabit Wi-Fi 7 APs and multi-sensor 4K camera arrays.",
    "baseWatts": 2,
    "powerWatts": 92,
    "keyFeatures": [
      "1x 10G Data In + 1x 10G Data & 90W 802.3bt PoE Out (1/2.5/5/10Gbps)",
      "Supports latest Wi-Fi 6E/7 APs and Multi-Gigabit edge nodes",
      "-40°C to +75°C fanless operation",
      "Dual 52-56VDC terminal block inputs"
    ],
    "image": "assets/images/products/amg-150-1gat-p30.webp",
    "poeBudget": 90,
    "psuSku": "AMGPSU-I48-P120",
    "compatibleAccessories": [
      "AMGPSU-I48-P120",
      "AMGPSU-I48-P240",
      "AMG2035",
      "AMG110M-1G-SP"
    ]
  },
  {
    "id": "amg-150-2gbt-p180",
    "sku": "AMG150-2GBT-P180",
    "datasheetPath": "Datasheets/Network/AMG/AMG150 2 Port Series Datasheet D33051-08.pdf",
    "depthInches": 3.46,
    "weightLbs": 0.99,
    "model": "AMG Industrial 2-Port Gigabit 90W PoE Injector (180W)",
    "name": "AMG Industrial 2-Port Gigabit 90W 802.3bt PoE Injector DIN",
    "vendor": "AMG",
    "category": "power_injector",
    "type": "poe_injector",
    "mounting": "DIN-Rail / Wall",
    "msrp": 285,
    "description": "Industrial dual-channel Gigabit 90W IEEE 802.3bt PoE++ injector (180W max total budget, -40°C to +75°C) with dual redundant 52-56VDC inputs and 20kA surge protection.",
    "baseWatts": 2,
    "powerWatts": 182,
    "keyFeatures": [
      "Delivers up to 2x 90W IEEE 802.3bt PoE++ outputs (180W total budget)",
      "Dual redundant 52-56VDC screw-terminal inputs with 20kA PoE surge protection",
      "-40°C to +75°C hardened DIN-rail / wall-mount housing"
    ],
    "image": "assets/images/products/amg-150-2gbt-p180.webp",
    "poeBudget": 180,
    "psuSku": "AMGPSU-I48-P240",
    "compatibleAccessories": [
      "AMGPSU-I48-P240",
      "AMG2035",
      "AMG110M-1G-SP"
    ]
  },
  {
    "id": "amg-150-4gat-p120",
    "sku": "AMG150-4GAT-P120",
    "datasheetPath": "Datasheets/Network/AMG/AMG150 4_6 Port Series Datasheet D33393-03.pdf",
    "depthInches": 3.66,
    "weightLbs": 1.65,
    "model": "AMG Industrial 4-Port Gigabit 30W PoE+ Injector (120W)",
    "name": "AMG Industrial 4-Port Gigabit 30W PoE+ Injector DIN",
    "vendor": "AMG",
    "category": "power_injector",
    "type": "poe_injector",
    "mounting": "DIN-Rail / Wall",
    "msrp": 345,
    "description": "High-density 4-port industrial PoE+ injector hub providing 30W per port with 120W total budget on a single compact DIN rail footprint.",
    "baseWatts": 2,
    "powerWatts": 122,
    "keyFeatures": [
      "4x 1G Data In + 4x 1G Data & 30W PoE+ Out (120W budget)",
      "Replaces multiple individual power injectors in pole cabinets",
      "-40°C to +75°C fanless passive cooling",
      "Dual 48-56VDC terminal inputs"
    ],
    "image": "assets/images/products/amg-150-4gat-p120.webp",
    "poeBudget": 120,
    "psuSku": "AMGPSU-I48-P240",
    "compatibleAccessories": [
      "AMGPSU-I48-P240",
      "AMG2035",
      "AMG110M-1G-SP"
    ]
  },
  {
    "id": "amg-150-8gat-p240",
    "sku": "AMG150-8GAT-P240",
    "datasheetPath": "Datasheets/Network/AMG/AMG150 8 Port Series Datasheet D33619-03.pdf",
    "depthInches": 4.92,
    "weightLbs": 2.65,
    "model": "AMG Industrial 8-Port Gigabit 30W PoE+ Injector (240W)",
    "name": "AMG Industrial 8-Port Gigabit 30W PoE+ Injector DIN",
    "vendor": "AMG",
    "category": "power_injector",
    "type": "poe_injector",
    "mounting": "DIN-Rail / Wall",
    "msrp": 495,
    "description": "8-port industrial PoE+ injector hub providing 30W per port with 240W total power budget for edge surveillance headends.",
    "baseWatts": 2,
    "powerWatts": 242,
    "keyFeatures": [
      "8x 1G Data In + 8x 1G Data & 30W PoE+ Out (240W budget)",
      "High density DIN mounting with dual DC power inputs",
      "-40°C to +75°C fanless operation",
      "Per-port LED status indicators and surge protection"
    ],
    "image": "assets/images/products/amg-150-8gat-p240.webp",
    "poeBudget": 240,
    "psuSku": "AMGPSU-I48-P480",
    "compatibleAccessories": [
      "AMGPSU-I48-P480",
      "AMGPSU-I48-P290",
      "AMG2035"
    ]
  },
  {
    "id": "amg-150-1gbt-p90-lv",
    "sku": "AMG150-1GBT-P90-LV",
    "datasheetPath": "Datasheets/Network/AMG/AMG150 1 Port LV Series Datasheet D33647-04.pdf",
    "depthInches": 3.46,
    "weightLbs": 1.26,
    "model": "AMG Industrial 1-Port 90W PoE Injector with 12-24VDC Boost",
    "name": "AMG Industrial 90W PoE Injector (12-24VDC Low Voltage Boost)",
    "vendor": "AMG",
    "category": "power_injector",
    "type": "poe_injector",
    "mounting": "DIN-Rail / Wall",
    "msrp": 245,
    "description": "Industrial low-voltage DC-booster Gigabit 90W IEEE 802.3bt PoE++ injector accepting 20-60VDC solar, vehicle, or 24VDC access control battery input and boosting internally to regulated 55VDC PoE++ (-40°C to +75°C).",
    "baseWatts": 5,
    "powerWatts": 95,
    "keyFeatures": [
      "Internal DC-DC booster accepts 20-60VDC input (24VDC/48VDC battery & solar systems) for full 90W 802.3bt output",
      "1x GbE Data In + 1x GbE 90W PoE++ Out (-40°C to +75°C)"
    ],
    "image": "assets/images/products/amg-150-1gbt-p90-lv.webp",
    "poeBudget": 90,
    "psuSku": "AMGPSU-I48-P120",
    "compatibleAccessories": [
      "AMGPSU-I48-P120",
      "AMGPSU-I48-P240",
      "AMG2035",
      "AMG110M-1G-SP"
    ]
  },
  {
    "id": "amg-155-1gat-p30",
    "sku": "AMG155-1GAT-P30",
    "datasheetPath": "Datasheets/Network/AMG/AMG155 1 Port Series Datasheet D33648-08.pdf",
    "depthInches": 3.46,
    "weightLbs": 1.46,
    "model": "AMG 155 Industrial Mains-Powered Gigabit 30W PoE+ Injector (AMG155-1GAT-P30)",
    "name": "AMG 155 Industrial AC Mains Gigabit 30W PoE+ Injector",
    "vendor": "AMG",
    "category": "poe_injector",
    "type": "poe_injector",
    "mounting": "DIN-Rail / Wall",
    "msrp": 125,
    "description": "Industrial mains-powered (85-264VAC IEC C14) 1-port Gigabit 30W IEEE 802.3af/at PoE+ injector (-40°C to +75°C) with 20kA surge protection, eliminating separate DIN-rail DC power supplies.",
    "baseWatts": 2,
    "powerWatts": 32,
    "keyFeatures": [
      "Direct 85-264VAC IEC C14 mains power input (no external DC PSU required)",
      "1x 10/100/1000Base-T Data In + 1x 10/100/1000Base-T 30W 802.3at PoE+ Out w/ 20kA surge protection",
      "-40°C to +75°C hardened DIN-rail / wall-mount aluminum housing"
    ],
    "image": "assets/images/products/amg-155-1gat-p30.webp",
    "poeBudget": 30,
    "compatibleAccessories": [
      "AMG2035",
      "AMG110M-1G-SP"
    ]
  },
  {
    "id": "amg-156-1gbt-p90",
    "sku": "AMG156-1GBT-P90",
    "depthInches": 3.9,
    "weightLbs": 0.75,
    "model": "AMG Industrial 90W 802.3bt PoE Splitter (12/24/48VDC Out)",
    "name": "AMG Industrial 90W PoE Splitter (High-Power DC Output)",
    "vendor": "AMG",
    "category": "power_injector",
    "type": "poe_splitter",
    "mounting": "DIN-Rail / Wall",
    "msrp": 195,
    "description": "Industrial 90W 802.3bt PoE splitter providing up to 80W of regulated 12V, 24V, or 48VDC power to non-PoE pan-tilt motors, heaters, and computing devices.",
    "baseWatts": 2,
    "powerWatts": 90,
    "keyFeatures": [
      "Splits 90W 802.3bt PoE into 1G Ethernet + up to 80W DC power",
      "Selectable 12V, 24V, or 48VDC terminal block output",
      "-40°C to +75°C fanless passive cooling",
      "High EMI immunity for industrial automation"
    ],
    "image": "assets/images/products/amg-156-1gbt-p90.webp",
    "psuSku": "AMGPSU-I48-P120",
    "compatibleAccessories": [
      "AMGPSU-I48-P120",
      "AMGPSU-I48-P240",
      "AMG2035",
      "AMG110M-1G-SP"
    ]
  },
  {
    "id": "amg-2015",
    "sku": "AMG2015",
    "datasheetPath": "Datasheets/Network/AMG/AMG2015 3U Rack Datasheet D18965-02.pdf",
    "weightLbs": 6.5,
    "model": "AMG 2015 3U 12-Slot 19\" Media Converter Rack Chassis (Single 80W AC PSU)",
    "name": "AMG 2015 3U 12-Slot 19-Inch Card Rack Chassis (Single 80W PSU)",
    "vendor": "AMG",
    "category": "media_converter",
    "type": "media_converter",
    "mounting": "Rack (3U)",
    "rackUnits": 3,
    "depthInches": 11.81,
    "msrp": 380,
    "description": "3U 19-inch 12-slot card rack chassis with single integrated 90-264VAC mains PSU (15VDC @ 80W, expandable to dual redundant via AMG2015PS) for hot-swappable AMG250R, AMG350R, and AMG3/4/5000R cards.",
    "keyFeatures": [
      "12 hot-swappable slots for AMG 7HP, 14HP, and 21HP rack cards (up to 48 channels w/ AMG250R-4G-4S)",
      "Single integrated 90-264VAC PSU delivering 15VDC @ 80W max with Form A fault relay",
      "Fanless passive cooling (0 dBA) rated -40°C to +75°C (11.81\" depth, 6.50 lbs)"
    ],
    "image": "assets/images/products/amg-2015.webp",
    "baseWatts": 5,
    "powerWatts": 80
  },
  {
    "id": "amg-2036-rp-aa",
    "sku": "AMG2036-RP-AA",
    "datasheetPath": "Datasheets/Network/AMG/AMG2036 Blade Chassis Datasheet D33818-03.pdf",
    "weightLbs": 7.32,
    "model": "AMG 1U 18-Slot Blade Media Converter Chassis (Dual AC)",
    "name": "AMG 1U 18-Slot Blade Media Converter Chassis (Dual AC)",
    "vendor": "AMG",
    "category": "media_converter",
    "type": "media_converter",
    "mounting": "Rack (1U)",
    "rackUnits": 1,
    "depthInches": 8.58,
    "msrp": 850,
    "description": "1U 19-inch 18-slot high-density blade media converter chassis with dual redundant 90-264VAC internal PSUs (18x 12VDC @ 55W max) and silent 0 dBA fanless passive cooling (-30°C to +75°C) for AMG260B blades.",
    "baseWatts": 5,
    "powerWatts": 55,
    "keyFeatures": [
      "18 hot-swappable AMG260B media converter blade slots in 1U (8.58\" depth, 7.32 lbs)",
      "Dual redundant internal 90-264VAC mains PSUs (55W total output) with Form A fault relay",
      "Silent 0 dBA passive cooling rated -30°C to +75°C"
    ],
    "image": "assets/images/products/amg-2036-rp-aa.webp",
    "compatibleAccessories": [
      "AMG2035",
      "AMG110M-1G-SP"
    ]
  },
  {
    "id": "amg-816-1f-rp-ad",
    "sku": "AMG816-1F-RP-AD",
    "model": "AMG Industrial NTP Network Time Server (1U)",
    "name": "AMG Industrial Stratum 1 GPS NTP Network Time Server (1U)",
    "vendor": "AMG",
    "category": "time_server",
    "type": "time_server",
    "mounting": "Rack (1U)",
    "rackUnits": 1,
    "ports": 1,
    "dualPsu": true,
    "msrp": 2800,
    "baseWatts": 1,
    "maxPowerWatts": 5,
    "powerWatts": 5,
    "weightLbs": 2.82,
    "depthInches": 6.34,
    "shallowDepth": true,
    "fanless": true,
    "operatingTempMinC": -20,
    "operatingTempMaxC": 70,
    "isDinMounted": false,
    "description": "1U 19-inch Stratum-1 GNSS (GPS/GLONASS/Galileo/BeiDou) Network Time Protocol (NTP) server (1x 10/100Base-TX RJ45, >10,000 req/s) with dual redundant AC + DC power inputs (1W typical / 5W max).",
    "keyFeatures": [
      "Stratum-1 multi-constellation GNSS receiver (±1ms NTP accuracy, 100ns GNSS clock, >10,000 NTP req/s)",
      "1U 19-inch rackmount chassis (6.34\" depth, 2.82 lbs) with dual redundant 90-264VAC + 11-36VDC inputs (5W max)"
    ],
    "datasheetPath": "Datasheets/Network/AMG/AMG816 Series Datasheet D35161-02.pdf",
    "image": "assets/images/products/amg-816-1f-rp-ad.webp",
    "compatibleAccessories": [
      "AMGANT-G1-ODA5-4",
      "AMGANT-G1-ODA2.5",
      "AMGMNT-ANT-01"
    ]
  },
  {
    "id": "cambium-surge-c000000l065a",
    "sku": "C000000L065A",
    "depthInches": 2.2,
    "weightLbs": 0.35,
    "model": "Cambium Outdoor Gigabit 56V Surge Suppressor",
    "name": "Cambium Outdoor Gigabit 56V Surge Suppressor",
    "vendor": "Cambium",
    "category": "surge_protector",
    "type": "surge_protector",
    "mounting": "Pole / Wall",
    "msrp": 75,
    "description": "Carrier-grade outdoor Gigabit surge suppressor engineered to protect cnWave 60 GHz and ePMP radios against lightning and power surges.",
    "keyFeatures": [
      "Supports 10/100/1000Base-T with high-power 56V PoE pass-through",
      "IP55 weatherproof housing with integrated ground wire lug",
      "Meets GR-1089 and IEC 61000-4-5 lightning protection standards"
    ],
    "datasheetPath": "Datasheets/Network/Cambium/Cambium ePMP Force 300-25 - Tech Specs.pdf",
    "image": "assets/images/products/c000000l065a.webp"
  },
  {
    "id": "siklu-ax-sp-01",
    "sku": "AX-SP-01",
    "depthInches": 3,
    "weightLbs": 0.65,
    "model": "Siklu Outdoor Gigabit PoE Surge Protector",
    "name": "Siklu Outdoor Gigabit PoE Surge Protector",
    "vendor": "Siklu",
    "category": "surge_protector",
    "type": "surge_protector",
    "mounting": "Pole / Wall",
    "msrp": 85,
    "description": "Outdoor lightning and power surge protector for Siklu EtherHaul and MultiHaul millimeter wave radios.",
    "keyFeatures": [
      "Supports high-draw 802.3bt PoE power levels up to 90W",
      "Heavy-duty cast aluminum enclosure with IP67 sealing",
      "Protects all 8 signal/power conductors"
    ],
    "datasheetPath": "Datasheets/Network/Siklu/Siklu MultiHaul TG Terminal Unit T260 - Tech Specs.pdf",
    "image": "assets/images/products/ax_sp_01.webp"
  },
  {
    "id": "cambium-psu-n000065l001c",
    "sku": "N000065L001C",
    "depthInches": 4.5,
    "weightLbs": 0.65,
    "model": "Cambium 60W Gigabit Passive PoE Injector (54VDC)",
    "name": "Cambium 60W Gigabit Passive PoE Injector (54VDC)",
    "vendor": "Cambium",
    "category": "power_injector",
    "type": "poe_injector",
    "mounting": "Desktop / Wall",
    "msrp": 85,
    "baseWatts": 5,
    "powerWatts": 60,
    "description": "High-power 60W Gigabit passive PoE power supply (54VDC 1.1A) designed for Cambium cnWave V5000 distribution nodes and V3000 clients.",
    "keyFeatures": [
      "54VDC 1.1A high-power output (60W total budget)",
      "Gigabit data pass-through with low insertion loss",
      "Includes AC line cord and integrated mounting ears"
    ],
    "datasheetPath": "Datasheets/Network/Cambium/Cambium cnWave 60 GHz V5000 - Tech Specs.pdf",
    "image": "assets/images/products/n000065l001c.webp"
  },
  {
    "id": "siklu-eh-poe-ac-60w",
    "sku": "EH-POE-AC-60W",
    "depthInches": 5.5,
    "weightLbs": 1.4,
    "model": "Siklu 60W Outdoor 802.3bt PoE Power Injector",
    "name": "Siklu 60W Outdoor 802.3bt PoE Power Injector (100-240VAC)",
    "vendor": "Siklu",
    "category": "power_injector",
    "type": "poe_injector",
    "mounting": "Wall / Pole",
    "msrp": 145,
    "baseWatts": 5,
    "powerWatts": 60,
    "description": "Industrial all-weather 60W 802.3bt PoE power injector for powering Siklu MultiHaul TG and EtherHaul radios directly at the pole.",
    "keyFeatures": [
      "Universal 100-240VAC input with IP67 weatherproof cable gland seals",
      "Delivers up to 60W 802.3bt power to remote radio units",
      "Wide operating temperature range (-40°C to +60°C)"
    ],
    "datasheetPath": "Datasheets/Network/Siklu/Siklu EtherHaul 8010FX - Tech Specs.pdf",
    "image": "assets/images/products/eh_poe_ac_60w.webp"
  },
  {
    "id": "amg-psu-t24-p24",
    "sku": "AMGPSU-T24-P24",
    "depthInches": 3.5,
    "weightLbs": 0.45,
    "model": "AMG 24VDC 24W Passive Gigabit PoE Injector",
    "name": "AMG 24VDC 24W Passive Gigabit PoE Injector",
    "vendor": "AMG",
    "category": "power_injector",
    "type": "poe_injector",
    "mounting": "Desktop / Wall",
    "msrp": 35,
    "baseWatts": 2,
    "powerWatts": 24,
    "description": "24VDC 1A passive Gigabit PoE power injector with IEC power cord for AMG SkyWave III series wireless links.",
    "keyFeatures": [
      "24VDC 1A (24W) passive power delivery",
      "10/100/1000Base-T Gigabit Ethernet pass-through",
      "Includes grounding plug and surge suppression circuitry"
    ],
    "image": "assets/images/products/amgpsu_t24_p24.webp"
  },
  {
    "id": "unifi-uacc-ae",
    "sku": "UACC-AE",
    "depthInches": 4.5,
    "weightLbs": 0.22,
    "model": "UniFi Gigabit SFP-to-RJ45 PoE Media Converter",
    "name": "UniFi Gigabit SFP-to-RJ45 Active Ethernet Media Converter",
    "vendor": "UniFi",
    "category": "media_converter",
    "type": "media_converter",
    "mounting": "Desktop / Wall",
    "msrp": 49,
    "baseWatts": 2,
    "powerWatts": 2,
    "description": "Compact Gigabit Ethernet fiber-to-copper media converter powered by 802.3af PoE or passive PoE.",
    "keyFeatures": [
      "1x 1GbE RJ45 (802.3af PoE / 24V Passive PoE In) + 1x 1G SFP slot",
      "Converts long-distance fiber runs directly to copper at the device edge",
      "Compact aluminum enclosure (-10°C to +50°C)"
    ],
    "datasheetPath": "Datasheets/Network/Ubiquiti/UniFi Media Converter - Tech Specs.pdf",
    "image": "assets/images/products/unifi_uacc_lre.webp",
    "compatibleAccessories": [
      "ETH-SP-G2",
      "UACC-RJ45-Coupler-C6A-Outdoor"
    ]
  },
  {
    "id": "ubnt-f-poe-g2",
    "sku": "F-POE-G2",
    "depthInches": 7.7,
    "weightLbs": 0.62,
    "model": "Ubiquiti FiberPoE Gen 2 Outdoor Optical-to-PoE Converter",
    "name": "Ubiquiti FiberPoE Gen 2 Outdoor Optical Data & DC-to-PoE Converter",
    "vendor": "UniFi",
    "category": "media_converter",
    "type": "media_converter",
    "mounting": "Pole / Wall Outdoor",
    "msrp": 49,
    "baseWatts": 2.5,
    "powerWatts": 2.5,
    "description": "Outdoor weatherproof optical-to-Ethernet converter with DC terminal block & PoE injection for tower and pole-top radios/cameras.",
    "keyFeatures": [
      "1x 1G SFP fiber port + 1x 1GbE RJ45 PoE port + DC terminal block + DC PoE terminal port",
      "Separates EMI-immune optical data transport from DC power on high-EMI towers",
      "Integrated high-energy surge protection and outdoor UV-stabilized enclosure"
    ],
    "datasheetPath": "Datasheets/Network/Ubiquiti/UniFi Optical Data Transport - Tech Specs.pdf",
    "image": "assets/images/products/unifi_uacc_lre.webp",
    "compatibleAccessories": [
      "ETH-SP-G2",
      "UACC-RJ45-Coupler-C6A-Outdoor"
    ]
  },
  {
    "id": "unifi-uacc-cwdm-4",
    "sku": "UACC-CWDM-4",
    "depthInches": 7.2,
    "weightLbs": 2.87,
    "model": "UniFi 4-Channel CWDM Optical Multiplexer / Demultiplexer (1U)",
    "name": "UniFi 4-Channel Passive CWDM Optical Mux/Demux Module",
    "vendor": "UniFi",
    "category": "media_converter",
    "type": "accessory",
    "mounting": "Rack (1U)",
    "rackUnits": 1,
    "msrp": 299,
    "baseWatts": 0,
    "powerWatts": 0,
    "description": "Passive 4-channel Coarse Wavelength Division Multiplexer (CWDM) combining up to 4 independent 10G/25G fiber links onto a single duplex single-mode fiber pair.",
    "keyFeatures": [
      "Multiplexes 4 wavelength channels (1270nm – 1330nm) over 1 duplex OS2 fiber pair",
      "100% passive optical operation — requires zero power",
      "Low insertion loss (<= 1.8 dB) with LC/UPC duplex connectors"
    ],
    "datasheetPath": "Datasheets/Network/Ubiquiti/UniFi CWDM Mux Demux 4 - Tech Specs.pdf",
    "image": "assets/images/products/unifi_uacc_rack_panel_patch_blank_24.webp"
  },
  {
    "id": "unifi-uacc-cwdm-8",
    "sku": "UACC-CWDM-8",
    "depthInches": 7.2,
    "weightLbs": 3.09,
    "model": "UniFi 8-Channel CWDM Optical Multiplexer / Demultiplexer (1U)",
    "name": "UniFi 8-Channel Passive CWDM Optical Mux/Demux Module",
    "vendor": "UniFi",
    "category": "media_converter",
    "type": "accessory",
    "mounting": "Rack (1U)",
    "rackUnits": 1,
    "msrp": 499,
    "baseWatts": 0,
    "powerWatts": 0,
    "description": "Passive 1U LGX 8-channel Coarse Wavelength Division Multiplexer (1450nm – 1590nm ITU grid) combining up to 8 independent duplex fiber links onto a single OS2 single-mode fiber pair.",
    "keyFeatures": [
      "8 duplex LC/UPC CWDM channels (1450, 1470, 1490, 1510, 1530, 1550, 1570, 1590 nm)",
      "Zero power consumption (100% passive optical MUX/DEMUX module)"
    ],
    "datasheetPath": "Datasheets/Network/Ubiquiti/UniFi CWDM Mux Demux 8 - Tech Specs.pdf",
    "image": "assets/images/products/unifi_uacc_rack_panel_patch_blank_24.webp"
  },
  {
    "id": "amg-110-2x-sp",
    "sku": "AMG110-2X-SP",
    "depthInches": 3.46,
    "weightLbs": 0.88,
    "model": "AMG Dual-Channel Industrial 10G 95W PoE Surge Protector",
    "name": "AMG 110-2X-SP Dual-Channel Industrial 1/2.5/5/10G 95W PoE Surge Protector",
    "vendor": "AMG",
    "category": "surge_protector",
    "type": "surge_protector",
    "mounting": "DIN-Rail / Wall",
    "msrp": 165,
    "baseWatts": 5,
    "powerWatts": 5,
    "description": "Dual-channel industrial DIN-rail/wall-mount Ethernet and 95W PoE++ surge protector supporting 1G/2.5G/5G/10G Multi-Gigabit speeds.",
    "keyFeatures": [
      "Protects 2 independent 1G/2.5G/5G/10G RJ45 channels in one compact DIN housing",
      "Supports IEEE 802.3af/at/bt PoE up to 95W per channel",
      "IEC 61000-4-5 20kA surge protection (-40°C to +85°C)"
    ],
    "datasheetPath": "Datasheets/Network/AMG/AMG110-2X-SP Datasheet D35096-00.pdf",
    "image": "assets/images/products/ubnt-eth-sp-g2.webp"
  },
  {
    "id": "amg-110m-1g-sp",
    "sku": "AMG110M-1G-SP",
    "depthInches": 2.24,
    "weightLbs": 0.31,
    "model": "AMG Compact In-Line Industrial 1G 65W PoE Surge Protector",
    "name": "AMG 110M-1G-SP Compact In-Line Gigabit 65W PoE Surge Protector",
    "vendor": "AMG",
    "category": "surge_protector",
    "type": "surge_protector",
    "mounting": "In-Line RJ45",
    "msrp": 65,
    "baseWatts": 2.5,
    "powerWatts": 2.5,
    "description": "Ultra-compact in-line RJ45 male-to-female surge & ESD arrestor for Gigabit Ethernet and 65W PoE devices.",
    "keyFeatures": [
      "Plugs directly into switch or camera RJ45 port with integrated ground lead",
      "10/100/1000Base-T with up to 65W PoE pass-through",
      "-40°C to +85°C industrial operating temperature"
    ],
    "datasheetPath": "Datasheets/Network/AMG/AMG110M-1G-SP Datasheet D39243-02.pdf",
    "image": "assets/images/products/ubnt-eth-sp-g2.webp"
  },
  {
    "id": "amg-110m-1x-sp",
    "sku": "AMG110M-1X-SP",
    "depthInches": 2.24,
    "weightLbs": 0.31,
    "model": "AMG Mini Industrial 10G 95W PoE Surge Protector",
    "name": "AMG 110M-1X-SP Mini Industrial 1/2.5/5/10G 95W PoE Surge Protector",
    "vendor": "AMG",
    "category": "surge_protector",
    "type": "surge_protector",
    "mounting": "DIN-Rail / Wall",
    "msrp": 95,
    "baseWatts": 3.5,
    "powerWatts": 3.5,
    "description": "Ultra-compact single-channel DIN-rail/wall-mount industrial surge protector for 10G Multi-Gigabit and 95W 802.3bt PoE++.",
    "keyFeatures": [
      "Supports 1G / 2.5G / 5G / 10GBASE-T and up to 95W PoE++",
      "High-energy lightning & transient suppression in mini aluminum housing",
      "-40°C to +85°C extreme temperature rating"
    ],
    "datasheetPath": "Datasheets/Network/AMG/AMG110M-1X-SP Datasheet D35095-00.pdf",
    "image": "assets/images/products/ubnt-eth-sp-g2.webp"
  },
  {
    "id": "amg-150-1g-s60-pd",
    "sku": "AMG150-1G-S60-PD",
    "depthInches": 3.46,
    "weightLbs": 0.99,
    "model": "AMG Industrial Gigabit 60W PoE++ to 12/24VDC Splitter",
    "name": "AMG 150-1G-S60-PD Industrial Gigabit 60W PoE Splitter (12VDC / 24VDC Out)",
    "vendor": "AMG",
    "category": "poe_injector",
    "type": "poe_splitter",
    "mounting": "DIN-Rail / Wall",
    "msrp": 185,
    "baseWatts": 2,
    "powerWatts": 2,
    "description": "Industrial IEEE 802.3af/at/bt PoE splitter extracting regulated 12VDC or 24VDC (up to 60W) plus Gigabit Ethernet data from a 90W PoE++ line.",
    "keyFeatures": [
      "1x 1G PoE++ PD Input + 1x 1G RJ45 Data Output + DIP-selectable 12VDC / 24VDC terminal output",
      "Powers non-PoE access control panels, radar sensors, heaters, and PTZ accessories over Cat6",
      "-40°C to +75°C fanless industrial DIN-rail housing"
    ],
    "datasheetPath": "Datasheets/Network/AMG/AMG150-1G-S60-PD Datasheet D33644-01.pdf",
    "image": "assets/images/products/amg-150-1gat-p30.webp"
  },
  {
    "id": "amg-155-2gbt-p120",
    "sku": "AMG155-2GBT-P120",
    "depthInches": 3.46,
    "weightLbs": 1.65,
    "model": "AMG Mains-Powered Dual-Port 90W PoE++ Industrial Injector (120W)",
    "name": "AMG 155-2GBT-P120 Industrial AC Mains Dual 90W PoE++ Injector (120W Budget)",
    "vendor": "AMG",
    "category": "power_injector",
    "type": "poe_injector",
    "mounting": "DIN-Rail / Wall",
    "msrp": 345,
    "baseWatts": 2,
    "powerWatts": 122,
    "description": "Industrial dual-port 802.3bt 90W PoE++ injector with integrated 90-264VAC mains power supply delivering 120W total PoE budget.",
    "keyFeatures": [
      "Direct 90-264VAC mains input — no external DC power supply needed",
      "2x 1G Data In + 2x 1G 802.3bt 90W PoE++ Out (120W combined budget)",
      "-40°C to +75°C hardened industrial DIN-rail enclosure"
    ],
    "datasheetPath": "Datasheets/Network/AMG/AMG155 120W Series Datasheet D33466-03.pdf",
    "image": "assets/images/products/amg-155-1gat-p30.webp",
    "poeBudget": 120,
    "compatibleAccessories": [
      "AMG2035",
      "AMG110M-1G-SP"
    ]
  },
  {
    "id": "amg-155-2gat-p60",
    "sku": "AMG155-2GAT-P60",
    "depthInches": 3.78,
    "weightLbs": 1.54,
    "model": "AMG Mains-Powered Dual-Port 30W PoE+ Industrial Injector (60W)",
    "name": "AMG 155-2GAT-P60 Industrial AC Mains Dual 30W PoE+ Injector (60W Budget)",
    "vendor": "AMG",
    "category": "power_injector",
    "type": "poe_injector",
    "mounting": "DIN-Rail / Wall",
    "msrp": 245,
    "baseWatts": 2,
    "powerWatts": 62,
    "description": "Industrial mains-powered (85-264VAC IEC C14) 2-channel Gigabit 30W IEEE 802.3af/at PoE+ injector (60W total PoE budget, -40°C to +70°C).",
    "keyFeatures": [
      "Integrated 85-264VAC IEC C14 mains power supply delivering 2x 30W PoE+ (60W total)",
      "-40°C to +70°C industrial DIN-rail / wall-mount housing"
    ],
    "datasheetPath": "Datasheets/Network/AMG/AMG155 Series Datasheet D33278-01.pdf",
    "image": "assets/images/products/amg-155-1gat-p30.webp",
    "poeBudget": 60,
    "compatibleAccessories": [
      "AMG2035",
      "AMG110M-1G-SP"
    ]
  },
  {
    "id": "amg-160-1f-1et",
    "sku": "AMG160-1F-1ET",
    "depthInches": 3.5,
    "weightLbs": 0.31,
    "model": "AMG Extend-Net Industrial Ethernet + 30W PoE Extender over 2-Wire",
    "name": "AMG 160-1F-1ET Extend-Net Ethernet & PoE+ Extender over Single-Pair 2-Wire",
    "vendor": "AMG",
    "category": "media_converter",
    "type": "media_converter",
    "mounting": "DIN-Rail / Wall",
    "msrp": 245,
    "baseWatts": 1.5,
    "powerWatts": 1.5,
    "description": "Industrial single-pair / 2-wire UTP Ethernet & 15W/30W PoE+ extender delivering up to 550m @ 100Mbps or 1,000m @ 10Mbps over legacy twisted-pair wiring (-40°C to +75°C).",
    "keyFeatures": [
      "1x 10/100Base-TX RJ45 + 1x 2-Pin Screw Terminal UTP port (550m @ 100Mbps / 1,000m @ 10Mbps)",
      "PoE passthrough for 15W/30W IP cameras (1.5W max self-consumption)",
      "-40°C to +75°C industrial aluminum housing"
    ],
    "datasheetPath": "Datasheets/Network/AMG/AMG160-1F-1ET Datasheet D37126-04.pdf",
    "image": "assets/images/products/amg-160-1f-1ec.webp",
    "psuSku": "AMGPSU-I12-P24",
    "compatibleAccessories": [
      "AMGPSU-I12-P24",
      "AMG2035"
    ]
  },
  {
    "id": "amg-160-1f-1eu",
    "sku": "AMG160-1F-1EU",
    "depthInches": 3.5,
    "weightLbs": 0.31,
    "model": "AMG Extend-Net Industrial Long-Range Ethernet + 90W PoE Extender over UTP",
    "name": "AMG 160-1F-1EU Extend-Net Long-Range Ethernet & 90W PoE++ Extender over UTP",
    "vendor": "AMG",
    "category": "media_converter",
    "type": "media_converter",
    "mounting": "DIN-Rail / Wall",
    "msrp": 245,
    "baseWatts": 1.5,
    "powerWatts": 1.5,
    "description": "Industrial long-reach Cat5e/Cat6 UTP Ethernet & 90W 802.3bt PoE++ extender delivering up to 550m @ 100Mbps or 1,000m @ 10Mbps over 4-pair copper cable (-40°C to +75°C).",
    "keyFeatures": [
      "2x RJ45 ports (10/100Base-TX + Long-Reach UTP up to 550m @ 100Mbps / 1,000m @ 10Mbps)",
      "Supports 15W / 30W / 60W / 90W IEEE 802.3af/at/bt PoE++ passthrough (1.5W self-draw)",
      "-40°C to +75°C industrial operating temperature"
    ],
    "datasheetPath": "Datasheets/Network/AMG/AMG160-1F-1EU Datasheet D37140-04.pdf",
    "image": "assets/images/products/amg-160-1f-1ec.webp",
    "psuSku": "AMGPSU-I12-P24",
    "compatibleAccessories": [
      "AMGPSU-I12-P24",
      "AMG2035"
    ]
  },
  {
    "id": "amg-173-1g-1v",
    "sku": "AMG173-1G-1V",
    "depthInches": 2.87,
    "weightLbs": 0.49,
    "model": "AMG 173-1G-1V Industrial Gigabit High-Speed VDSL2 Extender (300Mbps)",
    "name": "AMG 173-1G-1V Industrial Gigabit VDSL2 Ethernet Extender (300Mbps, 3km)",
    "vendor": "AMG",
    "category": "media_converter",
    "type": "media_converter",
    "mounting": "DIN-Rail / Wall",
    "msrp": 295,
    "baseWatts": 4.5,
    "powerWatts": 4.5,
    "description": "Compact VDSL2 Ethernet extender over UTP or Coax up to 2,000m (up to 100Mbps symmetrical short-reach) with 1x 10/100/1000Base-T RJ45 port (-20°C to +65°C).",
    "keyFeatures": [
      "1x 10/100/1000Base-T RJ45 + VDSL2 BNC/RJ11 combo interface (up to 2,000m reach)",
      "9-30VDC power input (4.5W max) with DIP-selectable CO/CPE & SNR profile modes",
      "-20°C to +65°C operating temperature range"
    ],
    "datasheetPath": "Datasheets/Network/AMG/AMG173 Series Datasheet D39292-03.pdf",
    "image": "assets/images/products/amg-172-1g-1v.webp",
    "psuSku": "AMGPSU-I12-P24",
    "compatibleAccessories": [
      "AMGPSU-I12-P24",
      "AMG2035"
    ]
  },
  {
    "id": "amg-210m-1gat-1s-p30",
    "sku": "AMG210M-1GAT-1S-P30",
    "depthInches": 2.8,
    "weightLbs": 0.44,
    "model": "AMG 210M Commercial Mini Gigabit 30W PoE+ SFP Media Converter (AMG210M-1GAT-1S-P30)",
    "name": "AMG 210M Commercial Mini Gigabit 30W PoE+ SFP Media Converter (PSU Included)",
    "vendor": "AMG",
    "category": "media_converter",
    "type": "media_converter",
    "mounting": "Surface / Wall",
    "msrp": 215,
    "baseWatts": 2.5,
    "powerWatts": 32.5,
    "description": "Ultra-compact commercial-grade (0°C to +50°C) Gigabit 30W IEEE 802.3af/at PoE+ RJ45 to 100/1000Base-X SFP media converter, complete with external 48-56VDC AC/DC power supply.",
    "keyFeatures": [
      "1x 10/100/1000Base-T RJ45 w/ 30W 802.3at PoE+ + 1x 100/1000Base-X SFP slot",
      "Includes external 48-56VDC mains power adapter in the box (32.5W max total)",
      "Compact 94 x 71 x 26 mm aluminum housing for commercial 0°C to +50°C deployments"
    ],
    "datasheetPath": "Datasheets/Network/AMG/AMG210M PoE Series Datasheet D39137-04.pdf",
    "image": "assets/images/products/amg-210m-1g-1s.webp",
    "poeBudget": 30,
    "psuSku": "AMGPSU-I48-P60",
    "compatibleAccessories": [
      "AMGPSU-I48-P60",
      "AMGPSU-I48-P120",
      "AMG2035"
    ]
  },
  {
    "id": "amg-255-1gat-1s-p30",
    "sku": "AMG255-1GAT-1S-P30",
    "depthInches": 3.78,
    "weightLbs": 1.54,
    "model": "AMG 255-1GAT-1S-P30 Mains-Powered Industrial 30W PoE+ Media Converter",
    "name": "AMG 255-1GAT-1S-P30 Industrial AC Mains Gigabit 30W PoE+ Media Converter",
    "vendor": "AMG",
    "category": "media_converter",
    "type": "media_converter",
    "mounting": "DIN-Rail / Wall",
    "msrp": 395,
    "baseWatts": 2,
    "powerWatts": 32,
    "description": "Industrial mains-powered (85-264VAC IEC C14) 1-port Gigabit 30W IEEE 802.3af/at PoE+ to 100/1000Base-X SFP media converter (-40°C to +70°C).",
    "keyFeatures": [
      "Integrated 85-264VAC IEC C14 mains PSU delivering full 30W 802.3at PoE+ (no external brick)",
      "1x 10/100/1000Base-T PoE+ RJ45 + 1x 100/1000Base-X SFP slot",
      "-40°C to +70°C industrial DIN-rail / wall-mount aluminum housing"
    ],
    "datasheetPath": "Datasheets/Network/AMG/AMG255 Series Datasheet D33279-01.pdf",
    "image": "assets/images/products/amg-255-2gbt-1s.webp",
    "poeBudget": 30,
    "compatibleAccessories": [
      "AMG2035",
      "AMG110M-1G-SP"
    ]
  },
  {
    "id": "amg-260-1gat-1s-p30",
    "sku": "AMG260-1GAT-1S-P30",
    "depthInches": 2.24,
    "weightLbs": 0.31,
    "model": "AMG 260-1GAT-1S-P30 Industrial 1+1 Gigabit 30W PoE+ Media Converter",
    "name": "AMG 260-1GAT-1S-P30 Industrial 1+1 Gigabit 30W PoE+ Media Converter",
    "vendor": "AMG",
    "category": "media_converter",
    "type": "media_converter",
    "mounting": "DIN-Rail / Wall",
    "msrp": 330,
    "baseWatts": 2.5,
    "powerWatts": 32.5,
    "description": "Compact industrial 1+1 Gigabit media converter with 30W PoE+ output and dual-speed 100/1000M SFP cage.",
    "keyFeatures": [
      "1x 10/100/1000Base-T RJ45 (30W PoE+) + 1x 100/1000Base-X SFP",
      "-40°C to +75°C fanless industrial rating with DIP switch LFPT",
      "48-56VDC redundant terminal power inputs"
    ],
    "datasheetPath": "Datasheets/Network/AMG/AMG260 1_1 Series Datasheet D33638-05.pdf",
    "image": "assets/images/products/amg-250-1g-1s.webp",
    "poeBudget": 30,
    "psuSku": "AMGPSU-I48-P60",
    "compatibleAccessories": [
      "AMGPSU-I48-P60",
      "AMGPSU-I48-P120",
      "AMG2035"
    ]
  },
  {
    "id": "amg-260-2gat-1s-p60",
    "sku": "AMG260-2GAT-1S-P60",
    "depthInches": 2.24,
    "weightLbs": 0.33,
    "model": "AMG 260-2GAT-1S-P60 Industrial 2+1 Dual PoE+ Media Converter (60W)",
    "name": "AMG 260-2GAT-1S-P60 Industrial 2+1 Dual Gigabit PoE+ Media Converter (60W)",
    "vendor": "AMG",
    "category": "media_converter",
    "type": "media_converter",
    "mounting": "DIN-Rail / Wall",
    "msrp": 395,
    "baseWatts": 3,
    "powerWatts": 63,
    "description": "Industrial 2+1 Gigabit media converter providing two 30W PoE+ RJ45 camera ports and one 100/1000M SFP fiber uplink.",
    "keyFeatures": [
      "2x 10/100/1000Base-T RJ45 (30W PoE+ each, 60W total) + 1x 100/1000Base-X SFP",
      "-40°C to +75°C hardened industrial operation",
      "Connects two pole-mounted cameras over a single fiber uplink"
    ],
    "datasheetPath": "Datasheets/Network/AMG/AMG260 2_1 Series Datasheet D33882-01.pdf",
    "image": "assets/images/products/amg-250-2g-1s.webp",
    "poeBudget": 60,
    "psuSku": "AMGPSU-I48-P120",
    "compatibleAccessories": [
      "AMGPSU-I48-P120",
      "AMGPSU-I48-P240",
      "AMG2035",
      "AMG110M-1G-SP"
    ]
  },
  {
    "id": "amg-260-2gat-2s-p60",
    "sku": "AMG260-2GAT-2S-P60",
    "depthInches": 2.24,
    "weightLbs": 0.33,
    "model": "AMG 260-2GAT-2S-P60 Industrial 2+2 Dual Media Converter / Switch (60W)",
    "name": "AMG 260-2GAT-2S-P60 Industrial 2+2 Dual-SFP PoE+ Media Converter / Switch",
    "vendor": "AMG",
    "category": "media_converter",
    "type": "media_converter",
    "mounting": "DIN-Rail / Wall",
    "msrp": 440,
    "baseWatts": 4,
    "powerWatts": 64,
    "description": "Industrial 2+2 Gigabit media converter/switch configurable via DIP switch as two independent 1+1 converters or a 4-port daisy-chain switch.",
    "keyFeatures": [
      "2x 1G RJ45 (30W PoE+) + 2x 100/1000Base-X SFP ports",
      "DIP-selectable Dual Independent Converter mode or 4-Port Switch mode",
      "-40°C to +75°C hardened industrial operation"
    ],
    "datasheetPath": "Datasheets/Network/AMG/AMG260 2_2 Series Datasheet D33883-01.pdf",
    "image": "assets/images/products/amg-250-2g-2s.webp",
    "poeBudget": 60,
    "psuSku": "AMGPSU-I48-P120",
    "compatibleAccessories": [
      "AMGPSU-I48-P120",
      "AMGPSU-I48-P240",
      "AMG2035",
      "AMG110M-1G-SP"
    ]
  },
  {
    "id": "amg-260b-1g-1s",
    "sku": "AMG260B-1G-1S",
    "depthInches": 3.74,
    "weightLbs": 0.24,
    "model": "AMG 260B-1G-1S Hot-Swappable Industrial Gigabit Blade Media Converter",
    "name": "AMG 260B-1G-1S Industrial Gigabit Media Converter Blade Card (for AMG2036)",
    "vendor": "AMG",
    "category": "media_converter",
    "type": "media_converter",
    "mounting": "1U Blade Chassis (AMG2036)",
    "msrp": 195,
    "baseWatts": 2.5,
    "powerWatts": 2.5,
    "description": "Ultra-compact hot-swappable industrial Gigabit media converter blade card for the 18-slot 1U AMG2036 rack chassis.",
    "keyFeatures": [
      "1x 10/100/1000Base-T RJ45 + 1x 100/1000Base-X SFP",
      "Up to 18 blade cards fit in a single 1U AMG2036-RP-AA chassis",
      "-40°C to +75°C industrial rating with Link Fault Pass-Through"
    ],
    "datasheetPath": "Datasheets/Network/AMG/AMG260B Series Datasheet D33817-04.pdf",
    "image": "assets/images/products/amg-250r-1g-1s.webp",
    "compatibleAccessories": [
      "AMG2036-RP-AA"
    ]
  },
  {
    "id": "amg-260p-1g-1s-iq",
    "sku": "AMG260P-1G-1S/IQ",
    "depthInches": 3.7,
    "weightLbs": 0.31,
    "model": "AMG 260P/IQ Industrial Media Converter for Bosch / IQSight Camera Housings",
    "name": "AMG 260P-1G-1S/IQ Industrial Gigabit Media Converter for Bosch/IQSight Enclosures",
    "vendor": "AMG",
    "category": "media_converter",
    "type": "media_converter",
    "mounting": "Bosch / IQSight Camera Housing",
    "msrp": 245,
    "baseWatts": 2.5,
    "powerWatts": 2.5,
    "description": "Custom form-factor industrial Gigabit SFP media converter engineered to mount directly inside Bosch AUTODOME / MIC / IQSight pendant arm housings.",
    "keyFeatures": [
      "Direct drop-in fit for Bosch / IQSight camera power supply boxes",
      "1x 10/100/1000Base-T RJ45 + 1x 100/1000Base-X SFP",
      "-40°C to +75°C industrial operation"
    ],
    "datasheetPath": "Datasheets/Network/AMG/AMG260P_IQ Series Datasheet D35266-03.pdf",
    "image": "assets/images/products/amg-210m-1g-1s.webp",
    "psuSku": "AMGPSU-I12-P24",
    "compatibleAccessories": [
      "AMGPSU-I12-P24",
      "AMG2035"
    ]
  },
  {
    "id": "amg-9hmec-1gh-1s-p30",
    "sku": "AMG9HMEC-1GH-1S-P30",
    "depthInches": 3.94,
    "weightLbs": 1.1,
    "model": "AMG 9HMEC-1GH-1S-P30 Hardened Gigabit 30W PoE+ Media Converter",
    "name": "AMG 9HMEC-1GH-1S-P30 Hardened Industrial Gigabit 30W PoE+ Media Converter",
    "vendor": "AMG",
    "category": "media_converter",
    "type": "media_converter",
    "mounting": "DIN-Rail / Wall",
    "msrp": 295,
    "baseWatts": 4,
    "powerWatts": 34,
    "description": "Hardened industrial 10/100/1000Base-T (30W PoE+) to 100/1000Base-X SFP media converter from the AMG9000 series.",
    "keyFeatures": [
      "1x Gigabit RJ45 with 30W 802.3at PoE+ + 1x 100/1000M SFP slot",
      "-40°C to +75°C extreme temperature industrial DIN-rail housing",
      "48-56VDC terminal block input"
    ],
    "datasheetPath": "Datasheets/Network/AMG/AMG9HMEC Series Datasheet D29427-07.pdf",
    "image": "assets/images/products/amg-250-1g-1s.webp",
    "poeBudget": 30,
    "psuSku": "AMGPSU-I48-P60",
    "compatibleAccessories": [
      "AMGPSU-I48-P60",
      "AMGPSU-I48-P120",
      "AMG2035"
    ]
  },
  {
    "id": "amg-810-1f-pd",
    "sku": "AMG810-1F-PD",
    "depthInches": 3.46,
    "weightLbs": 0.99,
    "model": "AMG 810-1F-PD Industrial Stratum-1 GNSS NTP Time Server (PoE PD)",
    "name": "AMG 810-1F-PD Industrial GPS/GNSS Stratum-1 NTP Time Server (PoE Powered)",
    "vendor": "AMG",
    "category": "media_converter",
    "type": "accessory",
    "mounting": "DIN-Rail / Wall",
    "msrp": 890,
    "baseWatts": 1,
    "powerWatts": 5,
    "description": "Compact DIN-rail / wall-mount Stratum-1 GNSS (GPS/GLONASS/Galileo/BeiDou) NTP time server (-20°C to +70°C) powered via IEEE 802.3af PoE PD or 11-27VDC screw terminal (1W typical / 5W max).",
    "keyFeatures": [
      "Stratum-1 GNSS NTP time server (±1ms NTP accuracy, >10,000 req/s) for isolated air-gapped CCTV networks",
      "Powered via IEEE 802.3af PoE (PD) on 10/100Base-TX RJ45 or redundant 11-27VDC terminal input (5W max)",
      "-20°C to +70°C hardened DIN-rail / wall-mount housing (3.46\" depth, 0.99 lbs)"
    ],
    "datasheetPath": "Datasheets/Network/AMG/AMG810 Series Datasheet D35159-01.pdf",
    "image": "assets/images/products/amg-816-1f-rp-ad.webp",
    "maxPowerWatts": 5,
    "compatibleAccessories": [
      "AMGANT-G1-ODA5-4",
      "AMGANT-G1-ODA2.5",
      "AMGMNT-ANT-01"
    ]
  },
  {
    "id": "amg-fib-3cc-s1a",
    "sku": "AMGFIB-3CC-S1A",
    "depthInches": 3.9,
    "weightLbs": 0.55,
    "model": "AMG FIB-3CC 3-Channel Contact Closure over Fiber Multiplexer Pair",
    "name": "AMG AMGFIB-3CC-S1A 3-Channel Relay Contact Closure over Single-Mode Fiber",
    "vendor": "AMG",
    "category": "media_converter",
    "type": "media_converter",
    "mounting": "DIN-Rail / Wall",
    "msrp": 340,
    "baseWatts": 2.5,
    "powerWatts": 2.5,
    "description": "Industrial DIN-rail 3-channel bi-directional dry contact closure / alarm relay fiber optic transceiver (2 forward, 1 reverse).",
    "keyFeatures": [
      "3x Contact Closure / Relay channels over 1 fiber (up to 20km SMF or 2km MMF)",
      "Ideal for perimeter gate triggers, fence intrusion alarms, and fire relay links",
      "-40°C to +75°C industrial DIN-rail housing"
    ],
    "datasheetPath": "Datasheets/Network/AMG/AMGFIB-3CC Series Datasheet D31075-02.pdf",
    "image": "assets/images/products/amg-140-1gr.webp",
    "psuSku": "AMGPSU-I12-P24",
    "compatibleAccessories": [
      "AMGPSU-I12-P24",
      "AMG2035"
    ]
  },
  {
    "id": "amg-fib-1sd-3cc-s1a",
    "sku": "AMGFIB-1SD-3CC-S1A",
    "depthInches": 3.9,
    "weightLbs": 0.55,
    "model": "AMG FIB-1SD-3CC 1-Ch RS422/485 Serial + 3-Ch Contact Closure over Fiber",
    "name": "AMG AMGFIB-1SD-3CC-S1A 1-Ch Serial Data + 3-Ch Contact Closure Fiber Transceiver",
    "vendor": "AMG",
    "category": "media_converter",
    "type": "media_converter",
    "mounting": "DIN-Rail / Wall",
    "msrp": 390,
    "baseWatts": 3,
    "powerWatts": 3,
    "description": "Industrial DIN-rail fiber transceiver transporting 1x RS422/RS485 serial data channel (OSDP / PTZ / PLC) and 3x contact closure channels over fiber.",
    "keyFeatures": [
      "1x RS422/RS485 (2-wire or 4-wire) serial channel + 3x Contact Closure relay channels",
      "Transmits OSDP reader or PLC telemetry plus gate relays up to 20km over single-mode fiber",
      "-40°C to +75°C hardened industrial operation"
    ],
    "datasheetPath": "Datasheets/Network/AMG/AMGFIB-1SD-3CC Series Datasheet D31076-02.pdf",
    "image": "assets/images/products/amg-140-1gr.webp",
    "psuSku": "AMGPSU-I12-P24",
    "compatibleAccessories": [
      "AMGPSU-I12-P24",
      "AMG2035"
    ]
  },
  {
    "id": "amg-fib-1vt-s1a",
    "sku": "AMGFIB-1VT-S1A",
    "depthInches": 3.9,
    "weightLbs": 0.55,
    "model": "AMG FIB-1V 1-Channel HD-CVI/TVI/AHD/CVBS Video over Fiber Transceiver",
    "name": "AMG AMGFIB-1VT-S1A 1-Channel Uncompressed SD/HD Video over Fiber Transmitter",
    "vendor": "AMG",
    "category": "media_converter",
    "type": "media_converter",
    "mounting": "DIN-Rail / Wall",
    "msrp": 295,
    "baseWatts": 3,
    "powerWatts": 3,
    "description": "Industrial 1-channel digital uncompressed CVBS/HD-CVI/TVI/AHD video over optical fiber transceiver.",
    "keyFeatures": [
      "Supports PAL/NTSC CVBS and 720p/1080p CVI/TVI/AHD coax cameras over fiber",
      "-40°C to +75°C compact DIN-rail / wall-mount enclosure"
    ],
    "datasheetPath": "Datasheets/Network/AMG/AMGFIB-1V Series Datasheet D31077-02.pdf",
    "image": "assets/images/products/amg-140-1gr.webp",
    "psuSku": "AMGPSU-I12-P24",
    "compatibleAccessories": [
      "AMGPSU-I12-P24",
      "AMG2035"
    ]
  },
  {
    "id": "amg-fib-1vt-3cc-s1a",
    "sku": "AMGFIB-1VT-3CC-S1A",
    "depthInches": 3.9,
    "weightLbs": 0.58,
    "model": "AMG FIB-1V-3CC 1-Ch Video + 3-Ch Contact Closure over Fiber",
    "name": "AMG AMGFIB-1VT-3CC-S1A 1-Ch HD Video + 3-Ch Contact Closure Fiber Transceiver",
    "vendor": "AMG",
    "category": "media_converter",
    "type": "media_converter",
    "mounting": "DIN-Rail / Wall",
    "msrp": 365,
    "baseWatts": 3,
    "powerWatts": 3,
    "description": "Industrial 1-channel SD/HD video + 3-channel contact closure relay fiber optic transceiver.",
    "keyFeatures": [
      "1x BNC SD/HD video channel + 3x Contact Closure channels over 1 fiber",
      "-40°C to +75°C industrial DIN-rail enclosure"
    ],
    "datasheetPath": "Datasheets/Network/AMG/AMGFIB-1V-3CC[-D] Series Datasheet D31078-02.pdf",
    "image": "assets/images/products/amg-140-1gr.webp",
    "psuSku": "AMGPSU-I12-P24",
    "compatibleAccessories": [
      "AMGPSU-I12-P24",
      "AMG2035"
    ]
  },
  {
    "id": "amg-fib-1vt-1sd-3cc-s1a",
    "sku": "AMGFIB-1VT-1SD-3CC-S1A",
    "depthInches": 3.9,
    "weightLbs": 0.6,
    "model": "AMG FIB-1V-1SD-3CC 1-Ch Video + 1-Ch Serial + 3-Ch Contact over Fiber",
    "name": "AMG AMGFIB-1VT-1SD-3CC-S1A 1-Ch Video + Serial Data + 3-Ch Contact Fiber Unit",
    "vendor": "AMG",
    "category": "media_converter",
    "type": "media_converter",
    "mounting": "DIN-Rail / Wall",
    "msrp": 420,
    "baseWatts": 3.5,
    "powerWatts": 3.5,
    "description": "Industrial 1-channel SD/HD video + 1-channel RS422/485 PTZ serial + 3-channel contact closure fiber optic transceiver.",
    "keyFeatures": [
      "1x BNC Video + 1x RS422/485 Serial + 3x Contact Closure channels over 1 fiber",
      "-40°C to +75°C industrial DIN-rail enclosure"
    ],
    "datasheetPath": "Datasheets/Network/AMG/AMGFIB-1V-1SD-3CC Series Datasheet D31079-02.pdf",
    "image": "assets/images/products/amg-140-1gr.webp",
    "psuSku": "AMGPSU-I12-P24",
    "compatibleAccessories": [
      "AMGPSU-I12-P24",
      "AMG2035"
    ]
  },
  {
    "id": "amg-fib-2vt-s1a",
    "sku": "AMGFIB-2VT-S1A",
    "depthInches": 3.9,
    "weightLbs": 0.6,
    "model": "AMG FIB-2V 2-Channel SD/HD Video over Fiber Transceiver",
    "name": "AMG AMGFIB-2VT-S1A 2-Channel Uncompressed SD/HD Video over Fiber Unit",
    "vendor": "AMG",
    "category": "media_converter",
    "type": "media_converter",
    "mounting": "DIN-Rail / Wall",
    "msrp": 395,
    "baseWatts": 3.5,
    "powerWatts": 3.5,
    "description": "Industrial 2-channel digital uncompressed SD/HD video over single fiber transceiver.",
    "keyFeatures": [
      "2x BNC SD/HD video channels over a single optical fiber",
      "-40°C to +75°C industrial DIN-rail enclosure"
    ],
    "datasheetPath": "Datasheets/Network/AMG/AMGFIB-2V Series Datasheet D31080-02.pdf",
    "image": "assets/images/products/amg-140-1gr.webp",
    "psuSku": "AMGPSU-I12-P24",
    "compatibleAccessories": [
      "AMGPSU-I12-P24",
      "AMG2035"
    ]
  },
  {
    "id": "amg-fib-2vt-3cc-s1a",
    "sku": "AMGFIB-2VT-3CC-S1A",
    "depthInches": 3.9,
    "weightLbs": 0.62,
    "model": "AMG FIB-2V-3CC 2-Ch Video + 3-Ch Contact Closure over Fiber",
    "name": "AMG AMGFIB-2VT-3CC-S1A 2-Ch SD/HD Video + 3-Ch Contact Closure Fiber Unit",
    "vendor": "AMG",
    "category": "media_converter",
    "type": "media_converter",
    "mounting": "DIN-Rail / Wall",
    "msrp": 450,
    "baseWatts": 4,
    "powerWatts": 4,
    "description": "Industrial 2-channel SD/HD video + 3-channel contact closure relay fiber optic transceiver.",
    "keyFeatures": [
      "2x BNC SD/HD Video + 3x Contact Closure relay channels over 1 fiber",
      "-40°C to +75°C industrial DIN-rail enclosure"
    ],
    "datasheetPath": "Datasheets/Network/AMG/AMGFIB-2V-3CC[-D] Series Datasheet D31081-02.pdf",
    "image": "assets/images/products/amg-140-1gr.webp",
    "psuSku": "AMGPSU-I12-P24",
    "compatibleAccessories": [
      "AMGPSU-I12-P24",
      "AMG2035"
    ]
  },
  {
    "id": "amg-fib-2vt-1sd-3cc-s1a",
    "sku": "AMGFIB-2VT-1SD-3CC-S1A",
    "depthInches": 3.9,
    "weightLbs": 0.65,
    "model": "AMG FIB-2V-1SD-3CC 2-Ch Video + 1-Ch Serial + 3-Ch Contact over Fiber",
    "name": "AMG AMGFIB-2VT-1SD-3CC-S1A 2-Ch Video + Serial + 3-Ch Contact Fiber Unit",
    "vendor": "AMG",
    "category": "media_converter",
    "type": "media_converter",
    "mounting": "DIN-Rail / Wall",
    "msrp": 495,
    "baseWatts": 4,
    "powerWatts": 4,
    "description": "Industrial 2-channel SD/HD video + 1-channel RS422/485 serial + 3-channel contact closure fiber transceiver.",
    "keyFeatures": [
      "2x BNC Video + 1x RS422/485 Serial + 3x Contact Closure channels over 1 fiber",
      "-40°C to +75°C industrial DIN-rail enclosure"
    ],
    "datasheetPath": "Datasheets/Network/AMG/AMGFIB-2V-1SD-3CC Series Datasheet D31082-02.pdf",
    "image": "assets/images/products/amg-140-1gr.webp",
    "psuSku": "AMGPSU-I12-P24",
    "compatibleAccessories": [
      "AMGPSU-I12-P24",
      "AMG2035"
    ]
  },
  {
    "id": "amg-5122",
    "sku": "AMG5122",
    "depthInches": 7.48,
    "weightLbs": 1.54,
    "model": "AMG 5122 Industrial Dual-Channel 3G-SDI Video + RS485 Serial Fiber Converter",
    "name": "AMG 5122 Dual-Channel 3G-SDI / HD-SDI 1080p60 Video + Serial Fiber Converter",
    "vendor": "AMG",
    "category": "media_converter",
    "type": "media_converter",
    "mounting": "DIN-Rail / Wall",
    "msrp": 590,
    "baseWatts": 4,
    "powerWatts": 4,
    "description": "12-channel CWDM digital video + RS422 PTZ data fiber transmission system over a single simplex LC singlemode fiber up to 40 km (-40°C to +74°C).",
    "keyFeatures": [
      "12 uncompressed video channels + RS422 data over 1x LC simplex CWDM singlemode fiber (up to 40 km)",
      "4W max power consumption (-40°C to +74°C hardened housing)"
    ],
    "datasheetPath": "Datasheets/Network/AMG/AMG5122 Datasheet D35084-00.pdf",
    "image": "assets/images/products/amg-140-1gr.webp",
    "psuSku": "AMGPSU-I12-P24",
    "compatibleAccessories": [
      "AMGPSU-I12-P24",
      "AMG2015-DR"
    ]
  },
  {
    "id": "amg-4600",
    "sku": "AMG4600",
    "depthInches": 6.69,
    "weightLbs": 1.8,
    "model": "AMG 4600/4700 Resilient Ring Multi-Channel Video, Data & Audio Multiplexer",
    "name": "AMG 4600/4700 Series Industrial Drop-and-Insert Fiber Ring Multiplexer",
    "vendor": "AMG",
    "category": "media_converter",
    "type": "media_converter",
    "mounting": "Surface / 3U Rack (AMG2015)",
    "msrp": 1450,
    "baseWatts": 9,
    "powerWatts": 9,
    "description": "Industrial drop-and-insert dual-fiber ring optical transmission system for multi-channel video, serial data, and audio.",
    "keyFeatures": [
      "Self-healing optical ring topology for highway ITS and rail corridors",
      "Compatible with AMG2015 3U rack chassis or standalone wall mount"
    ],
    "datasheetPath": "Datasheets/Network/AMG/AMG4000 datasheet D14392.pdf",
    "image": "assets/images/products/amg-250r-1g-1s.webp",
    "psuSku": "AMGPSU-I12-P24",
    "compatibleAccessories": [
      "AMGPSU-I12-P24",
      "AMG2015-DR"
    ]
  },
  {
    "id": "amg-5400",
    "sku": "AMG5400",
    "depthInches": 6.77,
    "weightLbs": 1.1,
    "model": "AMG 5400/5500 Multi-Channel Video + Bi-Directional Data Fiber Transceiver",
    "name": "AMG 5400/5500 Series 1/2-Ch Video + Data Optical Transmission System",
    "vendor": "AMG",
    "category": "media_converter",
    "type": "media_converter",
    "mounting": "Standalone / 3U Rack (AMG2015)",
    "msrp": 480,
    "baseWatts": 3,
    "powerWatts": 3,
    "description": "Point-to-point multimode (AMG5400) and singlemode (AMG5500) video and data optical transmission system.",
    "keyFeatures": [
      "Uncompressed digital video + RS232/422/485 PTZ telemetry over single fiber",
      "Available as mini standalone units or 7HP rack cards for AMG2015"
    ],
    "datasheetPath": "Datasheets/Network/AMG/AMG5400  AMG5500 data sheet (D17359).pdf",
    "image": "assets/images/products/amg-250r-1g-1s.webp",
    "psuSku": "AMGPSU-I12-P24",
    "compatibleAccessories": [
      "AMGPSU-I12-P24",
      "AMG2015-DR"
    ]
  },
  {
    "id": "amg-5600",
    "sku": "AMG5600",
    "depthInches": 6.77,
    "weightLbs": 1.1,
    "model": "AMG 5600/5700 1-to-4 Channel Video over Fiber Transmission System",
    "name": "AMG 5600/5700 Series Uncompressed Multi-Channel Video Fiber Transceiver",
    "vendor": "AMG",
    "category": "media_converter",
    "type": "media_converter",
    "mounting": "Standalone / 3U Rack (AMG2015)",
    "msrp": 460,
    "baseWatts": 3,
    "powerWatts": 3,
    "description": "Uncompressed 1, 2, or 4-channel digital video over multimode (AMG5600) or singlemode (AMG5700) optical fiber.",
    "keyFeatures": [
      "Full-bandwidth uncompressed 8-bit PCM digital video transmission",
      "Compatible with AMG2015 3U rack chassis"
    ],
    "datasheetPath": "Datasheets/Network/AMG/ANG5600 5700 Datasheet D14475.pdf",
    "image": "assets/images/products/amg-250r-1g-1s.webp",
    "psuSku": "AMGPSU-I12-P24",
    "compatibleAccessories": [
      "AMGPSU-I12-P24",
      "AMG2015-DR"
    ]
  },
  {
    "id": "amg-5800",
    "sku": "AMG5800",
    "depthInches": 6.77,
    "weightLbs": 1.1,
    "model": "AMG 5800 Industrial 1-Ch Video + 100Mbps Ethernet + 2x Data + 4x Alarm Fiber Transceiver",
    "name": "AMG 5800 1-Ch Video + Fast Ethernet + Data/Alarm Fiber System",
    "vendor": "AMG",
    "category": "media_converter",
    "type": "media_converter",
    "mounting": "Standalone / 3U Rack (AMG2015)",
    "msrp": 980,
    "baseWatts": 3,
    "powerWatts": 3,
    "description": "Industrial hybrid optical transmission system multiplexing 1x uncompressed analog video channel, 100Mbps Fast Ethernet, 2x serial data channels, and 4x contact-closure alarms over fiber (-40°C to +74°C).",
    "keyFeatures": [
      "1x composite video + 100Mbps Ethernet + 2x data + 4x bi-directional alarm channels over fiber",
      "-40°C to +74°C industrial standalone or AMG2015 3U rack-card architecture (3W max)"
    ],
    "datasheetPath": "Datasheets/Network/AMG/AMG5800 datasheet D22158.pdf",
    "image": "assets/images/products/amg-250r-1g-1s.webp",
    "psuSku": "AMGPSU-I12-P24",
    "compatibleAccessories": [
      "AMGPSU-I12-P24",
      "AMG2015-DR"
    ]
  },
  {
    "id": "amg-5900",
    "sku": "AMG5900",
    "depthInches": 6.77,
    "weightLbs": 1.1,
    "model": "AMG 5900 Industrial 1-Ch Video + 100Mbps Ethernet + 4x Data + 8x Alarm Fiber Transceiver",
    "name": "AMG 5900 1-Ch Video + Fast Ethernet + 4x Data / 8x Alarm Fiber System",
    "vendor": "AMG",
    "category": "media_converter",
    "type": "media_converter",
    "mounting": "Standalone / 3U Rack (AMG2015)",
    "msrp": 1090,
    "baseWatts": 3,
    "powerWatts": 3,
    "description": "Industrial hybrid optical transmission system combining 1x uncompressed analog video channel, 100Mbps Fast Ethernet, 4x serial data channels, and 8x contact-closure alarms over fiber (-40°C to +74°C).",
    "keyFeatures": [
      "1x composite video + 100Mbps Ethernet + 4x data + 8x alarm channels over single/dual fiber",
      "-40°C to +74°C hardened ITS & highway perimeter transceiver (3W max)"
    ],
    "datasheetPath": "Datasheets/Network/AMG/AMG5900 datasheet D22014.pdf",
    "image": "assets/images/products/amg-250r-1g-1s.webp",
    "psuSku": "AMGPSU-I12-P24",
    "compatibleAccessories": [
      "AMGPSU-I12-P24",
      "AMG2015-DR"
    ]
  },
  {
    "id": "amg-6100",
    "sku": "AMG6100",
    "depthInches": 6.5,
    "weightLbs": 1.8,
    "model": "AMG 6100 Singlemode Drop-and-Insert Multi-Channel Video & Data Ring System",
    "name": "AMG 6100 Series Single-Fiber Drop-and-Insert Video & Data Ring Multiplexer",
    "vendor": "AMG",
    "category": "media_converter",
    "type": "media_converter",
    "mounting": "Standalone / 3U Rack (AMG2015)",
    "msrp": 1390,
    "baseWatts": 10,
    "powerWatts": 10,
    "description": "Multi-channel drop-and-insert video and low-speed data transmission system over resilient singlemode fiber.",
    "keyFeatures": [
      "Drop-and-insert optical ring architecture (-15°C to +70°C)",
      "Compatible with AMG2015 3U rack chassis"
    ],
    "datasheetPath": "Datasheets/Network/AMG/AMG6100 datasheet D18098.pdf",
    "image": "assets/images/products/amg-250r-1g-1s.webp",
    "psuSku": "AMGPSU-I12-P24",
    "compatibleAccessories": [
      "AMGPSU-I12-P24",
      "AMG2015-DR"
    ]
  }
];

if (typeof window !== "undefined") {
  window.MEDIA_POE_DATABASE = MEDIA_POE_DATABASE;
}
if (typeof module !== "undefined") {
  module.exports = { MEDIA_POE_DATABASE };
}
