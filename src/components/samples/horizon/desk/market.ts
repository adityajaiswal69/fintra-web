import { mulberry32 } from "@/lib/random";

export interface Bar {
  /** Minute since the first open. */
  t: number;
  o: number;
  h: number;
  l: number;
  c: number;
  v: number;
}

export interface Instrument {
  id: string;
  name: string;
  start: number;
  swing: number;
  digits: number;
  seed: number;
}

/** Made-up instruments, so nothing here can be mistaken for a real quote. */
export const instruments: Instrument[] = [
  { id: "INDEX", name: "Sample index", start: 24180, swing: 7.5, digits: 2, seed: 14 },
  { id: "BANKS", name: "Sample banks", start: 51640, swing: 19, digits: 2, seed: 5 },
  { id: "METAL", name: "Sample metal", start: 912, swing: 0.62, digits: 2, seed: 33 },
  { id: "ENERGY", name: "Sample energy", start: 2874, swing: 1.7, digits: 2, seed: 71 },
  { id: "RUPEE", name: "Sample rupee", start: 84.2, swing: 0.012, digits: 4, seed: 29 },
];

export const timeframes = [
  { minutes: 1, label: "1m" },
  { minutes: 5, label: "5m" },
  { minutes: 15, label: "15m" },
  { minutes: 60, label: "1h" },
];

/** 09:15 to 15:30. */
export const SESSION = 375;
const HISTORY = SESSION * 20 + 210;
const FUTURE = 900;
export const TICKS_PER_BAR = 8;

const cache = new Map<string, Bar[]>();

function minutes(instrument: Instrument) {
  const known = cache.get(instrument.id);
  if (known) return known;
  const rand = mulberry32(instrument.seed);
  const bars: Bar[] = [];
  let price = instrument.start;
  let drift = 0;
  for (let t = 0; t < HISTORY + FUTURE; t++) {
    const inDay = t % SESSION;
    // Busy at the open and the close, quiet over lunch.
    const pace = 0.65 + 1.1 * Math.exp(-inDay / 28) + 0.6 * Math.exp(-(SESSION - inDay) / 40);
    drift = drift * 0.97 + (rand() - 0.5) * 0.13;
    const pull = ((instrument.start - price) / instrument.swing) * 0.0012;
    const o = price;
    const c = o + (drift + pull + (rand() - 0.5) * 3.1) * instrument.swing * pace;
    const h = Math.max(o, c) + rand() * 0.8 * instrument.swing * pace;
    const l = Math.min(o, c) - rand() * 0.8 * instrument.swing * pace;
    bars.push({ t, o, h, l, c, v: pace * (0.45 + rand() * 0.9) });
    price = c;
  }
  cache.set(instrument.id, bars);
  return bars;
}

/** Minute bars up to `tick`; the last one is still forming. */
function until(instrument: Instrument, tick: number) {
  const all = minutes(instrument);
  const step = tick % (FUTURE * TICKS_PER_BAR);
  const last = HISTORY + Math.floor(step / TICKS_PER_BAR);
  const part = (step % TICKS_PER_BAR) + 1;
  const full = all[last];
  const done = part / TICKS_PER_BAR;
  const wave = Math.sin(part * 2.4 + last) * (1 - done) * 0.7;
  const c = Math.min(full.h, Math.max(full.l, full.o + (full.c - full.o) * done + wave * (full.h - full.l)));
  const forming: Bar = { t: full.t, o: full.o, h: Math.max(full.o, c), l: Math.min(full.o, c), c, v: full.v * done };
  return { all, last, forming };
}

export function bars(instrument: Instrument, minutesPerBar: number, tick: number, count: number, skip = 0): Bar[] {
  const { all, last, forming } = until(instrument, tick);
  const out: Bar[] = [];
  const lastGroup = Math.floor(last / minutesPerBar) - skip;
  for (let g = Math.max(0, lastGroup - count + 1); g <= lastGroup; g++) {
    const from = g * minutesPerBar;
    const to = Math.min(from + minutesPerBar - 1, last);
    const bar: Bar = { t: from, o: all[from].o, h: -Infinity, l: Infinity, c: 0, v: 0 };
    for (let i = from; i <= to; i++) {
      const minute = i === last ? forming : all[i];
      bar.h = Math.max(bar.h, minute.h);
      bar.l = Math.min(bar.l, minute.l);
      bar.c = minute.c;
      bar.v += minute.v;
    }
    out.push(bar);
  }
  return out;
}

export function quote(instrument: Instrument, tick: number) {
  const { all, last, forming } = until(instrument, tick);
  const previousClose = all[Math.floor(last / SESSION) * SESSION - 1].c;
  return { price: forming.c, change: ((forming.c - previousClose) / previousClose) * 100 };
}

export function clock(t: number) {
  const minute = 555 + (t % SESSION);
  return `${String(Math.floor(minute / 60)).padStart(2, "0")}:${String(minute % 60).padStart(2, "0")}`;
}

export function money(value: number, digits: number) {
  return value.toLocaleString("en-IN", { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

export const LOOKBACK = 20;

/** Rolling average and spread. Entries before a full lookback are null. */
export function rolling(list: Bar[]) {
  return list.map((_, i) => {
    if (i < LOOKBACK - 1) return null;
    const window = list.slice(i - LOOKBACK + 1, i + 1);
    const mean = window.reduce((sum, bar) => sum + bar.c, 0) / LOOKBACK;
    const spread = Math.sqrt(window.reduce((sum, bar) => sum + (bar.c - mean) ** 2, 0) / LOOKBACK);
    return { mean, spread };
  });
}
