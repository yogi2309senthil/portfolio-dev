'use client';

import { motion, type HTMLMotionProps } from 'framer-motion';
import { easeOut, fadeUp, stagger, viewportOnce } from '@/lib/motion';

const tagMap = {
  div: motion.div,
  h1: motion.h1,
  p: motion.p,
  li: motion.li,
  article: motion.article,
} as const;

type Tag = keyof typeof tagMap;

type CommonProps = Pick<HTMLMotionProps<'div'>, 'className' | 'id' | 'children'> & {
  'aria-hidden'?: boolean;
  'aria-label'?: string;
};

type Props = CommonProps & {
  as?: Tag;
  index?: number;
  step?: number;
  base?: number;
};

export function Reveal({ as = 'div', index = 0, step = 0.08, base = 0, children, ...rest }: Props) {
  const Component = tagMap[as];

  return (
    <Component
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      transition={{ duration: 0.7, ease: easeOut, delay: stagger(index, step, base) }}
      {...rest}
    >
      {children}
    </Component>
  );
}
