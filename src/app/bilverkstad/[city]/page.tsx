"use client";

import { useParams } from "next/navigation";
import { MekkaWordmark } from "@/components/MekkaLogo";

interface CityData {
  name: string;
  count: number;
}

const cities: Record<string, CityData> = {
  stockholm: { name: "Stockholm", count: 340 },
  goteborg: { name: "Göteborg", count: 210 },
  malmo: { name: "Malmö", count: 165 },
  uppsala: { name: "Uppsala", count: 85 },
  linkoping: { name: "Linköping", count: 62 },
  vasteras: { name: "Västerås", count: 54 },
  orebro: { name: "Örebro", count: 48 },
  helsingborg: { name: "Helsingborg", count: 72 },
  norrkoping: { name: "Norrköping", count: 45 },
  jonkoping: { name: "Jönköping", count: 38 },
  umea: { name: "Umeå", count: 32 },
  lund: { name: "Lund", count: 41 },
};

const popularServices = [
  { name: "Bilservice", slug: "bilservice", price: "från 997 kr" },
  { name: "Bromsar", slug: "bromsar", price: "från 1 290 kr" },
  { name: "Däck & hjulbyte", slug: "dack", price: "från 199 kr" },
  { name: "Oljebyte", slug: "oljebyte", price: "från 799 kr" },
  { name: "AC-service", slug: "ac-service", price: "från 690 kr" },
  { name: "Besiktning", slug: "besiktning", price: "från 350 kr" },
];

// City price multipliers (Stockholm = base, smaller cities slightly cheaper)
const cityPriceMultiplier: Record<string, number> = {
  stockholm: 1.0,
  goteborg: 0.95,
  malmo: 0.93,
  uppsala: 0.90,
  linkoping: 0.88,
  vasteras: 0.87,
  orebro: 0.87,
  helsingborg: 0.91,
  norrkoping: 0.86,
  jonkoping: 0.85,
  umea: 0.88,
  lund: 0.92,
};

const basePrices = [
  { service: "Service", price: 3200 },
  { service: "Bromsar", price: 2800 },
  { service: "Oljebyte", price: 1600 },
  { service: "Däckbyte", price: 750 },
];

function formatSEK(n: number): string {
  return Math.round(n).toLocaleString("sv-SE");
}

const trustItems = [
  {
    title: "Bindande fastpris",
    desc: "Du vet alltid vad det kostar innan du bokar. Inga dolda avgifter.",
  },
  {
    title: "3 års garanti",
    desc: "Alla reparationer omfattas av 3 års garanti på arbete och delar.",
  },
  {
    title: "Verifierade verkstäder",
    desc: "Alla verkstäder är kontrollerade och godkända av CarTrust.",
  },
];

export default function CityPage() {
  const params = useParams<{ city: string }>();
  const city = cities[params.city];

  if (!city) {
    return (
      <div className="min-h-screen bg-white">
        <header className="bg-white border-b border-gray-100">
          <div className="mx-auto max-w-6xl px-5 h-14 flex items-center justify-between">
            <a href="/" className="flex items-center">
              <MekkaWordmark className="text-[15px] text-foreground" />
            </a>
            <a href="/logga-in" className="text-xs text-muted hover:text-foreground transition-colors">Logga in</a>
          </div>
        </header>
        <main className="py-20 text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Staden hittades inte</h1>
          <p className="text-sm text-muted mb-6">Vi kunde inte hitta den stad du letar efter.</p>
          <a href="/" className="text-sm text-primary hover:underline">&larr; Tillbaka till startsidan</a>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-100">
        <div className="mx-auto max-w-6xl px-5 h-14 flex items-center justify-between">
          <a href="/" className="flex items-center">
            <MekkaWordmark className="text-[15px] text-foreground" />
          </a>
          <a href="/logga-in" className="text-xs text-muted hover:text-foreground transition-colors">Logga in</a>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-dark text-white py-14 md:py-18">
        <div className="mx-auto max-w-6xl px-5">
          <h1 className="text-2xl md:text-3xl font-bold mb-2">Bilverkstad i {city.name}</h1>
          <p className="text-sm text-gray-300 mb-8">
            {city.count} verifierade verkstäder i {city.name}
          </p>

          {/* Search bar */}
          <div className="flex flex-col sm:flex-row gap-3 max-w-lg">
            <input
              type="text"
              placeholder="Ange registreringsnummer"
              className="flex-1 px-4 py-3 rounded-md text-sm text-foreground bg-white border-0 outline-none placeholder:text-gray-400"
            />
            <a
              href="/skapa"
              className="inline-flex items-center justify-center bg-accent hover:bg-accent/90 text-white text-sm font-semibold px-5 py-3 rounded-md transition-colors whitespace-nowrap"
            >
              Få offerter i {city.name}
            </a>
          </div>
        </div>
      </section>

      {/* Populära tjänster */}
      <section className="py-14 md:py-16">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-xl font-bold text-foreground mb-6">Populära tjänster i {city.name}</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {popularServices.map((s) => (
              <a
                key={s.slug}
                href={`/tjanster/${s.slug}`}
                className="group flex items-center justify-between gap-2 p-4 rounded-md border border-gray-200 bg-white hover:border-gray-300 transition-colors"
              >
                <div>
                  <div className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                    {s.name}
                  </div>
                  <div className="text-xs text-muted mt-0.5">{s.price}</div>
                </div>
                <svg className="w-4 h-4 text-muted group-hover:text-primary transition-colors flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Snittpris i staden */}
      <section className="py-14 md:py-16 border-t border-gray-100">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-xl font-bold text-foreground mb-6">
            Snittpris i {city.name}
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full max-w-lg text-left">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-xs font-semibold text-muted uppercase tracking-wider pb-3 pr-8">Tjänst</th>
                  <th className="text-xs font-semibold text-muted uppercase tracking-wider pb-3">Snittpris</th>
                </tr>
              </thead>
              <tbody>
                {basePrices.map((row) => {
                  const multiplier = cityPriceMultiplier[params.city] ?? 0.90;
                  const adjusted = row.price * multiplier;
                  return (
                    <tr key={row.service} className="border-b border-gray-100">
                      <td className="py-3.5 pr-8 text-sm font-medium text-foreground">{row.service}</td>
                      <td className="py-3.5 text-sm text-foreground">{formatSEK(adjusted)} kr</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-5 text-xs text-muted leading-relaxed max-w-lg">
            Priserna baseras på offerter från verkstäder i {city.name}. Ditt pris kan variera beroende på bilmodell och tjänstens omfattning.
          </p>
        </div>
      </section>

      {/* Trust section */}
      <section className="py-14 md:py-16 bg-gray-50">
        <div className="mx-auto max-w-6xl px-5">
          <div className="grid md:grid-cols-3 gap-4">
            {trustItems.map((item) => (
              <div key={item.title} className="p-5 bg-white rounded-md border border-gray-200">
                <svg className="w-6 h-6 text-primary mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <h3 className="text-sm font-semibold text-foreground mb-1">{item.title}</h3>
                <p className="text-xs text-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer link */}
      <div className="py-8 border-t border-gray-100">
        <div className="mx-auto max-w-6xl px-5">
          <a href="/" className="text-sm text-primary hover:underline">&larr; Tillbaka till startsidan</a>
        </div>
      </div>
    </div>
  );
}
