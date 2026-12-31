import { TimePanel } from "./time-panel";

export function OpenSection() {
  return (
    <TimePanel time="09:15" label="Market opens" title="The strategies take over." className="bg-[#ffc928]">
      <p>
        Every strategy began as a plain written rule. We coded it, tested it on past ticks and set its limits. By the opening bell
        the thinking is done, and the portfolio is sized as a whole so no single idea carries it.
      </p>
    </TimePanel>
  );
}
