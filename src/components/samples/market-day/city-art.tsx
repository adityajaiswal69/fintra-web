import { mulberry32 } from "@/lib/random";

const HORIZON = 668;

interface Tower {
  x: number;
  w: number;
  h: number;
  cap: number;
}

function skyline(seed: number, min: number, max: number, step: number): Tower[] {
  const rand = mulberry32(seed);
  const towers: Tower[] = [];
  for (let x = -30; x < 1640; ) {
    const w = Math.round(step * (0.55 + rand() * 0.8));
    // Taller towards the right, so the left side stays open for the headline.
    const lift = 0.45 + 0.55 * Math.min(1, x / 1100);
    towers.push({ x, w, h: Math.round((min + rand() * (max - min)) * lift), cap: Math.floor(rand() * 4) });
    x += w + Math.round(rand() * 8);
  }
  return towers;
}

const FAR = skyline(4, 60, 250, 46);
const NEAR = skyline(12, 40, 170, 62);

const LIGHTS = (() => {
  const rand = mulberry32(77);
  const lit: { x: number; y: number }[] = [];
  for (const tower of NEAR) {
    for (let y = HORIZON - tower.h + 14; y < HORIZON - 12; y += 15) {
      for (let x = tower.x + 7; x < tower.x + tower.w - 9; x += 12) if (rand() > 0.56) lit.push({ x, y });
    }
  }
  return lit;
})();

function Towers({ towers, fill }: { towers: Tower[]; fill: string }) {
  return (
    <g fill={fill}>
      {towers.map((t) => {
        const top = HORIZON - t.h;
        const mid = t.x + t.w / 2;
        return (
          <g key={t.x}>
            <rect x={t.x} y={top} width={t.w} height={t.h + 4} />
            {t.cap === 0 && <rect x={t.x + t.w * 0.22} y={top - 16} width={t.w * 0.56} height={17} />}
            {t.cap === 1 && <path d={`M${t.x} ${top + 1}L${t.x + t.w} ${top - 20}V${top + 1}Z`} />}
            {t.cap === 2 && <rect x={mid - 1.5} y={top - 34} width={3} height={35} />}
          </g>
        );
      })}
    </g>
  );
}

/** One pylon of the cable-stayed bridge, with its fan of cables. */
function Pylon({ x, top, reach, deck }: { x: number; top: number; reach: number; deck: number }) {
  const cables = Array.from({ length: 11 }, (_, i) => {
    const k = (i + 1) / 11;
    const y = top + 14 + (1 - k) * 100;
    return `M${x} ${y.toFixed(1)}L${(x - k * reach).toFixed(1)} ${deck}M${x} ${y.toFixed(1)}L${(x + k * reach).toFixed(1)} ${deck}`;
  }).join("");
  const fork = top + 130;
  return (
    <g fill="none" stroke="currentColor">
      <path d={cables} strokeWidth={1.4} opacity={0.75} />
      <path d={`M${x} ${top}V${fork}L${x - 30} ${deck}L${x - 20} ${deck + 78}M${x} ${fork}L${x + 30} ${deck}L${x + 20} ${deck + 78}`} strokeWidth={9} strokeLinejoin="round" />
    </g>
  );
}

interface CityArtProps {
  far: string;
  near: string;
  sea: string;
  seaLight: string;
  bridge: string;
  bridgeShade: string;
}

/** Mumbai's seafront: skyline, water and the sea link. Drawn once per time of day. */
export function CityArt({ far, near, sea, seaLight, bridge, bridgeShade }: CityArtProps) {
  const deck = 640;
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <Towers towers={FAR} fill={far} />
      <Towers towers={NEAR} fill={near} />
      <rect y={HORIZON} width={1600} height={232} fill={sea} />
      <rect y={HORIZON} width={1600} height={5} fill={seaLight} />
      <g stroke={seaLight} strokeWidth={3} strokeLinecap="round" className="animate-[drift_9s_linear_infinite]">
        {[712, 742, 776, 814, 858].map((y, row) =>
          Array.from({ length: 16 }, (_, i) => (
            <path key={`${y}-${i}`} d={`M${i * 120 + row * 37} ${y}h${22 + row * 9}`} opacity={0.35 + row * 0.08} />
          )),
        )}
      </g>
      <g style={{ color: bridge }}>
        {Array.from({ length: 21 }, (_, i) => (
          <rect key={i} x={i * 82 - 10} y={deck + 8} width={11} height={62} fill={bridgeShade} />
        ))}
        <Pylon x={1320} top={410} reach={150} deck={deck} />
        <Pylon x={950} top={336} reach={205} deck={deck} />
        <rect y={deck - 2} width={1600} height={13} fill="currentColor" />
        <rect y={deck + 10} width={1600} height={6} fill={bridgeShade} />
      </g>
    </svg>
  );
}

export function CityLights() {
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <path d={LIGHTS.map((l) => `M${l.x} ${l.y}h5v7h-5z`).join("")} fill="#ffd76a" />
      <g fill="#ffe9b0">
        {Array.from({ length: 40 }, (_, i) => (
          <circle key={i} cx={i * 41 + 8} cy={632} r={3.2} />
        ))}
      </g>
      <circle cx={950} cy={332} r={5} fill="#ff6a4d" />
      <circle cx={1320} cy={406} r={5} fill="#ff6a4d" />
    </svg>
  );
}
