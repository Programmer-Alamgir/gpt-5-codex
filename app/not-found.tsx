import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-6 text-center text-slate-200">
      <p className="text-xs font-semibold uppercase tracking-[0.32em] text-sky-300">
        Page Missing
      </p>
      <h1 className="mt-4 text-4xl font-semibold text-white">We couldn’t find the page you’re looking for.</h1>
      <p className="mt-4 max-w-xl text-base leading-7 text-slate-400">
        Return to the homepage to explore our facilities management solutions and discover how we can support your assets.
      </p>
      <Link
        href="/"
        className="mt-8 brand-gradient rounded-full px-8 py-3 text-sm font-semibold uppercase tracking-[0.24em] text-white shadow-lg shadow-sky-500/30 transition hover:opacity-90"
      >
        Back to Home
      </Link>
    </main>
  );
}