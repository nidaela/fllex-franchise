import { deepDive } from "../data/deepDive";

export default function DeepDiveCards() {
  return (
    <section
      aria-labelledby="deep-dive-heading"
      className="w-full px-4 md:px-6 lg:px-8 pt-12 lg:pt-16"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 sm:mb-10">
          <h2 id="deep-dive-heading" className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Deep-Dive: How it works by segment
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Implementation patterns, KPIs, and integration notes for each audience.
          </p>
        </div>

        <div className="space-y-6 md:space-y-8">
          {deepDive.map(card => (
            <section
              key={card.id}
              id={`role-${card.id}`}
              className="audience-card mx-auto w-full max-w-7xl
                         min-h-[calc(100vh-120px)]
                         grid grid-rows-[auto,1fr,auto]
                         gap-y-4 md:gap-y-6
                         px-5 sm:px-6 md:px-8 lg:px-10 py-5 md:py-6
                         rounded-2xl border border-slate-200/60 bg-white/60 shadow-sm"
            >
              {/* Header: Title + Description + Chips */}
              <header className="space-y-3 md:space-y-4 leading-snug">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-[min(320px,100%)] flex-1">
                    <h2
                      tabIndex={-1}
                      className="text-xl sm:text-2xl font-semibold text-slate-900 mb-1.5 md:mb-2"
                    >
                      {card.title}
                    </h2>
                    <p className="text-slate-600 mb-1 leading-snug md:leading-normal">
                      {card.subtitle}
                    </p>
                  </div>
                  <div className="shrink-0 self-start">
                    <span className="hidden sm:inline-flex select-none items-center rounded-full bg-lime-200/60 px-3 py-1 text-xs font-medium text-slate-800">
                      DETAILS
                    </span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 md:gap-3 items-center">
                  {card.kpis.map(k => (
                    <span
                      key={k}
                      className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700"
                    >
                      {k}
                    </span>
                  ))}
                </div>
              </header>

              {/* Main: Content in 2 columns */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-4 content-start">
                {/* Left column: Who, How GetMobi helps, Outcomes */}
                <div className="space-y-4 md:space-y-5">
                  {card.howItWorks
                    .filter((_, idx) => [0, 2, 4].includes(idx))
                    .map((row, idx) => (
                      <div key={idx} className="space-y-2">
                        <h3 className="font-semibold text-slate-800 mb-1">{row.label}:</h3>
                        <p className="text-slate-600 leading-snug md:leading-normal">{row.value}</p>
                      </div>
                    ))}
                </div>

                {/* Right column: Pain, Features */}
                <div className="space-y-4 md:space-y-5">
                  {card.howItWorks
                    .filter((_, idx) => [1, 3].includes(idx))
                    .map((row, idx) => (
                      <div key={idx} className="space-y-2">
                        <h3 className="font-semibold text-slate-800 mb-1">{row.label}:</h3>
                        <p className="text-slate-600 leading-snug md:leading-normal">{row.value}</p>
                      </div>
                    ))}
                </div>

                {/* Implementation notes - full width */}
                <div className="lg:col-span-2 rounded-xl border border-slate-200 bg-white/60 p-4 md:p-5">
                  <span className="block text-sm font-semibold text-slate-800 mb-1">
                    Implementation notes:
                  </span>
                  <p className="text-slate-700 leading-snug md:leading-normal">{card.implNotes}</p>
                </div>
              </div>

              {/* Footer: Panels + CTAs */}
              <footer className="space-y-4 md:space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
                  {card.panels.map((p, i) => (
                    <div
                      key={i}
                      className="h-full rounded-xl border border-slate-200/60 bg-white/70 p-4 md:p-5 flex flex-col gap-2"
                    >
                      <h4 className="text-slate-900 font-semibold">{p.title}</h4>
                      <p className="text-slate-700 leading-snug md:leading-normal">{p.text}</p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href="/lead-form"
                    className="inline-flex items-center rounded-xl bg-[#B0CD01] text-black px-4 py-2 text-sm font-medium hover:bg-[#9BB300] active:bg-[#9BB300] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#B0CD01]/30 focus-visible:ring-offset-2 focus-visible:ring-offset-white shadow-[0_1px_0_rgba(0,0,0,0.04)]"
                  >
                    Book a demo
                  </a>
                  <a
                    href="/download/one-pager.pdf"
                    className="inline-flex items-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-50"
                  >
                    Download 1-pager
                  </a>
                </div>
              </footer>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
