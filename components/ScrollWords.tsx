'use client';

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { Fragment, useRef } from 'react';

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  const reduceMotion = useReducedMotion();
  return <motion.span style={{ opacity: reduceMotion ? 1 : opacity }}>{children}</motion.span>;
}

/** A heading whose words fill in as the reader scrolls past it. */
export function ScrollWords({ text, id, className }: { text: string; id?: string; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });
  const words = text.split(' ');

  return (
    <h2 ref={ref} id={id} className={className}>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <Word progress={scrollYProgress} range={[index / words.length, (index + 1) / words.length]}>{word}</Word>
          {index < words.length - 1 && ' '}
        </Fragment>
      ))}
    </h2>
  );
}
