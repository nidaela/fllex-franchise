import React, { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";

const cx = (...c) => c.filter(Boolean).join(" ");

const links = [
  // Rutas de páginas creadas
  { to: "/", label: "Home" },
  { to: "/locking-solution", label: "Locking Solution" },
  { to: "/revenues", label: "Get revenues" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
  { to: "/lead-form", label: "Lead form" },
];

const landingAnchors = [
  // Anclas sólo cuando estás en "/"
  { href: "#overview", label: "Platform Overview" },
  { href: "#usecase", label: "Use case" },
  { href: "#faq", label: "FAQ" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const onLanding = pathname === "/";

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-slate-200">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="flex h-14 items-center justify-between">
          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-2">
            <div className="size-8 rounded-full bg-black text-white grid place-items-center font-bold">
              GM
            </div>
            <span className="font-semibold text-slate-900">GetMobi</span>
          </NavLink>

          {/* Desktop links */}
          <nav className="hidden lg:flex items-center gap-6 text-sm">
            {links.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  cx(
                    "text-slate-700 hover:underline",
                    isActive && "font-semibold text-slate-900 underline",
                  )
                }
              >
                {label}
              </NavLink>
            ))}

            {/* Anclas del landing: sólo visibles cuando estás en "/" */}
            {onLanding &&
              landingAnchors.map(({ href, label }) => (
                <a key={href} href={href} className="text-slate-700 hover:underline">
                  {label}
                </a>
              ))}
          </nav>

          {/* CTA */}
          <NavLink
            to="/contact#demo"
            className="hidden lg:inline-flex items-center justify-center rounded-xl bg-black px-4 py-2 text-sm font-semibold text-white hover:opacity-95 focus:outline-none focus:ring-4 focus:ring-slate-200"
          >
            Book a demo
          </NavLink>

          {/* Mobile burger */}
          <button
            className="lg:hidden inline-flex items-center justify-center rounded-md p-2 text-slate-700 hover:bg-slate-100"
            onClick={() => setOpen(v => !v)}
            aria-label="Open menu"
          >
            ☰
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="lg:hidden border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-3 space-y-2">
            {links.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  cx(
                    "block rounded-lg px-3 py-2 text-sm",
                    isActive
                      ? "bg-slate-100 font-semibold text-slate-900"
                      : "text-slate-700 hover:bg-slate-50",
                  )
                }
              >
                {label}
              </NavLink>
            ))}
            {onLanding &&
              landingAnchors.map(({ href, label }) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
                >
                  {label}
                </a>
              ))}
            <NavLink
              to="/contact#demo"
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-2 text-sm font-semibold text-white bg-black"
            >
              Book a demo
            </NavLink>
          </div>
        </div>
      )}
    </header>
  );
}
