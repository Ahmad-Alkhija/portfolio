import { useState, useEffect, useCallback } from 'react';
import { motion, useSpring } from 'framer-motion';

export default function ScrollProgress() {
  const [isVisible, setIsVisible] = useState(false);
  const scrollProgress = useSpring(0, { stiffness: 100, damping: 30 });

  const handleScroll = useCallback(() => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.set(progress);
    setIsVisible(scrollTop > 100);
  }, [scrollProgress]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: isVisible ? 1 : 0 }}
      transition={{ duration: 0.3 }}
      className="fixed bottom-8 right-8 z-40 flex flex-col items-center gap-2"
    >
      <div className="w-[2px] h-20 bg-slate/30 rounded-full overflow-hidden">
        <motion.div
          className="w-full bg-gradient-to-b from-teal to-electric-blue rounded-full"
          style={{ scaleY: scrollProgress, originY: 0 }}
        />
      </div>
      <span className="text-xs font-mono text-muted-gray">
        {Math.round(scrollProgress.get())}%
      </span>
    </motion.div>
  );
}
