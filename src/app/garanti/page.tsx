"use client";

import { MekkaWordmark } from "@/components/MekkaLogo";

export default function GarantiPage() {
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
        <div className="mx-auto max-w-3xl px-5">
          {/* Heading */}
          <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
            3 års garanti på alla reparationer
          </h1>
          <p className="text-sm text-muted leading-relaxed mb-10 max-w-2xl">
            Alla reparationer och servicearbeten som bokas via CarTrust omfattas av vår treåriga garanti.
            Det innebär att du kan känna dig trygg med att arbetet är utfört korrekt och att du är
            skyddad om något skulle gå fel.
          </p>

          {/* Cards */}
          <div className="grid md:grid-cols-3 gap-4 mb-14">
            {/* Vad täcks */}
            <div className="p-5 bg-gray-50 rounded-md border border-gray-200">
              <svg className="w-6 h-6 text-accent mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <h2 className="text-sm font-semibold text-foreground mb-2">Vad täcks?</h2>
              <ul className="space-y-1.5 text-xs text-muted leading-relaxed">
                <li>Alla utförda reparationer och servicearbeten</li>
                <li>Reservdelar som monterats under arbetet</li>
                <li>Arbete utfört av verkstaden i samband med bokningen</li>
                <li>Felaktig montering eller defekta delar</li>
                <li>Omprovning vid underkänd besiktning kopplad till utfört arbete</li>
              </ul>
            </div>

            {/* Vad täcks inte */}
            <div className="p-5 bg-gray-50 rounded-md border border-gray-200">
              <svg className="w-6 h-6 text-warning mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
              <h2 className="text-sm font-semibold text-foreground mb-2">Vad täcks inte?</h2>
              <ul className="space-y-1.5 text-xs text-muted leading-relaxed">
                <li>Normalt slitage på delar som bromsar och däck</li>
                <li>Skador orsakade av olyckor eller yttre påverkan</li>
                <li>Felaktigt underhåll eller modifieringar efter reparation</li>
                <li>Förbrukningsvaror som olja, spolarvätska och filter</li>
                <li>Skador som uppstått genom felaktig användning</li>
              </ul>
            </div>

            {/* Reklamation */}
            <div className="p-5 bg-gray-50 rounded-md border border-gray-200">
              <svg className="w-6 h-6 text-primary mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <h2 className="text-sm font-semibold text-foreground mb-2">Hur gör jag en reklamation?</h2>
              <ul className="space-y-1.5 text-xs text-muted leading-relaxed">
                <li>Kontakta CarTrust via e-post eller telefon</li>
                <li>Beskriv problemet och referera till din bokning</li>
                <li>Vi kontaktar verkstaden och bokar in en ny tid</li>
                <li>Åtgärden utförs kostnadsfritt under garantin</li>
                <li>Om verkstaden inte kan åtgärda, ordnar vi en alternativ lösning</li>
              </ul>
            </div>
          </div>

          {/* Extra info */}
          <div className="p-6 bg-gray-50 rounded-md border border-gray-200 mb-10">
            <h2 className="text-sm font-semibold text-foreground mb-2">Mer om vår garanti</h2>
            <div className="space-y-2 text-xs text-muted leading-relaxed">
              <p>
                Garantin gäller i 3 år från den dag reparationen utfördes och täcker
                både arbetskostnad och reservdelar. Garantin gäller oavsett vilken
                verkstad i CarTrusts nätverk som utförde arbetet.
              </p>
              <p>
                Om en garantireklamation godkänns kan du välja att låta samma
                verkstad utföra åtgärden eller boka in hos en annan verkstad i vårt
                nätverk. Alla kostnader i samband med en godkänd reklamation
                täcks av garantin.
              </p>
              <p>
                Garantin är personlig och knuten till den bokning som gjordes via
                CarTrusts plattform. Den är inte överlåtbar vid försäljning av fordonet.
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <a
              href="/skapa"
              className="inline-block bg-accent hover:bg-accent/90 text-white text-sm font-semibold px-6 py-3 rounded-md transition-colors"
            >
              Jämför pris
            </a>
          </div>

          <div className="mt-10 pt-5 border-t border-gray-100">
            <a href="/" className="text-sm text-primary hover:underline">&larr; Tillbaka till startsidan</a>
          </div>
        </div>
      </main>
    </div>
  );
}
