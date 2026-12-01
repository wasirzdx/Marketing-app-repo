import { useEffect, useRef } from 'react';

interface AmbientHiveCanvasProps {
  className?: string;
  intensity?: 'hero' | 'subtle';
}

interface LightParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  phase: number;
}

export function AmbientHiveCanvas({
  className = '',
  intensity = 'hero',
}: AmbientHiveCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let animationFrameId = 0;
    let mouseX = 0.5;
    let mouseY = 0.4;
    let targetMouseX = 0.5;
    let targetMouseY = 0.4;
    let scrollVelocity = 0;
    let lastScrollY = window.scrollY;

    const particleCount = intensity === 'hero' ? 38 : 20;
    const particles: LightParticle[] = Array.from({ length: particleCount }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00022,
      vy: -0.00012 - Math.random() * 0.00018,
      radius: 1.1 + Math.random() * 1.9,
      alpha: 0.18 + Math.random() * 0.48,
      phase: Math.random() * Math.PI * 2,
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(rect.width, window.innerWidth);
      height = Math.max(rect.height, window.innerHeight);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handlePointerMove = (e: PointerEvent) => {
      targetMouseX = e.clientX / Math.max(window.innerWidth, 1);
      targetMouseY = e.clientY / Math.max(window.innerHeight, 1);
    };

    const handleScroll = () => {
      const currentY = window.scrollY;
      scrollVelocity = Math.min(Math.max((currentY - lastScrollY) * 0.15, -18), 18);
      lastScrollY = currentY;
    };

    const drawHexagon = (cx: number, cy: number, r: number) => {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i - Math.PI / 6;
        const px = cx + r * Math.cos(angle);
        const py = cy + r * Math.sin(angle);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
    };

    const render = (timeMs: number) => {
      const t = timeMs * 0.001;
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;
      scrollVelocity *= 0.92;

      ctx.clearRect(0, 0, width, height);

      const hexRadius = 46;
      const hexWidth = Math.sqrt(3) * hexRadius;
      const hexHeight = hexRadius * 1.5;

      const offsetX = (mouseX - 0.5) * -28;
      const offsetY = (mouseY - 0.5) * -22 - scrollVelocity * 0.6;
      const pointerPxX = mouseX * width;
      const pointerPxY = mouseY * height;

      const cols = Math.ceil(width / hexWidth) + 3;
      const rows = Math.ceil(height / hexHeight) + 3;

      const baseMeshOpacity = intensity === 'hero' ? 0.085 : 0.045;

      for (let row = -1; row < rows; row++) {
        for (let col = -1; col < cols; col++) {
          const xShift = row % 2 === 0 ? 0 : hexWidth * 0.5;
          const cx = col * hexWidth + xShift + offsetX;
          const cy = row * hexHeight + offsetY;

          const dx = cx - pointerPxX;
          const dy = cy - pointerPxY;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const proximity = Math.max(0, 1 - dist / 340);

          if (proximity > 0.02 || (row + col) % 2 === 0) {
            drawHexagon(cx, cy, hexRadius - 1.5);
            const wave = 0.5 + 0.5 * Math.sin(t * 0.7 + row * 0.4 + col * 0.3);
            const alpha = baseMeshOpacity * (0.45 + wave * 0.55) + proximity * 0.22;
            ctx.strokeStyle = `rgba(245, 158, 11, ${alpha.toFixed(4)})`;
            ctx.lineWidth = proximity > 0.25 ? 1.15 : 0.75;
            ctx.stroke();

            if (proximity > 0.42) {
              ctx.fillStyle = `rgba(253, 230, 138, ${(proximity * 0.045).toFixed(4)})`;
              ctx.fill();
            }
          }
        }
      }

      // Floating golden light particles
      for (const p of particles) {
        if (!prefersReducedMotion) {
          p.x += p.vx + (mouseX - 0.5) * 0.00018;
          p.y += p.vy - scrollVelocity * 0.00008;
          if (p.y < -0.05) p.y = 1.05;
          if (p.y > 1.05) p.y = -0.05;
          if (p.x < -0.05) p.x = 1.05;
          if (p.x > 1.05) p.x = -0.05;
        }

        const px = p.x * width + (mouseX - 0.5) * -14;
        const py = p.y * height + (mouseY - 0.5) * -14;
        const pulse = 0.65 + 0.35 * Math.sin(t * 1.4 + p.phase);
        const finalAlpha = p.alpha * pulse * (intensity === 'hero' ? 1 : 0.65);

        const gradient = ctx.createRadialGradient(px, py, 0, px, py, p.radius * 4.2);
        gradient.addColorStop(0, `rgba(253, 230, 138, ${finalAlpha.toFixed(3)})`);
        gradient.addColorStop(0.45, `rgba(245, 158, 11, ${(finalAlpha * 0.5).toFixed(3)})`);
        gradient.addColorStop(1, 'rgba(245, 158, 11, 0)');

        ctx.beginPath();
        ctx.fillStyle = gradient;
        ctx.arc(px, py, p.radius * 4.2, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animationFrameId = window.requestAnimationFrame(render);
      }
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [intensity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
