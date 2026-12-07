'use client';

import { oldschoolGrotesk } from '@/lib/fonts';
import { motion, useReducedMotion, type Variants } from 'framer-motion';

const controleModerno =
  'M12 35c2-11 7-15 15-14l10 2c4 1 7 0 11-1l6-1c8-1 12 5 14 13l4 16c2 10-5 14-11 8l-9-9c-2-2-5-3-8-3l-10 1c-3 0-5 1-7 4l-7 8c-5 6-13 3-12-6z';

const revealLine: Variants = {
  hidden: { opacity: 0, y: '65%' },
  visible: {
    opacity: 1,
    y: '0%',
    transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function TituloDestaque() {
  const reducedMotion = useReducedMotion();
  const lineVariants = reducedMotion ? undefined : revealLine;

  return (
    <motion.h2
      id="titulo-destaque"
      initial={reducedMotion ? false : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, amount: 0.35 }}
      variants={{
        visible: { transition: { staggerChildren: reducedMotion ? 0 : 0.08 } },
      }}
      className={`flex flex-col items-start gap-1 text-left text-[clamp(2.5rem,10.5vw,4.5rem)] uppercase leading-none text-[#141414] md:text-[clamp(2rem,8vw,5.5rem)] lg:text-[clamp(3rem,5.6vw,4.5rem)] ${oldschoolGrotesk.className}`}
    >
      <motion.span
        variants={lineVariants}
        className="inline-flex items-center gap-[0.14em]"
      >
        Conheça os
        <svg
          aria-hidden="true"
          className="h-12 w-12 shrink-0 -rotate-[22deg] overflow-visible [filter:drop-shadow(2px_4px_2px_#14141440)] md:h-16 md:w-16"
          viewBox="0 0 80 80"
          fill="none"
          stroke="#2a2927"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path
            d={controleModerno}
            fill="white"
            stroke="white"
            strokeWidth="11"
          />
          <path d={controleModerno} fill="white" />
          <path d="m23 30 0 12m-6-6 12 0" />
          <circle cx="53" cy="31" r="2" />
          <circle cx="60" cy="37" r="2" />
          <path d="m35 38 3 0m5-1 3 0" />
        </svg>
      </motion.span>
      <span className="flex flex-wrap items-center gap-x-[0.18em] gap-y-1">
        <motion.span
          variants={lineVariants}
          className="inline-flex items-center"
        >
          <span className="rounded-[0.25em] bg-[#9aef2f] px-[0.18em] py-[0.08em]">
            Destaques
          </span>
        </motion.span>{' '}
        <motion.span
          variants={lineVariants}
          className="inline-flex items-center gap-[0.16em]"
        >
          <span>da</span>

          <span>vez.</span>
        </motion.span>
      </span>
    </motion.h2>
  );
}
