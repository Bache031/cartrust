/* eslint-disable @next/next/no-img-element */
"use client";

import { MekkaWordmark } from "@/components/MekkaLogo";

const plans = [
  {
    name: "Start", price: "0", period: "kr/mån", highlight: false, badge: "Gratis",
    features: ["3 tjänstekategorier", "Upp till 10 offerter/mån", "Grundprofil med omdömen", "Inga startavgifter", "12% provision per bokning", "Betala bara när kunden bokar"],
    cta: "Kom igång gratis", ctaStyle: "bg-accent hover:bg-accent-light text-white",
  },
  {
    name: "Plus", price: "695", period: "kr/mån", highlight: false, badge: null,
    features: ["6 tjänstekategorier", "Obegränsade offerter", "Synlig i sökresultat", "Foto & video-verifiering", "8% provision per bokning", "Statistik & rapporter"],
    cta: "Välj Plus", ctaStyle: "bg-accent hover:bg-accent-light text-white",
  },
  {
    name: "Pro", price: "1 295", period: "kr/mån", highlight: true, badge: "Populärast",
    features: ["Alla tjänstekategorier", "Obegränsade offerter", "Prioriterad i sökresultat", "5% provision per bokning", "Dedikerad kontaktperson", "Meddelandesystem & spårning"],
    cta: "Välj Pro", ctaStyle: "bg-accent hover:bg-accent-light text-white",
  },
  {
    name: "Enterprise", price: "2 995", period: "kr/mån", highlight: false, badge: "Stora verkstäder",
    features: ["Allt i Pro", "0% provision — fast månadspris", "Egen landningssida", "API-integration", "Prioriterad support", "Månadsrapporter med insikter"],
    cta: "Kontakta oss", ctaStyle: "bg-accent hover:bg-accent-light text-white",
  },
];

