import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-zinc-950/70 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <a href="#top">
          <Logo />
        </a>
        <ul className="flex items-center gap-6 text-sm text-zinc-400">
          {links.map((link) => (
            <li key={link.href} className="hidden sm:block">
              <a
                href={link.href}
                className="relative py-1 font-semibold text-zinc-300 transition-colors hover:text-violet-400 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-violet-400 after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            </li>
          ))}

          <li>
            <ThemeToggle />
          </li>
          <li>
            <a
              href="#contact"
              className="rounded-full bg-violet-500 px-4 py-1.5 font-medium text-zinc-950 transition hover:bg-violet-400"
            >
              Hire me
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
