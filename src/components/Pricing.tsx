'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const pricingPlans = [
  {
    tier: 'BASIC',
    price: 'from $150',
    description: 'Perfect for quick social edits and straightforward narratives.',
    features: ['Short Reels & TikToks', '1 Revision Round', 'Premiere Pro Edit', 'Basic Color Correction'],
    highlighted: false,
  },
  {
    tier: 'STANDARD',
    price: 'from $350',
    description: 'Comprehensive storytelling with enhanced visuals and graded finish.',
    features: ['Up to 5 Minute Master', 'VFX & Motion Graphics', 'Advanced Color Grading', '3 Revision Rounds', 'Sound Design'],
    highlighted: true,
  },
  {
    tier: 'PREMIUM',
    price: 'from $700',
    description: 'Full cycle production — from raw shoot handling to finished cinematic.',
    features: ['Full Production Handling', 'Shooting & Direction', 'Complex Compositing VFX', 'Unlimited Revisions', 'All Source Files Provided'],
    highlighted: false,
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative w-full pt-24 pb-32 px-6 bg-background border-t border-border-line overflow-hidden">
      {/* Watermark */}
      <div className="absolute top-0 right-6 select-none pointer-events-none opacity-[0.04] font-display text-[20vw] sm:text-[300px] leading-none text-text z-0 font-bold text-right">
        05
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
            Clear pricing.<br />
            No surprises.
          </h2>
        </motion.div>

        {/* 3 Column Grid separated by vertical lines */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-y border-border-line md:divide-x divide-border-line pt-12 md:pt-0 gap-y-12 md:gap-y-0">
          {pricingPlans.map((plan, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.8, delay: idx * 0.15 }}
              className={`relative flex flex-col h-full bg-background pt-8 pb-12 px-0 md:px-8 xl:px-12 group first:pl-0 last:pr-0 border-b border-border-line md:border-b-0 last:border-b-0 \${plan.highlighted ? 'md:bg-surface' : ''}`}
            >
              {plan.highlighted && (
                <>
                  {/* Highlight thin orange top border */}
                  <div className="absolute top-0 left-0 w-full h-[2px] bg-accent" />
                  {/* Popular Badge */}
                  <div className="flex justify-between items-center mb-12">
                    <span className="font-body text-[10px] tracking-widest text-muted uppercase">
                      {plan.tier}
                    </span>
                    <span className="bg-text text-background font-body text-[9px] tracking-widest uppercase px-2 py-1 font-bold">
                      POPUlAR
                    </span>
                  </div>
                </>
              )}
              
              {!plan.highlighted && (
                <div className="mb-12 border-b border-border-line md:border-transparent pb-4 md:pb-0">
                  <span className="font-body text-[10px] tracking-widest text-muted uppercase">
                    {plan.tier}
                  </span>
                </div>
              )}

              <div className="flex-1 flex flex-col">
                <h3 className="font-display text-5xl md:text-6xl text-text mb-4 uppercase tracking-tighter">
                  {plan.price}
                </h3>
                <p className="font-body text-sm text-muted mb-12 leading-relaxed max-w-sm">
                  {plan.description}
                </p>

                <ul className="flex flex-col mb-16 border-t border-border-line">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className="py-4 border-b border-dashed border-border-line font-body text-xs tracking-wide uppercase text-text/90 group-hover:text-text transition-colors duration-300">
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto">
                  <a href="#contact" className="group/btn flex items-center gap-4 font-body text-xs tracking-widest uppercase text-text hover:text-accent transition-colors duration-300 w-fit">
                    <span>Start Project</span>
                    <motion.div
                      variants={{ hover: { x: 5 } }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className="group-hover/btn:translate-x-2 transition-transform duration-300"
                    >
                      <ArrowRight size={16} strokeWidth={1} />
                    </motion.div>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}