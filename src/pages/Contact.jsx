import React from "react";
import Container from "@/components/ui/Container";
import Card from "@/components/ui/Card";

const Chip = ({ children }) => (
  <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
    {children}
  </span>
);

const PrimaryBtn = ({ children, href = "#contact-form" }) => (
  <a
    href={href}
    className="inline-flex items-center rounded-xl bg-[#B0CD01] text-black px-4 py-2 text-sm font-semibold hover:bg-[#9BB300] active:bg-[#9BB300] focus-visible:ring-4 focus-visible:ring-[#B0CD01]/30 focus-visible:ring-offset-2 focus-visible:ring-offset-white shadow-[0_1px_0_rgba(0,0,0,0.04)]"
  >
    {children}
  </a>
);

const GhostBtn = ({ children, href = "#" }) => (
  <a
    href={href}
    className="inline-flex items-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold"
  >
    {children}
  </a>
);

export default function Contact() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* HERO */}
      <section className="pt-10 pb-6">
        <Container>
          <div className="grid gap-6 md:grid-cols-[1.3fr_.9fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 text-slate-600 px-3 py-1 text-xs font-medium">
                GetMobi
              </span>
              <h1 className="mt-4 text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900">
                Get in touch
              </h1>
              <p className="mt-3 text-slate-600">
                We help banks, retailers, distributors and MFIs sell more devices while risk goes
                down – powered by device lock tech and disciplined ops.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {["Banks", "Retailers", "Distributors", "MFIs", "Telcos", "Enterprise IT"].map(
                  t => (
                    <Chip key={t}>{t}</Chip>
                  ),
                )}
              </div>

              <Card className="mt-6 p-6">
                <h3 className="text-lg font-semibold text-slate-900">
                  Tell us about your use case
                </h3>
                <p className="mt-2 text-slate-600">
                  Our mission is to make smartphones affordable without spiking risk – combining
                  scoring, device lock and operating discipline to cut defaults and lift on-time
                  payments.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Chip>Reduce defaults</Chip>
                  <Chip>Lift sell-through</Chip>
                  <Chip>Improve on-time payments</Chip>
                </div>
              </Card>
            </div>

            {/* Aside / Ilustración decorativa */}
            <figure
              aria-hidden="true"
              className="w-full h-full min-h-[280px] md:min-h-[360px] lg:min-h-[420px]"
            >
              <img
                src="/images/get-in-touch.svg"
                alt=""
                loading="lazy"
                decoding="async"
                fetchPriority="low"
                className="w-full h-auto object-contain"
                sizes="(min-width: 1024px) 520px, (min-width: 768px) 420px, 100vw"
              />
            </figure>
          </div>
        </Container>
      </section>

      {/* FORM + CONTACTS */}
      <section className="pb-14" id="contact-form">
        <Container>
          <div className="grid gap-6 md:grid-cols-[1.3fr_.9fr]">
            {/* Form */}
            <Card className="p-6 md:p-8">
              <h2 className="text-xl font-bold text-slate-900">Contact form</h2>
              <p className="mt-1 text-slate-500 text-sm">We reply within 1 business day.</p>

              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <input
                  className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm placeholder-slate-400"
                  placeholder="Full name"
                />
                <input
                  className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm placeholder-slate-400"
                  placeholder="Work email"
                />
                <input
                  className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm placeholder-slate-400"
                  placeholder="Company"
                />
                <input
                  className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm placeholder-slate-400"
                  placeholder="Role"
                />
                <select className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-800">
                  <option>Country</option>
                  <option>Mexico</option>
                  <option>Colombia</option>
                  <option>Peru</option>
                  <option>UAE</option>
                </select>
                <select className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-800">
                  <option>Segment</option>
                  <option>Banks</option>
                  <option>Retailers</option>
                  <option>Distributors</option>
                  <option>MFIs</option>
                  <option>Telcos</option>
                  <option>Enterprise IT</option>
                </select>
                <select className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-800">
                  <option>Monthly device volume</option>
                  <option>&lt; 500</option>
                  <option>500 – 2k</option>
                  <option>2k – 10k</option>
                  <option>10k+</option>
                </select>
                <select className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-800">
                  <option>Primary use case</option>
                  <option>Reduce defaults</option>
                  <option>Sell-through</option>
                  <option>On-time payments</option>
                </select>
                <textarea
                  className="md:col-span-2 h-32 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm placeholder-slate-400"
                  placeholder="Tell us about your goals, timelines and any constraints"
                />
              </div>

              <div className="mt-4 grid gap-3 md:grid-cols-2 text-xs text-slate-500">
                <label className="inline-flex items-start gap-2">
                  <input type="checkbox" className="mt-1 accent-black" />
                  <span>No confidential data here please.</span>
                </label>
                <label className="inline-flex items-start gap-2">
                  <input type="checkbox" className="mt-1 accent-black" />
                  <span>
                    I agree to the processing of my personal data as described in the Privacy
                    Notice.
                  </span>
                </label>
                <label className="inline-flex items-start gap-2 md:col-span-2">
                  <input type="checkbox" className="mt-1 accent-black" />
                  <span>Send me occasional updates about features and playbooks.</span>
                </label>
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <PrimaryBtn>Book a demo</PrimaryBtn>
                <GhostBtn href="https://getmobi.me">Explore website</GhostBtn>
              </div>
            </Card>

            {/* Contacts */}
            <Card className="p-6 md:p-8">
              <h2 className="text-xl font-bold text-slate-900">Contacts & location</h2>
              <div className="mt-4 space-y-3 text-slate-700">
                <div>
                  Email:{" "}
                  <a className="underline" href="mailto:hello@getmobi.me">
                    hello@getmobi.me
                  </a>
                </div>
                <div>
                  Phone:{" "}
                  <a className="underline" href="tel:+971551533288">
                    +971551533288
                  </a>
                </div>
                <div className="pt-2">
                  <div className="text-slate-500 text-sm">Registered address:</div>
                  <div>
                    FDBC0289, Compass Building,
                    <br />
                    Shodaha road, Ras Al Khaimah, UAE
                  </div>
                </div>
                <div className="pt-2">
                  <div className="text-slate-500 text-sm">Office:</div>
                  <div>Premises HD48C, First Floor, in5 Tech, Dubai Internet City, Dubai, UAE</div>
                </div>
                <div className="pt-2">
                  <div className="text-slate-500 text-sm">Hours:</div>
                  <div>Mon – Fri, 9:00 – 17:00 GST</div>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <PrimaryBtn>Book a demo</PrimaryBtn>
                <GhostBtn href="https://getmobi.me">Explore website</GhostBtn>
              </div>
            </Card>
          </div>
        </Container>
      </section>
    </div>
  );
}
