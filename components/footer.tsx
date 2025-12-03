export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-slate-950">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 text-sm text-slate-300 md:grid-cols-[1.4fr_0.8fr_0.8fr] md:px-6">
        <div className="space-y-6">
          <div>
            <div className="brand-gradient grid h-12 w-12 place-items-center rounded-xl text-lg font-semibold uppercase tracking-tight text-white shadow-lg shadow-sky-500/30">
              Z
            </div>
            <h3 className="mt-5 text-xl font-semibold text-white">ZNZ Facilities</h3>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              Integrated soft and hard services tailored for commercial, residential, and hospitality environments across the UAE.
            </p>
          </div>
          <div className="space-y-2 text-sm">
            <p className="text-white">Head Office</p>
            <p>Unit 15, Warehouse City, Dubai Investment Park 2</p>
            <p>Dubai, United Arab Emirates</p>
          </div>
          <div className="space-y-1 text-sm">
            <a href="mailto:hello@znzfacilities.com" className="block transition hover:text-white">
              hello@znzfacilities.com
            </a>
            <a href="tel:+97145879779" className="block transition hover:text-white">
              +971 4 587 9779
            </a>
          </div>
        </div>
        <div className="space-y-4">
          <h4 className="text-sm font-semibold uppercase tracking-[0.26em] text-sky-300">
            Services
          </h4>
          <ul className="space-y-3 text-sm">
            <li>Facilities Management</li>
            <li>Building Maintenance</li>
            <li>MEP Services</li>
            <li>Cleaning &amp; Housekeeping</li>
            <li>Security Services</li>
            <li>Fit-out &amp; Refurbishment</li>
          </ul>
        </div>
        <div className="space-y-4">
          <h4 className="text-sm font-semibold uppercase tracking-[0.26em] text-sky-300">
            Quick Links
          </h4>
          <ul className="space-y-3 text-sm">
            <li>
              <a href="#services" className="transition hover:text-white">
                Our Services
              </a>
            </li>
            <li>
              <a href="#industries" className="transition hover:text-white">
                Industries Served
              </a>
            </li>
            <li>
              <a href="#projects" className="transition hover:text-white">
                Featured Projects
              </a>
            </li>
            <li>
              <a href="#contact" className="transition hover:text-white">
                Contact
              </a>
            </li>
            <li>
              <a href="#careers" className="transition hover:text-white">
                Careers
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/5">
        <div className="mx-auto flex max-w-6xl flex-col-reverse items-center justify-between gap-4 px-4 py-8 text-xs uppercase tracking-[0.24em] text-slate-500 sm:flex-row sm:px-6">
          <p>© {new Date().getFullYear()} ZNZ Facilities. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#privacy" className="transition hover:text-white">
              Privacy Policy
            </a>
            <a href="#terms" className="transition hover:text-white">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}