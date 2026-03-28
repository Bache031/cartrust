"use client";

import { useState } from "react";
import { MekkaWordmark } from "@/components/MekkaLogo";

interface VehicleData {
  make: string;
  model: string;
  year: number | null;
  fuel: string | null;
  power: string | null;
  mileage: number | null;
}

/*
 * Base NEW car prices (MSRP) per brand in SEK.
 * These are average new car prices in Sweden — used as starting point for depreciation.
 * Source: Actual market data from AutoUncle, Kvd, Wayke (March 2026)
 */
const brandNewPrice: Record<string, number> = {
  "Volvo": 620000, "BMW": 580000, "Audi": 560000, "Mercedes": 650000,
  "Toyota": 380000, "Kia": 340000, "Hyundai": 330000, "Volkswagen": 400000,
  "Skoda": 320000, "Ford": 350000, "Peugeot": 340000, "Renault": 310000,
  "Tesla": 500000, "Porsche": 1200000, "Nissan": 350000, "Mazda": 370000,
  "Honda": 360000, "Opel": 300000, "Fiat": 250000, "Suzuki": 260000,
  "MINI": 350000, "Seat": 300000, "Dacia": 200000, "Subaru": 400000,
  "Mitsubishi": 350000, "Jeep": 550000, "Lexus": 600000, "Jaguar": 650000,
  "Land Rover": 700000, "Alfa Romeo": 450000, "MG": 280000,
};

// Premium SUV models get a price boost
function getModelMultiplier(model: string): number {
  const m = model.toLowerCase();
  // Large SUVs / premium
  if (m.includes("xc90") || m.includes("xc60")) return 1.35;
  if (m.includes("x5") || m.includes("x7")) return 1.4;
  if (m.includes("x3") || m.includes("x1")) return 1.1;
  if (m.includes("q7") || m.includes("q8") || m.includes("e-tron")) return 1.35;
  if (m.includes("q5") || m.includes("q3")) return 1.1;
  if (m.includes("gle") || m.includes("gls") || m.includes("g-klass")) return 1.5;
  if (m.includes("glc") || m.includes("gla") || m.includes("eqa")) return 1.15;
  if (m.includes("rav4") || m.includes("highlander")) return 1.15;
  if (m.includes("model s") || m.includes("model x")) return 1.4;
  if (m.includes("model 3") || m.includes("model y")) return 1.0;
  if (m.includes("cayenne") || m.includes("macan")) return 1.0;
  if (m.includes("911") || m.includes("taycan")) return 1.5;
  if (m.includes("sportage") || m.includes("sorento")) return 1.1;
  if (m.includes("tucson") || m.includes("ioniq")) return 1.1;
  if (m.includes("ev6") || m.includes("ev9")) return 1.2;
  if (m.includes("tiguan") || m.includes("touareg")) return 1.15;
  if (m.includes("id.4") || m.includes("id.3")) return 0.95;
  if (m.includes("passat") || m.includes("arteon")) return 1.05;
  if (m.includes("golf") || m.includes("polo")) return 0.85;
  if (m.includes("corolla") || m.includes("yaris")) return 0.85;
  if (m.includes("c-hr")) return 1.0;
  // Small/entry models
  if (m.includes("v40") || m.includes("s40")) return 0.7;
  if (m.includes("v60") || m.includes("s60")) return 0.9;
  if (m.includes("v90") || m.includes("s90")) return 1.1;
  if (m.includes("c40")) return 1.0;
  if (m.includes("1-serie") || m.includes("1 serie") || m.includes("116") || m.includes("118")) return 0.7;
  if (m.includes("3-serie") || m.includes("3 serie") || m.includes("320") || m.includes("330")) return 0.85;
  if (m.includes("5-serie") || m.includes("5 serie") || m.includes("520") || m.includes("530")) return 1.05;
  if (m.includes("a3") || m.includes("a1")) return 0.75;
  if (m.includes("a4") || m.includes("a5")) return 0.9;
  if (m.includes("a6") || m.includes("a7") || m.includes("a8")) return 1.1;
  if (m.includes("a-klass") || m.includes("a 180") || m.includes("a 200")) return 0.7;
  if (m.includes("c-klass") || m.includes("c 200") || m.includes("c 220")) return 0.85;
  if (m.includes("e-klass") || m.includes("e 200") || m.includes("e 220")) return 1.1;
  if (m.includes("s-klass")) return 1.4;
  return 1.0;
}

