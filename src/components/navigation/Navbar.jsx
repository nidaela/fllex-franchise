import { NavLink, Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/50 border-b border-slate-200/60">
      <div className="mx-auto max-w-6xl px-4 md:px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="size-8 rounded-full bg-black text-white grid place-items-center font-bold">
            GM
          </div>
          <div className="font-semibold">GetMobi</div>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm">
          {/* NEW: link to Locking Solution (Home) */}
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `hover:text-ink ${isActive ? "text-ink font-semibold" : "text-slate-700"}`
            }
          >
            Locking Solution
          </NavLink>

          {/* NEW: Get revenues link */}
          <NavLink
            to="/revenues"
            className={({ isActive }) =>
              `hover:text-ink ${isActive ? "text-ink font-semibold" : "text-slate-700"}`
            }
          >
            Get revenues
          </NavLink>

          {/* Lead form link */}
          <NavLink
            to="/lead"
            className={({ isActive }) =>
              `hover:text-ink ${isActive ? "text-ink font-semibold" : "text-slate-700"}`
            }
          >
            Lead form
          </NavLink>

          {/* keep other links */}
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `hover:text-ink ${isActive ? "text-ink font-semibold" : "text-slate-700"}`
            }
          >
            About
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `hover:text-ink ${isActive ? "text-ink font-semibold" : "text-slate-700"}`
            }
          >
            Contact
          </NavLink>
        </nav>

        <Link
          to="/contact"
          className="rounded-xl bg-black px-4 py-2 text-white text-sm font-semibold"
        >
          Book a demo
        </Link>
      </div>
    </header>
  );
}
