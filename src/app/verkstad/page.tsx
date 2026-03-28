"use client";

import { useState } from "react";
import { MekkaWordmark } from "@/components/MekkaLogo";

type ServiceItem = { name: string; done?: boolean; included?: boolean; note?: string; part?: string };
type Vehicle = {
  mode: string;
  reg: string;
  vin: string;
  make: string;
  model: string;
  year: number;
  color: string;
  fuel: string;
  transmission: string;
  power: string;
  engineSize: string;
  co2: string;
  weight: string;
  totalWeight: string;
  length: string;
  width: string;
  tiresFront: string;
  tiresRear: string;
  status: string;
  nextInspection: string;
  lastInspection: string;
  inspectionResult: string;
  firstRegistered: string;
  insuranceCompany: string;
  insuranceValid: boolean;
  taxStatus: string;
  yearlyTax: string;
  mileage: number;
  owner: { name: string; city: string } | null;
  serviceInterval: string;
  lastService: { date: string; mileage: number; workshop: string; type: string; items: ServiceItem[] };
  serviceHistory: { date: string; type: string; mileage: number; workshop: string; cost: string }[];
  nextService: { type: string; estimatedDate: string; estimatedMileage: string; items: ServiceItem[]; estimatedPrice: string; note: string };
  recalls: { id: string; desc: string; status: string; date: string }[];
};

function InfoRow({ label, value, warn }: { label: string; value: string; warn?: boolean }) {
  return (
    <div className="flex justify-between py-2 border-b border-gray-100 last:border-0">
      <span className="text-sm text-muted">{label}</span>
      <span className={`text-sm font-medium ${warn ? "text-red-600" : "text-foreground"}`}>{value}</span>
    </div>
  );
}