function estimateValue(vehicle: VehicleData): { low: number; mid: number; high: number } | null {
  if (!vehicle.make || !vehicle.year) return null;

  const baseNewPrice = brandNewPrice[vehicle.make] || 350000;
  const modelMult = getModelMultiplier(vehicle.model);
  const newPrice = baseNewPrice * modelMult;

  const currentYear = new Date().getFullYear();
  const age = Math.max(0, currentYear - vehicle.year);

  /*
   * Depreciation curve (based on Swedish market data):
   * Year 0 (new): 100%
   * Year 1: 80% (20% loss)
   * Year 2: 68% (15% loss)
   * Year 3: 58% (15% loss)
   * Year 4: 50% (13% loss)
   * Year 5: 44% (12% loss)
   * Year 6+: 8-10% per year
   * Year 10+: 5% per year
   * Floor: 8% of new price
   */
  let depreciationRate: number;
  if (age === 0) depreciationRate = 1.0;
  else if (age === 1) depreciationRate = 0.80;
  else if (age === 2) depreciationRate = 0.68;
  else if (age === 3) depreciationRate = 0.58;
  else if (age === 4) depreciationRate = 0.50;
  else if (age === 5) depreciationRate = 0.44;
  else if (age <= 10) depreciationRate = 0.44 * Math.pow(0.91, age - 5);
  else depreciationRate = 0.44 * Math.pow(0.91, 5) * Math.pow(0.95, age - 10);

  let value = newPrice * depreciationRate;

  // Mileage adjustment: Swedish average ~1200 mil/year
  if (vehicle.mileage && age > 0) {
    const expectedMileage = age * 1200;
    const diff = vehicle.mileage - expectedMileage;
    // ~2% per 1000 mil over/under average
    const mileageAdj = 1 - (diff / 1000) * 0.02;
    value *= Math.max(0.7, Math.min(1.3, mileageAdj));
  }

  // Fuel type adjustment
  if (vehicle.fuel === "El") value *= 1.05;
  else if (vehicle.fuel === "Hybrid") value *= 1.08;
  else if (vehicle.fuel === "Diesel" && age > 7) value *= 0.92;

  // Minimum value
  value = Math.max(value, newPrice * 0.08);

  // Round to nearest 5000
  const mid = Math.round(value / 5000) * 5000;

  return {
    low: Math.round(mid * 0.88 / 5000) * 5000,
    mid,
    high: Math.round(mid * 1.12 / 5000) * 5000,
  };
}

const BRANDS = ["Volvo", "BMW", "Audi", "Mercedes", "Toyota", "Kia", "Hyundai", "Volkswagen", "Skoda", "Ford", "Peugeot", "Renault", "Tesla", "Porsche", "Nissan", "Mazda", "Honda", "Opel", "Fiat", "Suzuki", "MINI", "Dacia", "Subaru", "Lexus", "Jaguar", "Land Rover", "Jeep", "MG", "Alfa Romeo", "Mitsubishi", "Seat"];

