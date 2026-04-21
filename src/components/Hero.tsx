'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "60%"]);

  const wordInitial = { clipPath: "inset(0 100% 0 0)" };
  const wordAnimate = { clipPath: "inset(0 0% 0 0)" };
  const wordTransition = { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const };

  // Stagger calculations
  const getTransition = (idx: number) => ({
    ...wordTransition,
    delay: idx * 0.07
  });

  // Vertical Grid Lines
  const columns = 5;

  return (
    <section ref={containerRef} className="relative w-full min-h-screen overflow-hidden bg-background flex flex-col justify-between pt-24 pb-4">
      {/* Background Grid Lines rendering */}
      <div className="absolute inset-0 z-0 pointer-events-none grid grid-cols-5 w-full h-full px-4">
        {Array.from({ length: columns + 1 }).map((_, i) => (
          <motion.div 
            key={i}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 1.5, delay: i * 0.1, ease: "anticipate" }}
            className="h-full w-[1px] bg-grid-line origin-top"
          />
        ))}
      </div>

      <motion.div 
        style={{ y: textY, fontSize: 'clamp(80px, 15vw, 200px)' }} 
        className="relative z-10 w-full px-4 grid grid-cols-[3fr_1fr_6fr] gap-y-0 mt-32 md:mt-24 font-display font-extrabold uppercase leading-[0.8] tracking-[-0.02em] whitespace-nowrap"
      >
        {/* ROW 1 */}
        <motion.div className="col-start-1" initial={wordInitial} animate={wordAnimate} transition={getTransition(0)}>
          I&apos;M
        </motion.div>
        <motion.div className="col-start-3" initial={wordInitial} animate={wordAnimate} transition={getTransition(1)}>
          SERZHAN
        </motion.div>

        {/* ROW 2 */}
        <motion.div className="col-start-1" initial={wordInitial} animate={wordAnimate} transition={getTransition(2)}>
          AND I
        </motion.div>
        <motion.div className="col-start-3" initial={wordInitial} animate={wordAnimate} transition={getTransition(3)}>
          MAKE
        </motion.div>

        {/* ROW 3 */}
        <motion.div className="col-start-1" initial={wordInitial} animate={wordAnimate} transition={getTransition(4)}>
          I
        </motion.div>

        {/* ROW 4 */}
        <motion.div className="col-start-1" initial={wordInitial} animate={wordAnimate} transition={getTransition(5)}>
          IDEAS
        </motion.div>
        <motion.div className="col-start-3 text-accent" initial={wordInitial} animate={wordAnimate} transition={getTransition(6)}>
          WORK
        </motion.div>
      </motion.div>

      {/* Small corner labels */}
      <motion.div 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.7 }}
        className="absolute top-32 left-4 font-body text-[10px] tracking-widest text-muted uppercase z-20"
      >
        VFX Artist
      </motion.div>
      <motion.div 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.7 }}
        className="absolute top-32 right-4 font-body text-[10px] tracking-widest text-muted uppercase z-20 text-right"
      >
        Video Editor &amp; Co.
      </motion.div>
      <motion.div 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.7 }}
        className="absolute top-auto bottom-[25vh] left-4 font-body text-[10px] tracking-widest text-muted uppercase z-20"
      >
        Est. 2021
      </motion.div>

      {/* Bottom Footer of Hero */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.0 }}
        className="relative z-20 w-full px-4 flex justify-between items-end mt-24 mb-4 font-body text-xs md:text-sm uppercase tracking-wide border-t border-grid-line pt-6"
      >
        <div className="max-w-xs text-muted leading-relaxed normal-case">
          My focus is on creating visuals<br />
          that feel like <span className="text-text italic font-medium pt-1">scenes</span>. not just content.
        </div>

        <a href="#contact" className="group flex items-center gap-2 hover:text-accent transition-colors duration-300">
          (SCROLL TO EXPLORE) — 
          <span className="block w-4 h-[1px] bg-current group-hover:w-8 transition-all duration-300" />
        </a>
      </motion.div>
    </section>
  );
}