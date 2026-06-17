import { lazy, Suspense } from 'react';
import { BlurFade } from './magicui/blur-fade';
import { AuroraText } from "@/components/magicui/aurora-text";
import Button_arrows_down from './Button_arrows_down';
import { motion } from 'framer-motion';

const Spline = lazy(() => import('@splinetool/react-spline'));

const Hero = () => {
  return (
    <section className="relative w-full h-screen bg-black overflow-hidden flex flex-col items-center justify-center">

      {/* 1. THE INTERACTIVE LAYER: Responsive & Playable */}
      <div className="absolute inset-0 z-10 flex items-center justify-center">
        <Suspense fallback={<div className="w-full h-full bg-black" />}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
            /* MOBILE: Increase scale to 150%+ so the 3D object fills the narrow screen 
               DESKTOP: Keep it closer to 100-115%
            */
            className="relative w-[150%] h-[150%] md:w-full md:h-full lg:h-[115%] lg:w-[115%] flex items-center justify-center"
          >
            <Spline
              scene="https://prod.spline.design/JZcKACGRoGfIRydr/scene.splinecode"
              className="pointer-events-auto transform scale-75 md:scale-100"
            />
            {/* Spline Watermark Blocker - Relative to Spline */}
            <div className="absolute bottom-10 right-50 w-50 h-20 bg-black z-50 pointer-events-none" />
          </motion.div>
        </Suspense>
      </div>

      {/* 2. THE TEXT LAYER: Pass-through clicks to the Spline */}
      <div className="relative z-20 w-full h-full flex flex-col items-center justify-center pointer-events-none select-none px-6">

        <div className="text-center w-full max-w-[90vw] md:max-w-none">
          <BlurFade blur="20px" duration={1} delay={0.2}>
            {/* RESPONSIVE HEADING: Scaled for XS, SM, MD, and LG screens */}
            <h1 className="text-[2.8rem] sm:text-[4rem] md:text-[7rem] lg:text-[10rem] font-bold tracking-[-0.02em] font-audiowide leading-[1.1] md:leading-none text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]">
              <AuroraText colors={["#ffffff", "#71717a", "#ffffff", "#d4d4d8"]}>
                NAKSHATRA
              </AuroraText>
            </h1>
          </BlurFade>

          {/* IMPROVED SUBHEADING: Better scaling and wrapping */}
          <BlurFade blur="10px" duration={1} delay={0.6}>
            <div className="mt-4 md:mt-6 flex flex-col items-center">
              {/* Society Name: Tracking (letter-spacing) reduced on mobile to prevent overflow */}
              <h2 className="text-[0.55rem] sm:text-[0.7rem] md:text-base lg:text-lg text-white font-medium tracking-[0.4em] md:tracking-[1em] uppercase drop-shadow-[0_4px_4px_rgba(0,0,0,1)] text-center">
                The Astronomy <span className="text-white/40">&</span> Mathematics Society
              </h2>

              {/* NSUT DELHI Tag */}
              <div className="mt-3 md:mt-4 bg-black/40 px-3 py-1 md:px-4 md:py-1 rounded-sm border border-white/10 backdrop-blur-sm">
                <p className="text-[8px] md:text-[10px] text-white tracking-[0.3em] md:tracking-[0.5em] uppercase font-bold">
                  NSUT DELHI
                </p>
              </div>
            </div>
          </BlurFade>

          {/* Responsive Gradient Line: Shorter on mobile */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ delay: 1, duration: 1.5 }}
            className="h-[1px] w-32 md:w-64 bg-gradient-to-r from-transparent via-white to-transparent mt-8 md:mt-12 mx-auto"
          />
        </div>

        {/* CTA Button: Adjusted bottom position for small screens */}
        <div className="absolute bottom-10 md:bottom-16 pointer-events-auto">
          <BlurFade delay={1.5}>
            <Button_arrows_down text="SURVEY COSMOS" id="#about" />
          </BlurFade>
        </div>
      </div>

      {/* 3. COHERENCE DETAILS */}
      {/* Dark Vignette to ground the scene */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,black_95%)] z-0 pointer-events-none" />

      {/* Loader Echo - Bottom Left Metadata */}
      <div className="absolute bottom-10 left-10 opacity-40 pointer-events-none hidden md:block">
        <p className="text-[10px] font-mono text-white tracking-[0.3em] leading-relaxed">
          Gμν + Λgμν = 8πG/c⁴ Tμν <br />
          <span className="text-white/60">SYS_INTERFACE: ACTIVE_LINK</span>
        </p>
      </div>

    </section>
  );
};

export default Hero;