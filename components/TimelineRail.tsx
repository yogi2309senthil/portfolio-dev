'use client';

import { motion, useScroll } from 'framer-motion';
import { useRef } from 'react';

/** The gradient line that fills as the career section scrolls by. */
export function TimelineRail() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.75', 'end 0.6'] });

  return (
    <div ref={ref} className="timeline-rail" aria-hidden="true">
      <motion.span style={{ scaleY: scrollYProgress }} />
    </div>
  );
}
