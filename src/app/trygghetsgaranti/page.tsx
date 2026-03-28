"use client";

import { MekkaWordmark } from "@/components/MekkaLogo";

const guarantees = [
  {
    title: "Bindande fastpris",
    description: "Priset du godkänner kan aldrig höjas. Om verkstaden försöker ta mer, kontakta oss så löser vi det.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1d4ed8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
  },
  {
    title: "3 års garanti",
    description: "Alla reparationer och servicearbeten via CarTrust täcks av 3 års garanti. Gäller både arbete och delar.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1d4ed8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
  {
    title: "Verifierade verkstäder",
    description: "Alla verkstäder genomgår kvalitetskontroll. Vi stänger av verkstäder med upprepade klagomål.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1d4ed8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
  },
  {
    title: "Pengar tillbaka",
    description: "Om du inte är nöjd med utfört arbete och verkstaden inte åtgärdar problemet, kan du ansöka om återbetalning.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1d4ed8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="23 4 23 10 17 10" /><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
      </svg>
    ),
  },
];

const steps = [
  { step: "1", title: "Kontakta verkstaden först", description: "Beskriv problemet och ge verkstaden möjlighet att åtgärda felet." },
  { step: "2", title: "Om ni inte kommer överens — kontakta CarTrust", description: "Skriv till oss via kontaktformuläret eller ring vår support." },
  { step: "3", title: "Vi medlar och löser tvisten", description: "CarTrust går in som mellanhand och ser till att du får den hjälp du har rätt till." },
];

export default function TrygghetsgarantiPage() {
  return (
    <div className="min-h-screen bg-white">
      <header className="bg-white border-b border-gray-100">
        <div className="mx-auto max-w-6xl px-5 h-14 flex items-center justify-between">
          <a href="/" className="flex items-center">
            <MekkaWordmark className="text-[15px] text-foreground" />
          </a>
          <a href="/" className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors" title="Tillbaka"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg></a>
        </div>
      </header>

      <main className="py-14 md:py-16">
        <div className="mx-auto max-w-4xl px-5">
          {/* Hero */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-green-50 mb-4">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">Trygghetsgaranti</h1>
            <p className="text-sm text-muted max-w-md mx-auto">Vi skyddar dig som kund i varje steg.</p>
          </div>

          {/* Guarantee cards */}
          <div className="grid md:grid-cols-2 gap-4 mb-16">
            {guarantees.map((g) => (
              <div key={g.title} className="border border-gray-100 rounded-lg p-6 hover:border-gray-200 transition-colors">
                <div className="mb-3">{g.icon}</div>
                <h3 className="text-base font-semibold text-foreground mb-1.5">{g.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{g.description}</p>
              </div>
            ))}
          </div>

          {/* Reklamation section */}
          <div className="bg-surface rounded-xl p-8 md:p-10 mb-12">
            <h2 className="text-xl font-bold text-foreground mb-6 text-center">Hur gör jag en reklamation?</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {steps.map((s) => (
                <div key={s.step} className="text-center">
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary text-white text-sm font-bold mb-3">{s.step}</div>
                  <h4 className="text-sm font-semibold text-foreground mb-1">{s.title}</h4>
                  <p className="text-xs text-muted leading-relaxed">{s.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <p className="text-sm text-muted mb-3">Har du en fråga?</p>
            <a href="/kontakt" className="inline-block bg-accent text-white text-sm font-medium px-6 py-3 rounded-md hover:opacity-90 transition-opacity">
              Kontakta oss
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
