import { useEffect, useState, useRef, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';
import ScrollProgress from './components/ScrollProgress';
import LoadingScreen from './components/LoadingScreen';
import HeroCinematic from './components/HeroCinematic';
import CursorGlow from './components/CursorGlow';
import BackToTop from './components/BackToTop';
import ThemeToggle from './components/ThemeToggle';
import Footer from './components/Footer';

// Lazy load non-critical sections for performance
const About = lazy(() => import('./components/About'));
const Skills = lazy(() => import('./components/Skills'));
const Projects = lazy(() => import('./components/Projects'));
const Experience = lazy(() => import('./components/Experience'));
const Education = lazy(() => import('./components/Education'));
const Research = lazy(() => import('./components/Research'));
const Achievements = lazy(() => import('./components/Achievements'));
const Contact = lazy(() => import('./components/Contact'));
const Scene = lazy(() => import('./components/canvas/Scene'));

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const lenisRef = useRef(null);

  // Suppress harmless THREE.Clock deprecation warning from @react-three/fiber
  // (Three.js v0.185 deprecated Clock for Timer, but fiber hasn't migrated yet)
  useEffect(() => {
    const originalWarn = console.warn;
    console.warn = (...args) => {
      if (typeof args[0] === 'string' && args[0].includes('THREE.Clock: This module has been deprecated')) return;
      originalWarn(...args);
    };
    return () => {
      console.warn = originalWarn;
    };
  }, []);

  // Check if user prefers reduced motion
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (e) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  // Initialize Lenis for smooth scrolling
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;
    // Expose on window for Navigation component
    window.lenis = lenis;

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      window.lenis = null;
      lenis.destroy();
    };
  }, []);

  return (
    <>
      {/* Noise overlay */}
      <div className="noise-overlay" />

      {/* Cursor spotlight effect — renders above noise overlay */}
      <CursorGlow />

      {/* Loading screen */}
      <AnimatePresence>
        {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      {/* Main content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoading ? 0 : 1 }}
        transition={{ duration: 0.3 }}
      >
        {/* Scroll progress */}
        <ScrollProgress />

        {/* Back to top */}
        <BackToTop />

        {/* 3D Background Scene - only render if user doesn't prefer reduced motion */}
        {!prefersReducedMotion && (
          <Suspense fallback={null}>
            <Scene />
          </Suspense>
        )}

        {/* Sections */}
        <main className="relative z-10">
          <HeroCinematic />
          <Suspense fallback={null}><About /></Suspense>
          <Suspense fallback={null}><Skills /></Suspense>
          <Suspense fallback={null}><Projects /></Suspense>
          <Suspense fallback={null}><Experience /></Suspense>
          <Suspense fallback={null}><Education /></Suspense>
          <Suspense fallback={null}><Research /></Suspense>
          <Suspense fallback={null}><Achievements /></Suspense>
          <Suspense fallback={null}><Contact /></Suspense>
        </main>

        <Footer />
      </motion.div>
    </>
  );
}
