"use client";

import { use } from "react";
import Link from "next/link";
import { MekkaWordmark } from "@/components/MekkaLogo";

interface Article {
  title: string;
  date: string;
  readTime: string;
  category: string;
  paragraphs: string[];
}

const articles: Record<string, Article> = {
  "spara-pengar-bilservice": {
    title: "Så sparar du pengar på bilservice",
    date: "2026-03-18",
    readTime: "4 min",
    category: "Tips",
    paragraphs: [
      "Att äga bil innebär löpande kostnader för underhåll och reparationer. Men det finns flera sätt att hålla nere utgifterna utan att kompromissa med säkerheten. Det viktigaste steget är att alltid jämföra priser mellan olika verkstäder innan du bokar. Prisskillnaderna kan vara förvånansvärt stora — ibland upp till 60 procent för samma jobb.",
      "En annan effektiv strategi är att följa bilens serviceintervall noggrant. Genom att genomföra regelbunden service i tid undviker du dyrare reparationer längre fram. Ett oljebyte som skjuts upp kan till exempel leda till motorskador som kostar tiotusentals kronor att åtgärda.",
      "Det lönar sig också att vara påläst om vad som faktiskt behöver göras vid varje servicetillfälle. Fråga verkstaden om en detaljerad offert och jämför med tillverkarens rekommendationer. På så sätt slipper du betala för åtgärder som egentligen inte behövs ännu.",
      "Med CarTrust kan du enkelt jämföra offerter från flera verkstäder i din stad. Du får bindande fastpris, så du vet exakt vad det kostar innan du bokar. Det är det smartaste sättet att spara pengar på bilservice.",
    ],
  },
  "vad-kostar-bromsbyte": {
    title: "Vad kostar ett bromsbyte?",
    date: "2026-03-12",
    readTime: "5 min",
    category: "Prisguide",
    paragraphs: [
      "Bromsbyte är en av de vanligaste reparationerna för bilar i Sverige. Priset varierar beroende på bilmodell, typ av bromsar och vilken verkstad du väljer. För en vanlig personbil ligger kostnaden för att byta bromsbelägg på framaxeln normalt mellan 2 000 och 5 000 kronor inklusive arbete och material.",
      "Om även bromsskivorna behöver bytas stiger priset avsevärt. Ett komplett bromsbyte med nya skivor och belägg på båda axlarna kan kosta mellan 6 000 och 12 000 kronor. Premiumbilar som BMW, Mercedes och Audi tenderar att hamna i den övre delen av skalan på grund av dyrare originaldelar.",
      "Det är viktigt att inte skjuta upp ett bromsbyte. Slitna bromsar förlänger bromssträckan och ökar risken för olyckor. Dessutom kan körning med utslitna belägg skada bromsskivorna, vilket gör reparationen betydligt dyrare. Lyssna efter gnissel eller skrapljud när du bromsar — det är ofta ett tidigt tecken på att beläggen börjar ta slut.",
      "Genom att jämföra priser via CarTrust kan du spara i genomsnitt 2 800 kronor på ett bromsbyte. Du får offerter från verifierade verkstäder nära dig, med bindande fastpris och garanti på arbetet.",
    ],
  },
  "tecken-bil-behover-service": {
    title: "5 tecken på att din bil behöver service",
    date: "2026-03-05",
    readTime: "3 min",
    category: "Tips",
    paragraphs: [
      "Din bil ger dig ofta tydliga signaler när något inte stämmer. Det gäller att lyssna på dem i tid för att undvika kostsamma reparationer. Här är fem vanliga tecken på att det är dags att boka service.",
      "För det första: varningslampor på instrumentpanelen. Motorlampan, oljelampan eller serviceindikatorn lyser inte utan anledning. Ignorera dem inte. För det andra: ovanliga ljud. Gnissel från bromsarna, knackningar från motorn eller surrande ljud vid svängar kan alla tyda på slitage som behöver åtgärdas.",
      "För det tredje: förändrad körupplevelse. Om bilen drar åt ett håll, vibrerar i ratten eller känns trög kan det vara dags för hjulinställning, däckbyte eller bromsjustering. För det fjärde: ökad bränsleförbrukning. En motor som inte är välservad drar mer bränsle. Smutsiga luftfilter, gamla tändstift eller felaktigt motorvärde kan vara orsaken.",
      "Slutligen det femte tecknet: det har gått lång tid sedan senaste servicen. Även om bilen känns bra bör du följa tillverkarens rekommenderade serviceintervall. Förebyggande underhåll är alltid billigare än akuta reparationer. Boka enkelt via CarTrust och jämför priser från verkstäder nära dig.",
    ],
  },
  "liten-vs-stor-service": {
    title: "Skillnaden mellan liten och stor service",
    date: "2026-02-26",
    readTime: "4 min",
    category: "Guide",
    paragraphs: [
      "När det är dags för service på bilen stöter du ofta på begreppen liten service och stor service. Men vad innebär de egentligen och vilken behöver du? Skillnaden handlar främst om omfattningen av de kontroller och byten som görs.",
      "En liten service är det grundläggande underhållet som normalt utförs varje år eller var 15 000–20 000 mil. Den inkluderar vanligtvis oljebyte med nytt oljefilter, kontroll av bromsar, däck, belysning och vätskenivåer. Det är en snabb och relativt billig åtgärd som håller bilen i gott skick mellan de större servicetillfällena.",
      "Stor service görs mer sällan, typiskt vartannat eller var tredje år beroende på bilmodell. Utöver allt som ingår i en liten service tillkommer byte av luftfilter, kupéfilter, tändstift (på bensinbilar), bromsvätskor och ibland kamrem eller drivrem. Priset för en stor service är naturligtvis högre, men den är nödvändig för att bilens komponenter ska hålla länge.",
      "Oavsett vilken typ av service du behöver lönar det sig att jämföra priser. Med CarTrust får du offerter från flera verkstäder så att du kan välja det bästa priset med garanti på arbetet.",
    ],
  },
  "valj-ratt-verkstad": {
    title: "Så väljer du rätt verkstad",
    date: "2026-02-18",
    readTime: "5 min",
    category: "Guide",
    paragraphs: [
      "Att hitta en bra verkstad handlar om mer än att välja den billigaste. Du vill ha en verkstad som levererar kvalitet, är transparent med priser och som du kan lita på. Men hur vet du vilken verkstad som är rätt för dig?",
      "Börja med att kolla omdömen och betyg från andra kunder. Verkstäder med många positiva recensioner och höga betyg på plattformar som Google eller Trustpilot tenderar att hålla högre kvalitet. Titta också på om verkstaden är auktoriserad eller certifierad — det ger en extra trygghetsnivå.",
      "Var inte rädd för att be om en detaljerad offert innan du lämnar in bilen. En seriös verkstad ska kunna specificera vad som behöver göras och vad det kostar. Undvik verkstäder som ger vaga prisuppskattningar eller som lägger till kostnader i efterhand utan att ha informerat dig i förväg.",
      "Med CarTrust slipper du osäkerheten. Alla verkstäder i vårt nätverk är verifierade och erbjuder bindande fastpriser. Du kan jämföra offerter, läsa omdömen och boka direkt — allt på ett ställe. Det är det moderna sättet att välja verkstad.",
    ],
  },
  "elbil-vs-diesel": {
    title: "Elbil vs diesel — underhållskostnader",
    date: "2026-02-10",
    readTime: "6 min",
    category: "Jämförelse",
    paragraphs: [
      "Övergången till elbilar pågår för fullt i Sverige, och en vanlig fråga är hur underhållskostnaderna skiljer sig jämfört med traditionella dieselbilar. Svaret är tydligt: elbilar är generellt billigare att underhålla, men det finns nyanser som är värda att känna till.",
      "En elbil har betydligt färre rörliga delar än en dieselbil. Det finns ingen förbränningsmotor, inget avgassystem, inget oljebyte och ingen koppling som slits. Bromsarna håller också längre tack vare regenerativ bromsning. Enligt branschdata sparar elbilsägare i genomsnitt 30–50 procent på underhållskostnader jämfört med dieselbilsägare.",
      "Men elbilar är inte underhållsfria. Däckslitaget kan vara högre på grund av batteriets vikt, och däckbyten kostar lika mycket oavsett drivlina. Batteriets hälsa är en annan faktor — även om de flesta tillverkare ger 8 års garanti på batteriet kan ett byte utanför garantitiden bli mycket kostsamt.",
      "Oavsett om du kör elbil eller diesel lönar det sig att jämföra priser på service och reparationer. Med CarTrust hittar du verkstäder som specialiserar sig på just din biltyp, med transparenta priser och garanti. Jämför offerter och spara — oavsett vad som driver din bil.",
    ],
  },
};

