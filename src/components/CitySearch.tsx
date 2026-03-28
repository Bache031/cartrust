const cities = [
  { name: "Stockholm", slug: "stockholm", count: "340" },
  { name: "Göteborg", slug: "goteborg", count: "210" },
  { name: "Malmö", slug: "malmo", count: "165" },
  { name: "Uppsala", slug: "uppsala", count: "85" },
  { name: "Linköping", slug: "linkoping", count: "62" },
  { name: "Västerås", slug: "vasteras", count: "54" },
  { name: "Örebro", slug: "orebro", count: "48" },
  { name: "Helsingborg", slug: "helsingborg", count: "42" },
  { name: "Norrköping", slug: "norrkoping", count: "38" },
  { name: "Jönköping", slug: "jonkoping", count: "35" },
  { name: "Umeå", slug: "umea", count: "30" },
  { name: "Lund", slug: "lund", count: "28" },
];

export default function CitySearch() {
  return (
    <section className="py-14 md:py-16">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="text-xl md:text-2xl font-bold">Hitta verkstad i din stad</h2>
        <p className="mt-1.5 text-sm text-muted">
          Vi har verifierade verkstäder i hela Sverige.
        </p>

        <div className="mt-6 grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-2.5">
          {cities.map((c) => (
            <a
              key={c.slug}
              href={`/bilverkstad/${c.slug}`}
              className="flex items-center justify-between p-3.5 rounded-md border border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm transition-all group"
            >
              <div>
                <div className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">{c.name}</div>
                <div className="text-[11px] text-muted">{c.count} verkstäder</div>
              </div>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" className="group-hover:stroke-primary transition-colors"><polyline points="9 18 15 12 9 6" /></svg>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
