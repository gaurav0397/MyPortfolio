import { useEffect } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';

export function AmbientBackground() {
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(25);
  const smoothX = useSpring(mouseX, { stiffness: 45, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 45, damping: 22 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      mouseX.set((e.clientX / window.innerWidth) * 100);
      mouseY.set((e.clientY / window.innerHeight) * 100);
    };
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [mouseX, mouseY]);

  const dynamicRadial = useMotionTemplate`radial-gradient(640px circle at ${smoothX}% ${smoothY}%, rgba(0, 240, 255, 0.075), rgba(123, 97, 255, 0.045) 42%, transparent 72%)`;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#050507]"
    >
      {/* Static ambient gradient blobs */}
      <div className="absolute -left-[18%] -top-[20%] h-[680px] w-[680px] rounded-full bg-[#00F0FF]/[0.055] blur-[140px]" />
      <div className="absolute -right-[14%] top-[8%] h-[640px] w-[640px] rounded-full bg-[#7B61FF]/[0.07] blur-[150px]" />
      <div className="absolute bottom-[-18%] left-[25%] h-[520px] w-[520px] rounded-full bg-[#00F0FF]/[0.035] blur-[130px]" />

      {/* Mouse-reactive radial glow */}
      <motion.div
        className="absolute inset-0"
        style={{ background: dynamicRadial }}
      />

      {/* Subtle architectural grid with edge fade mask */}
      <div
        className="cyber-grid-pattern absolute inset-0 opacity-75"
        style={{
          maskImage:
            'radial-gradient(ellipse 85% 75% at 50% 35%, #000 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 75% at 50% 35%, #000 35%, transparent 100%)',
        }}
      />

      {/* Subtle top hairline accent */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00F0FF]/30 to-transparent" />
    </div>
  );
}
