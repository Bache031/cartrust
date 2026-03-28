"use client";

import { useState } from "react";
import { MekkaWordmark } from "./MekkaLogo";

const linkHrefs: Record<string, string> = {
  // Tjänster
  Bilservice: "/tjanster/bilservice",
  Bromsar: "/tjanster/bromsar",
  "Däck & hjul": "/tjanster/dack",
  Oljebyte: "/tjanster/oljebyte",
  "AC-service": "/tjanster/ac-service",
  Besiktning: "/tjanster/besiktning",
  // Funktioner
  "AI-diagnos": "/skapa",
  Realtidsspårning: "/status",
  "Hämta & lämna": "/faq",
  Mobilmekaniker: "/faq",
  Prishistorik: "/faq",
  // Företag
  "Om CarTrust": "/om",
  Karriär: "/om",
  Blogg: "/blogg",
  Kontakt: "/kontakt",
  Press: "/press",
  FAQ: "/faq",
  Garanti: "/garanti",
  Trygghetsgaranti: "/trygghetsgaranti",
  // För verkstäder
  "Anslut verkstad": "/registrera-verkstad",
  Verkstadsportal: "/verkstad/dashboard",
  Prissättning: "/for-verkstader",
  Villkor: "/villkor",
};

const cols = {
  Tjänster: ["Bilservice", "Bromsar", "Däck & hjul", "Oljebyte", "AC-service", "Besiktning"],
  Funktioner: ["AI-diagnos", "Realtidsspårning", "Hämta & lämna", "Mobilmekaniker", "Prishistorik", "Trygghetsgaranti"],
  Företag: ["Om CarTrust", "Karriär", "Blogg", "Kontakt", "Press", "FAQ", "Garanti"],
  "För verkstäder": ["Anslut verkstad", "Verkstadsportal", "Prissättning", "Villkor"],
};

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
    }
  }

  return (
    <footer className="border-t border-gray-100 bg-white">
      <div className="mx-auto max-w-6xl px-5 py-10">
        {/* Newsletter */}
        <div className="mb-10 pb-8 border-b border-gray-100">
          {subscribed ? (
            <p className="text-sm font-medium text-accent text-center">
              Tack! Du är nu prenumerant.
            </p>
          ) : (
            <div className="max-w-lg mx-auto text-center">
              <h3 className="text-base font-semibold text-foreground">
                Få tips och erbjudanden
              </h3>
              <p className="mt-1 text-[13px] text-muted">
                Prenumerera på vårt nyhetsbrev
              </p>
              <form
                onSubmit={handleSubscribe}
                className="mt-3 flex gap-2 max-w-md mx-auto"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="din@email.se"
                  required
                  className="flex-1 text-sm border border-gray-200 rounded-md px-3 py-2 outline-none focus:border-primary transition-colors"
                />
                <button
                  type="submit"
                  className="bg-primary text-white text-sm font-medium px-4 py-2 rounded-md hover:opacity-90 transition-opacity"
                >
                  Prenumerera
                </button>
              </form>
              <p className="mt-2 text-[11px] text-muted">
                Vi skickar max 2 mail per månad.
              </p>
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-1.5 mb-2">
              <MekkaWordmark className="text-[13px] text-foreground" />
            </div>
            <p className="text-[11px] text-muted leading-relaxed">
              Jämför bilverkstäder och spara pengar på din bilreparation.
            </p>
          </div>

          {Object.entries(cols).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-2.5">{title}</h4>
              <ul className="space-y-1.5">
                {links.map((l) => (
                  <li key={l}><a href={linkHrefs[l]} className="text-[12px] text-muted hover:text-foreground transition-colors">{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-8 pt-5 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-2 text-[10px] text-gray-400">
          <span>&copy; 2026 CarTrust AB. Alla rättigheter förbehållna.</span>
          <div className="flex gap-4">
            <a href="/integritetspolicy" className="hover:text-foreground transition-colors">Integritetspolicy</a>
            <a href="/villkor" className="hover:text-foreground transition-colors">Användarvillkor</a>
            <a href="/cookies" className="hover:text-foreground transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
