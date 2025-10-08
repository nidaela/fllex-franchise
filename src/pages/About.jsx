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

const TeamCard = ({ name, role, bio, photo, linkedin }) => (
  <article>
    <Card className="p-6 md:p-8">
      {photo ? (
        <img
          src={photo}
          alt={`Headshot of ${name}`}
          className="h-64 md:h-72 w-full rounded-2xl object-cover bg-slate-100"
          loading="lazy"
          decoding="async"
        />
      ) : (
        <div
          className="h-64 md:h-72 w-full rounded-2xl bg-slate-100/70 border border-slate-200 flex items-center justify-center text-slate-400"
          role="img"
          aria-label={`${name} headshot placeholder`}
        >
          Headshot
        </div>
      )}
      <div className="mt-5">
        <h3 className="text-lg font-semibold text-slate-900">{name}</h3>
        <p className="text-sm text-slate-600">{role}</p>
        <p className="mt-2 text-sm text-slate-600">{bio}</p>
        {linkedin && (
          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-slate-800 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-slate-500"
            aria-label={`Open ${name}'s LinkedIn profile in a new tab`}
            title={`LinkedIn – ${name}`}
          >
            <span>LinkedIn</span>
          </a>
        )}
      </div>
    </Card>
  </article>
);

const teamMembers = [
  {
    name: "Victor Kirnarskiy",
    role: "CEO",
    bio: "Fintech entrepreneur, partnerships and growth",
    photo: "/images/victor-kirnarskiy  .jpeg",
    linkedin: "https://www.linkedin.com/in/kirnarskiy/",
  },
  {
    name: "Yuriy Daybov",
    role: "CTO",
    bio: "20+ years in software, platform security and scale",
    photo: "/images/yuriy-daybov.jpeg",
    linkedin: "https://www.linkedin.com/in/daybov/",
  },
  {
    name: "Anastasia Khmeleva",
    role: "Systems Analyst",
    bio: "Enterprise flows, integrations, QA discipline",
    photo: null,
    linkedin: "https://linkedin.com/in/anastasia-khmeleva",
  },
  {
    name: "Daniil Gusman",
    role: "Product & designer",
    bio: "Built 2 similar products in CIS, UX / UI expert and designer.",
    photo: null,
    linkedin: "https://linkedin.com/in/daniil-gusman",
  },
  {
    name: "Ikar Shlegel",
    role: "R&D engineer",
    bio: "Apple-certified engineer and MDM solutions expert across all OS and platforms.",
    photo: "/images/Ikar-Shlegel.jpeg",
    linkedin: "https://www.linkedin.com/in/ikar-shlegel-85b298192/",
  },
  {
    name: "Georgy Nizhnichenko",
    role: "GTM lead, LatAm sales",
    bio: "6 years of international go-to-market in B2B2C. Spanish speaker (critical for our launch in MX).",
    photo: "/images/georgy-nizhnichenko.jpeg",
    linkedin: "https://www.linkedin.com/in/georgy-nizhnichenko-3a2554335/",
  },
  {
    name: "Oleg Radchenko",
    role: "TBD",
    bio: "Role description coming soon.",
    photo: "/images/Oleg-Radchenko .jpeg",
    linkedin: "https://www.linkedin.com/in/oleg-radchenko-b41889263/",
  },
  {
    name: "Pavel Tratsiakou",
    role: "TBD",
    bio: "Role description coming soon.",
    photo: "/images/Pavel-Tratsiakou.jpeg",
    linkedin: "https://www.linkedin.com/in/mojnonejnee/",
  },
  {
    name: "Vadim Kudryashov",
    role: "TBD",
    bio: "Role description coming soon.",
    photo: "/images/Vadim-Kudryashov.jpeg",
    linkedin: "https://www.linkedin.com/in/vadimkudryashov-it/",
  },
];

export default function About() {
  const SHOW_TEAM = false;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* HERO */}
      <section
        id="about-hero"
        className="min-h-screen pt-24 md:pt-24 pb-12 md:pb-16 bg-transparent"
        aria-labelledby="about-hero-title"
      >
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-8 md:gap-12">
            {/* Columna de texto */}
            <div className="md:col-span-6 md:self-start md:mt-4 lg:mt-6">
              <h1
                id="about-hero-title"
                className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight"
              >
                About GetMobi
              </h1>
              <p className="mt-4 text-slate-600 text-lg">
                We power smartphone financing with device lock tech that cuts loss and boosts
                on-time payments across iOS and Android.
              </p>
              <nav
                className="mt-6 flex flex-wrap items-center gap-3"
                aria-label="About primary actions"
              >
                <a
                  className="rounded-xl bg-[#B0CD01] text-black px-4 py-2 text-sm font-semibold hover:bg-[#9BB300] active:bg-[#9BB300] focus-visible:ring-4 focus-visible:ring-[#B0CD01]/30 focus-visible:ring-offset-2 focus-visible:ring-offset-white shadow-[0_1px_0_rgba(0,0,0,0.04)]"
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
              </nav>
            </div>

            {/* Columna de imagen */}
            <div className="md:col-span-6 flex justify-center md:justify-end md:self-end md:mt-12 lg:mt-16">
              <img
                src="/images/about-getmobi.svg"
                alt="Illustration of device lock dashboard showing smartphone financing solutions"
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="w-full h-auto max-w-[520px] object-contain mx-auto md:mx-0 select-none pointer-events-none"
              />
            </div>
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
              <figure className="flex justify-center md:justify-end">
                <img
                  src="/images/mission.svg"
                  alt="Mission: defaults down, sell-through up, on-time payments up"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto max-w-[620px] mx-auto md:mx-0 object-contain select-none pointer-events-none"
                />
              </figure>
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

      {/* TEAM */}
      {SHOW_TEAM && (
        <section className="py-6">
          <Container>
            <Card className="p-6 md:p-8">
              <h3 className="text-3xl font-extrabold text-slate-900">Our team</h3>
              <p className="mt-1 text-slate-600">People who build and operate the platform.</p>
              <div className="mt-6 grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                {teamMembers.map(member => (
                  <TeamCard
                    key={member.name}
                    name={member.name}
                    role={member.role}
                    bio={member.bio}
                    photo={member.photo}
                    linkedin={member.linkedin}
                  />
                ))}
              </div>
            </Card>
          </Container>
        </section>
      )}
    </div>
  );
}
