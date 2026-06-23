export type Sector = {
  slug: string;
  name: string;
  summary: string;
  focus: string[];
  overview: string;
  capabilities: string[];
  outcomes: string[];
};

export const sectors: Sector[] = [
  {
    slug: "mining",
    name: "Mining",
    summary:
      "US-incorporated mining enterprise with active extraction programs in India, combining cross-border resource development, operational governance, and long-term supply strategy.",
    focus: ["India-based extraction", "Operational resilience", "Cross-border governance"],
    overview:
      "Omnisphere's mining division operates cross-border resource extraction programs from a US enterprise base, with active operations in India. Our approach combines geological intelligence, site logistics, and disciplined operational governance to deliver stable production under evolving market and regulatory conditions in one of the world's most resource-rich jurisdictions.",
    capabilities: [
      "Cross-border mining operations under US enterprise governance",
      "Remote monitoring for extraction zones and asset performance in India",
      "Integrated planning for reserves, transport, and processing across international corridors",
      "Safety-first operational systems with predictive maintenance",
      "Regulatory compliance across Indian mining jurisdictions",
      "Supply-chain continuity planning for high-dependency extraction corridors",
    ],
    outcomes: [
      "Improved site uptime through proactive operational controls",
      "Reduced disruption risk in cross-border extraction-to-delivery cycles",
      "Long-horizon reserve planning aligned to enterprise demand",
      "Structured US-India operational governance for investor confidence",
    ],
  },
  {
    slug: "smart-agriculture",
    name: "Smart Agriculture",
    summary:
      "Precision agriculture systems that connect field intelligence, water efficiency, and reliable production outcomes.",
    focus: ["Field telemetry", "Irrigation intelligence", "Yield optimization"],
    overview:
      "Smart agriculture initiatives unify field sensors, environmental data, and farm operations into a single decision system that supports precision deployment at scale.",
    capabilities: [
      "Sensor-led field telemetry and crop condition monitoring",
      "Data-driven irrigation and resource allocation frameworks",
      "Seasonal planning models for yield and quality consistency",
      "Operational dashboards that connect field and distribution teams",
    ],
    outcomes: [
      "Higher resource efficiency across water and nutrient inputs",
      "More consistent output quality across seasonal cycles",
      "Faster operational response to climate and field variance",
    ],
  },
  {
    slug: "battery-technology",
    name: "Battery Technology",
    summary:
      "Energy storage programs that connect industrial growth, electrification demand, and next-generation infrastructure.",
    focus: ["Storage systems", "Energy transition", "Manufacturing relevance"],
    overview:
      "Battery technology programs are built around scalable storage architecture, ecosystem partnerships, and deployment pathways for industrial and infrastructure applications.",
    capabilities: [
      "Storage platform design for grid and facility use cases",
      "System integration across power electronics and controls",
      "Lifecycle frameworks for reliability and service continuity",
      "Deployment planning for manufacturing and critical operations",
    ],
    outcomes: [
      "Greater energy stability for industrial operating environments",
      "Faster adoption pathways for electrification programs",
      "Reduced peak-demand exposure in high-load operations",
    ],
  },
  {
    slug: "digital-infrastructure-telecommunications",
    name: "Digital Infrastructure & Telecommunications",
    summary:
      "Critical connectivity infrastructure spanning communications, network reliability, and digital backbone expansion.",
    focus: ["Network readiness", "Coverage resilience", "Digital backbone"],
    overview:
      "This sector builds and modernizes network foundations that support enterprise systems, remote operations, and high-availability digital services.",
    capabilities: [
      "Core network design for high-availability enterprise operations",
      "Coverage optimization across wireless and fiber corridors",
      "Edge infrastructure planning for low-latency workloads",
      "Network observability systems for performance and resilience",
    ],
    outcomes: [
      "Reliable connectivity across distributed facilities and teams",
      "Improved service continuity in high-demand operating windows",
      "Scalable communications backbone for future digital programs",
    ],
  },
  {
    slug: "drones",
    name: "Drones",
    summary:
      "Aerial systems for surveying, inspection, and operational visibility across large industrial and infrastructure zones.",
    focus: ["Aerial intelligence", "Survey operations", "Infrastructure inspection"],
    overview:
      "Drone programs provide airborne visibility and inspection intelligence for sectors where physical access, scale, and response speed are critical.",
    capabilities: [
      "Automated aerial survey workflows for industrial sites",
      "High-precision inspection routines for infrastructure assets",
      "Real-time operational intelligence feeds for field teams",
      "Mission planning integrated with enterprise reporting systems",
    ],
    outcomes: [
      "Faster inspection cycles with lower field exposure risk",
      "Higher-quality site intelligence for planning decisions",
      "Reduced downtime through early anomaly detection",
    ],
  },
  {
    slug: "information-technology",
    name: "Information Technology",
    summary:
      "Enterprise software and systems architecture that improve coordination, data clarity, and secure operations.",
    focus: ["Systems architecture", "Automation", "Security and analytics"],
    overview:
      "Information technology is the connective layer for Omnisphere's portfolio, enabling shared visibility, workflow automation, and secure data exchange.",
    capabilities: [
      "Enterprise software architecture across multi-sector workflows",
      "Data pipelines and analytics surfaces for decision support",
      "Security controls aligned to operational risk profiles",
      "Automation frameworks for repetitive process reduction",
    ],
    outcomes: [
      "Clearer operating intelligence across all business lines",
      "Shorter cycle times for reporting and execution",
      "Stronger security posture across connected systems",
    ],
  },
  {
    slug: "mechanical-engineering",
    name: "Mechanical Engineering",
    summary:
      "Applied mechanical solutions and fabrication capabilities designed for reliability in demanding operating contexts.",
    focus: ["Industrial design", "Fabrication capability", "Uptime focus"],
    overview:
      "Mechanical engineering programs cover design, prototyping, and industrial fabrication systems that support uptime-focused operations.",
    capabilities: [
      "Mechanical system design for specialized industrial workloads",
      "Fabrication pathways optimized for field-ready deployment",
      "Component reliability testing under variable operating stress",
      "Maintenance integration with digital operations tooling",
    ],
    outcomes: [
      "Higher equipment reliability in demanding environments",
      "Faster turnaround from concept to deployment",
      "Reduced maintenance interruption and service overhead",
    ],
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    summary:
      "Property strategy and development aligned with infrastructure growth, industrial demand, and long-horizon value.",
    focus: ["Land strategy", "Industrial development", "Long-term asset value"],
    overview:
      "Real estate strategy focuses on assets that strengthen enterprise operations, logistics efficiency, and regional growth potential.",
    capabilities: [
      "Land selection and portfolio planning for strategic corridors",
      "Industrial and mixed-use development program design",
      "Asset lifecycle governance for long-term value retention",
      "Infrastructure-aligned site planning for future expansion",
    ],
    outcomes: [
      "Stronger location advantage for operating business lines",
      "Compounding asset value through disciplined development",
      "Better integration between property and enterprise strategy",
    ],
  },
];

export function getSectorBySlug(slug: string) {
  return sectors.find((sector) => sector.slug === slug);
}
