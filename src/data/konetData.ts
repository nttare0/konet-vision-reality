import mechanicalHvac from "@/assets/mechanical-hvac.jpg";
import engineeringDesign from "@/assets/engineering-design.jpg";
import electricalTech from "@/assets/electrical-tech.jpg";
import commissioning from "@/assets/commissioning.jpg";
import fireProtection from "@/assets/fire-protection.jpg";
import landscaping from "@/assets/landscaping.jpg";
import interiorRenovation from "@/assets/interior-renovation.jpg";
import miningOperations from "@/assets/mining-operations.jpg";

export const KONET_META = {
  name: "KONET",
  tagline: "Vision to Reality",
  motto: "Building Rwanda's tomorrow with purpose, precision, and pride.",
  founded: "2013",
  type: "Integrated Construction, MEP & Quarry Engineering",
  focus: "Civil Works, HVAC, Electrical, Fire Protection & Design-Build",
  address: "KK 31 Ave, Kigali – Gikondo, Rwanda",
  shortAddress: "KK 31 Ave, Kigali",
  phone: "+250 786 043 756",
  whatsappDigits: "250786043756",
  emailPrimary: "info@konet.rw",
  emailSecondary: "koneteng.tech2013@gmail.com",
  instagram: "https://www.instagram.com/konet_2013/",
  hoursWeekday: "Mon – Fri: 08:00 – 21:00",
  hoursSunday: "Sun: 09:00 – 15:00",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3987.4694796566882!2d30.073784108538426!3d-1.9661160980077905!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x19dca70073ea9041%3A0x3586048b13c36b43!2sKONET%20vision%20to%20reality!5e0!3m2!1sen!2srw!4v1755463456271!5m2!1sen!2srw",
};

export const KONET_STATS = [
  { code: "01", value: 500, suffix: "+", label: "Happy Clients" },
  { code: "02", value: 150, suffix: "+", label: "Projects Completed" },
  { code: "03", value: 99, suffix: "%", label: "Success Rate" },
  { code: "04", value: 24, suffix: "/7", label: "Support Available" },
];

export interface ElevationZone {
  id: string;
  code: string;
  title: string;
  detail: string;
  /** Normalized percentages inside the hero elevation SVG box */
  xPct: number;
  yPct: number;
  wPct: number;
  hPct: number;
  cardSide: "left" | "right";
}

export const HERO_ELEVATION_ZONES: ElevationZone[] = [
  {
    id: "zone-str",
    code: "KNT // STR-01",
    title: "Structural & Civil Engineering",
    detail: "Reinforced concrete frames, grading, roads, and site foundations engineered to Rwandan seismic and load codes.",
    xPct: 22,
    yPct: 24,
    wPct: 24,
    hPct: 30,
    cardSide: "left",
  },
  {
    id: "zone-mep",
    code: "KNT // MEP-02",
    title: "Mechanical HVAC & Plumbing",
    detail: "Chilled water, duct routing, pressure-tested risers, and clean drainage balanced before wall closure.",
    xPct: 50,
    yPct: 22,
    wPct: 24,
    hPct: 28,
    cardSide: "right",
  },
  {
    id: "zone-elc",
    code: "KNT // ELC-03",
    title: "Electrical + Smart Technology",
    detail: "Power distribution panels, low-voltage structured cabling, backup sync, and building automation.",
    xPct: 26,
    yPct: 58,
    wPct: 22,
    hPct: 24,
    cardSide: "left",
  },
  {
    id: "zone-fir",
    code: "KNT // FIR-04",
    title: "Fire Protection & Commissioning",
    detail: "Addressable smoke detection, wet risers, and 100% full-system commissioning prior to occupancy.",
    xPct: 54,
    yPct: 56,
    wPct: 22,
    hPct: 26,
    cardSide: "right",
  },
];

export const CHALLENGES = [
  {
    code: "01",
    tag: "FRAGMENTED",
    title: "Too many disconnected crews",
    description:
      "Separate civil, MEP, and finishing subcontractors slow handoffs down and leave coordination gaps between trades.",
    iconType: "split" as const,
  },
  {
    code: "02",
    tag: "SUPPLY RISK",
    title: "Aggregate delays stall schedules",
    description:
      "Relying on external quarry suppliers creates bottlenecks when stone, sand, or structural materials run short mid-pour.",
    iconType: "layers" as const,
  },
  {
    code: "03",
    tag: "UNCHECKED",
    title: "Code and MEP clashes surface late",
    description:
      "Duct clearances, riser slopes, and fire-safety paths cost ten times more to fix after concrete is already cast.",
    iconType: "alert" as const,
  },
  {
    code: "04",
    tag: "UNVERIFIED",
    title: "Buildings handed over untested",
    description:
      "Without formal commissioning, HVAC balance, electrical load, and pump pressure fail when occupants move in.",
    iconType: "clock" as const,
  },
];

export interface FloorPlanNode {
  id: string;
  marker: string;
  clause: string;
  title: string;
  summary: string;
  metric: string;
  x: number;
  y: number;
  routePath: string;
}

