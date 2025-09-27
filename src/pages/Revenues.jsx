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
                Promote products and monetize partner content — with Doyu surfaces that engage
                users, reduce missed payments and grow their Cred Score.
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
            <div className="flex justify-center lg:justify-end items-center">
              <img
                src="/images/get-revenues-hero.svg"
                alt="Phone mockups showing Doyu surfaces for monetization"
                loading="eager"
                decoding="async"
                className="block w-full max-w-[min(560px,38vw)] md:max-w-[42vw] lg:max-w-[520px] xl:max-w-[580px] h-auto object-contain select-none pointer-events-none"
              />
            </div>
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
                  Feature relevant partner apps and bundles. Earn per install, engagement or
                  purchase — rewards can reduce weekly payments.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Chip>Offerwall</Chip>
                  <Chip>App bundles</Chip>
                  <Chip>Rewards feed</Chip>
                  <Chip>Co-branded flows</Chip>
                </div>
              </div>
              <div className="flex justify-center lg:justify-end items-center">
                <img
                  src="/images/monetize-partner-content.svg"
                  alt="Partner apps and content surfaces used for additional monetization"
                  loading="lazy"
                  decoding="async"
                  className="block w-full max-w-[min(560px,38vw)] md:max-w-[42vw] lg:max-w-[520px] xl:max-w-[580px] h-auto object-contain select-none pointer-events-none"
                />
              </div>
            </div>
          </Card>
        </Container>
      </section>

      {/* DOYU APP + BRAND SURFACES */}
      <section className="py-6">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="p-6 md:p-8">
              <h3 className="text-xl font-semibold text-slate-900">GetMobi "Doyu" app</h3>
              <p className="mt-2 text-slate-600">
                Built-in payment app with an ecosystem of offers & rewards. Users can track spend,
                avoid late fees with reminders, and earn rewards that lower payments while improving
                their Cred Score.
              </p>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                <li>• Earn points by completing tasks and offers</li>
                <li>• Notes & reminders to avoid late payments</li>
                <li>• Cashback via affiliate links on transactions</li>
                <li>• Shortcut tiles on home/lock screen</li>
                <li>• Payment nudges, receipts & deep links</li>
                <li>• Undeletable presence in lock mode</li>
              </ul>
              <div className="mt-6 flex justify-center lg:justify-end items-center">
                <div className="doyu-illustration mx-auto lg:mx-0 shrink-0">
                  <img
                    src="/images/doyu-app-mobile.svg"
                    onError={e => {
                      e.currentTarget.src = "/images/doyu-app-mobile.png";
                    }}
                    alt="GetMobi Doyu app preview"
                    loading="lazy"
                    decoding="async"
                    sizes="(min-width:1024px) 280px, 40vw"
                    className="doyu-img h-auto w-[min(280px,40vw)] max-w-[280px] object-contain select-none pointer-events-none"
                  />
                </div>
              </div>
            </div>
            <div className="p-6 md:p-8">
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
              <div className="mt-6 flex justify-center lg:justify-end items-center">
                <div className="brand-illustration mx-auto lg:mx-0 shrink-0">
                  <img
                    src="/images/brand-surfaces.svg"
                    alt="Brand surfaces: wallpaper presets and compliant alert messages"
                    loading="lazy"
                    decoding="async"
                    sizes="(min-width:1024px) 360px, 45vw"
                    className="brand-img h-auto w-[min(360px,45vw)] max-w-[360px] object-contain select-none pointer-events-none"
                  />
                </div>
              </div>
            </div>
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
