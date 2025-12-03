import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-950" id="top">
      <div className="absolute inset-0">
        <picture>
          <source srcSet="/hero-pattern.svg" type="image/svg+xml" />
          <img
            src="/hero-pattern.svg"
            alt="Hero background"
            className="h-full w-full object-cover"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--hero-overlay-from)] to-[var(--hero-overlay-to)]" />
      </div>
      <div className="relative mx-auto flex max-w-6xl flex-col gap-12 px-4 pb-24 pt-28 lg:flex-row lg:items-center lg:gap-16 lg:px-6 lg:pt-36">
        <div className="max-w-2xl space-y-8">
          <span className="pill-badge">
            Trusted facility partner in the UAE
          </span>
          <h1 className="text-4xl font-semibold text-white sm:text-5xl lg:text-6xl">
            Premium Facilities Management for Future-Ready Properties
          </h1>
          <p className="text-lg leading-8 text-slate-300 lg:text-xl">
            ZNZ Facilities delivers integrated soft and hard services that keep commercial, hospitality, and residential portfolios operating safely, efficiently, and sustainably.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Link
              href="#contact"
              className="brand-gradient flex items-center justify-center rounded-full px-8 py-3 text-sm font-semibold uppercase tracking-[0.22em] text-white shadow-lg shadow-sky-500/30 transition hover:opacity-90"
            >
              Request a Proposal
            </Link>
            <a
              href="#services"
              className="flex items-center justify-center rounded-full border border-white/15 px-8 py-3 text-sm font-semibold uppercase tracking-[0.22em] text-slate-100 transition hover:border-sky-400 hover:text-white"
            >
              Explore Services
            </a>
          </div>
          <div className="grid gap-6 text-sm text-slate-300 sm:grid-cols-3">
            <div>
              <p className="text-3xl font-semibold text-white">15+</p>
              <p>Years delivering award-winning facility management solutions</p>
            </div>
            <div>
              <p className="text-3xl font-semibold text-white">500+</p>
              <p>Commercial, retail, industrial, and hospitality properties managed</p>
            </div>
            <div>
              <p className="text-3xl font-semibold text-white">24/7</p>
              <p>Operational support teams across the UAE servicing mission-critical assets</p>
            </div>
          </div>
        </div>
        <div className="relative w-full max-w-xl">
          <div className="absolute -inset-1 rounded-[40px] bg-gradient-to-br from-sky-500/40 via-transparent to-indigo-500/40 opacity-60 blur-3xl" />
          <div className="relative overflow-hidden rounded-[40px] border border-white/10 bg-slate-950/70 shadow-2xl backdrop-blur-sm">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(148,163,184,0.18),_transparent_55%)]" />
            <div className="relative space-y-6 p-8 text-sm">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-sky-300">Service Snapshot</p>
                  <p className="mt-2 text-lg font-semibold text-white">Integrated Facility Solutions</p>
                </div>
                <span className="pill-badge border border-sky-400/40 bg-sky-400/10 text-sky-100">ISO 41001</span>
              </div>
              <dl className="mobile-carousel">
                <div className="surface-card p-6 text-left">
                  <dt className="text-xs uppercase tracking-[0.24em] text-sky-300">Hard Services</dt>
                  <dd className="mt-3 text-base text-white">
                    MEP maintenance, HVAC performance, ELV systems, asset lifecycle planning
                  </dd>
                </div>
                <div className="surface-card p-6 text-left">
                  <dt className="text-xs uppercase tracking-[0.24em] text-sky-300">Soft Services</dt>
                  <dd className="mt-3 text-base text-white">
                    Cleaning, concierge, landscaping, waste management, security operations
                  </dd>
                </div>
                <div className="surface-card p-6 text-left">
                  <dt className="text-xs uppercase tracking-[0.24em] text-sky-300">Advisory</dt>
                  <dd className="mt-3 text-base text-white">
                    Sustainability consulting, compliance inspections, energy optimization
                  </dd>
                </div>
              </dl>
              <p className="text-xs uppercase tracking-[0.28em] text-slate-300">
                Available across Dubai, Abu Dhabi, Sharjah, Northern Emirates
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}