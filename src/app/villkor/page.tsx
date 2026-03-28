"use client";

import { MekkaWordmark } from "@/components/MekkaLogo";

export default function VillkorPage() {
  return (
    <div className="min-h-screen bg-white">
      <header className="bg-white border-b border-gray-100">
        <div className="mx-auto max-w-6xl px-5 h-14 flex items-center justify-between">
          <a href="/" className="flex items-center">
            <MekkaWordmark className="text-[15px] text-foreground" />
          </a>
          <a href="/" className="text-xs text-muted hover:text-foreground transition-colors">
            Tillbaka
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-5 py-12">
        <h1 className="text-2xl font-bold text-foreground mb-6">Användarvillkor</h1>
        <p className="text-sm text-muted mb-4">Senast uppdaterad: 2026-03-24</p>

        <div className="space-y-6 text-sm text-foreground leading-relaxed">
          <section>
            <h2 className="text-lg font-semibold mb-2">1. Allmänt</h2>
            <p>
              Dessa användarvillkor (&quot;Villkoren&quot;) gäller för användning av CarTrust AB:s (&quot;CarTrust&quot;,
              &quot;vi&quot;, &quot;oss&quot;) webbplats cartrust.se och tillhörande tjänster. Genom att använda
              tjänsten godkänner du dessa villkor. Om du inte accepterar villkoren ska du inte använda tjänsten.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2">2. Tjänstens omfattning</h2>
            <p>
              CarTrust är en marknadsplats som förmedlar kontakt mellan bilägare och bilverkstäder. Vi hjälper
              användare att jämföra priser, ta emot offerter och boka bilreparationer och service hos anslutna
              verkstäder. CarTrust utför inte själva några reparationer eller servicearbeten.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2">3. Konton och registrering</h2>
            <p>
              För att använda vissa funktioner behöver du skapa ett konto. Du ansvarar för att de uppgifter du
              lämnar är korrekta och aktuella. Du ansvarar för all aktivitet som sker under ditt konto och ska
              inte dela dina inloggningsuppgifter med andra.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2">4. Bindande fastpris</h2>
            <p>
              Offerter som lämnas via CarTrust av anslutna verkstäder är bindande fastpriser. Det innebär att
              verkstaden inte har rätt att höja priset efter att kunden har accepterat offerten. Om verkstaden
              under reparationen upptäcker ytterligare behov ska kunden kontaktas och godkänna eventuellt
              merarbete innan det utförs.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2">5. Garanti</h2>
            <p>
              Alla reparationer och servicearbeten som bokas via CarTrust omfattas av 3 års garanti på både arbete
              och reservdelar. Garantin gäller från den dag reparationen slutfördes. Garantin täcker inte
              normalt slitage, skador orsakade av olyckor eller felaktig användning.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2">6. Betalning</h2>
            <p>
              Kunden betalar verkstaden direkt för utförda tjänster. Betalning sker via de metoder som
              verkstaden erbjuder (Swish, kort, Klarna eller faktura). CarTrust tar ingen betalning från kunden
              och hanterar inte betalflödet mellan kund och verkstad.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2">7. Avbokning</h2>
            <p>
              Avbokning av en bekräftad bokning ska ske senast 24 timmar innan överenskommen tid. Vid sen
              avbokning eller utebliven inlämning kan verkstaden ha rätt att debitera en avbokningsavgift
              enligt verkstadens egna villkor.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2">8. Reklamation</h2>
            <p>
              Om du inte är nöjd med utfört arbete ska du i första hand kontakta verkstaden. Om ni inte
              kommer överens kan du kontakta CarTrust via{" "}
              <a href="/kontakt" className="text-primary hover:underline">kontaktformuläret</a> eller
              e-post på <span className="text-primary">info@cartrust.se</span>. Vi agerar som mellanhand och
              hjälper till att lösa tvisten.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2">9. Ansvarsbegränsning</h2>
            <p>
              CarTrust ansvarar inte för det arbete som utförs av anslutna verkstäder. Vårt ansvar är begränsat
              till att förmedla kontakt och tillhandahålla plattformen. Vi garanterar inte tillgänglighet eller
              att tjänsten alltid fungerar utan avbrott.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2">10. Ändringar av villkoren</h2>
            <p>
              Vi förbehåller oss rätten att ändra dessa villkor. Vid väsentliga ändringar informerar vi
              registrerade användare via e-post. Fortsatt användning av tjänsten efter ändring innebär att du
              accepterar de uppdaterade villkoren.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2">11. Tillämplig lag</h2>
            <p>
              Dessa villkor lyder under svensk lag. Eventuella tvister ska i första hand lösas genom
              förhandling. Om parterna inte kan enas avgörs tvisten av svensk allmän domstol med Stockholms
              tingsrätt som första instans.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2">12. Kontakt</h2>
            <p>
              Har du frågor om dessa villkor? Kontakta oss på{" "}
              <span className="text-primary">info@cartrust.se</span> eller via vårt{" "}
              <a href="/kontakt" className="text-primary hover:underline">kontaktformulär</a>.
            </p>
          </section>
        </div>

        <div className="mt-10 pt-5 border-t border-gray-100">
          <a href="/" className="text-sm text-primary hover:underline">&larr; Tillbaka till startsidan</a>
        </div>
      </main>
    </div>
  );
}
