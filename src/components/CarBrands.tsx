/* eslint-disable @next/next/no-img-element */
"use client";

/* Only brands that have verified real SVG logos from Simple Icons or WorldVectorLogo */
const brands = [
  { name: "Volvo", slug: "volvo" },
  { name: "Volkswagen", slug: "volkswagen" },
  { name: "BMW", slug: "bmw" },
  { name: "Audi", slug: "audi" },
  { name: "Toyota", slug: "toyota" },
  { name: "Kia", slug: "kia" },
  { name: "Hyundai", slug: "hyundai" },
  { name: "Skoda", slug: "skoda" },
  { name: "Ford", slug: "ford" },
  { name: "Peugeot", slug: "peugeot" },
  { name: "Renault", slug: "renault" },
  { name: "Tesla", slug: "tesla" },
  { name: "Nissan", slug: "nissan" },
  { name: "Mazda", slug: "mazda" },
  { name: "Opel", slug: "opel" },
  { name: "Honda", slug: "honda" },
  { name: "MINI", slug: "mini" },
  { name: "Citroën", slug: "citroen" },
  { name: "Fiat", slug: "fiat" },
  { name: "Suzuki", slug: "suzuki" },
  { name: "Seat", slug: "seat" },
  { name: "Dacia", slug: "dacia" },
  { name: "Porsche", slug: "porsche" },
  { name: "Subaru", slug: "subaru" },
  { name: "Mitsubishi", slug: "mitsubishi" },
  { name: "Jeep", slug: "jeep" },
  { name: "MG", slug: "mg" },
];

export default function CarBrands() {
  return (
    <section className="py-14 md:py-16 bg-gray-50">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="text-xl md:text-2xl font-bold">Service för alla bilmärken</h2>
        <p className="mt-1.5 text-sm text-muted">Vi hjälper dig oavsett vilken bil du kör. Välj ditt märke nedan.</p>

        <div className="mt-6 grid grid-cols-3 sm:grid-cols-5 md:grid-cols-9 gap-2">
          {brands.map((b) => (
            <a
              key={b.slug}
              href={`/bilmarken/${b.slug}`}
              className="flex flex-col items-center justify-center gap-2 py-3 px-1 rounded-lg bg-white border border-gray-200 hover:border-gray-300 hover:shadow-sm transition-all group"
            >
              <img
                src={`/logos/brands/${b.slug}.svg`}
                alt={b.name}
                className="h-7 w-auto max-w-[40px] object-contain opacity-60 group-hover:opacity-100 transition-opacity"
              />
              <span className="text-[10px] text-gray-500 group-hover:text-foreground transition-colors leading-tight text-center">
                {b.name}
              </span>
            </a>
          ))}
        </div>

        <p className="mt-4 text-center text-xs text-muted">
          + Mercedes-Benz, Lexus, Jaguar, Land Rover, Alfa Romeo och alla andra märken.{" "}
          <a href="/skapa" className="text-primary hover:underline">Sök på ditt regnr</a>
        </p>
      </div>
    </section>
  );
}
