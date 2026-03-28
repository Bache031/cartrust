"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { MekkaWordmark } from "@/components/MekkaLogo";
import { createClient } from "@/lib/supabase/client";

interface ServiceRequest {
  id: string;
  vehicle_reg: string;
  vehicle_make: string;
  vehicle_model: string;
  vehicle_year: string;
  service: string;
  city: string;
}

interface Quote {
  id: string;
  workshop_name: string;
  price: number;
  note: string | null;
  availability: string | null;
  status: string;
  created_at: string;
}

function parseQuoteDetails(note: string | null, availability: string | null) {
  let date = "";
  let time = "";
  let completion = "";
  let message = "";

  if (availability) {
    // Format: "2026-03-28 kl 08:00"
    const parts = availability.split(" kl ");
    if (parts.length === 2) {
      // Format date to Swedish: "28 mars 2026"
      try {
        const d = new Date(parts[0]);
        date = d.toLocaleDateString("sv-SE", { day: "numeric", month: "long", year: "numeric" });
      } catch {
        date = parts[0];
      }
      time = parts[1];
    }
  }

  if (note) {
    const lines = note.split("\n");
    for (const line of lines) {
      if (line.startsWith("Kan ta emot:") && !date) {
        const match = line.match(/Kan ta emot:\s*(\S+)\s*kl\s*(\S+)/);
        if (match) {
          try {
            const d = new Date(match[1]);
            date = d.toLocaleDateString("sv-SE", { day: "numeric", month: "long", year: "numeric" });
          } catch {
            date = match[1];
          }
          time = match[2];
        }
      } else if (line.startsWith("Uppskattad tid:")) {
        completion = line.replace("Uppskattad tid:", "").trim();
      } else if (line.startsWith("Meddelande:")) {
        message = line.replace("Meddelande:", "").trim();
      }
    }
    // If note doesn't follow the structured format, treat it as a message
    if (!completion && !message && !note.startsWith("Kan ta emot:")) {
      message = note;
    }
  }

  return { date, time, completion, message };
}

export default function OfferterPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <OfferterContent />
    </Suspense>
  );
}

function OfferterContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestId = searchParams.get("request_id");

  const [request, setRequest] = useState<ServiceRequest | null>(null);
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [loading, setLoading] = useState(true);
  const [accepting, setAccepting] = useState<string | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchData() {
      if (!requestId) {
        setLoading(false);
        return;
      }

      const supabase = createClient();

      // Fetch request details
      const { data: reqData } = await supabase
        .from("service_requests")
        .select("id, reg, car_make, car_model, car_year, service_type, city")
        .eq("id", requestId)
        .single();

      if (reqData) setRequest({
        ...reqData,
        vehicle_reg: reqData.reg,
        vehicle_make: reqData.car_make,
        vehicle_model: reqData.car_model,
        vehicle_year: reqData.car_year?.toString() || "",
        service: reqData.service_type,
      } as ServiceRequest);

      // Fetch quotes with workshop name
      const { data: quotesData } = await supabase
        .from("quotes")
        .select("*, workshops(name)")
        .eq("request_id", requestId)
        .order("price", { ascending: true });

      if (quotesData) {
        setQuotes(quotesData.map((q: Record<string, unknown>) => ({
          ...q,
          workshop_name: (q.workshops as Record<string, string>)?.name || "Verkstad",
        })) as Quote[]);
      }
      setLoading(false);
    }

    fetchData();

    // Poll for new quotes every 10 seconds
    if (requestId) {
      const interval = setInterval(async () => {
        const supabase = createClient();
        const { data: quotesData } = await supabase
          .from("quotes")
          .select("*, workshops(name)")
          .eq("request_id", requestId)
          .order("price", { ascending: true });

        if (quotesData) {
          setQuotes(quotesData.map((q: Record<string, unknown>) => ({
            ...q,
            workshop_name: (q.workshops as Record<string, string>)?.name || "Verkstad",
          })) as Quote[]);
        }
      }, 10000);

      return () => clearInterval(interval);
    }
  }, [requestId]);

  async function acceptQuote(quoteId: string) {
    setAccepting(quoteId);
    setError("");

    try {
      const res = await fetch(`/api/quotes/${quoteId}/accept`, {
        method: "POST",
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Kunde inte acceptera offert");
        setAccepting(null);
        return;
      }

      router.push(`/boka?booking_id=${data.booking.id}`);
    } catch {
      setError("Något gick fel, försök igen");
      setAccepting(null);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="mx-auto max-w-2xl px-5 h-14 flex items-center justify-between">
          <a href="/" className="flex items-center">
            <MekkaWordmark className="text-[15px] text-foreground" />
          </a>
          <a href="/" className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors" title="Tillbaka"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg></a>
        </div>
      </header>

      <div className="mx-auto max-w-2xl px-5 py-6">
        {/* Request summary */}
        {request && (
          <div className="flex items-center gap-3 p-3 mb-5 bg-white rounded-lg border border-gray-200">
            <div className="flex flex-col items-center px-2 py-1 bg-blue-600 rounded">
              <span className="text-[6px] text-blue-200 font-bold">S</span>
              <span className="text-[10px] font-mono font-bold text-white tracking-wider">{request.vehicle_reg}</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium truncate">{request.vehicle_make} {request.vehicle_model} {request.vehicle_year}</div>
              <div className="text-xs text-muted">{request.service}{request.city ? ` — ${request.city}` : ""}</div>
            </div>
          </div>
        )}

        {error && (
          <div className="mb-4 px-3 py-2 rounded-md bg-red-50 border border-red-200 text-sm text-red-700">
            {error}
          </div>
        )}

        <h1 className="text-lg font-bold mb-1">
          {loading ? "Hämtar offerter..." : quotes.length > 0 ? `${quotes.length} offert${quotes.length > 1 ? "er" : ""} hittade` : "Väntar på offerter..."}
        </h1>
        <p className="text-xs text-muted mb-5">
          {quotes.length > 0
            ? "Alla priser är bindande fastpriser med 3 års garanti."
            : "Vi har skickat din förfrågan till verkstäder i ditt område. Du får offerter snart."}
        </p>

        {/* Quotes */}
        <div className="space-y-3">
          {loading ? (
            [1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-lg border border-gray-200 p-5">
                <div className="flex justify-between">
                  <div className="space-y-2.5 flex-1">
                    <div className="h-4 w-44 bg-gray-100 rounded animate-pulse" />
                    <div className="h-3 w-28 bg-gray-100 rounded animate-pulse" />
                    <div className="h-3 w-20 bg-gray-100 rounded animate-pulse" />
                  </div>
                  <div className="space-y-2.5">
                    <div className="h-6 w-20 bg-gray-100 rounded animate-pulse" />
                    <div className="h-9 w-24 bg-gray-100 rounded animate-pulse" />
                  </div>
                </div>
              </div>
            ))
          ) : quotes.length === 0 ? (
            <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
              <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
              <p className="text-sm text-muted">Väntar på offerter från verkstäder...</p>
              <p className="text-xs text-muted mt-1">Vi meddelar dig via e-post när en offert kommer in.</p>
            </div>
          ) : (
            quotes.map((q, i) => {
              const details = parseQuoteDetails(q.note, q.availability);
              return (
                <div key={q.id} className={`bg-white rounded-xl border overflow-hidden ${i === 0 ? "border-accent/30 ring-1 ring-accent/10" : "border-gray-200"}`}>
                  {i === 0 && (
                    <div className="bg-accent/5 px-5 py-1.5">
                      <span className="text-[10px] font-bold text-accent uppercase tracking-wide">Lägst pris</span>
                    </div>
                  )}
                  <div className="p-5">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                      <div className="flex-1">
                        {/* Workshop name */}
                        <h2 className="text-base font-bold text-foreground">{q.workshop_name}</h2>

                        {/* Date & time */}
                        {(details.date || details.time) && (
                          <div className="flex items-center gap-1.5 mt-2 text-sm text-foreground">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round"><rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                            <span className="font-medium">Kan ta emot: {details.date}{details.time ? ` kl ${details.time}` : ""}</span>
                          </div>
                        )}

                        {/* Estimated completion */}
                        {details.completion && (
                          <div className="flex items-center gap-1.5 mt-1.5 text-sm text-foreground">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                            <span className="font-medium">Uppskattad tid: {details.completion}</span>
                          </div>
                        )}

                        {/* Workshop message */}
                        {details.message && (
                          <div className="mt-3 p-2.5 bg-gray-50 rounded-lg border border-gray-100">
                            <p className="text-xs text-muted leading-relaxed">&ldquo;{details.message}&rdquo;</p>
                          </div>
                        )}

                        {/* Badges */}
                        <div className="flex gap-2 mt-3">
                          <span className="text-[10px] font-semibold text-accent bg-accent/8 px-2 py-0.5 rounded">Fastpris</span>
                          <span className="text-[10px] font-medium text-muted bg-gray-100 px-2 py-0.5 rounded">3 ar garanti</span>
                        </div>
                      </div>

                      {/* Price & action */}
                      <div className="flex sm:flex-col items-center sm:items-end gap-3 sm:gap-3">
                        <div className="text-2xl font-bold text-accent">{q.price.toLocaleString("sv-SE")} <span className="text-sm font-medium text-foreground">kr</span></div>
                        <button
                          onClick={() => acceptQuote(q.id)}
                          disabled={accepting !== null}
                          className="px-6 py-3 rounded-lg bg-accent hover:bg-accent-light text-white font-bold text-sm transition-colors cursor-pointer whitespace-nowrap disabled:opacity-60 shadow-sm"
                        >
                          {accepting === q.id ? (
                            <span className="flex items-center gap-2">
                              <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                              Bokar...
                            </span>
                          ) : (
                            "Valj & boka"
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