export default function ForVerkstaderPage() {
  return (
    <div className="min-h-screen bg-white">
      <header className="absolute top-0 left-0 right-0 z-10">
        <div className="mx-auto max-w-6xl px-5 h-16 flex items-center justify-between">
          <a href="/" className="flex items-center">
            <MekkaWordmark className="text-lg text-white" />
          </a>
          <div className="flex items-center gap-4">
            <a href="/logga-in" className="text-sm text-white/70 hover:text-white transition-colors">Logga in</a>
            <a href="/registrera-verkstad" className="text-sm font-medium text-white bg-accent hover:bg-accent-light px-4 py-2 rounded-lg transition-colors">Registrera</a>
          </div>
        </div>
      </header>

      {/* Hero with image */}
      <section className="relative bg-dark overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "url(https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?w=1400&q=80)", backgroundSize: "cover", backgroundPosition: "center" }} />
        <div className="absolute inset-0 bg-gradient-to-r from-dark via-dark/95 to-dark/80" />

        <div className="relative mx-auto max-w-6xl px-5 pt-32 pb-20 md:pt-40 md:pb-28">
          <div className="max-w-xl">
            <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight tracking-tight">
              Fyll dina lediga tider.
              <br />
              <span className="text-accent">Väx med CarTrust.</span>
            </h1>
            <p className="mt-5 text-base md:text-lg text-gray-400 max-w-md leading-relaxed">
              Få nya kunder automatiskt, lämna offerter på dina villkor och öka din omsättning. Helt gratis att börja.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="/registrera-verkstad" className="px-7 py-3.5 rounded-lg bg-accent hover:bg-accent-light text-white font-bold text-sm transition-colors shadow-lg shadow-accent/20">
                Kom igång gratis
              </a>
              <a href="#priser" className="px-7 py-3.5 rounded-lg border border-white/20 text-white/80 hover:text-white hover:border-white/40 font-medium text-sm transition-colors">
                Se priser
              </a>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-14 flex gap-10 md:gap-16">
            {[{ v: "2 400+", l: "Anslutna verkstäder" }, { v: "150 000+", l: "Kunder på plattformen" }, { v: "84 205 kr", l: "Snittintäkt/mån (Pro)" }].map((s) => (
              <div key={s.l}>
                <div className="text-2xl md:text-3xl font-bold text-white">{s.v}</div>
                <div className="text-xs text-gray-500 mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-5xl px-5">
          <div className="text-center mb-14">
            <h2 className="text-2xl md:text-3xl font-bold">Så enkelt fungerar det</h2>
            <p className="mt-3 text-muted max-w-md mx-auto">Tre steg från registrering till din första bokning.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { num: "1", title: "Registrera gratis", desc: "Sök på ditt företagsnamn — vi hämtar alla uppgifter automatiskt från Bolagsverket.", icon: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" },
              { num: "2", title: "Få förfrågningar", desc: "Kunder nära dig skickar förfrågningar. Du ser bilens info, tjänst och beskrivning.", icon: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" },
              { num: "3", title: "Lämna offert & boka", desc: "Ange ditt bindande fastpris. Kunden jämför och väljer — du får betalt direkt.", icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" },
            ].map((s) => (
              <div key={s.num} className="text-center">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={s.icon} /></svg>
                </div>
                <div className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-accent text-white text-xs font-bold mb-3">{s.num}</div>
                <h3 className="text-base font-bold mb-2">{s.title}</h3>
                <p className="text-sm text-muted leading-relaxed max-w-xs mx-auto">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dashboard preview */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-5xl px-5">
          <div className="md:flex md:items-center md:gap-14">
            <div className="md:w-1/2 mb-8 md:mb-0">
              <span className="text-xs font-semibold text-primary uppercase tracking-wider">Verkstadspanelen</span>
              <h2 className="mt-2 text-2xl md:text-3xl font-bold leading-tight">Allt du behöver. På ett ställe.</h2>
              <p className="mt-4 text-muted leading-relaxed">Se förfrågningar, lämna offerter, chatta med kunder och följ bokningar — direkt i din webbläsare. Ingen installation krävs.</p>
              <ul className="mt-6 space-y-3">
                {["Se alla förfrågningar i ditt område", "Lämna bindande offerter med ett klick", "Chatta direkt med kunder", "Statistik och intäktsöversikt"].map((t) => (
                  <li key={t} className="flex items-center gap-2.5 text-sm">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12" /></svg>
                    {t}
                  </li>
                ))}
              </ul>
              <a href="/verkstad/dashboard" className="inline-block mt-6 text-sm font-semibold text-primary hover:underline">Se verkstadspanelen (demo) &rarr;</a>
            </div>
            <div className="md:w-1/2">
              <img src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=600&h=400&fit=crop&q=80" alt="Verkstad" className="rounded-2xl shadow-xl w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="priser" className="py-20 md:py-24">
        <div className="mx-auto max-w-5xl px-5">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold">Välj din plan</h2>
            <p className="mt-3 text-muted">Ingen bindningstid. Uppgradera eller avsluta när som helst.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {plans.map((p) => (
              <div key={p.name} className={`rounded-xl p-6 flex flex-col transition-all ${p.highlight ? "border-2 border-accent ring-4 ring-accent/5 shadow-lg" : "border border-gray-200 hover:shadow-md"}`}>
                <div className="mb-5">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-lg font-bold">{p.name}</h3>
                    {p.badge && (
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${p.highlight ? "bg-accent text-white" : "bg-gray-100 text-muted"}`}>
                        {p.badge}
                      </span>
                    )}
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-extrabold">{p.price}</span>
                    <span className="text-sm text-muted">{p.period}</span>
                  </div>
                </div>

                <ul className="space-y-2.5 mb-6 flex-1">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-[13px]">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5" className="flex-shrink-0 mt-0.5"><polyline points="20 6 9 17 4 12" /></svg>
                      <span className="text-muted">{f}</span>
                    </li>
                  ))}
                </ul>

                <a href="/registrera-verkstad" className={`block w-full py-3 rounded-lg text-sm font-bold text-center transition-all ${p.ctaStyle} ${p.highlight ? "shadow-md shadow-accent/20" : ""}`}>
                  {p.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Revenue example */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-lg px-5">
          <h2 className="text-xl font-bold text-center mb-2">Räkneexempel</h2>
          <p className="text-sm text-muted text-center mb-8">Se vad du kan tjäna med Pro-planen.</p>
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <p className="text-sm text-muted mb-5">30 bokningar/mån med en snittorder på 3 000 kr:</p>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between"><span>Total omsättning</span><span className="font-semibold">90 000 kr</span></div>
              <div className="flex justify-between text-muted"><span>Månadskostnad (Pro)</span><span>-1 295 kr</span></div>
              <div className="flex justify-between text-muted"><span>Provision (5%)</span><span>-4 500 kr</span></div>
              <div className="h-px bg-gray-200 my-1" />
              <div className="flex justify-between"><span className="font-bold">Din nettointäkt</span><span className="text-xl font-extrabold text-accent">84 205 kr/mån</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* Money flow */}
      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-5xl px-5">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold">Hur pengarna flödar</h2>
            <p className="mt-3 text-muted">Transparent och enkelt — du vet alltid vad du betalar.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-4">
            {[
              { n: "1", title: "Kund söker", desc: "Kunden anger regnr och väljer tjänst. Helt gratis.", color: "bg-blue-50 text-primary border-blue-100" },
              { n: "2", title: "Du offererar", desc: "Du ser förfrågan och anger ditt bindande fastpris.", color: "bg-orange-50 text-accent border-orange-100" },
              { n: "3", title: "Kunden bokar", desc: "Kunden jämför och väljer dig. Bokning skapas.", color: "bg-green-50 text-green-700 border-green-100" },
              { n: "4", title: "Du får betalt", desc: "Kunden betalar dig direkt. CarTrust fakturerar provision månadsvis.", color: "bg-purple-50 text-purple-700 border-purple-100" },
            ].map((s) => (
              <div key={s.n} className={`rounded-xl border p-5 ${s.color}`}>
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-sm font-bold mb-3 shadow-sm">{s.n}</div>
                <h3 className="text-sm font-bold mb-1">{s.title}</h3>
                <p className="text-xs leading-relaxed opacity-80">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social proof */}
      <section className="py-12 bg-gray-50">
        <div className="mx-auto max-w-6xl px-5 text-center">
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
            {[{ v: "2 400+", l: "Verkstäder" }, { v: "150 000+", l: "Kunder" }, { v: "4.8/5", l: "Snittbetyg" }, { v: "3 år", l: "Garanti" }].map((s) => (
              <div key={s.l}>
                <div className="text-2xl font-extrabold">{s.v}</div>
                <div className="text-xs text-muted mt-0.5">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 bg-dark">
        <div className="mx-auto max-w-2xl px-5 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white leading-tight">
            Redo att få fler <span className="text-accent">kunder?</span>
          </h2>
          <p className="mt-4 text-gray-400 max-w-md mx-auto">Registrera din verkstad gratis och börja få förfrågningar redan idag.</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <a href="/registrera-verkstad" className="px-8 py-4 rounded-lg bg-accent hover:bg-accent-light text-white font-bold text-base transition-colors shadow-lg shadow-accent/20">
              Kom igång gratis
            </a>
            <a href="/verkstad/dashboard" className="px-8 py-4 rounded-lg border border-gray-600 text-gray-300 hover:text-white hover:border-gray-400 font-medium text-base transition-colors">
              Se demo
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-gray-100 py-6">
        <div className="mx-auto max-w-6xl px-5 flex items-center justify-between text-[11px] text-gray-400">
          <span>&copy; 2026 CarTrust AB. Alla rättigheter förbehållna.</span>
          <a href="/" className="hover:text-foreground transition-colors">Tillbaka till startsidan</a>
        </div>
      </footer>
    </div>
  );
}
