export interface Product {
  id: string;
  name: string;
  description: string;
  priceInCents: number;
  category: string;
  features: string[];
  badge?: string;
  externalUrl?: string;
}

// Source of truth for all products. All UI should pull from this array.
export const PRODUCTS: Product[] = [
  {
    id: "iot-sensor-kit",
    name: "IoT Sensor Kit",
    description:
      "Complete sensor package for field telemetry and precision agriculture monitoring.",
    priceInCents: 49900,
    category: "Smart Agriculture",
    features: [
      "Soil moisture sensors",
      "Temperature monitoring",
      "Real-time data sync",
      "12-month warranty",
    ],
  },
  {
    id: "drone-inspection-service",
    name: "Drone Inspection Service",
    description:
      "Professional aerial inspection service for infrastructure and industrial sites.",
    priceInCents: 129900,
    category: "Drones",
    features: [
      "4K aerial imagery",
      "Thermal analysis",
      "Detailed report",
      "Same-week scheduling",
    ],
    badge: "Popular",
  },
  {
    id: "battery-storage-module",
    name: "Battery Storage Module",
    description:
      "Modular energy storage solution for industrial and grid applications.",
    priceInCents: 299900,
    category: "Battery Technology",
    features: [
      "50kWh capacity",
      "Smart grid integration",
      "Remote monitoring",
      "5-year warranty",
    ],
  },
  {
    id: "network-assessment",
    name: "Network Assessment",
    description:
      "Comprehensive network infrastructure evaluation and optimization plan.",
    priceInCents: 79900,
    category: "Digital Infrastructure",
    features: [
      "Coverage analysis",
      "Latency optimization",
      "Security audit",
      "Executive summary",
    ],
  },
  {
    id: "enterprise-it-consultation",
    name: "Enterprise IT Consultation",
    description:
      "Strategic IT planning and systems architecture consultation for enterprise operations.",
    priceInCents: 199900,
    category: "Information Technology",
    features: [
      "Systems audit",
      "Architecture roadmap",
      "Security recommendations",
      "Implementation plan",
    ],
    badge: "Enterprise",
  },
  {
    id: "mechanical-prototype",
    name: "Mechanical Prototyping",
    description:
      "Custom mechanical design and rapid prototyping service for industrial applications.",
    priceInCents: 349900,
    category: "Mechanical Engineering",
    features: [
      "CAD design",
      "3D prototyping",
      "Material testing",
      "Engineering report",
    ],
  },
  {
    id: "mason-ready-mix",
    name: "Mason Ready Mix",
    description:
      "South India's largest supplier of quartzite silica sand serving the glass, foundry, construction chemicals, water filtration, and oil & gas industries.",
    priceInCents: 0,
    category: "Mining",
    features: [
      "Quartzite silica sand",
      "Glass & foundry grade",
      "Oil & gas and water filtration supply",
      "Bulk industrial volumes",
    ],
    badge: "Partner",
    externalUrl: "https://www.masonreadymix.com/",
  },
  {
    id: "mestri-construction",
    name: "Mestri",
    description:
      "Hyderabad-based manufacturer of high-performance construction dry-mix materials including tile adhesives, block jointing mortar, and ready-mix plaster.",
    priceInCents: 0,
    category: "Mechanical Engineering",
    features: [
      "Tile adhesives",
      "Block jointing mortar",
      "Ready-mix plaster",
      "ISO-compliant formulations",
    ],
    badge: "Partner",
    externalUrl: "https://www.mestri.co.in/",
  },
  {
    id: "freshly-farmed",
    name: "Freshly Farmed",
    description:
      "Farm-to-table marketplace offering California-sourced organic dry fruits, Indian mangoes, and soap nut personal care products from sustainable agricultural operations.",
    priceInCents: 0,
    category: "Smart Agriculture",
    features: [
      "Organic California dry fruits",
      "Indian mangoes & tropical produce",
      "Soap nut personal care",
      "Sustainably farmed sourcing",
    ],
    badge: "Partner",
    externalUrl: "https://freshlyfarmed.us/",
  },
];

export function getProductById(id: string) {
  return PRODUCTS.find((product) => product.id === id);
}

export function getProductsByCategory(category: string) {
  return PRODUCTS.filter((product) => product.category === category);
}

export function getCategories() {
  return [...new Set(PRODUCTS.map((product) => product.category))];
}
