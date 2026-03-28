"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { MekkaWordmark } from "@/components/MekkaLogo";

export default function SkapaKontoPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", confirmPassword: "", marketing: false, terms: false });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function set(key: string, value: string | boolean) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: "" }));
    setServerError("");
  }

  function validate() {
    const e: Record<string, string> = {};
    if (!form.name || form.name.length < 2) e.name = "Ange ditt för- och efternamn";
    if (!form.email || !form.email.includes("@")) e.email = "Ange en giltig e-postadress";
    if (!form.phone || form.phone.length < 8) e.phone = "Ange ett giltigt telefonnummer";
    if (!form.password || form.password.length < 8) e.password = "Lösenordet måste vara minst 8 tecken";
    if (form.password !== form.confirmPassword) e.confirmPassword = "Lösenorden matchar inte";
    if (!form.terms) e.terms = "Du måste godkänna användarvillkoren";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setServerError("");

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          password: form.password,
          role: "customer",
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        if (res.status === 409) {
          setServerError("E-postadressen är redan registrerad");
        } else {
          setServerError(data.error || "Något gick fel, försök igen");
        }
        setSubmitting(false);
        return;
      }

      const supabase = createClient();
      await supabase.auth.signInWithPassword({ email: form.email, password: form.password });
      router.push("/mina-sidor");
    } catch {
      setServerError("Något gick fel, försök igen");
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="mx-auto max-w-6xl px-5 h-14 flex items-center justify-between">
          <a href="/" className="flex items-center">
            <MekkaWordmark className="text-[15px] text-foreground" />
          </a>
          <a href="/logga-in" className="text-xs text-muted hover:text-foreground transition-colors">Har redan konto? Logga in</a>
        </div>
      </header>

      <div className="flex justify-center px-5 py-10">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-lg border border-gray-200 p-7">
            <h1 className="text-xl font-bold text-center mb-1">Skapa konto</h1>
            <p className="text-sm text-muted text-center mb-6">Gratis och tar under 30 sekunder.</p>

            {serverError && (
              <div className="mb-4 px-3 py-2 rounded-md bg-red-50 border border-red-200 text-sm text-red-700">
                {serverError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="text-xs font-medium text-muted uppercase tracking-wide">För- och efternamn</label>
                <input id="name" type="text" value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="Anna Andersson"
                  className={`mt-1 w-full h-10 px-3 rounded-md border text-sm outline-none ${errors.name ? "border-red-400" : "border-gray-200 focus:border-primary"}`} />
                {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="email" className="text-xs font-medium text-muted uppercase tracking-wide">E-postadress</label>
                <input id="email" type="email" value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="anna@email.se"
                  className={`mt-1 w-full h-10 px-3 rounded-md border text-sm outline-none ${errors.email ? "border-red-400" : "border-gray-200 focus:border-primary"}`} />
                {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="phone" className="text-xs font-medium text-muted uppercase tracking-wide">Mobiltelefon</label>
                <input id="phone" type="tel" value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder="07X-XXX XX XX"
                  className={`mt-1 w-full h-10 px-3 rounded-md border text-sm outline-none ${errors.phone ? "border-red-400" : "border-gray-200 focus:border-primary"}`} />
                {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone}</p>}
              </div>

              <div>
                <label htmlFor="password" className="text-xs font-medium text-muted uppercase tracking-wide">Lösenord (minst 8 tecken)</label>
                <input id="password" type="password" value={form.password} onChange={(e) => set("password", e.target.value)} placeholder="Välj ett lösenord"
                  className={`mt-1 w-full h-10 px-3 rounded-md border text-sm outline-none ${errors.password ? "border-red-400" : "border-gray-200 focus:border-primary"}`} />
                {errors.password && <p className="mt-1 text-xs text-red-500">{errors.password}</p>}
              </div>

              <div>
                <label htmlFor="confirmPassword" className="text-xs font-medium text-muted uppercase tracking-wide">Bekräfta lösenord</label>
                <input id="confirmPassword" type="password" value={form.confirmPassword} onChange={(e) => set("confirmPassword", e.target.value)} placeholder="Upprepa lösenordet"
                  className={`mt-1 w-full h-10 px-3 rounded-md border text-sm outline-none ${errors.confirmPassword ? "border-red-400" : "border-gray-200 focus:border-primary"}`} />
                {errors.confirmPassword && <p className="mt-1 text-xs text-red-500">{errors.confirmPassword}</p>}
              </div>

              <label className="flex items-start gap-2.5 cursor-pointer">
                <input type="checkbox" checked={form.marketing} onChange={(e) => set("marketing", e.target.checked)} className="w-4 h-4 accent-primary mt-0.5" />
                <span className="text-xs text-muted leading-relaxed">
                  Jag vill ta emot erbjudanden och tips via e-post och SMS. Du kan avregistrera dig när som helst under &quot;Min profil&quot;.
                </span>
              </label>

              <label className="flex items-start gap-2.5 cursor-pointer">
                <input type="checkbox" checked={form.terms} onChange={(e) => set("terms", e.target.checked)} className="w-4 h-4 accent-primary mt-0.5" />
                <span className="text-xs text-muted leading-relaxed">
                  Jag godkänner CarTrusts <a href="/villkor" className="text-primary hover:underline">användarvillkor</a> och bekräftar att jag har läst <a href="/integritetspolicy" className="text-primary hover:underline">integritetspolicyn</a> (GDPR).
                </span>
              </label>
              {errors.terms && <p className="text-xs text-red-500 -mt-2">{errors.terms}</p>}

              <button type="submit" disabled={submitting}
                className="w-full h-11 bg-accent hover:bg-accent-light text-white font-semibold text-sm rounded-md transition-colors cursor-pointer disabled:opacity-60">
                {submitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Skapar konto...
                  </span>
                ) : "Skapa konto"}
              </button>
            </form>
          </div>

          <p className="mt-4 text-center text-[11px] text-muted">
            Dina uppgifter skyddas enligt GDPR. Vi delar aldrig dina uppgifter med tredje part utan ditt samtycke.
          </p>
        </div>
      </div>
    </div>
  );
}
