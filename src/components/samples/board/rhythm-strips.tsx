import { cn } from "@/lib/cn";

const strips = [
  { name: "High frequency", gap: 9, bar: 3, seconds: 5, ours: false },
  { name: "Medium frequency", gap: 74, bar: 26, seconds: 13, ours: true },
  { name: "Low frequency", gap: 560, bar: 60, seconds: 60, ours: false },
];

/** Three tapes running past. Each bar is a trade, so the spacing is the frequency. */
export function RhythmStrips() {
  return (
    <div className="mt-10 grid gap-3" role="img" aria-label="Three tapes with trades as bars: high frequency is dense, medium is evenly spaced, low is sparse">
      {strips.map((strip) => (
        <div key={strip.name} className="grid items-center gap-x-5 gap-y-1 sm:grid-cols-[10.5rem_1fr]">
          <span className={cn("text-lg", strip.ours && "font-extrabold")}>{strip.name}</span>
          <div className={cn("overflow-hidden", strip.ours ? "h-24 bg-[#ffcc00]" : "h-12 bg-[#ececec]")}>
            <div
              className="h-full motion-reduce:!animate-none"
              style={{
                // Twice the visible width plus whole repeats, so the loop has no seam.
                width: `${Math.ceil(2480 / (strip.gap + strip.bar)) * (strip.gap + strip.bar) * 2}px`,
                backgroundImage: `linear-gradient(to right, #0f0f0f ${strip.bar}px, transparent ${strip.bar}px)`,
                backgroundSize: `${strip.gap + strip.bar}px 100%`,
                animation: `strip ${strip.seconds * 3}s linear infinite`,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
