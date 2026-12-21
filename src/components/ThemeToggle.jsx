import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [light, setLight] = useState(
    () => localStorage.getItem("theme") === "light",
  );

  useEffect(() => {
    document.documentElement.classList.toggle("light", light);
    localStorage.setItem("theme", light ? "light" : "dark");
  }, [light]);

  return (
    <button
      type="button"
      onClick={() => setLight(!light)}
      aria-label={light ? "Switch to dark mode" : "Switch to light mode"}
      className="cursor-pointer rounded-full border border-zinc-700 px-2.5 py-1 transition hover:scale-110 hover:border-violet-400"
    >
      {light ? "🌙" : "☀️"}
    </button>
  );
}
