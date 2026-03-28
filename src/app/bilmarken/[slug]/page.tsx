/* eslint-disable @next/next/no-img-element */
"use client";

import { useParams } from "next/navigation";
import { MekkaWordmark } from "@/components/MekkaLogo";

/* ------------------------------------------------------------------ */
/*  Brand data                                                         */
/* ------------------------------------------------------------------ */

interface BrandInfo {
  name: string;
  models: string[];
  prices: {
    storService: number;
    oljebyte: number;
    bromsbyte: number;
    dackbyte: number;
    acService: number;
  };
}

const brandData: Record<string, BrandInfo> = {
  volvo: {
    name: "Volvo",
    models: ["V60", "V90", "XC40", "XC60", "XC90", "S60", "V40", "C40"],
    prices: { storService: 4990, oljebyte: 1490, bromsbyte: 3290, dackbyte: 590, acService: 1290 },
  },
  volkswagen: {
    name: "Volkswagen",
    models: ["Golf", "Passat", "Tiguan", "T-Cross", "ID.3", "ID.4", "Polo", "Touran"],
    prices: { storService: 4490, oljebyte: 1290, bromsbyte: 2990, dackbyte: 490, acService: 1190 },
  },
  bmw: {
    name: "BMW",
    models: ["1-serien", "3-serien", "5-serien", "X1", "X3", "X5", "i4", "iX"],
    prices: { storService: 6490, oljebyte: 1890, bromsbyte: 4490, dackbyte: 690, acService: 1590 },
  },
  audi: {
    name: "Audi",
    models: ["A3", "A4", "A6", "Q3", "Q5", "Q7", "e-tron", "A1"],
    prices: { storService: 5990, oljebyte: 1690, bromsbyte: 4190, dackbyte: 650, acService: 1490 },
  },
  mercedes: {
    name: "Mercedes-Benz",
    models: ["A-klass", "C-klass", "E-klass", "GLC", "GLA", "GLE", "EQA", "EQC"],
    prices: { storService: 6990, oljebyte: 1990, bromsbyte: 4790, dackbyte: 750, acService: 1690 },
  },
  toyota: {
    name: "Toyota",
    models: ["Corolla", "Yaris", "RAV4", "C-HR", "Camry", "Hilux", "Aygo", "Prius"],
    prices: { storService: 3990, oljebyte: 1190, bromsbyte: 2690, dackbyte: 450, acService: 1090 },
  },
  kia: {
    name: "Kia",
    models: ["Ceed", "Sportage", "Niro", "EV6", "Picanto", "Stonic", "Sorento"],
    prices: { storService: 3490, oljebyte: 990, bromsbyte: 2390, dackbyte: 390, acService: 990 },
  },
  hyundai: {
    name: "Hyundai",
    models: ["i20", "i30", "Tucson", "Kona", "Ioniq 5", "Santa Fe"],
    prices: { storService: 3590, oljebyte: 1090, bromsbyte: 2490, dackbyte: 420, acService: 990 },
  },
  skoda: {
    name: "Skoda",
    models: ["Octavia", "Superb", "Kodiaq", "Karoq", "Fabia", "Enyaq"],
    prices: { storService: 3990, oljebyte: 1190, bromsbyte: 2690, dackbyte: 450, acService: 1090 },
  },
  ford: {
    name: "Ford",
    models: ["Focus", "Fiesta", "Kuga", "Puma", "Mustang Mach-E", "Transit"],
    prices: { storService: 3990, oljebyte: 1190, bromsbyte: 2790, dackbyte: 490, acService: 1090 },
  },
  peugeot: {
    name: "Peugeot",
    models: ["208", "308", "3008", "2008", "5008", "e-208"],
    prices: { storService: 3790, oljebyte: 1190, bromsbyte: 2590, dackbyte: 450, acService: 1090 },
  },
  renault: {
    name: "Renault",
    models: ["Clio", "Captur", "Megane", "Kadjar", "Zoe", "Arkana"],
    prices: { storService: 3590, oljebyte: 1090, bromsbyte: 2490, dackbyte: 420, acService: 990 },
  },
  nissan: {
    name: "Nissan",
    models: ["Qashqai", "Juke", "Leaf", "X-Trail", "Micra", "Ariya"],
    prices: { storService: 3790, oljebyte: 1190, bromsbyte: 2690, dackbyte: 450, acService: 1090 },
  },
  mazda: {
    name: "Mazda",
    models: ["CX-5", "CX-30", "Mazda3", "Mazda2", "MX-5", "CX-60"],
    prices: { storService: 4290, oljebyte: 1290, bromsbyte: 2890, dackbyte: 490, acService: 1190 },
  },
  opel: {
    name: "Opel",
    models: ["Corsa", "Astra", "Mokka", "Grandland", "Crossland", "Combo"],
    prices: { storService: 3490, oljebyte: 1090, bromsbyte: 2390, dackbyte: 420, acService: 990 },
  },
  honda: {
    name: "Honda",
    models: ["Civic", "CR-V", "Jazz", "HR-V", "Honda e", "ZR-V"],
    prices: { storService: 4190, oljebyte: 1290, bromsbyte: 2890, dackbyte: 490, acService: 1190 },
  },
  mini: {
    name: "MINI",
    models: ["Cooper", "Countryman", "Clubman", "Cabrio", "Electric"],
    prices: { storService: 5490, oljebyte: 1490, bromsbyte: 3490, dackbyte: 590, acService: 1390 },
  },
  citroen: {
    name: "Citroën",
    models: ["C3", "C4", "C5 Aircross", "Berlingo", "ë-C4", "C3 Aircross"],
    prices: { storService: 3590, oljebyte: 1090, bromsbyte: 2490, dackbyte: 420, acService: 990 },
  },
  fiat: {
    name: "Fiat",
    models: ["500", "Panda", "Tipo", "500X", "500e", "Ducato"],
    prices: { storService: 3290, oljebyte: 990, bromsbyte: 2290, dackbyte: 390, acService: 890 },
  },
  suzuki: {
    name: "Suzuki",
    models: ["Swift", "Vitara", "S-Cross", "Ignis", "Jimny", "Across"],
    prices: { storService: 3290, oljebyte: 990, bromsbyte: 2190, dackbyte: 390, acService: 890 },
  },
  seat: {
    name: "Seat",
    models: ["Leon", "Ibiza", "Arona", "Ateca", "Tarraco", "Cupra Formentor"],
    prices: { storService: 3990, oljebyte: 1190, bromsbyte: 2690, dackbyte: 450, acService: 1090 },
  },
  dacia: {
    name: "Dacia",
    models: ["Sandero", "Duster", "Jogger", "Spring", "Logan"],
    prices: { storService: 2790, oljebyte: 890, bromsbyte: 1990, dackbyte: 350, acService: 790 },
  },
  lexus: {
    name: "Lexus",
    models: ["NX", "RX", "UX", "ES", "IS", "LC"],
    prices: { storService: 6490, oljebyte: 1790, bromsbyte: 4290, dackbyte: 690, acService: 1490 },
  },
  tesla: {
    name: "Tesla",
    models: ["Model 3", "Model Y", "Model S", "Model X"],
    prices: { storService: 5990, oljebyte: 0, bromsbyte: 3990, dackbyte: 690, acService: 1590 },
  },
  porsche: {
    name: "Porsche",
    models: ["Cayenne", "Macan", "Taycan", "911", "Panamera", "Boxster"],
    prices: { storService: 8990, oljebyte: 2490, bromsbyte: 5990, dackbyte: 890, acService: 1990 },
  },
  jaguar: {
    name: "Jaguar",
    models: ["F-Pace", "E-Pace", "I-Pace", "XE", "XF", "F-Type"],
    prices: { storService: 6990, oljebyte: 1890, bromsbyte: 4590, dackbyte: 750, acService: 1590 },
  },
  "land-rover": {
    name: "Land Rover",
    models: ["Range Rover", "Discovery", "Defender", "Evoque", "Velar", "Sport"],
    prices: { storService: 7490, oljebyte: 1990, bromsbyte: 4990, dackbyte: 790, acService: 1690 },
  },
  subaru: {
    name: "Subaru",
    models: ["Outback", "Forester", "XV", "Impreza", "Levorg", "BRZ"],
    prices: { storService: 4490, oljebyte: 1390, bromsbyte: 3090, dackbyte: 520, acService: 1190 },
  },
  mitsubishi: {
    name: "Mitsubishi",
    models: ["Outlander", "ASX", "Eclipse Cross", "Space Star", "L200"],
    prices: { storService: 3790, oljebyte: 1190, bromsbyte: 2590, dackbyte: 450, acService: 1090 },
  },
};

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

