import ScrollVelocity from "@/components/react-bits/scroll-velocity";
import { RosetteMark } from "@/components/ui/rosette-mark";
import { verbs } from "@/content/site";

export function VerbsSection() {
  return (
    <div className="overflow-hidden bg-coral py-6 text-plum">
      <ScrollVelocity
        texts={[
          <span key="verbs" className="display inline-flex items-center gap-[0.35em] pr-[0.1em]">
            {verbs.map((verb) => (
              <span key={verb} className="inline-flex items-center gap-[0.35em]">
                {verb}
                <RosetteMark className="inline-block size-[0.72em]" coreClassName="fill-plum" />
              </span>
            ))}
          </span>,
        ]}
        velocity={55}
        numCopies={4}
        skewWithVelocity={8}
        draggable
        fontSize="clamp(3rem, 8vw, 7.5rem)"
        scrollerClassName="drop-shadow-none"
      />
    </div>
  );
}
