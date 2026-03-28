export function MekkaIcon({ size = 28, light = false }: { size?: number; light?: boolean }) {
  // Kept for backwards compatibility but not used in navbar anymore
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <rect width="32" height="32" rx="7" fill={light ? "rgba(255,255,255,0.15)" : "#2563eb"} />
      <path d="M16 6L8 10v7c0 5.5 3.5 10.5 8 12 4.5-1.5 8-6.5 8-12v-7L16 6z" fill="none" stroke={light ? "white" : "white"} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13 13.5l2 2 4-4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function MekkaWordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`font-extrabold tracking-tight ${className}`}>
      Car<span className="text-primary">Trust</span>
    </span>
  );
}
