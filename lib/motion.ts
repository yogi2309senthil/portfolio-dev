export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: { opacity: 1, scale: 1 },
};

export const viewportOnce = { once: true, margin: '-10% 0px -10% 0px' } as const;

export const easeOut = [0.16, 1, 0.3, 1] as const;

export function stagger(index: number, step = 0.08, base = 0) {
  return base + index * step;
}
