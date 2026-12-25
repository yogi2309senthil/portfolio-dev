'use client';

import { useEffect, useRef } from 'react';

/** Drifting colour behind a panel, with one light that follows the pointer. */
export function GradientField() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const field = ref.current;
    const panel = field?.parentElement;
    if (!field || !panel || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    function follow(event: globalThis.PointerEvent) {
      const rect = field!.getBoundingClientRect();
      field!.style.setProperty('--px', `${event.clientX - rect.left}px`);
      field!.style.setProperty('--py', `${event.clientY - rect.top}px`);
    }
    panel.addEventListener('pointermove', follow);
    return () => panel.removeEventListener('pointermove', follow);
  }, []);

  return (
    <div ref={ref} className="gradient-field" aria-hidden="true">
      <i /><i /><b />
    </div>
  );
}
