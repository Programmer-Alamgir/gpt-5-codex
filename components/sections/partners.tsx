const partners = [
  "Emaar",
  "Dubai Properties",
  "Nakheel",
  "Aldar",
  "Mall of the Emirates",
  "Hilton",
  "Aramex",
];

export default function Partners() {
  return (
    <section className="border-y border-white/5 bg-slate-950/95 py-12">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-6 px-4 text-sm font-semibold uppercase tracking-[0.28em] text-slate-500 md:px-6">
        {partners.map((partner) => (
          <span
            key={partner}
            className="rounded-full border border-white/10 bg-slate-900/60 px-5 py-2 text-xs text-slate-300"
          >
            {partner}
          </span>
        ))}
      </div>
    </section>
  );
}