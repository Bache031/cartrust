"use client";

import { useState, useEffect, useRef } from "react";

function formatNumber(n: number): string {
  return n.toLocaleString("sv-SE");
}

export default function SavingsCounter() {
  const [total, setTotal] = useState(14_200_000);
  const prevTotal = useRef(total);
  const [displayTotal, setDisplayTotal] = useState(total);

  // Increment by random 50-200 every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setTotal((prev) => {
        const increment = Math.floor(Math.random() * 151) + 50;
        return prev + increment;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Animate the number counting up smoothly
  useEffect(() => {
    const start = prevTotal.current;
    const end = total;
    const duration = 800;
    const startTime = performance.now();

    function animate(currentTime: number) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayTotal(Math.round(start + (end - start) * eased));
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    }

    requestAnimationFrame(animate);
    prevTotal.current = end;
  }, [total]);

  return (
    <section className="py-20 md:py-24 bg-dark">
      <div className="mx-auto max-w-6xl px-5 text-center">
        <p className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-4">
          Våra kunder har sparat totalt
        </p>
        <div className="text-5xl md:text-7xl font-extrabold text-accent tabular-nums">
          {formatNumber(displayTotal)} kr
        </div>
        <p className="mt-3 text-sm text-gray-500">sedan 2026</p>
        <div className="mt-8 inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-5 py-2.5">
          <svg className="w-5 h-5 text-success flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
          <span className="text-sm text-white">
            Genomsnittlig besparing: <strong className="text-accent">2 847 kr</strong> per bokning
          </span>
        </div>
      </div>
    </section>
  );
}
