'use client';

import type { PointerEvent } from 'react';
import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { createTileField, type TileField } from '@/lib/tileField';

const shapes = [
  { id: 'marigold', label: 'Documents' },
  { id: 'orchid', label: 'APIs' },
  { id: 'lagoon', label: 'Delivery' },
] as const;

const CYCLE_MS = 5200;

export function HeroVisual() {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fieldRef = useRef<TileField | null>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const cycling = !paused && !reduceMotion;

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

  useEffect(() => {
    fieldRef.current?.show(active);
    // The hero copy picks its gradient up from this attribute.
    stageRef.current?.closest<HTMLElement>('.hero')?.setAttribute('data-accent', shapes[active].id);
  }, [active, reduceMotion]);

  useEffect(() => {
    if (!cycling) return;
    const timer = window.setTimeout(() => setActive((value) => (value + 1) % shapes.length), CYCLE_MS);
    return () => window.clearTimeout(timer);
  }, [active, cycling]);

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);
    fieldRef.current?.point(x, y);
  }

  return (
    <div className="hero-visual">
      <div
        ref={stageRef}
        className="hero-stage"
        role="img"
        aria-label="Illustration of a document AI workflow: scattered tiles sort themselves into a document, an API and a delivery pipeline"
        onPointerMove={handlePointerMove}
        onPointerLeave={() => fieldRef.current?.point(-9999, -9999)}
      >
        <canvas ref={canvasRef} />
      </div>
      <div className="hero-controls">
        <div className="shape-switch" role="group" aria-label="Choose an illustration">
          {shapes.map((shape, index) => (
            <button
              key={shape.id}
              type="button"
              aria-pressed={index === active}
              onClick={() => {
                setActive(index);
                setPaused(true);
              }}
            >
              {shape.label}
            </button>
          ))}
        </div>
        {!reduceMotion && (
          <button
            type="button"
            className="shape-pause"
            aria-label={paused ? 'Play illustration' : 'Pause illustration'}
            onClick={() => setPaused((value) => !value)}
          >
            <span aria-hidden="true" className={paused ? 'icon-play' : 'icon-pause'} />
          </button>
        )}
      </div>
      <p className="hero-note">Conceptual illustration, not a live client dashboard</p>
    </div>
  );
}
