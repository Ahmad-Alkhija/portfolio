import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiDocumentDownload, HiMenu, HiX } from 'react-icons/hi';

import { personalInfo, navLinks, stats } from '../constants/data';
import { useActiveSection } from '../hooks/useActiveSection';
import { useMousePosition } from '../hooks/useMousePosition';
import ThemeToggle from './ThemeToggle';
import HeroBackground from './HeroBackground';

/* ─── Scene Data ─── */
const scenes = [
  {
    id: 0,
    label: 'Neural Networks',
    shortLabel: 'Neural',
    gradient: 'from-teal-500/30 via-electric-blue-500/20 to-almost-black',
    accent: '#14B8A6',
    accentLight: '#5EEAD4',
    accentDark: '#0F766E',
    gradientFrom: '#14B8A6',
    gradientVia: '#3B82F6',
    description: 'Exploring the architecture of intelligence',
  },
  {
    id: 1,
    label: 'Deep Learning',
    shortLabel: 'Deep',
    gradient: 'from-violet-600/30 via-blue-600/20 to-almost-black',
    accent: '#8B5CF6',
    accentLight: '#A78BFA',
    accentDark: '#6D28D9',
    gradientFrom: '#8B5CF6',
    gradientVia: '#6366F1',
    description: 'Teaching machines to see, hear, and create',
  },
  {
    id: 2,
    label: 'Computer Vision',
    shortLabel: 'Vision',
    gradient: 'from-emerald-500/30 via-teal-500/20 to-almost-black',
    accent: '#10B981',
    accentLight: '#6EE7B7',
    accentDark: '#047857',
    gradientFrom: '#10B981',
    gradientVia: '#14B8A6',
    description: 'Giving sight to silicon',
  },
  {
    id: 3,
    label: 'Generative AI',
    shortLabel: 'Gen AI',
    gradient: 'from-cyan-500/30 via-sky-500/20 to-almost-black',
    accent: '#06B6D4',
    accentLight: '#67E8F9',
    accentDark: '#0891B2',
    gradientFrom: '#06B6D4',
    gradientVia: '#0EA5E9',
    description: 'Building systems that imagine and create',
  },
];

