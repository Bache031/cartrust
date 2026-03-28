"use client";

import { useState, useEffect } from "react";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("cartrust_cookies");
    if (!saved) setVisible(true);
  }, []);

  function accept(value: string) {
    localStorage.setItem("cartrust_cookies", value);
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-lg">
      <div className="mx-auto max-w-4xl px-5 py-4 flex flex-col sm:flex-row items-center gap-4">
        <p className="text-sm text-foreground flex-1">
          Vi använder cookies för att förbättra din upplevelse.{" "}
          <a href="/cookies" className="text-primary hover:underline">
            Läs mer
          </a>
        </p>
        <div className="flex items-center gap-3">
          <button
            onClick={() => accept("necessary")}
            className="text-sm font-medium px-4 py-2 rounded-md border border-gray-200 text-foreground hover:bg-gray-50 transition-colors cursor-pointer"
          >
            Bara nödvändiga
          </button>
          <button
            onClick={() => accept("all")}
            className="text-sm font-medium px-4 py-2 rounded-md bg-accent hover:bg-accent-light text-white transition-colors cursor-pointer"
          >
            Godkänn alla
          </button>
        </div>
      </div>
    </div>
  );
}
