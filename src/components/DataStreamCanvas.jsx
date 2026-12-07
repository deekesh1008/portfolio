import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export default function DataStreamCanvas({ isDark }) {
  const canvasRef = useRef(null);
  const glowOneRef = useRef(null);
  const glowTwoRef = useRef(null);
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return undefined;

    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let scrollRatio = 0;
    let mouseX = width * 0.5;
    let mouseY = height * 0.35;
    let targetMouseX = mouseX;
    let targetMouseY = mouseY;
    let isTabHidden = document.hidden;

    const setCanvasSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    setCanvasSize();

    // Scale density cleanly for mobile vs desktop to hold 60fps
    const isSmallScreen = width < 768;
    const nodeCount = isSmallScreen ? 22 : 42;
    const streamCount = isSmallScreen ? 6 : 12;

    const palette = isDark
      ? [
          { r: 34, g: 211, b: 238 }, // cyan-400
          { r: 52, g: 211, b: 153 }, // emerald-400
          { r: 167, g: 139, b: 250 }, // violet-400
        ]
      : [
          { r: 8, g: 145, b: 178 }, // cyan-600
          { r: 5, g: 150, b: 105 }, // emerald-600
          { r: 109, g: 40, b: 217 }, // violet-700
        ];

    const nodes = Array.from({ length: nodeCount }, (_, idx) => {
      const color = palette[idx % palette.length];
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.25 - 0.08,
        radius: Math.random() * 1.6 + 1.1,
        color,
      };
    });

    const streams = Array.from({ length: streamCount }, (_, idx) => {
      const color = palette[idx % palette.length];
      return {
        y: ((idx + 0.5) / streamCount) * height,
        progress: Math.random(),
        speed: 0.0014 + Math.random() * 0.0018,
        length: 70 + Math.random() * 110,
        direction: idx % 2 === 0 ? 1 : -1,
        color,
      };
    });

    const updateAmbientGlows = () => {
      if (prefersReduced) return;
      const offsetX = ((mouseX / Math.max(width, 1)) - 0.5) * 40;
      const offsetY = ((mouseY / Math.max(height, 1)) - 0.5) * 30;
      const scrollShift = scrollRatio * 120;

      if (glowOneRef.current) {
        glowOneRef.current.style.transform = `translate3d(${offsetX}px, ${offsetY - scrollShift * 0.4}px, 0)`;
      }
      if (glowTwoRef.current) {
        glowTwoRef.current.style.transform = `translate3d(${-offsetX * 0.8}px, ${-offsetY + scrollShift * 0.3}px, 0)`;
      }
    };

    const drawFrame = (animate) => {
      ctx.clearRect(0, 0, width, height);

      // Smooth pointer interpolation
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      // 1. Flowing horizontal data telemetry lanes & packets
      for (let i = 0; i < streams.length; i += 1) {
        const s = streams[i];
        if (animate) {
          s.progress += s.speed;
          if (s.progress > 1.2) s.progress = -0.2;
        }

        const parallaxY = (s.y - scrollRatio * 90 + height) % height;
        const headX =
          s.direction === 1
            ? s.progress * (width + s.length) - s.length * 0.5
            : width - s.progress * (width + s.length) + s.length * 0.5;
        const tailX = headX - s.direction * s.length;

        // Subtle track line
        ctx.strokeStyle = `rgba(${s.color.r}, ${s.color.g}, ${s.color.b}, ${
          isDark ? 0.045 : 0.05
        })`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, parallaxY);
        ctx.lineTo(width, parallaxY);
        ctx.stroke();

        // Glowing data packet streak
        const grad = ctx.createLinearGradient(tailX, parallaxY, headX, parallaxY);
        grad.addColorStop(0, `rgba(${s.color.r}, ${s.color.g}, ${s.color.b}, 0)`);
        grad.addColorStop(
          1,
          `rgba(${s.color.r}, ${s.color.g}, ${s.color.b}, ${isDark ? 0.55 : 0.35})`
        );
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.75;
        ctx.beginPath();
        ctx.moveTo(tailX, parallaxY);
        ctx.lineTo(headX, parallaxY);
        ctx.stroke();

        // Packet head node
        ctx.fillStyle = `rgba(${s.color.r}, ${s.color.g}, ${s.color.b}, ${
          isDark ? 0.85 : 0.55
        })`;
        ctx.beginPath();
        ctx.arc(headX, parallaxY, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Vector telemetry particles & proximity connections
      const linkDist = isSmallScreen ? 95 : 130;
      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        if (animate) {
          n.x += n.vx;
          n.y += n.vy;

          // Subtle pointer attraction on desktop
          if (!isSmallScreen) {
            const dxM = mouseX - n.x;
            const dyM = mouseY - n.y;
            const distM = Math.hypot(dxM, dyM);
            if (distM > 10 && distM < 180) {
              n.x += (dxM / distM) * 0.16;
              n.y += (dyM / distM) * 0.16;
            }
          }

          if (n.x < -10) n.x = width + 10;
          if (n.x > width + 10) n.x = -10;
          if (n.y < -10) n.y = height + 10;
          if (n.y > height + 10) n.y = -10;
        }

        const drawY = (n.y - scrollRatio * 45 + height) % height;

        // Connect neighboring nodes
        for (let j = i + 1; j < nodes.length; j += 1) {
          const other = nodes[j];
          const otherY = (other.y - scrollRatio * 45 + height) % height;
          const dx = n.x - other.x;
          const dy = drawY - otherY;
          const dist = Math.hypot(dx, dy);

          if (dist < linkDist) {
            const alpha = (1 - dist / linkDist) * (isDark ? 0.16 : 0.12);
            ctx.strokeStyle = `rgba(${n.color.r}, ${n.color.g}, ${n.color.b}, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(n.x, drawY);
            ctx.lineTo(other.x, otherY);
            ctx.stroke();
          }
        }

        ctx.fillStyle = `rgba(${n.color.r}, ${n.color.g}, ${n.color.b}, ${
          isDark ? 0.55 : 0.4
        })`;
        ctx.beginPath();
        ctx.arc(n.x, drawY, n.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = () => {
      if (isTabHidden || prefersReduced) return;
      drawFrame(true);
      updateAmbientGlows();
      animationId = window.requestAnimationFrame(tick);
    };

    const handleScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      scrollRatio = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
      updateAmbientGlows();
    };

    const handleMouseMove = (event) => {
      targetMouseX = event.clientX;
      targetMouseY = event.clientY;
    };

    const handleResize = () => {
      setCanvasSize();
      if (prefersReduced) {
        drawFrame(false);
      }
    };

    const handleVisibilityChange = () => {
      isTabHidden = document.hidden;
      if (isTabHidden) {
        window.cancelAnimationFrame(animationId);
      } else if (!prefersReduced) {
        animationId = window.requestAnimationFrame(tick);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('resize', handleResize);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    handleScroll();

    if (prefersReduced) {
      drawFrame(false);
    } else if (!isTabHidden) {
      animationId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [isDark, prefersReduced]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* GPU-composited ambient color-shifting glow fields */}
      <div
        ref={glowOneRef}
        className="absolute -left-24 -top-24 h-[28rem] w-[28rem] rounded-full bg-cyan-500/15 blur-3xl will-change-transform dark:bg-cyan-400/12 sm:h-[36rem] sm:w-[36rem]"
      />
      <div
        ref={glowTwoRef}
        className="absolute -bottom-24 -right-24 h-[26rem] w-[26rem] rounded-full bg-emerald-500/10 blur-3xl will-change-transform dark:bg-violet-500/12 sm:h-[34rem] sm:w-[34rem]"
      />
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}

