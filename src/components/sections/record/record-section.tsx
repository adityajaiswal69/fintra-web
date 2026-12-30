import CountUp from "@/components/react-bits/count-up";
import ScrollReveal from "@/components/react-bits/scroll-reveal";
import { record } from "@/content/site";

export function RecordSection() {
  return (
    <section aria-label="Our record" className="gutter bg-rose py-20 lg:py-32">
      <ScrollReveal
        baseOpacity={0.18}
        baseRotation={0}
        enableBlur={false}
        wordAnimationEnd="bottom 65%"
        containerClassName="!my-0"
        textClassName="!text-[clamp(1.75rem,3.9vw,3.9rem)] !leading-[1.12] !font-medium tracking-[-0.02em] max-w-[26ch] lg:max-w-[30ch]"
      >
        {record.statement}
      </ScrollReveal>

      <dl className="mt-14 grid gap-10 sm:grid-cols-2 lg:mt-24">
        {record.figures.map((figure) => (
          <div key={figure.unit} className="flex flex-col-reverse justify-end border-t-2 border-plum pt-5">
            <dt className="text-xl">{figure.label}</dt>
            <dd className="flex items-baseline gap-x-3 whitespace-nowrap">
              <CountUp
                to={figure.value}
                mode="roll"
                duration={1.6}
                prefix={figure.prefix}
                suffix={figure.suffix}
                className="display text-[clamp(4rem,9.6vw,10rem)]"
              />
              <span className="display text-[clamp(1.6rem,3vw,3rem)]">{figure.unit}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
