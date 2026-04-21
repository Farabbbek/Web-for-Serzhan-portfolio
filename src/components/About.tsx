'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const stats = [
  { label: 'Experience', value: '3+ Years' },
  { label: 'Projects', value: '50+' },
  { label: 'Tools', value: 'After Effects, Premiere Pro, DaVinci' },
  { label: 'Workflow', value: 'Full Cycle' },
  { label: 'Location', value: 'Kazakhstan' },
];

export default function About() {
  return (
    <section id="about" className="relative w-full pt-24 pb-32 px-6 bg-background border-t border-border-line">
      {/* Watermark */}
      <div className="absolute top-0 right-6 select-none pointer-events-none opacity-5 font-display text-[20vw] sm:text-[300px] leading-none text-text z-0 font-bold text-right">
        03
      </div>

      <div className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 mb-24">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="font-body text-[10px] tracking-widest text-muted uppercase block mb-8">
              About
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tighter leading-[0.9] mb-8 max-w-xl">
              Turning raw footage into cinematic stories.
            </h2>
            <div className="space-y-6 font-body text-base text-muted leading-relaxed max-w-lg">
              <p>
                I am a specialized visual effects artist and video editor focused on narrative-driven, high-impact visuals. With a background shaped by intense, deadline-driven environments, I&apos;ve honed a workflow that guarantees both creative depth and technical precision.
              </p>
              <p>
                Whether it&apos;s compositing entirely new realities, editing fast-paced commercial cuts, or meticulously color grading to match a specific mood, I look at every project through the lens of a storyteller. The tools are complex, but the goal is simple: make it unforgettable.
              </p>
            </div>
          </motion.div>

          {/* Right Column - Stats Grid */}
          <div className="flex flex-col justify-end w-full">
            <div className="flex flex-col w-full border-t border-border-line pt-2">
              {stats.map((stat, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 + idx * 0.1 }}
                  className="flex items-end justify-between py-6 border-b border-dashed border-border-line group hover:border-solid hover:border-muted transition-all duration-300"
                >
                  <span className="font-body text-sm sm:text-base text-muted uppercase tracking-wider group-hover:text-text transition-colors duration-300">
                    {stat.label}
                  </span>
                  <span className="font-body text-sm sm:text-base tabular-nums tracking-wider text-text text-right max-w-[60%] line-clamp-1 group-hover:text-accent transition-colors duration-300">
                    {stat.value}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Portrait */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="w-full flex flex-col items-center"
        >
          <div className="relative w-full aspect-[4/3] md:aspect-[21/9] bg-surface overflow-hidden group">
            {/* Grain overlay for editorial look */}
            <div className="absolute inset-0 z-10 opacity-30 mix-blend-overlay pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }} />
            
            <Image 
              src="https://picsum.photos/seed/portrait_cinematic/1600/900" 
              alt="Serzhan - VFX Artist & Editor"
              fill
              className="object-cover grayscale contrast-125 group-hover:scale-105 transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]"
            />
          </div>
          <div className="w-full mt-4 flex justify-between items-center border-b border-grid-line pb-4">
            <span className="font-body text-[10px] tracking-widest text-muted uppercase">Shot on 35mm</span>
            <span className="font-display text-sm tracking-widest uppercase text-text">Serzhan — Visual Artist</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}