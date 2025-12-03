import Header from "@/components/header";
import Footer from "@/components/footer";

const serviceCategories = [
  {
    heading: "Hard Services",
    description:
      "Lifecycle maintenance, engineering, and asset management programs that protect ROI and compliance across every building system.",
    items: [
      "MEP maintenance and asset lifecycle planning",
      "HVAC optimization, chiller operations, IAQ",
      "Electrical, ELV, fire detection, firefighting",
      "Water treatment, plumbing, drainage",
      "Vertical transportation maintenance",
      "Energy monitoring and reporting",
    ],
  },
  {
    heading: "Soft Services",
    description:
      "Hospitality-led teams delivering memorable experiences, occupant wellbeing, and round-the-clock support.",
    items: [
      "Housekeeping and janitorial",
      "Front-of-house concierge and reception",
      "Security, CCTV monitoring, access control",
      "Landscaping &amp; irrigation",
      "Waste management and recycling",
      "Specialist cleaning and disinfection",
    ],
  },
  {
    heading: "Projects & Fit-out",
    description:
      "Turnkey development, refurbishment, and workspace transformation executed with precision and speed.",
    items: [
      "Design &amp; build project management",
      "Retail fit-outs and pop-up activations",
      "Interior refurbishment and upgrades",
      "Workplace strategy &amp; furniture installation",
      "MEP installations &amp; commissioning",
      "Snagging, testing &amp; handover",
    ],
  },
  {
    heading: "Energy & Sustainability",
    description:
      "Advisory and implementation services delivering measurable reductions in energy, water, and emissions.",
    items: [
      "Energy audits &amp; benchmarking",
      "Retro-commissioning and optimization",
      "Renewable integrations and solar O&amp;M",
      "ESG strategy and reporting",
      "Green cleaning and procurement",
      "Waste diversion and circular initiatives",
    ],
  },
];

const differentiators = [
  {
    title: "Computer Aided Facilities Management",
    detail:
      "Digital platform offering transparent work order tracking, SLA compliance, asset history, and client reporting dashboards.",
  },
  {
    title: "Rapid Response Fleet",
    detail:
      "Mobile technicians equipped with smart diagnostics, ensuring swift intervention and reduced downtime across the UAE.",
  },
  {
    title: "Certified Training Academy",
    detail:
      "In-house training covering QHSE, hospitality etiquette, technical upskilling, and emergency response simulations.",
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Header />
      <main className="bg-slate-950">
        <section className="relative overflow-hidden border-b border-white/5 py-24">
          <div className="absolute inset-0">
            <div className="brand-gradient absolute inset-x-10 top-10 h-64 rounded-full blur-3xl opacity-30" />
          </div>
          <div className="relative mx-auto max-w-5xl space-y-6 px-6 text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.32em] text-sky-300">
              Services
            </span>
            <h1 className="text-4xl font-semibold text-white sm:text-5xl">
              Integrated facilities management services customized for every asset class.
            </h1>
            <p className="text-base leading-7 text-slate-300">
              We deliver end-to-end management covering engineering, hospitality support, energy optimization, and project delivery. Every solution is backed by precise SLAs, transparent reporting, and continual improvement.
            </p>
          </div>
        </section>

        <section className="py-24">
          <div className="mx-auto max-w-6xl space-y-10 px-6">
            <div className="grid gap-6 md:grid-cols-2">
              {serviceCategories.map((category) => (
                <div key={category.heading} className="rounded-3xl border border-white/5 bg-slate-900/70 p-8">
                  <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-semibold text-white">{category.heading}</h2>
                    <span className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">Core Offering</span>
                  </div>
                  <p className="mt-4 text-sm leading-6 text-slate-300">{category.description}</p>
                  <ul className="mt-6 space-y-3 text-sm text-slate-200">
                    {category.items.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="mt-1 h-1.5 w-1.5 rounded-full bg-sky-400" />
                        <span dangerouslySetInnerHTML={{ __html: item }} />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-white/5 py-24">
          <div className="mx-auto max-w-6xl space-y-10 px-6">
            <div className="space-y-4">
              <span className="text-xs font-semibold uppercase tracking-[0.32em] text-sky-300">
                Differentiators
              </span>
              <h2 className="text-3xl font-semibold text-white sm:text-4xl">
                Built on operational excellence, proactive maintenance, and sustainable innovation.
              </h2>
              <p className="max-w-3xl text-base leading-7 text-slate-300">
                Each client benefits from advanced monitoring, lean processes, and experienced leadership. Our integrated control center orchestrates teams, technology, and suppliers to deliver consistent outcomes.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {differentiators.map((item) => (
                <div key={item.title} className="rounded-3xl border border-white/5 bg-slate-900/70 p-6">
                  <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-300">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="mx-auto max-w-5xl space-y-10 px-6 text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.32em] text-sky-300">
              Engage With Us
            </span>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              Ready to elevate your facility experience?
            </h2>
            <p className="text-base leading-7 text-slate-300">
              Our solutions consultants will align bespoke service packages with your operational goals. Book a consultation or request a tailored proposal today.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="mailto:hello@znzfacilities.com"
                className="brand-gradient flex w-full items-center justify-center rounded-full px-8 py-3 text-sm font-semibold uppercase tracking-[0.22em] text-white shadow-lg shadow-sky-500/30 transition hover:opacity-90 sm:w-auto"
              >
                Request Proposal
              </a>
              <a
                href="tel:+97145879779"
                className="flex w-full items-center justify-center rounded-full border border-white/15 px-8 py-3 text-sm font-semibold uppercase tracking-[0.22em] text-slate-100 transition hover:border-sky-400 hover:text-white sm:w-auto"
              >
                Schedule a Call
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}