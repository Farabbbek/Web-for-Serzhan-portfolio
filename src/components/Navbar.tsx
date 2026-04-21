'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <motion.nav 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 w-full z-[100] mix-blend-difference"
      >
        <div className="grid grid-cols-2 md:grid-cols-3 items-center w-full px-6 py-6 font-body text-xs tracking-widest uppercase">
          {/* Left: Logo */}
          <div className="font-display font-semibold tracking-[0.2em] text-[10px] z-[110]">
            SERZHAN
          </div>

          {/* Center: Desktop Links */}
          <div className="hidden md:flex justify-center gap-12 text-muted mix-blend-screen">
            <a href="#work" className="hover:text-text transition-colors duration-300">Work</a>
            <a href="#services" className="hover:text-text transition-colors duration-300">Services</a>
            <a href="#about" className="hover:text-text transition-colors duration-300">About</a>
            <a href="#contact" className="hover:text-text transition-colors duration-300">Contact</a>
          </div>

          {/* Right: Desktop Contact & Mobile Hamburger */}
          <div className="flex justify-end items-center z-[110]">
            <a 
              href="mailto:contact@serzhan.work" 
              className="hidden md:block border border-border-line px-4 py-2 hover:bg-text hover:text-background transition-colors duration-300 bg-background/20 backdrop-blur-sm"
            >
              (CONTACT ME)
            </a>
            
            {/* Mobile Hamburger Button */}
            <button 
              className="md:hidden w-8 h-8 flex flex-col justify-center items-end gap-2 text-text ml-4 p-2 focus:outline-none"
              onClick={() => setIsOpen(!isOpen)}
            >
              <div className={`w-6 h-[1px] bg-current transition-transform duration-300 ease-in-out \${isOpen ? 'rotate-45 translate-y-[4px]' : ''}`} />
              <div className={`h-[1px] bg-current transition-all duration-300 ease-in-out \${isOpen ? 'w-6 -rotate-45 -translate-y-[5px]' : 'w-4'}`} />
            </button>
          </div>
        </div>
        <div className="w-full h-[1px] bg-grid-line" />
      </motion.nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 w-full h-screen bg-[#0c0b09] z-[90] flex flex-col justify-center px-6"
          >
            <div className="flex flex-col space-y-8 font-display text-4xl uppercase tracking-tighter w-full pt-24 pb-8 divide-y divide-border-line/30">
              <a href="#work" onClick={() => setIsOpen(false)} className="pt-8 hover:text-accent transition-colors duration-300">Work</a>
              <a href="#services" onClick={() => setIsOpen(false)} className="pt-8 hover:text-accent transition-colors duration-300">Services</a>
              <a href="#about" onClick={() => setIsOpen(false)} className="pt-8 hover:text-accent transition-colors duration-300">About</a>
              <a href="#pricing" onClick={() => setIsOpen(false)} className="pt-8 hover:text-accent transition-colors duration-300">Pricing</a>
              <a href="#contact" onClick={() => setIsOpen(false)} className="pt-8 hover:text-accent transition-colors duration-300">Contact</a>
            </div>
            
            <div className="mt-auto pb-12 w-full pt-8 border-t border-border-line">
              <a 
                href="mailto:contact@serzhan.work" 
                className="w-full border border-border-line px-4 py-4 flex justify-between uppercase font-body text-xs tracking-widest text-text hover:bg-text hover:text-background transition-colors duration-300"
              >
                <span>Email me directly</span>
                <span>→</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}