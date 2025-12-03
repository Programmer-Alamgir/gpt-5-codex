const industries = [
  {
    title: "Commercial Office Towers",
    description:
      "Grade A office towers, business parks, and corporate campuses requiring seamless day-to-day operations and VIP-level tenant experience.",
    metrics: "4.2M sq.ft under management",
  },
  {
    title: "Retail & Lifestyle Destinations",
    description:
      "Regional malls, community retail, and experiential destinations with bespoke cleaning, security, and event readiness.",
    metrics: "98% client retention rate",
  },
  {
    title: "Hospitality & Leisure",
    description:
      "Hotels, resorts, and leisure complexes with 5-star housekeeping, technical engineering, and guest services expertise.",
    metrics: "Hospitality-trained teams",
  },
  {
    title: "Industrial & Logistics",
    description:
      "Distribution centers, cold storage, and manufacturing facilities with planned preventive maintenance and compliance.",
    metrics: "ISO 45001 HSE systems",
  },
  {
    title: "Residential Communities",
    description:
      "Premium residential towers, gated communities, and mixed-use developments with 24/7 concierge and smooth operations.",
    metrics: "Award-winning service delivery",
  },
  {
    title: "Healthcare & Education",
    description:
      "Hospitals, clinics, and schools requiring strict hygiene protocols, technical resilience, and regulatory adherence.",
    metrics: "HAAD & DHA compliant",
  },
];

export default function Industries() {
  return (
    <section id="industries" className="bg-slate-950 py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 md:px-6">
        <div className="space-y-6">
          <span className="pill-badge">Industries</span>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            Tailored Facilities Management Across Mission-Critical Sectors
          </h2>
          <p className="max-w-3xl text-base leading-7 text-slate-300">
            We work with asset owners, property developers, and facility directors to deliver resilient, compliant, and high-performing environments aligned with brand promise and operational KPIs.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {industries.map((industry) => (
            <div
              key={industry.title}
              className="surface-card surface-card-accent flex flex-col gap-4 p-8"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-100">
                {industry.metrics}
              </p>
              <h3 className="text-xl font-semibold text-white">{industry.title}</h3>
              <p className="text-sm leading-6 text-slate-200">
                {industry.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}