"use client";

import { useState, useRef } from "react";
import { TrustpilotStars, TrustpilotLogo } from "./BrandLogos";

export default function Hero() {
  const [regNr, setRegNr] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = () => {
    if (!regNr.trim()) { inputRef.current?.focus(); return; }
    window.location.href = `/skapa?reg=${encodeURIComponent(regNr.trim())}`;
  };

  return (
    <section id="hero" className="relative bg-dark overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage: "url(https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=1400&q=80)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-dark via-dark/98 to-primary/5" />

      <div className="relative mx-auto max-w-6xl px-5 pt-28 pb-16 md:pt-40 md:pb-28">
        <div className="max-w-lg">
          <h1 className="text-[30px] md:text-[46px] md:leading-[1.1] font-extrabold text-white tracking-tight">
            Jämför bilverkstäder.
            <br />
            <span className="text-accent">Spara upp till 60%.</span>
          </h1>
          <p className="mt-5 text-[15px] text-gray-400 leading-relaxed max-w-md">
            Ange ditt registreringsnummer och få bindande offerter från verifierade verkstäder nära dig.
          </p>

          {/* Registration plate search */}
          <div className="mt-8 max-w-md">
            <div className="flex gap-2">
              {/* Swedish plate style input */}
              <div className="flex-1 flex items-center bg-white rounded-lg overflow-hidden shadow-lg border-2 border-white focus-within:border-accent">
                {/* Blue EU stripe */}
                <div className="w-10 h-12 bg-[#003DA5] flex flex-col items-center justify-center flex-shrink-0 gap-1">
                  <svg width="16" height="16" viewBox="0 0 20 20">
                    <polygon points="10,2.2 10.5,3.1 11.3,3.1 10.6,3.7 10.8,4.6 10,4 9.2,4.6 9.4,3.7 8.7,3.1 9.5,3.1" fill="#FFD700"/>
                    <polygon points="13.3,3.2 13.8,4.1 14.6,4.1 13.9,4.7 14.1,5.6 13.3,5 12.5,5.6 12.7,4.7 12,4.1 12.8,4.1" fill="#FFD700"/>
                    <polygon points="15.6,5.6 16.1,6.5 16.9,6.5 16.2,7.1 16.4,8 15.6,7.4 14.8,8 15,7.1 14.3,6.5 15.1,6.5" fill="#FFD700"/>
                    <polygon points="16.5,8.7 17,9.6 17.8,9.6 17.1,10.2 17.3,11.1 16.5,10.5 15.7,11.1 15.9,10.2 15.2,9.6 16,9.6" fill="#FFD700"/>
                    <polygon points="15.6,11.9 16.1,12.8 16.9,12.8 16.2,13.4 16.4,14.3 15.6,13.7 14.8,14.3 15,13.4 14.3,12.8 15.1,12.8" fill="#FFD700"/>
                    <polygon points="13.3,14.3 13.8,15.2 14.6,15.2 13.9,15.8 14.1,16.7 13.3,16.1 12.5,16.7 12.7,15.8 12,15.2 12.8,15.2" fill="#FFD700"/>
                    <polygon points="10,15.3 10.5,16.2 11.3,16.2 10.6,16.8 10.8,17.7 10,17.1 9.2,17.7 9.4,16.8 8.7,16.2 9.5,16.2" fill="#FFD700"/>
                    <polygon points="6.7,14.3 7.2,15.2 8,15.2 7.3,15.8 7.5,16.7 6.7,16.1 5.9,16.7 6.1,15.8 5.4,15.2 6.2,15.2" fill="#FFD700"/>
                    <polygon points="4.4,11.9 4.9,12.8 5.7,12.8 5,13.4 5.2,14.3 4.4,13.7 3.6,14.3 3.8,13.4 3.1,12.8 3.9,12.8" fill="#FFD700"/>
                    <polygon points="3.5,8.7 4,9.6 4.8,9.6 4.1,10.2 4.3,11.1 3.5,10.5 2.7,11.1 2.9,10.2 2.2,9.6 3,9.6" fill="#FFD700"/>
                    <polygon points="4.4,5.6 4.9,6.5 5.7,6.5 5,7.1 5.2,8 4.4,7.4 3.6,8 3.8,7.1 3.1,6.5 3.9,6.5" fill="#FFD700"/>
                    <polygon points="6.7,3.2 7.2,4.1 8,4.1 7.3,4.7 7.5,5.6 6.7,5 5.9,5.6 6.1,4.7 5.4,4.1 6.2,4.1" fill="#FFD700"/>
                  </svg>
                  <span className="text-[10px] font-bold text-white leading-none">S</span>
                </div>
                <input
                  ref={inputRef}
                  type="text"
                  value={regNr}
                  onChange={(e) => setRegNr(e.target.value.toUpperCase().replace(/[^A-Z0-9 ]/g, "").slice(0, 7))}
                  onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                  placeholder="ABC 123"
                  className="flex-1 h-12 px-3 text-base font-bold tracking-widest text-foreground placeholder:text-gray-300 placeholder:font-medium placeholder:tracking-wider outline-none bg-transparent"
                />
              </div>
              <button
                onClick={handleSubmit}
                className="h-12 px-6 rounded-lg bg-accent hover:bg-accent-light text-white font-bold text-sm transition-colors whitespace-nowrap cursor-pointer shadow-lg"
              >
                Sök
              </button>
            </div>
            <p className="mt-3 text-[12px] text-gray-500">Gratis, bindande fastpris, ingen förpliktelse.</p>
            <div className="mt-2 flex gap-4">
              <a href="/prisuppskattning" className="text-[12px] text-gray-400 hover:text-accent transition-colors">Prisuppskattning &rarr;</a>
              <a href="/vardera-bil" className="text-[12px] text-gray-400 hover:text-accent transition-colors">Värdera din bil &rarr;</a>
            </div>
          </div>

          {/* Trust badges */}
          <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2">
            <span className="flex items-center gap-2 text-[13px] text-white/80">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>
              Bindande fastpris
            </span>
            <span className="flex items-center gap-2 text-[13px] text-white/80">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
              3 års garanti
            </span>
            <span className="flex items-center gap-2 text-[13px] text-white/80">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
              2 400+ verkstäder
            </span>
          </div>
        </div>

        {/* Bottom: Trustpilot + stats */}
        <div className="mt-14 pt-8 border-t border-white/8 flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-14">
          <a href="#omdomen" className="flex items-center gap-2.5">
            <TrustpilotStars />
            <div className="leading-tight">
              <div className="text-[13px] text-white font-medium">
                4.8 av 5 <span className="text-gray-500 font-normal">— 12 400+ omdömen</span>
              </div>
              <TrustpilotLogo />
            </div>
          </a>
          <div className="flex gap-10">
            {[{ v: "2 400+", l: "Verkstäder" }, { v: "150k+", l: "Kunder" }, { v: "~60%", l: "Snittbesparing" }].map((s) => (
              <div key={s.l}>
                <div className="text-lg font-bold text-white">{s.v}</div>
                <div className="text-[11px] text-gray-500">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
