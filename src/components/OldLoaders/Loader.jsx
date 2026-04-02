import { useEffect, useRef, useState } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
// import Spline from "@splinetool/react-spline"

const Loader = ({ fadeOut }) => {
  const [progress, setProgress] = useState(0);
  const canvasRef = useRef(null);

  // Simulate loading progress
  useEffect(() => {
    const id = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) return 100;
        const step = Math.floor(Math.random() * 10) + 9; // 2-9
        return Math.min(p + step, 100);
      });
    }, 400);

    return () => clearInterval(id);
  }, []);

  // If fadeOut is triggered, jump to 100% to show completion.
  useEffect(() => {
    if (fadeOut) setProgress(100);
  }, [fadeOut]);

  // GSAP + canvas galaxy animation
  useGSAP(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext("2d");
    const dpr = Math.max(1, window.devicePixelRatio || 1);
    let rafId;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      // ensure a minimum size so we never create a zero/NaN canvas
      canvas.width = Math.max(2, Math.floor(rect.width * dpr));
      canvas.height = Math.max(2, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    // Generate spiral galaxy particles
  let maxRadius = Math.min(canvas.width, canvas.height) / (2 * dpr);
  if (!isFinite(maxRadius) || maxRadius <= 0) maxRadius = 1;
    const colorPalette = [
      [186, 85, 211], [138, 43, 226], [218, 112, 214], [255, 20, 147],
      [255, 105, 180], [0, 191, 255], [30, 144, 255], [135, 206, 250], [147, 112, 219]
    ];

    const particles = Array.from({ length: 680 }, (_, i) => {
      const armOffset = ((i % 3) * 2 * Math.PI) / 3;
      const t = Math.pow(Math.random(), 0.85);
      const dist = t * maxRadius * 0.92 + (Math.random() - 0.5) * maxRadius * 0.045;
      const angle = 0.4 * Math.log(dist + 1) * 15 + armOffset + (Math.random() - 0.5) * 0.15;
      const size = Math.random() < 0.6 ? 0.4 + Math.random() * 1.2 : 1.5 + Math.random() * 2.8;
      const [r, g, b] = colorPalette[Math.floor(Math.random() * colorPalette.length)];
      
      return { angle, dist, size, color: `rgba(${r}, ${g}, ${b}, ${0.7 + Math.random() * 0.25})` };
    });

    // Animation state
    const state = { rotation: 0, scale: 0.08, particleSizeMult: 1 };

    // GSAP animations - useGSAP will handle cleanup automatically
    gsap.to(state, { rotation: Math.PI * 2, duration: 12, ease: "none", repeat: -1 });
    gsap.to(state, { scale: 1, duration: 2, ease: "power3.out" });
    gsap.delayedCall(2.5, () => gsap.to(state, { scale: 25, particleSizeMult: 5, duration: 0.5, ease: "power4.out" }));

    // Render loop
    const draw = () => {
      const w = canvas.width / dpr, h = canvas.height / dpr;
      const cx = w / 2, cy = h / 2;
      
      ctx.clearRect(0, 0, w, h);

      // Center glow
      const centerGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.min(w, h)*0.15);
      centerGrad.addColorStop(0, "rgba(255,255,255,1)");
      centerGrad.addColorStop(0.15, "rgba(255,255,255,0.85)");
      centerGrad.addColorStop(0.35, "rgba(200,150,255,0.06)");
      centerGrad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = centerGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, Math.min(w, h) * 0.3 * Math.min(1, state.scale), 0, Math.PI * 2);
      ctx.fill();

      // Particles
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(state.rotation);
      ctx.scale(state.scale, state.scale);
      ctx.globalCompositeOperation = "lighter";

      particles.forEach(p => {
        const x = Math.cos(p.angle) * p.dist;
        const y = Math.sin(p.angle) * p.dist;
        let r = p.size * (1 + 0.04 * Math.sin(p.angle * 12 + state.rotation * 0.5)) * state.particleSizeMult;

        // defensive checks: skip invalid particles
        if (!isFinite(x) || !isFinite(y) || !isFinite(r) || r <= 0) return;

        const grad = ctx.createRadialGradient(x, y, 0, x, y, r * 8);
        grad.addColorStop(0, "rgba(255,255,255,0.95)");
        grad.addColorStop(0.08, p.color);
        // ensure color.replace won't fail if color isn't expected format
        try {
          grad.addColorStop(0.5, p.color.replace(/[^,]+(?=\))/, "0.12"));
        } catch (e) {
          grad.addColorStop(0.5, "rgba(0,0,0,0.12)");
        }
        grad.addColorStop(1, "rgba(0,0,0,0)");

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.restore();
      rafId = requestAnimationFrame(draw);
    };

    draw();

    return () => cancelAnimationFrame(rafId);
  }, { scope: canvasRef });

  return (
    <div
      className={`fixed inset-0 flex items-center justify-center bg-black transition-opacity duration-500`}
    >
      {/* Spline commented out — replaced by GSAP canvas galaxy animation below */}
      {/* <Spline scene="https://prod.spline.design/Cj2zKa2NWL1nsGY4/scene.splinecode" /> */}

      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ width: "100%", height: "100%", display: "block" }}
      />

      {/* Dummy progress bar */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 w-72 md:w-96 z-1">
        <div className="w-full rounded-full h-3">
          <div
            className="bg-linear-to-r from-[#fc5c7d] to-[#bc89fe] h-3 rounded-full transition-all duration-300 ease-linear"
            style={{ width: `${progress}%` }}
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
            role="progressbar"
          />
        </div>
        <div className="flex items-center justify-between text-xs text-gray-200 mt-2 select-none">
          <div className="font-anurati text-sm">LOADI NG</div>{/* Space is important because of font */}
          <div>{progress}%</div>
        </div>
      </div>

      <div className="bg-black h-20 w-40 lg:w-50 absolute bottom-0 right-0"></div>
      {/* White flash overlay, always present but only visible on fadeOut, with max z-index */}
      <div
        className={`absolute inset-0 bg-white transition-opacity duration-300 pointer-events-none z-100 ${
          fadeOut ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
};

export default Loader;