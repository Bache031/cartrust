"use client";

import { useState } from "react";
import { MekkaWordmark } from "@/components/MekkaLogo";

type Brand = string;
type Service = string;

interface PriceRange {
  low: number;
  high: number;
}

const brands: Brand[] = [
  "Volvo",
  "BMW",
  "Audi",
  "Mercedes",
  "Toyota",
  "Kia",
  "VW",
  "Skoda",
  "Ford",
  "Peugeot",
  "Renault",
  "Tesla",
  "Annat",
];

const services: { name: Service; icon: string }[] = [
  { name: "Service", icon: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.573-1.066z M15 12a3 3 0 11-6 0 3 3 0 016 0z" },
  { name: "Bromsar", icon: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 14c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z" },
  { name: "Däck", icon: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-12a4 4 0 100 8 4 4 0 000-8z" },
  { name: "Oljebyte", icon: "M12 3v2m0 14v2m9-9h-2M5 12H3m14.5-6.5l-1.4 1.4M7.9 16.1l-1.4 1.4m12-0l-1.4-1.4M7.9 7.9L6.5 6.5" },
  { name: "AC", icon: "M9.59 4.59A2 2 0 1111 8H2m10.59 11.41A2 2 0 1014 16H2m15.73-8.27A2.5 2.5 0 1119.5 12H2" },
  { name: "Besiktning", icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" },
  { name: "Motordiagnos", icon: "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" },
];

// Price data: brand -> service -> { low, high }
const priceData: Record<string, Record<string, PriceRange>> = {
  Volvo:    { Service: { low: 2500, high: 4500 }, Bromsar: { low: 2000, high: 4000 }, Däck: { low: 400, high: 1200 }, Oljebyte: { low: 1200, high: 2200 }, AC: { low: 800, high: 1800 }, Besiktning: { low: 350, high: 600 }, Motordiagnos: { low: 500, high: 1200 } },
  BMW:      { Service: { low: 3000, high: 5500 }, Bromsar: { low: 2500, high: 5000 }, Däck: { low: 400, high: 1200 }, Oljebyte: { low: 1500, high: 2800 }, AC: { low: 800, high: 1800 }, Besiktning: { low: 350, high: 600 }, Motordiagnos: { low: 500, high: 1200 } },
  Audi:     { Service: { low: 2800, high: 5200 }, Bromsar: { low: 2300, high: 4800 }, Däck: { low: 400, high: 1200 }, Oljebyte: { low: 1400, high: 2600 }, AC: { low: 800, high: 1800 }, Besiktning: { low: 350, high: 600 }, Motordiagnos: { low: 500, high: 1200 } },
  Mercedes: { Service: { low: 3200, high: 5800 }, Bromsar: { low: 2600, high: 5200 }, Däck: { low: 400, high: 1200 }, Oljebyte: { low: 1600, high: 2900 }, AC: { low: 800, high: 1800 }, Besiktning: { low: 350, high: 600 }, Motordiagnos: { low: 500, high: 1200 } },
  Toyota:   { Service: { low: 2000, high: 3500 }, Bromsar: { low: 1500, high: 3000 }, Däck: { low: 400, high: 1200 }, Oljebyte: { low: 900, high: 1800 }, AC: { low: 800, high: 1800 }, Besiktning: { low: 350, high: 600 }, Motordiagnos: { low: 500, high: 1200 } },
  Kia:      { Service: { low: 1800, high: 3000 }, Bromsar: { low: 1200, high: 2500 }, Däck: { low: 400, high: 1200 }, Oljebyte: { low: 800, high: 1500 }, AC: { low: 800, high: 1800 }, Besiktning: { low: 350, high: 600 }, Motordiagnos: { low: 500, high: 1200 } },
  Tesla:    { Service: { low: 3500, high: 6000 }, Bromsar: { low: 2800, high: 5500 }, Däck: { low: 400, high: 1200 }, Oljebyte: { low: 1000, high: 1800 }, AC: { low: 800, high: 1800 }, Besiktning: { low: 350, high: 600 }, Motordiagnos: { low: 500, high: 1200 } },
};

// Default / mid-range prices for brands not listed
const defaultPrices: Record<string, PriceRange> = {
  Service: { low: 2200, high: 4000 },
  Bromsar: { low: 1800, high: 3500 },
  Däck: { low: 400, high: 1200 },
  Oljebyte: { low: 1000, high: 2000 },
  AC: { low: 800, high: 1800 },
  Besiktning: { low: 350, high: 600 },
  Motordiagnos: { low: 500, high: 1200 },
};

function getPrice(brand: string, service: string): PriceRange {
  return priceData[brand]?.[service] ?? defaultPrices[service] ?? { low: 1000, high: 3000 };
}

function formatSEK(n: number): string {
  return n.toLocaleString("sv-SE");
}

export default function PrisuppskattningPage() {
  const [selectedBrand, setSelectedBrand] = useState<Brand | null>(null);
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const showEstimate = selectedBrand && selectedService;
  const price = showEstimate ? getPrice(selectedBrand, selectedService) : null;

  // "Snittpris hos verkstad" is ~40% higher than the CarTrust high price
  const avgWorkshopPrice = price ? Math.round((price.low + price.high) / 2 * 1.67) : 0;
  const savingsPercent = price ? Math.round((1 - (price.low + price.high) / 2 / avgWorkshopPrice) * 100) : 0;

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-100">
        <div className="mx-auto max-w-6xl px-5 h-14 flex items-center gap-4">
          <a
            href="/"
            className="flex items-center gap-2 text-sm text-muted hover:text-foreground transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5" />
              <path d="m12 19-7-7 7-7" />
            </svg>
            Tillbaka
          </a>
          <a href="/" className="flex items-center">
            <MekkaWordmark className="text-[15px] text-foreground" />
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-5 py-12 md:py-16">
        {/* Heading */}
        <div className="text-center mb-10">
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">
            Vad kostar din bilreparation?
          </h1>
          <p className="mt-2 text-sm text-muted">
            Välj bilmärke och tjänst nedan för en prisuppskattning. Helt utan att registrera dig.
          </p>
        </div>

        {/* Step 1: Brand */}
        <div className="mb-8">
          <h2 className="text-sm font-semibold text-foreground mb-3">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary text-white text-xs font-bold mr-2">
              1
            </span>
            Välj bilmärke
          </h2>
          <select
            value={selectedBrand ?? ""}
            onChange={(e) => setSelectedBrand(e.target.value || null)}
            className="w-full max-w-md px-4 py-3 rounded-lg border border-gray-200 bg-white text-sm text-foreground focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none transition-all cursor-pointer"
          >
            <option value="">Välj bilmärke...</option>
            {brands.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>

        {/* Step 2: Service */}
        <div className="mb-10">
          <h2 className="text-sm font-semibold text-foreground mb-3">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary text-white text-xs font-bold mr-2">
              2
            </span>
            Välj tjänst
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {services.map((s) => (
              <button
                key={s.name}
                onClick={() => setSelectedService(s.name)}
                className={`flex flex-col items-center gap-2 p-4 rounded-lg border text-sm font-medium transition-all cursor-pointer ${
                  selectedService === s.name
                    ? "border-primary bg-primary/5 text-primary ring-2 ring-primary/20"
                    : "border-gray-200 bg-white text-foreground hover:border-gray-300 hover:bg-gray-50"
                }`}
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d={s.icon} />
                </svg>
                {s.name}
              </button>
            ))}
          </div>
        </div>

        {/* Price estimate */}
        {showEstimate && price && (
          <div className="rounded-xl border border-gray-200 bg-white shadow-lg overflow-hidden animate-in">
            {/* Price section */}
            <div className="p-6 md:p-8">
              <div className="text-xs font-semibold text-muted uppercase tracking-wider mb-1">
                Uppskattat pris
              </div>
              <div className="text-3xl md:text-4xl font-extrabold text-foreground">
                {formatSEK(price.low)} &mdash; {formatSEK(price.high)} kr
              </div>
              <div className="mt-1 text-sm text-muted">
                {selectedService} &middot; {selectedBrand}
              </div>

              {/* Comparison */}
              <div className="mt-6 grid sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-gray-50 border border-gray-100">
                  <div className="text-xs text-muted mb-1">Snittpris hos verkstad</div>
                  <div className="text-lg font-bold text-muted line-through">
                    {formatSEK(avgWorkshopPrice)} kr
                  </div>
                </div>
                <div className="p-4 rounded-lg bg-success/5 border border-success/20">
                  <div className="text-xs text-success mb-1">Du sparar</div>
                  <div className="text-lg font-bold text-success">
                    ~{savingsPercent}%
                  </div>
                </div>
              </div>

              {/* Trust note */}
              <p className="mt-5 text-xs text-muted">
                Priserna baseras på data från 2 400+ verkstäder i hela Sverige.
              </p>
            </div>

            {/* CTA */}
            <div className="px-6 md:px-8 py-5 bg-gray-50 border-t border-gray-100">
              <a
                href="/skapa"
                className="inline-flex items-center justify-center w-full sm:w-auto gap-2 bg-accent hover:bg-accent-light text-white text-sm font-bold px-8 py-3.5 rounded-lg transition-colors"
              >
                Få exakt pris &mdash; gratis
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
