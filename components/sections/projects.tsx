const projects = [
  {
    name: "Skyline Financial Center",
    sector: "Commercial",
    description:
      "Full-suite facilities management including MEP, smart BMS integrations, concierge, and sustainability reporting for a 52-storey Grade A tower in DIFC.",
    services: "Hard & Soft Services",
  },
  {
    name: "Azure Boulevard Mall",
    sector: "Retail",
    description:
      "Daily operations, specialized façade cleaning, event readiness, and tenant coordination across 1.8M sq.ft of retail and F&B outlets.",
    services: "Integrated FM",
  },
  {
    name: "Luminous Residences",
    sector: "Residential",
    description:
      "24/7 community management, preventive maintenance, concierge, and resident engagement for luxury waterfront living in Dubai Marina.",
    services: "Community Management",
  },
  {
    name: "Harborfront Hotels",
    sector: "Hospitality",
    description:
      "Housekeeping, engineering, laundry, and guest services across three interconnected 5-star properties delivering consistent brand experiences.",
    services: "Hospitality Services",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="bg-slate-950 py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 md:px-6">
        <div className="space-y-6">
          <span className="pill-badge">Projects</span>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            Delivering Resilient, Guest-Ready, and Efficient Environments
          </h2>
          <p className="max-w-3xl text-base leading-7 text-slate-300">
            Our curated portfolio showcases how we elevate occupant experiences, streamline operations, and protect asset value across diverse sectors.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.name}
              className="surface-card relative flex flex-col gap-5 overflow-hidden p-8"
            >
              <div className="absolute right-6 top-6 rounded-full bg-sky-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-sky-100">
                {project.sector}
              </div>
              <h3 className="text-xl font-semibold text-white">{project.name}</h3>
              <p className="text-sm leading-6 text-slate-300">{project.description}</p>
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.28em] text-sky-200">
                <span className="inline-flex h-1.5 w-1.5 rounded-full bg-sky-400" />
                {project.services}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}