import { rosettePath } from "@/lib/rosette";

const OUTER = rosettePath(32, 26, 4, 8);
const MIDDLE = rosettePath(32, 18, 3.4, 8, Math.PI);
const CORE = rosettePath(32, 9, 2, 8);

/** The Fintra mark: a small version of the hero's engraved rosette. */
export function RosetteMark({ className, coreClassName = "fill-coral" }: { className?: string; coreClassName?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round">
        <path d={OUTER} />
        <path d={MIDDLE} />
      </g>
      <path d={CORE} className={coreClassName} />
    </svg>
  );
}
