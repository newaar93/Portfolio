import { useState } from "react";
import { Link } from "react-router-dom";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";

const links = [
  { to: "/skills", label: "Skills" },
  { to: "/projects", label: "Projects" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-zinc-950/70 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <Link to="/" onClick={() => setOpen(false)}>
          <Logo />
        </Link>
        <ul className="flex items-center gap-3 text-sm text-zinc-400 sm:gap-6">
          {links.map((link) => (
            <li key={link.to} className="hidden sm:block">
              <Link
                to={link.to}
                className="relative py-1 font-semibold text-zinc-300 transition-colors hover:text-violet-400 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-violet-400 after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </Link>
            </li>
          ))}

          <li>
            <ThemeToggle />
          </li>
          <li>
            <Link
              to="/contact"
              className="rounded-full bg-violet-500 px-4 py-1.5 font-medium text-zinc-950 transition hover:bg-violet-400"
            >
              Hire me
            </Link>
          </li>
          <li className="sm:hidden">
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen(!open)}
              className="flex h-9 w-9 items-center justify-center rounded-lg text-zinc-100 transition hover:bg-white/10"
            >
              <svg
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                {open ? (
                  <path d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </li>
        </ul>
      </nav>

      {/* Mobile dropdown menu */}
      <div
        className={`sm:hidden overflow-hidden border-t border-white/5 bg-zinc-950/95 transition-all duration-300 ${
          open ? "max-h-96 opacity-100" : "max-h-0 border-t-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col px-6 py-3">
          {links.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                onClick={() => setOpen(false)}
                className="block py-3 text-base font-semibold text-zinc-100 transition-colors hover:text-violet-400"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
