'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

const projects = [
  {
    id: 1,
    title: 'Neon Dreams / Cyberpunk City',
    category: 'VFX / EDIT',
    year: '2025',
    img: 'https://picsum.photos/seed/cinema1/1200/600',
    type: 'large'
  },
  {
    id: 2,
    title: 'Echoes of Silence',
    category: 'COLOR',
    year: '2024',
    img: 'https://picsum.photos/seed/cinema2/800/800',
    type: 'medium'
  },
  {
    id: 3,
    title: 'The Terminal Sequence',
    category: 'VFX',
    year: '2024',
    img: 'https://picsum.photos/seed/cinema3/800/800',
    type: 'medium'
  }
];

export default function SelectedWork() {
  return (
    <section id="work" className="relative w-full pt-24 pb-32 px-6 bg-background border-t border-border-line">
      {/* Watermark */}
      <div className="absolute top-0 right-6 select-none pointer-events-none opacity-5 font-display text-[20vw] sm:text-[300px] leading-none text-text z-0 font-bold text-right">
        02
      </div>

      <div className="relative z-10 mb-16">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-display text-5xl md:text-7xl uppercase tracking-tighter"
        >
          Selected Work.
        </motion.h2>
      </div>

      {/* Editorial Grid: Uses gap-px and bg-border-line to create strict 1px lines */}
      <div className="flex flex-col border border-border-line bg-border-line gap-[1px]">
        {/* Top Large Item */}
        <motion.div
          whileHover="hover"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="group relative w-full aspect-[4/3] sm:aspect-[16/9] lg:aspect-[16/7] overflow-hidden bg-background cursor-pointer"
        >
          <motion.div
            variants={{ hover: { scale: 1.02 } }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-full"
          >
            <Image 
              src={projects[0].img} 
              alt={projects[0].title}
              fill
              className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
            />
          </motion.div>
          
          <div className="absolute inset-0 bg-background/20 group-hover:bg-transparent transition-colors duration-500" />

          {/* Top labels */}
          <div className="absolute top-6 left-6 font-body text-[10px] tracking-widest text-text uppercase mix-blend-difference z-20">
            {projects[0].category}
          </div>
          <div className="absolute top-6 right-6 font-body text-[10px] tracking-widest text-text uppercase mix-blend-difference z-20">
            {projects[0].year}
          </div>

          {/* Bottom Title */}
          <div className="absolute bottom-6 left-6 z-20">
            <h3 className="font-display text-3xl md:text-5xl uppercase tracking-tight text-text mix-blend-difference">
              {projects[0].title}
            </h3>
          </div>

          {/* Accent Line on hover */}
          <motion.div 
            variants={{ hover: { scaleX: 1 } }}
            initial={{ scaleX: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="absolute bottom-0 left-0 w-full h-[3px] bg-accent origin-left z-20"
          />
        </motion.div>

        {/* Bottom Two Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[1px] bg-border-line">
          {projects.slice(1).map((project, idx) => (
            <motion.div
              key={project.id}
              whileHover="hover"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: idx * 0.2 }}
              className="group relative w-full aspect-square md:aspect-[4/5] overflow-hidden bg-background cursor-pointer"
            >
              <motion.div
                variants={{ hover: { scale: 1.02 } }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="w-full h-full"
              >
                <Image 
                  src={project.img} 
                  alt={project.title}
                  fill
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                />
              </motion.div>

              <div className="absolute inset-0 bg-background/20 group-hover:bg-transparent transition-colors duration-500" />

              {/* Top labels */}
              <div className="absolute top-6 left-6 font-body text-[10px] tracking-widest text-text uppercase mix-blend-difference z-20">
                {project.category}
              </div>
              <div className="absolute top-6 right-6 font-body text-[10px] tracking-widest text-text uppercase mix-blend-difference z-20">
                {project.year}
              </div>

              {/* Bottom Title */}
              <div className="absolute bottom-6 left-6 z-20 pr-6">
                <h3 className="font-display text-2xl md:text-3xl uppercase tracking-tight text-text mix-blend-difference">
                  {project.title}
                </h3>
              </div>

              {/* Accent Line on hover */}
              <motion.div 
                variants={{ hover: { scaleX: 1 } }}
                initial={{ scaleX: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="absolute bottom-0 left-0 w-full h-[3px] bg-accent origin-left z-20"
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Footer Link */}
      <div className="mt-12 flex justify-end">
        <motion.a 
          href="#all-work"
          whileHover="hover"
          className="group flex items-center gap-4 font-body text-xs tracking-widest uppercase text-text hover:text-accent transition-colors duration-300"
        >
          <span>All Projects</span>
          <motion.div
            variants={{ hover: { x: 10 } }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <ArrowRight size={16} strokeWidth={1} />
          </motion.div>
        </motion.a>
      </div>
    </section>
  );
}