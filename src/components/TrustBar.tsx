const guarantees = [
  {
    title: "Bindande fastpris",
    desc: "Priset kan aldrig höjas i efterhand.",
    icon: (
      <div className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          <path d="M9 12l2 2 4-4"/>
        </svg>
      </div>
    ),
  },
  {
    title: "3 års garanti",
    desc: "På arbete och delar vid varje bokning.",
    icon: (
      <div className="w-11 h-11 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
        <span className="text-sm font-extrabold text-accent">3 år</span>
      </div>
    ),
  },
  {
    title: "Verifierade verkstäder",
    desc: "Kvalitetskontrollerade och godkända.",
    icon: (
      <div className="w-11 h-11 rounded-full bg-green-50 flex items-center justify-center flex-shrink-0">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
          <polyline points="22 4 12 14.01 9 11.01"/>
        </svg>
      </div>
    ),
  },
  {
    title: "Spara upp till 60%",
    desc: "Jämfört med att gå direkt till verkstaden.",
    icon: (
      <div className="w-11 h-11 rounded-full bg-amber-50 flex items-center justify-center flex-shrink-0">
        <span className="text-sm font-extrabold text-amber-600">60%</span>
      </div>
    ),
  },
];

export default function TrustBar() {
  return (
    <section className="py-8 bg-white border-b border-gray-100">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {guarantees.map((g) => (
            <div key={g.title} className="flex items-center gap-3">
              {g.icon}
              <div>
                <div className="text-[13px] font-bold text-foreground">{g.title}</div>
                <div className="text-[11px] text-muted">{g.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
