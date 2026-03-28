"use client";

import { useState, useEffect } from "react";
import { MekkaWordmark } from "@/components/MekkaLogo";
import { useAuth } from "@/components/AuthProvider";
import { createClient } from "@/lib/supabase/client";

interface ServiceRequest {
  id: string;
  created_at: string;
  reg: string;
  car_make: string;
  car_model: string;
  car_year: number | null;
  service_type: string;
  description: string;
  city: string;
  mileage: string;
  pickup: boolean;
  status: string;
  quote_count?: number;
}

type Tab = "all" | "open" | "quoted" | "booked";

const TIME_SLOTS = [
  "07:00", "07:30", "08:00", "08:30", "09:00", "09:30",
  "10:00", "10:30", "11:00", "11:30", "12:00",
  "13:00", "14:00", "15:00", "16:00",
];

const COMPLETION_OPTIONS = [
  { value: "Samma dag", label: "Samma dag" },
  { value: "1 dag", label: "1 dag" },
  { value: "2 dagar", label: "2 dagar" },
  { value: "3-5 dagar", label: "3-5 dagar" },
  { value: "1 vecka", label: "1 vecka" },
];

function getProvisionRate(plan: string): number {
  switch (plan) {
    case "enterprise": return 0;
    case "pro": return 5;
    case "plus": return 8;
    default: return 12;
  }
}

