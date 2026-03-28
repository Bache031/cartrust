"use client";

import { useState, useEffect } from "react";
import { MekkaWordmark } from "@/components/MekkaLogo";
import { useAuth } from "@/components/AuthProvider";
import { createClient } from "@/lib/supabase/client";

const SERVICE_TYPES = ["Service", "Bromsar", "Däck & hjul", "Oljebyte", "AC-service", "Besiktning", "Motordiagnos", "Lackering"];
const COMPLETION_OPTIONS = ["Samma dag", "1 dag", "2 dagar", "3-5 dagar", "1 vecka"];

interface Template {
  id: string;
  service_type: string;
  price: number;
  completion: string;
  note: string | null;
}

export default function MallarPage() {
  const { workshop, loading } = useAuth();
  const [templates, setTemplates] = useState<Template[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [adding, setAdding] = useState(false);
  const [saving, setSaving] = useState(false);
  const [newService, setNewService] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [newCompletion, setNewCompletion] = useState("Samma dag");
  const [newNote, setNewNote] = useState("");

  useEffect(() => {
    async function fetch() {
      if (!workshop) return;
      const supabase = createClient();
      const { data } = await supabase
        .from("price_templates")
        .select("*")
        .eq("workshop_id", workshop.id)
        .order("service_type");
      if (data) setTemplates(data);
      setLoaded(true);
    }
    if (workshop) fetch();
  }, [workshop]);

  async function addTemplate() {
    if (!workshop || !newService || !newPrice) return;
    setSaving(true);
    const supabase = createClient();
    const { data, error } = await supabase
      .from("price_templates")
      .insert({
        workshop_id: workshop.id,
        service_type: newService,
        price: Number(newPrice),
        completion: newCompletion,
        note: newNote || null,
      })
      .select()
      .single();

    if (!error && data) {
      setTemplates([...templates, data]);
      setNewService("");
      setNewPrice("");
      setNewCompletion("Samma dag");
      setNewNote("");
      setAdding(false);
    }
    setSaving(false);
  }

  async function deleteTemplate(id: string) {
    const supabase = createClient();
    await supabase.from("price_templates").delete().eq("id", id);
    setTemplates(templates.filter((t) => t.id !== id));
  }

  if (loading) {
    return <div className="min-h-screen bg-gray-50 flex items-center justify-center"><div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" /></div>;
  }

  if (!workshop) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center">
        <p className="text-sm text-muted">Du måste vara registrerad som verkstad.</p>
        <a href="/registrera-verkstad" className="mt-3 text-sm text-primary hover:underline">Registrera verkstad</a>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-dark">
        <div className="mx-auto max-w-3xl px-5 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <a href="/verkstad/dashboard" className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
            </a>
            <MekkaWordmark className="text-[15px] text-white" />
          </div>
          <span className="text-xs text-gray-400">Prismallar</span>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-5 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-xl font-bold">Prismallar</h1>
            <p className="text-sm text-muted mt-0.5">Sätt priser per tjänst — använd dem med ett klick när du offererar.</p>
          </div>
          {!adding && (
            <button onClick={() => setAdding(true)} className="px-4 py-2 rounded-lg bg-accent hover:bg-accent-light text-white text-sm font-semibold transition-colors cursor-pointer">
              Lägg till
            </button>
          )}
        </div>

        {/* Add form */}
        {adding && (
          <div className="bg-white rounded-xl border border-gray-200 p-5 mb-6">
            <h2 className="text-sm font-bold mb-3">Ny prismall</h2>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-medium text-muted uppercase tracking-wide">Tjänst</label>
                <select value={newService} onChange={(e) => setNewService(e.target.value)}
                  className="mt-1 w-full h-10 px-3 rounded-md border border-gray-200 text-sm outline-none focus:border-primary bg-white">
                  <option value="">Välj tjänst...</option>
                  {SERVICE_TYPES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-muted uppercase tracking-wide">Pris (kr inkl. moms)</label>
                  <input type="number" value={newPrice} onChange={(e) => setNewPrice(e.target.value)} placeholder="T.ex. 1890"
                    className="mt-1 w-full h-10 px-3 rounded-md border border-gray-200 text-sm outline-none focus:border-primary" />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted uppercase tracking-wide">Uppskattad tid</label>
                  <select value={newCompletion} onChange={(e) => setNewCompletion(e.target.value)}
                    className="mt-1 w-full h-10 px-3 rounded-md border border-gray-200 text-sm outline-none focus:border-primary bg-white">
                    {COMPLETION_OPTIONS.map((o) => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-muted uppercase tracking-wide">Standardmeddelande (valfritt)</label>
                <input type="text" value={newNote} onChange={(e) => setNewNote(e.target.value)} placeholder="T.ex. originaldelar ingår"
                  className="mt-1 w-full h-10 px-3 rounded-md border border-gray-200 text-sm outline-none focus:border-primary" />
              </div>
              <div className="flex gap-2">
                <button onClick={addTemplate} disabled={!newService || !newPrice || saving}
                  className="flex-1 h-10 rounded-md bg-accent hover:bg-accent-light text-white font-semibold text-sm cursor-pointer disabled:opacity-40">
                  {saving ? "Sparar..." : "Spara mall"}
                </button>
                <button onClick={() => setAdding(false)} className="flex-1 h-10 rounded-md border border-gray-200 text-sm font-medium cursor-pointer hover:bg-gray-50">
                  Avbryt
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Templates list */}
        {!loaded ? (
          <div className="flex justify-center py-12"><div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" /></div>
        ) : templates.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 p-10 text-center">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#cbd5e1" strokeWidth="1" className="mx-auto mb-3"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M12 8v8M8 12h8"/></svg>
            <p className="text-sm text-muted mb-1">Inga prismallar ännu.</p>
            <p className="text-xs text-muted">Lägg till dina vanligaste tjänster med priser så kan du offerera med ett klick.</p>
          </div>
        ) : (
          <div className="space-y-2">
            {templates.map((t) => (
              <div key={t.id} className="bg-white rounded-xl border border-gray-200 p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div>
                    <div className="text-sm font-bold">{t.service_type}</div>
                    <div className="text-xs text-muted">{t.completion}{t.note ? ` — ${t.note}` : ""}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-lg font-bold text-accent">{t.price.toLocaleString("sv-SE")} kr</span>
                  <button onClick={() => deleteTemplate(t.id)} className="w-8 h-8 rounded-full hover:bg-red-50 flex items-center justify-center transition-colors cursor-pointer">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2"><path d="M3 6h18M8 6V4a1 1 0 011-1h6a1 1 0 011 1v2m3 0v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6h14"/></svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
