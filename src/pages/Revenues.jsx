import React from "react";
import Container from "@/components/ui/Container";
import Card from "@/components/ui/Card";

const Chip = ({ children }) => (
  <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
    {children}
  </span>
);
const Pill = ({ k, v }) => (
  <span className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm">
    <span className="text-slate-400">{k}</span>
    <span className="font-bold text-slate-900">{v}</span>
  </span>
);

export default function Revenues() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* HERO */}
      <section className="pt-10 pb-8">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight">
                New revenue streams
              </h1>
              <p className="mt-3 text-slate-600">
                GetMobi brings you tools for both: promoting your own products and monetizing
                partner content — all while protecting margins and compliance.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href="/contact"
                  className="rounded-xl bg-black px-4 py-2 text-white text-sm font-semibold"
                >
                  Book a demo
                </a>
                <a
                  href="/about"
                  className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold"
                >
                  Talk to sales
                </a>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Chip>Banks</Chip>
                <Chip>Telcos</Chip>
                <Chip>Retailers</Chip>
                <Chip>Distributors</Chip>
              </div>
            </div>
            <Card className="p-6">
              <div className="h-full w-full rounded-xl border border-dashed border-slate-200 grid place-items-center text-slate-400 text-center px-6">
                Phone mockups placeholder
                <div className="mt-3 text-xs text-slate-500">
                  Partner apps • Doyu app in lock mode • Branding surfaces
                </div>
              </div>
            </Card>
          </div>
        </Container>
      </section>

      {/* PROMOTE YOUR OWN PRODUCTS */}
      <section className="py-6">
        <Container>
          <Card className="p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">
              Promote your services and products
            </h2>
            <p className="mt-1 text-slate-600">
              Launch offers directly on enrolled devices with compliant surfaces and opt-in flows.
            </p>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              <Card className="p-6">
                <div className="text-lg font-semibold text-slate-900">For banks</div>
                <ul className="mt-3 space-y-2 text-sm text-slate-700">
                  <li>• Credit cards</li>
                  <li>• Other loan products</li>
                  <li>• Deposits and others</li>
                </ul>
              </Card>
              <Card className="p-6">
                <div className="text-lg font-semibold text-slate-900">For telcos</div>
                <ul className="mt-3 space-y-2 text-sm text-slate-700">
                  <li>• Top mobile plans</li>
                  <li>• Value-added services</li>
                  <li>• Subscriptions</li>
                </ul>
              </Card>
              <Card className="p-6">
                <div className="text-lg font-semibold text-slate-900">For retailers</div>
                <ul className="mt-3 space-y-2 text-sm text-slate-700">
                  <li>• Accessories & extended warranty</li>
                  <li>• Trade-in options</li>
                  <li>• Other goods</li>
                </ul>
              </Card>
            </div>
          </Card>
        </Container>
      </section>

      {/* MONETIZE PARTNER CONTENT */}
      <section className="py-6">
        <Container>
          <Card className="p-6 md:p-8">
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <h3 className="text-xl font-semibold text-slate-900">Monetize partner content</h3>
                <p className="mt-2 text-slate-600">
                  Tap into GetMobi's affiliate ecosystem to feature relevant partner apps and
                  content. Earn per install, engagement or purchase while keeping users in your
                  journey.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Chip>Offerwall</Chip>
                  <Chip>App bundles</Chip>
                  <Chip>Rewards feed</Chip>
                  <Chip>Co-branded flows</Chip>
                </div>
              </div>
              <Card className="p-4">
                <div className="h-60 rounded-xl border border-dashed border-slate-200 grid place-items-center text-slate-400 text-center px-6">
                  Partner apps and content for additional monetization
                </div>
              </Card>
            </div>
          </Card>
        </Container>
      </section>

      {/* DOYU APP + BRAND SURFACES */}
      <section className="py-6">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="p-6 md:p-8">
              <h3 className="text-xl font-semibold text-slate-900">GetMobi "Doyu" app</h3>
              <p className="mt-2 text-slate-600">
                Undeletable app available even in lock mode gives quick access to your services,
                reminders and support.
              </p>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                <li>• Shortcut tiles on home/lock screen</li>
                <li>• Payment due nudges and receipts</li>
                <li>• Deep links to your offers</li>
              </ul>
            </Card>
            <Card className="p-6 md:p-8">
              <h3 className="text-xl font-semibold text-slate-900">Brand surfaces</h3>
              <p className="mt-2 text-slate-600">
                Smartphone branding with wallpaper presets and alert messages, fully compliant and
                reversible.
              </p>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                <li>• Wallpaper setting packages</li>
                <li>• Lock-screen alerts</li>
                <li>• Whitelist critical apps</li>
              </ul>
            </Card>
          </div>
        </Container>
      </section>

      {/* KPIs */}
      <section className="py-6">
        <Container>
          <Card className="p-6 md:p-8">
            <h3 className="text-xl font-semibold text-slate-900">Expected outcomes</h3>
            <p className="mt-2 text-slate-600">Outcomes vary by market, funnel and underwriting.</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Pill k="attach rate" v="+12–20%" />
              <Pill k="avg. order value" v="+8–15%" />
              <Pill k="partner GMV" v="up to 2.0x" />
            </div>
          </Card>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-10">
        <Container>
          <Card className="p-6 md:p-8 text-center">
            <h3 className="text-2xl font-extrabold text-slate-900">Ready to unlock new revenue?</h3>
            <p className="mt-2 text-slate-600">
              See how partners use GetMobi to promote offers and monetize content safely.
            </p>
            <div className="mt-5 flex justify-center gap-3">
              <a
                href="/contact"
                className="rounded-xl bg-black px-4 py-2 text-white text-sm font-semibold"
              >
                Book a demo
              </a>
              <a
                href="/about"
                className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold"
              >
                Talk to sales
              </a>
            </div>
          </Card>
        </Container>
      </section>
    </div>
  );
}
