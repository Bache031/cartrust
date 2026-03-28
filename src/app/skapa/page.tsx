"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { MekkaWordmark } from "@/components/MekkaLogo";
import { useAuth } from "@/components/AuthProvider";

const services = [
  { id: "service", label: "Service", icon: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" },
  { id: "bromsar", label: "Bromsar", icon: "M12 2v20M2 12h20M7 7l10 10M17 7l-10 10" },
  { id: "dack", label: "Däck & hjul", icon: "M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10zM12 16a4 4 0 100-8 4 4 0 000 8z" },
  { id: "olja", label: "Oljebyte", icon: "M5 8h14M5 8a2 2 0 00-2 2v8a2 2 0 002 2h14a2 2 0 002-2v-8a2 2 0 00-2-2M12 4v4M9 4h6" },
  { id: "ac", label: "AC-service", icon: "M12 3v18M5.636 5.636l12.728 12.728M3 12h18M5.636 18.364L18.364 5.636" },
  { id: "besiktning", label: "Besiktning", icon: "M9 11l3 3L22 4M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" },
  { id: "diagnos", label: "Motordiagnos", icon: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" },
  { id: "annat", label: "Annat", icon: "M12 5v14M5 12h14" },
];

async function fetchVehicle(reg: string) {
  const clean = reg.replace(/\s/g, "").toUpperCase();
  if (clean.length < 5) return null;
  try {
    const res = await fetch(`/api/vehicle/${clean}`);
    if (!res.ok) return null;
    const data = await res.json();
    if (data.error) return null;
    return { make: data.make || "", model: data.model || "", year: data.year ? String(data.year) : "", fuel: data.fuel || "" };
  } catch { return null; }
}

export default function SkapaPage() {
  const router = useRouter();
  const { profile, loading: authLoading } = useAuth();

  const [step, setStep] = useState(1);
  const [reg, setReg] = useState("");
  const [vehicle, setVehicle] = useState({ make: "", model: "", year: "", fuel: "" });
  const [vehicleLoading, setVehicleLoading] = useState(false);
  const [vehicleNotFound, setVehicleNotFound] = useState(false);
  const [service, setService] = useState("");
  const [desc, setDesc] = useState("");
  const [mileage, setMileage] = useState("");
  const [date, setDate] = useState("");
  const [city, setCity] = useState("");
  const [pickup, setPickup] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const r = p.get("reg") || "";
    if (r) {
      setReg(r);
      setVehicleLoading(true);
      fetchVehicle(r).then((v) => {
        if (v) setVehicle(v);
        setVehicleLoading(false);
      });
    }
  }, []);

  async function submit() {
    if (!profile) return;
    setSubmitting(true);
    setSubmitError("");

    try {
      const res = await fetch("/api/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          reg,
          make: vehicle.make,
          model: vehicle.model,
          year: vehicle.year,
          service,
          description: desc,
          mileage,
          preferred_date: date || null,
          city,
          pickup,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setSubmitError(data.error || "Kunde inte skicka förfrågan");
        setSubmitting(false);
        return;
      }

      router.push(`/offerter?request_id=${data.request.id}`);
    } catch {
      setSubmitError("Något gick fel, försök igen");
      setSubmitting(false);
    }
  }

  const stepLabels = ["Fordon & tjänst", "Detaljer", "Bekräfta"];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="mx-auto max-w-2xl px-5 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <a href="/" className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors" title="Tillbaka">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
            </a>
            <MekkaWordmark className="text-[15px] text-foreground" />
          </div>
          <span className="text-xs text-muted">Steg {step} av 3</span>
        </div>
      </header>

      {/* Progress */}
      <div className="bg-white border-b border-gray-200">
        <div className="mx-auto max-w-2xl px-5 py-3">
          <div className="flex gap-2">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex-1 flex items-center gap-2">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold ${
                  s < step ? "bg-accent text-white" : s === step ? "bg-primary text-white" : "bg-gray-200 text-gray-400"
                }`}>
                  {s < step ? (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg>
                  ) : s}
                </div>
                <span className={`text-xs hidden sm:block ${s === step ? "text-foreground font-medium" : "text-muted"}`}>{stepLabels[s - 1]}</span>
                {s < 3 && <div className={`flex-1 h-px ${s < step ? "bg-accent" : "bg-gray-200"}`} />}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-2xl px-5 py-6">

        {/* Step 1 */}
        {step === 1 && (
          <div className="space-y-5">
            {/* Vehicle info */}
            <div className="bg-white rounded-lg border border-gray-200 p-5">
              <h2 className="text-base font-bold mb-1">Ditt fordon</h2>
              <p className="text-xs text-muted mb-3">Ange registreringsnummer så hämtar vi din bilinformation automatiskt.</p>

              {/* Reg input */}
              <div className="flex gap-2 max-w-xs">
                <div className="flex-1 flex items-center bg-gray-50 rounded-md overflow-hidden border border-gray-200 focus-within:border-primary">
                  <div className="w-8 h-10 bg-[#003DA5] flex items-center justify-center flex-shrink-0">
                    <span className="text-[8px] font-bold text-white">S</span>
                  </div>
                  <input
                    type="text"
                    value={reg}
                    onChange={(e) => {
                      const val = e.target.value.toUpperCase().replace(/[^A-Z0-9 ]/g, "").slice(0, 7);
                      setReg(val);
                      setVehicle({ make: "", model: "", year: "", fuel: "" });
                      setVehicleNotFound(false);
                      const clean = val.replace(/\s/g, "");
                      if (clean.length >= 5) {
                        setVehicleLoading(true);
                        fetchVehicle(val).then((v) => {
                          if (v) {
                            setVehicle(v);
                            setVehicleNotFound(false);
                          } else {
                            setVehicleNotFound(true);
                          }
                          setVehicleLoading(false);
                        });
                      }
                    }}
                    placeholder="ABC 123"
                    className="flex-1 h-10 px-2 text-sm font-bold tracking-widest bg-transparent outline-none placeholder:text-gray-300 placeholder:font-normal placeholder:tracking-normal"
                  />
                </div>
              </div>

              {/* Loading */}
              {vehicleLoading && (
                <div className="mt-3 flex items-center gap-2 text-sm text-muted">
                  <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                  Hämtar fordonsinfo...
                </div>
              )}

              {/* Found — show info + editable fields for missing data */}
              {!vehicleLoading && reg && vehicle.make && (
                <div className="mt-3">
                  <div className="flex items-center gap-2 text-sm mb-3">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>
                    <span className="font-medium">{vehicle.make} {vehicle.model} {vehicle.year}</span>
                    {vehicle.fuel && <span className="text-muted">— {vehicle.fuel}</span>}
                  </div>

                  {/* Fill in missing fields */}
                  {(!vehicle.year || !vehicle.fuel) && (
                    <div className="p-3 bg-amber-50 border border-amber-100 rounded-lg">
                      <p className="text-xs text-amber-700 mb-2">Vi kunde inte hämta all info. Fyll i det som saknas:</p>
                      <div className="grid grid-cols-2 gap-2">
                        {!vehicle.year && (
                          <div>
                            <label className="text-[10px] font-medium text-muted uppercase">Årsmodell</label>
                            <input type="number" placeholder="T.ex. 2021" value={vehicle.year} onChange={(e) => setVehicle({ ...vehicle, year: e.target.value })}
                              className="mt-0.5 w-full h-9 px-2 rounded-md border border-gray-200 text-sm outline-none focus:border-primary" />
                          </div>
                        )}
                        {!vehicle.fuel && (
                          <div>
                            <label className="text-[10px] font-medium text-muted uppercase">Bränsle</label>
                            <select value={vehicle.fuel} onChange={(e) => setVehicle({ ...vehicle, fuel: e.target.value })}
                              className="mt-0.5 w-full h-9 px-2 rounded-md border border-gray-200 text-sm outline-none focus:border-primary bg-white">
                              <option value="">Välj...</option>
                              <option value="Bensin">Bensin</option>
                              <option value="Diesel">Diesel</option>
                              <option value="El">El</option>
                              <option value="Hybrid">Hybrid</option>
                            </select>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Not found — full manual entry */}
              {!vehicleLoading && vehicleNotFound && reg.replace(/\s/g, "").length >= 5 && (
                <div className="mt-3 p-3 bg-gray-50 border border-gray-200 rounded-lg">
                  <p className="text-xs text-muted mb-3">Vi kunde inte hitta bilen automatiskt. Fyll i uppgifterna manuellt:</p>
                  <div className="space-y-2">
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-[10px] font-medium text-muted uppercase">Bilmärke <span className="text-red-400">*</span></label>
                        <input type="text" placeholder="T.ex. Volvo" value={vehicle.make} onChange={(e) => setVehicle({ ...vehicle, make: e.target.value })}
                          className="mt-0.5 w-full h-9 px-2 rounded-md border border-gray-200 text-sm outline-none focus:border-primary" />
                      </div>
                      <div>
                        <label className="text-[10px] font-medium text-muted uppercase">Modell <span className="text-red-400">*</span></label>
                        <input type="text" placeholder="T.ex. V60" value={vehicle.model} onChange={(e) => setVehicle({ ...vehicle, model: e.target.value })}
                          className="mt-0.5 w-full h-9 px-2 rounded-md border border-gray-200 text-sm outline-none focus:border-primary" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-[10px] font-medium text-muted uppercase">Årsmodell</label>
                        <input type="number" placeholder="T.ex. 2021" value={vehicle.year} onChange={(e) => setVehicle({ ...vehicle, year: e.target.value })}
                          className="mt-0.5 w-full h-9 px-2 rounded-md border border-gray-200 text-sm outline-none focus:border-primary" />
                      </div>
                      <div>
                        <label className="text-[10px] font-medium text-muted uppercase">Bränsle</label>
                        <select value={vehicle.fuel} onChange={(e) => setVehicle({ ...vehicle, fuel: e.target.value })}
                          className="mt-0.5 w-full h-9 px-2 rounded-md border border-gray-200 text-sm outline-none focus:border-primary bg-white">
                          <option value="">Välj...</option>
                          <option value="Bensin">Bensin</option>
                          <option value="Diesel">Diesel</option>
                          <option value="El">El</option>
                          <option value="Hybrid">Hybrid</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Service picker */}
            <div className="bg-white rounded-lg border border-gray-200 p-5">
              <h2 className="text-base font-bold mb-1">Vad behöver du hjälp med?</h2>
              <p className="text-xs text-muted mb-4">Välj en tjänst</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {services.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setService(s.label)}
                    className={`flex flex-col items-center gap-2.5 p-4 rounded-xl border text-center transition-all cursor-pointer ${
                      service === s.label
                        ? "border-primary bg-primary/5 ring-1 ring-primary/20"
                        : "border-gray-200 hover:border-gray-300 hover:shadow-sm"
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${service === s.label ? "bg-primary/10" : "bg-gray-100"}`}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={service === s.label ? "#2563eb" : "#64748b"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={s.icon} /></svg>
                    </div>
                    <span className={`text-xs font-semibold ${service === s.label ? "text-primary" : "text-foreground"}`}>{s.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-lg border border-gray-200 p-5">
              <label className="text-sm font-semibold text-foreground">Beskriv problemet (valfritt)</label>
              <textarea
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                rows={3}
                placeholder="T.ex. konstigt ljud vid inbromsning, bilen drar åt vänster..."
                className="mt-2 w-full px-3 py-2.5 rounded-md border border-gray-200 text-sm placeholder:text-gray-400 outline-none focus:border-primary/40 resize-none"
              />
            </div>

            <button
              onClick={() => service && reg.replace(/\s/g, "").length >= 5 && setStep(2)}
              disabled={!service || reg.replace(/\s/g, "").length < 5 || !vehicle.make}
              className="w-full py-3 rounded-md bg-primary hover:bg-primary-dark text-white font-semibold text-sm transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Fortsätt
            </button>
            {!reg && <p className="text-xs text-danger text-center mt-2">Ange ditt registreringsnummer för att fortsätta.</p>}
            {reg && !vehicle.make && !vehicleLoading && vehicleNotFound && <p className="text-xs text-danger text-center mt-2">Fyll i bilmärke och modell ovan för att fortsätta.</p>}
          </div>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <div className="space-y-5">
            <div className="bg-white rounded-lg border border-gray-200 p-5 space-y-4">
              <h2 className="text-base font-bold">Detaljer om bilen</h2>

              <div>
                <label className="text-xs font-medium text-muted uppercase tracking-wide">Mätarställning (km) <span className="text-red-400">*</span></label>
                <input type="number" value={mileage} onChange={(e) => setMileage(e.target.value)} placeholder="T.ex. 45000" required
                  className="mt-1 w-full h-10 px-3 rounded-md border border-gray-200 text-sm outline-none focus:border-primary/40" />
              </div>

              <div>
                <label className="text-xs font-medium text-muted uppercase tracking-wide">Önskat datum</label>
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)}
                  className="mt-1 w-full h-10 px-3 rounded-md border border-gray-200 text-sm outline-none focus:border-primary/40" />
              </div>

              <div>
                <label className="text-xs font-medium text-muted uppercase tracking-wide">Stad / område <span className="text-red-400">*</span></label>
                <select value={city} onChange={(e) => setCity(e.target.value)} required
                  className="mt-1 w-full h-10 px-3 rounded-md border border-gray-200 text-sm outline-none focus:border-primary/40 bg-white">
                  <option value="">Välj stad...</option>
                  <option value="Stockholm">Stockholm</option>
                  <option value="Göteborg">Göteborg</option>
                  <option value="Malmö">Malmö</option>
                  <option value="Uppsala">Uppsala</option>
                  <option value="Linköping">Linköping</option>
                  <option value="Västerås">Västerås</option>
                  <option value="Örebro">Örebro</option>
                  <option value="Helsingborg">Helsingborg</option>
                  <option value="Norrköping">Norrköping</option>
                  <option value="Jönköping">Jönköping</option>
                  <option value="Umeå">Umeå</option>
                  <option value="Lund">Lund</option>
                  <option value="Borås">Borås</option>
                  <option value="Sundsvall">Sundsvall</option>
                  <option value="Gävle">Gävle</option>
                  <option value="Växjö">Växjö</option>
                  <option value="Karlstad">Karlstad</option>
                  <option value="Halmstad">Halmstad</option>
                  <option value="Kristianstad">Kristianstad</option>
                  <option value="Kalmar">Kalmar</option>
                </select>
              </div>

              <label className="flex items-center gap-2.5 cursor-pointer pt-1">
                <input type="checkbox" checked={pickup} onChange={(e) => setPickup(e.target.checked)} className="w-4 h-4 accent-primary" />
                <span className="text-sm">Jag vill ha hämta & lämna-service (+250 kr)</span>
              </label>
            </div>

            <div className="flex gap-3">
              <button onClick={() => setStep(1)} className="flex-1 py-3 rounded-md border border-gray-200 bg-white text-sm font-medium text-foreground hover:bg-gray-50 transition-colors cursor-pointer">
                Tillbaka
              </button>
              <button
                onClick={() => city.trim() && mileage && setStep(3)}
                disabled={!city.trim() || !mileage}
                className="flex-1 py-3 rounded-md bg-primary hover:bg-primary-dark text-white font-semibold text-sm transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Fortsätt
              </button>
            </div>
          </div>
        )}

        {/* Step 3 */}
        {step === 3 && (
          <div className="space-y-5">
            {/* Auth check */}
            {!authLoading && !profile && (
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 text-center">
                <h3 className="text-sm font-bold text-amber-800 mb-2">Du måste logga in</h3>
                <p className="text-xs text-amber-700 mb-4">Logga in eller skapa ett konto för att skicka din förfrågan.</p>
                <div className="flex gap-3 justify-center">
                  <a
                    href={`/logga-in?redirect=${encodeURIComponent(`/skapa?reg=${reg}`)}`}
                    className="px-5 py-2 rounded-md bg-accent text-white text-sm font-semibold transition-colors hover:bg-accent/90"
                  >
                    Logga in
                  </a>
                  <a
                    href="/skapa-konto"
                    className="px-5 py-2 rounded-md border border-gray-200 text-sm font-medium text-foreground hover:bg-gray-50 transition-colors"
                  >
                    Skapa konto
                  </a>
                </div>
              </div>
            )}

            {/* Summary */}
            <div className="bg-white rounded-lg border border-gray-200 p-5">
              <h3 className="text-xs font-medium text-muted uppercase tracking-wide mb-3">Sammanfattning</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-muted">Fordon</span><span className="font-medium">{reg} — {vehicle.make} {vehicle.model}</span></div>
                <div className="flex justify-between"><span className="text-muted">Tjänst</span><span className="font-medium">{service}</span></div>
                {city && <div className="flex justify-between"><span className="text-muted">Område</span><span className="font-medium">{city}</span></div>}
                {date && <div className="flex justify-between"><span className="text-muted">Datum</span><span className="font-medium">{date}</span></div>}
                {pickup && <div className="flex justify-between"><span className="text-muted">Hämta & lämna</span><span className="font-medium text-accent">Ja</span></div>}
              </div>
            </div>

            {submitError && (
              <div className="px-3 py-2 rounded-md bg-red-50 border border-red-200 text-sm text-red-700">
                {submitError}
              </div>
            )}

            <div className="flex gap-3">
              <button onClick={() => setStep(2)} className="flex-1 py-3 rounded-md border border-gray-200 bg-white text-sm font-medium text-foreground hover:bg-gray-50 transition-colors cursor-pointer">
                Tillbaka
              </button>
              <button
                onClick={submit}
                disabled={!profile || submitting}
                className="flex-1 py-3 rounded-md bg-accent hover:bg-accent-light text-white font-semibold text-sm transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {submitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Skickar...
                  </span>
                ) : (
                  "Skicka förfrågan"
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
