import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WEBSITE_LINKS } from '../config/constants';

const MenuItems = [
  { label: "Home", link: "/#top" },
  { label: "About", link: "/#about" },
  { label: "Events", link: "/#events" },
  { label: "Team", link: "/#team" },
  { label: "Achievements", link: "/#achievements" },
  { label: "Alumni", link: "/alumni" },
  { label: "Gyansutra", link: WEBSITE_LINKS.GYANSUTRA }
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 30);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 w-full z-[1000] transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] border-b ${
          scrolled ? 'bg-black/95 border-white/10' : 'bg-transparent border-transparent'
        }`}
      >
        <div className={`max-w-[1500px] mx-auto flex justify-between items-center transition-all duration-500 ease-in-out px-5 sm:px-10 lg:px-16 ${
          scrolled ? "py-4" : "py-4 sm:py-5 lg:py-8"
        }`}>
          <a href="/#top" className="flex items-center gap-3.5 no-underline group">
            <img 
              src="/white_logo.png" 
              alt="Nakshatra Logo" 
              className="w-10 h-10 sm:w-[45px] sm:h-[45px] transition-transform duration-300 ease-out group-hover:rotate-[15deg]"
            />
            <span className="hidden sm:block font-orbitron text-white text-base font-bold tracking-[0.35em] uppercase">
              Nakshatra
            </span>
          </a>

          <ul className="hidden lg:flex gap-[35px] m-0 p-0 list-none">
            {MenuItems.map((item) => (
              <li key={item.label}>
                <a 
                  href={item.link} 
                  className="font-rajdhani text-white/40 no-underline text-xs font-semibold uppercase tracking-[0.18em] transition-all duration-300 hover:text-white hover:drop-shadow-[0_0_12px_rgba(255,255,255,0.5)]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <button 
            className="flex lg:hidden flex-col gap-[5px] bg-transparent border-none cursor-pointer p-2.5" 
            onClick={() => setIsOpen(true)}
          >
            <span className="w-[22px] h-[2px] bg-white rounded-sm" />
            <span className="w-[22px] h-[2px] bg-white rounded-sm" />
            <span className="w-[22px] h-[2px] bg-white rounded-sm" />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[2000] flex flex-col items-center justify-center gap-[25px] bg-black/98 backdrop-blur-md"
          >
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-[30px] right-[30px] bg-transparent border-none text-white text-[40px] cursor-pointer font-extralight"
            >
              &times;
            </button>
            
            {MenuItems.map((item, i) => (
              <motion.a
                key={item.label}
                href={item.link}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                onClick={() => setIsOpen(false)}
                className="text-white no-underline text-lg font-orbitron tracking-[6px] uppercase opacity-70"
                whileHover={{ scale: 1.1, opacity: 1 }}
              >
                {item.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;