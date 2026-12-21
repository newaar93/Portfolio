import { profile } from "../data/content";

export default function About() {
  const details = [
    { label: "Location", value: profile.location },
    { label: "Focus", value: "React · JavaScript · UI" },
  ];

  return (
    <section id="about" className="mx-auto max-w-5xl px-6 py-16">
      <p className="text-sm font-medium uppercase tracking-widest text-violet-400">
        About
      </p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight">A bit about me</h2>

      <div className="mt-10 grid items-start gap-8 md:grid-cols-[1.5fr_1fr]">
        <div className="space-y-4 border-l-2 border-violet-500/40 pl-5 text-lg leading-relaxed text-zinc-400">
          <p>
            I&apos;m a BCA student at{" "}
            <span className="text-zinc-100">
              La Grandee International College
            </span>
            . I got into coding purely out of my own interest. I started
            experimenting on my own, and never stopped building.
          </p>
          <p>
            My favorite part of frontend is{" "}
            <span className="text-violet-300">responsive design</span>: making
            an interface feel just right on any screen, from phone to desktop. I
            enjoy the details that make an app look good and work well
            everywhere.
          </p>
        </div>

        <dl className="space-y-4 rounded-2xl border border-zinc-800 bg-gradient-to-b from-zinc-900 to-zinc-950 p-6 text-sm transition duration-300 hover:-translate-y-1 hover:border-violet-500/50 hover:shadow-xl hover:shadow-violet-500/10">
          {details.map((item) => (
            <div
              key={item.label}
              className="flex justify-between gap-4 border-b border-zinc-800 pb-4"
            >
              <dt className="text-zinc-500">{item.label}</dt>
              <dd className="text-right text-zinc-200">{item.value}</dd>
            </div>
          ))}
          <div className="flex justify-between gap-4">
            <dt className="text-zinc-500">Status</dt>
            <dd className="flex items-center gap-2 text-violet-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-violet-400" />
              Seeking internship
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
