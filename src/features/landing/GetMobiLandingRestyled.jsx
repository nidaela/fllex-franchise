import React from "react";
import globe1xWebp from "@/assets/globe/globe-visual@1x.webp";
import globe2xWebp from "@/assets/globe/globe-visual@2x.webp";
import globe1xPng from "@/assets/globe/globe-visual@1x.png";
// Removed imports for debugging

// Fallback SVG inline (data URI) por si todo lo demás falla
const GLOBE_FALLBACK_DATAURI =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(`
<svg xmlns='http://www.w3.org/2000/svg' width='800' height='800' viewBox='0 0 800 800'>
  <defs>
    <radialGradient id='g' cx='50%' cy='50%' r='60%'>
      <stop offset='0%' stop-color='#f1f5f9'/>
      <stop offset='100%' stop-color='#e2e8f0'/>
    </radialGradient>
  </defs>
  <circle cx='400' cy='400' r='340' fill='url(#g)' stroke='#cbd5e1' stroke-width='2'/>
  <g stroke='#94a3b8' stroke-width='1' fill='none' opacity='.8'>
    <circle cx='400' cy='400' r='60'/><circle cx='400' cy='400' r='120'/>
    <circle cx='400' cy='400' r='180'/><circle cx='400' cy='400' r='240'/>
    <circle cx='400' cy='400' r='300'/>
    <ellipse cx='400' cy='400' rx='320' ry='120'/>
    <ellipse cx='400' cy='400' rx='220' ry='340'/>
  </g>
  <g fill='#0f172a'>
    <circle cx='300' cy='460' r='10'/><circle cx='505' cy='365' r='10'/><circle cx='590' cy='410' r='10'/>
  </g>
</svg>
`);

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

const FeatureTile = ({ title, text }) => (
  <Card className="p-6 md:p-8 h-full flex flex-col">
    <h4 className="text-xl font-semibold text-slate-900">{title}</h4>
    <p className="mt-2 text-sm text-slate-600">{text}</p>
  </Card>
);

const FAQItem = ({ q }) => (
  <Card className="p-5 flex items-center justify-between">
    <span className="text-slate-900 font-medium">{q}</span>
    <span className="text-slate-400 text-xl">+</span>
  </Card>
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
      <section className="pb-6 max-w-7xl mx-auto px-4">
        <h3 className="mb-6 text-center text-sm font-semibold text-slate-500">Supported brands</h3>
        <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white/70 py-6">
          <div className="brand-marquee flex w-[200%]">
            <div className="flex w-1/2 shrink-0 items-center justify-evenly">
              {[
                "vivo",
                "HUAWEI",
                "HONOR",
                "NOKIA",
                "OPPO",
                "SAMSUNG",
                "Apple",
                "Infinix",
                "TECNO",
                "Xiaomi",
                "realme",
                "Lenovo",
              ].map(brand => (
                <div key={brand} className="flex h-12 items-center justify-center px-6">
                  <span className="text-lg font-bold text-slate-500">{brand.charAt(0)}</span>
                </div>
              ))}
            </div>
            <div className="flex w-1/2 shrink-0 items-center justify-evenly">
              {[
                "vivo",
                "HUAWEI",
                "HONOR",
                "NOKIA",
                "OPPO",
                "SAMSUNG",
                "Apple",
                "Infinix",
                "TECNO",
                "Xiaomi",
                "realme",
                "Lenovo",
              ].map(brand => (
                <div key={`dup-${brand}`} className="flex h-12 items-center justify-center px-6">
                  <span className="text-lg font-bold text-slate-500">{brand.charAt(0)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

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
      <section className="pb-10">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            <FeatureTile
              title="All Brands Supported"
              text="Fully compatible with all major brands and systems, ensuring seamless integration"
            />
            <FeatureTile
              title="Zero Touch Enrollment"
              text="Set up devices remotely without opening the box – no need to physically touch the phone ever again, smartphone management has never been so simple"
            />
            <FeatureTile
              title="Full-Service Solution"
              text="GetMobi provides a complete platform for managing devices, offering all the tools and support needed for seamless integration and smooth operations"
            />
            <FeatureTile
              title="API & Web-interface"
              text="Powerful API for deep integration and an intuitive web interface for effortless manual control — flexibility made simple"
            />
          </div>
        </Container>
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
                src={globe1xWebp}
                srcSet={`${globe1xWebp} 1x, ${globe2xWebp} 2x`}
                // onError: si falla WebP, probar PNG; si también falla, usar SVG inline
                onError={e => {
                  const el = e.currentTarget;
                  if (!el.dataset.fallbackTriedPng) {
                    el.dataset.fallbackTriedPng = "1";
                    el.src = globe1xPng;
                    el.srcset = ""; // evitamos que el navegador vuelva a intentar el webp
                  } else {
                    el.onerror = null;
                    el.src = GLOBE_FALLBACK_DATAURI;
                    el.srcset = "";
                  }
                }}
                alt="Global presence map: LATAM, Europe, Middle A (schematic globe with routes)"
                className="mx-auto block h-auto w-full max-w-[620px] object-contain drop-shadow-[0_8px_28px_rgba(2,6,23,0.12)]"
                loading="lazy"
                decoding="async"
              />
              {/* caption / legend (opcional) */}
              <figcaption className="pointer-events-none mt-3 text-center text-xs text-slate-500">
                <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1">
                  <span className="size-2 rounded-full bg-slate-800" /> Active presence
                  <span className="ml-3 inline-block h-[2px] w-10 bg-slate-400 align-middle" />{" "}
                  Reach & flows
                </span>
              </figcaption>
            </figure>
          </Card>
        </Container>
      </section>

      {/* FEATURES */}
      <section className="pb-12">
        <Container className="text-center">
          <h3 className="text-3xl md:text-5xl font-extrabold text-slate-900">
            Features Built for Your Needs
          </h3>
          <p className="mt-2 text-slate-600">
            Discover how our features can empower your business with practical solutions tailored to
            real-world needs
          </p>
          <div className="mt-6 grid gap-6 md:grid-cols-4">
            <FeatureTile
              title="Branded wallpapers"
              text="Make your mark with custom wallpapers that keep your brand visible on every locked device"
            />
            <FeatureTile
              title="On-demand Notifications"
              text="Deliver timely messages with on-demand notifications that engage users right on their locked screens"
            />
            <FeatureTile
              title="On-sim lock"
              text="Secure devices effortlessly with SIM-based locking, ensuring control even without internet access"
            />
            <FeatureTile
              title="Undeletable app"
              text="Guarantee presence with an undeletable app, keeping your essential features accessible and always on hand"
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
          <h3 className="text-3xl md:text-5xl font-extrabold text-slate-900 text-center">
            Frequently Asked Questions
          </h3>
          <div className="mt-8 grid gap-3">
            {[
              "Which brands do you support?",
              "How does zero-touch enrollment feature work?",
              "Can solutions be customized for my business needs?",
              "What internet connection should be on the device so that it'll be enrolled?",
              "How efficient is your solution?",
            ].map((q, i) => (
              <FAQItem key={i} q={q} />
            ))}
          </div>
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
