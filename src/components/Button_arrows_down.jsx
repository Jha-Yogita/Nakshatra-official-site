import React from 'react'
import '../styles/Button_arrows_down.css'

const Button_arrows_down = ({text, id}) => {
  return (
    <a href={id} className="z-10 cursor-pointer no-underline">
      <style>{`
        .btn-cosmic {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 8px 20px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.15);
          border-radius: 100px;
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          backdrop-filter: blur(5px);
        }

        .btn-cosmic:hover {
          background: rgba(255, 255, 255, 0.08);
          border-color: rgba(255, 255, 255, 0.5);
          transform: translateY(2px);
          box-shadow: 0 10px 20px -10px rgba(255, 255, 255, 0.2);
        }

        .btn-text {
          font-family: 'Orbitron', sans-serif;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.6);
          transition: color 0.3s ease;
          margin-right: 12px;
        }

        .btn-cosmic:hover .btn-text {
          color: #fff;
        }

        /* Gravity Well Arrow Animation */
        .arrow-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          height: 16px;
          overflow: hidden;
        }

        .arrow-svg {
          flex-shrink: 0;
          transition: stroke 0.3s ease;
          animation: gravity-drop 2s infinite;
        }

        @keyframes gravity-drop {
          0% {
            transform: translateY(-20px);
            opacity: 0;
          }
          50% {
            opacity: 1;
          }
          100% {
            transform: translateY(20px);
            opacity: 0;
          }
        }

        .delay-1 { animation-delay: 0s; }
        .delay-2 { animation-delay: 0.2s; }
        .delay-3 { animation-delay: 0.4s; }
      `}</style>

      <div className="btn-cosmic group">
        <span className="btn-text">{text}</span>
        
        <div className="arrow-container">
          <svg className="arrow-svg delay-1" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M3 7L8 12L13 7" stroke="white" />
          </svg>
          <svg className="arrow-svg delay-2" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M3 7L8 12L13 7" stroke="white" />
          </svg>
        </div>
      </div>
    </a>
  )
}

export default Button_arrows_down