export default function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const article = articles[slug];

  if (!article) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground">
            Artikeln hittades inte
          </h1>
          <Link href="/blogg" className="mt-4 inline-block text-primary hover:underline text-sm">
            Tillbaka till bloggen
          </Link>
        </div>
      </div>
    );
  }

  const categoryColors: Record<string, string> = {
    Tips: "bg-blue-100 text-blue-700",
    Prisguide: "bg-emerald-100 text-emerald-700",
    Guide: "bg-amber-100 text-amber-700",
    Jämförelse: "bg-purple-100 text-purple-700",
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-100">
        <div className="mx-auto max-w-6xl px-5 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-1.5">
            <MekkaWordmark className="text-base text-foreground" />
          </Link>
          <Link href="/blogg" className="text-sm text-primary hover:underline">
            Alla artiklar
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-5 py-12">
        <div className="flex items-center gap-3 mb-4">
          <span
            className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${categoryColors[article.category] || "bg-gray-100 text-gray-700"}`}
          >
            {article.category}
          </span>
          <span className="text-[12px] text-muted">{article.date}</span>
          <span className="text-[12px] text-muted">
            {article.readTime} läsning
          </span>
        </div>

        <h1 className="text-2xl md:text-3xl font-bold text-foreground">
          {article.title}
        </h1>

        <div className="mt-8 space-y-5">
          {article.paragraphs.map((p, i) => (
            <p
              key={i}
              className="text-[15px] text-foreground leading-relaxed"
            >
              {p}
            </p>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 p-6 bg-white rounded-lg border border-gray-200 text-center">
          <h3 className="text-lg font-semibold text-foreground">
            Redo att spara på din bilservice?
          </h3>
          <p className="mt-1 text-sm text-muted">
            Jämför priser från verkstäder nära dig och få bindande fastpris.
          </p>
          <Link
            href="/skapa"
            className="mt-4 inline-block bg-primary text-white px-6 py-2.5 rounded-md text-sm font-medium hover:opacity-90 transition-opacity"
          >
            Jämför pris nu
          </Link>
        </div>
      </main>
    </div>
  );
}