/* ─── Typing Effect Component ─── */
function TypingText({ texts, activeIndex, className = '' }) {
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const charIndexRef = useRef(0);

  useEffect(() => {
    const currentText = texts[activeIndex];
    let timeout;

    if (!isDeleting) {
      if (charIndexRef.current < currentText.length) {
        timeout = setTimeout(() => {
          setDisplayedText(currentText.slice(0, charIndexRef.current + 1));
          charIndexRef.current += 1;
        }, 30 + Math.random() * 20);
      } else {
        // Pause at full text
        timeout = setTimeout(() => {
          setIsDeleting(true);
        }, 2500);
      }
    } else {
      if (charIndexRef.current > 0) {
        timeout = setTimeout(() => {
          charIndexRef.current -= 1;
          setDisplayedText(currentText.slice(0, charIndexRef.current));
        }, 15 + Math.random() * 10);
      } else {
        setIsDeleting(false);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, texts, activeIndex]);

  // Reset when activeIndex changes
  useEffect(() => {
    charIndexRef.current = 0;
    setDisplayedText('');
    setIsDeleting(false);
  }, [activeIndex]);

  return (
    <span className={className}>
      {displayedText}
      <span className="inline-block w-[2px] h-[0.9em] bg-teal ml-0.5 animate-pulse align-middle" />
    </span>
  );
}

/* ─── Animated Counter ─── */
function AnimatedStat({ value, label }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const hasAnimated = useRef(false);
  const intervalRef = useRef(null);

  const numericValue = parseInt(value);
  const suffix = value.replace(/[\d+]/g, '');

  useEffect(() => {
    const element = ref.current;
    if (!element || hasAnimated.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 2000;
          const steps = 30;
          const increment = numericValue / steps;
          let current = 0;
          intervalRef.current = setInterval(() => {
            current += increment;
            if (current >= numericValue) {
              setCount(numericValue);
              clearInterval(intervalRef.current);
              intervalRef.current = null;
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
          observer.unobserve(element);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [numericValue]);

  return (
    <span ref={ref} className="flex items-center gap-1">
      <span className="text-white/80 font-medium tabular-nums">
        {count}{suffix}
      </span>
      <span className="text-white/60">{label}</span>
    </span>
  );
}

/* ─── Mobile Menu ─── */
function MobileMenu({ isOpen, onClose, onNavClick }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm md:hidden"
        >
          <div className="flex items-center justify-center h-full px-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
              className="w-full max-w-sm"
            >
              <div className="flex flex-col items-center gap-2">
                {navLinks.map((link, i) => (
                  <motion.button
                    key={link.href}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.1 + i * 0.05,
                      duration: 0.4,
                      ease: [0.4, 0, 0.2, 1],
                    }}
                    onClick={() => {
                      onNavClick(link.href);
                      onClose();
                    }}
                    className="w-full py-4 text-2xl font-medium text-fg/80 hover:text-fg hover:bg-overlay/5 rounded-xl transition-all text-center"
                  >
                    {link.label}
                  </motion.button>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.35, duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                className="mt-6"
              >
                <button
                  onClick={() => {
                    onNavClick('#projects');
                    onClose();
                  }}
                  className="w-full py-4 text-lg font-semibold bg-teal text-almost-black rounded-xl hover:shadow-lg hover:shadow-teal/25 transition-all"
                >
                  View Projects
                </button>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ─── Main Hero Component ─── */
export default function HeroCinematic() {
  const [activeScene, setActiveScene] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Track active section for nav highlighting
  const sectionIds = useMemo(
    () => navLinks.map((link) => link.href.slice(1)),
    []
  );
  const activeSection = useActiveSection(sectionIds);

  // Track scroll for nav background
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const { normalized: mousePosition } = useMousePosition();

  // Scene switching with cooldown
  const switchScene = useCallback(
    (id) => {
      if (id !== activeScene && !isTransitioning) {
        setIsTransitioning(true);
        setActiveScene(id);
        setTimeout(() => setIsTransitioning(false), 1000);
      }
    },
    [activeScene, isTransitioning]
  );

  const handleNavClick = (href) => {
    const id = href.slice(1);
    const el = document.getElementById(id);
    if (el) {
      if (window.lenis) {
        window.lenis.scrollTo(el, { offset: -80, duration: 1.2 });
      } else {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      {/* ─── Navigation Bar ─── */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 border-b ${
          scrolled
            ? 'bg-almost-black/80 backdrop-blur-md border-border/[0.06]'
            : 'bg-almost-black/20 backdrop-blur-sm border-border/[0.03]'
        }`}
      >
        <div className="relative max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
          <div className="flex items-center justify-center h-16 md:h-20">
            {/* Logo - absolute left */}
            <button
              onClick={() => handleNavClick('#hero')}
              className="absolute left-4 sm:left-8 lg:left-16 text-xl sm:text-2xl font-display font-bold text-white hover:opacity-80 transition-opacity duration-300"
            >
              AA<span style={{ color: 'var(--scene-accent)', transition: 'color 0.7s ease' }}>.</span>
            </button>

            {/* Desktop Nav - liquid glass pill, centered */}
            <div className="hidden md:flex items-center gap-0.5 lg:gap-1 liquid-glass rounded-full px-1 lg:px-1.5 py-1 max-w-[65%] lg:max-w-none overflow-x-hidden">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.slice(1);
                return (
                  <button
                    key={link.href}
                    onClick={() => handleNavClick(link.href)}
                    className={`px-2 lg:px-3 py-2 text-xs lg:text-sm font-medium rounded-full transition-all duration-200 whitespace-nowrap ${
                      isActive
                        ? 'bg-overlay/10 text-fg'
                        : 'text-fg/80 hover:text-fg hover:bg-overlay/5'
                    }`}
                    aria-current={isActive ? 'true' : undefined}
                  >
                    {link.label}
                  </button>
                );
              })}
              <button
                onClick={() => handleNavClick('#projects')}
                className="ml-1 lg:ml-2 px-3 lg:px-5 py-2 text-xs lg:text-sm font-semibold text-almost-black rounded-full hover:shadow-lg transition-all duration-200 whitespace-nowrap"
                style={{
                  backgroundColor: 'var(--scene-accent)',
                  boxShadow: '0 4px 14px rgba(0,0,0,0.25)',
                  transition: 'background-color 0.7s ease, box-shadow 0.3s ease',
                }}
                onMouseEnter={(e) => e.currentTarget.style.boxShadow = `0 4px 20px ${scenes[activeScene].accent}40`}
                onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 4px 14px rgba(0,0,0,0.25)'}
              >
                Get Started
              </button>
            </div>

            {/* Desktop Theme Toggle - absolute right */}
            <div className="hidden md:block absolute right-4 sm:right-8 lg:right-16">
              <ThemeToggle />
            </div>

            {/* Mobile controls - absolute right */}
            <div className="md:hidden absolute right-4 sm:right-8 lg:right-16 flex items-center gap-2">
              <ThemeToggle />
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="liquid-glass w-10 h-10 rounded-full flex items-center justify-center"
                aria-label="Toggle menu"
              >
                <div className="relative w-5 h-5 flex items-center justify-center">
                  <HiMenu
                    className={`absolute w-5 h-5 text-fg transition-all duration-300 ${
                      isMobileMenuOpen ? 'opacity-0 rotate-90 scale-75' : 'opacity-100 rotate-0 scale-100'
                    }`}
                  />
                  <HiX
                    className={`absolute w-5 h-5 text-fg transition-all duration-300 ${
                      isMobileMenuOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-75'
                    }`}
                  />
                </div>
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* ─── Mobile Menu ─── */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        onNavClick={handleNavClick}
      />

      {/* ─── Hero Section ─── */}
      <section id="hero" className="relative w-full h-screen overflow-hidden bg-almost-black">
        {/* Animated canvas background — replaces the videos */}
        <HeroBackground activeScene={activeScene} mousePosition={mousePosition} />

        {/* Gradient overlays per scene */}
        <div className="absolute inset-0">
          {scenes.map((scene) => (
            <div
              key={scene.id}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                activeScene === scene.id ? 'opacity-100' : 'opacity-0'
              }`}
            >
              {/* Gradient overlay */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${scene.gradient} opacity-60`}
                style={{ animation: 'scene-drift 20s ease-in-out infinite' }}
              />

              {/* Subtle grid pattern */}
              <div
                className="absolute inset-0 opacity-[0.04]"
                style={{
                  backgroundImage: `
                    linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)
                  `,
                  backgroundSize: '80px 80px',
                }}
              />

              {/* Float gradient orbs for depth */}
              <div
                className="absolute top-1/4 -left-24 w-96 h-96 rounded-full blur-3xl opacity-15"
                style={{
                  background: `radial-gradient(circle, ${scene.accent} 0%, transparent 70%)`,
                  animation: 'scene-pulse 8s ease-in-out infinite',
                }}
              />
              <div
                className="absolute bottom-1/3 -right-32 w-[500px] h-[500px] rounded-full blur-3xl opacity-10"
                style={{
                  background: `radial-gradient(circle, ${scene.accent} 0%, transparent 70%)`,
                  animation: 'scene-pulse 12s ease-in-out infinite 2s',
                }}
              />

              {/* Radial vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-almost-black/80 via-transparent to-almost-black/40 pointer-events-none" />
            </div>
          ))}
        </div>

        {/* Content Layer */}
        <div
          className="relative z-10 flex flex-col h-full"
          style={{
            '--scene-accent': scenes[activeScene].accent,
            '--scene-accent-light': scenes[activeScene].accentLight,
            '--scene-accent-dark': scenes[activeScene].accentDark,
            '--scene-gradient-from': scenes[activeScene].gradientFrom,
            '--scene-gradient-via': scenes[activeScene].gradientVia,
            transition: '--scene-accent 0.7s ease, --scene-accent-light 0.7s ease, --scene-accent-dark 0.7s ease, --scene-gradient-from 0.7s ease, --scene-gradient-via 0.7s ease',
          }}
        >
          {/* Spacer for nav */}
          <div className="h-16 md:h-20" />

          {/* Main content - centered */}
          <div className="flex-1 flex items-center justify-center px-4 sm:px-8 lg:px-16">
            <div className="max-w-5xl mx-auto text-center">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mb-6 inline-block"
              >
                <span className="liquid-glass inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm text-white/80">
                  <span
                    className="w-2 h-2 rounded-full animate-pulse"
                    style={{
                      backgroundColor: 'var(--scene-accent)',
                      transition: 'background-color 0.7s ease',
                    }}
                  />
                  {scenes[activeScene].description}
                </span>
              </motion.div>

              {/* Heading */}
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.35 }}
                className="text-4xl sm:text-5xl md:text-7xl lg:text-[5.5rem] font-display font-bold text-white leading-[1.1] max-w-4xl mx-auto"
              >
                Intelligence in an
                <br />
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage: 'linear-gradient(to right, var(--scene-gradient-from), var(--scene-gradient-via), var(--scene-gradient-from))',
                    transition: 'background-image 0.7s ease',
                  }}
                >
                  Endlessly Connected World
                </span>
              </motion.h1>

              {/* Subtext with typing effect */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="text-base md:text-lg text-white/60 max-w-xl mx-auto mt-6 leading-relaxed"
              >
                {personalInfo.name} — <span className="font-medium text-white/80">{personalInfo.title}</span>
                <span className="mx-1.5">&amp;</span>
                <span className="font-medium text-white/80">{personalInfo.subtitle}.</span>
                <br className="sm:hidden" />
                {' '}
                <TypingText
                  texts={[
                    'Building Intelligent Systems',
                    'Exploring Generative AI',
                    'Pushing Code to Production',
                    'Engineering the Future',
                  ]}
                  activeIndex={activeScene}
                />
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.65 }}
                className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8"
              >
                <div className="liquid-glass rounded-full flex items-center w-full max-w-[320px] sm:max-w-sm p-1">
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="flex-1 bg-transparent text-white text-sm px-4 py-2.5 placeholder:text-white/40 focus:outline-none"
                  />
                  <button
                    onClick={() => handleNavClick('#contact')}
                    className="px-5 py-2.5 text-sm font-semibold rounded-full hover:opacity-90 transition-all duration-200 shrink-0 text-white"
                    style={{
                      backgroundColor: 'var(--scene-accent)',
                      transition: 'background-color 0.7s ease, opacity 0.2s',
                    }}
                  >
                    Get In Touch
                  </button>
                </div>
                <a
                  href={personalInfo.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white/80 hover:text-white liquid-glass rounded-full transition-all duration-200"
                >
                  <HiDocumentDownload className="w-4 h-4" />
                  Resume
                </a>
              </motion.div>

              {/* Scene Switcher */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="flex items-center justify-center gap-3 sm:gap-6 mt-10 scene-switcher"
              >
                {scenes.map((scene) => (
                  <button
                    key={scene.id}
                    onClick={() => switchScene(scene.id)}
                    disabled={isTransitioning}
                    className={`text-xs sm:text-sm font-medium transition-all duration-500 pb-1 ${
                      activeScene === scene.id
                        ? 'text-white'
                        : 'text-white/50 hover:text-white/80'
                    }`}
                    style={{
                      borderBottom: activeScene === scene.id ? '2px solid var(--scene-accent)' : '2px solid transparent',
                      transition: 'color 0.3s ease, border-color 0.7s ease, opacity 0.3s ease',
                    }}
                  >
                    <span className="md:hidden">{scene.shortLabel}</span>
                    <span className="hidden md:inline">{scene.label}</span>
                  </button>
                ))}
              </motion.div>
            </div>
          </div>

          {/* Bottom Stats with animated counters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="px-4 sm:px-8 lg:px-16 pb-6 sm:pb-8"
          >
            <div className="max-w-5xl mx-auto">
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-4 gap-y-2 text-xs sm:text-sm">
                {stats.map((stat, i) => (
                  <span key={stat.label} className="flex items-center gap-1">
                    <AnimatedStat value={stat.value} label={stat.label} />
                    {i < stats.length - 1 && (
                      <span className="hidden sm:inline mx-2 text-white/20">|</span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
