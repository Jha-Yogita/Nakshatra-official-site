import React, { useEffect, useRef, useState, useId, createContext } from "react";
// Import icons individually to avoid potential tree-shaking/path issues
import { IconArrowNarrowLeft, IconArrowNarrowRight, IconX } from "@tabler/icons-react";
import { AnimatePresence, motion } from "framer-motion";
import { useOutsideClick } from "../../hooks/use-outside-click"; // Adjusted path - check if this is correct
import useEventDetails from '../../customHooks/useEventDetails';
import { useNavigate } from 'react-router-dom';

export const CarouselContext = createContext({
  onCardClose: () => {},
  currentIndex: 0,
});

export default function Events() {
  const { recentEvents } = useEventDetails();
  const navigate = useNavigate();
  
  const cards = recentEvents.map((event, index) => (
    <Card key={event.name} card={{
      category: event.year || "2024",
      title: event.name,
      src: event.poster,
      content: <EventContent event={event} />
    }} index={index} />
  ));

  return (
    <div id="events" className="w-full h-full py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-5xl md:text-8xl font-bold font-orbitron text-white uppercase tracking-tighter mb-10">
          Recent <span className="text-white/20">Events</span>
        </h2>
      </div>
      <Carousel items={cards} />
      
      <div className="flex justify-center mt-10">
         <button 
           onClick={() => navigate('/all-events')}
           className="px-8 py-4 bg-transparent border border-white/20 text-white font-orbitron text-[10px] tracking-[0.4em] uppercase hover:bg-white hover:text-black transition-all duration-500"
         >
           Access Full Archive
         </button>
      </div>
    </div>
  );
}

const Carousel = ({ items }) => {
  const carouselRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScrollability = () => {
    if (carouselRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth);
    }
  };

  return (
    <CarouselContext.Provider value={{ onCardClose: () => {} }}>
      <div className="relative w-full">
        <div
          className="flex w-full overflow-x-scroll overscroll-x-auto py-10 md:py-20 scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          ref={carouselRef}
          onScroll={checkScrollability}
        >
          <div className="flex flex-row justify-start gap-4 pl-4 max-w-7xl mx-auto">
            {items.map((item, index) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                key={"card" + index}
                className="last:pr-[5%] md:last:pr-[33%] rounded-3xl"
              >
                {item}
              </motion.div>
            ))}
          </div>
        </div>
        <div className="flex justify-end gap-2 mr-10">
          <button 
            className="h-10 w-10 rounded-full bg-zinc-800 flex items-center justify-center disabled:opacity-30 transition-opacity" 
            onClick={() => carouselRef.current?.scrollBy({ left: -300, behavior: "smooth" })} 
            disabled={!canScrollLeft}
          >
            <IconArrowNarrowLeft className="text-white" />
          </button>
          <button 
            className="h-10 w-10 rounded-full bg-zinc-800 flex items-center justify-center disabled:opacity-30 transition-opacity" 
            onClick={() => carouselRef.current?.scrollBy({ left: 300, behavior: "smooth" })} 
            disabled={!canScrollRight}
          >
            <IconArrowNarrowRight className="text-white" />
          </button>
        </div>
      </div>
    </CarouselContext.Provider>
  );
};

const Card = ({ card, index }) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const id = useId();

  useOutsideClick(containerRef, () => setOpen(false));

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "auto";
  }, [open]);

  return (
    <>
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 h-screen z-[100] overflow-auto">
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="bg-black/90 backdrop-blur-xl h-full w-full fixed inset-0"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
              ref={containerRef}
              layoutId={`card-${card.title}-${id}`}
              className="max-w-5xl mx-auto bg-zinc-950 h-fit z-[110] my-10 p-6 md:p-12 rounded-[2.5rem] border border-white/10 relative"
            >
              <button className="absolute top-6 right-6 h-10 w-10 bg-white rounded-full flex items-center justify-center z-[120]" onClick={() => setOpen(false)}>
                <IconX className="text-black" />
              </button>
              <motion.p layoutId={`cat-${card.title}-${id}`} className="text-cyan-500 font-orbitron text-xs tracking-widest uppercase mb-2">{card.category}</motion.p>
              <motion.h2 layoutId={`title-${card.title}-${id}`} className="text-3xl md:text-6xl font-bold font-orbitron text-white uppercase tracking-tighter">{card.title}</motion.h2>
              <div className="py-10">{card.content}</div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <motion.button
        layoutId={`card-${card.title}-${id}`}
        onClick={() => setOpen(true)}
        className="rounded-[2rem] bg-zinc-900 h-80 w-64 md:h-[38rem] md:w-[28rem] overflow-hidden flex flex-col items-start justify-start relative z-10 group"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-transparent z-30 pointer-events-none" />
        <div className="relative z-40 p-8">
          <motion.p layoutId={`cat-${card.title}-${id}`} className="text-white/60 text-[10px] font-orbitron uppercase tracking-[0.3em]">{card.category}</motion.p>
          <motion.h2 layoutId={`title-${card.title}-${id}`} className="text-white text-xl md:text-3xl font-bold font-orbitron mt-2 text-left uppercase leading-tight tracking-tighter">{card.title}</motion.h2>
        </div>
        <motion.img 
            layoutId={`image-${card.title}-${id}`}
            src={card.src} 
            className="absolute inset-0 object-cover w-full h-full z-10 grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" 
        />
      </motion.button>
    </>
  );
};

const EventContent = ({ event }) => {
  return (
    <div className="bg-white/[0.02] p-6 md:p-10 rounded-2xl border border-white/5">
      <p className="text-gray-400 font-rajdhani text-lg md:text-xl leading-relaxed mb-6 uppercase tracking-widest">
        {event.description}
      </p>
      {event.winners && (
        <div className="mt-8 pt-8 border-t border-white/10">
            <h3 className="text-cyan-500 font-orbitron text-xs tracking-[0.4em] mb-4 uppercase">Operational Winners</h3>
            <p className="text-white font-mono text-sm bg-white/5 p-4 rounded-lg">{event.winners}</p>
        </div>
      )}
    </div>
  );
};