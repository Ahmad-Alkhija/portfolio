import { useEffect, useRef } from 'react';

export function useParallax(scrollSpeed = 0.5, mouseSensitivity = 0) {
  const ref = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const handleMouseMove = (e) => {
      if (mouseSensitivity !== 0) {
        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        mouseRef.current = {
          x: (e.clientX - centerX) / (window.innerWidth / 2),
          y: (e.clientY - centerY) / (window.innerHeight / 2),
        };
        // Schedule a transform update
        if (!rafRef.current) {
          rafRef.current = requestAnimationFrame(updateTransform);
        }
      }
    };

    const updateTransform = () => {
      rafRef.current = null;
      if (!element) return;

      const rect = element.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Scroll-based offset
      let scrollOffset = 0;
      if (rect.top < windowHeight && rect.bottom > 0) {
        const scrolled = windowHeight - rect.top;
        scrollOffset = scrolled * scrollSpeed * 0.05;
        scrollOffset = Math.min(Math.max(scrollOffset, -50), 50);
      }

      // Mouse-driven offset
      const mouseOffsetX = mouseRef.current.x * mouseSensitivity;
      const mouseOffsetY = mouseRef.current.y * mouseSensitivity;

      element.style.transform = `translate3d(${mouseOffsetX}px, ${scrollOffset + mouseOffsetY}px, 0)`;
    };

    const handleScroll = () => {
      if (rafRef.current) return;
      rafRef.current = requestAnimationFrame(updateTransform);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    if (mouseSensitivity !== 0) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
    }

    // Initial position
    updateTransform();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (mouseSensitivity !== 0) {
        window.removeEventListener('mousemove', handleMouseMove);
      }
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [scrollSpeed, mouseSensitivity]);

  return ref;
}
