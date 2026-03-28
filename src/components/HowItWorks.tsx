/* eslint-disable @next/next/no-img-element */

const steps = [
  {
    n: "1",
    title: "Ange regnr",
    desc: "Skriv in ditt registreringsnummer. Vi hämtar bilens uppgifter automatiskt.",
  },
  {
    n: "2",
    title: "Jämför offerter",
    desc: "Få bindande fastpriser från verifierade verkstäder nära dig.",
  },
  {
    n: "3",
    title: "Boka & följ",
    desc: "Boka direkt, följ reparationen i realtid och betala i appen.",
  },
];

export default function HowItWorks() {
  return (
    <section id="hur-det-fungerar" className="py-20 md:py-24 bg-gray-50">
      <div className="mx-auto max-w-6xl px-5">
        <div className="md:flex md:items-center md:gap-16 lg:gap-20">
          {/* Image */}
          <div className="hidden md:block md:w-5/12 flex-shrink-0">
            <img
              src="https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?w=600&h=500&fit=crop&q=80"
              alt="Mekaniker jobbar under bil"
              className="rounded-2xl object-cover w-full h-[380px] shadow-lg shadow-gray-300/40"
            />
          </div>

          {/* Steps */}
          <div className="flex-1">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">
              Så fungerar det
            </h2>
            <p className="mt-2 text-base text-muted">
              Från sökning till färdig reparation — tre enkla steg.
            </p>

            <div className="mt-10 relative">
              {/* Connecting line */}
              <div className="absolute left-[23px] top-[48px] bottom-[48px] w-px bg-gray-200 hidden md:block" />

              <div className="space-y-8">
                {steps.map((s, i) => (
                  <div key={s.n} className="flex gap-5 relative">
                    {/* Number circle */}
                    <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center text-lg font-bold flex-shrink-0 shadow-md shadow-primary/20 relative z-10">
                      {s.n}
                    </div>
                    <div className="pt-1">
                      <h3 className="text-base font-semibold text-foreground">
                        {s.title}
                      </h3>
                      <p className="mt-1 text-sm text-muted leading-relaxed max-w-sm">
                        {s.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <a
              href="/skapa"
              className="inline-block mt-10 px-7 py-3 rounded-lg bg-accent hover:bg-accent-light text-white font-semibold text-sm transition-colors shadow-md shadow-accent/20"
            >
              Kom igång
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