function fmt(n: number): string {
  if (n === 0) return "—";
  return n.toLocaleString("sv-SE") + " kr";
}

function carTrustPrice(n: number): string {
  if (n === 0) return "—";
  const discounted = Math.round(n * 0.55);
  return discounted.toLocaleString("sv-SE") + " kr";
}

function savings(n: number): string {
  if (n === 0) return "—";
  const saved = n - Math.round(n * 0.55);
  return saved.toLocaleString("sv-SE") + " kr";
}

/* ------------------------------------------------------------------ */
/*  Page component                                                     */
/* ------------------------------------------------------------------ */

export default function BrandPage() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug;
  const brand = brandData[slug];

  if (!brand) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white">
        <h1 className="text-2xl font-bold text-foreground">
          Märket hittades inte
        </h1>
        <p className="mt-2 text-muted text-sm">
          Vi kunde inte hitta det bilmärke du söker.
        </p>
        <a
          href="/"
          className="mt-6 inline-block text-sm font-medium text-white bg-primary hover:bg-primary-dark px-6 py-2.5 rounded-md transition-colors"
        >
          Tillbaka till startsidan
        </a>
      </div>
    );
  }

  const repairRows = [
    { label: "Stor service", price: brand.prices.storService },
    { label: "Oljebyte", price: brand.prices.oljebyte },
    { label: "Bromsbyte", price: brand.prices.bromsbyte },
    { label: "Däckbyte", price: brand.prices.dackbyte },
    { label: "AC-service", price: brand.prices.acService },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* ---- Header ---- */}
      <header className="bg-white border-b border-gray-100">
        <div className="mx-auto max-w-6xl px-5 h-[60px] flex items-center justify-between">
          <a href="/" className="flex items-center">
            <MekkaWordmark className="text-[17px] text-foreground" />
          </a>
          <a
            href="/logga-in"
            className="text-[13px] text-muted hover:text-foreground transition-colors"
          >
            Logga in
          </a>
        </div>
      </header>

      {/* ---- Hero ---- */}
      <section className="bg-dark text-white py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-5 text-center">
          <h1 className="text-2xl md:text-4xl font-bold">
            {brand.name} service &amp; reparation
          </h1>
          <p className="mt-3 text-gray-400 text-sm md:text-base max-w-xl mx-auto">
            Jämför pris på reparationer för din {brand.name}. Få bindande
            fastpris från verifierade verkstäder nära dig.
          </p>
        </div>
      </section>

      {/* ---- Välj din modell ---- */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-xl md:text-2xl font-bold text-foreground">
            Välj din modell
          </h2>
          <p className="mt-1.5 text-sm text-muted">
            Klicka på din modell för att se priser och boka.
          </p>

          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {brand.models.map((model) => (
              <a
                key={model}
                href="/skapa"
                className="group flex items-center justify-between p-4 rounded-lg border border-gray-200 bg-white hover:border-primary hover:shadow-sm transition-all"
              >
                <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                  {brand.name} {model}
                </span>
                <span className="text-xs text-muted group-hover:text-primary transition-colors">
                  Se priser &rarr;
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ---- Vanliga reparationer ---- */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-xl md:text-2xl font-bold text-foreground">
            Vanliga reparationer för {brand.name}
          </h2>
          <p className="mt-1.5 text-sm text-muted">
            Genomsnittspriser baserade på verkstäder i hela Sverige.
          </p>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="py-3 pr-4 font-semibold text-foreground">
                    Tjänst
                  </th>
                  <th className="py-3 pr-4 font-semibold text-foreground">
                    Snittpris
                  </th>
                  <th className="py-3 pr-4 font-semibold text-primary">
                    Via CarTrust
                  </th>
                  <th className="py-3 font-semibold text-accent">
                    Du sparar
                  </th>
                </tr>
              </thead>
              <tbody>
                {repairRows.map((row) => (
                  <tr
                    key={row.label}
                    className="border-b border-gray-100 hover:bg-white transition-colors"
                  >
                    <td className="py-3.5 pr-4 font-medium text-foreground">
                      {row.label}
                    </td>
                    <td className="py-3.5 pr-4 text-muted line-through">
                      {fmt(row.price)}
                    </td>
                    <td className="py-3.5 pr-4 font-semibold text-primary">
                      {carTrustPrice(row.price)}
                    </td>
                    <td className="py-3.5 font-semibold text-accent">
                      {savings(row.price)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ---- CTA ---- */}
      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-5 text-center">
          <h2 className="text-xl md:text-2xl font-bold text-foreground">
            Redo att spara på din {brand.name}?
          </h2>
          <p className="mt-2 text-sm text-muted max-w-md mx-auto">
            Beskriv ditt ärende så matchar vi dig med de bästa verkstäderna i
            ditt område. Helt gratis och utan bindning.
          </p>
          <a
            href="/skapa"
            className="mt-6 inline-block text-sm font-medium text-white bg-primary hover:bg-primary-dark px-8 py-3 rounded-md transition-colors"
          >
            Få offerter för din {brand.name}
          </a>
        </div>
      </section>

      {/* ---- Footer link ---- */}
      <footer className="border-t border-gray-100 py-6">
        <div className="mx-auto max-w-6xl px-5 flex items-center justify-between text-xs text-muted">
          <a href="/" className="hover:text-foreground transition-colors">
            &larr; Tillbaka till startsidan
          </a>
          <span>&copy; {new Date().getFullYear()} CarTrust</span>
        </div>
      </footer>
    </div>
  );
}
