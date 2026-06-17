import React, { useRef } from "react";
import { motion } from "framer-motion";
import { Telescope, Target, Users } from "lucide-react";
import CalculusGraph from "./MathElements/CalculusGraph";
import { FloatingEquations } from "./MathElements/FloatingEquations";

const Card = ({ pillar, i }) => {
  const cardRef = useRef(null);

  const rafRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
    }

    rafRef.current = requestAnimationFrame(() => {
      if (!cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      cardRef.current.style.setProperty("--mouse-x", `${x}px`);
      cardRef.current.style.setProperty("--mouse-y", `${y}px`);
    });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ delay: i * 0.2, duration: 0.8 }}
      className="group relative bg-white/[0.02] border border-white/10 p-12 overflow-hidden rounded-none transition-all duration-500 hover:border-white/40"
    >
      {/* 1. Mouse-Following Internal Glow */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none mix-blend-screen"
        style={{
          background: `radial-gradient(400px circle at var(--mouse-x) var(--mouse-y), rgba(255,255,255,0.15), transparent 80%)`
        }}
      />

      {/* 2. Top Accent Line (Permanent but brightens on hover) */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-white/20 group-hover:bg-white/60 transition-colors duration-500" />

      {/* 3. Corner Brackets (Appear on hover) */}
      <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-white opacity-0 group-hover:opacity-100 transition-all duration-500 -translate-x-2 -translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0" />
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-white opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-2 translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0" />

      <div className="relative z-10 text-center">
        {/* 4. Icon Animation */}
        <div className="mb-10 flex justify-center text-white group-hover:text-cyan-400 group-hover:scale-110 group-hover:drop-shadow-[0_0_15px_rgba(0,255,247,0.5)] transition-all duration-700">
          {pillar.icon}
        </div>

        {/* 5. Typography Transition */}
        <h3 className="text-lg font-bold text-white mb-5 tracking-[0.5em] font-orbitron group-hover:tracking-[0.6em] transition-all duration-500">
          {pillar.title}
        </h3>
        <p className="text-gray-500 group-hover:text-gray-200 transition-colors leading-relaxed font-rajdhani text-sm tracking-widest">
          {pillar.desc}
        </p>
      </div>
    </motion.div>
  );
};

const About = () => {
  return (
    <section id="about" className="relative w-full min-h-screen bg-black overflow-hidden flex flex-col items-center py-24 px-6 text-white">
      
      {/* BACKGROUND ANIMATION LAYER */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 opacity-80 grayscale brightness-125 contrast-150">
          <FloatingEquations />
        </div>
        <div className="absolute inset-0 opacity-40 grayscale rotate-180 scale-125">
          <FloatingEquations />
        </div>
      </div>
      
      {/* Permanent Light Source */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-white/[0.03] rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-white/[0.03] rounded-full blur-[120px]" />

      {/* HEADER */}
      <div className="relative z-10 mb-24 text-center">
        <motion.h1 
          initial={{ opacity: 0, scale: 1.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="text-6xl md:text-9xl font-bold font-orbitron uppercase tracking-tighter drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]"
        >
          ABOUT <span className="text-white/20">US</span>
        </motion.h1>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="w-[280px] h-[2px] bg-white mt-8 mx-auto origin-center"
          />
      </div>

      {/* DESCRIPTION */}
      <div className="relative z-10 max-w-4xl text-center mb-32 px-4">
        <motion.p 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-lg md:text-xl text-gray-300 font-light leading-relaxed font-rajdhani tracking-[0.25em] uppercase"
        >
          <span className="text-white font-black underline underline-offset-8 decoration-white/20">NSUT Nakshatra</span> is the convergence of curiosity and logic. 
          We operate at the intersection of the infinite, from celestial mechanics to mathematical beauty.
        </motion.p>
      </div>

      {/* CARDS - Refined with Enhanced Hover */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full">
        {[
          { title: "Vision", icon: <Telescope size={48} strokeWidth={1.5} />, desc: "Decoding cosmic laws through the lens of mathematical elegance." },
          { title: "Mission", icon: <Target size={48} strokeWidth={1.5} />, desc: "Building a gravitational field where science and innovation collide." },
          { title: "Community", icon: <Users size={48} strokeWidth={1.5} />, desc: "A collective of dreamers and researchers united by the void." }
        ].map((pillar, i) => (
          <Card key={i} pillar={pillar} i={i} />
        ))}
      </div>

      {/* FOOTER GRAPH */}
      <div className="absolute bottom-0 left-0 w-full h-[45%] pointer-events-none opacity-40 grayscale brightness-125">
         <CalculusGraph />
         <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
      </div>

    </section>
  );
};

export default About;