const services = [
  {
    title: "Hard Services",
    description:
      "Comprehensive mechanical, electrical, and plumbing maintenance ensuring optimal performance of critical building systems.",
    points: [
      "MEP operations and preventive maintenance",
      "HVAC tuning, chiller and cooling tower management",
      "Fire safety, ELV systems, and compliance testing",
    ],
  },
  {
    title: "Soft Services",
    description:
      "Premium front-of-house, housekeeping, and support services delivering hospitality-level experiences at scale.",
    points: [
      "Hospitality-standard cleaning and janitorial",
      "Concierge, reception, and porterage",
      "Waste management, pest control, landscaping",
    ],
  },
  {
    title: "Projects & Fit-out",
    description:
      "Turnkey refurbishment and interior projects aligned with brand, safety, and sustainability objectives.",
    points: [
      "Concept-to-completion fit-out management",
      "Retail and hospitality refurbishments",
      "Workspace optimization and furniture systems",
    ],
  },
  {
    title: "Energy & Sustainability",
    description:
      "Data-led strategies reducing consumption, emissions, and operational costs across asset portfolios.",
    points: [
      "Energy audits and retro-commissioning",
      "Smart BMS integrations and analytics",
      "Green cleaning and ESG compliance reporting",
    ],
  },
  {
    title: "Security & Staffing",
    description:
      "Trained manpower and integrated technologies safeguarding people, assets, and continuity.",
    points: [
      "Manned guarding and concierge security",
      "CCTV monitoring and access control",
      "Emergency response and crisis management",
    ],
  },
  {
    title: "Specialist Services",
    description:
      "Rope access, façade cleaning, kitchen duct maintenance, and other specialized support functions.",
    points: [
      "High-rise and façade maintenance",
      "MEWPs, rope access, abseiling operations",
      "Technical deep cleaning and kitchen duct",
    ],
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-slate-950 py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 md:px-6">
        <div className="space-y-6 text-center">
          <span className="pill-badge mx-auto">Capabilities</span>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            Integrated Facilities Management Delivering Operational Excellence
          </h2>
          <p className="mx-auto max-w-3xl text-base leading-7 text-slate-300">
            We combine technical engineering, hospitality trained teams, and advanced technology platforms to deliver end-to-end soft and hard services for complex portfolios.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <div key={service.title} className="surface-card group flex flex-col gap-6 p-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <h3 className="text-xl font-semibold text-white">{service.title}</h3>
                <span className="rounded-full border border-sky-400/40 bg-sky-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-sky-200">
                  24/7
                </span>
              </div>
              <p className="text-sm leading-6 text-slate-300">{service.description}</p>
              <ul className="space-y-3 text-sm text-slate-200">
                {service.points.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-sky-400/80" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}