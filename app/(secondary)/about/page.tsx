import Header from "@/components/header";
import Footer from "@/components/footer";

const pillars = [
  {
    title: "Integrated Soft & Hard Services",
    description:
      "We manage mission-critical assets with 24/7 coverage, blending skilled technicians, hospitality-trained teams, and centralized CAFM tracking.",
  },
  {
    title: "Certified QHSE Framework",
    description:
      "Our ISO-certified operations follow rigorous quality, health, safety, and environmental standards across every service touchpoint.",
  },
  {
    title: "Sustainability & Energy Intelligence",
    description:
      "Data-led energy modeling, predictive maintenance, and ESG roadmaps enable cost-efficient, low-carbon facility performance.",
  },
];

const leadership = [
  {
    name: "Zeeshan Khan",
    role: "Managing Director",
    bio: "Leading over 18 years of facilities, real estate, and hospitality expertise delivering high-performing asset strategies across the GCC.",
  },
  {
    name: "Natalie Rivera",
    role: "Director of Operations",
    bio: "Heads integrated operations, ensuring SLA adherence, rapid response capability, and talent development across service teams.",
  },
  {
    name: "Ahmed Al Mansoori",
    role: "Head of Engineering",
    bio: "Certified mechanical engineer specializing in MEP, energy optimization, and digital maintenance transformation for large portfolios.",
  },
];

export default function AboutPage() {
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
              About ZNZ Facilities
            </span>
            <h1 className="text-4xl font-semibold text-white sm:text-5xl">
              Delivering resilient, guest-ready environments through integrated facilities management.
            </h1>
            <p className="text-base leading-7 text-slate-300">
              Founded in Dubai, ZNZ Facilities aligns strategic planning, operational excellence, and sustainable innovation to support commercial, hospitality, residential, and industrial portfolios across the UAE.
            </p>
          </div>
        </section>

        <section className="py-24">
          <div className="mx-auto max-w-5xl space-y-12 px-6">
            <div className="space-y-6 text-center">
              <span className="text-xs font-semibold uppercase tracking-[0.32em] text-sky-300">Our Promise</span>
              <h2 className="text-3xl font-semibold text-white sm:text-4xl">
                Empowering property owners with transparent, technology-enabled service delivery.
              </h2>
              <p className="text-base leading-7 text-slate-300">
                Every engagement is built around measurable SLAs, dedicated account management, and predictive insights. Our teams are trained to blend hospitality empathy with technical expertise, delivering safe, secure, and premium occupant experiences.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {pillars.map((pillar) => (
                <div key={pillar.title} className="rounded-3xl border border-white/5 bg-slate-900/70 p-6">
                  <h3 className="text-lg font-semibold text-white">{pillar.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-300">{pillar.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-white/5 py-24">
          <div className="mx-auto max-w-6xl space-y-12 px-6">
            <div className="space-y-4">
              <span className="text-xs font-semibold uppercase tracking-[0.32em] text-sky-300">Leadership</span>
              <h2 className="text-3xl font-semibold text-white sm:text-4xl">Experienced leadership guiding every facility transformation.</h2>
              <p className="max-w-3xl text-base leading-7 text-slate-300">
                Our cross-disciplinary leadership spans engineering, hospitality, procurement, and ESG, empowering us to deliver end-to-end operational resilience and exceptional customer experience.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {leadership.map((leader) => (
                <div key={leader.name} className="rounded-3xl border border-white/5 bg-slate-900/70 p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-sky-300">{leader.role}</p>
                  <h3 className="mt-3 text-xl font-semibold text-white">{leader.name}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-300">{leader.bio}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="mx-auto max-w-5xl space-y-10 px-6">
            <div className="space-y-6 text-center">
              <span className="text-xs font-semibold uppercase tracking-[0.32em] text-sky-300">Milestones</span>
              <h2 className="text-3xl font-semibold text-white sm:text-4xl">A track record of operational excellence.</h2>
            </div>
            <div className="grid gap-4 text-sm text-slate-200 sm:grid-cols-2">
              <div className="rounded-3xl border border-white/5 bg-slate-900/70 p-6">
                <p className="text-3xl font-semibold text-white">2008</p>
                <p className="mt-2 text-xs uppercase tracking-[0.28em] text-slate-400">Inception</p>
                <p className="mt-3 text-sm text-slate-300">
                  ZNZ Facilities launches in Dubai with a focus on premium hospitality-grade soft services.
                </p>
              </div>
              <div className="rounded-3xl border border-white/5 bg-slate-900/70 p-6">
                <p className="text-3xl font-semibold text-white">2014</p>
                <p className="mt-2 text-xs uppercase tracking-[0.28em] text-slate-400">Growth</p>
                <p className="mt-3 text-sm text-slate-300">
                  Expanded hard services team and secured ISO certifications covering quality, environment, and occupational health.
                </p>
              </div>
              <div className="rounded-3xl border border-white/5 bg-slate-900/70 p-6">
                <p className="text-3xl font-semibold text-white">2018</p>
                <p className="mt-2 text-xs uppercase tracking-[0.28em] text-slate-400">Innovation</p>
                <p className="mt-3 text-sm text-slate-300">
                  Introduced smart CAFM platform, drone inspections, and predictive maintenance programs.
                </p>
              </div>
              <div className="rounded-3xl border border-white/5 bg-slate-900/70 p-6">
                <p className="text-3xl font-semibold text-white">2023</p>
                <p className="mt-2 text-xs uppercase tracking-[0.28em] text-slate-400">Expansion</p>
                <p className="mt-3 text-sm text-slate-300">
                  Launched energy advisory division, supporting ESG agendas for regional REITs and global hotel operators.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}