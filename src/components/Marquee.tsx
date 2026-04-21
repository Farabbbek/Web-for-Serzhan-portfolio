'use client';

import { motion } from 'framer-motion';

const TAPE_CONTENT = "VFX · EDITING · COLOR GRADING · SHOOTING · MOTION GRAPHICS · ";

export default function Marquee() {
  return (
    <div className="relative w-full overflow-hidden bg-background py-4 border-y border-border-line flex whitespace-nowrap z-20">
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 30, // Very slow
        }}
        className="flex min-w-full font-body text-[10px] tracking-[0.2em] uppercase text-muted"
      >
        <span className="pr-4">{TAPE_CONTENT}</span>
        <span className="pr-4">{TAPE_CONTENT}</span>
        <span className="pr-4">{TAPE_CONTENT}</span>
        <span className="pr-4">{TAPE_CONTENT}</span>
        <span className="pr-4">{TAPE_CONTENT}</span>
        <span className="pr-4">{TAPE_CONTENT}</span>
        <span className="pr-4">{TAPE_CONTENT}</span>
        <span className="pr-4">{TAPE_CONTENT}</span>
      </motion.div>
    </div>
  );
}