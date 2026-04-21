'use client';

import { motion } from 'framer-motion';

const steps = [
  {
    num: '01',
    title: 'Brief',
    desc: 'We align on goals, references and timeline',
  },
  {
    num: '02',
    title: 'Produce',
    desc: 'Editing, VFX, grading — previews shared throughout',
  },
  {
    num: '03',
    title: 'Deliver',
    desc: 'Final files, revisions included, on schedule',
  }
];

export default function Process() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { 
      clipPath: "inset(0 100% 0 0)",
      opacity: 0,
    },
    visible: { 
      clipPath: "inset(0 0% 0 0)",
      opacity: 1,
      transition: { duration: 1, ease: [0.16, 1, 0.3, 1] as const }
    }
  };

  return (
    <section className="relative w-full pt-24 pb-32 px-6 bg-background border-t border-border-line overflow-hidden">
      {/* Watermark */}
      <div className="absolute top-0 left-6 select-none pointer-events-none opacity-5 font-display text-[20vw] sm:text-[300px] leading-none text-text z-0 font-bold">
        04
      </div>

      <div className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl uppercase tracking-tighter max-w-xl">
            Simple process.<br />
            Serious results.
          </h2>
        </motion.div>

        {/* 3 Column Grid separated by vertical lines */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          className="grid grid-cols-1 md:grid-cols-3 border-y border-border-line md:divide-x md:divide-border-line"
        >
          {steps.map((step, idx) => (
            <motion.div 
              key={idx}
              variants={itemVariants}
              className="flex flex-col py-12 px-0 md:px-8 xl:px-12 group first:pl-0 last:pr-0 border-b border-border-line md:border-b-0 last:border-b-0 hover:bg-[#12100e] transition-colors duration-500"
            >
              <div className="flex flex-col h-full">
                <div className="flex items-baseline justify-between mb-16 border-b border-dashed border-border-line pb-4 group-hover:border-accent transition-colors duration-500">
                  <span className="font-display text-6xl text-text font-bold leading-none opacity-20 group-hover:opacity-100 group-hover:text-accent transition-all duration-500">
                    {step.num}
                  </span>
                  <span className="font-body text-[10px] tracking-widest text-muted uppercase">
                    Phase {idx + 1}
                  </span>
                </div>
                
                <h3 className="font-display text-2xl uppercase tracking-tight mb-4 group-hover:translate-x-2 transition-transform duration-500">
                  {step.title}
                </h3>
                
                <p className="font-body text-sm text-muted leading-relaxed group-hover:translate-x-2 transition-transform duration-500 delay-75">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}