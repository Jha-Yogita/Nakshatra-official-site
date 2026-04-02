import React from 'react'
import { motion } from 'framer-motion'
import './LoaderBasic.css'

const LoaderBasic = ({ fadeOut = false }) => {
  return (
    <>
    <motion.main
      initial={{ opacity: 1 }}
      animate={{ opacity: fadeOut ? 0 : 1 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 bg-black/90 flex items-center justify-center z-50"
    >
      <div className="relative w-60 h-60" role="status" aria-label="Loading">
        {/* Neon blue outer ring */}
        <motion.span
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, ease: 'linear', duration: 1.6 }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full w-72 h-72 pointer-events-none"
          style={{
            backgroundImage: 'conic-gradient(from 180deg, transparent, rgba(56,189,248,1), transparent)',
          }}
        >
          <span className="absolute inset-px rounded-full bg-black/90" />
        </motion.span>

        {/* Pink inner ring */}
        <motion.span
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, ease: 'linear', duration: 2.2 }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full w-64 h-64 pointer-events-none"
          style={{
            backgroundImage: 'conic-gradient(from 120deg, transparent, rgba(236,72,153,1), transparent)',
          }}
        >
          <span className="absolute inset-px rounded-full bg-black/90" />
        </motion.span>
        {/* Center logo (commented out) */}
        {/*
        <img
          src="/Logo_White.png"
          alt="Logo"
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-158 h-100 object-contain pointer-events-none"
        />
        */}

        {/* Rocket loader from temp/index.html */}
        <div className="rocket-loader">
          <div className="rocket">
            <div className="rocket-extras" />
            <div className="jet"><span /></div>
          </div>
          <p className="absolute bottom-5 left-1/3 animate-pulse font-anurati text-sm">LOADI NG</p>
        </div>
      </div>
    </motion.main>

    {/* White flash overlay placed outside the fading element so it's not dimmed */}
    <div
      className={`fixed inset-0 transition-opacity duration-300 pointer-events-none ${
        fadeOut ? 'opacity-100' : 'opacity-0'
      }`}
      style={{ backgroundColor: 'white', zIndex: 99999 }}
    />
    </>
  )
}

export default LoaderBasic