import CountUp from "@/components/react-bits/count-up";
import { record } from "@/content/site";
import { PortfolioPhone } from "./portfolio-phone";
import { gutter, sectionTitle, title } from "./type";

function Figure({ figure }: { figure: (typeof record.figures)[number] }) {
  return (
    <div className="flex flex-col-reverse">
      <dt className="mt-2 max-w-[18ch] text-xl leading-snug text-[#3b4a75]">{figure.label}</dt>
      <dd className={`${title} whitespace-nowrap text-[clamp(4rem,7vw,7rem)] text-[#2b56ff]`}>
        <CountUp to={figure.value} mode="roll" duration={1.5} prefix={figure.prefix} suffix={figure.suffix} />
        <span className="ml-2 text-[0.3em] tracking-[-0.02em] text-[#05070e]">{figure.unit}</span>
      </dd>
    </div>
  );
}

export function PortfolioSection() {
  const [years, crore] = record.figures;
  return (
    <section
      id="portfolios"
      className={`${gutter} bg-white bg-[linear-gradient(#e6edff_1px,transparent_1px),linear-gradient(90deg,#e6edff_1px,transparent_1px)] bg-[size:72px_72px] bg-[position:center_top] py-[clamp(5rem,9vw,8.5rem)]`}
    >
      <div className="mx-auto max-w-[1360px]">
        <h2 className={`${sectionTitle} mx-auto max-w-[15ch] text-center`}>Portfolios, run by the same rules</h2>
        <p className="mx-auto mt-5 max-w-[50ch] text-center text-xl leading-snug text-[#3b4a75]">
          We manage portfolios next to our own strategies. Written rules, limits set in advance, and every part sized against the whole. Change one part below and see another make room.
        </p>
        <dl className="mt-14 grid items-center gap-12 lg:grid-cols-[1fr_auto_1fr] lg:gap-16">
          <Figure figure={years} />
          <div className="min-w-0 max-lg:order-first lg:w-[370px]">
            <PortfolioPhone />
          </div>
          <div className="lg:justify-self-end">
            <Figure figure={crore} />
          </div>
        </dl>
      </div>
    </section>
  );
}
