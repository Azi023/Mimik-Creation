import { useId } from "react";
import { cn } from "@/lib/utils";

/**
 * Hand-drawn doodle motifs ported from the static prototype.
 * All strokes use currentColor — set the color at the usage site
 * (typically `text-primary`), never hardcode it here.
 */

interface DoodleProps {
  className?: string;
}

/** Curved arrow swooping up-right (prototype .doodle-arrow-1). */
export const DoodleArrowUp = ({ className }: DoodleProps) => (
  <svg viewBox="0 0 100 100" fill="none" className={className} aria-hidden="true">
    <path d="M10 90 C 10 30, 40 10, 90 20" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
    <path d="M70 10 L 90 20 L 75 40" stroke="currentColor" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Curved arrow swooping down-left (prototype .doodle-arrow-2). */
export const DoodleArrowDown = ({ className }: DoodleProps) => (
  <svg viewBox="0 0 100 100" fill="none" className={className} aria-hidden="true">
    <path d="M90 10 C 90 70, 60 90, 10 80" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
    <path d="M30 90 L 10 80 L 25 60" stroke="currentColor" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

interface CircularBadgeProps {
  /** Repeated around the circle; keep the trailing separator. */
  text?: string;
  className?: string;
}

/** Spinning circular text badge (prototype .circular-badge). Disc uses currentColor. */
export const CircularBadge = ({
  text = "VIEW OUR WORK • VIEW OUR WORK • ",
  className,
}: CircularBadgeProps) => {
  const pathId = useId();

  return (
    <div
      className={cn("animate-spin-slow motion-reduce:animate-none text-primary", className)}
      aria-hidden="true"
    >
      <svg viewBox="0 0 100 100" className="h-full w-full">
        <defs>
          <path id={pathId} d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" />
        </defs>
        <circle cx="50" cy="50" r="45" fill="currentColor" />
        <text fontSize="12" fontWeight="bold" fill="hsl(var(--background))" letterSpacing="2">
          <textPath href={`#${pathId}`}>{text}</textPath>
        </text>
        <path
          d="M40 60 L60 40 M60 40 L45 40 M60 40 L60 55"
          stroke="hsl(var(--background))"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    </div>
  );
};
