import React, { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import LockingSolutionDropdown from "@/components/ui/LockingSolutionDropdown";

const cx = (...c) => c.filter(Boolean).join(" ");

const links = [
  // Rutas de páginas creadas
  { to: "/", label: "Home" },
  { to: "/revenues", label: "Get revenues" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
  { to: "/lead-form", label: "Lead form" },
];

const landingAnchors = [
  // Anclas sólo cuando estás en "/"
];

const linkClasses = ({ isActive }) =>
  [
    // tamaño ligeramente mayor y color negro por defecto
    "no-underline px-3 py-2 rounded-lg",
    "text-[15px] sm:text-base font-medium",
    "text-black/85 hover:text-black",

    // interacción atractiva sin subrayar: pill sutil en hover
    "hover:bg-slate-100",

    // activo: resaltar página actual con pill y semibold
    isActive ? "bg-slate-100 text-black font-semibold ring-1 ring-slate-200" : "",

    // accesibilidad y UX
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-500",
    "focus-visible:ring-offset-2 focus-visible:ring-offset-white",
    "motion-safe:transition-colors motion-safe:duration-200",
    "min-h-[44px] inline-flex items-center", // área táctil adecuada
  ].join(" ");

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const onLanding = pathname === "/";

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200" role="banner">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="flex h-14 items-center justify-between">
          {/* Logo */}
          <NavLink to="/" aria-label="GetMobi – Home" className="inline-flex items-center">
            <img
              src="/GetMobi-logo.svg"
              alt="GetMobi"
              className="h-7 md:h-8 w-auto block"
              loading="eager"
              decoding="async"
              width="0"
              height="0"
            />
          </NavLink>

          {/* Desktop links */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-6">
            {/* Home */}
            <NavLink key="/" to="/" className={linkClasses} aria-label="Home">
              Home
            </NavLink>

            {/* Locking Solution Dropdown */}
            <LockingSolutionDropdown />

            {/* Rest of the links */}
            {links
              .filter(link => link.to !== "/")
              .map(({ to, label }) => (
                <NavLink key={to} to={to} className={linkClasses} aria-label={label}>
                  {label}
                </NavLink>
              ))}

            {/* Anclas del landing: sólo visibles cuando estás en "/" */}
            {onLanding &&
              landingAnchors.map(({ href, label }) => (
                <a
                  key={href}
                  href={href}
                  className="no-underline px-3 py-2 rounded-lg text-[15px] sm:text-base font-medium text-black/85 hover:text-black hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white motion-safe:transition-colors motion-safe:duration-200 min-h-[44px] inline-flex items-center"
                  aria-label={label}
                >
                  {label}
                </a>
              ))}
          </nav>

          {/* CTA */}
          <NavLink
            to="/contact"
            className="hidden lg:inline-flex items-center justify-center rounded-xl bg-[#B0CD01] text-black px-4 py-2 text-sm font-semibold hover:bg-[#9BB300] active:bg-[#9BB300] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#B0CD01]/30 focus-visible:ring-offset-2 focus-visible:ring-offset-white shadow-[0_1px_0_rgba(0,0,0,0.04)] transition-colors min-h-[44px]"
            aria-label="Book a demo"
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
            {/* Home */}
            <NavLink
              key="/"
              to="/"
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                cx(
                  "block rounded-lg px-3 py-2 text-[15px] font-medium min-h-[44px] inline-flex items-center no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white motion-safe:transition-colors motion-safe:duration-200",
                  isActive
                    ? "bg-slate-100 font-semibold text-black ring-1 ring-slate-200"
                    : "text-black/85 hover:text-black hover:bg-slate-100",
                )
              }
              aria-label="Home"
            >
              Home
            </NavLink>

            {/* Mobile Locking Solution Dropdown */}
            <div onClick={() => setOpen(false)}>
              <LockingSolutionDropdown />
            </div>

            {/* Rest of the links */}
            {links
              .filter(link => link.to !== "/")
              .map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    cx(
                      "block rounded-lg px-3 py-2 text-[15px] font-medium min-h-[44px] inline-flex items-center no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white motion-safe:transition-colors motion-safe:duration-200",
                      isActive
                        ? "bg-slate-100 font-semibold text-black ring-1 ring-slate-200"
                        : "text-black/85 hover:text-black hover:bg-slate-100",
                    )
                  }
                  aria-label={label}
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
                  className="block rounded-lg px-3 py-2 text-[15px] font-medium text-black/85 hover:text-black hover:bg-slate-100 min-h-[44px] inline-flex items-center no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white motion-safe:transition-colors motion-safe:duration-200"
                  aria-label={label}
                >
                  {label}
                </a>
              ))}
            <NavLink
              to="/contact"
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-2 text-sm font-semibold text-black bg-[#B0CD01] hover:bg-[#9BB300] active:bg-[#9BB300] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#B0CD01]/30 focus-visible:ring-offset-2 focus-visible:ring-offset-white shadow-[0_1px_0_rgba(0,0,0,0.04)] transition-colors min-h-[44px] inline-flex items-center no-underline"
              aria-label="Book a demo"
            >
              Book a demo
            </NavLink>
          </div>
        </div>
      )}
    </header>
  );
}
