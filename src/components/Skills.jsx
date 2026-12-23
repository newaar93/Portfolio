import { skillGroups } from "../data/content";

// Tech name → logo, brand colour (for the hover glow) and link
const TOOLS = {
  "JavaScript (ES2023)": {
    icon: "https://cdn.simpleicons.org/javascript/F7DF1E",
    color: "#F7DF1E",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
  },
  HTML: {
    icon: "https://cdn.simpleicons.org/html5/E34F26",
    color: "#E34F26",
    url: "https://developer.mozilla.org/en-US/docs/Web/HTML",
  },
  CSS: {
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
    color: "#2965F1",
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS",
  },
  React: {
    icon: "https://cdn.simpleicons.org/react/61DAFB",
    color: "#61DAFB",
    url: "https://react.dev",
  },
  "Tailwind CSS": {
    icon: "https://cdn.simpleicons.org/tailwindcss/06B6D4",
    color: "#06B6D4",
    url: "https://tailwindcss.com",
  },
  "Git & GitHub": {
    icon: "https://cdn.simpleicons.org/git/F05032",
    color: "#F05032",
    url: "https://github.com",
  },
  Vite: {
    icon: "https://cdn.simpleicons.org/vite/646CFF",
    color: "#646CFF",
    url: "https://vite.dev",
  },
  Vercel: {
    icon: "https://cdn.simpleicons.org/vercel/FFFFFF",
    color: "#A1A1AA",
    url: "https://vercel.com",
  },
  "Chrome DevTools": {
    icon: "https://cdn.simpleicons.org/googlechrome/4285F4",
    color: "#4285F4",
    url: "https://developer.chrome.com/docs/devtools",
  },
};

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-5xl px-6 py-16">
      <p className="text-sm font-medium uppercase tracking-widest text-violet-400">
        Skills
      </p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight">
        Tools I work with
      </h2>

      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        {skillGroups.map((group) => (
          <div
            key={group.label}
            className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6"
          >
            <h3 className="text-sm font-semibold uppercase tracking-wide text-zinc-300">
              {group.label}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => {
                const tool = TOOLS[item];
                const chipStyle =
                  "flex items-center gap-2 rounded-full border border-transparent bg-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-300";

                // No link/icon known for this item: show a plain chip
                if (!tool) {
                  return (
                    <li key={item} className={chipStyle}>
                      {item}
                    </li>
                  );
                }

                return (
                  <li key={item}>
                    <a
                      href={tool.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ "--c": tool.color }}
                      className={`group ${chipStyle} cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:border-[color:var(--c)] hover:text-zinc-100 hover:shadow-[0_8px_20px_-6px_var(--c)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400`}
                    >
                      <img
                        src={tool.icon}
                        alt=""
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:scale-125"
                      />
                      {item}
                      <span className="-ml-1 w-0 overflow-hidden opacity-0 transition-all duration-200 group-hover:ml-0 group-hover:w-3 group-hover:opacity-100">
                        ↗
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
