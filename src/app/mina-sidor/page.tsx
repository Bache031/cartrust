"use client";

import { useState, useEffect } from "react";
import { MekkaWordmark } from "@/components/MekkaLogo";
import { useAuth } from "@/components/AuthProvider";
import { createClient } from "@/lib/supabase/client";

interface BookingData {
  id: string;
  reg?: string;
  car_info?: string;
  service_type?: string;
  price?: number;
  status?: string;
  created_at?: string;
}

const statusConfig: Record<string, { label: string; color: string }> = {
  confirmed: { label: "Bekräftad", color: "bg-blue-50 text-primary" },
  checked_in: { label: "Inlämnad", color: "bg-amber-50 text-amber-700" },
  in_progress: { label: "Pågår", color: "bg-orange-50 text-accent" },
  completed: { label: "Klar", color: "bg-green-50 text-green-700" },
  cancelled: { label: "Avbruten", color: "bg-red-50 text-red-600" },
  open: { label: "Öppen", color: "bg-gray-100 text-muted" },
  quoted: { label: "Offert skickad", color: "bg-blue-50 text-primary" },
  booked: { label: "Bokad", color: "bg-green-50 text-green-700" },
};

export default function MinaSidorPage() {
  const { profile, workshop, loading, signOut } = useAuth();
  const [bookings, setBookings] = useState<BookingData[]>([]);
  const [bookingsLoaded, setBookingsLoaded] = useState(false);
  const [requests, setRequests] = useState<{ id: string; reg: string; car_make: string; car_model: string; service_type: string; status: string; created_at: string }[]>([]);

  useEffect(() => {
    async function fetchData() {
      if (!profile) return;
      const supabase = createClient();

      // Fetch bookings
      const { data: bookingData } = await supabase
        .from("bookings")
        .select("*")
        .eq("customer_id", profile.id)
        .order("created_at", { ascending: false });
      if (bookingData) setBookings(bookingData);

      // Fetch active requests (open or quoted)
      const { data: requestData } = await supabase
        .from("service_requests")
        .select("id, reg, car_make, car_model, service_type, status, created_at")
        .eq("customer_id", profile.id)
        .in("status", ["open", "quoted"])
        .order("created_at", { ascending: false });
      if (requestData) setRequests(requestData);

      setBookingsLoaded(true);
    }
    if (profile) fetchData();
  }, [profile]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <header className="bg-white border-b border-gray-100">
          <div className="mx-auto max-w-6xl px-5 h-14 flex items-center">
            <a href="/" className="flex items-center"><MekkaWordmark className="text-[15px] text-foreground" /></a>
          </div>
        </header>
        <div className="flex-1 flex items-center justify-center px-5">
          <div className="text-center">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#cbd5e1" strokeWidth="1" className="mx-auto mb-4"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></svg>
            <h1 className="text-xl font-bold mb-2">Du måste logga in</h1>
            <p className="text-sm text-muted mb-6">Logga in för att se dina bokningar och inställningar.</p>
            <a href="/logga-in" className="px-6 py-2.5 rounded-lg bg-accent hover:bg-accent-light text-white font-semibold text-sm transition-colors">Logga in</a>
          </div>
        </div>
      </div>
    );
  }

  const initials = profile.name ? profile.name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase() : "?";

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-100">
        <div className="mx-auto max-w-3xl px-5 h-14 flex items-center justify-between">
          <a href="/" className="flex items-center"><MekkaWordmark className="text-[15px] text-foreground" /></a>
          <a href="/" className="text-xs text-muted hover:text-foreground transition-colors">Startsidan</a>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-5 py-8">
        {/* Profile header */}
        <div className="flex items-center gap-4 mb-8">
          <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary text-lg font-bold">
            {initials}
          </div>
          <div className="flex-1">
            <h1 className="text-xl font-bold">{profile.name || "Mitt konto"}</h1>
            <p className="text-sm text-muted">{profile.email}</p>
          </div>
          <a href="/mina-sidor/installningar" className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors" title="Inställningar">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>
          </a>
        </div>

        {/* Workshop user — show workshop actions */}
        {workshop ? (
          <div className="space-y-3 mb-8">
            <a href="/verkstad/dashboard" className="flex items-center justify-between p-5 rounded-xl border-2 border-primary/20 bg-primary/5 hover:bg-primary/10 transition-colors">
              <div>
                <div className="text-xs font-semibold text-primary uppercase tracking-wider">Din verkstad</div>
                <div className="text-base font-bold mt-0.5">{workshop.name}</div>
              </div>
              <div className="flex items-center gap-2 text-primary font-semibold text-sm">
                Verkstadspanel
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
              </div>
            </a>
            <a href="/meddelanden" className="flex items-center gap-3 p-4 rounded-xl bg-white border border-gray-200 hover:border-gray-300 transition-colors">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
              <div className="text-sm font-semibold">Meddelanden</div>
            </a>
          </div>
        ) : (
          /* Customer user — show customer actions */
          <div className="grid grid-cols-2 gap-3 mb-8">
            <a href="/skapa" className="flex items-center gap-3 p-4 rounded-xl bg-accent/5 border border-accent/20 hover:bg-accent/10 transition-colors">
              <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round"><path d="M12 5v14M5 12h14"/></svg>
              </div>
              <div>
                <div className="text-sm font-semibold">Ny förfrågan</div>
                <div className="text-[11px] text-muted">Jämför priser</div>
              </div>
            </a>
            <a href="/meddelanden" className="flex items-center gap-3 p-4 rounded-xl bg-primary/5 border border-primary/20 hover:bg-primary/10 transition-colors">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
              </div>
              <div>
                <div className="text-sm font-semibold">Meddelanden</div>
                <div className="text-[11px] text-muted">Chatta med verkstäder</div>
              </div>
            </a>
          </div>
        )}

        {/* Active requests — only for customers */}
        {!workshop && requests.length > 0 && (
          <div className="mb-8">
            <h2 className="text-lg font-bold mb-4">Aktiva förfrågningar</h2>
            <div className="space-y-3">
              {requests.map((r) => (
                <a key={r.id} href={`/offerter?request_id=${r.id}`} className="block bg-white rounded-xl border border-gray-200 p-4 hover:border-gray-300 hover:shadow-sm transition-all">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        {r.reg && <span className="text-[10px] font-mono font-bold bg-gray-100 border border-gray-200 px-1.5 py-0.5 rounded">{r.reg}</span>}
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${r.status === "quoted" ? "bg-green-50 text-green-700" : "bg-blue-50 text-primary"}`}>
                          {r.status === "quoted" ? "Offerter inne" : "Väntar på offerter"}
                        </span>
                      </div>
                      <div className="text-sm font-semibold">{r.car_make} {r.car_model}</div>
                      <div className="text-xs text-muted">{r.service_type}</div>
                    </div>
                    <div className="text-xs text-primary font-medium">
                      {r.status === "quoted" ? "Se offerter →" : "Väntar..."}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Bookings — only for customers */}
        {!workshop && <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold">Mina bokningar</h2>
            {bookings.length > 0 && <span className="text-xs text-muted">{bookings.length} bokningar</span>}
          </div>

          {!bookingsLoaded ? (
            <div className="bg-white rounded-xl border border-gray-200 p-12 flex justify-center">
              <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            </div>
          ) : bookings.length > 0 ? (
            <div className="space-y-3">
              {bookings.map((b) => {
                const status = statusConfig[b.status || ""] || { label: b.status || "", color: "bg-gray-100 text-muted" };
                return (
                  <a key={b.id} href={`/boka?booking_id=${b.id}`} className="block bg-white rounded-xl border border-gray-200 p-5 hover:border-gray-300 hover:shadow-sm transition-all">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          {b.reg && (
                            <span className="text-[10px] font-mono font-bold bg-gray-100 border border-gray-200 px-1.5 py-0.5 rounded">{b.reg}</span>
                          )}
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${status.color}`}>{status.label}</span>
                        </div>
                        <div className="text-sm font-semibold truncate">{b.car_info || "Fordon"}</div>
                        <div className="text-xs text-muted mt-0.5">{b.service_type}</div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        {b.price && <div className="text-base font-bold text-accent">{Number(b.price).toLocaleString("sv-SE")} kr</div>}
                        <div className="text-[10px] text-muted mt-0.5">Visa bokning &rarr;</div>
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-gray-200 p-10 text-center">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#cbd5e1" strokeWidth="1" className="mx-auto mb-3"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
              <p className="text-sm text-muted mb-4">Du har inga bokningar ännu.</p>
              <a href="/skapa" className="px-5 py-2.5 rounded-lg bg-accent hover:bg-accent-light text-white text-sm font-semibold transition-colors">
                Hitta verkstad
              </a>
            </div>
          )}
        </div>}

        {/* Logout */}
        <button onClick={signOut} className="w-full py-3 text-sm font-medium text-red-500 hover:text-red-600 hover:bg-red-50 border border-gray-200 rounded-xl transition-colors cursor-pointer">
          Logga ut
        </button>
      </main>
    </div>
  );
}
