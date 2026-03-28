"use client";

import { useState } from "react";
import { MekkaWordmark } from "@/components/MekkaLogo";

const stats = [
  { label: "Totala bokningar", value: "847" },
  { label: "Aktiva verkstäder", value: "2 412" },
  { label: "Registrerade kunder", value: "154 200" },
  { label: "Intäkter denna mån", value: "342 000 kr" },
];

const bookings = [
  { id: "B-1042", datum: "2026-03-24", kund: "Anna Lindgren", verkstad: "Nordic Bil & Motor", tjanst: "Bromsbyte", pris: "3 200 kr", status: "Ny" },
  { id: "B-1041", datum: "2026-03-24", kund: "Erik Svensson", verkstad: "Mekonomen Kungsholmen", tjanst: "Oljebyte", pris: "1 890 kr", status: "Pågår" },
  { id: "B-1040", datum: "2026-03-23", kund: "Maria Johansson", verkstad: "AutoExperten Solna", tjanst: "AC-service", pris: "2 450 kr", status: "Klar" },
  { id: "B-1039", datum: "2026-03-23", kund: "Johan Eriksson", verkstad: "Bilverkstan Södermalm", tjanst: "Däckbyte", pris: "495 kr", status: "Klar" },
  { id: "B-1038", datum: "2026-03-22", kund: "Sofia Andersson", verkstad: "OKQ8 Vasastan", tjanst: "Besiktning", pris: "450 kr", status: "Avbruten" },
];

const workshops = [
  { namn: "Nordic Bil & Motor", orgnr: "556789-1234", stad: "Stockholm", abonnemang: "Pro", bokningar: 34, status: "Aktiv" },
  { namn: "Mekonomen Kungsholmen", orgnr: "556123-4567", stad: "Stockholm", abonnemang: "Plus", bokningar: 21, status: "Aktiv" },
  { namn: "AutoExperten Solna", orgnr: "556456-7890", stad: "Solna", abonnemang: "Enterprise", bokningar: 18, status: "Aktiv" },
  { namn: "Bilverkstan Södermalm", orgnr: "556321-6543", stad: "Stockholm", abonnemang: "Start", bokningar: 12, status: "Pausad" },
  { namn: "OKQ8 Vasastan", orgnr: "556654-3210", stad: "Stockholm", abonnemang: "Plus", bokningar: 27, status: "Aktiv" },
];

const customers = [
  { namn: "Anna Lindgren", epost: "anna.lindgren@email.se", stad: "Stockholm", registrerad: "2026-01-15", bokningar: 4 },
  { namn: "Erik Svensson", epost: "erik.svensson@email.se", stad: "Göteborg", registrerad: "2026-02-03", bokningar: 2 },
  { namn: "Maria Johansson", epost: "maria.j@email.se", stad: "Malmö", registrerad: "2025-11-20", bokningar: 7 },
  { namn: "Johan Eriksson", epost: "johan.e@email.se", stad: "Uppsala", registrerad: "2026-03-01", bokningar: 1 },
  { namn: "Sofia Andersson", epost: "sofia.a@email.se", stad: "Stockholm", registrerad: "2025-12-10", bokningar: 5 },
];

type Tab = "bokningar" | "verkstader" | "kunder";

