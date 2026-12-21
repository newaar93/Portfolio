import { useState } from "react";
import { profile } from "../data/content";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    await navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const button =
    "rounded-lg px-6 py-3 font-medium transition hover:-translate-y-0.5";
  const outline = `${button} border border-zinc-700 text-zinc-200 hover:border-violet-400`;

  return (
    <section id="contact" className="mx-auto max-w-5xl px-6 py-24">
      <div className="rounded-3xl border border-violet-500/20 bg-gradient-to-b from-violet-500/10 to-transparent px-6 py-14 text-center">
        <p className="text-sm font-medium uppercase tracking-widest text-violet-400">
          Contact
        </p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight">
          Let&apos;s build something together
        </h2>
        <p className="mx-auto mt-4 max-w-md text-zinc-400">
          If you&apos;re hiring interns or just want to talk frontend, my inbox
          is open. I reply fast.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href={`mailto:${profile.email}`}
            className={`${button} break-all bg-violet-500 text-zinc-950 hover:bg-violet-400`}
          >
            {profile.email}
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className={`${outline} cursor-pointer`}
          >
            {copied ? "Copied ✓" : "Copy email"}
          </button>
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
      </div>
    </section>
  );
}
