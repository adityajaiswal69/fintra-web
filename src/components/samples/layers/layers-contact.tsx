import { disclaimer, site } from "@/content/site";
import { layersGutter, layersTitle } from "./type";

const doors = [
  { title: "Use the platform", body: "Take one system or all five.", face: "bg-[#d8cbff] hover:bg-[#c4b1ff]" },
  { title: "Manage a portfolio", body: "Ask how we would run it.", face: "bg-[#ff9d6c] hover:bg-[#ffb18a]" },
  { title: "Get support", body: "For a system you already use.", face: "bg-[#e4f3ea] hover:bg-[#c9ead6]" },
];

export function LayersContact() {
  return (
    <section id="contact" className={`${layersGutter} pb-28 pt-[clamp(5rem,10vw,10rem)]`}>
      <h2 className={`${layersTitle} max-w-[13ch] text-[clamp(2.8rem,6.1vw,6.25rem)]`}>What are you trying to build?</h2>
      <div className="mt-12 grid gap-3 lg:grid-cols-3">
        {doors.map((door) => (
          <a
            key={door.title}
            href={`mailto:${site.email}?subject=${encodeURIComponent(door.title)}`}
            className={`${door.face} flex min-h-[190px] flex-col justify-between rounded-[28px] p-7 transition-colors lg:min-h-[260px]`}
          >
            <span className={`${layersTitle} text-3xl`}>{door.title}</span>
            <span className="text-lg">{door.body}</span>
          </a>
        ))}
      </div>
      <p className="mt-8 text-xl">
        Or write to{" "}
        <a href={`mailto:${site.email}`} className="font-medium underline underline-offset-4">
          {site.email}
        </a>
      </p>
      <p className="mt-16 max-w-[76ch] text-base text-[#4a6a5e]">{disclaimer}</p>
    </section>
  );
}
