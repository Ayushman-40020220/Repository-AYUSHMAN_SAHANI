import { useEffect, useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export default function AmbientBackdrop() {
  const spotRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced || !spotRef.current) return;

    let rafId = null;
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 3;

    const handleMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          if (spotRef.current) {
            spotRef.current.style.background = `radial-gradient(640px circle at ${targetX}px ${targetY}px, rgba(139, 92, 246, 0.075), rgba(56, 189, 248, 0.03) 40%, transparent 72%)`;
          }
          rafId = null;
        });
      }
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handleMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      {/* Top scroll progress indicator */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] z-[60] origin-left bg-gradient-to-r from-[#8B5CF6] via-[#38BDF8] to-[#22D3EE]"
        aria-hidden="true"
      />

      {/* Base atmospheric lighting & technical grid */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute inset-0 bg-[#08090D]" />
        <div className="absolute inset-0 tech-grid opacity-[0.55] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_18%,black_30%,transparent_100%)]" />

        {/* Subtle ambient light pools */}
        <div className="absolute -top-48 left-1/4 w-[680px] h-[520px] rounded-full bg-[#8B5CF6]/[0.11] blur-[140px]" />
        <div className="absolute top-[18%] -right-40 w-[580px] h-[580px] rounded-full bg-[#38BDF8]/[0.08] blur-[140px]" />
        <div className="absolute bottom-[10%] -left-48 w-[560px] h-[560px] rounded-full bg-[#22D3EE]/[0.055] blur-[140px]" />

        {/* Subtle desktop cursor glow */}
        <div ref={spotRef} className="hidden lg:block absolute inset-0 transition-opacity duration-500" />
      </div>
    </>
  );
}
