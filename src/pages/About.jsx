import React from "react";
import Container from "@/components/ui/Container";
import Card from "@/components/ui/Card";

const Pill = ({ children }) => (
  <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
    {children}
  </span>
);

const Metric = ({ value, label }) => (
  <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 shadow-sm">
    <span className="text-slate-900 font-extrabold">{value}</span>
    <span className="text-slate-500 text-sm">{label}</span>
  </div>
);

const StatPill = ({ k, v }) => (
  <span className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm">
    <span className="text-slate-400">{k}</span>
    <span className="font-bold text-slate-900">{v}</span>
  </span>
);

const LogoTile = ({ children = "Logo" }) => (
  <div className="h-20 rounded-2xl border border-slate-200 bg-white shadow-sm grid place-items-center text-slate-400">
    {" "}
    {children}{" "}
  </div>
);

const TeamCard = ({ name, role, bio }) => (
  <Card className="p-6 md:p-8">
    <div className="rounded-2xl bg-slate-100/70 text-slate-400 grid place-items-center h-64 md:h-72">
      Headshot
    </div>
    <div className="mt-5">
      <div className="text-lg font-semibold text-slate-900">{name}</div>
      <div className="text-sm text-slate-600">{role}</div>
      <p className="mt-2 text-sm text-slate-600">{bio}</p>
      <a href="#" className="mt-3 inline-block underline text-slate-800">
        LinkedIn
      </a>
    </div>
  </Card>
);

export default function About() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* HERO */}
      <section className="pt-10 pb-8">
        <Container>
          <div className="grid gap-8 md:gap-10 md:grid-cols-2">
            <div>
              <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight">
                About GetMobi
              </h1>
              <p className="mt-4 text-slate-600 text-lg">
                We power smartphone financing with device lock tech that cuts loss and boosts
                on-time payments across iOS and Android.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  className="rounded-xl bg-black px-4 py-2 text-white text-sm font-semibold"
                  href="#contact"
                >
                  Book a call
                </a>
                <a
                  className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold"
                  href="#results"
                >
                  See results
                </a>
              </div>
            </div>
            <Card className="p-6">
              <div className="h-full w-full rounded-xl border border-dashed border-slate-200 grid place-items-center text-slate-400">
                Illustration - risk down, payments up
              </div>
            </Card>
          </div>
        </Container>
      </section>

      {/* MISSION */}
      <section className="py-6">
        <Container>
          <Card className="p-6 md:p-10">
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">Our mission</h2>
                <p className="mt-3 text-slate-600">
                  Our mission is to make smartphones affordable without spiking risk. We combine
                  scoring, device lock, and disciplined ops so partners sell more while defaults
                  drop. The outcome is simple – fewer losses, better collections, and stronger unit
                  economics for lenders, retailers, and distributors.
                </p>
                <div className="mt-6 flex flex-wrap gap-4">
                  <Metric value="-32%" label="defaults" />
                  <Metric value="2.1x" label="sell-through" />
                  <Metric value="74%" label="on-time payments" />
                </div>
                <p className="mt-4 text-sm text-slate-500">
                  Replace metrics with your verified numbers before launch.
                </p>
              </div>
              <Card className="p-4">
                <div className="h-72 md:h-96 rounded-xl border border-dashed border-slate-200 grid place-items-center text-slate-400">
                  Line chart - default rate trending down
                </div>
              </Card>
            </div>
          </Card>
        </Container>
      </section>

      {/* USE CASES + RESULTS */}
      <section id="results" className="py-6">
        <Container>
          <Card className="p-6 md:p-8">
            <h3 className="text-3xl font-extrabold text-slate-900">Use cases and results</h3>
            <p className="mt-1 text-slate-600">
              Real outcomes from deployments across lending and retail networks.
            </p>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              <Card className="p-6">
                <div className="text-xl font-semibold text-slate-900">
                  Retailers - instant POS financing
                </div>
                <p className="mt-2 text-slate-600">
                  Offer on-the-spot financing with device lock as collateral and automated
                  reminders.
                </p>
                <div className="mt-4">
                  <StatPill k="conversion" v="+18%" />
                </div>
                <a href="#" className="mt-4 inline-block underline">
                  Read case
                </a>
              </Card>
              <Card className="p-6">
                <div className="text-xl font-semibold text-slate-900">
                  Distributors - inventory turns with risk control
                </div>
                <p className="mt-2 text-slate-600">
                  Accelerate sell-through for partners while keeping loss under control through lock
                  tech and playbooks.
                </p>
                <div className="mt-4">
                  <StatPill k="sell-through" v="2.8x" />
                </div>
                <a href="#" className="mt-4 inline-block underline">
                  Read case
                </a>
              </Card>
              <Card className="p-6">
                <div className="text-xl font-semibold text-slate-900">
                  Microfinance - device nudges for collections
                </div>
                <p className="mt-2 text-slate-600">
                  Gentle lock states and contextual prompts that improve repayment discipline
                  without hurting NPS.
                </p>
                <div className="mt-4">
                  <StatPill k="NPL" v="-34%" />
                </div>
                <a href="#" className="mt-4 inline-block underline">
                  Read case
                </a>
              </Card>
            </div>
          </Card>
        </Container>
      </section>

      {/* TRUSTED BY PARTNERS */}
      <section className="py-6">
        <Container>
          <Card className="p-6 md:p-8">
            <h3 className="text-3xl font-extrabold text-slate-900">Trusted by partners</h3>
            <p className="mt-1 text-slate-600">Logos are monochrome – hover to reveal notes.</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
              <LogoTile>Logo 1</LogoTile>
              <LogoTile>Logo 2</LogoTile>
              <LogoTile>Logo 3</LogoTile>
              <LogoTile>Logo 4</LogoTile>
              <LogoTile>Logo 5</LogoTile>
              <LogoTile>Logo 6</LogoTile>
            </div>
            <blockquote className="mt-8 italic text-slate-700">
              "GetMobi helped us scale financing while keeping risk in check."
            </blockquote>
            <div className="text-sm text-slate-500">Name – Role – Company</div>
          </Card>
        </Container>
      </section>

      {/* TEAM */}
      <section className="py-6">
        <Container>
          <Card className="p-6 md:p-8">
            <h3 className="text-3xl font-extrabold text-slate-900">Our team</h3>
            <p className="mt-1 text-slate-600">People who build and operate the platform.</p>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              <TeamCard
                name="Victor Kimarskiy"
                role="CEO"
                bio="Fintech entrepreneur, partnerships and growth"
              />
              <TeamCard
                name="Yuriy Daybov"
                role="CTO"
                bio="20+ years in software, platform security and scale"
              />
              <TeamCard
                name="Anastasia Khmeleva"
                role="Systems Analyst"
                bio="Enterprise flows, integrations, QA discipline"
              />
            </div>
          </Card>
        </Container>
      </section>
    </div>
  );
}
