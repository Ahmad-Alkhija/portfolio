import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CursorGlow() {
  const [isVisible, setIsVisible] = useState(false);

  // Smooth spring-based mouse tracking
  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);

  const springX = useSpring(mouseX, { stiffness: 80, damping: 25, mass: 0.5 });
  const springY = useSpring(mouseY, { stiffness: 80, damping: 25, mass: 0.5 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [mouseX, mouseY, isVisible]);

  return (
    <motion.div
      className="fixed inset-0 pointer-events-none"
      animate={{ opacity: isVisible ? 1 : 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Primary glow — large soft teal spotlight */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full"
        style={{
          left: springX,
          top: springY,
          transform: 'translate(-50%, -50%)',
          background:
            'radial-gradient(circle at center, rgba(20, 184, 166, 0.06) 0%, rgba(20, 184, 166, 0.02) 40%, transparent 70%)',
          willChange: 'transform',
        }}
      />

      {/* Secondary glow — smaller, brighter electric-blue accent */}
      <motion.div
        className="absolute w-[300px] h-[300px] rounded-full"
        style={{
          left: springX,
          top: springY,
          transform: 'translate(-50%, -50%)',
          background:
            'radial-gradient(circle at center, rgba(59, 130, 246, 0.04) 0%, transparent 60%)',
          willChange: 'transform',
        }}
      />
    </motion.div>
  );
}
