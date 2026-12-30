// Draws the site's artwork and writes it to public/images.
// Run with: npm run art
import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const PLUM = "#2a0a1f";
const ROSE = "#f7c1ca";
const CORAL = "#ff5436";
const WHITE = "#ffffff";
const TEAL = "#0c7f6b";

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---- Engraved rosettes, one per system -----------------------------------

function ring(cx, cy, r, amp, petals, phase) {
  const steps = 420;
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * Math.PI * 2;
    const rr = r + amp * Math.sin(petals * t + phase);
    d += `${i ? "L" : "M"}${(cx + rr * Math.cos(t)).toFixed(1)} ${(cy + rr * Math.sin(t)).toFixed(1)}`;
  }
  return d + "Z";
}

function rosette({ ground, line, core, petals, twist, amp }) {
  const size = 640;
  const c = size / 2;
  const rings = 26;
  let body = `<rect width="${size}" height="${size}" fill="${ground}"/>`;
  for (let i = 0; i < rings; i++) {
    const k = i / (rings - 1);
    const r = 74 + k * 226;
    for (const dir of [1, -1]) {
      body += `<path d="${ring(c, c, r, amp * (0.35 + k), petals, dir * i * twist)}" fill="none" stroke="${line}" stroke-width="2.4" opacity="${(0.5 + 0.5 * k).toFixed(2)}"/>`;
    }
  }
  body += `<path d="${ring(c, c, 58, 9, petals, 0)}" fill="${core}"/>`;
  body += `<circle cx="${c}" cy="${c}" r="20" fill="${ground}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">${body}</svg>`;
}

const rosettes = {
  bsbt: { ground: CORAL, line: PLUM, core: WHITE, petals: 6, twist: 0.2, amp: 20 },
  yantra: { ground: PLUM, line: ROSE, core: CORAL, petals: 12, twist: 0.16, amp: 13 },
  quant: { ground: ROSE, line: PLUM, core: CORAL, petals: 5, twist: 0.13, amp: 24 },
  rms: { ground: TEAL, line: WHITE, core: ROSE, petals: 8, twist: 0.24, amp: 15 },
  backoffice: { ground: "#5a1740", line: "#ff9d8a", core: WHITE, petals: 16, twist: 0.1, amp: 9 },
};

// ---- Banyan tree for the wealth section ----------------------------------

function banyan() {
  const W = 1600;
  const H = 1200;
  const horizon = 930;
  const rand = rng(41);
  const limbs = [];
  const tips = [];

  const grow = (x, y, angle, length, width, depth) => {
    const bend = (rand() - 0.5) * 0.5;
    const mx = x + Math.cos(angle + bend) * length * 0.5;
    const my = y + Math.sin(angle + bend) * length * 0.5;
    const ex = x + Math.cos(angle) * length;
    const ey = y + Math.sin(angle) * length;
    limbs.push({ d: `M${x.toFixed(1)} ${y.toFixed(1)}Q${mx.toFixed(1)} ${my.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`, width, depth });
    if (depth <= 3) tips.push([ex, ey, depth]);
    if (depth === 0) return;
    const count = depth > 4 ? 3 : 2;
    for (let i = 0; i < count; i++) {
      const spread = (i / (count - 1) - 0.5) * 1.35 + (rand() - 0.5) * 0.35;
      // Banyans reach sideways, so pull each limb towards the horizontal.
      let next = angle + spread;
      next += (Math.cos(next) >= 0 ? -0.12 - next : -Math.PI + 0.12 - next) * 0.16;
      grow(ex, ey, next, length * (0.72 + rand() * 0.14), width * 0.62, depth - 1);
    }
  };

  const base = 800;
  for (const [dx, a, w] of [[-46, -1.95, 62], [0, -1.55, 78], [48, -1.15, 60]]) grow(base + dx, horizon + 6, a, 205, w, 6);

  const canopy = { back: "", mid: "", front: "" };
  for (const [x, y] of tips) {
    const s = 26 + rand() * 40;
    const blob = (dx, dy, k) =>
      `<ellipse cx="${(x + dx).toFixed(1)}" cy="${(y + dy).toFixed(1)}" rx="${(s * k * 1.35).toFixed(1)}" ry="${(s * k * 0.8).toFixed(1)}"/>`;
    canopy.back += blob(8, 14, 1.15);
    if (rand() > 0.35) canopy.mid += blob(-4, -4, 0.8);
    if (rand() > 0.6) canopy.front += blob(-16, -18, 0.42);
  }

  let roots = "";
  for (const [x, y, depth] of tips) {
    if (depth < 2 || rand() > 0.42 || y > horizon - 120) continue;
    const sway = (rand() - 0.5) * 26;
    const reach = rand() > 0.45 ? horizon + 4 + rand() * 18 : y + 120 + rand() * 200;
    roots += `<path d="M${x.toFixed(1)} ${y.toFixed(1)}Q${(x + sway).toFixed(1)} ${((y + reach) / 2).toFixed(1)} ${(x + sway * 0.4).toFixed(1)} ${reach.toFixed(1)}" stroke-width="${(2 + rand() * 7).toFixed(1)}"/>`;
  }

  const wood = limbs
    .sort((a, b) => a.depth - b.depth)
    .map((l) => `<path d="${l.d}" stroke-width="${Math.max(2, l.width).toFixed(1)}"/>`)
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f58f93"/><stop offset=".55" stop-color="#fbc0bd"/><stop offset="1" stop-color="#fff0ea"/></linearGradient>
    <linearGradient id="land" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7d2a50"/><stop offset="1" stop-color="#3b0f2b"/></linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#sky)"/>
  <circle cx="1130" cy="700" r="205" fill="#fff7f2"/>
  <path d="M0 860Q260 770 560 850T1120 835T1600 800V1200H0Z" fill="#e48b97"/>
  <path d="M0 905Q380 850 800 900T1600 880V1200H0Z" fill="#b95a78"/>
  <rect y="${horizon}" width="${W}" height="${H - horizon}" fill="url(#land)"/>
  <ellipse cx="770" cy="${horizon + 58}" rx="520" ry="42" fill="#2a0a1f" opacity=".75"/>
  <g fill="#6a1f48">${canopy.back}</g>
  <g fill="none" stroke="#3a0f2a" stroke-linecap="round">${roots}</g>
  <g fill="none" stroke="#2a0a1f" stroke-linecap="round">${wood}</g>
  <g fill="#8f2f58">${canopy.mid}</g>
  <g fill="#d6627a">${canopy.front}</g>
</svg>`;
}

// ---- Share card -----------------------------------------------------------

function shareCard() {
  let body = `<rect width="1200" height="630" fill="${PLUM}"/>`;
  for (let i = 0; i < 64; i++) {
    const k = i / 63;
    const color = i % 9 === 0 ? CORAL : ROSE;
    body += `<path d="${ring(760, 315, 40 + k * 560, 5 + k * 46, 12, i * 0.11)}" fill="none" stroke="${color}" stroke-width="1.6" opacity="${(0.95 - k * 0.55).toFixed(2)}"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">${body}</svg>`;
}

await mkdir("public/images/systems", { recursive: true });
await Promise.all([
  ...Object.entries(rosettes).map(([id, spec]) =>
    sharp(Buffer.from(rosette(spec))).webp({ quality: 86 }).toFile(`public/images/systems/${id}.webp`),
  ),
  sharp(Buffer.from(banyan())).webp({ quality: 86 }).toFile("public/images/banyan.webp"),
  sharp(Buffer.from(shareCard())).png({ palette: true }).toFile("src/app/opengraph-image.png"),
]);
console.log("Artwork written to public/images");
