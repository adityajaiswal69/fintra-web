/** A closed ring of soft petals as SVG path data, centred on (c, c). */
export function rosettePath(c: number, radius: number, depth: number, petals: number, phase = 0) {
  const steps = petals * 10;
  let d = "";
  for (let i = 0; i < steps; i++) {
    const t = (i / steps) * Math.PI * 2;
    const r = radius + depth * Math.sin(petals * t + phase);
    d += `${i ? "L" : "M"}${(c + r * Math.cos(t)).toFixed(2)} ${(c + r * Math.sin(t)).toFixed(2)}`;
  }
  return `${d}Z`;
}
