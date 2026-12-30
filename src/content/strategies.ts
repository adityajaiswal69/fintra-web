export type ZoneId = "high" | "medium" | "low";

export interface Zone {
  id: ZoneId;
  name: string;
  /** Slider position (0 to 100) where the zone ends. */
  until: number;
  /** Slider position used when the zone's button is pressed. */
  jump: number;
  note: string;
}

export const zones: Zone[] = [
  {
    id: "high",
    name: "High frequency",
    until: 30,
    jump: 10,
    note: "Won on network speed. The edge is gone before a person could read the price.",
  },
  {
    id: "medium",
    name: "Medium frequency",
    until: 72,
    jump: 50,
    note: "Fast enough to trade every day, slow enough that the idea matters more than the cable. This is where we work.",
  },
  {
    id: "low",
    name: "Low frequency",
    until: 100,
    jump: 88,
    note: "Weeks to months in a position. Few decisions, each one carrying more weight.",
  },
];

export const deskWork = [
  { title: "Build and create", body: "Strategies start as a plain rule, then get coded, tested on ticks and argued over." },
  { title: "Run", body: "Live strategies trade through our own execution engine, inside limits set before the open." },
  { title: "Manage", body: "Portfolios are sized and rebalanced as a whole, so no single idea carries the book." },
];
