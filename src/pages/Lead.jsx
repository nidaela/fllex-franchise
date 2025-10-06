import React from "react";
import Container from "@/components/ui/Container";
import Card from "@/components/ui/Card";

const Chip = ({ children }) => (
  <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
    {children}
  </span>
);
const Label = ({ htmlFor, children }) => (
  <label htmlFor={htmlFor} className="text-[13px] font-medium text-slate-700">
    {children}
  </label>
);
const Input = props => (
  <input
    {...props}
    className={`h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-slate-200 ${props.className || ""}`}
  />
);
const Select = props => (
  <select
    {...props}
    className={`h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-800 focus:outline-none focus:ring-4 focus:ring-slate-200 ${props.className || ""}`}
  />
);
const Textarea = props => (
  <textarea
    {...props}
    className={`min-h-[120px] w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-slate-200 ${props.className || ""}`}
  />
);
const Primary = ({ children, className = "", ...rest }) => (
  <button
    {...rest}
    className={`inline-flex items-center justify-center rounded-xl bg-[#B0CD01] text-black px-4 py-2 text-sm font-semibold hover:bg-[#9BB300] active:bg-[#9BB300] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#B0CD01]/30 focus-visible:ring-offset-2 focus-visible:ring-offset-white shadow-[0_1px_0_rgba(0,0,0,0.04)] ${className}`}
  >
    {children}
  </button>
);
const Ghost = ({ children, className = "", ...rest }) => (
  <button
    {...rest}
    className={`inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-slate-200 ${className}`}
  >
    {children}
  </button>
);
const Step = ({ n, title, text }) => (
  <div className="flex gap-3">
    <div
      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#B0CD01] text-black text-xs font-bold ring-1 ring-black/10"
      aria-label={`Step ${n}`}
    >
      {n}
    </div>
    <div>
      <div className="font-semibold text-slate-900">{title}</div>
      <div className="text-sm text-slate-600">{text}</div>
    </div>
  </div>
);

