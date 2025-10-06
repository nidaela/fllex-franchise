import React from "react";
import Container from "@/components/ui/Container";

// Tailwind-only, no external deps. Drop this component into a React + Tailwind project.
// Design goal: faithfully mirror the screenshots you shared while keeping the UI clean and responsive.

const Bullet = ({ children }) => (
  <li className="flex items-start gap-2">
    <span className="mt-1">✓</span>
    <span>{children}</span>
  </li>
);

const Card = ({ children, className = "" }) => (
  <div className={`rounded-2xl border border-slate-200 bg-white shadow-card ${className}`}>
    {children}
  </div>
);

const Pill = ({ children }) => (
  <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
    {children}
  </span>
);

const UseCaseCard = ({ title, bullets }) => (
  <Card className="p-6">
    <div className="text-slate-900 font-semibold">{title}</div>
    <ul className="mt-3 space-y-2 text-sm text-slate-700">
      {bullets.map((b, i) => (
        <Bullet key={i}>{b}</Bullet>
      ))}
    </ul>
    <button className="mt-4 text-sm font-medium underline">Talk to sales</button>
  </Card>
);

const AudienceResult = ({ title, problem, solution, badge }) => (
  <Card className="p-5">
    <div className="font-semibold text-slate-900">{title}</div>
    <div className="mt-2 text-sm text-slate-700">
      <span className="font-semibold">Problem:</span> {problem}{" "}
      <span className="font-semibold">Solution:</span> {solution}
    </div>
    {badge && (
      <div className="mt-3 inline-flex rounded-full bg-lime-200/60 px-3 py-1 text-xs font-bold text-slate-800">
        {badge}
      </div>
    )}
  </Card>
);

