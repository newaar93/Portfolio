import { useEffect, useState } from "react";
import { profile } from "../data/content";

const words = ["fast.", "accessible.", "responsive.", "user-friendly."];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(words[0]);
  const [deleting, setDeleting] = useState(true);

  useEffect(() => {
    // no typing for people who turn off motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const word = words[index];
    const finished = !deleting && text === word;
    const delay = finished ? 1500 : deleting ? 50 : 90;

    const id = setTimeout(() => {
      if (finished) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setIndex((index + 1) % words.length);
      } else {
        setText(word.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, delay);

    return () => clearTimeout(id);
  }, [text, deleting, index]);

  const button =
    "rounded-lg px-5 py-2.5 font-medium transition hover:-translate-y-0.5";
  const outline = `${button} border border-zinc-700 text-zinc-200 hover:border-violet-400`;

  return (
    <section
      id="top"
      className="mx-auto flex max-w-5xl flex-col items-start gap-6 px-6 pb-24 pt-36"
    >
      <span className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-300">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-violet-400" />
        </span>
        Open to internships
      </span>

      <h1 className="animate-fade-up delay-100 text-4xl font-bold tracking-tight sm:text-6xl">
        Hi, I&apos;m {profile.name.split(" ")[0]}.
        <span className="mt-2 block text-zinc-400">
          I build React web apps that are
        </span>
        <span className="sr-only">fast, accessible and responsive.</span>
        <span aria-hidden className="block">
          <span className="bg-gradient-to-r from-violet-400 to-fuchsia-300 bg-clip-text text-transparent">
            {text || "\u00A0"}
          </span>
          <span className="animate-pulse text-violet-400">|</span>
        </span>
      </h1>

      <p className="animate-fade-up delay-200 max-w-xl text-lg text-zinc-400">
        Frontend developer based in {profile.location}, focused on crafting
        clean, user-friendly interfaces. Currently looking for an internship
        where I can ship real products and grow fast.
      </p>

      <div className="animate-fade-up delay-300 flex flex-wrap items-center gap-4">
        <a
          href="#projects"
          className={`${button} bg-violet-500 text-zinc-950 hover:bg-violet-400`}
        >
          View my work
        </a>
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          className={outline}
        >
          GitHub
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
          className={outline}
        >
          LinkedIn
        </a>
      </div>
    </section>
  );
}
