export interface WalkthroughStation {
  id: string;
  step: string;
  title: string;
  sector: string;
  locationLabel: string;
  image: string;
  hazardSummary: string;
  hotspotPos: { x: number; y: number };
  secondaryHotspot: { x: number; y: number; label: string };
  heroSku: string;
  recommendedSkus: string[];
  dealerPitch: string;
}

export const WALKTHROUGH_STATIONS: WalkthroughStation[] = [
  {
    id: 'ev-stamping',
    step: '01',
    title: 'Automotive & EV Assembly Line',
    sector: 'Sheet-Metal Stamping & Chassis Fit',
    locationLabel: 'Pune · Chennai · Manesar Auto Belts',
    image: './images/hero-assembly.jpg',
    hazardSummary: 'Razor-sharp stamped alloy edges + light pressing oil + HMI touchscreen controls.',
    hotspotPos: { x: 46, y: 56 },
    secondaryHotspot: { x: 69, y: 42, label: 'Cut Level C–E Zone' },
    heroSku: 'DC 386',
    recommendedSkus: ['DC 386', 'XC810', 'XC800', 'S-TEX 376', 'DC 546', 'S-TEX 581'],
    dealerPitch: 'Fastest repeat-consumption line in India—replace itchy fiberglass cut gloves with DURACoil® & 18-gauge XC810 on a 4-Week Plant Trial.',
  },
  {
    id: 'oily-powertrain',
    step: '02',
    title: 'Oily Powertrain & Machining Floor',
    sector: 'CNC, Hydraulics & Heavy MRO',
    locationLabel: 'Hosur · Bengaluru · Jamshedpur · Sanand',
    image: './images/hero-assembly.jpg',
    hazardSummary: 'Continuous soaking in cutting oils, hydraulic fluids, grease, and sharp metal burrs.',
    hotspotPos: { x: 54, y: 52 },
    secondaryHotspot: { x: 30, y: 44, label: 'Oil-Lock Foam Palm' },
    heroSku: 'SHOWA-377',
    recommendedSkus: ['SHOWA-377', 'S-TEX 377', 'S-TEX 377SC', 'DC 577', 'SHOWA-310', 'B0500B'],
    dealerPitch: 'Instant 5-minute shop-floor demo: workers grip oil-drenched shafts effortlessly while hands stay completely dry inside full-dipped nitrile.',
  },
  {
    id: 'chemical-reactor',
    step: '03',
    title: 'Chemical Reactor & Pharma API Floor',
    sector: 'Solvents, Acids & Drum Handling',
    locationLabel: 'Dahej · Ankleshwar · Vapi · Vizag',
    image: './images/station-chemical.jpg',
    hazardSummary: 'Permeation risks from acids, caustics, and aggressive petrochemical solvents.',
    hotspotPos: { x: 48, y: 54 },
    secondaryHotspot: { x: 72, y: 38, label: 'EN ISO 374 Type A' },
    heroSku: 'CS720',
    recommendedSkus: ['CS720', '350R', '170JP', '160R', 'B0700R'],
    dealerPitch: 'Anchor revenue stream for West & Coastal Gujarat chemical distributors—backed by SHOWA ChemRest® permeation verification.',
  },
  {
    id: 'esd-cleanroom-ebt',
    step: '04',
    title: 'Pharma Cleanroom, ESD & ESG Plants',
    sector: 'Biodegradable Single-Use & Electronics EMS',
    locationLabel: 'Hyderabad · Baddi · Noida · Sriperumbudur',
    image: './images/ebt-hero.jpg',
    hazardSummary: 'ESD static damage to EV/mobile PCBs, sterile splash risk, and corporate landfill-waste mandates.',
    hotspotPos: { x: 50, y: 50 },
    secondaryHotspot: { x: 68, y: 65, label: '82% Biodegraded · 386d' },
    heroSku: 'EBT-6110',
    recommendedSkus: ['EBT-6110', 'EBT-7500', 'EBT-7545', 'EBT-7565', 'AP800', 'A0160', 'A0170', 'E0100'],
    dealerPitch: 'Unbeatable ESG door-opener for MNC pharma & EMS plants—only SHOWA delivers EBT® biodegradable nitrile + EN 16350 ESD in one catalog.',
  },
  {
    id: 'cold-waterproof',
    step: '05',
    title: 'Cold-Chain, Wet Washdown & Glass Lines',
    sector: 'Sub-Zero Logistics & Humid Plant Floors',
    locationLabel: 'Kochi · Mumbai Ports · Pan-India Cold Chain',
    image: './images/station-cold.jpg',
    hazardSummary: 'Freezing sub-zero surfaces, continuous washdown water, and sweat-soaked gloves causing slip hazards.',
    hotspotPos: { x: 42, y: 52 },
    secondaryHotspot: { x: 66, y: 40, label: 'TEMRES® Vapor Vent' },
    heroSku: 'SHOWA-282',
    recommendedSkus: ['SHOWA-282', 'SHOWA-406', 'SHOWA-306', 'DC 346', 'S-TEX KV3'],
    dealerPitch: 'High-margin niche category with almost zero local competition—TEMRES® 282 sells itself the moment a cold-room manager feels the weight and flexibility.',
  },
];

