"use client";

import { useState } from "react";
import { MekkaWordmark } from "@/components/MekkaLogo";

export default function KontaktPage() {
  const [form, setForm] = useState({ namn: "", epost: "", amne: "", meddelande: "" });
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="min-h-screen bg-white">
      <header className="bg-white border-b border-gray-100">
        <div className="mx-auto max-w-6xl px-5 h-14 flex items-center justify-between">
          <a href="/" className="flex items-center">
            <MekkaWordmark className="text-[15px] text-foreground" />
          </a>
          <a href="/" className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors" title="Tillbaka"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg></a>
        </div>
      </header>

      <main className="py-14 md:py-16">
        <div className="mx-auto max-w-5xl px-5">
          <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">Kontakta oss</h1>
          <p className="text-sm text-muted mb-10">Vi hjälper dig gärna. Fyll i formuläret eller kontakta oss direkt.</p>

          <div className="grid md:grid-cols-2 gap-10">
            {/* Contact form */}
            <div>
              {submitted ? (
                <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
                  <svg className="mx-auto mb-3" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
                  <p className="text-sm font-semibold text-foreground mb-1">Tack! Vi återkommer inom 24 timmar.</p>
                  <p className="text-xs text-muted">Kolla din inkorg för bekräftelse.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-foreground mb-1.5">Namn</label>
                    <input
                      type="text"
                      required
                      value={form.namn}
                      onChange={(e) => setForm({ ...form, namn: e.target.value })}
                      placeholder="Ditt namn"
                      className="w-full text-sm border border-gray-200 rounded-md px-3 py-2.5 outline-none focus:border-primary transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-foreground mb-1.5">E-post</label>
                    <input
                      type="email"
                      required
                      value={form.epost}
                      onChange={(e) => setForm({ ...form, epost: e.target.value })}
                      placeholder="din@email.se"
                      className="w-full text-sm border border-gray-200 rounded-md px-3 py-2.5 outline-none focus:border-primary transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-foreground mb-1.5">Ämne</label>
                    <select
                      required
                      value={form.amne}
                      onChange={(e) => setForm({ ...form, amne: e.target.value })}
                      className="w-full text-sm border border-gray-200 rounded-md px-3 py-2.5 outline-none focus:border-primary transition-colors bg-white"
                    >
                      <option value="">Välj ämne</option>
                      <option value="allman">Allmän fråga</option>
                      <option value="reklamation">Reklamation</option>
                      <option value="verkstad">Verkstadsfråga</option>
                      <option value="teknisk">Teknisk support</option>
                      <option value="annat">Annat</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-foreground mb-1.5">Meddelande</label>
                    <textarea
                      required
                      rows={5}
                      value={form.meddelande}
                      onChange={(e) => setForm({ ...form, meddelande: e.target.value })}
                      placeholder="Beskriv ditt ärende..."
                      className="w-full text-sm border border-gray-200 rounded-md px-3 py-2.5 outline-none focus:border-primary transition-colors resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-accent text-white text-sm font-medium py-3 rounded-md hover:opacity-90 transition-opacity"
                  >
                    Skicka meddelande
                  </button>
                </form>
              )}
            </div>

            {/* Contact info */}
            <div className="space-y-4">
              <div className="border border-gray-100 rounded-lg p-5">
                <div className="flex items-start gap-3">
                  <svg className="shrink-0 mt-0.5" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1d4ed8" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
                  <div>
                    <h3 className="text-sm font-semibold text-foreground mb-0.5">E-post</h3>
                    <a href="mailto:info@cartrust.se" className="text-sm text-primary hover:underline">info@cartrust.se</a>
                  </div>
                </div>
              </div>

              <div className="border border-gray-100 rounded-lg p-5">
                <div className="flex items-start gap-3">
                  <svg className="shrink-0 mt-0.5" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1d4ed8" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                  <div>
                    <h3 className="text-sm font-semibold text-foreground mb-0.5">Telefon</h3>
                    <p className="text-sm text-foreground">08-123 45 67</p>
                    <p className="text-xs text-muted mt-0.5">Mån-fre 08:00-17:00</p>
                  </div>
                </div>
              </div>

              <div className="border border-gray-100 rounded-lg p-5">
                <div className="flex items-start gap-3">
                  <svg className="shrink-0 mt-0.5" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1d4ed8" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                  <div>
                    <h3 className="text-sm font-semibold text-foreground mb-0.5">Adress</h3>
                    <p className="text-sm text-foreground">CarTrust AB</p>
                    <p className="text-sm text-foreground">Sveavägen 100</p>
                    <p className="text-sm text-foreground">113 50 Stockholm</p>
                  </div>
                </div>
              </div>

              <div className="border border-gray-100 rounded-lg p-5">
                <div className="flex items-start gap-3">
                  <svg className="shrink-0 mt-0.5" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1d4ed8" strokeWidth="2"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                  <div>
                    <h3 className="text-sm font-semibold text-foreground mb-0.5">Öppettider</h3>
                    <p className="text-sm text-foreground">Mån-fre 08:00-17:00</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
