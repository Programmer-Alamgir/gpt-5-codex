"use client";

import { useState } from "react";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "success">("idle");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = Object.fromEntries(data.entries());
    console.info("Contact submission", payload);
    form.reset();
    setStatus("success");
    setTimeout(() => setStatus("idle"), 4000);
  };

  return (
    <section id="contact" className="bg-slate-950 py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <span className="text-xs font-semibold uppercase tracking-[0.32em] text-sky-300">
            Contact
          </span>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            Plan Your Integrated Facilities Strategy With ZNZ
          </h2>
          <p className="text-base leading-7 text-slate-300">
            Reach out to book a site survey, request a bespoke service package, or schedule a consultation with our solutions team.
          </p>
          <div className="surface-card p-6">
            <div className="space-y-4 text-sm text-slate-200">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Head Office</p>
                <p className="mt-2">Unit 15, Warehouse City</p>
                <p>Dubai Investment Park 2, Dubai, UAE</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Request a proposal</p>
                <a href="mailto:hello@znzfacilities.com" className="mt-2 block text-base font-semibold text-white">
                  hello@znzfacilities.com
                </a>
                <a href="tel:+97145879779" className="text-base font-semibold text-white">
                  +971 4 587 9779
                </a>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Operations support</p>
                <p className="mt-2">24/7 Control Room | +971 52 432 7788</p>
              </div>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="surface-card space-y-6 p-8"
        >
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label htmlFor="name" className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-400">
                Full Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                placeholder="Alex Morgan"
                className="h-12 rounded-xl border border-white/10 bg-slate-950/60 px-4 text-sm text-white outline-none transition focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-400">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="alex@company.com"
                className="h-12 rounded-xl border border-white/10 bg-slate-950/60 px-4 text-sm text-white outline-none transition focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="phone" className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-400">
                Phone
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                placeholder="+971 XX XXX XXXX"
                className="h-12 rounded-xl border border-white/10 bg-slate-950/60 px-4 text-sm text-white outline-none transition focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="company" className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-400">
                Company
              </label>
              <input
                id="company"
                name="company"
                type="text"
                required
                placeholder="Company Name"
                className="h-12 rounded-xl border border-white/10 bg-slate-950/60 px-4 text-sm text-white outline-none transition focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label htmlFor="services" className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-400">
              Services Interested In
            </label>
            <select
              id="services"
              name="services"
              required
              className="h-12 w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 text-sm text-white outline-none transition focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
              defaultValue="Facility Management"
            >
              <option value="Facility Management">Facility Management</option>
              <option value="MEP Maintenance">MEP Maintenance</option>
              <option value="Soft Services">Soft Services</option>
              <option value="Energy & Sustainability">Energy &amp; Sustainability</option>
              <option value="Projects & Fit-out">Projects &amp; Fit-out</option>
            </select>
          </div>
          <div className="space-y-2">
            <label htmlFor="message" className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-400">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              placeholder="Tell us more about your property, current challenges, and timeline."
              className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
            />
          </div>
          <button
            type="submit"
            className="brand-gradient flex w-full items-center justify-center rounded-full px-8 py-3 text-sm font-semibold uppercase tracking-[0.24em] text-white shadow-lg shadow-sky-500/30 transition hover:opacity-90"
          >
            Submit Inquiry
          </button>
          {status === "success" ? (
            <p className="rounded-full border border-sky-500/30 bg-sky-500/10 px-4 py-3 text-center text-xs font-semibold uppercase tracking-[0.26em] text-sky-200">
              Thank you. Our solutions team will contact you shortly.
            </p>
          ) : null}
        </form>
      </div>
    </section>
  );
}