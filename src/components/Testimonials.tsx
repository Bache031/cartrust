"use client";

import { useState } from "react";
import { TrustpilotStars, TrustpilotLogo } from "./BrandLogos";

const reviews = [
  {
    name: "Erik L.",
    loc: "Stockholm",
    text: "Sparade 2 800 kr på bromsbytet. Priset stämde exakt med offerten.",
    save: "2 800",
    initials: "EL",
    color: "bg-blue-100 text-blue-700",
  },
  {
    name: "Sara J.",
    loc: "Göteborg",
    text: "Tre offerter inom en timme. Skönt att slippa ringa runt till verkstäder.",
    save: "1 950",
    initials: "SJ",
    color: "bg-emerald-100 text-emerald-700",
  },
  {
    name: "Mohammed A.",
    loc: "Malmö",
    text: "Använde hämta & lämna. Bilen var klar efter lunch utan att jag behövde ta ledigt.",
    save: "3 200",
    initials: "MA",
    color: "bg-amber-100 text-amber-700",
  },
  {
    name: "Anna B.",
    loc: "Uppsala",
    text: "Mekanikern kom hem och bytte däck på 30 min. Betalade med Swish direkt.",
    save: "1 400",
    initials: "AB",
    color: "bg-purple-100 text-purple-700",
  },
  {
    name: "Lars O.",
    loc: "Västerås",
    text: "Service på Volvo XC60 — 2 500 kr billigare via CarTrust än hos min vanliga verkstad.",
    save: "2 500",
    initials: "LO",
    color: "bg-red-100 text-red-700",
  },
  {
    name: "Karin S.",
    loc: "Helsingborg",
    text: "Snabbt och smidigt. Hade offerter inom 45 minuter. Bokade direkt.",
    save: "1 800",
    initials: "KS",
    color: "bg-cyan-100 text-cyan-700",
  },
  {
    name: "Ali M.",
    loc: "Norrköping",
    text: "Fick video från verkstaden som visade bromsskivorna. Trygg känsla.",
    save: "2 200",
    initials: "AM",
    color: "bg-indigo-100 text-indigo-700",
  },
  {
    name: "Lina P.",
    loc: "Lund",
    text: "Första gången jag faktiskt förstod vad jag betalade för. Tack CarTrust.",
    save: "1 600",
    initials: "LP",
    color: "bg-pink-100 text-pink-700",
  },
];

export default function Testimonials() {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? reviews : reviews.slice(0, 4);

  return (
    <section id="omdomen" className="py-20 md:py-24 bg-gray-50">
      <div className="mx-auto max-w-6xl px-5">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">
              Vad kunderna säger
            </h2>
            <p className="mt-2 text-base text-muted">
              Verifierade omdömen från riktiga kunder.
            </p>
          </div>

          {/* Trustpilot badge — more prominent */}
          <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl px-5 py-3 shadow-sm">
            <TrustpilotStars />
            <div className="leading-tight">
              <span className="text-sm font-bold text-foreground">4.8</span>
              <span className="text-sm text-muted">/5</span>
              <span className="text-xs text-muted ml-1">&middot; 12 400+ omdömen</span>
            </div>
            <div className="ml-2 pl-3 border-l border-gray-200">
              <TrustpilotLogo />
            </div>
          </div>
        </div>

        {/* Reviews grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {visible.map((r) => (
            <div
              key={r.name}
              className="p-6 rounded-xl border border-gray-200 bg-white transition-all duration-300 hover:shadow-md hover:shadow-gray-200/60"
            >
              {/* Big quote mark */}
              <div className="text-4xl leading-none font-serif text-primary/20 mb-2">
                &ldquo;
              </div>

              {/* Stars */}
              <div className="flex gap-[2px] mb-3">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="#f59e0b"
                  >
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                ))}
              </div>

              {/* Text */}
              <p className="text-sm text-foreground leading-relaxed min-h-[3.5rem]">
                {r.text}
              </p>

              {/* Author */}
              <div className="mt-5 pt-4 border-t border-gray-100 flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold ${r.color}`}
                >
                  {r.initials}
                </div>
                <div className="flex-1">
                  <div className="text-sm font-semibold text-foreground">
                    {r.name}
                  </div>
                  <div className="text-xs text-muted">{r.loc}</div>
                </div>
                <span className="text-xs font-bold text-accent">
                  -{r.save} kr
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Show more toggle */}
        {!showAll && (
          <div className="mt-10 text-center">
            <button
              onClick={() => setShowAll(true)}
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-dark transition-colors cursor-pointer"
            >
              Visa fler omdömen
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
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
