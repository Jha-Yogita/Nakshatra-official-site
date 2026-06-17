import React, { useState, useRef, useId, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, useInView } from 'framer-motion';
import { IconRocket, IconTargetArrow, IconNavigation } from '@tabler/icons-react';
import useEventDetails from '../../customHooks/useEventDetails';
import Navbar from '../Navbar';
import Footer from '../Footer';

const AllEvents = () => {
  useEffect(() => {
    document.title = "Events | Nakshatra NSUT";
  }, []);

  const eventDetails = useEventDetails();
  const years = Object.keys(eventDetails.allEvents).sort((a, b) => b - a);
  const [activeEvent, setActiveEvent] = useState(null);
  const containerRef = useRef(null);
  const id = useId();

  // Restoring the "Drawing" effect of the timeline
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  const scrollToYear = (year) => {
    const element = document.getElementById(`year-${year}`);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 120,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-black text-white font-sans selection:bg-cyan-500 selection:text-black">
      <Navbar />

      {/* 1. RESTORED SIDE NAV - High Visibility */}
      <nav className="fixed left-6 md:left-12 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col gap-6 p-6 border border-white/10 bg-black/40 backdrop-blur-xl rounded-sm">
        <div className="flex flex-col items-center gap-2 mb-4">
          <IconNavigation size={16} className="text-cyan-500 animate-pulse" />
          <div className="h-10 w-[1px] bg-gradient-to-b from-cyan-500 to-transparent" />
        </div>
        {years.map((year) => (
          <button 
            key={year} 
            onClick={() => scrollToYear(year)} 
            className="group relative flex items-center justify-center"
          >
            <span className="font-audiowide text-2xl text-white/20 group-hover:text-cyan-500 group-hover:scale-110 transition-all duration-300">
              {year}
            </span>
            <motion.div className="absolute -right-2 w-1 h-1 bg-cyan-500 rounded-full opacity-0 group-hover:opacity-100" layoutId="activeDot" />
          </button>
        ))}
      </nav>

      {/* 2. THE TIMELINE EFFECT (Animated Drawing Line) */}
      <div className="fixed left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-white/5 z-0 hidden md:block">
        <motion.div 
          style={{ scaleY }} 
          className="absolute top-0 left-0 w-full bg-gradient-to-b from-cyan-400 via-blue-500 to-cyan-400 origin-top shadow-[0_0_20px_rgba(6,182,212,0.6)]" 
        />
      </div>

      <main className="relative z-10 pt-44 pb-20 max-w-7xl mx-auto px-6">
        
        {/* HEADER - Restored Audiowide Italic */}
        <header className="mb-80 text-center relative">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            className="text-8xl md:text-[12rem] font-audiowide uppercase tracking-tighter leading-none italic"
          >
            EVENTS
          </motion.h1>
          <div className="flex justify-center items-center gap-6 mt-4">
             <div className="h-[1px] w-20 bg-cyan-500/50" />
             <p className="font-orbitron text-[10px] tracking-[1.5em] text-cyan-400 uppercase">Archive_System</p>
             <div className="h-[1px] w-20 bg-cyan-500/50" />
          </div>
        </header>

        {years.map((year) => (
          <section key={year} id={`year-${year}`} className="mb-96 relative pt-20">
            
            {/* STICKY YEAR - Restored Ghost Effect */}
            <div className="sticky top-1/2 -translate-y-1/2 z-0 h-0 flex justify-center pointer-events-none opacity-20">
                <h2 className="text-[15rem] md:text-[25rem] font-audiowide text-white/[0.03] uppercase leading-none select-none">
                  {year}
                </h2>
            </div>

            {/* YEAR MARKER NODE */}
            <div className="relative z-10 flex flex-col items-center mb-52">
                <motion.div 
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  className="bg-cyan-500 w-3 h-3 rounded-full shadow-[0_0_20px_cyan]"
                />
                <div className="mt-6 bg-black border border-white/20 px-12 py-4">
                   <span className="font-orbitron text-lg font-bold tracking-[0.8em] text-white uppercase italic">{year}</span>
                </div>
            </div>

            {/* EVENT PLANET NODES */}
            <div className="space-y-80 relative z-20">
              {eventDetails.allEvents[year].map((event, index) => {
                const isEven = index % 2 === 0;
                return (
                  <motion.div 
                    key={`${event.name}-${index}`} 
                    initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    className={`flex flex-col md:flex-row items-center gap-16 md:gap-40 ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                  >
                    
                    {/* THE PLANET (Circular Interaction) */}
                    <motion.div 
                      layoutId={`planet-${event.name}-${year}-${id}`}
                      onClick={() => setActiveEvent({ ...event, year })}
                      className="relative w-80 h-80 md:w-[450px] md:h-[450px] shrink-0 cursor-pointer group"
                    >
                      {/* Orbital Ring Animation */}
                      <div className="absolute -inset-12 border border-white/5 rounded-full group-hover:border-cyan-500/40 transition-all duration-1000 animate-[spin_30s_linear_infinite]" />
                      <div className="absolute -inset-4 border border-cyan-500/10 rounded-full group-hover:scale-110 transition-all duration-700" />
                      
                      <div className="absolute inset-0 overflow-hidden rounded-full border-2 border-white/10 group-hover:border-cyan-400 transition-all duration-500 shadow-2xl">
                        <motion.img 
                          layoutId={`img-${event.name}-${year}-${id}`}
                          src={event.poster} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                      </div>
                      
                      {/* Floating Name Tag */}
                      <div className={`absolute bottom-10 ${isEven ? '-right-10' : '-left-10'} bg-black/80 border border-white/20 px-8 py-5 backdrop-blur-2xl group-hover:border-cyan-500 transition-colors z-30 shadow-2xl`}>
                         <h3 className="text-2xl md:text-3xl font-audiowide text-white uppercase italic tracking-tighter">{event.name}</h3>
                         <div className="h-[2px] w-0 bg-cyan-500 group-hover:w-full transition-all duration-500 mt-2" />
                      </div>
                    </motion.div>

                    {/* EVENT CONTENT - Syncing Fonts */}
                    <div className={`flex-1 ${isEven ? 'md:text-left' : 'md:text-right'} space-y-8`}>
                      <div className={`flex items-center gap-4 ${isEven ? 'justify-start' : 'justify-end'}`}>
                         <span className="font-orbitron text-[10px] tracking-[0.8em] text-cyan-500 uppercase">Sector_{year}</span>
                      </div>
                      <h3 className="text-5xl md:text-7xl font-audiowide uppercase tracking-tighter leading-[0.9] italic group-hover:text-cyan-400 transition-colors">
                        {event.name}
                      </h3>
                      <p className="font-rajdhani text-2xl text-white/40 uppercase tracking-[0.1em] leading-relaxed line-clamp-3">
                        {event.description}
                      </p>
                      <button 
                         onClick={() => setActiveEvent({ ...event, year })}
                         className="group relative px-12 py-4 border border-white/10 overflow-hidden"
                      >
                        <div className="absolute inset-0 bg-white translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300" />
                        <span className="relative font-orbitron text-[10px] tracking-[0.6em] uppercase group-hover:text-black transition-colors">
                          View Mission_Log
                        </span>
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </section>
        ))}
      </main>

      {/* 4. MODAL - Restored with Proper Sizing & Fonts */}
      <AnimatePresence>
        {activeEvent && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 backdrop-blur-3xl bg-black/90">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0" onClick={() => setActiveEvent(null)} />
            
            <motion.div 
              layoutId={`planet-${activeEvent.name}-${activeEvent.year}-${id}`}
              className="relative w-full max-w-2xl bg-black border border-white/20 rounded-sm overflow-hidden z-10 shadow-[0_0_100px_rgba(6,182,212,0.2)]"
            >
              <motion.div layoutId={`img-${activeEvent.name}-${activeEvent.year}-${id}`} className="w-full h-80 md:h-[450px] overflow-hidden relative border-b border-white/10">
                <img src={activeEvent.poster} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90" />
              </motion.div>
              
              <div className="p-10 md:p-16 space-y-8">
                <div>
                  <p className="font-orbitron text-[10px] tracking-[0.6em] text-cyan-500 uppercase mb-4 flex items-center gap-2">
                    <IconRocket size={14} /> Mission_Intel // {activeEvent.year}
                  </p>
                  <h2 className="text-5xl md:text-6xl font-audiowide uppercase tracking-tighter leading-none italic">{activeEvent.name}</h2>
                </div>

                <p className="font-rajdhani text-2xl text-white/70 uppercase tracking-widest leading-relaxed border-l-2 border-cyan-500/50 pl-8">
                  {activeEvent.description}
                </p>

                {activeEvent.winners && (
                  <div className="pt-8 border-t border-white/5 flex items-start gap-6">
                    <IconTargetArrow size={28} className="text-cyan-500" />
                    <div>
                       <h4 className="font-orbitron text-[10px] tracking-widest text-white/20 uppercase mb-2">Victory Commanders</h4>
                       <p className="font-audiowide text-3xl text-white tracking-tighter uppercase italic">{activeEvent.winners}</p>
                    </div>
                  </div>
                )}
                <button onClick={() => setActiveEvent(null)} className="w-full py-6 bg-white text-black font-orbitron text-[11px] font-bold tracking-[0.8em] uppercase hover:bg-cyan-500 transition-all">
                  Close Transmission
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
};

export default AllEvents;