import type { ComponentType } from "react";
import type { SystemId } from "@/content/platform";
import { BackofficeVisual } from "./backoffice-visual";
import { BacktestVisual } from "./backtest-visual";
import { ExecutionVisual } from "./execution-visual";
import { QuantVisual } from "./quant-visual";
import { RmsVisual } from "./rms-visual";

export const systemVisuals: Record<SystemId, ComponentType> = {
  bsbt: BacktestVisual,
  yantra: ExecutionVisual,
  quant: QuantVisual,
  rms: RmsVisual,
  backoffice: BackofficeVisual,
};
