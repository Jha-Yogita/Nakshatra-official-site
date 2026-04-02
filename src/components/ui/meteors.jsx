import { useEffect, useState } from "react";

export const Meteors = ({ number = 20 }) => {
  const [meteorStyles, setMeteorStyles] = useState([]);

  useEffect(() => {
    const styles = [...new Array(number)].map((_, idx) => ({
      top: Math.floor(Math.random() * -50) + "px",
      left: Math.floor(Math.random() * 100) + "%",
      animationDelay: (idx * 0.3) + "s",
      animationDuration: (3 + Math.random() * 3) + "s",
    }));
    setMeteorStyles(styles);
  }, [number]);

  return (
    <>
      {meteorStyles.map((style, idx) => (
        <span
          key={`meteor-${idx}`}
          className="pointer-events-none absolute h-1 w-1 animate-meteor rounded-full bg-cyan-400"
          style={{
            ...style,
            boxShadow: '0 0 0 1px rgba(255, 255, 255, 0.1)'
          }}
        >
          <div 
            className="pointer-events-none absolute top-1/2 h-[2px] w-[100px] -translate-y-1/2 bg-gradient-to-r from-cyan-400 via-blue-400 to-transparent"
            style={{ left: 0 }}
          />
        </span>
      ))}
    </>
  );
};
