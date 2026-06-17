import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { IconArrowLeft, IconArrowRight } from '@tabler/icons-react';
import { useSheetData } from '../../hooks/useSheetData';
import { SHEET_URLS } from '../../config/sheets';

const Team = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const { data: teamMembers, loading, error } = useSheetData(SHEET_URLS.team);
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % teamMembers.length);
  };
  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + teamMembers.length) % teamMembers.length);
  };

  useEffect(() => {
    if (teamMembers.length === 0 || !isInView) return;
    const interval = setInterval(handleNext, 6000);
    return () => clearInterval(interval);
  }, [activeIndex, teamMembers, isInView]);

  if (loading) return (
    <section id="team" className="relative bg-black min-h-screen flex items-center justify-center">
      <p className="text-white/40 font-orbitron text-xs tracking-[0.6em] uppercase animate-pulse">Loading Personnel...</p>
    </section>
  );

  if (error || teamMembers.length === 0) return (
    <section id="team" className="relative bg-black min-h-screen flex items-center justify-center">
      <p className="text-white/40 font-orbitron text-xs tracking-[0.6em] uppercase">No Data Found</p>
    </section>
  );

  const member = teamMembers[activeIndex];

  return (
    <section ref={containerRef} id="team" className="relative bg-black py-24 px-6 min-h-screen flex flex-col justify-center overflow-hidden">
      
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        <div className="mb-20">
          <h2 className="text-[40px] md:text-[100px] text-white text-center leading-tight font-audiowide uppercase tracking-tighter">
            Our <span className="text-white/20">Team</span>
          </h2>
          <div className="w-20 h-[2px] bg-white mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          
          <div className="relative h-[400px] md:h-[600px] w-full flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
                className="relative w-full h-full border border-white/10 rounded-2xl overflow-hidden shadow-2xl"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
              </motion.div>
            </AnimatePresence>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 border-b-2 border-r-2 border-white/20 -z-10" />
            <div className="absolute -top-4 -left-4 w-32 h-32 border-t-2 border-l-2 border-white/20 -z-10" />
          </div>

          <div className="flex flex-col space-y-8">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div>
                <p className="text-white/40 font-orbitron text-[10px] tracking-[0.6em] uppercase mb-4">
                  Personnel // {member.batch ? `Batch ${member.batch}` : 'Core'}
                </p>
                <h3 className="text-4xl md:text-7xl font-audiowide text-white uppercase tracking-tighter leading-none">
                  {member.name}
                </h3>
                <p className="text-white font-orbitron text-sm md:text-lg tracking-[0.2em] uppercase mt-4">
                  {member.role}
                </p>
              </div>

              <p className="text-gray-400 font-rajdhani text-lg md:text-2xl leading-relaxed uppercase tracking-widest border-l-2 border-white/10 pl-8">
                {member.bio || "Leading the collective exploration of astronomical sciences and mathematical complexity within the Nakshatra ecosystem."}
              </p>

              <div className="flex gap-6 pt-10">
                <button
                  onClick={handlePrev}
                  className="p-4 border border-white/10 text-white hover:bg-white hover:text-black transition-all duration-300"
                >
                  <IconArrowLeft size={24} />
                </button>
                <button
                  onClick={handleNext}
                  className="p-4 border border-white/10 text-white hover:bg-white hover:text-black transition-all duration-300"
                >
                  <IconArrowRight size={24} />
                </button>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="mt-12 flex justify-center gap-2">
          {teamMembers.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${i === activeIndex ? 'bg-white w-6' : 'bg-white/20'}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Team;