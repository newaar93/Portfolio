import { useEffect, useRef, useState } from "react";
import { projects } from "../data/content";

function StatusBadge({ status }) {
  const live = status === "live";
  const color = live
    ? "border-violet-500/30 bg-violet-500/10 text-violet-300"
    : "border-amber-500/30 bg-amber-500/10 text-amber-300";

  return (
    <span
      className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${color}`}
    >
      {live ? "Live" : "In progress"}
    </span>
  );
}

function ProjectCard({ project }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  // fade the card in when it scrolls into view
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  // move the glow with the mouse
  function moveGlow(e) {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - box.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - box.top}px`);
  }

  return (
    <div
      ref={ref}
      className={`transition duration-700 motion-reduce:transition-none ${
        visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      }`}
    >
      <article
        onMouseMove={moveGlow}
        className="group relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/50 transition duration-300 hover:-translate-y-1 hover:border-violet-500/50 hover:shadow-2xl hover:shadow-violet-500/10"
      >
        <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(350px_at_var(--x)_var(--y),rgba(139,92,246,0.12),transparent)] opacity-0 transition group-hover:opacity-100" />

        <div className="overflow-hidden">
          {project.image ? (
            <img
              src={project.image}
              alt={`${project.title} screenshot`}
              className="aspect-[16/6] w-full object-cover transition duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex aspect-[16/6] items-center justify-center bg-gradient-to-br from-violet-500/15 via-zinc-900 to-zinc-950 text-6xl">
              {project.emoji}
            </div>
          )}
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="text-xl font-semibold">{project.title}</h3>
            <StatusBadge status={project.status} />
          </div>

          <p className="mt-3 text-zinc-400">{project.description}</p>

          <ul className="mt-4 space-y-2">
            {project.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-2 text-sm text-zinc-300"
              >
                <span className="mt-0.5 text-violet-400">▹</span>
                {highlight}
              </li>
            ))}
          </ul>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-zinc-800 px-3 py-1 text-xs text-zinc-300"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="relative z-20 mt-6 flex flex-wrap gap-3">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg bg-violet-500 px-4 py-2 text-sm font-medium text-zinc-950 transition hover:bg-violet-400"
              >
                Live demo ↗
              </a>
            ) : (
              <span className="rounded-lg border border-zinc-800 px-4 py-2 text-sm text-zinc-500">
                Live demo coming soon
              </span>
            )}
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-zinc-700 px-4 py-2 text-sm font-medium text-zinc-200 transition hover:border-violet-400"
            >
              Code ↗
            </a>
          </div>
        </div>
      </article>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-5xl px-6 py-16">
      <p className="text-sm font-medium uppercase tracking-widest text-violet-400">
        Projects
      </p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight">
        Things I&apos;ve built
      </h2>

      <div className="mt-10 grid gap-8">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}
