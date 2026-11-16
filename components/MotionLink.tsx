'use client';

import { motion, type HTMLMotionProps } from 'framer-motion';
import Link from 'next/link';
import { useMemo, type ComponentProps } from 'react';

type Props = ComponentProps<typeof Link> & Omit<HTMLMotionProps<'a'>, 'href'>;

export function MotionLink(props: Props) {
  const Component = useMemo(() => motion.create(Link), []);
  return <Component {...props} />;
}