export default function VerkstadPage() {
  const [input, setInput] = useState("");
  const [vehicle, setVehicle] = useState<Vehicle | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState<"info" | "next" | "last" | "history">("info");

  async function search() {
    const clean = input.replace(/\s/g, "").toUpperCase();
    if (!clean) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`/api/vehicle/${clean}`);
      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "Något gick fel");
        setVehicle(null);
      } else {
        const data = await res.json();
        setVehicle(data);
        setTab("info");
      }
    } catch {
      setError("Kunde inte kontakta servern");
      setVehicle(null);
    }
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-dark">
        <div className="mx-auto max-w-5xl px-5 h-14 flex items-center justify-between">
          <a href="/" className="flex items-center">
            <MekkaWordmark className="text-[15px] text-white" />
            <span className="text-[11px] text-gray-500 ml-2 border-l border-gray-700 pl-2">Verkstadsportal</span>
          </a>
          <a href="/" className="text-[12px] text-gray-500 hover:text-white transition-colors">Tillbaka till cartrust.se</a>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-8">
        {/* Search */}
        <div className="bg-white rounded-lg border border-gray-200 p-5 mb-6">
          <h1 className="text-lg font-bold text-foreground">Fordonsuppslag</h1>
          <p className="text-sm text-muted mt-0.5">Sök registreringsnummer för servicehistorik, teknisk data och planerad service.</p>
          <div className="mt-3 flex gap-2 max-w-sm">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value.toUpperCase().replace(/[^A-Z0-9 ]/g, "").slice(0, 7))}
              onKeyDown={(e) => e.key === "Enter" && search()}
              placeholder="T.ex. ABC 123"
              className="flex-1 h-10 px-3 rounded-md text-sm border border-gray-300 bg-white outline-none focus:border-primary"
            />
            <button
              onClick={search}
              disabled={loading}
              className="h-10 px-5 rounded-md bg-primary hover:bg-primary-dark text-white font-medium text-sm transition-colors cursor-pointer disabled:opacity-50"
            >
              {loading ? "Söker..." : "Sök"}
            </button>
          </div>
          {error && <p className="mt-2 text-sm text-red-600">{error} — Testa ABC123 eller XYZ789.</p>}
        </div>

        {vehicle && (
          <>
            {/* Demo banner */}
            {vehicle.mode === "demo" && (
              <div className="mb-4 px-4 py-2.5 rounded-md bg-amber-50 border border-amber-200 text-[12px] text-amber-800">
                Demodata — koppla in Biluppgifter.se API-nyckel i .env.local för riktig fordonsdata.
              </div>
            )}

            {/* Vehicle header */}
            <div className="bg-white rounded-lg border border-gray-200 p-5 mb-4">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex flex-col items-center px-3 py-2 bg-blue-600 rounded border-2 border-blue-800">
                    <span className="text-[8px] text-blue-200 font-bold">S</span>
                    <span className="text-base font-mono font-bold text-white tracking-widest">{vehicle.reg}</span>
                  </div>
                  <div>
                    <h2 className="text-lg font-bold">{vehicle.make} {vehicle.model}</h2>
                    <div className="flex flex-wrap gap-x-3 gap-y-1 mt-1 text-xs text-muted">
                      <span>{vehicle.year}</span>
                      <span>{vehicle.color}</span>
                      <span>{vehicle.fuel}</span>
                      <span>{vehicle.transmission}</span>
                      <span>{vehicle.power}</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className={`px-3 py-1.5 rounded text-xs font-semibold ${vehicle.status === "I trafik" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>
                    {vehicle.status}
                  </div>
                  {vehicle.recalls?.length > 0 && (
                    <div className="px-3 py-1.5 rounded text-xs font-semibold bg-red-50 text-red-700">
                      {vehicle.recalls.length} återkallelse
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-0.5 mb-4 bg-white rounded-lg border border-gray-200 p-1">
              {([
                { key: "info", label: "Fordonsdata" },
                { key: "next", label: "Nästa service" },
                { key: "last", label: "Senaste service" },
                { key: "history", label: "Servicehistorik" },
              ] as const).map((t) => (
                <button
                  key={t.key}
                  onClick={() => setTab(t.key)}
                  className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors cursor-pointer ${
                    tab === t.key ? "bg-primary text-white" : "text-muted hover:text-foreground hover:bg-gray-50"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Tab: Fordonsdata */}
            {tab === "info" && (
              <div className="grid md:grid-cols-2 gap-4">
                {/* Identifiering */}
                <div className="bg-white rounded-lg border border-gray-200 p-5">
                  <h3 className="text-xs font-semibold text-muted uppercase tracking-wider mb-3">Identifiering</h3>
                  <InfoRow label="Registreringsnummer" value={vehicle.reg} />
                  <InfoRow label="Chassinummer (VIN)" value={vehicle.vin} />
                  <InfoRow label="Första registrering" value={vehicle.firstRegistered} />
                  <InfoRow label="Ägare" value={vehicle.owner ? `${vehicle.owner.name}, ${vehicle.owner.city}` : "Uppgift saknas"} />
                </div>

                {/* Teknisk data */}
                <div className="bg-white rounded-lg border border-gray-200 p-5">
                  <h3 className="text-xs font-semibold text-muted uppercase tracking-wider mb-3">Teknisk data</h3>
                  <InfoRow label="Motor" value={`${vehicle.engineSize} ${vehicle.fuel}`} />
                  <InfoRow label="Effekt" value={vehicle.power} />
                  <InfoRow label="Växellåda" value={vehicle.transmission} />
                  <InfoRow label="CO2-utsläpp" value={vehicle.co2} />
                  <InfoRow label="Tjänstevikt" value={vehicle.weight} />
                  <InfoRow label="Totalvikt" value={vehicle.totalWeight} />
                </div>

                {/* Mått & Däck */}
                <div className="bg-white rounded-lg border border-gray-200 p-5">
                  <h3 className="text-xs font-semibold text-muted uppercase tracking-wider mb-3">Mått & däck</h3>
                  <InfoRow label="Längd" value={vehicle.length} />
                  <InfoRow label="Bredd" value={vehicle.width} />
                  <InfoRow label="Däck fram" value={vehicle.tiresFront} />
                  <InfoRow label="Däck bak" value={vehicle.tiresRear} />
                </div>

                {/* Status */}
                <div className="bg-white rounded-lg border border-gray-200 p-5">
                  <h3 className="text-xs font-semibold text-muted uppercase tracking-wider mb-3">Status & besiktning</h3>
                  <InfoRow label="Status" value={vehicle.status} />
                  <InfoRow label="Nästa besiktning" value={vehicle.nextInspection} />
                  <InfoRow label="Senaste besiktning" value={vehicle.lastInspection} />
                  <InfoRow label="Resultat" value={vehicle.inspectionResult} warn={vehicle.inspectionResult?.includes("anmärkning")} />
                  <InfoRow label="Försäkring" value={vehicle.insuranceCompany} />
                  <InfoRow label="Fordonsskatt" value={`${vehicle.taxStatus} (${vehicle.yearlyTax})`} />
                  <InfoRow label="Mätarställning" value={`${vehicle.mileage?.toLocaleString("sv-SE")} km`} />
                  <InfoRow label="Serviceintervall" value={vehicle.serviceInterval} />
                </div>

                {/* Återkallelser */}
                {vehicle.recalls?.length > 0 && (
                  <div className="md:col-span-2 bg-red-50 rounded-lg border border-red-200 p-5">
                    <h3 className="text-xs font-semibold text-red-800 uppercase tracking-wider mb-3">Återkallelser</h3>
                    {vehicle.recalls.map((r) => (
                      <div key={r.id} className="flex items-start justify-between py-2 border-b border-red-100 last:border-0">
                        <div>
                          <div className="text-sm font-medium text-red-900">{r.desc}</div>
                          <div className="text-xs text-red-600 mt-0.5">{r.id} &middot; {r.date}</div>
                        </div>
                        <span className="text-xs font-semibold text-red-700 bg-red-100 px-2 py-1 rounded">{r.status}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Tab: Nästa service */}
            {tab === "next" && (
              <div className="bg-white rounded-lg border border-gray-200 p-5">
                <div className="flex items-start justify-between mb-5">
                  <div>
                    <h3 className="text-base font-bold">{vehicle.nextService.type}</h3>
                    <p className="text-xs text-muted mt-0.5">Uppskattat: {vehicle.nextService.estimatedDate} vid {vehicle.nextService.estimatedMileage}</p>
                  </div>
                  <span className="text-sm font-bold text-primary bg-primary/5 px-3 py-1.5 rounded">{vehicle.nextService.estimatedPrice}</span>
                </div>

                <div className="space-y-0">
                  {vehicle.nextService.items.map((item, i) => (
                    <div key={i} className={`flex items-start gap-3 py-2.5 ${i < vehicle.nextService.items.length - 1 ? "border-b border-gray-100" : ""}`}>
                      {item.included ? (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2.5" className="mt-0.5 flex-shrink-0"><polyline points="20 6 9 17 4 12" /></svg>
                      ) : (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2" className="mt-0.5 flex-shrink-0"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></svg>
                      )}
                      <div className="flex-1">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className={`text-sm ${item.note?.includes("BRÅDSKANDE") ? "text-red-700 font-semibold" : "text-foreground"}`}>{item.name}</span>
                          {item.part && <span className="text-[10px] text-muted font-mono">{item.part}</span>}
                        </div>
                        {item.note && <p className={`text-xs mt-0.5 ${item.note.includes("BRÅDSKANDE") ? "text-red-600 font-medium" : "text-muted"}`}>{item.note}</p>}
                      </div>
                    </div>
                  ))}
                </div>

                {vehicle.nextService.note && (
                  <p className="mt-4 pt-3 border-t border-gray-200 text-xs text-muted">{vehicle.nextService.note}</p>
                )}
              </div>
            )}

            {/* Tab: Senaste service */}
            {tab === "last" && (
              <div className="bg-white rounded-lg border border-gray-200 p-5">
                <div className="mb-5">
                  <h3 className="text-base font-bold">{vehicle.lastService.type}</h3>
                  <p className="text-xs text-muted mt-0.5">
                    {vehicle.lastService.date} &middot; {vehicle.lastService.mileage.toLocaleString("sv-SE")} km &middot; {vehicle.lastService.workshop}
                  </p>
                </div>
                <div className="space-y-0">
                  {vehicle.lastService.items.map((item, i) => (
                    <div key={i} className={`flex items-start gap-3 py-2.5 ${i < vehicle.lastService.items.length - 1 ? "border-b border-gray-100" : ""}`}>
                      {item.done ? (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2.5" className="mt-0.5 flex-shrink-0"><polyline points="20 6 9 17 4 12" /></svg>
                      ) : (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" className="mt-0.5 flex-shrink-0"><line x1="5" y1="12" x2="19" y2="12"/></svg>
                      )}
                      <div>
                        <span className={`text-sm ${item.done ? "text-foreground" : "text-muted"}`}>{item.name}</span>
                        {item.note && <span className="text-xs text-muted ml-1.5">— {item.note}</span>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab: Historik */}
            {tab === "history" && (
              <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                <div className="grid grid-cols-5 gap-3 px-5 py-3 bg-gray-50 text-[10px] font-semibold text-gray-400 uppercase tracking-wider border-b border-gray-200">
                  <div>Datum</div>
                  <div>Typ</div>
                  <div>Mätarställning</div>
                  <div>Verkstad</div>
                  <div className="text-right">Kostnad</div>
                </div>
                {vehicle.serviceHistory.map((h, i) => (
                  <div key={i} className={`grid grid-cols-5 gap-3 px-5 py-3 text-sm ${i < vehicle.serviceHistory.length - 1 ? "border-b border-gray-100" : ""}`}>
                    <div className="font-medium">{h.date}</div>
                    <div>{h.type}</div>
                    <div className="text-muted">{h.mileage.toLocaleString("sv-SE")} km</div>
                    <div className="text-muted">{h.workshop}</div>
                    <div className="text-right font-medium">{h.cost}</div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* Empty state */}
        {!vehicle && !error && (
          <div className="text-center py-16 text-muted">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="mx-auto mb-3 opacity-30">
              <rect x="2" y="6" width="20" height="12" rx="3"/><path d="M7 12h3M14 12h3"/>
            </svg>
            <p className="text-sm">Ange ett registreringsnummer ovan för att hämta fordonsdata.</p>
          </div>
        )}
      </main>
    </div>
  );
}
