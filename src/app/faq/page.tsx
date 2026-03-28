"use client";

import { useState } from "react";
import { MekkaWordmark } from "@/components/MekkaLogo";

const faqs = [
  {
    q: "Vad kostar det att använda CarTrust?",
    a: "Det är helt gratis att använda CarTrust som bilägare. Du betalar bara för den reparation eller service du bokar. Vi tar ingen avgift för att jämföra priser eller ta emot offerter.",
  },
  {
    q: "Hur fungerar bindande fastpris?",
    a: "När du får en offert via CarTrust är priset bindande. Det innebär att verkstaden inte kan höja priset efter att du har accepterat offerten, oavsett vad som händer under reparationen. Du vet alltid exakt vad du betalar.",
  },
  {
    q: "Vad innebär 3 års garanti?",
    a: "Alla reparationer bokade via CarTrust omfattas av 3 års garanti på både arbete och delar. Om något går fel inom garantitiden åtgärdas det kostnadsfritt av verkstaden.",
  },
  {
    q: "Hur snabbt får jag offerter?",
    a: "De flesta användare får sin första offert inom några minuter. Inom en timme har du vanligtvis fått offerter från flera verkstäder i ditt område att jämföra.",
  },
  {
    q: "Kan jag välja verkstad själv?",
    a: "Ja, du väljer alltid själv vilken verkstad du vill boka. Vi visar dig offerter från flera verkstäder så att du kan jämföra pris, betyg och avstånd innan du bestämmer dig.",
  },
  {
    q: "Vad händer om priset ändras?",
    a: "Priset som anges i offerten är bindande och kan inte ändras. Om verkstaden under reparationen upptäcker ytterligare fel kontaktar de dig först för godkännande innan något extra arbete utförs.",
  },
  {
    q: "Hur fungerar hämta & lämna?",
    a: "Många av våra anslutna verkstäder erbjuder hämta-och-lämna-service. Det innebär att verkstaden hämtar din bil hemma hos dig, utför arbetet och lämnar tillbaka den när den är klar.",
  },
  {
    q: "Kan jag betala med Klarna?",
    a: "Ja, vi erbjuder betalning via Klarna. Du kan välja att betala direkt, dela upp betalningen i tre delar eller använda Klarnas fakturatjänst med 30 dagars betalningstid.",
  },
  {
    q: "Hur vet jag att verkstaden är bra?",
    a: "Alla verkstäder i CarTrusts nätverk är verifierade och uppfyller våra kvalitetskrav. Du kan se betyg och recensioner från andra kunder för varje verkstad innan du bokar.",
  },
  {
    q: "Vad gör jag om jag inte är nöjd?",
    a: "Kontakta oss direkt så hjälper vi dig. Alla reparationer omfattas av vår garanti, och vi arbetar alltid för att hitta en lösning som du är nöjd med. Du kan nå oss via e-post eller telefon.",
  },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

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

      <main className="py-14 md:py-16">
        <div className="mx-auto max-w-2xl px-5">
          <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">Vanliga frågor</h1>
          <p className="text-sm text-muted mb-8">
            Här hittar du svar på de vanligaste frågorna om CarTrust.
          </p>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-md border border-gray-200 overflow-hidden">
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 p-4 text-left cursor-pointer"
                >
                  <span className="text-sm font-medium text-foreground">{faq.q}</span>
                  <svg
                    className={`w-4 h-4 text-muted flex-shrink-0 transition-transform ${openIndex === i ? "rotate-180" : ""}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openIndex === i && (
                  <div className="px-4 pb-4">
                    <p className="text-sm text-muted leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-10 pt-5 border-t border-gray-100">
            <a href="/" className="text-sm text-primary hover:underline">&larr; Tillbaka till startsidan</a>
          </div>
        </div>
      </main>
    </div>
  );
}
