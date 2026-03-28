"use client";

import Link from "next/link";
import { MekkaWordmark } from "@/components/MekkaLogo";

const facts = [
  { label: "Grundat", value: "2026" },
  { label: "Huvudkontor", value: "Stockholm" },
  { label: "Anslutna verkstäder", value: "2 400+" },
  { label: "Kunder", value: "150 000+" },
];

export default function PressPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-100">
        <div className="mx-auto max-w-6xl px-5 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-1.5">
            <MekkaWordmark className="text-base text-foreground" />
          </Link>
          <Link href="/" className="text-sm text-primary hover:underline">
            Tillbaka
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-5 py-12">
        <h1 className="text-2xl md:text-3xl font-bold text-foreground">
          Press & media
        </h1>
        <p className="mt-3 text-sm text-muted leading-relaxed">
          CarTrust är Sveriges ledande plattform för att jämföra bilverkstäder.
          Vi hjälper bilägare att hitta rätt verkstad, jämföra priser och
          spara pengar — med bindande fastpris, AI-diagnos och
          realtidsspårning som standard.
        </p>

        {/* Fakta om CarTrust */}
        <div className="mt-10">
          <h2 className="text-lg font-semibold text-foreground">
            Fakta om CarTrust
          </h2>
          <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
            {facts.map((f) => (
              <div
                key={f.label}
                className="bg-white rounded-lg border border-gray-200 p-4 text-center"
              >
                <div className="text-xl font-bold text-primary">{f.value}</div>
                <div className="mt-1 text-[12px] text-muted">{f.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Ladda ner logotyp */}
        <div className="mt-10">
          <h2 className="text-lg font-semibold text-foreground">
            Ladda ner logotyp
          </h2>
          <p className="mt-2 text-sm text-muted">
            Använd vår logotyp i press och media. Logotypen får inte
            modifieras eller beskäras.
          </p>
          <a
            href="/om"
            className="mt-3 inline-flex items-center gap-2 bg-white border border-gray-200 rounded-md px-4 py-2 text-sm font-medium text-foreground hover:border-gray-300 hover:shadow-sm transition-all"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Ladda ner logotyppaket
          </a>
        </div>

        {/* Presskontakt */}
        <div className="mt-10">
          <h2 className="text-lg font-semibold text-foreground">
            Presskontakt
          </h2>
          <div className="mt-3 bg-white rounded-lg border border-gray-200 p-5">
            <div className="text-sm text-foreground">
              <p>
                E-post:{" "}
                <a
                  href="mailto:press@cartrust.se"
                  className="text-primary hover:underline"
                >
                  press@cartrust.se
                </a>
              </p>
              <p className="mt-1">
                Telefon:{" "}
                <a
                  href="tel:+46812345667"
                  className="text-primary hover:underline"
                >
                  08-123 45 67
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10">
          <Link
            href="/"
            className="text-sm text-primary hover:underline"
          >
            Tillbaka till startsidan
          </Link>
        </div>
      </main>
    </div>
  );
}
