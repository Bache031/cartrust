"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { MekkaWordmark } from "@/components/MekkaLogo";

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <LoginContent />
    </Suspense>
  );
}

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const supabase = createClient();
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (signInError) {
        setError("Fel e-post eller lösenord");
        setSubmitting(false);
        return;
      }

      router.push(redirect || "/mina-sidor");
    } catch {
      setError("Något gick fel, försök igen");
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="mx-auto max-w-6xl px-5 h-14 flex items-center">
          <a href="/" className="flex items-center">
            <MekkaWordmark className="text-[15px] text-foreground" />
          </a>
        </div>
      </header>

      <div className="flex-1 flex items-center justify-center px-5 py-12">
        <div className="w-full max-w-sm">
          <div className="bg-white rounded-lg border border-gray-200 p-7">
            <h1 className="text-xl font-bold text-foreground text-center mb-6">Logga in på CarTrust</h1>

            {error && (
              <div className="mb-4 px-3 py-2 rounded-md bg-red-50 border border-red-200 text-sm text-red-700">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="email" className="text-xs font-medium text-muted uppercase tracking-wide">E-postadress</label>
                <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                  placeholder="din@email.se"
                  className="mt-1 w-full h-10 px-3 border border-gray-200 rounded-md text-sm outline-none focus:border-primary" />
              </div>

              <div>
                <label htmlFor="password" className="text-xs font-medium text-muted uppercase tracking-wide">Lösenord</label>
                <input id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
                  placeholder="Ditt lösenord"
                  className="mt-1 w-full h-10 px-3 border border-gray-200 rounded-md text-sm outline-none focus:border-primary" />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full h-10 bg-accent hover:bg-accent-light text-white font-semibold text-sm rounded-md transition-colors cursor-pointer disabled:opacity-60"
              >
                {submitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Loggar in...
                  </span>
                ) : (
                  "Logga in"
                )}
              </button>
            </form>

            <div className="mt-4 text-center">
              <a href="/glomt-losenord" className="text-xs text-primary hover:underline">Glömt lösenord?</a>
            </div>

            <div className="flex items-center gap-3 my-5">
              <div className="flex-1 h-px bg-gray-200" />
              <span className="text-[11px] text-muted">eller</span>
              <div className="flex-1 h-px bg-gray-200" />
            </div>

            <a href="/skapa-konto" className="block w-full text-center h-10 leading-10 border border-gray-200 rounded-md text-sm font-medium text-foreground hover:bg-gray-50 transition-colors">
              Skapa kundkonto
            </a>

            <a href="/registrera-verkstad" className="block w-full text-center h-10 leading-10 border border-gray-200 rounded-md text-sm font-medium text-foreground hover:bg-gray-50 transition-colors mt-2">
              Registrera verkstad
            </a>
          </div>

          <p className="mt-4 text-center text-[11px] text-muted">
            Genom att logga in godkänner du våra <a href="/villkor" className="text-primary hover:underline">användarvillkor</a>.
          </p>
        </div>
      </div>
    </div>
  );
}
