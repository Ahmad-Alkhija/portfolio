import { useRef, useEffect, useCallback } from 'react';

/* ─── Animated Canvas Background ───
   Replaces the video backgrounds with a dynamic,
   flowing neural-style particle network that
   shifts colors based on the active scene.
─── */

const COLORS = {
  teal: { primary: '#14B8A6', secondary: '#5EEAD4', tertiary: '#0F766E' },
  violet: { primary: '#8B5CF6', secondary: '#A78BFA', tertiary: '#6D28D9' },
  emerald: { primary: '#10B981', secondary: '#6EE7B7', tertiary: '#047857' },
  cyan: { primary: '#06B6D4', secondary: '#67E8F9', tertiary: '#0891B2' },
};

const COLOR_SCHEMES = [
  { name: 'teal', ...COLORS.teal },
  { name: 'violet', ...COLORS.violet },
  { name: 'emerald', ...COLORS.emerald },
  { name: 'cyan', ...COLORS.cyan },
];

const PARTICLE_COUNT = 60;
const LINE_COUNT = 25;
const MAX_CONNECTION_DIST = 200;

function createParticles(width, height) {
  const particles = [];
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      size: 1.5 + Math.random() * 3,
      phase: Math.random() * Math.PI * 2,
      speed: 0.3 + Math.random() * 0.5,
      opacity: 0.3 + Math.random() * 0.5,
    });
  }
  return particles;
}

function createLines(width, height) {
  const lines = [];
  for (let i = 0; i < LINE_COUNT; i++) {
    lines.push({
      x1: Math.random() * width,
      y1: Math.random() * height,
      x2: Math.random() * width,
      y2: Math.random() * height,
      vx1: (Math.random() - 0.5) * 0.3,
      vy1: (Math.random() - 0.5) * 0.3,
      vx2: (Math.random() - 0.5) * 0.3,
      vy2: (Math.random() - 0.5) * 0.3,
      opacity: 0.04 + Math.random() * 0.06,
      phase: Math.random() * Math.PI * 2,
    });
  }
  return lines;
}

