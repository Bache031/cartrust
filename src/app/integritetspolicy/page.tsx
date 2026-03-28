"use client";

import { MekkaWordmark } from "@/components/MekkaLogo";

export default function IntegritetspolicyPage() {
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
        <h1 className="text-2xl font-bold text-foreground mb-6">Integritetspolicy</h1>
        <p className="text-sm text-muted mb-4">Senast uppdaterad: 2026-03-24</p>

        <div className="space-y-6 text-sm text-foreground leading-relaxed">
          <section>
            <h2 className="text-lg font-semibold mb-2">1. Inledning</h2>
            <p>
              CarTrust AB (&quot;vi&quot;, &quot;oss&quot;, &quot;CarTrust&quot;) värnar om din personliga integritet. Denna
              integritetspolicy förklarar hur vi samlar in, använder och skyddar dina personuppgifter i enlighet
              med EU:s dataskyddsförordning (GDPR) och svensk lagstiftning.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2">2. Personuppgiftsansvarig</h2>
            <p>
              CarTrust AB är personuppgiftsansvarig för behandlingen av dina personuppgifter. Du kan kontakta oss
              på <span className="text-primary">hej@cartrust.se</span>.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2">3. Vilka uppgifter samlar vi in?</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>Kontaktuppgifter: namn, e-postadress, telefonnummer</li>
              <li>Fordonsuppgifter: registreringsnummer, bilmärke, modell och årsmodell</li>
              <li>Bokningshistorik och serviceförfrågningar</li>
              <li>Teknisk data: IP-adress, webbläsare, cookies</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2">4. Varför behandlar vi dina uppgifter?</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>För att tillhandahålla och förbättra våra tjänster</li>
              <li>För att matcha dig med rätt verkstad</li>
              <li>För att hantera bokningar och betalningar</li>
              <li>För att skicka relevant information om dina bokningar</li>
              <li>För att uppfylla rättsliga skyldigheter</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2">5. Rättslig grund</h2>
            <p>
              Vi behandlar dina personuppgifter baserat på: fullgörande av avtal (bokning av tjänst),
              berättigat intresse (förbättring av tjänsten), samtycke (marknadsföring) och rättslig
              förpliktelse (bokföring).
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2">6. Cookies</h2>
            <p>
              Vi använder cookies för att förbättra din upplevelse på webbplatsen. Nödvändiga cookies krävs för
              att webbplatsen ska fungera. Analytiska cookies hjälper oss förstå hur besökare använder webbplatsen.
              Du kan när som helst ändra dina cookie-inställningar i din webbläsare.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2">7. Lagringstid</h2>
            <p>
              Vi sparar dina personuppgifter så länge det är nödvändigt för de ändamål de samlades in för,
              eller så länge lagen kräver. Kontoinformation raderas inom 30 dagar efter att kontot avslutas.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2">8. Dina rättigheter</h2>
            <p className="mb-2">Enligt GDPR har du rätt att:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Begära tillgång till dina personuppgifter</li>
              <li>Begära rättelse av felaktiga uppgifter</li>
              <li>Begära radering av dina uppgifter</li>
              <li>Invända mot behandling</li>
              <li>Begära dataportabilitet</li>
              <li>Lämna klagomål till Integritetsskyddsmyndigheten (IMY)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2">9. Kontakt</h2>
            <p>
              Har du frågor om vår hantering av personuppgifter? Kontakta oss
              på <span className="text-primary">hej@cartrust.se</span>.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
