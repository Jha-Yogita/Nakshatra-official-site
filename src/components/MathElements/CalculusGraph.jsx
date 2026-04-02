import React, { useRef, useEffect } from 'react';

const CalculusGraph = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
    let height = canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
    
    // Grid parameters
    const rows = 30;
    const cols = 30;
    const spacing = 30;
    let time = 0;

    const project = (x, y, z) => {
      // Simple perspective projection
      const fov = 400;
      const scale = fov / (fov + z);
      const x2d = x * scale + width / 2;
      const y2d = y * scale + height / 2.5; // Slightly offset vertically
      return { x: x2d, y: y2d, scale };
    };

    const drawLine = (x1, y1, x2, y2, alpha) => {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = `rgba(0, 255, 247, ${alpha})`;
      ctx.stroke();
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      const gridPoints = [];

      // Generate points for the surface
      for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
          const x = (j - cols / 2) * spacing;
          const z = (i - rows / 2) * spacing; // This is Z in 3D world, effectively depth
          
          // The Function: y = f(x, z, t)
          // Combining sine waves for a fluid mathematical surface
          const distance = Math.sqrt(x * x + z * z);
          const y = Math.sin(distance * 0.03 - time) * 30 + Math.cos(x * 0.05 + time) * 15;

          // Rotate slightly for better view
          // Rotation around X axis to look from top-ish
          const angleX = 0.4; 
          const yRot = y * Math.cos(angleX) - z * Math.sin(angleX);
          const zRot = y * Math.sin(angleX) + z * Math.cos(angleX) + 200; // +200 pushes it back

          const proj = project(x, yRot, zRot);
          gridPoints.push({ x, y: yRot, z: zRot, px: proj.x, py: proj.y });
        }
      }

      ctx.lineWidth = 1;

      // Draw Grid Lines
      for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
          const idx = i * cols + j;
          const p = gridPoints[idx];

          // Fade out edges
          const alpha = Math.max(0, 0.6 - (Math.abs(j - cols/2) / (cols/2)) * 0.6 - (Math.abs(i - rows/2) / (rows/2)) * 0.4);
          
          if (alpha <= 0.01) continue;

          // Connect horizontally
          if (j < cols - 1) {
            const pRight = gridPoints[idx + 1];
            drawLine(p.px, p.py, pRight.px, pRight.py, alpha);
          }

          // Connect vertically (depth-wise)
          if (i < rows - 1) {
            const pDown = gridPoints[idx + cols];
            drawLine(p.px, p.py, pDown.px, pDown.py, alpha);
          }
        }
      }

      time += 0.02;
      requestAnimationFrame(animate);
    };

    const animId = requestAnimationFrame(animate);

    const handleResize = () => {
      if (canvas && canvas.parentElement) {
        width = canvas.width = canvas.parentElement.clientWidth;
        height = canvas.height = canvas.parentElement.clientHeight;
      }
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="w-full h-full" />;
};

export default CalculusGraph;