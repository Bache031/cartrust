const benefits = [
  {
    title: "Bindande fastpris",
    desc: "Priset du godkänner är priset du betalar. Verkstaden kan aldrig höja i efterhand.",
    bg: "bg-blue-50",
    iconColor: "#2563eb",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "3 års garanti",
    desc: "På arbete och reservdelar vid varje bokning via CarTrust.",
    bg: "bg-orange-50",
    iconColor: "#f97316",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
        <path d="M10 15l2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "Realtidsspårning",
    desc: "Följ reparationen steg för steg med statusuppdateringar och push-notiser.",
    bg: "bg-green-50",
    iconColor: "#16a34a",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
  {
    title: "Foto & video-verifiering",
    desc: "Verkstaden dokumenterar felet innan extra arbete utförs. Du godkänner i appen.",
    bg: "bg-purple-50",
    iconColor: "#9333ea",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#9333ea" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
        <circle cx="12" cy="13" r="4" />
      </svg>
    ),
  },
  {
    title: "Hämta & lämna",
    desc: "Vi hämtar bilen hemma eller på jobbet och lämnar tillbaka den klar.",
    bg: "bg-teal-50",
    iconColor: "#0d9488",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0d9488" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="3" width="15" height="13" rx="2" ry="2" />
        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
  },
  {
    title: "Betala med Swish & Klarna",
    desc: "Betala direkt i appen eller dela upp med Klarna. Enkelt och flexibelt.",
    bg: "bg-pink-50",
    iconColor: "#ec4899",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ec4899" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
        <line x1="1" y1="10" x2="23" y2="10" />
      </svg>
    ),
  },
];

export default function WhyMekka() {
  return (
    <section className="py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground">
            Varför CarTrust?
          </h2>
          <p className="mt-3 text-base text-muted">
            Funktioner ingen annan bilverkstadsplattform i Sverige erbjuder.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {benefits.map((b) => (
            <div
              key={b.title}
              className="rounded-xl border border-gray-200 bg-white p-5 md:p-6 transition-all duration-300 hover:shadow-md hover:shadow-gray-200/60 hover:-translate-y-0.5"
            >
              {/* Icon */}
              <div
                className={`w-12 h-12 rounded-xl ${b.bg} flex items-center justify-center mb-4`}
              >
                {b.icon}
              </div>

              {/* Text */}
              <h3 className="text-sm md:text-base font-semibold text-foreground">
                {b.title}
              </h3>
              <p className="mt-1.5 text-sm text-muted leading-relaxed">
                {b.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
