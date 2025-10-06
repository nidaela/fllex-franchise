import { NavLink, Link } from "react-router-dom";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/revenues", label: "Get revenues" },
  { to: "/lead-form", label: "Lead form" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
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
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200" role="banner">
      <div className="mx-auto max-w-6xl px-4 md:px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3" aria-label="GetMobi – Home">
          <div className="size-8 rounded-full bg-black text-white grid place-items-center font-bold">
            GM
          </div>
          <div className="font-semibold">GetMobi</div>
        </Link>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-6">
          {NAV.map(item => (
            <NavLink key={item.to} to={item.to} className={linkClasses} aria-label={item.label}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <Link
          to="/contact"
          className="rounded-xl bg-[#B0CD01] text-black px-4 py-2 text-sm font-semibold hover:bg-[#9BB300] active:bg-[#9BB300] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#B0CD01]/30 focus-visible:ring-offset-2 focus-visible:ring-offset-white shadow-[0_1px_0_rgba(0,0,0,0.04)] transition-colors min-h-[44px] inline-flex items-center"
          aria-label="Book a demo"
        >
          Book a demo
        </Link>
      </div>
    </header>
  );
}
