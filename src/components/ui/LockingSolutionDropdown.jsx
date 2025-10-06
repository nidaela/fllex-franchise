import React, { useState, useRef, useEffect } from "react";
import { useLocation } from "react-router-dom";

const roles = [
  { id: "role-retailers", label: "For Retailers" },
  { id: "role-distributors", label: "For Distributors" },
  { id: "role-microfinance", label: "For Microfinance" },
  { id: "role-banks", label: "For Banks" },
  { id: "role-bnpl", label: "For BNPL Providers" },
  { id: "role-telcos", label: "For Telcos / Device Leasing" },
];

// Custom hook for outside click detection
const useOutsideClick = (ref, callback) => {
  useEffect(() => {
    const handleClickOutside = event => {
      if (ref.current && !ref.current.contains(event.target)) {
        callback();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [ref, callback]);
};

// Custom hook for escape key handling
const useEscapeKey = (callback, isOpen) => {
  useEffect(() => {
    const handleEscape = event => {
      if (event.key === "Escape" && isOpen) {
        callback();
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [callback, isOpen]);
};

export default function LockingSolutionDropdown() {
  const [open, setOpen] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const btnRef = useRef(null);
  const menuRef = useRef(null);
  const itemRefs = useRef([]);
  const location = useLocation();

  // Only show dropdown on locking-solution page
  const isLockingSolutionPage = location.pathname === "/locking-solution";

  useOutsideClick(menuRef, () => setOpen(false));
  useEscapeKey(() => {
    setOpen(false);
    setFocusedIndex(-1);
    btnRef.current?.focus();
  }, open);

  const navigateToSection = id => {
    setOpen(false);
    setFocusedIndex(-1);

    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      // Update URL hash
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  const handleKeyDown = event => {
    if (!open) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        setOpen(true);
        setFocusedIndex(0);
      }
      return;
    }

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        setFocusedIndex(prev => (prev < roles.length - 1 ? prev + 1 : 0));
        break;
      case "ArrowUp":
        event.preventDefault();
        setFocusedIndex(prev => (prev > 0 ? prev - 1 : roles.length - 1));
        break;
      case "Home":
        event.preventDefault();
        setFocusedIndex(0);
        break;
      case "End":
        event.preventDefault();
        setFocusedIndex(roles.length - 1);
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        if (focusedIndex >= 0) {
          navigateToSection(roles[focusedIndex].id);
        }
        break;
      case "Escape":
        event.preventDefault();
        setOpen(false);
        setFocusedIndex(-1);
        btnRef.current?.focus();
        break;
    }
  };

  const handleMouseEnter = () => {
    if (window.innerWidth >= 1024) {
      // Desktop only
      setOpen(true);
    }
  };

  const handleMouseLeave = () => {
    if (window.innerWidth >= 1024) {
      // Desktop only
      setOpen(false);
      setFocusedIndex(-1);
    }
  };

  const handleItemClick = role => {
    navigateToSection(role.id);
  };

  // Focus management
  useEffect(() => {
    if (open && focusedIndex >= 0 && itemRefs.current[focusedIndex]) {
      itemRefs.current[focusedIndex].focus();
    }
  }, [open, focusedIndex]);

  if (!isLockingSolutionPage) {
    return (
      <a
        href="/locking-solution"
        className="no-underline px-3 py-2 rounded-lg text-[15px] sm:text-base font-medium text-black/85 hover:text-black hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white motion-safe:transition-colors motion-safe:duration-200 min-h-[44px] inline-flex items-center"
        aria-label="Locking Solution"
      >
        Locking Solution
      </a>
    );
  }

  return (
    <div className="relative" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      <button
        ref={btnRef}
        className="no-underline px-3 py-2 rounded-lg text-[15px] sm:text-base font-medium text-black/85 hover:text-black hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white motion-safe:transition-colors motion-safe:duration-200 min-h-[44px] inline-flex items-center"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls="locking-solution-menu"
        onClick={() => setOpen(!open)}
        onKeyDown={handleKeyDown}
        aria-label="Locking Solution - Open menu"
      >
        Locking Solution
      </button>

      {open && (
        <div
          id="locking-solution-menu"
          ref={menuRef}
          role="menu"
          className="absolute left-0 mt-2 w-56 rounded-2xl border border-slate-200 bg-white shadow-xl z-50 animate-fade-in"
        >
          <ul className="py-2">
            {roles.map((role, index) => (
              <li key={role.id}>
                <button
                  ref={el => (itemRefs.current[index] = el)}
                  role="menuitem"
                  tabIndex={-1}
                  className={`w-full text-left px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 focus-visible:ring-offset-2 transition-colors duration-150 ${
                    focusedIndex === index ? "bg-slate-50" : ""
                  }`}
                  onClick={() => handleItemClick(role)}
                  onKeyDown={e => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleItemClick(role);
                    }
                  }}
                >
                  {role.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
