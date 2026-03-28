"use client";

import { MekkaWordmark } from "@/components/MekkaLogo";

export default function CookiesPage() {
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
        <h1 className="text-2xl font-bold text-foreground mb-6">Cookiepolicy</h1>
        <p className="text-sm text-muted mb-4">Senast uppdaterad: 2026-03-24</p>

        <div className="space-y-6 text-sm text-foreground leading-relaxed">
          <section>
            <h2 className="text-lg font-semibold mb-2">1. Vad är cookies?</h2>
            <p>
              Cookies är små textfiler som lagras på din enhet (dator, mobil eller surfplatta) när du
              besöker en webbplats. De används för att webbplatsen ska fungera korrekt, för att förbättra
              din upplevelse och för att samla statistik om hur webbplatsen används.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2">2. Vilka cookies använder vi?</h2>
            <p className="mb-3">Vi använder följande typer av cookies:</p>

            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-md border border-gray-200">
                <h3 className="text-sm font-semibold text-foreground mb-1">Nödvändiga cookies</h3>
                <p className="text-xs text-muted leading-relaxed">
                  Dessa cookies krävs för att webbplatsen ska fungera. De hanterar bland annat inloggning,
                  formulärdata och dina cookie-inställningar. Utan dessa cookies kan vi inte tillhandahålla
                  grundläggande funktionalitet.
                </p>
                <div className="mt-2 text-[11px] text-muted">
                  <span className="font-medium">Exempel:</span> cartrust_user, cartrust_cookies, cartrust_workshop
                </div>
              </div>

              <div className="p-4 bg-gray-50 rounded-md border border-gray-200">
                <h3 className="text-sm font-semibold text-foreground mb-1">Analytiska cookies</h3>
                <p className="text-xs text-muted leading-relaxed">
                  Dessa cookies hjälper oss förstå hur besökare använder webbplatsen. Informationen
                  samlas in anonymt och används för att förbättra webbplatsens funktionalitet och innehåll.
                </p>
                <div className="mt-2 text-[11px] text-muted">
                  <span className="font-medium">Verktyg:</span> Google Analytics (anonymiserad)
                </div>
              </div>

              <div className="p-4 bg-gray-50 rounded-md border border-gray-200">
                <h3 className="text-sm font-semibold text-foreground mb-1">Funktionella cookies</h3>
                <p className="text-xs text-muted leading-relaxed">
                  Dessa cookies gör det möjligt att komma ihåg dina preferenser, som valt språk eller
                  senaste sökningar. De förbättrar din upplevelse men är inte absolut nödvändiga.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2">3. Hur hanterar du cookies?</h2>
            <p>
              När du besöker cartrust.se för första gången visas en cookie-banner där du kan välja att
              acceptera alla cookies eller bara nödvändiga. Du kan när som helst ändra dina
              cookie-inställningar genom att rensa cookies i din webbläsare.
            </p>
            <p className="mt-2">
              Observera att om du blockerar cookies kan vissa funktioner på webbplatsen sluta fungera
              korrekt.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2">4. Tredjepartscookies</h2>
            <p>
              Vi kan använda tjänster från tredje part (som Google Analytics) som sätter egna cookies.
              Vi har ingen kontroll över dessa cookies. Läs respektive tjänsts integritetspolicy för
              mer information om hur de hanterar dina uppgifter.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2">5. Lagringstid</h2>
            <p>
              Sessionscookies raderas automatiskt när du stänger webbläsaren. Permanenta cookies
              lagras under en bestämd tidsperiod (vanligtvis 1-12 månader) och raderas sedan
              automatiskt.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2">6. Dina rättigheter</h2>
            <p>
              Enligt GDPR och svenska lag om elektronisk kommunikation (LEK) har du rätt att tacka nej till
              cookies som inte är strikt nödvändiga. Du har också rätt att begära information om vilka
              uppgifter vi har samlat in om dig.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2">7. Kontakt</h2>
            <p>
              Har du frågor om vår användning av cookies? Kontakta oss på{" "}
              <span className="text-primary">info@cartrust.se</span> eller läs vår{" "}
              <a href="/integritetspolicy" className="text-primary hover:underline">integritetspolicy</a> för
              mer information om hur vi hanterar personuppgifter.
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