export default function HeroBackground({ activeScene = 0, mousePosition = { x: 0, y: 0 } }) {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const linesRef = useRef([]);
  const animationIdRef = useRef(null);
  const sizeRef = useRef({ width: 0, height: 0 });
  const mouseRef = useRef({ x: 0.5, y: 0.5 });
  const colorsRef = useRef(COLOR_SCHEMES[0]);

  // Smooth color transition
  const targetColorsRef = useRef(COLOR_SCHEMES[0]);

  useEffect(() => {
    mouseRef.current = {
      x: (mousePosition.x + 1) / 2,
      y: (mousePosition.y + 1) / 2,
    };
  }, [mousePosition]);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { width, height } = sizeRef.current;
    if (width === 0 || height === 0) return;

    ctx.clearRect(0, 0, width, height);

    // Smoothly transition colors
    const target = COLOR_SCHEMES[activeScene] || COLOR_SCHEMES[0];
    const current = colorsRef.current;
    const lerp = (a, b, t) => {
      if (typeof a === 'object') {
        const result = {};
        for (const key in a) {
          if (key === 'name') { result[key] = b[key]; continue; }
          result[key] = lerp(a[key], b[key], t);
        }
        return result;
      }
      // Parse hex colors
      const aNum = parseInt(a.slice(1), 16);
      const bNum = parseInt(b.slice(1), 16);
      const ar = (aNum >> 16) & 0xff, ag = (aNum >> 8) & 0xff, ab = aNum & 0xff;
      const br = (bNum >> 16) & 0xff, bg = (bNum >> 8) & 0xff, bb = bNum & 0xff;
      const rr = Math.round(ar + (br - ar) * t);
      const rg = Math.round(ag + (bg - ag) * t);
      const rb = Math.round(ab + (bb - ab) * t);
      return `#${((1 << 24) + (rr << 16) + (rg << 8) + rb).toString(16).slice(1)}`;
    };

    colorsRef.current = lerp(current, target, 0.02);

    const colors = colorsRef.current;
    const mouseX = mouseRef.current.x;
    const mouseY = mouseRef.current.y;
    const time = Date.now() * 0.0003;

    // Draw gradient background
    const grad = ctx.createRadialGradient(
      width * mouseX, height * mouseY, 0,
      width * mouseX, height * mouseY, width * 0.8
    );
    grad.addColorStop(0, colors.primary + '15');
    grad.addColorStop(0.5, colors.secondary + '08');
    grad.addColorStop(1, 'transparent');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Draw floating lines
    const lines = linesRef.current;
    for (let i = 0; i < lines.length; i++) {
      const l = lines[i];
      const sway = Math.sin(time * l.phase + i) * 0.3;
      l.x1 += l.vx1 + sway * 0.05;
      l.y1 += l.vy1 + Math.cos(time * 0.5 + l.phase) * 0.05;
      l.x2 += l.vx2 + sway * 0.05;
      l.y2 += l.vy2 + Math.sin(time * 0.7 + l.phase) * 0.05;

      // Wrap
      if (l.x1 < -50) l.x1 = width + 50;
      if (l.x1 > width + 50) l.x1 = -50;
      if (l.y1 < -50) l.y1 = height + 50;
      if (l.y1 > height + 50) l.y1 = -50;
      if (l.x2 < -50) l.x2 = width + 50;
      if (l.x2 > width + 50) l.x2 = -50;
      if (l.y2 < -50) l.y2 = height + 50;
      if (l.y2 > height + 50) l.y2 = -50;

      ctx.beginPath();
      ctx.moveTo(l.x1, l.y1);
      ctx.lineTo(l.x2, l.y2);
      ctx.strokeStyle = colors.primary;
      ctx.globalAlpha = l.opacity + Math.sin(time + l.phase) * 0.02;
      ctx.lineWidth = 0.5;
      ctx.stroke();
    }

    // Draw particles & connections
    const particles = particlesRef.current;
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const sway = Math.sin(time * p.speed + p.phase) * 0.3;
      p.x += p.vx + sway * 0.05;
      p.y += p.vy + Math.cos(time * 0.8 + p.phase) * 0.05;

      // Mouse influence
      const dx = mouseX * width - p.x;
      const dy = mouseY * height - p.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 300) {
        const force = (1 - dist / 300) * 0.3;
        p.x += dx * force * 0.01;
        p.y += dy * force * 0.01;
      }

      // Wrap
      if (p.x < -30) p.x = width + 30;
      if (p.x > width + 30) p.x = -30;
      if (p.y < -30) p.y = height + 30;
      if (p.y > height + 30) p.y = -30;

      // Draw glow
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2);
      ctx.fillStyle = colors.primary;
      ctx.globalAlpha = p.opacity * 0.08;
      ctx.fill();

      // Draw particle
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = colors.primary;
      ctx.globalAlpha = p.opacity;
      ctx.fill();
    }

    // Connections between nearby particles
    for (let i = 0; i < particles.length; i += 2) {
      for (let j = i + 1; j < particles.length; j += 2) {
        const a = particles[i];
        const b = particles[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < MAX_CONNECTION_DIST) {
          const alpha = (1 - dist / MAX_CONNECTION_DIST) * 0.12;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = colors.primary;
          ctx.globalAlpha = alpha;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }

    ctx.globalAlpha = 1;
    animationIdRef.current = requestAnimationFrame(draw);
  }, [activeScene]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const handleResize = () => {
      const { innerWidth: width, innerHeight: height } = window;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.scale(dpr, dpr);
      sizeRef.current = { width, height };

      // Reset particles for new size
      if (particlesRef.current.length === 0) {
        particlesRef.current = createParticles(width, height);
        linesRef.current = createLines(width, height);
      } else {
        // Update existing particles to stay within bounds
        particlesRef.current.forEach((p) => {
          p.x = Math.min(Math.max(p.x, 0), width);
          p.y = Math.min(Math.max(p.y, 0), height);
        });
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    // Initialize colors
    colorsRef.current = COLOR_SCHEMES[activeScene] || COLOR_SCHEMES[0];

    const startAnim = () => {
      animationIdRef.current = requestAnimationFrame(draw);
    };

    // Small delay to ensure initial render
    const timeout = setTimeout(startAnim, 50);

    return () => {
      clearTimeout(timeout);
      window.removeEventListener('resize', handleResize);
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
      }
    };
  }, [draw, activeScene]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      aria-hidden="true"
    />
  );
}
