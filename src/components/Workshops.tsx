/* eslint-disable @next/next/no-img-element */

const chains = [
  { name: "Mekonomen", src: "/logos/mekonomen.svg" },
  { name: "OKQ8", src: "/logos/okq8.svg" },
  { name: "Autoexperten", src: "/logos/autoexperten.svg" },
  { name: "Euromaster", src: "/logos/euromaster.svg" },
];

const payments = [
  { name: "Klarna", src: "/logos/klarna.svg" },
  { name: "Swish", src: "/logos/swish.svg" },
  { name: "Visa", src: "/logos/visa.svg" },
  { name: "Mastercard", src: "/logos/mastercard.svg" },
];

export default function Workshops() {
  return (
    <section id="for-verkstader" className="py-20 md:py-24 bg-gray-50">
      <div className="mx-auto max-w-6xl px-5">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground">
            2 400+ verkstäder
          </h2>
          <p className="mt-3 text-base text-muted">
            Fristående verkstäder och stora kedjor — alla kvalitetskontrollerade.
          </p>
        </div>

        {/* Workshop logos — single row, evenly spaced */}
        <div className="flex items-center justify-center gap-6 md:gap-10">
          {chains.map((c) => (
            <div
              key={c.name}
              className="flex items-center justify-center h-14 w-28 md:w-36 rounded-lg border border-gray-200 bg-white px-4"
            >
              <img
                src={c.src}
                alt={c.name}
                className="h-full w-full object-contain p-2"
              />
            </div>
          ))}
          <span className="text-sm font-medium text-muted whitespace-nowrap">
            och 2 396 fler...
          </span>
        </div>

        {/* Payment logos — smaller, more subtle */}
        <div className="mt-10 flex items-center justify-center gap-4">
          <span className="text-[10px] text-gray-400 uppercase tracking-wider font-medium">
            Betala med
          </span>
          <div className="flex items-center gap-4">
            {payments.map((p) => (
              <img
                key={p.name}
                src={p.src}
                alt={p.name}
                className="h-5 w-auto object-contain opacity-50"
              />
            ))}
          </div>
        </div>

        {/* CTA link */}
        <div className="mt-8 text-center">
          <a
            href="/for-verkstader"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-dark transition-colors"
          >
            Anslut din verkstad
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
