export function AnimatedBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Subtle radial glow orbs */}
      <div className="absolute -left-24 -top-28 h-[28rem] w-[28rem] rounded-full bg-indigo-500/15 blur-3xl animate-pulse-glow dark:bg-indigo-600/20" />
      <div className="absolute right-[-6rem] top-16 h-[24rem] w-[24rem] rounded-full bg-violet-500/15 blur-3xl animate-pulse-glow dark:bg-violet-600/20" />
      <div className="absolute bottom-[-8rem] left-1/3 h-[22rem] w-[22rem] rounded-full bg-indigo-400/10 blur-3xl dark:bg-indigo-500/15" />

      {/* Animated SVG architectural curves & grid */}
      <svg
        className="h-full w-full opacity-40 dark:opacity-55"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        viewBox="0 0 1440 900"
        fill="none"
      >
        <defs>
          <linearGradient id="arc-indigo" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6366F1" stopOpacity="0" />
            <stop offset="50%" stopColor="#8B5CF6" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
          </linearGradient>
          <pattern id="subtle-grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path
              d="M 48 0 L 0 0 0 48"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.06"
              strokeWidth="1"
            />
          </pattern>
        </defs>

        <rect width="1440" height="900" fill="url(#subtle-grid)" className="text-slate-400 dark:text-indigo-300" />

        <path
          d="M-80 640 C 260 440, 560 760, 920 520 C 1180 340, 1340 420, 1520 260"
          stroke="url(#arc-indigo)"
          strokeWidth="1.5"
          className="animate-dash-flow"
        />
        <path
          d="M-60 220 C 320 120, 620 340, 980 180 C 1200 80, 1360 150, 1500 90"
          stroke="url(#arc-indigo)"
          strokeWidth="1.2"
          className="animate-dash-flow"
        />
      </svg>
    </div>
  );
}
