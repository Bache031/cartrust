"use client";

import Link from "next/link";
import { MekkaWordmark } from "@/components/MekkaLogo";

const articles = [
  {
    slug: "spara-pengar-bilservice",
    title: "Så sparar du pengar på bilservice",
    excerpt:
      "Att jämföra priser mellan verkstäder kan spara tusenlappar varje år. Vi delar med oss av de bästa tipsen för att hålla nere kostnaderna utan att tumma på kvaliteten.",
    date: "2026-03-18",
    readTime: "4 min",
    category: "Tips",
  },
  {
    slug: "vad-kostar-bromsbyte",
    title: "Vad kostar ett bromsbyte?",
    excerpt:
      "Priset för ett bromsbyte varierar kraftigt beroende på bilmodell och verkstad. Här går vi igenom vad du kan förvänta dig att betala och hur du hittar bästa priset.",
    date: "2026-03-12",
    readTime: "5 min",
    category: "Prisguide",
  },
  {
    slug: "tecken-bil-behover-service",
    title: "5 tecken på att din bil behöver service",
    excerpt:
      "Ignorerar du varningssignalerna kan det bli dyrt i längden. Lär dig känna igen de vanligaste tecknen på att det är dags att boka service.",
    date: "2026-03-05",
    readTime: "3 min",
    category: "Tips",
  },
  {
    slug: "liten-vs-stor-service",
    title: "Skillnaden mellan liten och stor service",
    excerpt:
      "Många bilägare vet inte skillnaden mellan liten och stor service. Vi förklarar vad som ingår i respektive och när du behöver vilken.",
    date: "2026-02-26",
    readTime: "4 min",
    category: "Guide",
  },
  {
    slug: "valj-ratt-verkstad",
    title: "Så väljer du rätt verkstad",
    excerpt:
      "Att välja verkstad handlar om mer än bara pris. Vi går igenom vad du bör tänka på för att hitta en pålitlig verkstad som passar dina behov.",
    date: "2026-02-18",
    readTime: "5 min",
    category: "Guide",
  },
  {
    slug: "elbil-vs-diesel",
    title: "Elbil vs diesel — underhållskostnader",
    excerpt:
      "Hur skiljer sig underhållskostnaderna mellan en elbil och en dieselbil? Vi jämför de vanligaste kostnaderna och visar vad du kan spara.",
    date: "2026-02-10",
    readTime: "6 min",
    category: "Jämförelse",
  },
];

const categoryColors: Record<string, string> = {
  Tips: "bg-blue-100 text-blue-700",
  Prisguide: "bg-emerald-100 text-emerald-700",
  Guide: "bg-amber-100 text-amber-700",
  Jämförelse: "bg-purple-100 text-purple-700",
};

export default function BloggPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-100">
        <div className="mx-auto max-w-6xl px-5 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-1.5">
            <MekkaWordmark className="text-base text-foreground" />
          </Link>
          <Link
            href="/"
            className="text-sm text-primary hover:underline"
          >
            Tillbaka
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-12">
        <h1 className="text-2xl md:text-3xl font-bold text-foreground">
          Blogg
        </h1>
        <p className="mt-2 text-muted text-sm">
          Tips, guider och nyheter om bilservice och underhåll.
        </p>

        <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {articles.map((a) => (
            <Link
              key={a.slug}
              href={`/blogg/${a.slug}`}
              className="bg-white rounded-lg border border-gray-200 p-5 hover:shadow-md hover:border-gray-300 transition-all group"
            >
              <div className="flex items-center gap-2 mb-3">
                <span
                  className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${categoryColors[a.category] || "bg-gray-100 text-gray-700"}`}
                >
                  {a.category}
                </span>
                <span className="text-[11px] text-muted">
                  {a.readTime} läsning
                </span>
              </div>
              <h2 className="text-base font-semibold text-foreground group-hover:text-primary transition-colors">
                {a.title}
              </h2>
              <p className="mt-2 text-[13px] text-muted leading-relaxed">
                {a.excerpt}
              </p>
              <div className="mt-4 text-[11px] text-muted">{a.date}</div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
