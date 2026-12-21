export default function Logo() {
  return (
    <span className="group inline-flex items-center gap-2">
      <svg
        viewBox="0 0 40 40"
        aria-hidden="true"
        className="h-9 w-9 transition duration-300 group-hover:-rotate-6 group-hover:scale-110"
      >
        <defs>
          <linearGradient id="logo-color" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#a78bfa" />
            <stop offset="100%" stopColor="#f0abfc" />
          </linearGradient>
        </defs>
        <rect width="40" height="40" rx="11" fill="url(#logo-color)" />
        <path
          d="M8 29 L14.5 11 L21 29 M10.8 22.5 H18.2 M25 29 V11 H28 a5 5 0 0 1 0 10 H25"
          fill="none"
          stroke="#09090b"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="font-bold tracking-tight text-zinc-100">
        Anush<span className="text-violet-400">.</span>
      </span>
    </span>
  );
}
