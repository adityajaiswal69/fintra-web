import { TimePanel } from "./time-panel";

export function CloseSection() {
  return (
    <TimePanel time="15:30" label="Market closes" title="Now the books have to agree." className="bg-[#fff4de]">
      <p>
        Backoffice lines up every order, trade and ledger entry. If something doesn&rsquo;t match we find out this evening, and
        tomorrow starts from numbers everyone trusts.
      </p>
    </TimePanel>
  );
}
