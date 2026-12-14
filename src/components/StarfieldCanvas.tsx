import { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  z: number;
  radius: number;
  baseAlpha: number;
  twinkleSpeed: number;
  twinklePhase: number;
  color: string;
}

const STAR_COLORS = [
  '255, 255, 255',
  '255, 255, 255',
  '240, 249, 255',
  '224, 242, 254',
  '186, 230, 253',
];

export function StarfieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = reducedMotionQuery.matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let stars: Star[] = [];
    let rafId: number | null = null;
    let isVisible = true;
    let isTabVisible = !document.hidden;

    const pointerTarget = { x: 0, y: 0 };
    const pointerCurrent = { x: 0, y: 0 };

    const initStars = () => {
      const area = width * height;
      const count = Math.min(45, Math.max(24, Math.floor(area / 26000)));
      stars = Array.from({ length: count }, () => {
        const z = 0.25 + Math.random() * 0.75;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          z,
          radius: (0.6 + Math.random() * 1.1) * (0.6 + z * 0.5),
          baseAlpha: 0.28 + Math.random() * 0.55,
          twinkleSpeed: 0.6 + Math.random() * 1.4,
          twinklePhase: Math.random() * Math.PI * 2,
          color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
        };
      });
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const isCoarse = window.matchMedia('(pointer: coarse)').matches;
      dpr = Math.min(window.devicePixelRatio || 1, isCoarse ? 1.5 : 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initStars();
    };

    const drawFrame = (timeMs: number) => {
      const t = timeMs * 0.001;
      ctx.clearRect(0, 0, width, height);

      pointerCurrent.x += (pointerTarget.x - pointerCurrent.x) * 0.06;
      pointerCurrent.y += (pointerTarget.y - pointerCurrent.y) * 0.06;

      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];
        if (!prefersReducedMotion) {
          star.y -= 0.09 * star.z;
          if (star.y < -4) {
            star.y = height + 4;
            star.x = Math.random() * width;
          }
        }

        const parallaxX = pointerCurrent.x * 18 * star.z;
        const parallaxY = pointerCurrent.y * 18 * star.z;
        const px = (star.x + parallaxX + width) % width;
        const py = (star.y + parallaxY + height) % height;

        const twinkle = prefersReducedMotion
          ? 1
          : 0.68 + 0.32 * Math.sin(t * star.twinkleSpeed + star.twinklePhase);
        const alpha = Math.min(1, star.baseAlpha * twinkle);

        ctx.beginPath();
        ctx.arc(px, py, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${star.color}, ${alpha.toFixed(3)})`;
        ctx.fill();
      }
    };

    const loop = (timeMs: number) => {
      if (!isVisible || !isTabVisible || prefersReducedMotion) {
        rafId = null;
        return;
      }
      drawFrame(timeMs);
      rafId = requestAnimationFrame(loop);
    };

    const startLoop = () => {
      if (prefersReducedMotion) {
        drawFrame(0);
        return;
      }
      if (rafId === null && isVisible && isTabVisible) {
        rafId = requestAnimationFrame(loop);
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const updatePointer = (clientX: number, clientY: number) => {
      if (!width || !height) return;
      pointerTarget.x = (clientX / width - 0.5) * 2;
      pointerTarget.y = (clientY / height - 0.5) * 2;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') {
        updatePointer(e.clientX, e.clientY);
      }
    };

    const onVisibilityChange = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible) {
        startLoop();
      } else {
        stopLoop();
      }
    };

    const onReducedMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
      if (prefersReducedMotion) {
        stopLoop();
        drawFrame(0);
      } else {
        startLoop();
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.02 }
    );

    resize();
    observer.observe(canvas);
    startLoop();

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);
    reducedMotionQuery.addEventListener('change', onReducedMotionChange);

    return () => {
      stopLoop();
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      reducedMotionQuery.removeEventListener('change', onReducedMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
