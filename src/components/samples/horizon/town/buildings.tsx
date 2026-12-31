import type { ReactNode } from "react";
import type { SystemId } from "@/content/platform";
import { noise } from "@/lib/random";
import { Block, Drum, LeftPatch, paint, points, project, RightPatch, S } from "./iso";

// Every building stands on the same lot: x 0.6 to 3.4, y 6.6 to 9.4.

function Lab() {
  return (
    <>
      <Block x={0.8} y={6.8} w={1.7} d={1.7} h={3.6} />
      {Array.from({ length: 30 }, (_, n) => {
        const c = n % 5;
        const r = Math.floor(n / 5);
        const heat = Math.max(0, 1 - Math.hypot(c - 3, (r - 3) * 0.8) / 3) * 0.85 + noise(c, r) * 0.15;
        return <LeftPatch key={n} y={8.5} x={0.92 + c * 0.3} w={0.24} z={0.75 + r * 0.44} h={0.34} fill={`color-mix(in oklab, #ff6a3d ${Math.round(heat * 100)}%, #7f9bff)`} />;
      })}
      {[0, 1, 2, 3, 4].map((r) => (
        <RightPatch key={r} x={2.5} y={7} d={1.3} z={1 + r * 0.5} h={0.22} fill="#eef3ff" />
      ))}
      <Block x={1.1} y={7.1} z={3.6} w={0.9} d={0.9} h={0.3} fill="cobalt" />
      <Block x={2.6} y={7.4} w={0.8} d={2} h={0.9} fill="cobalt" />
      <Block x={0.8} y={8.7} w={1.5} d={0.7} h={0.5} fill="ink" />
    </>
  );
}

function ReplayTower() {
  const spool = project(2, 7.9, 3.75);
  return (
    <>
      <Drum x={2} y={7.9} r={1.4} h={0.6} fill="ink" />
      <Drum x={2} y={7.9} z={0.6} r={1.05} h={0.8} />
      <Drum x={2} y={7.9} z={1.4} r={1.05} h={0.35} fill="cobalt" />
      <Drum x={2} y={7.9} z={1.75} r={1.05} h={0.8} />
      <Drum x={2} y={7.9} z={2.55} r={1.05} h={0.35} fill="coral" />
      <Drum x={2} y={7.9} z={2.9} r={1.05} h={0.6} />
      <Drum x={2} y={7.9} z={3.5} r={1.3} h={0.25} fill="cobalt" />
      {[0, 1, 2].map((i) => {
        const a = (i / 3) * Math.PI * 2 + 0.5;
        return <ellipse key={i} cx={spool.x + Math.cos(a) * 0.75 * 1.2247 * S} cy={spool.y + Math.sin(a) * 0.75 * 0.7071 * S} rx={0.33 * 1.2247 * S} ry={0.33 * 0.7071 * S} fill="#1b3cc9" />;
      })}
      <ellipse cx={spool.x} cy={spool.y} rx={8} ry={4.6} fill="#fff" />
    </>
  );
}

function ControlTower() {
  return (
    <>
      <Block x={0.8} y={6.8} w={2.4} d={1.9} h={1} />
      {[0, 1, 2, 3].map((i) => (
        <LeftPatch key={i} y={8.7} x={1 + i * 0.55} w={0.36} z={0.32} h={0.4} fill="#2b56ff" />
      ))}
      <Block x={1.5} y={7.1} z={1} w={1} d={1} h={2} />
      <Block x={1.2} y={6.8} z={3} w={1.6} d={1.6} h={0.8} fill="ink" />
      <LeftPatch y={8.4} x={1.3} w={1.4} z={3.2} h={0.42} fill="#8fd0ff" />
      <RightPatch x={2.8} y={6.9} d={1.4} z={3.2} h={0.42} fill="#5c9fe0" />
      <Block x={1.1} y={6.7} z={3.8} w={1.8} d={1.8} h={0.16} />
      <Block x={1.9} y={7.5} z={3.96} w={0.12} d={0.12} h={0.9} fill="coral" />
    </>
  );
}

