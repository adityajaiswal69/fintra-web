import CountUp from "@/components/react-bits/count-up";
import { record } from "@/content/site";
import { TimePanel } from "./time-panel";

export function EveningSection() {
  return (
    <TimePanel time="18:30" label="Evening" title="Two decades of days like this one." className="bg-[#0e1540] text-white">
      <dl className="my-8 grid gap-8 sm:grid-cols-2">
        {record.figures.map((figure) => (
          <div key={figure.unit} className="flex flex-col-reverse justify-end">
            <dt className="mt-1 text-lg leading-snug">{figure.label}</dt>
            <dd className="whitespace-nowrap text-[clamp(3.5rem,5.2vw,5.25rem)] leading-none text-[#ffc928] [font-family:var(--font-day-display)]">
              <CountUp to={figure.value} duration={1.6} prefix={figure.prefix} suffix={figure.suffix} />
              <span className="ml-2 text-[0.36em] text-white">{figure.unit}</span>
            </dd>
          </div>
        ))}
      </dl>
      <p>We manage wealth the same way: written rules, limits set in advance and books that balance every evening.</p>
    </TimePanel>
  );
}
