const pillars = [
  {
    title: "Technology-led delivery",
    description:
      "Real-time CAFM dashboards, IoT monitoring, and mobile workforce management ensure total visibility of asset performance.",
  },
  {
    title: "Certified Expertise",
    description:
      "ISO 41001, ISO 9001, ISO 14001, and ISO 45001 certified teams trained across QHSE, hospitality, and critical infrastructure.",
  },
  {
    title: "Rapid Response",
    description:
      "Strategically located rapid response hubs across UAE with 30-minute SLAs for urgent call-outs and incident support.",
  },
  {
    title: "Sustainability First",
    description:
      "Efficiency audits, green cleaning, and ESG roadmaps deliver measurable reductions in energy, water, and waste.",
  },
];

const stats = [
  { label: "Average SLA performance", value: "99.2%" },
  { label: "Client satisfaction", value: "4.9/5" },
  { label: "Technicians & specialists", value: "750+" },
  { label: "UAE coverage", value: "7 Emirates" },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="bg-slate-950 py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <span className="pill-badge">Why Choose ZNZ</span>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              Strategic Facilities Partner Delivering Seamless Occupant Experiences
            </h2>
            <p className="text-base leading-7 text-slate-300">
              We combine deep expertise, proven SLAs, and specialized technology platforms to anticipate risk, optimize cost, and elevate brand experience across every touchpoint.
            </p>
            <div className="space-y-4">
              {pillars.map((pillar) => (
                <div key={pillar.title} className="surface-card p-6">
                  <h3 className="text-lg font-semibold text-white">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{pillar.description}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <div className="surface-card-accent p-6 shadow-lg shadow-sky-500/20">
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-sky-100">
                Proven Impact
              </p>
              <h3 className="mt-4 text-xl font-semibold text-white">
                Performance dashboards provide transparent reporting, predictive maintenance insights, and continuous improvement.
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                Dedicated key account managers, certified engineers, and frontline ambassadors ensure consistently high service delivery.
              </p>
            </div>
            <div className="grid gap-4 rounded-3xl border border-white/5 bg-slate-900/60 p-6 md:grid-cols-2">
              {stats.map((stat) => (
                <div key={stat.label} className="space-y-2 rounded-2xl border border-white/10 bg-slate-950/50 p-4">
                  <p className="text-2xl font-semibold text-white">{stat.value}</p>
                  <p className="text-xs uppercase tracking-[0.28em] text-slate-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}