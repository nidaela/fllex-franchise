import { useState } from "react";

const FAQ_ITEMS = [
  {
    q: "Which brands do you support?",
    a: "We support all brands you can imagine including: iPhone, Samsung, OPPO, VIVO, Redmi, RealMI, Infinix, Xiaomi and many, many others",
  },
  {
    q: "How does zero-touch enrollment feature work?",
    a: "Our zero-touch solution allows you to finance devices even remotely, there is no need to open the box ever again, sell device fully remotely using our UI or API",
  },
  {
    q: "Can solutions be customized for my business needs?",
    a: "Yes, we have features that can be customized right for your business",
  },
  {
    q: "What internet connection should be on the device so that it'll be enrolled?",
    a: 'With the weakest possible connection "Edge" device still will be enrolled',
  },
  {
    q: "How efficient is your solution?",
    a: "We can decrease the device loss metrics by more than 10%. Moreover, the recovery rate gets increased by more than 40%",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(null);

  const toggle = idx => {
    console.log("Toggling FAQ item:", idx, "Current open:", open);
    setOpen(prev => (prev === idx ? null : idx));
  };

  return (
    <section aria-labelledby="faq-title" className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
      <h2
        id="faq-title"
        className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl mb-8"
      >
        Frequently Asked Questions
      </h2>

      <ul className="space-y-4">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = open === idx;
          const triggerId = `faq-trigger-${idx}`;
          const panelId = `faq-panel-${idx}`;

          console.log(`FAQ ${idx}: isOpen=${isOpen}, open state=${open}`);

          return (
            <li key={idx} className="rounded-2xl border border-slate-200 bg-white shadow-sm">
              <button
                id={triggerId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(idx)}
                className="w-full flex items-center justify-between gap-4 px-5 py-5 text-left hover:bg-slate-50 transition-colors"
              >
                <span className="text-base sm:text-lg font-semibold text-slate-900">{item.q}</span>
                <span
                  aria-hidden="true"
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 text-slate-600 transition-transform ${isOpen ? "rotate-45" : ""}`}
                  title={isOpen ? "Collapse" : "Expand"}
                >
                  +
                </span>
              </button>

              {isOpen && (
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  className="px-5 pb-5 -mt-2 text-slate-700 text-base leading-relaxed transition-all duration-200"
                >
                  {item.a}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
