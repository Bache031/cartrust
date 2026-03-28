"use client";

import { MekkaWordmark } from "@/components/MekkaLogo";

export default function OmPage() {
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

      <main className="py-14 md:py-16">
        <div className="mx-auto max-w-2xl px-5">
          <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-8">Om CarTrust</h1>

          <div className="space-y-4 text-sm text-muted leading-relaxed">
            <p>
              CarTrust grundades 2026 som en svensk startup med en tydlig mission:
              att göra bilreparationer transparenta, prisvärda och tillgängliga
              för alla. Vi såg ett behov på marknaden där bilverkstäder och kunder
              hade svårt att hitta varandra på ett smidigt och rättvist sätt.
            </p>

            <p>
              Idag är CarTrust Sveriges snabbast växande marknadsplats för
              bilreparationer och service. Med över 2 400 anslutna verkstäder i
              hela landet — från fristående garageverkstäder till stora kedjor som
              Mekonomen och OKQ8 — erbjuder vi ett brett utbud av tjänster till
              konkurrenskraftiga priser.
            </p>

            <p>
              Vår plattform bygger på principen om bindande fastpris. Det
              innebär att kunden alltid vet vad en reparation kostar innan den
              bokas — inga dolda avgifter, inga överraskningar. Vi använder AI
              för att analysera och jämföra priser så att våra användare alltid
              får det bästa erbjudandet.
            </p>

            <p>
              CarTrust är mer än en bokningsplattform. Vi erbjuder realtidsspårning
              av reparationer, hämta-och-lämna-tjänst, mobilmekaniker och en
              digital diagnos som hjälper kunder att förstå vad deras bil behöver
              — innan de bokar.
            </p>
          </div>

          {/* Vision */}
          <div className="mt-10 p-6 bg-gray-50 rounded-lg border border-gray-200">
            <h2 className="text-lg font-bold text-foreground mb-2">Vår vision</h2>
            <p className="text-sm text-muted leading-relaxed">
              Att bli Sveriges ledande marknadsplats för bilreparationer. Vi
              vill att varje bilägare i Sverige ska kunna jämföra, boka och
              betala för bilservice lika enkelt som att beställa mat online. Vi
              arbetar varje dag för att bygga en framtid där ingen behöver
              betala för mycket för sin bilreparation.
            </p>
          </div>

          {/* Stats */}
          <div className="mt-10 grid grid-cols-3 gap-4">
            {[
              { v: "2 400+", l: "Verkstäder" },
              { v: "150 000+", l: "Kunder" },
              { v: "4.8/5", l: "Snittbetyg" },
            ].map((s) => (
              <div key={s.l} className="text-center p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div className="text-xl font-bold">{s.v}</div>
                <div className="text-xs text-muted mt-0.5">{s.l}</div>
              </div>
            ))}
          </div>

          {/* Contact */}
          <div className="mt-10">
            <h2 className="text-lg font-bold text-foreground mb-3">Kontakt</h2>
            <div className="space-y-1.5 text-sm text-muted">
              <p>E-post: <a href="mailto:info@cartrust.se" className="text-primary hover:underline">info@cartrust.se</a></p>
              <p>Telefon: 08-123 45 67</p>
              <p>Stockholm, Sverige</p>
            </div>
          </div>

          <div className="mt-10 pt-5 border-t border-gray-100">
            <a href="/" className="text-sm text-primary hover:underline">&larr; Tillbaka till startsidan</a>
          </div>
        </div>
      </main>
    </div>
  );
}