function Works() {
  return (
    <>
      <Drum x={1.2} y={7.1} z={1.5} r={0.3} h={2.1} />
      <Drum x={1.2} y={7.1} z={2.9} r={0.3} h={0.3} fill="coral" />
      <Drum x={2} y={7.1} z={1.5} r={0.3} h={1.6} />
      <Drum x={2} y={7.1} z={2.5} r={0.3} h={0.3} fill="coral" />
      <Block x={0.7} y={6.7} w={2.6} d={2.4} h={1.9} fill="cobalt" />
      {[0, 1, 2, 3, 4].map((i) => (
        <LeftPatch key={i} y={9.1} x={0.9 + i * 0.47} w={0.3} z={0.25} h={1.25} fill={i === 2 ? "#ffd2c2" : "#dbe5ff"} />
      ))}
      <RightPatch x={3.3} y={6.95} d={1.9} z={1.15} h={0.4} fill="#9bb2ff" />
      <Block x={0.95} y={8} z={1.9} w={2.1} d={0.55} h={0.12} fill="ink" />
      {[0, 1, 2, 3].map((i) => (
        <Block key={i} x={1.05 + i * 0.52} y={8.1} z={2.02} w={0.34} d={0.34} h={0.34} fill="coral" />
      ))}
    </>
  );
}

function Archive() {
  const slabs = [
    { x: 0.7, y: 6.8, w: 2.6, d: 2.4, h: 0.62, fill: "white" },
    { x: 0.85, y: 6.7, w: 2.3, d: 2.35, h: 0.5, fill: "cobalt" },
    { x: 0.7, y: 6.9, w: 2.4, d: 2.1, h: 0.62, fill: "white" },
    { x: 1, y: 6.8, w: 2.1, d: 2.1, h: 0.42, fill: "coral" },
    { x: 0.85, y: 6.9, w: 2.1, d: 1.9, h: 0.62, fill: "white" },
    { x: 1.05, y: 7, w: 1.8, d: 1.7, h: 0.4, fill: "ink" },
  ] as const;
  return (
    <>
      {slabs.map((slab, i) => {
        const z = slabs.slice(0, i).reduce((sum, s) => sum + s.h, 0);
        return (
          <g key={i}>
            <Block {...slab} z={z} />
            {slab.fill === "white" &&
              [0.16, 0.32, 0.46].map((line) => <LeftPatch key={line} y={slab.y + slab.d} x={slab.x + 0.1} w={slab.w - 0.2} z={z + line} h={0.03} fill="#7f9bff" />)}
          </g>
        );
      })}
    </>
  );
}

export const buildings: Record<SystemId, () => ReactNode> = {
  quant: Lab,
  bsbt: ReplayTower,
  rms: ControlTower,
  yantra: Works,
  backoffice: Archive,
};

/** The near half of the risk gate; it is drawn after the order so the order passes under it. */
export function Gate({ open }: { open: boolean }) {
  return (
    <>
      <Block x={1.85} y={9.3} w={0.3} d={0.3} h={1.5} fill="ink" />
      <Block x={1.85} y={10.5} w={0.3} d={0.3} h={1.5} fill="ink" />
      <Block x={1.8} y={9.2} z={1.5} w={0.4} d={1.7} h={0.35} fill="coral" />
      <RightPatch x={2.2} y={9.85} d={0.4} z={1.58} h={0.19} fill={open ? "#7fd8b4" : "#ffffff"} />
    </>
  );
}

export function Lot({ active }: { active: boolean }) {
  return <polygon points={points([0.5, 6.5], [3.5, 6.5], [3.5, 9.5], [0.5, 9.5])} fill={active ? "#2b56ff" : "#b9cafb"} className="transition-[fill] duration-500" />;
}

export function OrderCube() {
  return (
    <>
      <polygon points={points([-0.3, -0.2], [0.3, -0.2], [0.42, 0.36], [-0.2, 0.36])} fill="#b3c3f2" />
      <Block x={-0.26} y={-0.26} w={0.52} d={0.52} h={0.52} fill="coral" />
      <polygon points={points([-0.06, -0.26, 0.52], [0.08, -0.26, 0.52], [0.08, 0.26, 0.52], [-0.06, 0.26, 0.52])} fill={paint.white.top} />
      <LeftPatch y={0.26} x={-0.06} w={0.14} z={0} h={0.52} fill="#ffd2c2" />
    </>
  );
}
