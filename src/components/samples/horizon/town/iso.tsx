export const S = 34;

/** Isometric projection of a ground position and height. */
export function project(x: number, y: number, z = 0) {
  return { x: (x - y) * 0.866 * S, y: (x + y) * 0.5 * S - z * S };
}

type Point = [x: number, y: number, z?: number];
export function points(...list: Point[]) {
  return list
    .map(([x, y, z]) => project(x, y, z))
    .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(" ");
}

export const paint = {
  white: { top: "#ffffff", left: "#dfe7ff", right: "#9bb2ff" },
  cobalt: { top: "#6f8dff", left: "#2b56ff", right: "#1b3cc9" },
  ink: { top: "#2a386f", left: "#111a3e", right: "#080d24" },
  coral: { top: "#ff9d7c", left: "#ff6a3d", right: "#d44b20" },
  tree: { top: "#7fd8b4", left: "#35b98a", right: "#1c8f68" },
};
export type Paint = keyof typeof paint;

interface BlockProps {
  x: number;
  y: number;
  z?: number;
  w: number;
  d: number;
  h: number;
  fill?: Paint;
}

export function Block({ x, y, z = 0, w, d, h, fill = "white" }: BlockProps) {
  const c = paint[fill];
  const X = x + w;
  const Y = y + d;
  const Z = z + h;
  return (
    <>
      <polygon points={points([x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z])} fill={c.top} />
      <polygon points={points([x, Y, Z], [X, Y, Z], [X, Y, z], [x, Y, z])} fill={c.left} />
      <polygon points={points([X, y, Z], [X, Y, Z], [X, Y, z], [X, y, z])} fill={c.right} />
    </>
  );
}

/** A flat patch on the left-facing wall at depth `y`. */
export function LeftPatch({ y, x, w, z, h, fill }: { y: number; x: number; w: number; z: number; h: number; fill: string }) {
  return <polygon points={points([x, y, z + h], [x + w, y, z + h], [x + w, y, z], [x, y, z])} fill={fill} />;
}

/** A flat patch on the right-facing wall at `x`. */
export function RightPatch({ x, y, d, z, h, fill }: { x: number; y: number; d: number; z: number; h: number; fill: string }) {
  return <polygon points={points([x, y, z + h], [x, y + d, z + h], [x, y + d, z], [x, y, z])} fill={fill} />;
}

export function Drum({ x, y, z = 0, r, h, fill = "white" }: { x: number; y: number; z?: number; r: number; h: number; fill?: Paint }) {
  const c = paint[fill];
  const base = project(x, y, z);
  const rx = r * 1.2247 * S;
  const ry = r * 0.7071 * S;
  const top = base.y - h * S;
  return (
    <>
      <path d={`M${base.x - rx} ${top}V${base.y}A${rx} ${ry} 0 0 0 ${base.x + rx} ${base.y}V${top}Z`} fill={c.left} />
      <path d={`M${base.x + rx * 0.25} ${top}V${base.y + ry * 0.968}A${rx} ${ry} 0 0 0 ${base.x + rx} ${base.y}V${top}Z`} fill={c.right} />
      <ellipse cx={base.x} cy={top} rx={rx} ry={ry} fill={c.top} />
    </>
  );
}

export function Tree({ x, y, size = 1 }: { x: number; y: number; size?: number }) {
  const p = project(x, y);
  const r = 11 * size;
  return (
    <g>
      <ellipse cx={p.x + 7 * size} cy={p.y + 1} rx={r} ry={r * 0.45} fill="#a9bbf0" />
      <path d={`M${p.x} ${p.y}v${-20 * size}`} stroke="#111a3e" strokeWidth={3 * size} />
      <ellipse cx={p.x} cy={p.y - 26 * size} rx={r} ry={r * 1.25} fill={paint.tree.left} />
      <path d={`M${p.x + r * 0.1} ${p.y - 26 * size - r * 1.245}a${r * 0.92} ${r * 1.245} 0 0 1 0 ${r * 2.49}a${r * 0.5} ${r * 1.245} 0 0 0 0 ${-r * 2.49}`} fill={paint.tree.right} />
    </g>
  );
}
