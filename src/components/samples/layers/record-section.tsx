import CountUp from "@/components/react-bits/count-up";
import ScrollReveal from "@/components/react-bits/scroll-reveal";
import { record } from "@/content/site";
import { layersGutter, layersTitle } from "./type";

export function RecordSection() {
  return (
    <section aria-label="Our record" className={`${layersGutter} relative z-20 grid gap-14 rounded-[clamp(28px,4vw,64px)] bg-[#0a3a2c] py-[clamp(4rem,9vw,9rem)] text-white lg:grid-cols-[1.25fr_1fr] lg:gap-24`}>
      <ScrollReveal
        baseOpacity={0.2}
        baseRotation={0}
        enableBlur={false}
        effect="rise"
        wordAnimationEnd="bottom 70%"
        containerClassName="!my-0"
        textClassName="!text-[clamp(1.7rem,3.1vw,3.1rem)] !leading-[1.18] !font-medium tracking-[-0.035em]"
      >
        {record.statement}
      </ScrollReveal>
      <dl className="grid content-between gap-10">
        {record.figures.map((figure) => (
          <div key={figure.unit} className="flex flex-col-reverse">
            <dt className="mt-1 text-xl text-[#c9ead6]">{figure.label}</dt>
            <dd className={`${layersTitle} whitespace-nowrap text-[clamp(4.25rem,8vw,8rem)] text-[#d8cbff]`}>
              <CountUp to={figure.value} mode="roll" duration={1.5} prefix={figure.prefix} suffix={figure.suffix} />
              <span className="ml-2 text-[0.34em] tracking-[-0.02em] text-white">{figure.unit}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
