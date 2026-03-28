"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { MekkaWordmark } from "@/components/MekkaLogo";
import { createClient } from "@/lib/supabase/client";

interface Booking {
  id: string;
  reg: string;
  car_info: string;
  service_type: string;
  price: number;
  status: string;
  workshop_name?: string;
  workshop_phone?: string;
  note?: string;
}

function parseNote(note: string | null) {
  if (!note) return { date: "", time: "", completion: "", message: "" };
  const lines = note.split("\n");
  let date = "", time = "", completion = "", message = "";
  for (const line of lines) {
    if (line.startsWith("Inlämning:")) {
      const match = line.match(/Inlämning:\s*(\S+)\s*kl\s*(\S+)/);
      if (match) {
        try { date = new Date(match[1]).toLocaleDateString("sv-SE", { weekday: "long", day: "numeric", month: "long" }); } catch { date = match[1]; }
        time = match[2];
      }
    } else if (line.startsWith("Uppskattad tid:")) {
      completion = line.replace("Uppskattad tid:", "").trim();
    } else if (line.startsWith("Meddelande:")) {
      message = line.replace("Meddelande:", "").trim();
    }
  }
  return { date, time, completion, message };
}

export default function BokaPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <BokaContent />
    </Suspense>
  );
}

function BokaContent() {
  const searchParams = useSearchParams();
  const bookingId = searchParams.get("booking_id");
  const [b, setB] = useState<Booking | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchBooking() {
      if (!bookingId) { setLoading(false); return; }
      const supabase = createClient();
      const { data } = await supabase
        .from("bookings")
        .select("*, workshops(name, phone)")
        .eq("id", bookingId)
        .single();

      if (data) {
        const ws = data.workshops as Record<string, string> | null;
        setB({
          ...data,
          workshop_name: ws?.name || "",
          workshop_phone: ws?.phone || "08-123 45 67",
        } as Booking);
      }
      setLoading(false);
    }
    fetchBooking();
  }, [bookingId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const details = b ? parseNote(b.note || null) : { date: "", time: "", completion: "", message: "" };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="mx-auto max-w-2xl px-5 h-14 flex items-center justify-between">
          <a href="/" className="flex items-center"><MekkaWordmark className="text-[15px] text-foreground" /></a>
          <a href="/mina-sidor" className="text-xs text-muted hover:text-foreground transition-colors">Mina sidor</a>
        </div>
      </header>

      <div className="mx-auto max-w-md px-5 py-10">
        {!b ? (
          <div className="text-center py-12">
            <p className="text-sm text-muted">Ingen bokning hittades.</p>
            <a href="/" className="text-sm text-primary hover:underline mt-2 inline-block">Tillbaka</a>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Success */}
            <div className="bg-white rounded-xl border border-gray-200 p-6 text-center">
              <div className="mx-auto w-14 h-14 rounded-full bg-green-50 flex items-center justify-center mb-3">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12" /></svg>
              </div>
              <h1 className="text-xl font-bold">Bokning bekräftad!</h1>
              <p className="text-sm text-muted mt-1">Lämna in bilen enligt datum och tid nedan.</p>
            </div>

            {/* Booking details */}
            <div className="bg-white rounded-xl border border-gray-200 p-5 space-y-4">
              {/* Vehicle */}
              <div className="flex items-center gap-3">
                <div className="flex flex-col items-center px-2.5 py-1.5 bg-blue-600 rounded flex-shrink-0">
                  <span className="text-[5px] text-blue-200 font-bold">S</span>
                  <span className="text-[11px] font-mono font-bold text-white tracking-widest">{b.reg}</span>
                </div>
                <div>
                  <div className="text-sm font-bold">{b.car_info}</div>
                  <div className="text-xs text-muted">{b.service_type}</div>
                </div>
              </div>

              <div className="h-px bg-gray-100" />

              {/* Date & time */}
              {(details.date || details.time) && (
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                  </div>
                  <div>
                    <div className="text-xs text-muted">Inlämning</div>
                    <div className="text-sm font-semibold">{details.date}{details.time ? ` kl ${details.time}` : ""}</div>
                  </div>
                </div>
              )}

              {/* Completion */}
              {details.completion && (
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                  </div>
                  <div>
                    <div className="text-xs text-muted">Uppskattad tid</div>
                    <div className="text-sm font-semibold">{details.completion}</div>
                  </div>
                </div>
              )}

              {/* Message */}
              {details.message && (
                <div className="p-3 bg-gray-50 rounded-lg">
                  <div className="text-[10px] text-muted uppercase tracking-wide mb-1">Meddelande från verkstaden</div>
                  <p className="text-sm">{details.message}</p>
                </div>
              )}

              <div className="h-px bg-gray-100" />

              {/* Price */}
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted">Totalt (bindande fastpris)</span>
                <span className="text-xl font-bold text-accent">{Number(b.price).toLocaleString("sv-SE")} kr</span>
              </div>
            </div>

            {/* Workshop contact */}
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs text-muted">Din verkstad</div>
                  <div className="text-sm font-bold mt-0.5">{b.workshop_name}</div>
                </div>
                <a href={`tel:${b.workshop_phone}`} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary hover:bg-primary-dark text-white text-sm font-semibold transition-colors">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
                  Ring
                </a>
              </div>
            </div>

            {/* Info text */}
            <p className="text-center text-xs text-muted">
              Betalning sker direkt till verkstaden vid hämtning. Alla reparationer täcks av 3 års garanti.
            </p>

            {/* Back */}
            <a href="/mina-sidor" className="block w-full py-3 rounded-xl border border-gray-200 text-sm font-medium text-foreground text-center hover:bg-gray-50 transition-colors">
              Tillbaka till Mina sidor
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
