'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

const LINES = 64;
const STOPS = ['#00aaff', '#0064ff', '#702bff', '#ff2e7e', '#ffa81c'];

/** Generative art: fine lines twisting together like a silk ribbon. */
export function RibbonArt({ tone = 'spectrum' }: { tone?: 'spectrum' | 'light' }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    let lift = 0;
    let liftTarget = 0;
    let focus = 0.5;
    let stroke: CanvasGradient | string = '#fff';

    function draw(time: number) {
      const t = time * 0.00028;
      const segments = Math.max(48, Math.round(width / 14));
      lift += (liftTarget - lift) * 0.06;
      ctx!.clearRect(0, 0, width, height);
      ctx!.strokeStyle = stroke;
      ctx!.lineWidth = 1.1;
      ctx!.globalAlpha = tone === 'light' ? 0.3 : 0.62;
      for (let line = 0; line < LINES; line++) {
        const offset = line / (LINES - 1) - 0.5;
        ctx!.beginPath();
        for (let i = 0; i <= segments; i++) {
          const x = i / segments;
          const twist = Math.cos(x * 5.2 + t * 1.3) * 0.75 + Math.sin(x * 2.1 - t) * 0.35;
          const spine = Math.sin(x * 4.4 + t) * 0.17 + Math.sin(x * 8.3 - t * 0.8) * 0.05;
          const near = Math.exp(-(((x - focus) / 0.13) ** 2)) * lift;
          const y = 0.5 + spine + offset * (0.62 * twist + near);
          if (i === 0) ctx!.moveTo(0, y * height);
          else ctx!.lineTo(x * width, y * height);
        }
        ctx!.stroke();
      }
    }

    function loop(time: number) {
      draw(time);
      frame = requestAnimationFrame(loop);
    }

    const sizeObserver = new ResizeObserver(() => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (tone === 'spectrum') {
        const gradient = ctx.createLinearGradient(0, 0, width, 0);
        STOPS.forEach((color, i) => gradient.addColorStop(i / (STOPS.length - 1), color));
        stroke = gradient;
      }
      draw(4200);
    });
    sizeObserver.observe(canvas);

    // Only animate while on screen, and never for reduced motion.
    const viewObserver = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting && !reduceMotion) frame = requestAnimationFrame(loop);
    });
    viewObserver.observe(canvas);

    const area = canvas.parentElement;
    function follow(event: globalThis.PointerEvent) {
      const rect = canvas!.getBoundingClientRect();
      focus = (event.clientX - rect.left) / rect.width;
      liftTarget = 0.5;
    }
    function release() {
      liftTarget = 0;
    }
    area?.addEventListener('pointermove', follow);
    area?.addEventListener('pointerleave', release);

    return () => {
      cancelAnimationFrame(frame);
      sizeObserver.disconnect();
      viewObserver.disconnect();
      area?.removeEventListener('pointermove', follow);
      area?.removeEventListener('pointerleave', release);
    };
  }, [reduceMotion, tone]);

  return <canvas ref={ref} className={`ribbon ribbon--${tone}`} aria-hidden="true" />;
}
