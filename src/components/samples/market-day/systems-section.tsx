import { systems } from "@/content/platform";

export function SystemsSection() {
  return (
    <section data-minutes="800" className="px-[clamp(1.25rem,4vw,4rem)] py-24">
      <div className="bg-[#10204f] p-[clamp(1.5rem,4vw,4.5rem)] text-white">
        <div className="grid gap-x-16 gap-y-5 lg:grid-cols-2 lg:items-end">
          <p className="flex flex-wrap items-baseline gap-x-4">
            <span className="text-[clamp(3.75rem,8vw,7rem)] leading-[0.95] [font-family:var(--font-day-display)]">13:20</span>
            <span className="text-xl font-semibold">Afternoon</span>
          </p>
          <h2 className="text-balance text-[clamp(1.9rem,3.2vw,2.9rem)] leading-[1.08] [font-family:var(--font-day-display)]">
            Five systems of our own keep the desk running.
          </h2>
        </div>
        <ul className="mt-12">
          {systems.map((system) => (
            <li
              key={system.id}
              className="group grid gap-x-10 gap-y-1 border-t border-white/25 py-5 transition-colors duration-300 hover:bg-[#ffc928] hover:text-[#10204f] lg:grid-cols-[1.1fr_1fr_1.8fr] lg:items-baseline lg:px-5"
            >
              <h3 className="text-[clamp(1.7rem,2.6vw,2.5rem)] leading-tight [font-family:var(--font-day-display)]">{system.name}</h3>
              <p className="text-lg font-semibold text-[#ffc928] transition-colors duration-300 group-hover:text-[#10204f]">{system.role}</p>
              <p className="text-lg">{system.summary}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
