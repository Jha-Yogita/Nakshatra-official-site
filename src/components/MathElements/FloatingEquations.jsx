import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import 'katex/dist/katex.min.css'; // MANDATORY: Imports the font styles
import { InlineMath } from 'react-katex';

// Real LaTeX strings. Note the double backslashes (\\) are required in JS strings.
const mathEquations = [
  "\\int_{-\\infty}^{\\infty} e^{-x^2} dx = \\sqrt{\\pi}",
  "e^{i\\pi} + 1 = 0",
  "\\sum_{n=1}^{\\infty} \\frac{1}{n^2} = \\frac{\\pi^2}{6}",
  "x = \\frac{-b \\pm \\sqrt{b^2-4ac}}{2a}",
  "\\nabla \\times \\mathbf{F}",
  "\\frac{\\partial f}{\\partial x}",
  "\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1",
  "E = mc^2",
  "\\oint_C \\mathbf{F} \\cdot d\\mathbf{r} = 0",
  "\\hat{H} \\psi = E \\psi",
  "A = \\pi r^2",
  "F = G \\frac{m_1 m_2}{r^2}",
  "\\mathcal{L} \\{f(t)\\}",
  "\\nabla \\cdot \\mathbf{E} = \\frac{\\rho}{\\varepsilon_0}",
  "i^2 = -1",
  "\\mathbb{R}",
  "P(A|B) = \\frac{P(B|A)P(A)}{P(B)}",
  "\\delta_{ij}",
  "\\frac{d}{dx} e^x = e^x"
];

export const FloatingEquations = () => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const newItems = Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      // Pick a random equation
      latex: mathEquations[Math.floor(Math.random() * mathEquations.length)],
      left: Math.random() * 100, 
      duration: 20 + Math.random() * 15, // Slower, heavier feel
      delay: Math.random() * -30,
      fontSize: 1 + Math.random() * 1.5, // Rem sizes
      opacity: 0.2 + Math.random() * 0.3
    }));
    setItems(newItems);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 select-none">
      {items.map((item) => (
        <motion.div
          key={item.id}
          // Added 'text-cyan-200' which KaTeX will inherit via currentColor
          className="absolute text-cyan-200/40 drop-shadow-[0_0_8px_rgba(0,255,247,0.2)]"
          style={{ 
            left: `${item.left}%`,
            fontSize: `${item.fontSize}rem`,
          }}
          initial={{ y: "110vh", opacity: 0 }}
          animate={{
            y: "-20vh",
            opacity: [0, item.opacity, item.opacity, 0],
            rotate: [0, Math.random() * 10 - 5] // Slight tilt
          }}
          transition={{
            duration: item.duration,
            repeat: Infinity,
            ease: "linear",
            delay: item.delay
          }}
        >
          {/* This component renders the LaTeX */}
          <InlineMath math={item.latex} />
        </motion.div>
      ))}
    </div>
  );
};