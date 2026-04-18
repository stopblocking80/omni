export interface Product {
  id: string;
  name: string;
  description: string;
  priceInCents: number;
  category: string;
  features: string[];
  badge?: string;
}

// This is the source of truth for all products.
// All UI to display products should pull from this array.
// IDs passed to the checkout session should be the same as IDs from this array.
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