function statusBadge(status: string) {
  const colors: Record<string, string> = {
    Ny: "bg-blue-100 text-primary",
    "Pågår": "bg-yellow-100 text-yellow-700",
    Klar: "bg-green-100 text-accent",
    Avbruten: "bg-red-100 text-red-600",
    Aktiv: "bg-green-100 text-accent",
    Pausad: "bg-gray-100 text-muted",
  };
  return (
    <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${colors[status] || "bg-gray-100 text-muted"}`}>
      {status}
    </span>
  );
}

export default function AdminPage() {
  const [tab, setTab] = useState<Tab>("bokningar");

  const tabs: { key: Tab; label: string }[] = [
    { key: "bokningar", label: "Bokningar" },
    { key: "verkstader", label: "Verkstäder" },
    { key: "kunder", label: "Kunder" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-dark">
        <div className="mx-auto max-w-6xl px-5 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <a href="/" className="flex items-center">
              <MekkaWordmark className="text-[15px] text-white" />
            </a>
            <span className="text-[10px] font-semibold text-white/80 bg-white/10 px-2 py-0.5 rounded">Admin</span>
          </div>
          <a href="/" className="text-xs text-gray-400 hover:text-white transition-colors">Till sajten</a>
        </div>
      </header>

      <main className="py-8">
        <div className="mx-auto max-w-6xl px-5">
          <h1 className="text-xl font-bold text-foreground mb-6">Adminpanel</h1>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {stats.map((s) => (
              <div key={s.label} className="bg-white border border-gray-100 rounded-lg p-5">
                <p className="text-xs text-muted mb-1">{s.label}</p>
                <p className="text-xl font-bold text-foreground">{s.value}</p>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div className="flex gap-1 mb-6 bg-white border border-gray-100 rounded-lg p-1 w-fit">
            {tabs.map((t) => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={`text-sm px-4 py-2 rounded-md transition-colors font-medium ${tab === t.key ? "bg-primary text-white" : "text-muted hover:text-foreground"}`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div className="bg-white border border-gray-100 rounded-lg overflow-hidden">
            {tab === "bokningar" && (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-100 bg-gray-50/50">
                      <th className="text-left px-4 py-3 text-xs font-medium text-muted">ID</th>
                      <th className="text-left px-4 py-3 text-xs font-medium text-muted">Datum</th>
                      <th className="text-left px-4 py-3 text-xs font-medium text-muted">Kund</th>
                      <th className="text-left px-4 py-3 text-xs font-medium text-muted">Verkstad</th>
                      <th className="text-left px-4 py-3 text-xs font-medium text-muted">Tjänst</th>
                      <th className="text-left px-4 py-3 text-xs font-medium text-muted">Pris</th>
                      <th className="text-left px-4 py-3 text-xs font-medium text-muted">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map((b) => (
                      <tr key={b.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                        <td className="px-4 py-3 font-mono text-xs text-muted">{b.id}</td>
                        <td className="px-4 py-3 text-foreground">{b.datum}</td>
                        <td className="px-4 py-3 text-foreground font-medium">{b.kund}</td>
                        <td className="px-4 py-3 text-foreground">{b.verkstad}</td>
                        <td className="px-4 py-3 text-foreground">{b.tjanst}</td>
                        <td className="px-4 py-3 text-foreground">{b.pris}</td>
                        <td className="px-4 py-3">{statusBadge(b.status)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {tab === "verkstader" && (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-100 bg-gray-50/50">
                      <th className="text-left px-4 py-3 text-xs font-medium text-muted">Namn</th>
                      <th className="text-left px-4 py-3 text-xs font-medium text-muted">Org.nr</th>
                      <th className="text-left px-4 py-3 text-xs font-medium text-muted">Stad</th>
                      <th className="text-left px-4 py-3 text-xs font-medium text-muted">Abonnemang</th>
                      <th className="text-left px-4 py-3 text-xs font-medium text-muted">Bokningar denna mån</th>
                      <th className="text-left px-4 py-3 text-xs font-medium text-muted">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {workshops.map((w) => (
                      <tr key={w.orgnr} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                        <td className="px-4 py-3 text-foreground font-medium">{w.namn}</td>
                        <td className="px-4 py-3 font-mono text-xs text-muted">{w.orgnr}</td>
                        <td className="px-4 py-3 text-foreground">{w.stad}</td>
                        <td className="px-4 py-3 text-foreground">{w.abonnemang}</td>
                        <td className="px-4 py-3 text-foreground">{w.bokningar}</td>
                        <td className="px-4 py-3">{statusBadge(w.status)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {tab === "kunder" && (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-100 bg-gray-50/50">
                      <th className="text-left px-4 py-3 text-xs font-medium text-muted">Namn</th>
                      <th className="text-left px-4 py-3 text-xs font-medium text-muted">E-post</th>
                      <th className="text-left px-4 py-3 text-xs font-medium text-muted">Stad</th>
                      <th className="text-left px-4 py-3 text-xs font-medium text-muted">Registrerad</th>
                      <th className="text-left px-4 py-3 text-xs font-medium text-muted">Bokningar totalt</th>
                    </tr>
                  </thead>
                  <tbody>
                    {customers.map((c) => (
                      <tr key={c.epost} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                        <td className="px-4 py-3 text-foreground font-medium">{c.namn}</td>
                        <td className="px-4 py-3 text-muted">{c.epost}</td>
                        <td className="px-4 py-3 text-foreground">{c.stad}</td>
                        <td className="px-4 py-3 text-foreground">{c.registrerad}</td>
                        <td className="px-4 py-3 text-foreground">{c.bokningar}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
