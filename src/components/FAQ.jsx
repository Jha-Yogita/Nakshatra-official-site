import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FloatingEquations } from "./MathElements/FloatingEquations";

const FAQItem = ({ faq, isOpen, onClick, index }) => {
  const itemRef = useRef(null);

  const handleMouseMove = (e) => {
    const rect = itemRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    itemRef.current.style.setProperty("--mouse-x", `${x}px`);
    itemRef.current.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <motion.div
      ref={itemRef}
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      className="group relative border border-white/10 bg-white/[0.01] transition-all duration-500 hover:border-white/30 mb-3 overflow-hidden"
    >
      {/* Mouse Glow Effect */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), rgba(255,255,255,0.04), transparent 80%)`
        }}
      />

      {/* Accordion Trigger */}
      <button
        className="relative z-10 w-full p-4 md:p-5 flex justify-between items-center text-left"
        onClick={onClick}
      >
        <div className="flex items-start font-orbitron text-sm md:text-base text-white/70 group-hover:text-white transition-colors uppercase tracking-[0.3em] pr-4">
          <span className="text-white/20 mr-4 shrink-0">0{index + 1}</span>
          <span>{faq.question}</span>
        </div>
        <motion.span 
          animate={{ rotate: isOpen ? 45 : 0 }}
          className="text-white/40 text-2xl font-light font-orbitron"
        >
          +
        </motion.span>
      </button>

      {/* Answer Section */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative z-10 px-5 pb-5 ml-8 border-l border-white/10">
              <p className="text-gray-400 font-rajdhani text-sm md:text-base leading-relaxed tracking-[0.2em]">
                {faq.answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hover Corner Bracket (Top Left Only for subtlety) */}
      <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-white opacity-0 group-hover:opacity-100 transition-all duration-500" />
    </motion.div>
  );
};

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "What is Nakshatra all about?",
      answer: "As the official Astronomy and Mathematics Society of NSUT, we bring together curious minds from all branches who are passionate about exploring the cosmos and uncovering the beauty of mathematical thinking. From hands-on space projects to creative math-based problem solving, we aim to foster a community of learners and dreamers."
    },
    {
      question: "Do I need to have prior knowledge in astronomy or mathematics to join?",
      answer: "Not at all! We are open to everyone. Whether you're an expert or just someone who's always wondered what's out there in the universe (or on the whiteboard), we provide resources, guidance, and a supportive community to help you learn and grow."
    },
    {
      question: "What kind of events does Nakshatra organize throughout the year?",
      answer: "We conduct a wide variety of events including space quizzes, math competitions, astrophotography contests, simulation challenges, and public outreach sessions. We also host guest lectures, workshops, and collaborate with other institutions on space and math-related activities."
    },
    {
      question: "Are there opportunities to represent the society in external competitions?",
      answer: "Yes! Our members have consistently represented NSUT in prestigious competitions like the National Space Science Contest (NSSC), International Astronomy and Astrophysics Competition (IAAC), astrophotography challenges, and global math and astronomy events."
    },
    {
      question: "How does the recruitment process work for freshers?",
      answer: "Recruitment typically involves a short application form followed by a group discussion round and one or more personal interview rounds. We assess curiosity, clarity of thought, and eagerness to learn rather than technical perfection."
    },
    {
      question: "Are there any flagship events organized by Nakshatra Society?",
      answer: "Yes! Nakshatra proudly hosts two flagship events: SpaceCon - A 3-day astronomy and space exploration fest (Feb-March), and Mathrix - A 2-day math-based event (Sept-Oct) packed with logical games and puzzles."
    }
  ];

  return (
    <section id="faq" className="relative w-full min-h-screen bg-black overflow-hidden py-24 px-6 text-white flex flex-col items-center">
      
      {/* Consistent Background Layer */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-30 grayscale brightness-50">
        <FloatingEquations />
      </div>

      <div className="relative z-10 max-w-3xl w-full">
        
        {/* HEADER: Matches 'ABOUT US' Style */}
        <div className="mb-24 text-center">
          <motion.h2 
            initial={{ opacity: 0, scale: 1.2 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.2 }}
            className="text-5xl md:text-8xl font-bold font-orbitron uppercase tracking-tighter"
          >
            F.A.<span className="text-white/20">Q</span>
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="w-[180px] h-[1px] bg-white/40 mt-4 mx-auto origin-center"
          />
        </div>

        {/* FAQ LIST */}
        <div className="relative z-10">
          {faqs.map((faq, index) => (
            <FAQItem 
              key={index}
              index={index}
              faq={faq}
              isOpen={openIndex === index}
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
      </div>

      {/* Decorative Blur (Matches About Section) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/[0.02] rounded-full blur-[120px] pointer-events-none" />
    </section>
  );
}