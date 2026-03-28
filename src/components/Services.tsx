/* eslint-disable @next/next/no-img-element */

const services = [
  {
    name: "Bilservice",
    price: "från 849 kr",
    save: "spara ~60%",
    slug: "bilservice",
    img: "https://images.unsplash.com/photo-1625047509248-ec889cbff17f?w=600&h=400&fit=crop&q=80",
  },
  {
    name: "Bromsar",
    price: "från 990 kr",
    save: "spara ~65%",
    slug: "bromsar",
    img: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=600&h=400&fit=crop&q=80",
  },
  {
    name: "Däck & hjulbyte",
    price: "från 149 kr",
    save: "spara ~70%",
    slug: "dack",
    img: "https://images.unsplash.com/photo-1578844251758-2f71da64c96f?w=600&h=400&fit=crop&q=80",
  },
  {
    name: "Oljebyte",
    price: "från 649 kr",
    save: "spara ~60%",
    slug: "oljebyte",
    img: "https://images.unsplash.com/photo-1615906655593-ad0386982a0f?w=600&h=400&fit=crop&q=80",
  },
  {
    name: "AC-service",
    price: "från 490 kr",
    save: "spara ~55%",
    slug: "ac-service",
    img: "https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?w=600&h=400&fit=crop&q=80",
  },
  {
    name: "Besiktning",
    price: "från 299 kr",
    save: "lägsta pris",
    slug: "besiktning",
    img: "https://images.unsplash.com/photo-1606577924006-27d39b132ae2?w=600&h=400&fit=crop&q=80",
  },
];

export default function Services() {
  return (
    <section id="tjanster" className="py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground">
            Populära tjänster
          </h2>
          <p className="mt-3 text-base text-muted">
            Jämför pris och boka direkt. Bindande fastpris på alla tjänster.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-5 md:gap-6">
          {services.map((s) => (
            <a
              key={s.slug}
              href={`/tjanster/${s.slug}`}
              className="group rounded-xl border border-gray-200 bg-white overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-gray-200/60 hover:-translate-y-1"
            >
              {/* Image — 3:2 aspect ratio */}
              <div className="relative aspect-[3/2] overflow-hidden bg-gray-100">
                <img
                  src={s.img}
                  alt={s.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 right-3 text-[11px] font-bold text-white bg-accent px-2.5 py-1 rounded-full shadow-sm">
                  {s.save}
                </span>
              </div>

              {/* Info */}
              <div className="p-4 md:p-5">
                <h3 className="text-sm md:text-base font-semibold text-foreground group-hover:text-primary transition-colors">
                  {s.name}
                </h3>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-sm text-muted font-medium">
                    {s.price}
                  </span>
                  <span className="text-xs font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Jämför pris &rarr;
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Bottom link */}
        <div className="mt-10 text-center">
          <a
            href="/skapa"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-dark transition-colors"
          >
            Visa alla tjänster
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
