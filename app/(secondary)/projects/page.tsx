import Link from "next/link";

import Header from "@/components/header";
import Footer from "@/components/footer";

const caseStudies = [
  {
    title: "Skyline Financial Center",
    sector: "Commercial",
    challenge:
      "The client required transition from multiple contractors to a single integrated partner capable of managing mission-critical systems with zero downtime.",
    solution:
      "Centralized CAFM, predictive maintenance schedules, and onsite 24/7 engineering teams with direct incident reporting to client dashboards.",
    outcome:
      "Achieved 23% reduction in energy consumption, 0 downtime incidents, and 4.9/5 tenant satisfaction across three consecutive quarters.",
  },
  {
    title: "Harborfront Hotels",
    sector: "Hospitality",
    challenge:
      "Three interconnected 5-star hotels needed consistent guest experience, rapid housekeeping turnover, and high-efficiency laundry operations.",
    solution:
      "Deployed hospitality-trained ambassadors, introduced AI-enabled housekeeping scheduling, and implemented water-efficient laundry systems.",
    outcome:
      "Improved guest satisfaction to 95%, reduced operational costs by 18%, and delivered record-low turnaround times for events and peak seasons.",
  },
  {
    title: "Azure Boulevard Mall",
    sector: "Retail",
    challenge:
      "A 1.8M sq.ft retail destination needed event-ready presentation, robust security, and specialized façade maintenance for iconic architecture.",
    solution:
      "Integrated soft and hard services, drone-assisted façade inspections, rope access specialists, and real-time incident reporting via CAFM app.",
    outcome:
      "Reduced incident response time by 45%, improved tenant retention to 98%, and certified green cleaning practices across all zones.",
  },
  {
    title: "Luminous Residences",
    sector: "Residential",
    challenge:
      "Premium waterfront community sought a concierge-level service partner handling building maintenance, resident engagement, and amenities upkeep.",
    solution:
      "Dedicated community management team, preventive MEP maintenance, and resident portal enabling service requests, updates, and events.",
    outcome:
      "Increased resident satisfaction to 4.8/5, minimized breakdown incidents, and delivered 15% savings through optimized energy schedules.",
  },
];

const highlights = [
  {
    label: "01",
    text: "Transition and mobilization delivered with zero service disruption across 130+ facilities in 120 days.",
  },
  {
    label: "02",
    text: "Middle East Facility Management Awards winner for sustainability and customer experience.",
  },
  {
    label: "03",
    text: "Multi-year partnerships with leading developers, REITs, and hospitality groups across the UAE.",
  },
];

export default function ProjectsPage() {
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
              Projects &amp; Case Studies
            </span>
            <h1 className="text-4xl font-semibold text-white sm:text-5xl">
              Trusted by developers, owners, and operators managing high-value assets.
            </h1>
            <p className="text-base leading-7 text-slate-300">
              Explore how we elevate asset performance, enhance guest satisfaction, and drive sustainability impact through tailored soft and hard services.
            </p>
          </div>
        </section>

        <section className="py-24">
          <div className="mx-auto max-w-6xl space-y-10 px-6">
            <div className="grid gap-8 md:grid-cols-2">
              {caseStudies.map((study) => (
                <article key={study.title} className="rounded-3xl border border-white/5 bg-slate-900/70 p-8">
                  <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-semibold text-white">{study.title}</h2>
                    <span className="rounded-full bg-sky-500/20 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-sky-200">
                      {study.sector}
                    </span>
                  </div>
                  <div className="mt-6 space-y-4 text-sm leading-6 text-slate-300">
                    <div>
                      <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Challenge</p>
                      <p className="mt-2">{study.challenge}</p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Solution</p>
                      <p className="mt-2">{study.solution}</p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Outcome</p>
                      <p className="mt-2 text-slate-100">{study.outcome}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-white/5 py-24">
          <div className="mx-auto max-w-5xl space-y-10 px-6">
            <div className="space-y-4 text-center">
              <span className="text-xs font-semibold uppercase tracking-[0.32em] text-sky-300">Highlights</span>
              <h2 className="text-3xl font-semibold text-white sm:text-4xl">
                Proven delivery across complex environments.
              </h2>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {highlights.map((highlight) => (
                <div key={highlight.label} className="rounded-3xl border border-white/5 bg-slate-900/70 p-6 text-sm text-slate-300">
                  <p className="text-2xl font-semibold text-white">{highlight.label}</p>
                  <p className="mt-3 leading-6">{highlight.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="mx-auto max-w-5xl space-y-8 px-6 text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.32em] text-sky-300">Partner with ZNZ</span>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              Ready to transform your property operations?
            </h2>
            <p className="text-base leading-7 text-slate-300">
              Contact us to schedule a walk-through, request a portfolio review, or discuss tailored FM packages aligned with your asset goals.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="mailto:hello@znzfacilities.com"
                className="brand-gradient flex w-full items-center justify-center rounded-full px-8 py-3 text-sm font-semibold uppercase tracking-[0.22em] text-white shadow-lg shadow-sky-500/30 transition hover:opacity-90 sm:w-auto"
              >
                Request Consultation
              </a>
              <Link
                href="/"
                className="flex w-full items-center justify-center rounded-full border border-white/15 px-8 py-3 text-sm font-semibold uppercase tracking-[0.22em] text-slate-100 transition hover:border-sky-400 hover:text-white sm:w-auto"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}