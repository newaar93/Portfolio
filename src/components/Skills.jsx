import { skillGroups } from "../data/content";

// Tech name → link. The icon is the favicon of that website.
// Add `icon: "..."` to any entry to use a different image instead.
const TOOLS = {
  "JavaScript (ES2023)": {
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
    icon: "https://cdn.simpleicons.org/javascript/F7DF1E",
  },
  HTML: {
    url: "https://developer.mozilla.org/en-US/docs/Web/HTML",
    icon: "https://cdn.simpleicons.org/html5/E34F26",
  },
  CSS: {
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  },
  React: { url: "https://react.dev" },
  "Tailwind CSS": { url: "https://tailwindcss.com" },
  "Git & GitHub": { url: "https://github.com" },
  Vite: { url: "https://vite.dev" },
  Vercel: { url: "https://vercel.com" },
  "Chrome DevTools": { url: "https://developer.chrome.com/docs/devtools" },
};

const faviconOf = (url) =>
  `https://www.google.com/s2/favicons?domain=${new URL(url).hostname}&sz=64`;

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

                // Unknown item: plain chip, nothing breaks
                if (!tool) {
                  return (
                    <li key={item} className={chipStyle}>
                      {item}
                    </li>
                  );
                }

                return (
                  // The li never moves, so the hover can't flicker
                  <li key={item} className="group">
                    <a
                      href={tool.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${chipStyle} cursor-pointer transition duration-200 group-hover:-translate-y-0.5 group-hover:border-violet-400 group-hover:bg-zinc-700 group-hover:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400`}
                    >
                      <img
                        src={tool.icon || faviconOf(tool.url)}
                        alt=""
                        className="h-4 w-4 rounded-sm bg-white p-px"
                      />
                      {item}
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
