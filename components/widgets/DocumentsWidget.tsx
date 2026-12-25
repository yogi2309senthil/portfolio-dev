'use client';

import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { AnimatedCounter } from '@/components/AnimatedCounter';

/** 100 tiles, each standing for 1,000 processed documents. */
export function DocumentsWidget() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px 0px' });

  return (
    <article ref={ref} className={inView ? 'widget widget-documents is-filled' : 'widget widget-documents'}>
      <h3>Documents processed</h3>
      <p className="widget-figure"><AnimatedCounter value={100} />K+</p>
      <div className="document-tiles" aria-hidden="true">
        {Array.from({ length: 100 }, (_, i) => <i key={i} style={{ transitionDelay: `${i * 14}ms` }} />)}
      </div>
      <p>by a pipeline I helped build. Each tile is 1,000.</p>
    </article>
  );
}
