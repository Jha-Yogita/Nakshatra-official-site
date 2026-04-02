import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import logo from '../assets/logo.png';

const MenuItems = [
  { label: "Home", link: "/#top" },
  { label: "About", link: "/#about" },
  { label: "Events", link: "/#events" },
  { label: "Team", link: "/#team" },
  { label: "Achievements", link: "/#achievements" },
  { label: "Alumni", link: "/alumni" },
  { label: "Gyansutra", link: "https://drive.google.com/..." }
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700&family=Rajdhani:wght@500;600&display=swap');

        .nav-root {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 1000;
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          background: ${scrolled ? 'rgba(0, 0, 0, 0.8)' : 'transparent'};
          backdrop-filter: ${scrolled ? 'blur(12px)' : 'none'};
          border-bottom: 1px solid ${scrolled ? 'rgba(255, 255, 255, 0.1)' : 'transparent'};
        }

        .nav-container {
          max-width: 1500px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: ${scrolled ? '15px 60px' : '30px 60px'};
          transition: all 0.5s ease;
        }

        .nav-logo {
          display: flex;
          align-items: center;
          gap: 14px;
          text-decoration: none;
        }

        .nav-logo img {
          width: 36px;
          height: 36px;
          filter: grayscale(1) brightness(1.8);
          transition: transform 0.3s ease;
        }

        .nav-logo:hover img {
          transform: rotate(15deg);
        }

        .nav-logo-text {
          font-family: 'Orbitron', sans-serif;
          color: #fff;
          font-size: 16px;
          font-weight: 700;
          letter-spacing: 0.35em;
          text-transform: uppercase;
        }

        .nav-menu {
          display: flex;
          gap: 35px;
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .nav-link {
          font-family: 'Rajdhani', sans-serif;
          color: rgba(255, 255, 255, 0.4); 
          text-decoration: none;
          font-size: 14px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.18em;
          transition: all 0.3s ease;
        }

        .nav-link:hover {
          color: #fff;
          text-shadow: 0 0 12px rgba(255, 255, 255, 0.5);
        }

        .nav-mobile-trigger {
          display: none;
          flex-direction: column;
          gap: 5px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 10px;
        }

        .nav-mobile-trigger span {
          width: 22px;
          height: 2px;
          background: #fff;
          border-radius: 2px;
        }

        /* RESPONSIVE BREAKPOINTS */
        @media (max-width: 1024px) {
          .nav-menu { display: none; }
          .nav-mobile-trigger { display: flex; }
          .nav-container { padding: 20px 40px; }
        }

        /* MOBILE SPECIFIC: Removing text and tightening layout */
        @media (max-width: 640px) {
          .nav-logo-text { 
            display: none; 
          }
          .nav-container { 
            padding: 15px 20px; 
          }
          .nav-logo img {
            width: 40px; /* Slightly larger symbol for visibility */
            height: 40px;
          }
        }
      `}</style>

      <nav className="nav-root">
        <div className="nav-container">
          <a href="/#top" className="nav-logo">
            <img src={logo} alt="Nakshatra Logo" />
            <span className="nav-logo-text">Nakshatra</span>
          </a>

          <ul className="nav-menu">
            {MenuItems.map((item) => (
              <li key={item.label}>
                <a href={item.link} className="nav-link">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <button className="nav-mobile-trigger" onClick={() => setIsOpen(true)}>
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0, 0, 0, 0.98)',
              zIndex: 2000,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '25px',
              backdropFilter: 'blur(15px)'
            }}
          >
            <button 
              onClick={() => setIsOpen(false)}
              style={{
                position: 'absolute', top: '30px', right: '30px',
                background: 'none', border: 'none', color: '#fff', fontSize: '40px', cursor: 'pointer',
                fontWeight: '200'
              }}
            >
              &times;
            </button>
            
            {MenuItems.map((item, i) => (
              <motion.a
                key={item.label}
                href={item.link}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                onClick={() => setIsOpen(false)}
                style={{
                  color: '#fff',
                  textDecoration: 'none',
                  fontSize: '1.2rem',
                  fontFamily: 'Orbitron',
                  letterSpacing: '6px',
                  textTransform: 'uppercase',
                  opacity: 0.7
                }}
                whileHover={{ scale: 1.1, opacity: 1 }}
              >
                {item.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;