export default function DashboardPage() {
  const { profile, workshop, loading, signOut } = useAuth();
  const [tab, setTab] = useState<Tab>("all");
  const [requests, setRequests] = useState<ServiceRequest[]>([]);
  const [requestsLoaded, setRequestsLoaded] = useState(false);
  const [quoteModal, setQuoteModal] = useState<string | null>(null);
  const [quotePrice, setQuotePrice] = useState("");
  const [quoteNote, setQuoteNote] = useState("");
  const [quoteDate, setQuoteDate] = useState("");
  const [quoteTime, setQuoteTime] = useState("");
  const [quoteCompletion, setQuoteCompletion] = useState("");
  const [quoteSent, setQuoteSent] = useState<string | null>(null);
  const [quoteSubmitting, setQuoteSubmitting] = useState(false);
  const [quoteMaxReached, setQuoteMaxReached] = useState(false);
  const [templates, setTemplates] = useState<{ id: string; service_type: string; price: number; completion: string; note: string | null }[]>([]);

  // Fetch templates
  useEffect(() => {
    async function fetchTemplates() {
      if (!workshop) return;
      const supabase = createClient();
      const { data } = await supabase.from("price_templates").select("*").eq("workshop_id", workshop.id);
      if (data) setTemplates(data);
    }
    if (workshop) fetchTemplates();
  }, [workshop]);

  useEffect(() => {
    async function fetchRequests() {
      try {
        const res = await fetch("/api/workshop/requests");
        const data = await res.json();
        if (data.requests) setRequests(data.requests);
      } catch { /* ignore */ }
      setRequestsLoaded(true);
    }

    if (workshop) fetchRequests();
  }, [workshop]);

  // Check quote count when opening modal
  useEffect(() => {
    if (!quoteModal) {
      setQuoteMaxReached(false);
      return;
    }
    const req = requests.find((r) => r.id === quoteModal);
    if (req && req.quote_count !== undefined && req.quote_count >= 3) {
      setQuoteMaxReached(true);
    } else {
      setQuoteMaxReached(false);
    }
  }, [quoteModal, requests]);

  async function submitQuote() {
    if (!quotePrice || !quoteModal || !workshop || !quoteDate || !quoteTime || !quoteCompletion) return;
    if (quoteMaxReached) return;
    setQuoteSubmitting(true);

    // Build availability string
    const availability = `${quoteDate} kl ${quoteTime}`;

    // Build note with structured info
    const noteParts: string[] = [];
    noteParts.push(`Kan ta emot: ${quoteDate} kl ${quoteTime}`);
    noteParts.push(`Uppskattad tid: ${quoteCompletion}`);
    if (quoteNote.trim()) {
      noteParts.push(`Meddelande: ${quoteNote.trim()}`);
    }
    const combinedNote = noteParts.join("\n");

    try {
      // Use API route to bypass RLS
      const res = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          request_id: quoteModal,
          workshop_id: workshop.id,
          price: Number(quotePrice),
          note: combinedNote,
          availability,
        }),
      });
      const result = await res.json();

      if (!res.ok) {
        if (result.error?.includes("Max 3")) {
          setQuoteMaxReached(true);
        }
        alert("Kunde inte skicka offert: " + (result.error || "Okänt fel"));
      } else {
        setQuoteSent(`Offert på ${quotePrice} kr skickad`);
        setQuoteModal(null);
        setQuotePrice("");
        setQuoteNote("");
        setQuoteDate("");
        setQuoteTime("");
        setQuoteCompletion("");
        setTimeout(() => setQuoteSent(null), 4000);

        // Refresh requests via API
        const refreshRes = await fetch("/api/workshop/requests");
        const refreshData = await refreshRes.json();
        if (refreshData.requests) setRequests(refreshData.requests);
      }
    } catch (e) {
      console.error("Quote error:", e);
      alert("Något gick fel vid skickandet av offerten.");
    }
    setQuoteSubmitting(false);
  }

  const filtered = tab === "all" ? requests : requests.filter((r) => r.status === tab);
  const counts = {
    all: requests.length,
    open: requests.filter((r) => r.status === "open").length,
    quoted: requests.filter((r) => r.status === "quoted").length,
    booked: requests.filter((r) => r.status === "booked").length,
  };

  const tabs: { key: Tab; label: string }[] = [
    { key: "all", label: `Alla (${counts.all})` },
    { key: "open", label: `Nya (${counts.open})` },
    { key: "quoted", label: `Offererade (${counts.quoted})` },
    { key: "booked", label: `Bokade (${counts.booked})` },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // Not registered as workshop
  if (!workshop) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <header className="bg-dark">
          <div className="mx-auto max-w-6xl px-5 h-14 flex items-center">
            <a href="/" className="flex items-center">
              <MekkaWordmark className="text-[15px] text-white" />
            </a>
          </div>
        </header>
        <div className="flex-1 flex items-center justify-center px-5">
          <div className="text-center">
            <h1 className="text-xl font-bold text-foreground mb-3">Du måste registrera din verkstad</h1>
            <p className="text-sm text-muted mb-5">Registrera din verkstad för att få tillgång till verkstadspanelen.</p>
            <a
              href="/registrera-verkstad"
              className="inline-block bg-accent hover:bg-accent/90 text-white font-semibold text-sm px-6 py-2.5 rounded-md transition-colors"
            >
              Registrera verkstad
            </a>
            <div className="mt-4">
              <a href="/" className="text-sm text-primary hover:underline">Tillbaka till startsidan</a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-dark">
        <div className="mx-auto max-w-6xl px-5 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <a href="/" className="flex items-center">
              <MekkaWordmark className="text-[15px] text-white" />
            </a>
            <span className="text-[11px] text-gray-500 border-l border-gray-700 pl-3">Verkstadspanel</span>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={async () => {
                const isFreePlan = !workshop.plan || workshop.plan === "start" || workshop.plan === "bas";
                if (isFreePlan) {
                  const res = await fetch("/api/stripe/checkout", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ plan: "pro", workshopId: workshop.id, email: profile?.email }) });
                  const data = await res.json();
                  if (data.url) window.location.href = data.url;
                  else alert("Kunde inte starta betalning. Försök igen.");
                } else {
                  const res = await fetch("/api/stripe/portal", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ workshopId: workshop.id }) });
                  const data = await res.json();
                  if (data.url) window.location.href = data.url;
                  else alert("Kunde inte öppna kundportalen. Försök igen.");
                }
              }}
              className="text-xs text-accent hover:text-accent-light transition-colors cursor-pointer font-medium"
            >
              {(!workshop.plan || workshop.plan === "start" || workshop.plan === "bas") ? "Uppgradera plan" : `${workshop.plan.charAt(0).toUpperCase() + workshop.plan.slice(1)}-plan`}
            </button>
            <a href="/mina-sidor/installningar" className="text-xs text-gray-400 hover:text-white transition-colors">
              Inställningar
            </a>
            <button
              onClick={signOut}
              className="text-xs text-gray-400 hover:text-white transition-colors cursor-pointer"
            >
              Logga ut
            </button>
            <span className="text-xs text-gray-400">{workshop.name}</span>
            <div className="w-7 h-7 rounded-full bg-primary/20 text-primary text-[10px] font-bold flex items-center justify-center">
              {workshop.name ? workshop.name.split(" ").map(w => w[0]).join("").slice(0, 2) : "VK"}
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 py-6">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          {[
            { label: "Nya förfrågningar", value: counts.open, color: "text-primary" },
            { label: "Skickade offerter", value: counts.quoted, color: "text-amber-600" },
            { label: "Bokade jobb", value: counts.booked, color: "text-accent" },
            { label: "Intäkter denna mån", value: "—", color: "text-foreground" },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-lg border border-gray-200 p-4">
              <div className="text-xs text-muted">{s.label}</div>
              <div className={`text-xl font-bold mt-1 ${s.color}`}>{s.value}</div>
            </div>
          ))}
        </div>

        {/* Quote sent feedback */}
        {quoteSent && (
          <div className="mb-4 px-4 py-3 rounded-lg bg-green-50 border border-green-200 text-sm text-green-800 font-medium flex items-center gap-2">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>
            {quoteSent}
          </div>
        )}

        {/* Tabs */}
        <div className="flex gap-1 mb-4 bg-white rounded-lg border border-gray-200 p-1">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`flex-1 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                tab === t.key ? "bg-primary text-white" : "text-muted hover:text-foreground hover:bg-gray-50"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Requests */}
        {!requestsLoaded ? (
          <div className="flex justify-center py-12">
            <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
            <p className="text-sm text-muted">Inga förfrågningar att visa</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((r) => (
              <div key={r.id} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                {/* Top bar — status */}
                <div className={`px-5 py-2 flex items-center justify-between ${
                  r.status === "open" ? "bg-blue-50" : r.status === "quoted" ? "bg-amber-50" : "bg-green-50"
                }`}>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-bold ${
                      r.status === "open" ? "text-primary" : r.status === "quoted" ? "text-amber-700" : "text-green-700"
                    }`}>
                      {r.status === "open" ? "Ny förfrågan" : r.status === "quoted" ? "Offert skickad" : "Bokad"}
                    </span>
                    {r.quote_count !== undefined && (
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                        r.quote_count >= 3 ? "bg-red-100 text-red-700" : "bg-gray-100 text-gray-600"
                      }`}>
                        {r.quote_count}/3 offerter
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] text-muted">{new Date(r.created_at).toLocaleDateString("sv-SE")}</span>
                </div>

                <div className="p-5">
                  {/* Main content — two columns */}
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="flex-1">
                      {/* Vehicle */}
                      <div className="flex items-center gap-3">
                        <div className="flex flex-col items-center px-2.5 py-1.5 bg-blue-600 rounded flex-shrink-0">
                          <span className="text-[5px] text-blue-200 font-bold">S</span>
                          <span className="text-[11px] font-mono font-bold text-white tracking-widest">{r.reg}</span>
                        </div>
                        <div>
                          <div className="text-base font-bold">{r.car_make} {r.car_model}</div>
                          <div className="text-xs text-muted">{r.car_year || ""}</div>
                        </div>
                      </div>

                      {/* Details grid */}
                      <div className="mt-4 grid grid-cols-3 gap-3">
                        <div>
                          <div className="text-[10px] text-muted uppercase tracking-wide">Tjänst</div>
                          <div className="text-sm font-bold text-accent mt-0.5">{r.service_type}</div>
                        </div>
                        <div>
                          <div className="text-[10px] text-muted uppercase tracking-wide">Miltal</div>
                          <div className="text-sm font-semibold mt-0.5">{r.mileage ? `${Number(r.mileage).toLocaleString("sv-SE")} km` : "—"}</div>
                        </div>
                        <div>
                          <div className="text-[10px] text-muted uppercase tracking-wide">Stad</div>
                          <div className="text-sm font-semibold mt-0.5">{r.city || "—"}</div>
                        </div>
                      </div>

                      {/* Pickup badge */}
                      {r.pickup && (
                        <div className="mt-3">
                          <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded">Kunden vill ha hämta & lämna</span>
                        </div>
                      )}

                      {/* Description */}
                      {r.description && (
                        <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                          <div className="text-[10px] font-semibold text-muted uppercase tracking-wide mb-1">Kunden beskriver:</div>
                          <p className="text-sm text-foreground leading-relaxed">{r.description}</p>
                        </div>
                      )}
                    </div>

                    {/* Action */}
                    <div className="flex-shrink-0">
                      {r.status === "open" && (
                        r.quote_count !== undefined && r.quote_count >= 3 ? (
                          <div className="text-right">
                            <span className="text-xs font-semibold text-red-600">3/3 offerter</span>
                            <div className="text-[10px] text-muted mt-0.5">Fullbokad</div>
                          </div>
                        ) : (
                          <button
                            onClick={() => setQuoteModal(r.id)}
                            className="px-6 py-3 rounded-lg bg-accent hover:bg-accent-light text-white font-bold text-sm transition-colors cursor-pointer shadow-sm"
                          >
                            Lämna offert
                          </button>
                        )
                      )}
                      {r.status === "quoted" && (r as any).quoted_price && (
                        <div className="text-right">
                          <div className="text-xl font-bold">{(r as any).quoted_price.toLocaleString("sv-SE")} kr</div>
                          <div className="text-xs text-muted">Väntar på kundens svar</div>
                        </div>
                      )}
                      {r.status === "booked" && (r as any).quoted_price && (
                        <div className="text-right">
                          <div className="text-xl font-bold text-green-600">{(r as any).quoted_price.toLocaleString("sv-SE")} kr</div>
                          <div className="text-xs text-green-600 font-medium">Bokad</div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Commission info */}
        <div className="mt-8 p-5 bg-white rounded-lg border border-gray-200">
          <h3 className="text-sm font-bold mb-3">Så tjänar CarTrust pengar</h3>
          <div className="grid md:grid-cols-3 gap-4 text-xs">
            <div className="p-3 bg-gray-50 rounded-lg">
              <div className="font-semibold text-foreground mb-1">Provision per bokning</div>
              <div className="text-muted">CarTrust tar en provision (5–12% beroende på din plan) av offertpriset vid genomförd bokning. Du fakturerar kunden direkt och CarTrust fakturerar dig provisionen månadsvis.</div>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg">
              <div className="font-semibold text-foreground mb-1">Du bestämmer priset</div>
              <div className="text-muted">Du sätter dina egna priser. Start-planen är helt gratis — du betalar bara provision vid genomförd bokning. Inga startavgifter.</div>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg">
              <div className="font-semibold text-foreground mb-1">Betalning</div>
              <div className="text-muted">Kunden betalar dig direkt (Swish/kort/Klarna). CarTrust skickar samlingsfaktura på provision den 1:a varje månad. 30 dagars betalningsvillkor.</div>
            </div>
          </div>
        </div>
      </div>

      {/* Quote modal */}
      {quoteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-5">
          <div className="bg-white rounded-xl w-full max-w-md p-6 max-h-[90vh] overflow-y-auto">
            <h2 className="text-lg font-bold mb-1">Lämna offert</h2>
            <p className="text-xs text-muted mb-4">Ange ditt bindande fastpris och välj tid.</p>

            {quoteMaxReached ? (
              <div className="text-center py-6">
                <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="2" strokeLinecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
                </div>
                <p className="text-sm font-semibold text-red-700 mb-1">Denna förfrågan har redan fått 3 offerter</p>
                <p className="text-xs text-muted">Maximalt 3 verkstäder kan offerera per förfrågan.</p>
                <button
                  onClick={() => setQuoteModal(null)}
                  className="mt-4 h-10 px-6 rounded-md border border-gray-200 text-sm font-medium text-foreground hover:bg-gray-50 cursor-pointer"
                >
                  Stäng
                </button>
              </div>
            ) : (
              <>
                <div className="space-y-4">
                  {/* Quick templates */}
                  {(() => {
                    const req = requests.find((r) => r.id === quoteModal);
                    const matching = templates.filter((t) => req && t.service_type === req.service_type);
                    const others = templates.filter((t) => req && t.service_type !== req.service_type);
                    const all = [...matching, ...others];
                    if (all.length === 0) return null;
                    return (
                      <div>
                        <label className="text-xs font-medium text-muted uppercase tracking-wide">Snabbval — dina prismallar</label>
                        <div className="mt-1.5 grid grid-cols-2 gap-2">
                          {all.slice(0, 4).map((t) => (
                            <button
                              key={t.id}
                              type="button"
                              onClick={() => {
                                setQuotePrice(String(t.price));
                                setQuoteCompletion(t.completion);
                                if (t.note) setQuoteNote(t.note);
                              }}
                              className={`p-3 rounded-lg border text-left transition-all cursor-pointer ${
                                quotePrice === String(t.price) && quoteCompletion === t.completion
                                  ? "border-primary bg-primary/5"
                                  : "border-gray-200 hover:border-gray-300"
                              }`}
                            >
                              <div className="text-xs font-semibold">{t.service_type}</div>
                              <div className="text-lg font-bold text-accent">{t.price.toLocaleString("sv-SE")} kr</div>
                              <div className="text-[10px] text-muted">{t.completion}</div>
                            </button>
                          ))}
                        </div>
                        {matching.length === 0 && <p className="mt-1 text-[10px] text-amber-600">Ingen mall matchar &quot;{req?.service_type}&quot; — <a href="/verkstad/mallar" className="underline">skapa en</a></p>}
                      </div>
                    );
                  })()}

                  {/* Price */}
                  <div>
                    <label className="text-xs font-medium text-muted uppercase tracking-wide">Ditt pris (kr inkl. moms)</label>
                    <input
                      type="number"
                      value={quotePrice}
                      onChange={(e) => setQuotePrice(e.target.value)}
                      placeholder="T.ex. 1890"
                      className="mt-1 w-full h-12 px-3 rounded-lg border border-gray-200 text-lg font-bold outline-none focus:border-primary"
                    />
                    {quotePrice && (
                      <p className="mt-1 text-[11px] text-muted">
                        CarTrust provision ({getProvisionRate(workshop.plan)}%): {Math.round(Number(quotePrice) * getProvisionRate(workshop.plan) / 100)} kr — du får {Number(quotePrice) - Math.round(Number(quotePrice) * getProvisionRate(workshop.plan) / 100)} kr
                      </p>
                    )}
                  </div>

                  {/* Quick date buttons */}
                  <div>
                    <label className="text-xs font-medium text-muted uppercase tracking-wide">När kan du ta emot bilen?</label>
                    <div className="mt-1.5 grid grid-cols-3 gap-2">
                      {(() => {
                        const days = [];
                        for (let i = 0; i < 6; i++) {
                          const d = new Date();
                          d.setDate(d.getDate() + i);
                          const dateStr = d.toISOString().split("T")[0];
                          const label = i === 0 ? "Idag" : i === 1 ? "Imorgon" : d.toLocaleDateString("sv-SE", { weekday: "short", day: "numeric", month: "short" });
                          days.push({ dateStr, label });
                        }
                        return days.map((day) => (
                          <button
                            key={day.dateStr}
                            type="button"
                            onClick={() => setQuoteDate(day.dateStr)}
                            className={`py-2 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                              quoteDate === day.dateStr
                                ? "bg-primary text-white"
                                : "bg-gray-100 text-foreground hover:bg-gray-200"
                            }`}
                          >
                            {day.label}
                          </button>
                        ));
                      })()}
                    </div>
                  </div>

                  {/* Quick time buttons */}
                  <div>
                    <label className="text-xs font-medium text-muted uppercase tracking-wide">Tid</label>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {["07:00", "08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00"].map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setQuoteTime(t)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                            quoteTime === t
                              ? "bg-primary text-white"
                              : "bg-gray-100 text-foreground hover:bg-gray-200"
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Quick completion buttons */}
                  <div>
                    <label className="text-xs font-medium text-muted uppercase tracking-wide">Hur lång tid tar det?</label>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {COMPLETION_OPTIONS.map((o) => (
                        <button
                          key={o.value}
                          type="button"
                          onClick={() => setQuoteCompletion(o.value)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                            quoteCompletion === o.value
                              ? "bg-primary text-white"
                              : "bg-gray-100 text-foreground hover:bg-gray-200"
                          }`}
                        >
                          {o.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Optional note */}
                  <div>
                    <label className="text-xs font-medium text-muted uppercase tracking-wide">Meddelande (valfritt)</label>
                    <textarea
                      value={quoteNote}
                      onChange={(e) => setQuoteNote(e.target.value)}
                      placeholder="T.ex. vi har originaldelar i lager"
                      rows={2}
                      className="mt-1 w-full px-3 py-2 rounded-lg border border-gray-200 text-sm outline-none focus:border-primary resize-none"
                    />
                  </div>
                </div>

                <div className="mt-4 flex gap-2">
                  <button
                    onClick={submitQuote}
                    disabled={!quotePrice || !quoteDate || !quoteTime || !quoteCompletion || quoteSubmitting}
                    className="flex-1 h-10 rounded-md bg-accent hover:bg-accent/90 text-white font-semibold text-sm transition-colors cursor-pointer disabled:opacity-40"
                  >
                    {quoteSubmitting ? (
                      <span className="flex items-center justify-center gap-2">
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Skickar...
                      </span>
                    ) : (
                      "Skicka offert"
                    )}
                  </button>
                  <button
                    onClick={() => setQuoteModal(null)}
                    className="flex-1 h-10 rounded-md border border-gray-200 text-sm font-medium text-foreground hover:bg-gray-50 cursor-pointer"
                  >
                    Avbryt
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
