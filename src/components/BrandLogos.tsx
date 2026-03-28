export function TrustpilotStars({ count = 5 }: { count?: number }) {
  return (
    <div className="flex gap-[2px]">
      {[...Array(count)].map((_, i) => (
        <div key={i} className="w-[20px] h-[20px] bg-[#00B67A] flex items-center justify-center">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="white">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        </div>
      ))}
    </div>
  );
}

export function TrustpilotLogo() {
  return (
    <span className="inline-flex items-center gap-1">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="#00B67A">
        <path d="M17.227 16.67l2.19 6.742-7.413-5.388 5.223-1.354zM24 9.31h-9.165L12.005.589l-2.84 8.723L0 9.3l7.422 5.397-2.84 8.714 7.422-5.388 4.583-3.326L24 9.311z"/>
      </svg>
      <span className="text-[12px] font-semibold text-[#00B67A]">Trustpilot</span>
    </span>
  );
}
