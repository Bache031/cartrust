"use client";

import { useState } from "react";
import { MekkaWordmark } from "@/components/MekkaLogo";

export default function GlomtLosenordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (email.includes("@")) setSent(true);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="mx-auto max-w-6xl px-5 h-14 flex items-center">
          <a href="/" className="flex items-center">
            <MekkaWordmark className="text-[15px] text-foreground" />
          </a>
        </div>
      </header>

      <div className="flex justify-center px-5 py-12">
        <div className="w-full max-w-sm">
          <div className="bg-white rounded-lg border border-gray-200 p-7">
            {sent ? (
              <div className="text-center">
                <div className="mx-auto w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2"><polyline points="20 6 9 17 4 12" /></svg>
                </div>
                <h1 className="text-lg font-bold mb-2">Kolla din e-post</h1>
                <p className="text-sm text-muted">Vi har skickat en återställningslänk till <span className="font-medium text-foreground">{email}</span>.</p>
                <a href="/logga-in" className="inline-block mt-6 text-sm text-primary hover:underline">Tillbaka till inloggning</a>
              </div>
            ) : (
              <>
                <h1 className="text-lg font-bold text-center mb-1">Glömt lösenord?</h1>
                <p className="text-sm text-muted text-center mb-6">Ange din e-postadress så skickar vi en återställningslänk.</p>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="email" className="text-xs font-medium text-muted uppercase tracking-wide">E-postadress</label>
                    <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="din@email.se"
                      className="mt-1 w-full h-10 px-3 border border-gray-200 rounded-md text-sm outline-none focus:border-primary" />
                  </div>
                  <button type="submit" className="w-full h-10 bg-primary hover:bg-primary-dark text-white font-semibold text-sm rounded-md transition-colors cursor-pointer">
                    Skicka återställningslänk
                  </button>
                </form>
                <div className="mt-4 text-center">
                  <a href="/logga-in" className="text-xs text-muted hover:text-foreground transition-colors">Tillbaka till inloggning</a>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