export default function Lead() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* HERO */}
      <section className="pt-10 pb-4">
        <Container>
          <div className="grid gap-8 md:grid-cols-[1.2fr_.8fr] items-start">
            <div>
              <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                Partner program
              </span>
              <h1 className="mt-3 text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900">
                Become a GetMobi lead partner
              </h1>
              <p className="mt-3 max-w-2xl text-slate-600">
                Refer opportunities and co-sell device‑lock based financing solutions. We protect
                user experience and compliance while you grow revenue with banks, telcos, retailers
                and MFIs.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {["Banks", "Telcos", "Retail", "Distributors", "MFIs", "Enterprise IT"].map(t => (
                  <Chip key={t}>{t}</Chip>
                ))}
              </div>
            </div>
            <Card className="p-6 md:p-7">
              <div className="grid gap-4">
                <Step
                  n={1}
                  title="Submit a qualified lead"
                  text="Share basic company details, key contacts and use case."
                />
                <Step
                  n={2}
                  title="Joint discovery"
                  text="We validate fit, timelines and integration path with you."
                />
                <Step
                  n={3}
                  title="Win & reward"
                  text="On deal close, partners receive fees per the chosen model."
                />
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <a href="#lead-form" className="inline-block">
                  <Primary>Start the form</Primary>
                </a>
                <a href="#" className="inline-block">
                  <Ghost>Download program PDF</Ghost>
                </a>
              </div>
            </Card>
          </div>
        </Container>
      </section>

      {/* FORM + SIDEBAR */}
      <section className="pb-12" id="lead-form">
        <Container>
          <div className="grid gap-6 md:grid-cols-[1.2fr_.8fr]">
            {/* FORM */}
            <Card className="p-6 md:p-8">
              <h2 className="text-xl font-bold text-slate-900">Lead details</h2>
              <p className="mt-1 text-slate-500 text-sm">We reply within 1–2 business days.</p>

              <form className="mt-5 grid gap-5" onSubmit={e => e.preventDefault()}>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <Label htmlFor="company">Company*</Label>
                    <Input id="company" placeholder="Acme Finance" required />
                  </div>
                  <div>
                    <Label htmlFor="website">Website</Label>
                    <Input id="website" type="url" placeholder="https://example.com" />
                  </div>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <Label htmlFor="name">Primary contact*</Label>
                    <Input id="name" placeholder="Jane Doe" required />
                  </div>
                  <div>
                    <Label htmlFor="email">Work email*</Label>
                    <Input id="email" type="email" placeholder="jane@company.com" required />
                  </div>
                </div>
                <div className="grid gap-4 md:grid-cols-3">
                  <div>
                    <Label htmlFor="role">Role</Label>
                    <Input id="role" placeholder="Head of Collections" />
                  </div>
                  <div>
                    <Label htmlFor="country">Country</Label>
                    <Select id="country" defaultValue="">
                      <option value="" disabled>
                        Select country
                      </option>
                      <option>Mexico</option>
                      <option>Colombia</option>
                      <option>Peru</option>
                      <option>UAE</option>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="segment">Segment</Label>
                    <Select id="segment" defaultValue="">
                      <option value="" disabled>
                        Select segment
                      </option>
                      <option>Banks</option>
                      <option>Retailers</option>
                      <option>MFIs</option>
                      <option>Telcos</option>
                      <option>Distributors</option>
                    </Select>
                  </div>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <Label htmlFor="volume">Monthly device volume</Label>
                    <Select id="volume" defaultValue="">
                      <option value="" disabled>
                        Select volume
                      </option>
                      <option>&lt; 500</option>
                      <option>500 – 2k</option>
                      <option>2k – 10k</option>
                      <option>10k+</option>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="primary">Primary goal</Label>
                    <Select id="primary" defaultValue="">
                      <option value="" disabled>
                        Choose one
                      </option>
                      <option>Reduce defaults</option>
                      <option>Improve on-time payments</option>
                      <option>Lift sell-through</option>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label htmlFor="notes">Context & timeline</Label>
                  <Textarea
                    id="notes"
                    placeholder="Tell us about your goals, expected volumes, and integration constraints."
                  />
                </div>
                <div className="grid gap-3 md:grid-cols-2 text-xs text-slate-500">
                  <label className="inline-flex items-start gap-2">
                    <input type="checkbox" className="mt-[3px] accent-black" />
                    <span>I confirm this lead has given consent to be contacted by GetMobi.</span>
                  </label>
                  <label className="inline-flex items-start gap-2">
                    <input type="checkbox" className="mt-[3px] accent-black" />
                    <span>
                      I agree to the processing of personal data as described in the Privacy Notice.
                    </span>
                  </label>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Primary type="submit">Submit lead</Primary>
                  <Ghost type="button">Save as draft</Ghost>
                </div>
              </form>
            </Card>

            {/* SIDEBAR */}
            <div className="grid gap-6">
              <Card className="p-6 md:p-8">
                <div className="text-sm font-semibold text-slate-900">
                  Why partners choose GetMobi
                </div>
                <ul className="mt-3 space-y-2 text-sm text-slate-700">
                  <li className="flex gap-2">
                    <span>✓</span>
                    <span>Compliance-first device lock across iOS & Android</span>
                  </li>
                  <li className="flex gap-2">
                    <span>✓</span>
                    <span>Payment nudges that lift on-time rates</span>
                  </li>
                  <li className="flex gap-2">
                    <span>✓</span>
                    <span>Proven playbooks for banks, telcos, retailers and MFIs</span>
                  </li>
                </ul>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Chip>Up to 70% ↑ on-time</Chip>
                  <Chip>−50% defaults</Chip>
                  <Chip>Go‑live in weeks</Chip>
                </div>
              </Card>
              <Card className="p-6 md:p-8">
                <div className="text-sm font-semibold text-slate-900">Commercial models</div>
                <p className="mt-2 text-sm text-slate-700">
                  Choose the model that fits your motion.
                </p>
                <div className="mt-3 grid gap-3 md:grid-cols-2">
                  <div className="rounded-xl border border-slate-200 p-3">
                    <div className="font-semibold">Referral</div>
                    <div className="text-sm text-slate-600">Fixed fee on closed-won deals.</div>
                  </div>
                  <div className="rounded-xl border border-slate-200 p-3">
                    <div className="font-semibold">Reseller</div>
                    <div className="text-sm text-slate-600">Margin on contracted volume.</div>
                  </div>
                </div>
                <div className="mt-4 text-xs text-slate-500">
                  Final terms subject to opportunity size and market.
                </div>
              </Card>
              <Card className="p-6 md:p-8">
                <div className="text-sm font-semibold text-slate-900">Need help?</div>
                <p className="mt-2 text-sm text-slate-700">
                  Email{" "}
                  <a className="underline" href="mailto:hello@getmobi.me">
                    hello@getmobi.me
                  </a>{" "}
                  or{" "}
                  <a className="underline" href="/contact">
                    book a demo
                  </a>
                  .
                </p>
              </Card>
            </div>
          </div>
        </Container>
      </section>

      {/* FOOT CTA */}
      <section className="pb-16">
        <Container>
          <Card className="p-6 md:p-8 text-center">
            <h3 className="text-2xl font-extrabold text-slate-900">
              Ready to co‑sell with GetMobi?
            </h3>
            <p className="mt-2 text-slate-600">
              Submit a lead now and we'll follow up with next steps and a shared plan.
            </p>
            <div className="mt-5 flex justify-center gap-3">
              <Primary>Submit lead</Primary>
              <Ghost>Program overview</Ghost>
            </div>
          </Card>
        </Container>
      </section>
    </div>
  );
}
