import { site } from "@/content/site";
import { RosetteMark } from "./rosette-mark";

export function Logo() {
  return (
    <span className="flex items-center gap-2.5 text-white">
      <RosetteMark className="size-9 text-rose" />
      <span className="display text-2xl">{site.name}</span>
    </span>
  );
}
