'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const services = [
  { name: 'VFX & Motion Graphics', tool: 'After Effects' },
  { name: 'Video Editing', tool: 'Premiere Pro' },
  { name: 'Color Grading', tool: 'DaVinci Resolve' },
  { name: 'Shooting & Production', tool: 'Cinema Cameras' },
];

export default function Services() {
  return (
    <section id="services" className="relative w-full pt-24 pb-32 px-6 bg-background overflow-hidden border-t border-border-line">
      {/* Watermark */}
      <div className="absolute top-0 left-6 select-none pointer-events-none opacity-5 font-display text-[20vw] sm:text-[300px] leading-none text-text z-0 font-bold">
        01
      </div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 mt-12 md:mt-24">
        {/* Left Column */}
        <div className="col-span-1 lg:col-span-4 flex flex-col pt-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="font-body text-[10px] tracking-widest text-muted uppercase block mb-8">
              What I do
            </span>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl uppercase tracking-tighter leading-[0.9]">
              Crafted<br />
              With<br />
              Precision.
            </h2>
          </motion.div>
        </div>

        {/* Right Column - Services Table */}
        <div className="col-span-1 lg:col-span-8 flex flex-col border-t border-border-line mt-8 lg:mt-0">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: "easeOut" }}
              whileHover="hover"
              className="group flex flex-col sm:flex-row justify-between items-start sm:items-center py-8 sm:py-10 border-b border-grid-line cursor-default transition-colors duration-500 hover:bg-[#1c1a17] px-4 -mx-4 sm:mx-0 sm:px-4"
            >
              <h3 className="font-display text-2xl md:text-3xl uppercase tracking-tight mb-2 sm:mb-0 group-hover:text-accent transition-colors duration-500 w-full sm:w-1/2">
                {service.name}
              </h3>
              <div className="flex items-center justify-between sm:justify-end w-full sm:w-1/2 font-body text-xs tracking-widest text-muted uppercase">
                <span className="mr-8">{service.tool}</span>
                <motion.div
                  variants={{
                    hover: { x: 10, color: '#f0ede8' }
                  }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  <ArrowRight size={18} strokeWidth={1} />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}