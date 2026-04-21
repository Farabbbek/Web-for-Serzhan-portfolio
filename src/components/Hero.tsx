'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "60%"]);

  const wordInitial = { clipPath: "inset(0 100% 0 0)" };
  const wordAnimate = { clipPath: "inset(0 0% 0 0)" };
  const wordTransition = { duration: 1.2, ease: [0.77, 0, 0.17, 1] as const };

  // Stagger calculations
  const getTransition = (idx: number) => ({
    ...wordTransition,
    delay: 0.1 + idx * 0.08
  });

  // Vertical Grid Lines
  const columns = 5;

  return (
    <section ref={containerRef} className="relative w-full min-h-screen overflow-hidden bg-background pt-24 pb-12 flex flex-col justify-between">
      {/* Background Grid Lines rendering */}
      <div className="absolute inset-0 z-0 pointer-events-none grid grid-cols-5 w-full h-full px-6">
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

      <div className="relative z-10 w-full h-full flex flex-col flex-1 px-6 font-display uppercase font-semibold leading-[0.85] tracking-tight text-[12vw] sm:text-[140px] md:text-[160px] xl:text-[200px] 2xl:text-[240px]">
        {/* Row 1 */}
        <motion.div style={{ y: textY }} className="flex justify-between items-start mt-12 md:mt-24 w-full">
          <motion.span 
            initial={wordInitial} animate={wordAnimate} transition={getTransition(0)}
            className="block"
          >
            I&apos;M
          </motion.span>
          <motion.span 
            initial={wordInitial} animate={wordAnimate} transition={getTransition(1)}
            className="block"
          >
            SERZHAN
          </motion.span>
        </motion.div>

        {/* Row 2 */}
        <motion.div style={{ y: textY }} className="flex justify-between items-center w-full my-[-2%] md:my-[-4%] relative z-20">
          <motion.span 
            initial={wordInitial} animate={wordAnimate} transition={getTransition(2)}
            className="block self-end pb-8"
          >
            AND I
          </motion.span>

          {/* Central Portrait */}
          <motion.div 
            style={{ y: portraitY }}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, delay: 0.6, ease: "easeOut" }}
            className="relative w-[35vw] max-w-[400px] aspect-[3/4] mx-auto z-10 group"
          >
            <div className="absolute inset-0 bg-[#0c0b09] z-0" />
            
            {/* The Image (Placeholder using div for now, but configured with mix-blend-luminosity) */}
            <div 
              className="absolute inset-0 bg-cover bg-center grayscale mix-blend-screen opacity-80"
              style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1287&auto=format&fit=crop")' }}
            />
            
            {/* Glitch effects (visible on hover or continuous but subtle) */}
            <div className="absolute inset-0 overflow-hidden mix-blend-screen opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <div className="glitch-layer glitch-layer-1 bg-cover bg-center grayscale" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1287&auto=format&fit=crop")' }} />
              <div className="glitch-layer glitch-layer-2 bg-cover bg-center grayscale" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1287&auto=format&fit=crop")' }} />
            </div>

            {/* Frame lines around portrait */}
            <div className="absolute -inset-0 border border-border-line pointer-events-none" />
            <div className="absolute -inset-2 border border-grid-line pointer-events-none" />
          </motion.div>

          <motion.span 
            initial={wordInitial} animate={wordAnimate} transition={getTransition(3)}
            className="block self-start pt-8"
          >
            MAKE
          </motion.span>
        </motion.div>

        {/* Row 3 */}
        <motion.div style={{ y: textY }} className="flex justify-between items-end w-full">
          <motion.span 
            initial={wordInitial} animate={wordAnimate} transition={getTransition(4)}
            className="block"
          >
            IDEAS
          </motion.span>
          <motion.span 
            initial={wordInitial} animate={wordAnimate} transition={getTransition(5)}
            className="block text-accent mix-blend-screen"
          >
            WORK
          </motion.span>
        </motion.div>
      </div>

      {/* Small corner labels */}
      <motion.div 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1.2 }}
        className="absolute top-32 left-8 font-body text-[10px] tracking-widest text-muted uppercase z-0"
      >
        VFX Artist
      </motion.div>
      <motion.div 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1.3 }}
        className="absolute top-auto bottom-48 left-8 font-body text-[10px] tracking-widest text-muted uppercase z-0"
      >
        Est. 2021
      </motion.div>
      <motion.div 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1.4 }}
        className="absolute top-48 right-8 font-body text-[10px] tracking-widest text-muted uppercase z-0 text-right"
      >
        Video Editor<br/>& Colorist
      </motion.div>

      {/* Bottom Footer of Hero */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.5 }}
        className="relative z-20 w-full px-6 flex justify-between items-end mt-12 pb-6 font-body text-xs md:text-sm uppercase tracking-wide border-t border-grid-line pt-6"
      >
        <div className="max-w-xs text-muted leading-relaxed normal-case">
          My focus is on creating visuals<br />
          that feel like <span className="text-text italic font-medium pt-1">scenes</span>, not just content.
        </div>

        <a href="#contact" className="group flex items-center gap-2 hover:text-accent transition-colors duration-300">
          (SCROLL TO EXPLORE) 
          <span className="block w-4 h-[1px] bg-current group-hover:w-8 transition-all duration-300" />
        </a>
      </motion.div>
    </section>
  );
}