export const FLOOR_PLAN_NODES: FloorPlanNode[] = [
  {
    id: "fp-01",
    marker: "01",
    clause: "KNT-SPEC // MEP-104",
    title: "HVAC Duct & Ceiling Clearance",
    summary:
      "Supply and return plenums sized for quiet airflow with coordinated structural beam penetrations before slab casting.",
    metric: "100% clash-checked prior to pour",
    x: 215,
    y: 165,
    routePath: "M 215 165 L 360 165 L 360 285 L 555 285",
  },
  {
    id: "fp-02",
    marker: "02",
    clause: "KNT-SPEC // FIR-208",
    title: "Egress Path & Fire Protection",
    summary:
      "Pressurized stairwells, sprinkler coverage zones, and unobstructed exit travel routes verified against safety codes.",
    metric: "Under 22m max egress travel",
    x: 495,
    y: 150,
    routePath: "M 495 150 L 495 285 L 620 285 L 620 355",
  },
  {
    id: "fp-03",
    marker: "03",
    clause: "KNT-SPEC // ELC-312",
    title: "Main Switchgear & Smart Grid",
    summary:
      "Dedicated technical shaft carrying high-voltage feeders, standby generator transfer, and fiber backbone risers.",
    metric: "99% uptime tested on handover",
    x: 345,
    y: 290,
    routePath: "M 345 290 L 345 350 L 185 350 L 185 250",
  },
];

export interface KonetService {
  code: string;
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  image: string;
  features: string[];
  deliverable: string;
}

export const KONET_SERVICES: KonetService[] = [
  {
    code: "01",
    slug: "mechanical-hvac",
    title: "Mechanical HVAC and Plumbing",
    shortTitle: "HVAC & Plumbing",
    description:
      "Complete heating, ventilation, air conditioning, and pressurized plumbing infrastructure for residential and commercial buildings.",
    image: mechanicalHvac,
    features: [
      "HVAC System Design & Installation",
      "Water Supply & Drainage Risers",
      "Mechanical Ventilation Systems",
      "Preventive Maintenance Contracts",
    ],
    deliverable: "Balanced airflow & pressure-tested piping",
  },
  {
    code: "02",
    slug: "engineering-design",
    title: "Engineering and Design",
    shortTitle: "Engineering & Design",
    description:
      "Structural engineering, architectural documentation, and constructability planning built for Rwandan terrain and codes.",
    image: engineeringDesign,
    features: [
      "Structural Engineering & Calculations",
      "Architectural Floor Plans & Elevations",
      "Construction Scheduling & BOQ",
      "Permit-Ready Technical Drawings",
    ],
    deliverable: "Stamped drawings & build-ready schedules",
  },
  {
    code: "03",
    slug: "electrical-tech",
    title: "Electrical + Technology",
    shortTitle: "Electrical + Tech",
    description:
      "Commercial and residential electrical distribution paired with structured networking, access control, and smart building automation.",
    image: electricalTech,
    features: [
      "MV/LV Distribution & Wiring",
      "Smart Building Automation",
      "Structured Fiber & Data Networks",
      "Solar & Backup Power Integration",
    ],
    deliverable: "Load-tested panels & smart infrastructure",
  },
  {
    code: "04",
    slug: "commissioning",
    title: "Commissioning Services",
    shortTitle: "Commissioning",
    description:
      "Independent system testing, performance verification, and full documentation before keys change hands.",
    image: commissioning,
    features: [
      "Full MEP System Load Testing",
      "Thermal & Airflow Verification",
      "As-Built Quality Audits",
      "O&M Manuals & Handover Logs",
    ],
    deliverable: "Signed functional performance certificates",
  },
  {
    code: "05",
    slug: "fire-protection",
    title: "Fire Protection",
    shortTitle: "Fire Protection",
    description:
      "Integrated detection, suppression, and life-safety systems engineered to protect occupants and commercial assets.",
    image: fireProtection,
    features: [
      "Addressable Fire Alarm Panels",
      "Automatic Sprinkler & Hydrant Lines",
      "Smoke Extraction & Pressurization",
      "Emergency Egress & Signage Plans",
    ],
    deliverable: "Code-compliant suppression & alarm sign-off",
  },
  {
    code: "06",
    slug: "landscaping",
    title: "Landscaping",
    shortTitle: "Landscaping",
    description:
      "Sustainable site grading, stormwater drainage, hardscaping, and exterior lighting tailored to each site's topography.",
    image: landscaping,
    features: [
      "Site Grading & Drainage Design",
      "Automated Irrigation Networks",
      "Architectural Exterior Lighting",
      "Ongoing Grounds Care",
    ],
    deliverable: "Erosion-safe grounds & planted exteriors",
  },
  {
    code: "07",
    slug: "interior-renovation",
    title: "Interior Design Renovation & Remodeling",
    shortTitle: "Interior Remodeling",
    description:
      "Turnkey interior fit-outs, structural remodeling, custom joinery, and acoustic finishes for offices, hospitality, and homes.",
    image: interiorRenovation,
    features: [
      "Spatial Reconfiguration & Partitions",
      "Commercial & Residential Fit-Outs",
      "Kitchen, Bath & Custom Millwork",
      "Lighting & Surface Finishes",
    ],
    deliverable: "Turnkey furnished spaces ready to occupy",
  },
  {
    code: "08",
    slug: "mining-operations",
    title: "Mining & Quarry Operations",
    shortTitle: "Mining & Quarry",
    description:
      "Local quarry extraction and graded aggregate supply ensuring consistent concrete and road-base material right from our own sites.",
    image: miningOperations,
    features: [
      "In-House Quarry Aggregate Supply",
      "Crushed Stone & Graded Sand",
      "Heavy Earthmoving & Excavation",
      "Reclamation & Environmental Compliance",
    ],
    deliverable: "Direct site-to-site aggregate delivery",
  },
];

