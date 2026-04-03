const sectors = [
  {
    name: "Mining",
    summary:
      "Strategic extraction programs backed by remote sensing, resilient fleet operations, and disciplined capital planning.",
  },
  {
    name: "Smart Agriculture",
    summary:
      "Precision-growing systems that combine irrigation intelligence, field telemetry, and supply-chain visibility.",
  },
  {
    name: "Battery Technology",
    summary:
      "Storage platforms designed to connect resource supply, energy transition infrastructure, and manufacturing demand.",
  },
  {
    name: "Digital Infrastructure & Telecommunications",
    summary:
      "Connectivity layers spanning fiber, wireless coverage, edge capacity, and network modernization.",
  },
  {
    name: "Drones",
    summary:
      "Aerial systems for inspection, surveying, logistics support, and live operational intelligence in the field.",
  },
  {
    name: "Information Technology",
    summary:
      "Enterprise software, data platforms, security architecture, and automation that keep complex operations coordinated.",
  },
  {
    name: "Mechanical Engineering",
    summary:
      "Custom machinery, fabrication programs, and industrial systems built for uptime in demanding environments.",
  },
  {
    name: "Real Estate",
    summary:
      "Land strategy, industrial campuses, and mixed-use development aligned to long-term regional growth.",
  },
];

const metrics = [
  { value: "08", label: "core sectors aligned under one operating vision" },
  { value: "24/7", label: "monitoring mindset across physical and digital assets" },
  { value: "3D", label: "design language built around depth, motion, and scale" },
];

const pillars = [
  {
    title: "Integrated Holdings",
    copy:
      "Omnisphere Enterprises links upstream resources, applied engineering, and modern infrastructure into a connected portfolio.",
  },
  {
    title: "Field-Ready Execution",
    copy:
      "Every sector is framed around deployment in real conditions, from mine sites and farms to telecom corridors and urban developments.",
  },
  {
    title: "Future Capacity",
    copy:
      "The company invests where energy systems, industrial capability, and digital resilience reinforce one another.",
  },
];

export default function Home() {
  return (
    <main className="page-shell">
      <section className="hero-section">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            Omnisphere Enterprises
          </div>
          <h1>
            Building the next industrial landscape with depth, precision, and
            connected sector power.
          </h1>
          <p className="hero-text">
            Omnisphere Enterprises is a diversified group operating across
            mining, energy storage, agriculture, telecom, robotics, IT,
            engineering, and real estate, creating one coordinated platform for
            resilient growth.
          </p>
          <div className="hero-actions">
            <a href="#sectors" className="primary-link">
              Explore sectors
            </a>
            <a href="#platform" className="secondary-link">
              View platform
            </a>
          </div>
        </div>

        <div className="hero-stage" aria-hidden="true">
          <div className="orbital orbital-one" />
          <div className="orbital orbital-two" />
          <div className="orbital orbital-three" />
          <div className="sphere-core">
            <div className="sphere-ring sphere-ring-a" />
            <div className="sphere-ring sphere-ring-b" />
            <div className="sphere-ring sphere-ring-c" />
            <div className="sphere-grid" />
          </div>
          <div className="floating-panel panel-top">
            <span className="panel-label">Operations Mesh</span>
            <strong>Physical assets + digital command</strong>
          </div>
          <div className="floating-panel panel-bottom">
            <span className="panel-label">Enterprise stack</span>
            <strong>Resources, infrastructure, intelligence</strong>
          </div>
        </div>
      </section>

      <section className="metrics-strip" aria-label="Company highlights">
        {metrics.map((metric) => (
          <article key={metric.label} className="metric-card">
            <span>{metric.value}</span>
            <p>{metric.label}</p>
          </article>
        ))}
      </section>

      <section id="platform" className="content-section intro-grid">
        <div className="section-heading">
          <p className="kicker">Enterprise platform</p>
          <h2>An ecosystem designed to move capital, materials, data, and infrastructure in sync.</h2>
        </div>
        <div className="pillar-grid">
          {pillars.map((pillar) => (
            <article key={pillar.title} className="glass-card">
              <h3>{pillar.title}</h3>
              <p>{pillar.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="sectors" className="content-section">
        <div className="section-heading">
          <p className="kicker">Sector architecture</p>
          <h2>Eight sectors. One coordinated horizon.</h2>
        </div>
        <div className="sector-grid">
          {sectors.map((sector, index) => (
            <article key={sector.name} className="sector-card">
              <div className="sector-index">0{index + 1}</div>
              <h3>{sector.name}</h3>
              <p>{sector.summary}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section blueprint-section">
        <div className="section-heading">
          <p className="kicker">Why Omnisphere</p>
          <h2>A brand positioned for expansion across industrial and digital domains.</h2>
        </div>
        <div className="blueprint-card">
          <div className="blueprint-copy">
            <p>
              The website frames Omnisphere Enterprises as a parent company with
              large-scale ambition: disciplined in operations, broad in sector
              reach, and visually confident enough to stand beside modern energy
              and infrastructure leaders.
            </p>
            <p>
              The visual system uses layered gradients, perspective transforms,
              glass surfaces, and orbital motion to create a 3D identity without
              sacrificing performance or responsiveness.
            </p>
          </div>
          <div className="blueprint-stack" aria-hidden="true">
            <div className="stack-layer stack-layer-one" />
            <div className="stack-layer stack-layer-two" />
            <div className="stack-layer stack-layer-three" />
            <div className="stack-caption">Omnisphere enterprise stack</div>
          </div>
        </div>
      </section>
    </main>
  );
}
