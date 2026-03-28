"use client";

import { useState, useEffect } from "react";
import { MekkaWordmark } from "./MekkaLogo";
import { useAuth } from "./AuthProvider";

const customerLinks = [
  { label: "Tjänster", href: "/#tjanster" },
  { label: "Hur det fungerar", href: "/#hur-det-fungerar" },
  { label: "Omdömen", href: "/#omdomen" },
  { label: "För verkstäder", href: "/for-verkstader" },
];

const workshopLinks = [
  { label: "Dashboard", href: "/verkstad/dashboard" },
  { label: "Prismallar", href: "/verkstad/mallar" },
  { label: "Meddelanden", href: "/meddelanden" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { profile, workshop, loading } = useAuth();

  const loggedIn = !!profile;
  const isWorkshop = !!workshop;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const accountHref = isWorkshop ? "/mina-sidor" : loggedIn ? "/mina-sidor" : "/logga-in";
  const accountLabel = isWorkshop ? "Mitt konto" : loggedIn ? "Mina sidor" : "Logga in";
  const navItems = isWorkshop ? workshopLinks : customerLinks;

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-white shadow-[0_1px_3px_rgba(0,0,0,0.08)] border-b border-gray-100" : "bg-dark"}`}>
        <div className="mx-auto max-w-6xl px-5 h-[60px] flex items-center justify-between">
          <a href="/" className="flex items-center">
            <MekkaWordmark className={`text-xl ${scrolled ? "text-foreground" : "text-white"}`} />
          </a>

          <div className="hidden md:flex items-center gap-7">
            {navItems.map((l) => (
              <a key={l.href} href={l.href} className={`text-[13px] transition-colors ${scrolled ? "text-gray-500 hover:text-foreground" : "text-gray-400 hover:text-white"}`}>{l.label}</a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            {!loading && (
              <a href={accountHref} className={`text-[13px] transition-colors ${scrolled ? "text-gray-500 hover:text-foreground" : "text-gray-400 hover:text-white"}`}>{accountLabel}</a>
            )}
            <a href="/skapa" className="text-[13px] font-medium text-white bg-accent hover:bg-accent-light px-4 py-2 rounded-md transition-colors">
              Få offerter
            </a>
          </div>

          <button onClick={() => setOpen(!open)} className="md:hidden w-9 h-9 flex items-center justify-center" aria-label="Meny">
            {open ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={scrolled ? "#111827" : "#fff"} strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={scrolled ? "#111827" : "#fff"} strokeWidth="2"><line x1="4" y1="7" x2="20" y2="7" /><line x1="4" y1="12" x2="20" y2="12" /><line x1="4" y1="17" x2="20" y2="17" /></svg>
            )}
          </button>
        </div>
      </nav>

      {open && (
        <div className="fixed inset-0 z-40 bg-white pt-[72px] px-5 md:hidden">
          <div className="flex flex-col">
            {navItems.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-3.5 text-[15px] font-medium text-foreground border-b border-gray-100">{l.label}</a>
            ))}
            <div className="mt-5 flex flex-col gap-3">
              <a href="/skapa" onClick={() => setOpen(false)} className="text-center text-sm font-medium text-white bg-accent py-3 rounded-md">Få offerter</a>
              {!loading && (
                <a href={accountHref} onClick={() => setOpen(false)} className="text-center text-sm text-muted py-2">{accountLabel}</a>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
