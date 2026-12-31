import type { SystemId } from "@/content/platform";
import { noise, pricePath } from "@/lib/random";

const TICKS = pricePath(46, 8);

/** What is printed on each plate: a flat picture of the system's job. */
export function PlateArt({ id }: { id: SystemId }) {
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full" aria-hidden="true">
      {id === "bsbt" && (
        <g fill="#0a3a2c">
          {TICKS.map((v, i) => (
            <circle key={i} cx={36 + i * 7.3} cy={330 - v * 260} r={i === TICKS.length - 1 ? 13 : 5} />
          ))}
        </g>
      )}
      {id === "yantra" && (
        <g>
          {Array.from({ length: 9 }, (_, i) => (
            <rect key={i} x={40} y={42 + i * 36} width={Math.round(70 + noise(i, 9) * 250)} height={22} rx={5} fill={i < 4 ? "#ff9d6c" : "#d8cbff"} />
          ))}
        </g>
      )}
      {id === "quant" && (
        <g>
          {Array.from({ length: 49 }, (_, n) => {
            const c = n % 7;
            const r = Math.floor(n / 7);
            const heat = Math.exp(-(((c - 4) / 2) ** 2) - ((r - 3) / 1.7) ** 2);
            return <rect key={n} x={34 + c * 48} y={34 + r * 48} width={42} height={42} rx={7} fill="#0a3a2c" opacity={Number((0.08 + heat * 0.92).toFixed(2))} />;
          })}
        </g>
      )}
      {id === "rms" && (
        <g>
          {[0.6, 0.86, 0.42, 0.74, 0.52].map((v, i) => (
            <g key={i}>
              <rect x={40} y={50 + i * 64} width={320} height={34} rx={8} fill="#ffffff" opacity={0.55} />
              <rect x={40} y={50 + i * 64} width={v * 320} height={34} rx={8} fill="#0a3a2c" />
            </g>
          ))}
          <rect x={312} y={34} width={6} height={332} fill="#ffffff" />
        </g>
      )}
      {id === "backoffice" && (
        <g stroke="#0a3a2c" strokeWidth={6} strokeLinecap="round" fill="none">
          {Array.from({ length: 6 }, (_, i) => (
            <g key={i}>
              <path d={`M40 ${66 + i * 54}h${Math.round(70 + noise(i, 4) * 70)}M212 ${66 + i * 54}h56`} opacity={0.45} />
              <path d={`M318 ${66 + i * 54}l12 12 24 -26`} />
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}
