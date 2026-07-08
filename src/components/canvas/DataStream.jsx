import { useRef, useEffect } from 'react';

const PARTICLE_COUNT = 80;
const CONNECTION_DISTANCE = 120;
const PARTICLE_SPEED = 0.15;
const COLORS = ['#14B8A6', '#3B82F6', '#5EEAD4', '#6366F1'];

function createParticles(width, height) {
  const particles = [];
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 1 + Math.random() * 2.5,
      speedX: (Math.random() - 0.5) * PARTICLE_SPEED * 0.3,
      speedY: -(Math.random() * PARTICLE_SPEED + 0.05),
      opacity: 0.15 + Math.random() * 0.35,
      hue: Math.random(),
      phase: Math.random() * Math.PI * 2,
    });
  }
  return particles;
}

export default function DataStream({ className = '' }) {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const animationIdRef = useRef(null);
  const sizeRef = useRef({ width: 0, height: 0 });
  const intersectionRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Observe when canvas enters/leaves viewport to pause/resume
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          startAnimation();
        } else {
          stopAnimation();
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);
    intersectionRef.current = observer;

    // Resize observer to track container size
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        const dpr = window.devicePixelRatio || 1;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx.scale(dpr, dpr);
        sizeRef.current = { width, height };
        particlesRef.current = createParticles(width, height);
      }
    });
    resizeObserver.observe(canvas.parentElement || canvas);

    let isAnimating = false;

    function draw() {
      if (!isAnimating) return;
      const { width, height } = sizeRef.current;
      if (width === 0 || height === 0) return;

      ctx.clearRect(0, 0, width, height);

      const particles = particlesRef.current;

      // Update and draw particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(Date.now() * 0.0005 + p.phase) * 0.04;

        // Wrap around
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        // Draw particle
        const color = COLORS[Math.floor(p.hue * COLORS.length)];
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.globalAlpha = p.opacity;
        ctx.fill();

        // Glow effect for larger particles
        if (p.size > 2) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 2.5, 0, Math.PI * 2);
          ctx.fillStyle = color;
          ctx.globalAlpha = p.opacity * 0.15;
          ctx.fill();
        }
      }

      // Draw connections between nearby particles
      ctx.globalAlpha = 0.06;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < CONNECTION_DISTANCE) {
            const alpha = (1 - dist / CONNECTION_DISTANCE) * 0.15;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = COLORS[Math.floor((a.hue + b.hue) * 0.5 * COLORS.length)];
            ctx.globalAlpha = alpha;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      ctx.globalAlpha = 1;
      animationIdRef.current = requestAnimationFrame(draw);
    }

    function startAnimation() {
      if (isAnimating) return;
      isAnimating = true;
      draw();
    }

    function stopAnimation() {
      isAnimating = false;
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
        animationIdRef.current = null;
      }
    }

    // Initial resize will populate particles and start animation
    // Trigger via a small timeout to ensure parent is laid out
    const triggerResize = setTimeout(() => {
      const parent = canvas.parentElement;
      if (parent) {
        const rect = parent.getBoundingClientRect();
        const width = rect.width || window.innerWidth;
        const height = rect.height || 600;
        const dpr = window.devicePixelRatio || 1;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx.scale(dpr, dpr);
        sizeRef.current = { width, height };
        particlesRef.current = createParticles(width, height);
      }
    }, 100);

    return () => {
      clearTimeout(triggerResize);
      stopAnimation();
      observer.disconnect();
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 pointer-events-none ${className}`}
      style={{ zIndex: 0 }}
      aria-hidden="true"
    />
  );
}
