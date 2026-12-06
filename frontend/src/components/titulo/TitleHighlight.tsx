'use client';

import { motion, useReducedMotion } from 'framer-motion';

export default function TitleHighlight({ text }: { text: string }) {
  const reducedMotion = useReducedMotion();

  return (
    <span className="relative inline-block max-w-full leading-[1.2]">
      <span className="px-[0.08em]">{text}</span>
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        initial={reducedMotion ? false : { clipPath: 'inset(0 100% 0 0)' }}
        animate={{ clipPath: 'inset(0 0% 0 0)' }}
        transition={{
          delay: reducedMotion ? 0 : 2.7,
          duration: reducedMotion ? 0 : 0.42,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <span className="absolute inset-0 rounded-[0.22em] bg-[#FF643D]" />
        <span className="relative px-[0.08em] text-[#0A0A0A]">{text}</span>
      </motion.span>
    </span>
  );
}
