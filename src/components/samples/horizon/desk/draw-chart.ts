import { clock, LOOKBACK, money, rolling, SESSION, type Bar } from "./market";

export interface ChartView {
  candles: boolean;
  average: boolean;
  bands: boolean;
  volume: boolean;
  trades: boolean;
}

const UP = "#2fc79a";
const DOWN = "#ff5d4d";

export const AXIS = 74;
export const PAD = LOOKBACK;

interface Scene {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  /** The first PAD bars only feed the average; they are not drawn. */
  list: Bar[];
  view: ChartView;
  digits: number;
  pointer: { x: number; y: number } | null;
  small?: boolean;
}

export function drawChart({ ctx, width, height, list, view, digits, pointer, small }: Scene) {
  const font = `500 ${small ? 12 : 13}px ${getComputedStyle(ctx.canvas).fontFamily}`;
  const plot = width - AXIS;
  const floor = height - 28;
  const stats = rolling(list);
  const shown = list.slice(PAD);
  const step = plot / shown.length;
  let low = Infinity;
  let high = -Infinity;
  shown.forEach((bar, i) => {
    const s = view.bands ? stats[i + PAD] : null;
    low = Math.min(low, bar.l, s ? s.mean - 2 * s.spread : Infinity);
    high = Math.max(high, bar.h, s ? s.mean + 2 * s.spread : -Infinity);
  });
  const top = small ? 40 : 24;
  const base = floor - (view.volume ? height * 0.17 : 14);
  const y = (price: number) => base - ((price - low) / (high - low || 1)) * (base - top);
  const x = (i: number) => (i + 0.5) * step;

  ctx.clearRect(0, 0, width, height);
  ctx.font = font;
  ctx.lineWidth = 1;
  ctx.textBaseline = "middle";

  // price grid
  const rough = (high - low) / (small ? 3 : 6);
  const power = 10 ** Math.floor(Math.log10(rough));
  const unit = [1, 2, 2.5, 5, 10].find((n) => n * power >= rough)! * power;
  ctx.textAlign = "left";
  for (let price = Math.ceil(low / unit) * unit; price <= high; price += unit) {
    const gy = Math.round(y(price)) + 0.5;
    ctx.strokeStyle = "#1a2138";
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(plot, gy);
    ctx.stroke();
    ctx.fillStyle = "#93a0c4";
    ctx.fillText(money(price, digits), plot + 10, gy);
  }

  // time grid
  ctx.textAlign = "center";
  let lastLabel = -Infinity;
  const every = small ? 100 : 118;
  shown.forEach((bar, i) => {
    const span = shown.length > 1 ? shown[1].t - shown[0].t : 1;
    const opens = bar.t % SESSION < span;
    if (x(i) < 34 || x(i) > plot - 26 || x(i) - lastLabel < every || !(opens || bar.t % (span * 5) === 0)) return;
    lastLabel = x(i);
    ctx.strokeStyle = "#141a2d";
    ctx.beginPath();
    ctx.moveTo(x(i), top - 10);
    ctx.lineTo(x(i), floor);
    ctx.stroke();
    ctx.fillStyle = opens ? "#e6ecff" : "#93a0c4";
    ctx.fillText(clock(bar.t), x(i), floor + 15);
  });

  if (view.volume) {
    const most = Math.max(...shown.map((bar) => bar.v));
    shown.forEach((bar, i) => {
      const size = (bar.v / most) * height * 0.13;
      ctx.fillStyle = bar.c >= bar.o ? "#1b5a55" : "#662f3a";
      ctx.fillRect(x(i) - step * 0.36, floor - size, step * 0.72, size);
    });
  }

  const trace = (value: (s: { mean: number; spread: number }) => number) => {
    ctx.beginPath();
    shown.forEach((_, i) => {
      const s = stats[i + PAD];
      if (s) ctx.lineTo(x(i), y(value(s)));
    });
  };
  if (view.bands) {
    ctx.fillStyle = "rgba(74, 112, 255, 0.13)";
    trace((s) => s.mean + 2 * s.spread);
    for (let i = shown.length - 1; i >= 0; i--) {
      const s = stats[i + PAD];
      if (s) ctx.lineTo(x(i), y(s.mean - 2 * s.spread));
    }
    ctx.fill();
    ctx.strokeStyle = "#5d7eff";
    for (const side of [2, -2]) {
      trace((s) => s.mean + side * s.spread);
      ctx.stroke();
    }
  }

  if (view.candles) {
    shown.forEach((bar, i) => {
      ctx.fillStyle = bar.c >= bar.o ? UP : DOWN;
      ctx.fillRect(Math.round(x(i)), y(bar.h), 1, y(bar.l) - y(bar.h));
      const bodyTop = y(Math.max(bar.o, bar.c));
      ctx.fillRect(x(i) - step * 0.34, bodyTop, step * 0.68, Math.max(1.5, y(Math.min(bar.o, bar.c)) - bodyTop));
    });
  } else {
    ctx.beginPath();
    shown.forEach((bar, i) => ctx.lineTo(x(i), y(bar.c)));
    ctx.strokeStyle = "#8fa9ff";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.lineTo(x(shown.length - 1), floor);
    ctx.lineTo(x(0), floor);
    const fade = ctx.createLinearGradient(0, top, 0, floor);
    fade.addColorStop(0, "rgba(74, 112, 255, 0.4)");
    fade.addColorStop(1, "rgba(74, 112, 255, 0)");
    ctx.fillStyle = fade;
    ctx.fill();
  }

  if (view.average) {
    trace((s) => s.mean);
    ctx.strokeStyle = "#ffb27d";
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  if (view.trades) {
    // A sample rule: act when the close crosses its average, at most once every six bars.
    let lastTrade = -6;
    shown.forEach((bar, i) => {
      const now = stats[i + PAD];
      const before = stats[i + PAD - 1];
      const previous = list[i + PAD - 1];
      if (!now || !before || i === shown.length - 1 || i - lastTrade < 6) return;
      const above = bar.c > now.mean;
      if (above === previous.c > before.mean) return;
      lastTrade = i;
      const tip = above ? y(bar.l) + 8 : y(bar.h) - 8;
      const dir = above ? 1 : -1;
      ctx.fillStyle = above ? "#ffffff" : "#ff6a3d";
      ctx.beginPath();
      ctx.moveTo(x(i), tip);
      ctx.lineTo(x(i) - 6, tip + 10 * dir);
      ctx.lineTo(x(i) + 6, tip + 10 * dir);
      ctx.fill();
    });
  }

  const tag = (price: string, ty: number, fill: string, text: string) => {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.roundRect(plot + 2, ty - 11, AXIS - 4, 22, 5);
    ctx.fill();
    ctx.fillStyle = text;
    ctx.textAlign = "left";
    ctx.fillText(price, plot + 10, ty + 0.5);
  };
  const last = shown[shown.length - 1];
  const rising = last.c >= last.o;
  const ly = y(last.c);
  ctx.strokeStyle = rising ? UP : DOWN;
  ctx.lineWidth = 1;
  ctx.setLineDash([2, 4]);
  ctx.beginPath();
  ctx.moveTo(0, ly);
  ctx.lineTo(plot, ly);
  ctx.stroke();
  ctx.setLineDash([]);
  tag(money(last.c, digits), ly, rising ? UP : DOWN, "#05070e");

  if (pointer && pointer.x < plot && pointer.y < floor) {
    const i = Math.min(shown.length - 1, Math.max(0, Math.floor(pointer.x / step)));
    ctx.strokeStyle = "#7d8bb5";
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(x(i), 0);
    ctx.lineTo(x(i), floor);
    ctx.moveTo(0, pointer.y);
    ctx.lineTo(plot, pointer.y);
    ctx.stroke();
    ctx.setLineDash([]);
    tag(money(low + ((base - pointer.y) / (base - top)) * (high - low), digits), pointer.y, "#e6ecff", "#05070e");
    ctx.fillStyle = "#e6ecff";
    ctx.beginPath();
    ctx.roundRect(x(i) - 27, floor + 3, 54, 22, 5);
    ctx.fill();
    ctx.fillStyle = "#05070e";
    ctx.textAlign = "center";
    ctx.fillText(clock(shown[i].t), x(i), floor + 15);
  }
}
