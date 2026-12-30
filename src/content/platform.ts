export type SystemId = "bsbt" | "yantra" | "quant" | "rms" | "backoffice";

export interface System {
  id: SystemId;
  name: string;
  role: string;
  summary: string;
  points: string[];
  image: string;
}

/** The five systems, in the order the platform section lists them. */
export const systems: System[] = [
  {
    id: "bsbt",
    name: "BSBT",
    role: "Tick-level backtesting",
    summary: "Replays the market one tick at a time, so a strategy meets the same sequence it would have met live.",
    points: ["Works on ticks, not bars", "Same rules in test and live", "Shows where an idea stops working"],
    image: "/images/systems/bsbt.webp",
  },
  {
    id: "yantra",
    name: "Yantra",
    role: "Fintra Algo Terminal",
    summary: "The execution engine. It takes a strategy's decision, splits it into orders and works them into the book.",
    points: ["Algo trading and execution", "Large orders split into slices", "One screen for every running strategy"],
    image: "/images/systems/yantra.webp",
  },
  {
    id: "quant",
    name: "Quant Terminal",
    role: "Strategy research",
    summary: "Where strategies are built and tuned. Look for the wide plateau of settings that hold up, not the one lucky cell.",
    points: ["Build and compare strategies", "Sweep settings side by side", "Send a finished idea to test"],
    image: "/images/systems/quant.webp",
  },
  {
    id: "rms",
    name: "RMS",
    role: "Risk management",
    summary: "Sits between every strategy and the exchange. An order that would break a limit never leaves the building.",
    points: ["Limits checked before each order", "Exposure across all strategies", "Stops a strategy, not the desk"],
    image: "/images/systems/rms.webp",
  },
  {
    id: "backoffice",
    name: "Backoffice",
    role: "Books and settlement",
    summary: "Matches orders, trades and ledgers after the close, so tomorrow starts from numbers everyone agrees on.",
    points: ["Orders matched to trades", "Positions and ledgers", "Breaks raised the same day"],
    image: "/images/systems/backoffice.webp",
  },
];

/** The path one trade takes. The order matters here. */
export const lifecycle: { id: SystemId; step: string }[] = [
  { id: "quant", step: "An idea is written as rules and tuned." },
  { id: "bsbt", step: "The rules are replayed against past ticks." },
  { id: "rms", step: "Each live order is checked against limits." },
  { id: "yantra", step: "The order is sliced and worked into the market." },
  { id: "backoffice", step: "The fill is matched, booked and settled." },
];
