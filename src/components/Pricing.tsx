const rows = [
  { name: "Hjulbyte", carTrust: "199", other: "580", pct: "66" },
  { name: "Däckbyte", carTrust: "599", other: "1 400", pct: "57" },
  { name: "Oljebyte", carTrust: "799", other: "1 800", pct: "56" },
  { name: "Stor service", carTrust: "2 490", other: "5 500", pct: "55" },
  { name: "Bromsbelägg", carTrust: "1 290", other: "3 200", pct: "60" },
  { name: "AC-service", carTrust: "690", other: "1 500", pct: "54" },
];

export default function Pricing() {
  return (
    <section id="priser" className="py-14 md:py-16 bg-gray-50">
      <div className="mx-auto max-w-3xl px-5">
        <h2 className="text-xl md:text-2xl font-bold text-center">Se vad du sparar</h2>
        <p className="mt-1.5 text-sm text-muted text-center">CarTrust-pris vs snittpris hos vanlig verkstad.</p>

        <div className="mt-8 rounded-md border border-gray-200 bg-white overflow-hidden text-[13px]">
          {/* Header */}
          <div className="grid grid-cols-4 gap-3 px-4 py-2.5 bg-gray-50 text-[10px] font-semibold text-gray-400 uppercase tracking-wider border-b border-gray-200">
            <div>Tjänst</div>
            <div className="text-right">Via CarTrust</div>
            <div className="text-right">Snittverkstad</div>
            <div className="text-right">Du sparar</div>
          </div>
          {rows.map((r, i) => (
            <div key={r.name} className={`grid grid-cols-4 gap-3 px-4 py-3 items-center ${i < rows.length - 1 ? "border-b border-gray-100" : ""}`}>
              <div className="font-medium text-foreground">{r.name}</div>
              <div className="text-right font-semibold text-primary">{r.carTrust} kr</div>
              <div className="text-right text-gray-400 line-through">{r.other} kr</div>
              <div className="text-right text-[12px] font-semibold text-accent">-{r.pct}%</div>
            </div>
          ))}
        </div>

        <p className="mt-3 text-[11px] text-gray-400 text-center leading-relaxed">
          Alla priser är &quot;från&quot;-priser. Priset i din offert är alltid bindande och kan aldrig höjas.
        </p>
      </div>
    </section>
  );
}
