import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import GeometricGrid from "./MathElements/GeometricGrid";
import CalculusGraph from "./MathElements/CalculusGraph";
import { FloatingEquations } from "./MathElements/FloatingEquations";
import MathPattern from "./MathElements/MathPattern";

const Card = ({ pillar, i }) => {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cardRef.current.style.setProperty("--mouse-x", `${x}px`);
    cardRef.current.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: i * 0.2, duration: 0.8 }}
      className="group relative bg-white/[0.02] border border-white/10 p-12 overflow-hidden rounded-none transition-all duration-500 hover:border-white/40"
    >
      {/* 1. Mouse-Following Internal Glow */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(400px circle at var(--mouse-x) var(--mouse-y), rgba(255,255,255,0.06), transparent 80%)`
        }}
      />

      {/* 2. Top Accent Line (Permanent but brightens on hover) */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-white/20 group-hover:bg-white/60 transition-colors duration-500" />

      {/* 3. Corner Brackets (Appear on hover) */}
      <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-white opacity-0 group-hover:opacity-100 transition-all duration-500 -translate-x-2 -translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0" />
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-white opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-2 translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0" />

      <div className="relative z-10 text-center">
        {/* 4. Icon Animation */}
        <div className="text-5xl mb-10 grayscale brightness-200 opacity-40 group-hover:opacity-100 group-hover:grayscale-0 group-hover:scale-110 group-hover:drop-shadow-[0_0_15px_rgba(255,255,255,0.3)] transition-all duration-700">
          {pillar.icon}
        </div>

        {/* 5. Typography Transition */}
        <h3 className="text-lg font-bold text-white mb-5 tracking-[0.5em] font-orbitron uppercase group-hover:tracking-[0.6em] transition-all duration-500">
          {pillar.title}
        </h3>
        <p className="text-gray-500 group-hover:text-gray-200 transition-colors leading-relaxed font-rajdhani text-sm tracking-widest uppercase">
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
        <div className="absolute inset-0 opacity-20 grayscale invert mix-blend-screen scale-110">
          <MathPattern />
          <div className="opacity-40">
            <GeometricGrid />
          </div>
        </div>
      </div>
      
      {/* Permanent Light Source */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-white/[0.03] rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-white/[0.03] rounded-full blur-[120px]" />

      {/* HEADER */}
      <div className="relative z-10 mb-24 text-center">
        <motion.h1 
          initial={{ opacity: 0, scale: 1.8, filter: "blur(15px)" }}
          whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="text-6xl md:text-9xl font-bold font-orbitron uppercase tracking-tighter drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]"
        >
          ABOUT <span className="text-white/20">US</span>
        </motion.h1>
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: "280px" }}
          transition={{ delay: 0.8, duration: 1.2 }}
          className="h-[1px] bg-white/40 mt-4 mx-auto"
        />
      </div>

      {/* DESCRIPTION */}
      <div className="relative z-10 max-w-4xl text-center mb-32 px-4">
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-lg md:text-xl text-gray-300 font-light leading-relaxed font-rajdhani tracking-[0.25em] uppercase"
        >
          <span className="text-white font-black underline underline-offset-8 decoration-white/20">NSUT Nakshatra</span> is the convergence of curiosity and logic. 
          We operate at the intersection of the infinite—from celestial mechanics to mathematical beauty.
        </motion.p>
      </div>

      {/* CARDS - Refined with Enhanced Hover */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full">
        {[
          { title: "VISION", icon: "🔭", desc: "Decoding cosmic laws through the lens of mathematical elegance." },
          { title: "MISSION", icon: "🎯", desc: "Building a gravitational field where science and innovation collide." },
          { title: "COMMUNITY", icon: "🌟", desc: "A collective of dreamers and researchers united by the void." }
        ].map((pillar, i) => (
          <Card key={i} pillar={pillar} i={i} />
        ))}
      </div>

      {/* FOOTER GRAPH */}
      <div className="absolute bottom-0 left-0 w-full h-[45%] pointer-events-none opacity-60 grayscale brightness-125 mix-blend-lighten">
         <CalculusGraph />
         <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
      </div>

    </section>
  );
};

export default About;