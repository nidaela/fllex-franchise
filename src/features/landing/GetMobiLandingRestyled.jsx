import React from "react";
import BrandsTicker from "./components/BrandsTicker";
import FAQ from "./components/FAQ";

const Container = ({ className = "", children }) => (
  <div className={`mx-auto max-w-6xl px-4 md:px-6 ${className}`}>{children}</div>
);

const Card = ({ className = "", children }) => (
  <div
    className={`rounded-2xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,.06),_0_8px_24px_rgba(15,23,42,.06)] ${className}`}
  >
    {children}
  </div>
);

const Primary = ({ href = "#", children }) => (
  <a
    href={href}
    className="inline-flex items-center justify-center rounded-xl bg-black px-5 py-2.5 text-sm font-semibold text-white hover:opacity-95 focus:outline-none focus:ring-4 focus:ring-slate-200"
  >
    {children}
  </a>
);

const Ghost = ({ href = "#", children }) => (
  <a
    href={href}
    className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-slate-200"
  >
    {children}
  </a>
);

const BenefitTile = ({ title, text, icon, id, iconAlt = "" }) => (
  <div
    className="
      benefit-card rounded-2xl border border-slate-200 bg-white/95
      shadow-sm
      transition
      duration-200 ease-out
      will-change-transform
      motion-reduce:transition-none
      hover:border-indigo-400/60 hover:shadow-lg
      hover:bg-white
      motion-safe:hover:scale-[1.01] motion-safe:hover:-translate-y-0.5
      focus-within:border-indigo-500/60 focus-within:shadow-lg
      p-6 md:p-8 lg:p-10
    "
    role="region"
    aria-labelledby={id}
  >
    <div className="grid items-center gap-5 md:gap-6 lg:gap-8 grid-cols-1 md:grid-cols-[150px_1fr] lg:grid-cols-[180px_1fr]">
      {/* Columna imagen */}
      <div className="order-1 md:order-none self-stretch flex items-center justify-center py-2">
        <img
          src={icon}
          alt={iconAlt}
          aria-hidden={!iconAlt}
          loading="lazy"
          decoding="async"
          className="benefit-icon select-none pointer-events-none"
        />
      </div>

      {/* Columna contenido */}
      <div className="pe-4 md:pe-8 lg:pe-12 ps-1 md:ps-2">
        <h3 id={id} className="text-2xl md:text-[28px] font-semibold leading-tight text-slate-900">
          {title}
        </h3>
        <p className="mt-3 md:mt-4 text-slate-600">{text}</p>
      </div>
    </div>
  </div>
);

const FeatureTile = ({ title, text, id }) => (
  <article
    className="
      feature-card rounded-2xl border border-slate-200 bg-white/95 shadow-sm
      p-6 md:p-7 flex flex-col gap-3
      transition-colors duration-200 ease-out
      hover:border-indigo-300/60 focus-within:border-indigo-500/60
    "
    role="region"
    aria-labelledby={id}
  >
    <h3 id={id} className="text-xl font-semibold text-slate-900">
      {title}
    </h3>
    <p className="text-slate-600 leading-relaxed">{text}</p>
  </article>
);

