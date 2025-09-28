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

// Reusable component for content sections with image
const ContentSection = ({
  id,
  title,
  description,
  children,
  imageSrc,
  imageAlt,
  fallbackSrc,
  chips,
}) => (
  <section aria-labelledby={id} className="py-6">
    <Container>
      <div className="rounded-2xl border border-slate-200/70 bg-white/60 backdrop-blur-sm p-6 md:p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left column: content */}
          <div>
            <h2 id={id} className="text-xl font-semibold text-slate-900">
              {title}
            </h2>
            <p className="mt-2 text-slate-600">{description}</p>
            {children}
            {chips && (
              <div role="list" className="mt-4 flex flex-wrap gap-3">
                {chips.map((chip, index) => (
                  <Chip key={index}>{chip}</Chip>
                ))}
              </div>
            )}
          </div>

          {/* Right column: image */}
          <figure className="w-full">
            <img
              src={imageSrc}
              alt={imageAlt}
              className="w-full h-auto max-h-[420px] object-contain"
              loading="lazy"
              decoding="async"
              onError={
                fallbackSrc
                  ? e => {
                      e.currentTarget.src = fallbackSrc;
                    }
                  : undefined
              }
            />
          </figure>
        </div>
      </div>
    </Container>
  </section>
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
      <ContentSection
        id="mpc-title"
        title="Monetize partner content"
        description="Feature relevant partner apps and bundles. Earn per install, engagement or purchase — rewards can reduce weekly payments."
        imageSrc="/images/monetize-partner-content.svg"
        imageAlt="Example of partner offer card – Yango Drive with rating and rewards"
        chips={["Offerwall", "App bundles", "Rewards feed", "Co-branded flows"]}
      />

      {/* GETMOBI DOYU APP */}
      <ContentSection
        id="doyu-app-title"
        title='GetMobi "Doyu" app'
        description="Built-in payment app with an ecosystem of offers & rewards. Users can track spend, avoid late fees with reminders, and earn rewards that lower payments while improving their Cred Score."
        imageSrc="/images/doyu-app-mobile.svg"
        imageAlt="GetMobi Doyu app preview showing payment interface and rewards system"
        fallbackSrc="/images/doyu-app-mobile.png"
      >
        <ul className="mt-3 space-y-2 text-sm text-slate-700">
          <li>• Earn points by completing tasks and offers</li>
          <li>• Notes & reminders to avoid late payments</li>
          <li>• Cashback via affiliate links on transactions</li>
          <li>• Shortcut tiles on home/lock screen</li>
          <li>• Payment nudges, receipts & deep links</li>
          <li>• Undeletable presence in lock mode</li>
        </ul>
      </ContentSection>

      {/* BRAND SURFACES */}
      <ContentSection
        id="brand-surfaces-title"
        title="Brand surfaces"
        description="Smartphone branding with wallpaper presets and alert messages, fully compliant and reversible."
        imageSrc="/images/brand-surfaces.svg"
        imageAlt="Brand surfaces: wallpaper presets and compliant alert messages"
      >
        <ul className="mt-3 space-y-2 text-sm text-slate-700">
          <li>• Wallpaper setting packages</li>
          <li>• Lock-screen alerts</li>
          <li>• Whitelist critical apps</li>
        </ul>
      </ContentSection>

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
