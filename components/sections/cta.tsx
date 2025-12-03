export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-24" id="careers">
      <div className="absolute inset-0">
        <div className="brand-gradient absolute inset-x-10 top-10 h-64 rounded-full blur-3xl opacity-30" />
      </div>
      <div className="relative mx-auto max-w-4xl space-y-8 px-6 text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.32em] text-sky-300">
          Careers
        </span>
        <h2 className="text-3xl font-semibold text-white sm:text-4xl">
          Join a Future-Focused Facilities Management Leader
        </h2>
        <p className="text-base leading-7 text-slate-300">
          We are hiring engineers, hospitality-trained supervisors, and service specialists dedicated to delivering exceptional client experience. Explore open roles or share your profile for upcoming opportunities.
        </p>
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="mailto:careers@znzfacilities.com"
            className="brand-gradient flex w-full items-center justify-center rounded-full px-8 py-3 text-sm font-semibold uppercase tracking-[0.22em] text-white shadow-lg shadow-sky-500/30 transition hover:opacity-90 sm:w-auto"
          >
            Send Your CV
          </a>
          <a
            href="#contact"
            className="flex w-full items-center justify-center rounded-full border border-white/15 px-8 py-3 text-sm font-semibold uppercase tracking-[0.22em] text-slate-100 transition hover:border-sky-400 hover:text-white sm:w-auto"
          >
            Partner With Us
          </a>
        </div>
      </div>
    </section>
  );
}