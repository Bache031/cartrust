"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { MekkaWordmark } from "@/components/MekkaLogo";

interface FAQ {
  q: string;
  a: string;
}

interface ServiceData {
  title: string;
  desc: string;
  price: string;
  savings?: string;
  includes: string[];
  faqs: FAQ[];
}

const services: Record<string, ServiceData> = {
  bilservice: {
    title: "Bilservice",
    desc: "Komplett bilservice med byte av olja, filter och en grundlig genomgång av alla vitala komponenter. Vi kontrollerar bromsar, däck, belysning, vätskenivåer och mycket mer för att säkerställa att din bil är i toppskick.",
    price: "från 997 kr",
    savings: "~55%",
    includes: [
      "Byte av motorolja och oljefilter",
      "Kontroll och byte av luftfilter vid behov",
      "Kontroll av bromsbelägg och bromsskivor",
      "Kontroll av däckens mönsterdjup och lufttryck",
      "Kontroll av alla vätskenivåer (kylvätska, bromsvätska, vindrutetorkarvätska)",
      "Kontroll av belysning och vindrutetorkare",
      "Funktionskontroll av batteri och laddningssystem",
      "Digital serviceprotokoll som skickas till dig",
    ],
    faqs: [
      {
        q: "Hur ofta bör jag göra bilservice?",
        a: "De flesta biltillverkare rekommenderar service var 15 000–30 000 km eller en gång per år, beroende på vad som inträffar först. Kontrollera din bils servicebok för exakta intervall.",
      },
      {
        q: "Påverkar det garantin om jag servar bilen utanför märkesverkstaden?",
        a: "Nej, enligt EU-regler har du rätt att serva din bil på valfri verkstad utan att förlora nybilsgarantin, så länge servicen utförs enligt tillverkarens specifikationer.",
      },
      {
        q: "Hur lång tid tar en bilservice?",
        a: "En standard bilservice tar vanligtvis 1–3 timmar beroende på bilmodell och eventuella extra åtgärder som behöver utföras.",
      },
    ],
  },
  bromsar: {
    title: "Bromsar",
    desc: "Professionellt bromsbyte med högkvalitativa bromsbelägg och bromsskivor. Vi utför en komplett kontroll av hela bromssystemet inklusive bromsvätska, bromsrör och handbroms för maximal säkerhet.",
    price: "från 1 290 kr",
    savings: "~60%",
    includes: [
      "Byte av bromsbelägg fram eller bak",
      "Byte av bromsskivor vid behov",
      "Kontroll av bromsvätskans kokpunkt",
      "Kontroll av bromsrör och bromsslangar",
      "Kontroll och justering av handbroms",
      "Rengöring och smörjning av bromsok",
      "Provkörning efter utfört arbete",
      "Skriftlig garanti på utfört arbete",
    ],
    faqs: [
      {
        q: "Hur vet jag att bromsarna behöver bytas?",
        a: "Vanliga tecken är skrikande eller gnisslande ljud vid inbromsning, längre bromssträcka, vibrationer i ratten vid bromsning eller att bilen drar åt ena sidan. Kontrollampan för bromsar kan också tändas.",
      },
      {
        q: "Måste jag byta både belägg och skivor samtidigt?",
        a: "Inte nödvändigtvis. Bromsbelägg slits snabbare och behöver bytas oftare. Bromsskivor kan oftast användas genom 2–3 uppsättningar belägg, men verkstaden kontrollerar tjockleken och avgör om byte behövs.",
      },
      {
        q: "Hur länge håller nya bromsar?",
        a: "Bromsbeläggens livslängd varierar mellan 30 000 och 70 000 km beroende på körstil, bilmodell och typ av belägg. Bromsskivor håller vanligtvis 60 000–120 000 km.",
      },
    ],
  },
  dack: {
    title: "Däck & hjulbyte",
    desc: "Snabbt och professionellt däckbyte med moderna maskiner. Vi erbjuder både hjulbyte (sommardäck/vinterdäck) och montering av nya däck. Balansering och ventilbyte ingår alltid.",
    price: "från 199 kr",
    savings: "~65%",
    includes: [
      "Byte av alla fyra hjul",
      "Kontroll av mönsterdjup på alla däck",
      "Balansering av hjulen",
      "Kontroll och justering av lufttryck",
      "Byte av ventiler vid behov",
      "Kontroll av hjulbultar och fälgar",
      "Visuell kontroll av bromskomponenter",
      "Momentdragning av hjulbultar",
    ],
    faqs: [
      {
        q: "När ska jag byta till vinterdäck?",
        a: "Vinterdäck ska användas från 1 oktober till 15 april vid vinterväglag. Rekommendationen är att byta när temperaturen varaktigt understiger +7°C, vanligtvis i oktober–november.",
      },
      {
        q: "Vad är skillnaden mellan hjulbyte och däckbyte?",
        a: "Hjulbyte innebär att hela hjulet (fälg + däck) byts, till exempel vid säsongsbyte. Däckbyte innebär att ett nytt däck monteras på befintlig fälg, till exempel vid slitage.",
      },
      {
        q: "Behöver jag balansera hjulen vid varje byte?",
        a: "Ja, balansering rekommenderas vid varje hjulbyte för att undvika vibrationer och ojämnt slitage. Det förlänger livslängden på både däck och hjulupphängning.",
      },
    ],
  },
  oljebyte: {
    title: "Oljebyte",
    desc: "Professionellt oljebyte med rätt olja för just din bilmodell. Vi använder alltid olja som uppfyller tillverkarens specifikationer och byter oljefilter vid samma tillfälle.",
    price: "från 799 kr",
    savings: "~56%",
    includes: [
      "Tömning av gammal motorolja",
      "Påfyllning av ny motorolja enligt tillverkarens specifikation",
      "Byte av oljefilter",
      "Kontroll av oljepluggspackning",
      "Återställning av serviceindikator",
      "Kontroll av oljenivå efter byte",
    ],
    faqs: [
      {
        q: "Hur ofta ska jag byta olja?",
        a: "Intervallet varierar mellan 10 000 och 30 000 km beroende på bilmodell och typ av olja. Moderna bilar med syntetolja kan köra längre intervall. Se din bils servicebok för exakta rekommendationer.",
      },
      {
        q: "Vilken olja ska jag använda?",
        a: "Det beror på din bilmodell. Varje tillverkare specificerar en viskositet (t.ex. 5W-30) och en kvalitetsnorm. Verkstaden väljer alltid rätt olja för din bil.",
      },
      {
        q: "Kan jag byta olja själv?",
        a: "Tekniskt sett ja, men det kräver rätt verktyg, kunskap om oljemängd och specifikation, samt att gammal olja hanteras miljömässigt korrekt. De flesta sparar tid och besvär genom att låta en verkstad göra det.",
      },
    ],
  },
  "ac-service": {
    title: "AC-service",
    desc: "Komplett AC-service med påfyllning av köldmedium, läckagekontroll och funktionstest. Vi säkerställer att din AC kyler effektivt och att systemet är fritt från läckor.",
    price: "från 690 kr",
    savings: "~54%",
    includes: [
      "Tömning och påfyllning av köldmedium",
      "Läckagekontroll av hela AC-systemet",
      "Funktionstest av kompressor och fläkt",
      "Kontroll av kabinfilter",
      "Byte av kabinfilter vid behov",
      "Desinfektion av ventilationssystemet",
    ],
    faqs: [
      {
        q: "Hur ofta ska AC:n servas?",
        a: "AC-systemet bör servas vartannat år. Köldmedium läcker naturligt ut med ca 10–15% per år, så regelbunden service säkerställer optimal kyleffekt.",
      },
      {
        q: "Varför kyler inte min AC ordentligt?",
        a: "De vanligaste orsakerna är låg nivå av köldmedium, igensatt kabinfilter, defekt kompressor eller läckage i systemet. En AC-service identifierar och åtgärdar problemet.",
      },
      {
        q: "Bör jag köra AC:n även på vintern?",
        a: "Ja, det rekommenderas att köra AC:n i minst 10 minuter varje vecka, även under vintern. Det håller packningarna smorda och förhindrar att kompressorn fastnar.",
      },
    ],
  },
  besiktning: {
    title: "Besiktning",
    desc: "Boka kontrollbesiktning hos en auktoriserad besiktningsstation nära dig. Vi hjälper dig hitta bästa pris och ledigaste tider så att du slipper vänta.",
    price: "från 350 kr",
    includes: [
      "Fullständig kontrollbesiktning enligt Transportstyrelsens krav",
      "Kontroll av bromsar, styrning och fjädring",
      "Kontroll av belysning och reflexer",
      "Avgastest och miljökontroll",
      "Kontroll av kaross och bärande delar",
      "Besiktningsprotokoll skickas digitalt",
    ],
    faqs: [
      {
        q: "Hur ofta måste bilen besiktigas?",
        a: "Nya bilar besiktigas första gången efter tre år, därefter vartannat år. Bilar äldre än 2009 besiktigas varje år. Tyngre fordon kan ha andra intervall.",
      },
      {
        q: "Vad händer om bilen inte godkänns?",
        a: "Du får en lista på brister som måste åtgärdas. Beroende på bristernas allvar har du antingen en eller två månader på dig att åtgärda och ombesiktiga bilen.",
      },
      {
        q: "Kan jag förbereda bilen själv innan besiktning?",
        a: "Ja, kontrollera att alla lampor fungerar, att vindrutetorkarna fungerar, att det inte finns sprickor i vindrutan och att däcken har tillräckligt mönsterdjup. Det ökar chansen att bilen godkänns direkt.",
      },
    ],
  },
  motordiagnos: {
    title: "Motordiagnos",
    desc: "Avancerad datordiagnos av din bils motor och elektroniska system. Vi läser av felkoder, analyserar sensordata och ger dig en tydlig rapport om bilens skick.",
    price: "från 490 kr",
    includes: [
      "Avläsning av samtliga felkoder med OBD-II",
      "Analys av motorns sensorvärden i realtid",
      "Kontroll av bränslesystem och insprutning",
      "Kontroll av avgassystem och katalysator",
      "Kontroll av tändsystem och tändstift",
      "Skriftlig diagnosrapport med åtgärdsförslag",
    ],
    faqs: [
      {
        q: "När behöver jag en motordiagnos?",
        a: "Om motorlampan lyser, bilen går ojämnt, drar mer bränsle än vanligt eller har tappat kraft. En diagnos avslöjar exakt vad som är fel utan att behöva demontera någonting.",
      },
      {
        q: "Vad är en felkod?",
        a: "Felkoder (DTC) genereras av bilens dator när en sensor rapporterar värden utanför normalområdet. De lagras i bilens minne och kan läsas av med diagnosverktyg.",
      },
      {
        q: "Kan jag köra bilen med motorlampan tänd?",
        a: "Det beror på. En fast lysande motorlampa indikerar oftast ett mindre allvarligt fel, medan en blinkande motorlampa kan tyda på allvarliga problem. Boka diagnos så snart som möjligt.",
      },
    ],
  },
  lackreparation: {
    title: "Lackreparation",
    desc: "Professionell lackreparation för repor, stenskott och andra skador på bilens lack. Vi matchar din bils exakta kulör och återställer ytan till nyskick.",
    price: "från 1 500 kr",
    includes: [
      "Bedömning och offert på alla lackskador",
      "Spackling och slipning av skadade ytor",
      "Applicering av grundfärg och baslack",
      "Klarlackering för hållbart skydd",
      "Polering och finish för sömlöst resultat",
      "Färgmatchning med datoriserat system",
    ],
    faqs: [
      {
        q: "Hur lång tid tar en lackreparation?",
        a: "En mindre repa eller stenskott kan lagas på 1–2 timmar. Större skador som kräver omlackering av en hel panel tar vanligtvis 2–3 arbetsdagar.",
      },
      {
        q: "Syns det att lacken har reparerats?",
        a: "Med modern teknik och datoriserad färgmatchning blir resultatet i princip osynligt. Professionella lackreparationer håller samma kvalitet som fabrikslacken.",
      },
      {
        q: "Täcks lackreparation av försäkringen?",
        a: "Det beror på din försäkring och hur skadan uppstod. Stenskott och skadegörelse täcks ofta av halvförsäkring eller helförsäkring. Kontakta ditt försäkringsbolag för mer information.",
      },
    ],
  },
};