export const WORKFLOW_STAGES = [
  {
    step: "01",
    name: "Survey",
    headline: "Measure the terrain, soil, and scope first",
    detail:
      "Our engineers audit site topography, utility tie-ins, structural constraints, and quarry logistics before a single drawing is issued.",
    output: "Geotechnical & site feasibility brief",
  },
  {
    step: "02",
    name: "Design",
    headline: "Coordinate architecture, structure, and MEP together",
    detail:
      "Structural frames, HVAC ducts, electrical risers, and fire-safety paths are drafted on one coordinated specification.",
    output: "Clash-free construction drawings & BOQ",
  },
  {
    step: "03",
    name: "Build",
    headline: "Execute civil works with in-house quarry supply",
    detail:
      "Own-source aggregates, dedicated field crews, and daily site supervision keep concrete pours, framing, and rough-ins on schedule.",
    output: "Verified milestone inspections",
  },
  {
    step: "04",
    name: "Commission",
    headline: "Test every circuit, valve, and alarm before handover",
    detail:
      "Independent commissioning verifies HVAC balance, electrical safety, fire response, and finishes before keys are delivered.",
    output: "As-built dossier & 24/7 support",
  },
];

export const SECTORS = [
  {
    code: "01",
    title: "Residential Developers",
    description: "Custom homes and multi-unit residences delivered from excavation through interior finishing.",
  },
  {
    code: "02",
    title: "Commercial Towers",
    description: "Office complexes and retail hubs with coordinated HVAC, power, data, and fire systems.",
  },
  {
    code: "03",
    title: "Public Infrastructure",
    description: "Roads, drainage networks, bridges, and utility lines built to strengthen Rwandan communities.",
  },
  {
    code: "04",
    title: "Industrial Facilities",
    description: "Warehouses, plants, and heavy-load slabs backed by high-capacity MEP and power supply.",
  },
  {
    code: "05",
    title: "Hospitality & Retail",
    description: "Hotels, dining venues, and showrooms remodeled with custom millwork and acoustic finishes.",
  },
  {
    code: "06",
    title: "Property Owners",
    description: "Targeted renovations, retrofits, and 24/7 preventive maintenance that extend asset life.",
  },
  {
    code: "07",
    title: "Quarry & Civil Buyers",
    description: "Direct graded aggregate, stone, and earthmoving equipment from our local quarry operations.",
  },
  {
    code: "08",
    title: "Institutional Campuses",
    description: "Schools, clinics, and civic buildings delivered with full commissioning and landscape works.",
  },
];

export const RWANDA_LOCATIONS = [
  { code: "01", province: "Kigali City", cities: ["Kigali", "Gikondo HQ"] },
  { code: "02", province: "Eastern Province", cities: ["Rwamagana", "Nyagatare"] },
  { code: "03", province: "Southern Province", cities: ["Huye", "Nyanza", "Muhanga"] },
  { code: "04", province: "Northern Province", cities: ["Musanze"] },
  { code: "05", province: "Western Province", cities: ["Rubavu", "Karongi", "Rusizi"] },
];

export const VISION_MISSION_VALUES = {
  vision:
    "To be Rwanda's leading integrated construction company, recognized for building sustainable infrastructure that drives national development and transforms communities for generations to come.",
  mission:
    "We deliver comprehensive construction solutions through our integrated services of civil works, materials supply, quarry operations, and landscaping, combining local expertise with international standards to build Rwanda's future while fostering economic growth, environmental sustainability, and community development.",
  values: [
    { name: "EXCELLENCE", desc: "Pursuing high technical standards across every pour, weld, and finished room." },
    { name: "INTEGRITY", desc: "Clear budgets, honest schedules, and accountable site supervision." },
    { name: "INNOVATION", desc: "Pairing modern engineering and MEP automation with skilled local craft." },
    { name: "COMMUNITY", desc: "Investing in Rwandan jobs, training, and durable civic infrastructure." },
    { name: "SUSTAINABILITY", desc: "Responsible quarry extraction, site drainage, and resource stewardship." },
    { name: "COLLABORATION", desc: "Civil, architectural, and MEP teams operating under one unified plan." },
  ],
};
