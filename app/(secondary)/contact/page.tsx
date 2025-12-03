import Header from "@/components/header";
import Footer from "@/components/footer";

const offices = [
  {
    city: "Dubai",
    address: "Unit 15, Warehouse City, Dubai Investment Park 2",
    phone: "+971 4 587 9779",
    email: "hello@znzfacilities.com",
  },
  {
    city: "Abu Dhabi",
    address: "Office 607, Al Maryah Tower, Al Maryah Island",
    phone: "+971 2 651 3300",
    email: "capital@znzfacilities.com",
  },
];

const contactMethods = [
  {
    label: "24/7 Control Room",
    detail: "+971 52 432 7788",
  },
  {
    label: "Service Desk",
    detail: "support@znzfacilities.com",
  },
  {
    label: "Careers",
    detail: "careers@znzfacilities.com",
  },
];

export default function ContactPage() {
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
              Contact
            </span>
            <h1 className="text-4xl font-semibold text-white sm:text-5xl">
              Speak with our integrated facilities specialists.
            </h1>
            <p className="text-base leading-7 text-slate-300">
              Whether you manage a single asset or a multi-site portfolio, our consultants will engineer a solution aligned with your operational, financial, and sustainability objectives.
            </p>
          </div>
        </section>

        <section className="py-24">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-10">
              <div className="space-y-4">
                <span className="text-xs font-semibold uppercase tracking-[0.32em] text-sky-300">
                  Offices
                </span>
                <p className="text-base leading-7 text-slate-300">
                  Our operations span all seven emirates, with dedicated mobilization teams ensuring rapid deployment. Visit or connect with our regional offices.
                </p>
              </div>
              <div className="space-y-6">
                {offices.map((office) => (
                  <div key={office.city} className="rounded-3xl border border-white/5 bg-slate-900/70 p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-300">{office.city}</p>
                    <p className="mt-3 text-sm text-slate-300">{office.address}</p>
                    <div className="mt-4 space-y-1 text-sm text-white">
                      <a href={`tel:${office.phone}`} className="block">
                        {office.phone}
                      </a>
                      <a href={`mailto:${office.email}`} className="block">
                        {office.email}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
              <div className="rounded-3xl border border-sky-500/20 bg-slate-900/70 p-6 shadow-lg shadow-sky-500/10">
                <p className="text-xs font-semibold uppercase tracking-[0.32em] text-sky-300">
                  Request Proposal
                </p>
                <p className="mt-4 text-lg font-semibold text-white">
                  Email hello@znzfacilities.com with property details, floor area, and current service requirements. We’ll respond with an initial assessment within 24 hours.
                </p>
              </div>
            </div>

            <div className="space-y-8">
              <div className="rounded-3xl border border-white/5 bg-slate-900/70 p-8">
                <span className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-300">
                  Connect
                </span>
                <div className="mt-6 space-y-6 text-sm text-slate-300">
                  {contactMethods.map((method) => (
                    <div key={method.label}>
                      <p className="text-xs uppercase tracking-[0.28em] text-slate-400">{method.label}</p>
                      <p className="mt-2 text-base text-white">{method.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-3xl border border-white/5 bg-slate-900/70 p-8">
                <span className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-300">
                  Vendor Partnerships
                </span>
                <p className="mt-4 text-sm leading-6 text-slate-300">
                  We collaborate with specialist providers for niche services including façade access, robotics, and renewable energy systems. Email procurement@znzfacilities.com to register as a vendor.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-white/5 py-24">
          <div className="mx-auto max-w-5xl space-y-10 px-6 text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.32em] text-sky-300">
              Work With Us
            </span>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              Schedule a consultation or site survey.
            </h2>
            <p className="text-base leading-7 text-slate-300">
              Share your contact details, property type, and current challenges. Our consultants will tailor a proposal aligned with your budget, SLA, and sustainability targets.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="mailto:hello@znzfacilities.com"
                className="brand-gradient flex w-full items-center justify-center rounded-full px-8 py-3 text-sm font-semibold uppercase tracking-[0.22em] text-white shadow-lg shadow-sky-500/30 transition hover:opacity-90 sm:w-auto"
              >
                Email Us
              </a>
              <a
                href="tel:+97145879779"
                className="flex w-full items-center justify-center rounded-full border border-white/15 px-8 py-3 text-sm font-semibold uppercase tracking-[0.22em] text-slate-100 transition hover:border-sky-400 hover:text-white sm:w-auto"
              >
                Speak Now
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}