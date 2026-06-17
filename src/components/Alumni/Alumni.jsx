import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useSheetData } from '../../hooks/useSheetData';
import { SHEET_URLS } from '../../config/sheets';
import Navbar from '../Navbar';
import Footer from '../Footer';

const FALLBACK_IMAGE = "https://res.cloudinary.com/dblbthshx/image/upload/v1/samples/people/smiling-man";

const Alumni = () => {
  useEffect(() => {
    document.title = "Alumni | Nakshatra NSUT";
  }, []);

  const { data: rawAlumni, loading, error } = useSheetData(SHEET_URLS.alumni);
  const [activeYear, setActiveYear] = useState(null);

  if (loading) return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <p className="text-white/40 font-orbitron text-xs tracking-[0.6em] uppercase animate-pulse">
        Loading Alumni Archive...
      </p>
    </div>
  );

  if (error || rawAlumni.length === 0) return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <p className="text-white/40 font-orbitron text-xs tracking-[0.6em] uppercase">
        No Alumni Data Found
      </p>
    </div>
  );

  const alumni = rawAlumni.map(m => ({
    name: m.name,
    role: m.role,
    image: m.image || FALLBACK_IMAGE,
    batch: m.batch,
    served_year: parseInt(m.served_year),
  }));

  const grouped = alumni.reduce((acc, member) => {
    const yr = member.served_year;
    if (!acc[yr]) acc[yr] = [];
    acc[yr].push(member);
    return acc;
  }, {});

  const years = Object.keys(grouped).sort((a, b) => b - a);

  if (!activeYear) setActiveYear(years[0]);

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <main className="relative z-10 pt-40 pb-20 max-w-7xl mx-auto px-6">

        <div className="mb-20 text-center">
          <h1 className="text-[40px] md:text-[100px] text-white leading-tight font-audiowide uppercase tracking-tighter">
            Our <span className="text-white/20">Alumni</span>
          </h1>
          <div className="w-20 h-[2px] bg-white mx-auto mt-4" />
          <p className="font-orbitron text-[10px] tracking-[0.6em] text-white/40 uppercase mt-6">
            The Ones Who Built This
          </p>
        </div>

        <div className="flex justify-center gap-4 flex-wrap mb-20">
          {years.map(year => (
            <button
              key={year}
              onClick={() => setActiveYear(year)}
              className={`px-8 py-3 font-orbitron text-[10px] tracking-[0.4em] uppercase border transition-all duration-300 ${
                activeYear === year
                  ? 'bg-white text-black border-white'
                  : 'bg-transparent text-white/40 border-white/10 hover:border-white/40 hover:text-white'
              }`}
            >
              {year}
            </button>
          ))}
        </div>

        <motion.div
          key={activeYear}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          {grouped[activeYear]?.map((member, i) => (
            <motion.div
              key={`${member.name}-${i}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="group relative border border-white/10 hover:border-white/30 transition-all duration-500"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
              </div>

              <div className="p-6 space-y-1">
                <p className="font-orbitron text-[9px] tracking-[0.4em] text-white/30 uppercase">
                  Batch {member.batch} // {member.served_year}
                </p>
                <h3 className="font-audiowide text-white uppercase tracking-tighter text-lg leading-tight">
                  {member.name}
                </h3>
                <p className="font-rajdhani text-white/50 uppercase tracking-widest text-sm">
                  {member.role}
                </p>
              </div>

              <div className="absolute top-4 right-4 w-2 h-2 bg-white/20 group-hover:bg-white transition-all duration-300" />
            </motion.div>
          ))}
        </motion.div>

      </main>
      <Footer />
    </div>
  );
};

export default Alumni;