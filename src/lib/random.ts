/** Small seeded generator, so every "live" visual is repeatable and safe to prerender. */
export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A repeatable value in [0, 1) for a pair of integers. */
export function noise(a: number, b = 0) {
  return mulberry32(a * 7919 + b * 104729 + 17)();
}

/** A simulated price path scaled into [0, 1]. */
export function pricePath(length: number, seed: number) {
  const rand = mulberry32(seed);
  const raw: number[] = [];
  let value = 0;
  let drift = 0;
  for (let i = 0; i < length; i++) {
    drift = drift * 0.96 + (rand() - 0.5) * 0.09;
    value += drift + (rand() - 0.5) * 1.1;
    raw.push(value);
  }
  const min = Math.min(...raw);
  const span = Math.max(...raw) - min || 1;
  return raw.map((v) => Number(((v - min) / span).toFixed(4)));
}
