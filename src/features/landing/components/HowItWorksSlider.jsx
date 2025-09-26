import React, { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";

const slides = [
  {
    title: "Define Your Needs",
    body: "Choose your preferred brands and device models. Set the specifications and quantities that align with your business goals.",
  },
  {
    title: "Customize Your Device Management",
    body: "Select the device lock solutions that best meet your operational requirements.",
  },
  {
    title: "Register Devices",
    body: "Put device's codes in our platform to ensure seamless and zero touch activation in our system.",
  },
  {
    title: "Receive Confirmation",
    body: "Once your devices are approved by our software, you'll receive confirmation.",
  },
  {
    title: "Launch in One Week",
    body: "Within a week, your devices are fully operational, enabling you to launch and scale according to your business plan.",
  },
];

export default function HowItWorksSlider() {
  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const [emblaRef, embla] = useEmblaCarousel({
    align: "start",
    loop: false,
    dragFree: false,
    skipSnaps: false,
    duration: prefersReduced ? 10 : 20,
  });

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState([]);

  const onSelect = useCallback(() => {
    if (!embla) return;
    setSelectedIndex(embla.selectedScrollSnap());
  }, [embla]);

  useEffect(() => {
    if (!embla) return;
    setScrollSnaps(embla.scrollSnapList());
    embla.on("select", onSelect);
    onSelect();
  }, [embla, onSelect]);

  const scrollTo = useCallback(index => embla && embla.scrollTo(index), [embla]);
  const scrollPrev = useCallback(() => embla && embla.scrollPrev(), [embla]);
  const scrollNext = useCallback(() => embla && embla.scrollNext(), [embla]);

  // Keyboard support for arrows + Home/End
  useEffect(() => {
    const handler = e => {
      if (!embla) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        scrollNext();
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        scrollPrev();
      }
      if (e.key === "Home") {
        e.preventDefault();
        scrollTo(0);
      }
      if (e.key === "End") {
        e.preventDefault();
        scrollTo(scrollSnaps.length - 1);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [embla, scrollNext, scrollPrev, scrollTo, scrollSnaps.length]);

  return (
    <section role="region" aria-label="How it works slider" className="w-full max-w-7xl mx-auto">
      {/* Viewport */}
      <div className="relative">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-4 md:gap-6 lg:gap-8">
            {slides.map((s, idx) => (
              <article
                key={idx}
                className="
                  min-w-0 shrink-0 grow-0
                  w-[90%] sm:w-[70%] md:w-[48%] lg:w-[31%]
                  rounded-2xl border border-slate-200/70 bg-white
                  shadow-sm hover:shadow-md transition
                  p-6 md:p-7 lg:p-8
                "
                aria-label={`${idx + 1} of ${slides.length}: ${s.title}`}
              >
                <h3 className="text-xl md:text-2xl font-semibold text-slate-900 mb-3">{s.title}</h3>
                <p className="text-slate-600 leading-relaxed">{s.body}</p>
              </article>
            ))}
          </div>
        </div>

        {/* Prev / Next */}
        <div className="mt-5 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={scrollPrev}
            aria-label="Previous"
            className="h-10 w-10 md:h-11 md:w-11 rounded-full bg-white hover:bg-slate-50 ring-1 ring-slate-200/80 shadow-sm grid place-items-center focus:outline-none focus:ring-2 focus:ring-slate-300"
          >
            <span aria-hidden="true" className="inline-block -translate-x-[1px]">
              &larr;
            </span>
          </button>

          <div className="flex items-center gap-2" role="tablist" aria-label="Slides">
            {scrollSnaps.map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-label={`Go to slide ${i + 1}`}
                aria-current={selectedIndex === i ? "true" : "false"}
                onClick={() => scrollTo(i)}
                className={`
                  h-2.5 w-2.5 rounded-full focus:outline-none focus:ring-2 focus:ring-slate-300
                  ${selectedIndex === i ? "bg-slate-900" : "bg-slate-300 hover:bg-slate-400"}
                `}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={scrollNext}
            aria-label="Next"
            className="h-10 w-10 md:h-11 md:w-11 rounded-full bg-white hover:bg-slate-50 ring-1 ring-slate-200/80 shadow-sm grid place-items-center focus:outline-none focus:ring-2 focus:ring-slate-300"
          >
            <span aria-hidden="true" className="inline-block translate-x-[1px]">
              &rarr;
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