export interface IndiaTerritory {
  id: string;
  city: string;
  region: string;
  coords: { x: number; y: number }; // % on stylized India SVG
  status: 'Priority Open' | 'Open Dealership' | 'Strategic Hub';
  corridors: string;
  topSectors: string[];
  heroSkus: string[];
}

export const INDIA_TERRITORIES: IndiaTerritory[] = [
  {
    id: 'ncr',
    city: 'Delhi NCR / Manesar',
    region: 'North India',
    coords: { x: 40, y: 27 },
    status: 'Priority Open',
    corridors: 'Gurugram · Manesar · Noida · Baddi · Faridabad',
    topSectors: ['Automotive & EV OEMs', 'Electronics EMS', 'Pharma (Baddi)'],
    heroSkus: ['DC 386', 'XC810', 'AP800', 'EBT-6110'],
  },
  {
    id: 'gujarat',
    city: 'Ahmedabad / Dahej',
    region: 'West India',
    coords: { x: 25, y: 45 },
    status: 'Priority Open',
    corridors: 'Dahej · Ankleshwar · Vapi · Sanand · Vadodara',
    topSectors: ['Chemicals & Petrochem', 'Pharma API', 'Auto (Sanand)'],
    heroSkus: ['CS720', '350R', '170JP', 'EBT-7545'],
  },
  {
    id: 'mumbai-pune',
    city: 'Mumbai / Pune',
    region: 'West India (Glide HQ)',
    coords: { x: 30, y: 58 },
    status: 'Strategic Hub',
    corridors: 'Chakan · Pimpri-Chinchwad · Navi Mumbai · Nashik',
    topSectors: ['Auto & EV Tier-1', 'Precision Engineering', 'Pharma & Cold Chain'],
    heroSkus: ['S-TEX 377', 'DC 386', 'SHOWA-377', 'SHOWA-282'],
  },
  {
    id: 'hyderabad',
    city: 'Hyderabad / Vizag',
    region: 'South-Central',
    coords: { x: 47, y: 63 },
    status: 'Priority Open',
    corridors: 'Genome Valley · Jeedimetla · Pharma City · Vizag',
    topSectors: ['Pharma & Biotech', 'Cleanroom Labs', 'Chemical Ports'],
    heroSkus: ['EBT-6110', 'EBT-7500', 'E0100', 'CS720'],
  },
  {
    id: 'chennai-blr',
    city: 'Chennai / Bengaluru',
    region: 'South India',
    coords: { x: 46, y: 78 },
    status: 'Open Dealership',
    corridors: 'Sriperumbudur · Oragadam · Hosur · Peenya',
    topSectors: ['Auto & EV Manufacturing', 'EMS / Mobile Assembly', 'Aerospace'],
    heroSkus: ['XC810', 'A0170', 'S-TEX 376', 'B0500B'],
  },
  {
    id: 'east',
    city: 'Kolkata / Jamshedpur',
    region: 'East India',
    coords: { x: 67, y: 47 },
    status: 'Open Dealership',
    corridors: 'Jamshedpur · Haldia · Bhubaneswar · Raipur',
    topSectors: ['Steel & Heavy Fabrication', 'Mining & Infra', 'Petrochemical'],
    heroSkus: ['S-TEX KV3', 'S-TEX 581', 'S-TEX 377SC', 'SHOWA-310'],
  },
];
