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
  motto: "Civil works, MEP, quarry supply, and design-build across Rwanda.",
  founded: "2013",
  address: "KK 31 Ave, Kigali – Gikondo, Rwanda",
  shortAddress: "KK 31 Ave, Kigali",
  phone: "+250 786 043 756",
  whatsappDigits: "250786043756",
  emailPrimary: "info@konet.rw",
  instagram: "https://www.instagram.com/konet_2013/",
  hoursWeekday: "Mon–Fri 08:00–21:00",
  hoursSunday: "Sun 09:00–15:00",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3987.4694796566882!2d30.073784108538426!3d-1.9661160980077905!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x19dca70073ea9041%3A0x3586048b13c36b43!2sKONET%20vision%20to%20reality!5e0!3m2!1sen!2srw!4v1755463456271!5m2!1sen!2srw",
};

export const KONET_STATS = [
  { code: "01", value: 500, suffix: "+", label: "Clients" },
  { code: "02", value: 150, suffix: "+", label: "Projects" },
  { code: "03", value: 99, suffix: "%", label: "On-Time Rate" },
  { code: "04", value: 24, suffix: "/7", label: "Support" },
];

export interface FloorPlanNode {
  id: string;
  marker: string;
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
    title: "HVAC & Ducting",
    summary: "Balanced airflow and clear slab penetrations before pour.",
    metric: "100% clash-checked",
    x: 215,
    y: 165,
    routePath: "M 215 165 L 360 165 L 360 285 L 555 285",
  },
  {
    id: "fp-02",
    marker: "02",
    title: "Fire & Egress",
    summary: "Sprinklers, pressurized stairs, and clear exit routes.",
    metric: "Under 22m exit travel",
    x: 495,
    y: 150,
    routePath: "M 495 150 L 495 285 L 620 285 L 620 355",
  },
  {
    id: "fp-03",
    marker: "03",
    title: "Power & Data",
    summary: "Main switchgear, backup power, and fiber risers.",
    metric: "99% tested uptime",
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
}

export const KONET_SERVICES: KonetService[] = [
  {
    code: "01",
    slug: "mechanical-hvac",
    title: "HVAC & Plumbing",
    shortTitle: "HVAC & Plumbing",
    description: "Heating, cooling, ventilation, and pressurized plumbing.",
    image: mechanicalHvac,
    features: [
      "HVAC design & install",
      "Water & drainage risers",
      "Ventilation systems",
      "Preventive maintenance",
    ],
  },
  {
    code: "02",
    slug: "engineering-design",
    title: "Engineering & Design",
    shortTitle: "Engineering & Design",
    description: "Structural calculations, floor plans, and permit drawings.",
    image: engineeringDesign,
    features: [
      "Structural engineering",
      "Architectural drawings",
      "Schedules & BOQ",
      "Permit documentation",
    ],
  },
  {
    code: "03",
    slug: "electrical-tech",
    title: "Electrical & Tech",
    shortTitle: "Electrical & Tech",
    description: "Power distribution, structured data, and smart automation.",
    image: electricalTech,
    features: [
      "MV/LV distribution",
      "Building automation",
      "Fiber & data networks",
      "Solar & backup power",
    ],
  },
  {
    code: "04",
    slug: "commissioning",
    title: "Commissioning",
    shortTitle: "Commissioning",
    description: "Full MEP testing and performance sign-off before handover.",
    image: commissioning,
    features: [
      "MEP load testing",
      "Airflow verification",
      "As-built audits",
      "O&M handover manuals",
    ],
  },
  {
    code: "05",
    slug: "fire-protection",
    title: "Fire Protection",
    shortTitle: "Fire Protection",
    description: "Detection, sprinklers, hydrants, and smoke control.",
    image: fireProtection,
    features: [
      "Fire alarm panels",
      "Sprinklers & hydrants",
      "Smoke extraction",
      "Egress signage",
    ],
  },
  {
    code: "06",
    slug: "landscaping",
    title: "Landscaping",
    shortTitle: "Landscaping",
    description: "Site grading, drainage, stonework, and exterior lighting.",
    image: landscaping,
    features: [
      "Grading & drainage",
      "Automated irrigation",
      "Exterior lighting",
      "Grounds maintenance",
    ],
  },
  {
    code: "07",
    slug: "interior-renovation",
    title: "Interior Remodeling",
    shortTitle: "Interior Remodeling",
    description: "Turnkey commercial and residential fit-outs and joinery.",
    image: interiorRenovation,
    features: [
      "Space reconfiguration",
      "Turnkey fit-outs",
      "Custom millwork",
      "Lighting & finishes",
    ],
  },
  {
    code: "08",
    slug: "mining-operations",
    title: "Mining & Quarry",
    shortTitle: "Mining & Quarry",
    description: "Own-source stone, graded sand, and heavy earthmoving.",
    image: miningOperations,
    features: [
      "Quarry aggregates",
      "Crushed stone & sand",
      "Heavy excavation",
      "Site reclamation",
    ],
  },
];

export const WORKFLOW_STAGES = [
  {
    step: "01",
    name: "Survey",
    detail: "Site levels, soil, and utilities checked.",
  },
  {
    step: "02",
    name: "Design",
    detail: "Structure and MEP drafted together.",
  },
  {
    step: "03",
    name: "Build",
    detail: "Civil works with our own quarry stone.",
  },
  {
    step: "04",
    name: "Commission",
    detail: "Every circuit, pipe, and alarm tested.",
  },
];

export const RWANDA_LOCATIONS = [
  { code: "01", province: "Kigali City", cities: ["Kigali", "Gikondo HQ"] },
  { code: "02", province: "Eastern", cities: ["Rwamagana", "Nyagatare"] },
  { code: "03", province: "Southern", cities: ["Huye", "Nyanza", "Muhanga"] },
  { code: "04", province: "Northern", cities: ["Musanze"] },
  { code: "05", province: "Western", cities: ["Rubavu", "Karongi", "Rusizi"] },
];

export const VISION_MISSION_VALUES = {
  vision:
    "Rwanda's most reliable integrated builder for lasting infrastructure.",
  mission:
    "Civil works, MEP, quarry supply, and finishing delivered under one roof.",
  values: [
    { name: "EXCELLENCE", desc: "High technical standards on every build." },
    { name: "INTEGRITY", desc: "Clear budgets and honest schedules." },
    { name: "INNOVATION", desc: "Modern engineering with local craft." },
    { name: "COMMUNITY", desc: "Rwandan jobs and durable civic assets." },
    { name: "SUSTAINABILITY", desc: "Responsible quarry and site stewardship." },
    { name: "COLLABORATION", desc: "Every trade working from one plan." },
  ],
};
