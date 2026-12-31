"use client";

import { motion, useTransform } from "motion/react";
import { noise } from "@/lib/random";
import { CityArt, CityLights } from "./city-art";
import { useDayMinutes } from "./day-provider";

const STARS = Array.from({ length: 70 }, (_, i) => ({ x: noise(i, 1) * 100, y: noise(i, 2) * 52, r: 1 + noise(i, 3) * 1.6 }));

/** The fixed backdrop. Layers only change opacity and position, so scrolling stays cheap. */
export function DayScene() {
  const minutes = useDayMinutes();
  const noon = useTransform(minutes, [570, 700], [0, 1]);
  const dusk = useTransform(minutes, [830, 920], [0, 1]);
  const night = useTransform(minutes, [1030, 1120], [0, 1]);
  const nightCity = useTransform(minutes, [900, 960, 1100], [0, 0.45, 1]);
  const lights = useTransform(minutes, [940, 1080], [0, 1]);
  const sunX = useTransform(minutes, [530, 740, 1080], ["66vw", "58vw", "22vw"]);
  const sunY = useTransform(minutes, [530, 740, 930, 1080], ["42vh", "9vh", "34vh", "80vh"]);
  const sunColor = useTransform(minutes, [530, 660, 900, 1000], ["#fff3c4", "#ffd84a", "#ffc928", "#ff7a45"]);
  const moonY = useTransform(minutes, [1040, 1160], ["46vh", "13vh"]);

  return (
    <div className="fixed inset-0 overflow-hidden bg-[#8fd0ef]" aria-hidden="true">
      <div className="absolute inset-0 bg-linear-to-b from-[#7cc6ea] to-[#fbeccb] to-75%" />
      <motion.div style={{ opacity: noon }} className="absolute inset-0 bg-linear-to-b from-[#3da5dd] to-[#c9ebf6] to-75%" />
      <motion.div style={{ opacity: dusk }} className="absolute inset-0 bg-linear-to-b from-[#e8745f] to-[#ffd08a] to-75%" />
      <motion.div style={{ opacity: night }} className="absolute inset-0 bg-linear-to-b from-[#0e1540] to-[#5a4a9c] to-75%">
        {STARS.map((s, i) => (
          <span key={i} className="absolute rounded-full bg-white" style={{ left: `${s.x.toFixed(2)}%`, top: `${s.y.toFixed(2)}%`, width: `${(s.r * 1.6).toFixed(2)}px`, height: `${(s.r * 1.6).toFixed(2)}px` }} />
        ))}
      </motion.div>
      <motion.div style={{ x: sunX, y: sunY, backgroundColor: sunColor }} className="absolute left-0 top-0 size-[clamp(110px,15vw,230px)] rounded-full" />
      <motion.div style={{ y: moonY, opacity: night }} className="absolute right-[62vw] top-[27vh] size-[clamp(60px,7vw,110px)] rounded-full bg-[#fdf3d8] sm:right-[14vw] sm:top-0" />
      <CityArt far="#8dbfdd" near="#4a86b4" sea="#1d6b9b" seaLight="#7fc4e2" bridge="#ffffff" bridgeShade="#a9c9dc" />
      <motion.div style={{ opacity: nightCity }} className="absolute inset-0">
        <CityArt far="#4a4691" near="#1f2560" sea="#121a4b" seaLight="#5a5fae" bridge="#d9d0f2" bridgeShade="#6d68ad" />
      </motion.div>
      <motion.div style={{ opacity: lights }} className="absolute inset-0">
        <CityLights />
      </motion.div>
    </div>
  );
}