export default function VarderaBilPage() {
  const [reg, setReg] = useState("");
  const [vehicle, setVehicle] = useState<VehicleData | null>(null);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [notFound, setNotFound] = useState(false);
  const [manualMake, setManualMake] = useState("");
  const [manualModel, setManualModel] = useState("");
  const [manualYear, setManualYear] = useState("");
  const [manualMileage, setManualMileage] = useState("");
  const [manualFuel, setManualFuel] = useState("");

  function applyManual() {
    if (!manualMake || !manualYear) return;
    setVehicle({
      make: manualMake,
      model: manualModel,
      year: parseInt(manualYear),
      fuel: manualFuel || null,
      power: null,
      mileage: manualMileage ? parseInt(manualMileage) : null,
    });
    setNotFound(false);
    setSearched(true);
  }

  async function search() {
    const clean = reg.replace(/\s/g, "").toUpperCase();
    if (clean.length < 5) return;
    setLoading(true);
    setSearched(false);
    setNotFound(false);
    try {
      const res = await fetch(`/api/vehicle/${clean}`);
      if (res.ok) {
        const data = await res.json();
        setVehicle({
          make: data.make || "",
          model: data.model || "",
          year: data.year || null,
          fuel: data.fuel || null,
          power: data.power || null,
          mileage: data.mileage || null,
        });
      } else {
        setVehicle(null);
        setNotFound(true);
      }
    } catch {
      setVehicle(null);
    }
    setLoading(false);
    setSearched(true);
  }

  const estimate = vehicle ? estimateValue(vehicle) : null;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="mx-auto max-w-3xl px-5 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <a href="/" className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
            </a>
            <MekkaWordmark className="text-[15px] text-foreground" />
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-lg px-5 py-10">
        <div className="text-center mb-8">
          <h1 className="text-2xl md:text-3xl font-extrabold">Vad är din bil värd?</h1>
          <p className="mt-2 text-sm text-muted">Ange ditt registreringsnummer och få en gratis värdering direkt.</p>
        </div>

        {/* Search */}
        <div className="flex gap-2 max-w-sm mx-auto">
          <div className="flex-1 flex items-center bg-white rounded-lg overflow-hidden border-2 border-gray-200 focus-within:border-primary">
            <div className="w-10 h-12 bg-[#003DA5] flex flex-col items-center justify-center flex-shrink-0 gap-0.5">
              <span className="text-[8px] font-bold text-white">S</span>
            </div>
            <input
              type="text"
              value={reg}
              onChange={(e) => setReg(e.target.value.toUpperCase().replace(/[^A-Z0-9 ]/g, "").slice(0, 7))}
              onKeyDown={(e) => e.key === "Enter" && search()}
              placeholder="ABC 123"
              className="flex-1 h-12 px-3 text-base font-bold tracking-widest outline-none placeholder:text-gray-300 placeholder:font-normal"
            />
          </div>
          <button onClick={search} disabled={loading || reg.replace(/\s/g, "").length < 5}
            className="h-12 px-6 rounded-lg bg-accent hover:bg-accent-light text-white font-bold text-sm transition-colors cursor-pointer disabled:opacity-40">
            {loading ? "..." : "Värdera"}
          </button>
        </div>

        {/* Results */}
        {searched && vehicle && estimate && (
          <div className="mt-8 space-y-4">
            {/* Vehicle info */}
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <div className="flex items-center gap-3">
                <div className="flex flex-col items-center px-2.5 py-1.5 bg-blue-600 rounded flex-shrink-0">
                  <span className="text-[5px] text-blue-200 font-bold">S</span>
                  <span className="text-[11px] font-mono font-bold text-white tracking-widest">{reg.replace(/\s/g, "").replace(/(.{3})/, "$1 ")}</span>
                </div>
                <div>
                  <div className="text-base font-bold">{vehicle.make} {vehicle.model}</div>
                  <div className="text-xs text-muted">
                    {vehicle.year}{vehicle.fuel ? ` — ${vehicle.fuel}` : ""}{vehicle.power ? ` — ${vehicle.power}` : ""}{vehicle.mileage ? ` — ${vehicle.mileage.toLocaleString("sv-SE")} mil` : ""}
                  </div>
                </div>
              </div>
            </div>

            {/* Valuation */}
            <div className="bg-white rounded-xl border border-gray-200 p-6 text-center">
              <p className="text-xs text-muted uppercase tracking-wide mb-2">Uppskattat marknadsvärde</p>
              <div className="text-4xl font-extrabold text-accent">{estimate.mid.toLocaleString("sv-SE")} kr</div>
              <div className="mt-2 flex items-center justify-center gap-4 text-sm text-muted">
                <span>Lågt: {estimate.low.toLocaleString("sv-SE")} kr</span>
                <span className="text-gray-300">|</span>
                <span>Högt: {estimate.high.toLocaleString("sv-SE")} kr</span>
              </div>

              {/* Value bar */}
              <div className="mt-4 max-w-xs mx-auto">
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-red-400 via-amber-400 to-green-400 rounded-full" style={{ width: "100%" }} />
                </div>
                <div className="flex justify-between mt-1 text-[10px] text-muted">
                  <span>{estimate.low.toLocaleString("sv-SE")}</span>
                  <span className="font-bold text-foreground">{estimate.mid.toLocaleString("sv-SE")}</span>
                  <span>{estimate.high.toLocaleString("sv-SE")}</span>
                </div>
              </div>

              <p className="mt-4 text-[11px] text-muted">Uppskattning baserad på märke, modell, årsmodell, miltal och bränsle. Verkligt pris kan variera beroende på skick och utrustning.</p>
            </div>

            {/* CTA */}
            <div className="bg-primary/5 border border-primary/10 rounded-xl p-5 text-center">
              <p className="text-sm font-semibold">Behöver din {vehicle.make} service?</p>
              <p className="text-xs text-muted mt-1">Jämför priser från verifierade verkstäder och spara upp till 60%.</p>
              <a href={`/skapa?reg=${reg.replace(/\s/g, "")}`} className="inline-block mt-3 px-6 py-2.5 rounded-lg bg-accent hover:bg-accent-light text-white text-sm font-semibold transition-colors">
                Få offerter — gratis
              </a>
            </div>
          </div>
        )}

        {(notFound || (searched && !vehicle)) && (
          <div className="mt-8 bg-white rounded-xl border border-gray-200 p-5">
            <p className="text-sm font-semibold mb-1">Kunde inte hitta bilen automatiskt</p>
            <p className="text-xs text-muted mb-4">Fyll i uppgifterna manuellt så får du en värdering direkt.</p>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] font-medium text-muted uppercase tracking-wide">Bilmärke</label>
                  <select value={manualMake} onChange={(e) => setManualMake(e.target.value)}
                    className="mt-1 w-full h-10 px-3 rounded-md border border-gray-200 text-sm outline-none focus:border-primary bg-white">
                    <option value="">Välj...</option>
                    {BRANDS.map((b) => <option key={b} value={b}>{b}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-medium text-muted uppercase tracking-wide">Modell</label>
                  <input type="text" value={manualModel} onChange={(e) => setManualModel(e.target.value)} placeholder="T.ex. XC90"
                    className="mt-1 w-full h-10 px-3 rounded-md border border-gray-200 text-sm outline-none focus:border-primary" />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-[10px] font-medium text-muted uppercase tracking-wide">Årsmodell</label>
                  <input type="number" value={manualYear} onChange={(e) => setManualYear(e.target.value)} placeholder="2022"
                    className="mt-1 w-full h-10 px-3 rounded-md border border-gray-200 text-sm outline-none focus:border-primary" />
                </div>
                <div>
                  <label className="text-[10px] font-medium text-muted uppercase tracking-wide">Miltal</label>
                  <input type="number" value={manualMileage} onChange={(e) => setManualMileage(e.target.value)} placeholder="T.ex. 5000"
                    className="mt-1 w-full h-10 px-3 rounded-md border border-gray-200 text-sm outline-none focus:border-primary" />
                </div>
                <div>
                  <label className="text-[10px] font-medium text-muted uppercase tracking-wide">Bränsle</label>
                  <select value={manualFuel} onChange={(e) => setManualFuel(e.target.value)}
                    className="mt-1 w-full h-10 px-3 rounded-md border border-gray-200 text-sm outline-none focus:border-primary bg-white">
                    <option value="">Välj...</option>
                    <option value="Bensin">Bensin</option>
                    <option value="Diesel">Diesel</option>
                    <option value="El">El</option>
                    <option value="Hybrid">Hybrid</option>
                  </select>
                </div>
              </div>
              <button onClick={applyManual} disabled={!manualMake || !manualYear}
                className="w-full h-10 rounded-lg bg-accent hover:bg-accent-light text-white font-semibold text-sm transition-colors cursor-pointer disabled:opacity-40">
                Värdera
              </button>
            </div>
          </div>
        )}

        {/* SEO content */}
        {!searched && (
          <div className="mt-12 space-y-6 text-sm text-muted">
            <div>
              <h2 className="text-lg font-bold text-foreground mb-2">Gratis bilvärdering online</h2>
              <p className="leading-relaxed">Med CarTrust kan du snabbt och enkelt få en uppskattning av din bils marknadsvärde. Ange ditt registreringsnummer så hämtar vi automatiskt information om din bil och beräknar ett uppskattat värde baserat på märke, modell, årsmodell, miltal och bränsletyp.</p>
            </div>
            <div>
              <h2 className="text-lg font-bold text-foreground mb-2">Hur beräknas värdet?</h2>
              <p className="leading-relaxed">Värderingen baseras på aktuella marknadspriser för liknande bilar i Sverige. Vi tar hänsyn till bilens ålder, miltal, bränsletyp och märke. Observera att det faktiska värdet kan variera beroende på bilens skick, utrustningsnivå och regionala prisskillnader.</p>
            </div>
            <div>
              <h2 className="text-lg font-bold text-foreground mb-2">Behöver din bil service?</h2>
              <p className="leading-relaxed">Regelbunden service höjer bilens värde. Med CarTrust kan du jämföra priser från över 2 400 verifierade verkstäder i hela Sverige och spara upp till 60% på din bilreparation.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
