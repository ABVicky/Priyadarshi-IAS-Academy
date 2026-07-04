"use client";

import { motion } from "framer-motion";
import { Award, Star } from "lucide-react";
import { results } from "@/data/results";

interface MarqueeProps {
  direction?: "left" | "right";
  speed?: number;
}

export default function InfiniteMarquee({ direction = "left", speed = 40 }: MarqueeProps) {
  // Double the array to make the infinite scroll seamless
  const duplicatedResults = [...results, ...results, ...results];

  const travelDistance = direction === "left" ? "-33.33%" : "33.33%";
  const initialX = direction === "left" ? "0%" : "-33.33%";

  return (
    <div className="relative w-full overflow-hidden py-4 bg-gradient-to-r from-[var(--maroon-950)] via-[var(--maroon-900)] to-[var(--maroon-950)] border-y border-[var(--gold-600)]/30">
      {/* Gradient Overlays for smooth fade out at edges */}
      <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-r from-[var(--maroon-950)] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-l from-[var(--maroon-950)] to-transparent z-10 pointer-events-none" />

      <motion.div
        className="flex gap-6 whitespace-nowrap w-max px-3"
        animate={{
          x: [initialX, travelDistance],
        }}
        transition={{
          ease: "linear",
          duration: speed,
          repeat: Infinity,
        }}
      >
        {duplicatedResults.map((result, idx) => (
          <div
            key={`${result.id}-${idx}`}
            className="inline-flex items-center gap-3 bg-white/5 border border-white/10 rounded-full px-5 py-2.5 backdrop-blur-sm shadow-md"
          >
            <div className="w-8 h-8 rounded-full bg-[var(--gold-600)] flex items-center justify-center text-xs font-bold text-white">
              {result.rank}
            </div>
            <div className="flex flex-col">
              <span className="text-white font-bold text-sm leading-tight">{result.name}</span>
              <span className="text-[var(--gold-300)] text-[10px] uppercase font-semibold tracking-wider">
                {result.exam} ({result.year})
              </span>
            </div>
            {result.background && (
              <div className="text-[var(--saffron)] text-[10px] font-medium border-l border-white/20 pl-2 max-w-[150px] overflow-hidden text-ellipsis whitespace-nowrap">
                {result.background}
              </div>
            )}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
