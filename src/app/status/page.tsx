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
  workshop_name: string;
  price: number;
  status: string;
  created_at: string;
}

const statusSteps = [
  { key: "confirmed", label: "Bokning bekräftad" },
  { key: "checked_in", label: "Bilen inlämnad" },
  { key: "in_progress", label: "Reparation pågår" },
  { key: "completed", label: "Klar för hämtning" },
];

function getStepState(bookingStatus: string, stepKey: string) {
  const statusOrder = ["confirmed", "checked_in", "in_progress", "completed"];
  const currentIdx = statusOrder.indexOf(bookingStatus);
  const stepIdx = statusOrder.indexOf(stepKey);

  if (stepIdx < currentIdx) return "done";
  if (stepIdx === currentIdx) return "current";
  return "upcoming";
}

export default function StatusPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <StatusContent />
    </Suspense>
  );
}

function StatusContent() {
  const searchParams = useSearchParams();
  const bookingId = searchParams.get("booking_id");

  const [b, setB] = useState<Booking | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchBooking() {
      if (!bookingId) {
        setLoading(false);
        return;
      }

      const supabase = createClient();
      const { data } = await supabase
        .from("bookings")
        .select("*, workshops(name)")
        .eq("id", bookingId)
        .single();

      if (data) setB({ ...data, workshop_name: (data.workshops as Record<string, string>)?.name || "" } as Booking);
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

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="mx-auto max-w-2xl px-5 h-14 flex items-center justify-between">
          <a href="/" className="flex items-center">
            <MekkaWordmark className="text-[15px] text-foreground" />
          </a>
          <a href="/" className="text-xs text-muted hover:text-foreground transition-colors">Startsidan</a>
        </div>
      </header>

      <div className="mx-auto max-w-lg px-5 py-6">
        {!b ? (
          <div className="text-center py-12">
            <p className="text-sm text-muted">Ingen bokning hittades.</p>
            <a href="/" className="text-sm text-primary hover:underline mt-2 inline-block">Tillbaka</a>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Vehicle bar */}
            <div className="flex items-center gap-3 p-3 bg-white rounded-lg border border-gray-200">
              <div className="flex flex-col items-center px-2 py-1 bg-blue-600 rounded">
                <span className="text-[6px] text-blue-200 font-bold">S</span>
                <span className="text-[10px] font-mono font-bold text-white tracking-wider">{b.reg}</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium truncate">{b.car_info}</div>
                <div className="text-xs text-muted">{b.service_type}</div>
              </div>
              <div className="text-right">
                <div className="text-sm font-bold text-accent">{Number(b.price).toLocaleString("sv-SE")} kr</div>
                <div className="text-[10px] text-muted">Fastpris</div>
              </div>
            </div>

            {/* Workshop */}
            <div className="bg-white rounded-lg border border-gray-200 p-4 flex items-center justify-between">
              <div>
                <div className="text-xs text-muted uppercase tracking-wide">Verkstad</div>
                <div className="text-sm font-semibold mt-0.5">{b.workshop_name}</div>
              </div>
              <a href="tel:+4681234567" className="flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-gray-200 text-xs font-medium text-foreground hover:bg-gray-50 transition-colors">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
                Ring
              </a>
            </div>

            {/* Timeline */}
            <div className="bg-white rounded-lg border border-gray-200 p-5">
              <h2 className="text-sm font-bold mb-5">Reparationsstatus</h2>

              {statusSteps.map((s, i) => {
                const state = getStepState(b.status, s.key);
                return (
                  <div key={s.key} className="flex gap-3.5">
                    {/* Dot + line */}
                    <div className="flex flex-col items-center">
                      <div className={`w-3.5 h-3.5 rounded-full flex-shrink-0 ${
                        state === "done" ? "bg-accent" : state === "current" ? "bg-primary animate-pulse" : "bg-gray-200"
                      }`} />
                      {i < statusSteps.length - 1 && (
                        <div className={`w-px flex-1 my-1 ${state === "done" ? "bg-accent/30" : "bg-gray-200"}`} />
                      )}
                    </div>
                    {/* Text */}
                    <div className="pb-5 last:pb-0">
                      <div className={`text-sm font-medium ${state === "upcoming" ? "text-gray-400" : "text-foreground"}`}>{s.label}</div>
                      {state === "current" && (
                        <div className="text-xs mt-0.5 text-primary">Pågår</div>
                      )}
                      {state === "done" && (
                        <div className="text-xs mt-0.5 text-muted">Klart</div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="text-center text-[11px] text-muted">Du får SMS och e-post vid varje statusändring.</p>
          </div>
        )}
      </div>
    </div>
  );
}
