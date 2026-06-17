import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence, motion } from "framer-motion";
import './App.css'

import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Events from "./components/Events/Events.jsx";
import Team from "./components/Team/Team.jsx";
import FAQ from "./components/FAQ.jsx";
import Footer from "./components/Footer.jsx";
import AllEvents from "./components/AllEvents/AllEvents.jsx";
import DataBlackHole from "./components/DataBlackHole.jsx";
import Alumni from "./components/Alumni/Alumni.jsx";

function HomePage() {
  useEffect(() => {
    document.title = "Nakshatra | NSUT";
  }, []);

  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Events />
      <Team />
      <FAQ />
      <section id="achievements" className="hidden" aria-hidden="true" />
      <Footer />
    </>
  );
}

function App() {
  const [loading, setLoading] = useState(() => {
    const seen = sessionStorage.getItem('loaderSeen');
    return !seen;
  });

  const handleComplete = () => {
    sessionStorage.setItem('loaderSeen', 'true');
    setLoading(false);
  };

  return (
    <Router>
      <div className="App" id="top">
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="loader"
              exit={{ opacity: 1, filter: "brightness(2)" }}
              transition={{ duration: 0.5 }}
            >
              <DataBlackHole onComplete={handleComplete} />
            </motion.div>
          ) : (
            <motion.div
              key="site-content"
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 2, ease: "easeOut" }}
            >
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/all-events" element={<AllEvents />} />
                <Route path="/alumni" element={<Alumni />} />
              </Routes>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Router>
  );
}

export default App;