export default function ServicePage() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug;
  const service = services[slug];
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  if (!service) {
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
        <main className="py-20 text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Tjänsten hittades inte</h1>
          <p className="text-sm text-muted mb-6">Vi kunde inte hitta den tjänst du letar efter.</p>
          <a href="/" className="text-sm text-primary hover:underline">&larr; Tillbaka till startsidan</a>
        </main>
      </div>
    );
  }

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

      {/* Hero */}
      <section className="bg-dark text-white py-14 md:py-18">
        <div className="mx-auto max-w-6xl px-5">
          <h1 className="text-2xl md:text-3xl font-bold mb-3">{service.title}</h1>
          <p className="text-sm text-gray-300 max-w-2xl leading-relaxed mb-6">{service.desc}</p>
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-block bg-white/10 border border-white/20 text-white text-sm font-semibold px-4 py-2 rounded-md">
              {service.price}
            </span>
            {service.savings && (
              <span className="text-xs text-accent-light font-semibold">
                Spara {service.savings} jämfört med märkesverkstad
              </span>
            )}
          </div>
          <div className="mt-6">
            <a
              href="/skapa"
              className="inline-block bg-accent hover:bg-accent/90 text-white text-sm font-semibold px-6 py-3 rounded-md transition-colors"
            >
              Få offerter
            </a>
          </div>
        </div>
      </section>

      {/* Vad ingår */}
      <section className="py-14 md:py-16">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-xl font-bold text-foreground mb-6">Vad ingår</h2>
          <div className="grid md:grid-cols-2 gap-3">
            {service.includes.map((item) => (
              <div key={item} className="flex items-start gap-3 p-4 bg-gray-50 rounded-md border border-gray-200">
                <svg className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-sm text-foreground">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vanliga frågor */}
      <section className="py-14 md:py-16 bg-gray-50">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-xl font-bold text-foreground mb-6">Vanliga frågor om {service.title.toLowerCase()}</h2>
          <div className="space-y-3">
            {service.faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-md border border-gray-200 overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 p-4 text-left cursor-pointer"
                >
                  <span className="text-sm font-medium text-foreground">{faq.q}</span>
                  <svg
                    className={`w-4 h-4 text-muted flex-shrink-0 transition-transform ${openFaq === i ? "rotate-180" : ""}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openFaq === i && (
                  <div className="px-4 pb-4">
                    <p className="text-sm text-muted leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Så fungerar det */}
      <section className="py-14 md:py-16">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-xl font-bold text-foreground mb-6">Så fungerar det</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                step: "1",
                title: "Beskriv ditt behov",
                desc: "Ange ditt registreringsnummer och välj tjänst. Vi hämtar bilens uppgifter automatiskt.",
              },
              {
                step: "2",
                title: "Jämför offerter",
                desc: "Få bindande fastpris från verifierade verkstäder i ditt område inom minuter.",
              },
              {
                step: "3",
                title: "Boka & spara",
                desc: "Välj den offert som passar dig bäst och boka direkt. 3 års garanti ingår alltid.",
              },
            ].map((s) => (
              <div key={s.step} className="p-5 bg-gray-50 rounded-md border border-gray-200">
                <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold mb-3">
                  {s.step}
                </div>
                <h3 className="text-sm font-semibold text-foreground mb-1">{s.title}</h3>
                <p className="text-xs text-muted leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 md:py-16 bg-gray-50">
        <div className="mx-auto max-w-6xl px-5 text-center">
          <h2 className="text-xl font-bold text-foreground mb-2">Jämför pris på {service.title.toLowerCase()}</h2>
          <p className="text-sm text-muted mb-6">
            Få offerter från verifierade verkstäder och spara pengar.
          </p>
          <a
            href="/skapa"
            className="inline-block bg-accent hover:bg-accent/90 text-white text-sm font-semibold px-6 py-3 rounded-md transition-colors"
          >
            Jämför pris på {service.title.toLowerCase()}
          </a>
        </div>
      </section>

      {/* Footer link */}
      <div className="py-8 border-t border-gray-100">
        <div className="mx-auto max-w-6xl px-5">
          <a href="/" className="text-sm text-primary hover:underline">&larr; Tillbaka till startsidan</a>
        </div>
      </div>
    </div>
  );
}
