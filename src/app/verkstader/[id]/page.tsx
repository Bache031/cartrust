"use client";

import { useParams } from "next/navigation";
import { MekkaWordmark } from "@/components/MekkaLogo";

interface Workshop {
  name: string;
  city: string;
  rating: number;
  reviews: number;
  services: string[];
  address: string;
  phone: string;
  hours: string;
  fakeReviews: { name: string; initials: string; stars: number; text: string }[];
}

const workshops: Record<string, Workshop> = {
  "nordic-bil": {
    name: "Nordic Bil & Motor",
    city: "Stockholm",
    rating: 4.8,
    reviews: 342,
    services: ["Service", "Bromsar", "Däck", "Oljebyte"],
    address: "Sveavägen 45, Stockholm",
    phone: "08-123 45 67",
    hours: "Mån-Fre 07-18",
    fakeReviews: [
      { name: "Erik L.", initials: "EL", stars: 5, text: "Fantastisk service! Bytte bromsar på min Volvo och priset var precis som offererat. Rekommenderas varmt." },
      { name: "Anna K.", initials: "AK", stars: 5, text: "Snabbt och proffsigt. Fick tillbaka bilen samma dag. Mycket nöjd med kommunikationen." },
      { name: "Jonas M.", initials: "JM", stars: 4, text: "Bra pris på service. Lite lång väntetid för bokning men resultatet var utmärkt." },
    ],
  },
  "mekonomen-kungsholmen": {
    name: "Mekonomen Kungsholmen",
    city: "Stockholm",
    rating: 4.6,
    reviews: 891,
    services: ["Service", "Bromsar", "Däck", "Oljebyte", "AC", "Besiktning"],
    address: "Kungsholmsgatan 12, Stockholm",
    phone: "08-234 56 78",
    hours: "Mån-Fre 07-17, Lör 09-14",
    fakeReviews: [
      { name: "Sara P.", initials: "SP", stars: 5, text: "Alltid pålitliga. Har använt dem i tre år för allt från service till besiktning." },
      { name: "Mohammed R.", initials: "MR", stars: 4, text: "Bra verkstad med rimliga priser. AC-servicen var snabb och effektiv." },
      { name: "Karin B.", initials: "KB", stars: 5, text: "Trevlig personal och ärliga med vad som behöver göras. Ingen onödig merförsäljning." },
    ],
  },
  "autoexperten-solna": {
    name: "Autoexperten Solna",
    city: "Solna",
    rating: 4.4,
    reviews: 214,
    services: ["Service", "Bromsar", "Däck"],
    address: "Solnavägen 88, Solna",
    phone: "08-345 67 89",
    hours: "Mån-Fre 08-17",
    fakeReviews: [
      { name: "Lars O.", initials: "LO", stars: 5, text: "Bästa priset på däckbyte i Solna. Snabb och professionell hantering." },
      { name: "Lina S.", initials: "LS", stars: 4, text: "Trevligt bemötande och rimligt pris. Fick bilen klar en dag innan utlovat." },
      { name: "Ali H.", initials: "AH", stars: 4, text: "Kompetenta mekaniker. Förklarade tydligt vad som behövde göras med bromsarna." },
    ],
  },
};

function StarRating({ rating, size = 16 }: { rating: number; size?: number }) {
  return (
    <div className="flex gap-[2px]">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill={star <= Math.round(rating) ? "#f59e0b" : "#e5e7eb"}
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </div>
  );
}

