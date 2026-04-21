'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function Contact() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [email, setEmail] = useState('');

  const today = new Date().getFullYear();

  return (
    <section id="contact" className="relative w-full pt-32 pb-6 px-6 bg-background border-t border-border-line overflow-hidden flex flex-col justify-between min-h-screen">
      {/* Watermark */}
      <div className="absolute top-0 right-6 select-none pointer-events-none opacity-[0.04] font-display text-[20vw] sm:text-[300px] leading-none text-text z-0 font-bold text-right">
        06
      </div>

      <div className="relative z-10 w-full mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 mt-12 md:mt-24">
          
          {/* Left Column: Form */}
          <div className="col-span-1 lg:col-span-8 flex flex-col pt-4 pr-0 lg:pr-12 md:border-r border-border-line">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <h2 className="font-display text-6xl md:text-8xl xl:text-[120px] uppercase tracking-tighter leading-[0.8] mb-12">
                Got a project<br />
                in mind?
              </h2>

              <div className="w-full max-w-xl">
                {!isExpanded ? (
                  <form 
                    onSubmit={(e) => { e.preventDefault(); setIsExpanded(true); }}
                    className="flex flex-col sm:flex-row items-end sm:items-center w-full border-b border-text/50 pb-2 transition-colors duration-300 focus-within:border-accent"
                  >
                    <input
                      type="email"
                      placeholder="ENTER YOUR EMAIL"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="flex-1 w-full bg-transparent border-none outline-none font-body text-base uppercase tracking-widest text-text placeholder-muted py-4 sm:py-0 rounded-none mix-blend-difference"
                    />
                    <button 
                      type="submit"
                      className="group flex flex-shrink-0 items-center justify-end sm:w-auto mt-4 sm:mt-0 font-body text-xs tracking-widest text-text hover:text-accent uppercase transition-colors duration-300 whitespace-nowrap"
                    >
                      <span className="mr-4">Send Message</span>
                      <ArrowRight size={16} strokeWidth={1} className="group-hover:translate-x-2 transition-transform duration-300" />
                    </button>
                  </form>
                ) : (
                  <AnimatePresence>
                    <motion.form
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                      className="flex flex-col space-y-12"
                    >
                      <div className="flex flex-col">
                        <label className="font-body text-[10px] tracking-widest text-muted uppercase mb-4">Email</label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full bg-transparent border-b border-text/30 outline-none font-body text-sm uppercase tracking-widest pb-4 text-text focus:border-accent transition-colors duration-300 rounded-none mix-blend-difference"
                        />
                      </div>
                      <div className="flex flex-col">
                        <label className="font-body text-[10px] tracking-widest text-muted uppercase mb-4">Name</label>
                        <input
                          type="text"
                          required
                          className="w-full bg-transparent border-b border-text/30 outline-none font-body text-sm uppercase tracking-widest pb-4 text-text focus:border-accent transition-colors duration-300 rounded-none mix-blend-difference"
                        />
                      </div>
                      <div className="flex flex-col">
                        <label className="font-body text-[10px] tracking-widest text-muted uppercase mb-4">Project Type</label>
                        <select
                          className="w-full bg-transparent border-b border-text/30 outline-none font-body text-sm uppercase tracking-widest pb-4 text-text focus:border-accent transition-colors duration-300 appearance-none rounded-none mix-blend-difference cursor-none"
                        >
                          <option value="edit">Video Editing</option>
                          <option value="vfx">VFX & Compositing</option>
                          <option value="color">Color Grading</option>
                          <option value="full">Full Production</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                      <div className="flex flex-col">
                        <label className="font-body text-[10px] tracking-widest text-muted uppercase mb-4">Message</label>
                        <textarea
                          rows={4}
                          className="w-full bg-transparent border-b border-text/30 outline-none font-body text-sm uppercase tracking-wider pb-4 text-text focus:border-accent transition-colors duration-300 resize-none rounded-none mix-blend-difference"
                        ></textarea>
                      </div>
                      <button 
                        type="submit"
                        className="group flex items-center justify-start font-body text-xs tracking-widest text-text hover:text-accent uppercase transition-colors duration-300 mt-4"
                      >
                        <span className="mr-4">Submit Inquiry</span>
                        <ArrowRight size={16} strokeWidth={1} className="group-hover:translate-x-2 transition-transform duration-300" />
                      </button>
                    </motion.form>
                  </AnimatePresence>
                )}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Links */}
          <div className="col-span-1 lg:col-span-4 flex flex-col pt-4 lg:pl-12">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h3 className="font-body text-[10px] tracking-widest text-muted uppercase mb-12">
                Connect
              </h3>
              <ul className="flex flex-col border-t border-border-line w-full">
                {['Instagram', 'Telegram', 'YouTube'].map((social, idx) => (
                  <li key={idx} className="flex justify-between items-center py-6 border-b border-grid-line group cursor-pointer">
                    <span className="font-display text-2xl md:text-3xl uppercase tracking-tight text-text group-hover:text-accent transition-colors duration-500">
                      {social}
                    </span>
                    <motion.div
                      variants={{
                        hover: { x: 10, color: '#e8620a' }
                      }}
                      className="opacity-0 group-hover:opacity-100 transition-all duration-300"
                    >
                      <ArrowRight size={24} strokeWidth={1} />
                    </motion.div>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 w-full border-t border-border-line pt-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-12 md:gap-0 mt-auto">
        <h1 className="font-display text-[15vw] sm:text-[180px] leading-[0.7] tracking-tighter uppercase font-semibold text-text mix-blend-exclusion">
          SERZHAN
        </h1>
        
        <div className="font-body text-[10px] tracking-widest text-muted uppercase whitespace-nowrap mb-2 md:mb-6">
          © {today} Serzhan. All rights reserved.
        </div>
      </footer>
    </section>
  );
}