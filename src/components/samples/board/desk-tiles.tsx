import CountUp from "@/components/react-bits/count-up";
import { deskWork } from "@/content/strategies";
import { record } from "@/content/site";
import { BoardTitle, boardType } from "./board-title";
import { RhythmStrips } from "./rhythm-strips";

export function DeskTiles() {
  const [years, capital] = record.figures;
  const number = `${boardType} block whitespace-nowrap text-[clamp(8rem,19vw,19rem)] !leading-[0.8]`;

  return (
    <section id="desk" aria-label="The desk" className="grid gap-1.5 lg:grid-cols-12">
      <div className="bg-white p-[clamp(1.5rem,4vw,4rem)] lg:col-span-7">
        <BoardTitle>Not the fastest. Not the slowest.</BoardTitle>
        <p className="mt-6 max-w-[52ch] text-xl leading-normal">
          We trade at medium frequency, holding for minutes, hours or days. Fast enough to act every session, slow enough that the
          idea decides the result.
        </p>
        <RhythmStrips />
      </div>
      <dl className="grid gap-1.5 lg:col-span-5">
        <div className="flex flex-col justify-between gap-8 bg-[#0f0f0f] p-[clamp(1.5rem,3vw,3rem)] text-[#ffcc00]">
          <dd>
            <CountUp to={years.value} suffix={years.suffix} duration={1.4} className={number} />
          </dd>
          <dt className="text-xl font-bold text-white">Years {years.label}</dt>
        </div>
        <div className="flex flex-col justify-between gap-8 bg-[#d7261e] p-[clamp(1.5rem,3vw,3rem)] text-white">
          <dd>
            <CountUp to={capital.value} prefix={capital.prefix} duration={1.4} className={number} />
          </dd>
          <dt className="text-xl font-bold">Crore {capital.label}</dt>
        </div>
      </dl>
      {deskWork.map((item) => (
        <div key={item.title} className="bg-[#ffcc00] p-[clamp(1.5rem,3vw,3rem)] lg:col-span-4">
          <h3 className={`${boardType} text-5xl`}>{item.title}</h3>
          <p className="mt-4 max-w-[40ch] text-lg">{item.body}</p>
        </div>
      ))}
    </section>
  );
}