export default function GetMobiLockingSolutionPreview() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Hero */}
      <main id="main">
        <section aria-labelledby="locking-hero-title" className="w-full bg-transparent">
          <div className="container mx-auto max-w-6xl px-4 md:px-6 py-16 md:py-20 lg:py-24">
            <div className="grid grid-cols-12 items-center gap-y-10 md:gap-12">
              {/* Columna texto */}
              <div className="col-span-12 md:col-span-6 lg:col-span-6">
                <p className="mb-4 text-sm font-medium text-slate-500">Device financing platform</p>
                <h1
                  id="locking-hero-title"
                  className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight text-slate-900 mb-6"
                >
                  <span className="whitespace-nowrap">Locking solution for</span>
                  <br className="hidden md:block" />{" "}
                  <span className="whitespace-nowrap">device financing</span>
                </h1>
                <p className="mt-3 text-slate-600">
                  Turn device financing into a growth engine. GetMobi secures every loan with smart
                  device control, payment compliance, and friendly reminders. Approve more buyers,
                  cut delinquency, and protect margins without adding risk.
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-4 mb-8">
                  <a
                    href="/lead-form"
                    className="inline-flex items-center rounded-xl px-5 py-2.5 text-sm font-semibold bg-slate-900 text-white hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900/60 focus-visible:ring-offset-2"
                    aria-label="Book a demo"
                  >
                    Book a demo
                  </a>
                </div>

                {/* Stats mejoradas */}
                <ul
                  role="list"
                  aria-label="Key outcomes"
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
                >
                  {/* Card 1 */}
                  <li
                    className="rounded-2xl border border-slate-200 bg-white/70 backdrop-blur-sm shadow-sm px-5 py-6 sm:px-6
                               focus-within:ring-2 focus-within:ring-slate-900/10 hover:shadow-md transition min-h-[120px] sm:min-h-[132px] flex flex-col justify-center"
                    aria-labelledby="stat-on-time"
                    aria-describedby="desc-on-time"
                    tabIndex={0}
                  >
                    <p
                      id="stat-on-time"
                      className="text-2xl sm:text-3xl font-extrabold text-slate-900"
                    >
                      <span className="sr-only">Up to</span> up to <strong>70%</strong>
                    </p>
                    <p id="desc-on-time" className="mt-1 text-sm sm:text-base text-slate-600">
                      Increase on-time payments
                    </p>
                  </li>

                  {/* Card 2 */}
                  <li
                    className="rounded-2xl border border-slate-200 bg-white/70 backdrop-blur-sm shadow-sm px-5 py-6 sm:px-6
                               focus-within:ring-2 focus-within:ring-slate-900/10 hover:shadow-md transition min-h-[120px] sm:min-h-[132px] flex flex-col justify-center"
                    aria-labelledby="stat-default"
                    aria-describedby="desc-default"
                    tabIndex={0}
                  >
                    <p
                      id="stat-default"
                      className="text-2xl sm:text-3xl font-extrabold text-slate-900"
                    >
                      −<strong>50%</strong>
                    </p>
                    <p id="desc-default" className="mt-1 text-sm sm:text-base text-slate-600">
                      Default reduction
                    </p>
                  </li>

                  {/* Card 3 */}
                  <li
                    className="rounded-2xl border border-slate-200 bg-white/70 backdrop-blur-sm shadow-sm px-5 py-6 sm:px-6
                               focus-within:ring-2 focus-within:ring-slate-900/10 hover:shadow-md transition min-h-[120px] sm:min-h-[132px] flex flex-col justify-center"
                    aria-labelledby="stat-golive"
                    aria-describedby="desc-golive"
                    tabIndex={0}
                  >
                    <p
                      id="stat-golive"
                      className="text-2xl sm:text-3xl font-extrabold text-slate-900"
                    >
                      in <strong>weeks</strong>
                    </p>
                    <p id="desc-golive" className="mt-1 text-sm sm:text-base text-slate-600">
                      Go-live
                    </p>
                  </li>
                </ul>
              </div>

              {/* Columna imagen */}
              <div className="col-span-12 md:col-span-6 lg:col-span-6 flex justify-center md:justify-end">
                <div className="relative w-full md:w-[120%] lg:w-[130%] xl:w-[140%]">
                  <img
                    src="/images/locking-solution-hero.svg"
                    alt="Unlocked smartphone illustrating secure device financing"
                    className="block h-auto object-contain aspect-auto mx-auto w-full"
                    loading="eager"
                    decoding="async"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Four benefit tiles */}
      <section id="benefits" className="pt-10 md:pt-12 pb-8">
        <Container>
          <div className="grid gap-4 md:grid-cols-4">
            <Card className="p-6">
              <div className="font-semibold text-slate-900">Boost revenue growth</div>
              <p className="mt-2 text-sm text-slate-600">
                Approve more customers with confidence and unlock steady revenue growth with on-time
                payments and lower losses.
              </p>
            </Card>
            <Card className="p-6">
              <div className="font-semibold text-slate-900">Lower default risk</div>
              <p className="mt-2 text-sm text-slate-600">
                Device-as-collateral control eliminates most non-payment scenarios and enables fair,
                reversible enforcement.
              </p>
            </Card>
            <Card className="p-6">
              <div className="font-semibold text-slate-900">Competitive advantage</div>
              <p className="mt-2 text-sm text-slate-600">
                Stand out with compliance-first financing for banks, neobanks, telcos, and BNPL
                providers.
              </p>
            </Card>
            <Card className="p-6">
              <div className="font-semibold text-slate-900">Reduce collection costs</div>
              <p className="mt-2 text-sm text-slate-600">
                Automate nudges, evidence packs, and workflows to redeploy up to 50% of manual
                collection effort.
              </p>
            </Card>
          </div>
        </Container>
      </section>

      {/* Growth + Compliance sections */}
      <section className="pb-8">
        <Container>
          <Card className="p-6 md:p-8">
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <h3 className="text-xl font-semibold text-slate-900">
                  Drive growth with smarter payment compliance
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  Make smartphones affordable while keeping payments on track. With built-in
                  "nudges" and partial lock options, customers are more likely to pay on time,
                  cutting delinquency and bad debt. Say "yes" to twice as many buyers without adding
                  risk.
                </p>
                <ul className="mt-4 space-y-2 text-sm text-slate-700">
                  <li className="flex items-start gap-2">
                    <span className="mt-1">✓</span>
                    <span>Friendly reminders that customers actually respond to</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1">✓</span>
                    <span>Reversible lock – emergency calls and critical apps stay available</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1">✓</span>
                    <span>Audit logs and evidence for disputes and chargebacks</span>
                  </li>
                </ul>
              </div>
              <div className="flex items-center justify-center">
                <img
                  src="/images/payment-compliance.svg"
                  alt="Payment compliance with reminders and logs"
                  loading="lazy"
                  decoding="async"
                  sizes="(max-width: 768px) 42vw, (max-width: 1200px) 32vw, 28vw"
                  className="lock-illustration"
                />
              </div>
            </div>
          </Card>

          <div className="mt-6 grid gap-6">
            <Card className="p-6 md:p-8">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="flex items-center justify-center">
                  <img
                    src="/images/eliminate-default-risk.svg"
                    alt="Eliminate default risk with device-as-collateral protection"
                    loading="lazy"
                    decoding="async"
                    sizes="(max-width: 768px) 42vw, (max-width: 1200px) 32vw, 28vw"
                    className="lock-illustration"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-900">
                    Eliminate default risk. Protect every loan.
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">
                    With secure mobile device control, the smartphone itself becomes your
                    collateral. That means fewer defaults, stronger cash flow, and the ability to
                    offer more competitive rates with confidence.
                  </p>
                  <ul className="mt-4 space-y-2 text-sm text-slate-700">
                    <li className="flex items-start gap-2">
                      <span className="mt-1">✓</span>
                      <span>Improve payment collection</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1">✓</span>
                      <span>Lower lending costs</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1">✓</span>
                      <span>Eliminate fraud and device resale risk</span>
                    </li>
                  </ul>
                </div>
              </div>
            </Card>
          </div>
        </Container>
      </section>

      {/* Use cases */}
      <section id="use-cases" className="pb-10">
        <Container>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">Use cases</h2>
          <p className="mt-1 text-sm text-slate-600">
            Pick your path. Our platform adapts to your workflow and stack.
          </p>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            <UseCaseCard
              title="For device financing and lending"
              bullets={[
                "Lower default risk with device-as-collateral control",
                "Automated reminders and friendly nudges for on-time payments",
                "Offer more competitive rates with stronger cash flow",
              ]}
            />
            <UseCaseCard
              title="For retailers and carriers"
              bullets={[
                "Approve more customers while protecting margins",
                "Reduce losses and chargebacks with payment compliance",
                "Grow repeat sales via loyalty and upsell programs",
              ]}
            />
            <UseCaseCard
              title="Corporate device fleet management"
              bullets={[
                "Stop chip swapping and unauthorized SIM changes",
                "Lost mode, geofence, and whitelist apps to prevent misuse",
                "Full visibility across BYOD and company-owned devices",
              ]}
            />
          </div>
        </Container>
      </section>

      {/* Results by Audience */}
      <section id="results" className="pb-12">
        <Container>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">
            Results by Audience
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Outcomes from pilots and implementations – numbers vary by market and underwriting.
          </p>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            <AudienceResult
              title="Retailers: Instant POS Financing"
              problem="High abandonment at checkout."
              solution="Seamless lock enrollment."
              badge="+18% conversion"
            />
            <AudienceResult
              title="Distributors: Inventory Risk Control"
              problem="Theft in transit."
              solution="End-to-end tracking and lock."
              badge="2.8x sell-through"
            />
            <AudienceResult
              title="Microfinance: Collection Efficiency"
              problem="Slow recoveries."
              solution="Nudge notifications via lock screen."
              badge="-34% NPL"
            />
            <AudienceResult
              title="Banks: Default Mitigation"
              problem="Rising bad debt."
              solution="Remote asset recovery."
              badge="-32% defaults"
            />
            <AudienceResult
              title="BNPL Providers: User Retention"
              problem="Churn on missed payments."
              solution="Graduated engagement."
              badge="74% on-time"
            />
            <AudienceResult
              title="Telcos: Device Leasing"
              problem="Post-contract risks."
              solution="Automated compliance locks."
              badge="1.5x retention"
            />
          </div>
        </Container>
      </section>

      {/* Corporate fleet block */}
      <section className="pb-12">
        <Container>
          <Card className="p-6 md:p-8">
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <h3 className="text-2xl font-extrabold text-slate-900">
                  Corporate device fleet management
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  GetMobi gives enterprises end-to-end protection for fleets, ensuring smartphones
                  remain factory reset-resistant and tamper-proof. Control inventory across kiosks,
                  call centers, and mixed use cases without eroding trust.
                </p>
                <ul className="mt-4 space-y-2 text-sm text-slate-700">
                  <li className="flex items-start gap-2">
                    <span className="mt-1">✓</span>
                    <span>Stop chip swapping and grey-market resale</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1">✓</span>
                    <span>Lost mode, partial lock, and device recovery</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1">✓</span>
                    <span>Compliance and control over owned and BYOD fleets</span>
                  </li>
                </ul>
              </div>
              <div className="flex items-center justify-center">
                <img
                  src="/images/fleet-management.svg"
                  alt="Corporate device fleet management with tamper-proof protection"
                  loading="lazy"
                  decoding="async"
                  sizes="(max-width: 768px) 42vw, (max-width: 1200px) 32vw, 28vw"
                  className="lock-illustration"
                />
              </div>
            </div>
          </Card>
        </Container>
      </section>

      {/* Contact / Demo */}
      <section id="contact" className="pb-16">
        <Container>
          <Card className="p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">
              Talk to our team – or book a live demo
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              One form, two flows. Submit a message or lock a slot for a walkthrough.
            </p>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              <div className="md:col-span-2">
                <div className="flex gap-2">
                  <button className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white">
                    Leave a message
                  </button>
                  <button className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold">
                    Book a demo
                  </button>
                </div>
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  <input
                    placeholder="Full name*"
                    className="h-11 rounded-xl border border-slate-300 px-3"
                  />
                  <input
                    placeholder="Work email*"
                    className="h-11 rounded-xl border border-slate-300 px-3"
                  />
                  <input
                    placeholder="Company*"
                    className="h-11 rounded-xl border border-slate-300 px-3"
                  />
                  <input
                    placeholder="Role"
                    className="h-11 rounded-xl border border-slate-300 px-3"
                  />
                  <input
                    placeholder="Country"
                    className="h-11 rounded-xl border border-slate-300 px-3"
                  />
                  <input
                    placeholder="Monthly device volume"
                    className="h-11 rounded-xl border border-slate-300 px-3"
                  />
                  <select className="h-11 rounded-xl border border-slate-300 px-3 md:col-span-2">
                    <option>Device financing</option>
                    <option>Retailers and carriers</option>
                    <option>Corporate fleets</option>
                  </select>
                  <textarea
                    placeholder="Tell us about your goals and stack..."
                    className="h-28 rounded-xl border border-slate-300 px-3 py-2 md:col-span-2"
                  />
                </div>
                <button className="mt-4 w-full md:w-auto rounded-xl bg-black px-5 py-2 text-white text-sm font-semibold">
                  Send message
                </button>
              </div>

              <div className="space-y-4">
                <Card className="p-5">
                  <div className="font-semibold">What you get in the demo</div>
                  <ul className="mt-3 space-y-2 text-sm text-slate-700">
                    <li className="flex items-start gap-2">
                      <span className="mt-1">✓</span>
                      <span>End-to-end flow – onboarding, lock, nudge, unlock</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1">✓</span>
                      <span>iOS and Android parity, partial lock, emergency carve outs</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1">✓</span>
                      <span>API and SDK options for quick integration</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1">✓</span>
                      <span>Pricing and roll-out plan for your volumes</span>
                    </li>
                  </ul>
                </Card>
                <Card className="p-5">
                  <div className="font-semibold">Security and compliance</div>
                  <p className="mt-2 text-sm text-slate-600">
                    Encryption at rest and in transit, privacy-by-design data handling, full audit
                    logs, and configurable retention policies. Ask us about your local regulations.
                  </p>
                </Card>
              </div>
            </div>
          </Card>
        </Container>
      </section>
    </div>
  );
}