export default function WorkshopPage() {
  const params = useParams<{ id: string }>();
  const workshop = workshops[params.id];

  if (!workshop) {
    return (
      <div className="min-h-screen bg-white">
        <header className="bg-white border-b border-gray-100">
          <div className="mx-auto max-w-6xl px-5 h-14 flex items-center gap-4">
            <a href="/" className="flex items-center gap-2 text-sm text-muted hover:text-foreground transition-colors">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5" /><path d="m12 19-7-7 7-7" />
              </svg>
              Tillbaka
            </a>
            <a href="/" className="flex items-center">
              <MekkaWordmark className="text-[15px] text-foreground" />
            </a>
          </div>
        </header>
        <main className="py-20 text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Verkstaden hittades inte</h1>
          <p className="text-sm text-muted mb-6">Vi kunde inte hitta den verkstad du letar efter.</p>
          <a href="/" className="text-sm text-primary hover:underline">&larr; Tillbaka till startsidan</a>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-100">
        <div className="mx-auto max-w-6xl px-5 h-14 flex items-center gap-4">
          <a href="/" className="flex items-center gap-2 text-sm text-muted hover:text-foreground transition-colors">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5" /><path d="m12 19-7-7 7-7" />
            </svg>
            Tillbaka
          </a>
          <a href="/" className="flex items-center">
            <MekkaWordmark className="text-[15px] text-foreground" />
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-5 py-10 md:py-14">
        {/* Workshop header */}
        <div className="mb-8">
          <div className="flex flex-wrap items-center gap-3 mb-2">
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">{workshop.name}</h1>
            <span className="inline-flex items-center gap-1.5 bg-success/10 text-success text-xs font-semibold px-3 py-1 rounded-full">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" />
              </svg>
              Verifierad verkstad
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted">{workshop.city}</span>
            <span className="text-gray-300">&middot;</span>
            <div className="flex items-center gap-1.5">
              <StarRating rating={workshop.rating} />
              <span className="text-sm font-semibold text-foreground">{workshop.rating}</span>
              <span className="text-sm text-muted">({workshop.reviews} omdömen)</span>
            </div>
          </div>
        </div>

        {/* Info grid */}
        <div className="grid sm:grid-cols-2 gap-4 mb-10">
          {/* Address */}
          <div className="p-5 rounded-lg border border-gray-200 bg-white">
            <div className="flex items-start gap-3">
              <svg className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <div>
                <div className="text-xs text-muted font-medium mb-0.5">Adress</div>
                <div className="text-sm text-foreground">{workshop.address}</div>
              </div>
            </div>
          </div>

          {/* Phone */}
          <div className="p-5 rounded-lg border border-gray-200 bg-white">
            <div className="flex items-start gap-3">
              <svg className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <div>
                <div className="text-xs text-muted font-medium mb-0.5">Telefon</div>
                <a href={`tel:${workshop.phone.replace(/[^0-9+]/g, "")}`} className="text-sm text-primary hover:underline">
                  {workshop.phone}
                </a>
              </div>
            </div>
          </div>

          {/* Opening hours */}
          <div className="p-5 rounded-lg border border-gray-200 bg-white">
            <div className="flex items-start gap-3">
              <svg className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <div className="text-xs text-muted font-medium mb-0.5">Öppettider</div>
                <div className="text-sm text-foreground">{workshop.hours}</div>
              </div>
            </div>
          </div>

          {/* Services */}
          <div className="p-5 rounded-lg border border-gray-200 bg-white">
            <div className="flex items-start gap-3">
              <svg className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.573-1.066z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <div>
                <div className="text-xs text-muted font-medium mb-1.5">Tjänster</div>
                <div className="flex flex-wrap gap-1.5">
                  {workshop.services.map((s) => (
                    <span key={s} className="inline-block text-xs font-medium bg-primary/5 text-primary px-2.5 py-1 rounded-full">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews */}
        <div className="mb-10">
          <h2 className="text-lg font-bold text-foreground mb-4">Senaste omdömen</h2>
          <div className="space-y-4">
            {workshop.fakeReviews.map((r) => (
              <div key={r.name} className="p-5 rounded-lg border border-gray-200 bg-white">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">
                    {r.initials}
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-foreground">{r.name}</div>
                    <StarRating rating={r.stars} size={13} />
                  </div>
                </div>
                <p className="text-sm text-muted leading-relaxed">{r.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center p-8 rounded-xl bg-gray-50 border border-gray-200">
          <h3 className="text-lg font-bold text-foreground mb-2">Intresserad?</h3>
          <p className="text-sm text-muted mb-5">
            Få en bindande offert från {workshop.name} helt gratis.
          </p>
          <a
            href="/skapa"
            className="inline-flex items-center gap-2 bg-accent hover:bg-accent-light text-white text-sm font-bold px-8 py-3.5 rounded-lg transition-colors"
          >
            Få offert från denna verkstad
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </a>
        </div>
      </main>
    </div>
  );
}