export default function GetMobiLandingRestyled() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* HERO */}
      <section id="overview" className="pt-16 pb-12">
        <Container className="text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900">
            Smartphone Control Platform for iPhone
            <br className="hidden md:block" /> and Android
          </h1>
          <p className="mt-4 max-w-3xl mx-auto text-slate-600">
            GetMobi empowers lenders and retailers to manage devices with real-time control, remote
            management, and full support for both iOS and Android.
          </p>
          <div className="mt-6">
            <Primary href="#contact">Book a demo</Primary>
          </div>
          <Card className="mt-10 p-4 md:p-6">
            <div className="relative w-full overflow-hidden rounded-lg bg-slate-50">
              <img
                src="/images/getmobi-dashboard.jpg"
                alt="GetMobi Dashboard Screenshot"
                className="w-full h-auto object-contain max-h-[400px] md:max-h-[500px] lg:max-h-[600px]"
              />
            </div>
          </Card>
        </Container>
      </section>

      {/* SUPPORTED BRANDS */}
      <BrandsTicker />

      {/* BENEFITS INTRO */}
      <section className="pb-4">
        <Container className="text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900">
            Discover the Benefits of GetMobi
          </h2>
          <p className="mt-2 text-slate-600 max-w-2xl mx-auto">
            Drive smarter device-as-a-service with easy-to-use tools and seamless integration
          </p>
        </Container>
      </section>

      {/* BENEFITS GRID */}
      <section id="benefits" className="pb-10">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            <BenefitTile
              title="All Brands Supported"
              text="Fully compatible with all major brands and systems, ensuring seamless integration"
              icon="/images/supported-brands.svg"
              id="benefit-all-brands-title"
              iconAlt="Supported smartphone brands icon"
            />
            <BenefitTile
              title="Zero Touch Enrollment"
              text="Set up devices remotely without opening the box – no need to physically touch the phone ever again, smartphone management has never been so simple"
              icon="/images/zero-touch-enrollment.svg"
              id="benefit-zero-touch-title"
              iconAlt="Zero-touch enrollment icon"
            />
            <BenefitTile
              title="Full-Service Solution"
              text="GetMobi provides a complete platform for managing devices, offering all the tools and support needed for seamless integration and smooth operations"
              icon="/images/full-service-solution.svg"
              id="benefit-full-service-title"
              iconAlt="Full-service solution icon"
            />
            <BenefitTile
              title="API & Web-interface"
              text="Powerful API for deep integration and an intuitive web interface for effortless manual control — flexibility made simple"
              icon="/images/api-web-interface.svg"
              id="benefit-api-title"
              iconAlt="API and web interface icon"
            />
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="pb-10">
        <Container>
          <Card className="p-6 md:p-10">
            <h3 className="text-3xl md:text-5xl font-extrabold text-slate-900 text-center">
              How it works
            </h3>
            <p className="mt-2 text-center text-slate-600">
              Easy & seamless — Tailor made for smooth and fast checkout
            </p>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              <Card className="p-5">
                <div className="text-slate-900 font-semibold">Define Your Needs</div>
                <p className="mt-2 text-sm text-slate-600">
                  Choose your preferred brands and device models. Set the specifications and
                  quantities that align with your business goals
                </p>
              </Card>
              <Card className="p-5">
                <div className="text-slate-900 font-semibold">Customize Your Device Management</div>
                <p className="mt-2 text-sm text-slate-600">
                  Select the device lock solutions that best meet your operational requirements
                </p>
              </Card>
              <Card className="p-5">
                <div className="text-slate-900 font-semibold">Register Devices</div>
                <p className="mt-2 text-sm text-slate-600">
                  Put device's codes in our platform to insure seamless and zero touch activation in
                  our system
                </p>
              </Card>
            </div>
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              <Card className="p-5">
                <div className="text-slate-900 font-semibold">Receive Confirmation</div>
                <p className="mt-2 text-sm text-slate-600">
                  Once your devices are approved by our software, you'll receive confirmation
                </p>
              </Card>
              <Card className="p-5">
                <div className="text-slate-900 font-semibold">Launch in One Week</div>
                <p className="mt-2 text-sm text-slate-600">
                  Within a week, your devices are fully operational, enabling you to launch and
                  scale according to your business plan
                </p>
              </Card>
            </div>
          </Card>
        </Container>
      </section>

      {/* WHO IT'S FOR */}
      <section id="usecase" className="pb-10">
        <Container className="text-center">
          <h3 className="text-2xl md:text-4xl font-extrabold text-slate-900">
            GetMobi platform is made for
          </h3>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {["Rent to own", "BNPL", "Telecoms", "BANKS", "POS Loans", "MFI"].map((t, i) => (
              <span
                key={i}
                className="inline-flex items-center rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700"
              >
                {t}
              </span>
            ))}
          </div>
        </Container>
      </section>

      {/* REAL USE CASES */}
      <section className="pb-10">
        <Container>
          <Card className="p-6 md:p-10 grid md:grid-cols-2 gap-6 items-center">
            <div>
              <h3 className="text-3xl font-extrabold text-slate-900">
                Real Use Cases Across The Globe
              </h3>
              <p className="mt-3 text-slate-600">
                We already work in Latin America, Middle Asia, Indonesia, Eastern and Western
                Europe. Hundreds of real use cases in 20+ countries
              </p>
              <div className="mt-5">
                <Primary href="#cases">Explore Cases</Primary>
              </div>
            </div>
            {/* Right column: Globe visual */}
            <figure className="relative rounded-xl border border-dashed border-slate-200 bg-white/60 p-3 md:p-5">
              <img
                src="/images/world-globe.png"
                alt="Global presence map: LATAM, Europe, Middle A (schematic globe with territories)"
                loading="lazy"
                decoding="async"
                className="h-auto w-full max-w-[620px] object-contain"
              />
            </figure>
          </Card>
        </Container>
      </section>

      {/* FEATURES */}
      <section aria-labelledby="features-title" className="pb-12">
        <Container className="text-center">
          <h3 id="features-title" className="text-3xl md:text-5xl font-extrabold text-slate-900">
            Features Built for Your Needs
          </h3>
          <p className="mt-2 text-slate-600">
            Discover how our features can empower your business with practical solutions tailored to
            real-world needs
          </p>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            <FeatureTile
              title="Branded wallpapers"
              text="Make your mark with custom wallpapers that keep your brand visible on every locked device"
              id="feature-branded-wallpapers"
            />
            <FeatureTile
              title="On-demand Notifications"
              text="Deliver timely messages with on-demand notifications that engage users right on their locked screens"
              id="feature-notifications"
            />
            <FeatureTile
              title="On-sim lock"
              text="Secure devices effortlessly with SIM-based locking, ensuring control even without internet access"
              id="feature-sim-lock"
            />
            <FeatureTile
              title="Undeletable app"
              text="Guarantee presence with an undeletable app, keeping your essential features accessible and always on hand"
              id="feature-undeletable-app"
            />
          </div>
          <div className="mt-6">
            <Ghost href="#contact">Discover More — Schedule Your Demo Today →</Ghost>
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section id="faq" className="pb-12">
        <Container>
          <FAQ />
        </Container>
      </section>

      {/* CTA + FOOTER */}
      <section id="contact" className="pb-16">
        <Container>
          <Card className="p-10 text-center">
            <h3 className="text-4xl md:text-6xl font-extrabold text-slate-900">
              Ready to Transform Your Business?
            </h3>
            <p className="mt-3 text-slate-600 max-w-2xl mx-auto">
              Experience seamless setup with our expert team guiding you every step of the way.
              Schedule a meeting now and unlock exclusive access
            </p>
            <div className="mt-6">
              <Ghost>Book a Demo</Ghost>
            </div>
          </Card>
          <Card className="mt-8 p-6">
            <div className="grid gap-6 md:grid-cols-3">
              <div>
                <div className="font-semibold text-slate-900">About</div>
                <ul className="mt-2 space-y-2 text-sm text-slate-700">
                  <li>
                    <a className="underline" href="#overview">
                      Platform Overview
                    </a>
                  </li>
                  <li>
                    <a className="underline" href="#usecase">
                      Use case
                    </a>
                  </li>
                  <li>
                    <a className="underline" href="#faq">
                      FAQ
                    </a>
                  </li>
                  <li>
                    <a className="underline" href="#">
                      Terms & Conditions ES
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <div className="font-semibold text-slate-900">Contact us</div>
                <ul className="mt-2 space-y-2 text-sm text-slate-700">
                  <li>
                    <a className="underline" href="#">
                      LinkedIn
                    </a>
                  </li>
                  <li>
                    <a className="underline" href="#">
                      Facebook
                    </a>
                  </li>
                  <li>
                    <a className="underline" href="#">
                      Telegram
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <div className="font-semibold text-slate-900">Address & Phone</div>
                <p className="mt-2 text-sm text-slate-700">
                  FDBC0289 Compass Building, Al Shohada road, Ras Al Khaimah, UAE
                </p>
                <p className="mt-1 text-sm text-slate-700">+971551533288 • hello@getmobi.me</p>
              </div>
            </div>
            <div className="mt-6 border-t border-slate-200 pt-4 text-xs text-slate-500">
              © 2025 GetMobi FZ-LLC. All rights reserved
            </div>
          </Card>
        </Container>
      </section>
    </div>
  );
}
