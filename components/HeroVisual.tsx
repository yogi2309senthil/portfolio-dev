'use client';

import type { PointerEvent } from 'react';
import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { createTileField, type TileField } from '@/lib/tileField';

/** My initials, assembled from loose code characters. */
export function HeroVisual() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fieldRef = useRef<TileField | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const field = createTileField(canvas, Boolean(reduceMotion));
    fieldRef.current = field;
    return () => {
      field?.destroy();
      fieldRef.current = null;
    };
  }, [reduceMotion]);

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    fieldRef.current?.point(event.clientX - rect.left, event.clientY - rect.top);
  }

  return (
    <div
      className="hero-stage"
      role="img"
      aria-label="The initials YS, built from code characters"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => fieldRef.current?.point(-9999, -9999)}
    >
      <canvas ref={canvasRef} />
    </div>
  );
}
