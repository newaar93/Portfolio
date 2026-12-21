const services = [
  {
    title: "Website development",
    text: "Fast, responsive websites for businesses and personal brands.",
  },
  {
    title: "React web apps",
    text: "Interactive tools and dashboards built with reusable components.",
  },
  {
    title: "UI redesign",
    text: "A cleaner, mobile-friendly look for an existing website.",
  },
];

// moves the glow to where the mouse is
function moveGlow(e) {
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - box.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - box.top}px`);
}

export default function Services() {
  return (
    <section
      id="services"
      className="mx-auto max-w-5xl scroll-mt-20 px-6 py-20"
    >
      <h2 className="mb-8 text-3xl font-bold tracking-tight">Services</h2>
      <div className="grid gap-5 md:grid-cols-3">
        {services.map((s) => (
          <div
            key={s.title}
            onMouseMove={moveGlow}
            className="group relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 transition hover:-translate-y-1 hover:border-violet-400/60"
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(220px_at_var(--x)_var(--y),rgba(139,92,246,0.18),transparent)] opacity-0 transition group-hover:opacity-100" />
            <h3 className="relative mb-2 text-lg font-semibold text-zinc-100">
              {s.title}
            </h3>
            <p className="relative text-sm text-zinc-400">{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
