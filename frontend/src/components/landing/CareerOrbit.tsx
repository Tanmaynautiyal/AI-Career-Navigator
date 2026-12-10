import { Info } from "lucide-react";

import { cn } from "@/utils/cn";

interface CareerOrbitProps {
  className?: string;
}

/**
 * Reusable hero visual rendering the animated particle-orbit SVG from /public/career-particle-orbit.svg.
 * Preserves all native SVG animations, glowing particles, orbital rings, floating labels,
 * and reduced-motion accessibility preferences while blending seamlessly into dark backgrounds.
 */
export function CareerOrbit({ className }: CareerOrbitProps) {
  return (
    <div className={cn("relative mx-auto w-full max-w-[680px] select-none", className)}>
      {/* Ambient Midnight Indigo aura behind the orbital sphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-indigo-600/25 via-violet-500/20 to-indigo-400/10 blur-3xl animate-pulse-glow motion-reduce:animate-none"
      />

      <div
        className={cn(
          "relative overflow-hidden rounded-2xl",
          "bg-[#030304] shadow-2xl ring-1 ring-slate-900/10 dark:bg-transparent dark:shadow-none dark:ring-0",
        )}
      >
        <img
          src="/career-particle-orbit.svg"
          alt="Animated AI Career Navigator particle sphere with orbital rings and floating feature labels"
          loading="eager"
          decoding="async"
          className="block h-auto w-full object-contain dark:mix-blend-lighten"
          style={{
            WebkitMaskImage:
              "radial-gradient(ellipse 96% 94% at 50% 50%, #000 84%, transparent 100%)",
            maskImage:
              "radial-gradient(ellipse 96% 94% at 50% 50%, #000 84%, transparent 100%)",
          }}
        />
      </div>

      {/* Zero-Trust status pill */}
      <div className="mx-auto mt-3 flex w-fit items-center gap-2 rounded-full border border-slate-200/80 bg-daylight-surface/85 px-4 py-1.5 text-xs text-slate-600 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/80 dark:text-slate-300">
        <Info className="h-3.5 w-3.5 shrink-0 text-indigo-400" />
        <span>
          <strong className="font-semibold text-daylight-primary dark:text-indigo-300">
            Zero-Trust Input:
          </strong>{" "}
          Resume text is sanitized and never executed as AI instructions.
        </span>
      </div>
    </div>
  );
}
