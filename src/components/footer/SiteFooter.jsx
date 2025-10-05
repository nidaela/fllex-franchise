import { Link } from "react-router-dom";

const LINKS = {
  about: [
    { label: "Platform Overview", href: "/#overview" },
    { label: "Use case", href: "/#use-cases" },
    { label: "FAQ", href: "/#faq" },
  ],
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/getmobi" },
    { label: "Facebook", href: "https://www.facebook.com/getmobi.me" },
    { label: "Telegram", href: "https://t.me/getmobi_me" },
  ],
  addressLines: ["FDBC0289 Compass Building,", "Al Shohada road, Ras Al Khaimah, UAE"],
  email: "hello@getmobi.me",
  phone: "+971551533288",
  copyright: "© 2025 GetMobi FZ-LLC. All rights reserved",
};

export default function SiteFooter() {
  return (
    <footer role="contentinfo" className="w-full border-t border-slate-200 mt-12">
      <div className="mx-auto max-w-6xl px-4 md:px-6 py-12">
        {/* Top row */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Col 1: Logo */}
          <div className="flex flex-col gap-4">
            <Link to="/" aria-label="GetMobi — Home" className="inline-flex items-center">
              <img
                src="/GetMobi-logo.svg"
                alt="GetMobi"
                className="h-7 w-auto block"
                loading="lazy"
                decoding="async"
                width="0"
                height="0"
              />
            </Link>
          </div>

          {/* Col 2: About */}
          <nav aria-label="About" className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold tracking-wide text-slate-600 uppercase">About</h3>
            <ul className="space-y-2">
              {LINKS.about.map(it => (
                <li key={it.label}>
                  <a href={it.href} className="text-sm text-slate-600 hover:underline">
                    {it.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Col 3: Contact us */}
          <nav aria-label="Contact us" className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold tracking-wide text-slate-600 uppercase">
              Contact us
            </h3>
            <ul className="space-y-2">
              {LINKS.socials.map(it => (
                <li key={it.label}>
                  <a
                    href={it.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-slate-600 hover:underline"
                  >
                    {it.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Divider */}
        <hr className="my-8 border-slate-200" />

        {/* Bottom row */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 text-sm">
          <p className="text-slate-500">{LINKS.copyright}</p>

          <address className="not-italic text-slate-500">
            {LINKS.addressLines.map(l => (
              <div key={l}>{l}</div>
            ))}
          </address>

          <div className="flex flex-col gap-1 md:items-end">
            <a
              href={`mailto:${LINKS.email}`}
              className="text-slate-600 hover:underline"
              aria-label="Email"
            >
              {LINKS.email}
            </a>
            <a
              href={`tel:${LINKS.phone.replace(/\s+/g, "")}`}
              className="text-slate-600 hover:underline"
              aria-label="Phone"
            >
              {LINKS.phone}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
