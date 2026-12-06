'use client';

import { oldschoolGrotesk } from '@/lib/fonts';
import TitleHighlight from '../titulo/TitleHighlight';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Fragment, useEffect, useState } from 'react';

const lines = [
  ['Ache', 'seu'],
  ['novo', 'jogo'],
  ['favorito', 'aqui.'],
];

export default function TituloHome() {
  const reducedMotion = useReducedMotion();
  const [desktop, setDesktop] = useState(false);
  const { scrollY } = useScroll();
  const distance = useTransform(scrollY, [0, 380], [0, 32]);
  const right = useSpring(distance, { stiffness: 92, damping: 22 });
  const left = useTransform(right, (value) => -value);

  useEffect(() => {
    const breakpoint = window.matchMedia('(min-width: 1024px)');
    const update = () => setDesktop(breakpoint.matches);

    update();
    breakpoint.addEventListener('change', update);
    return () => breakpoint.removeEventListener('change', update);
  }, []);

  return (
    <h1
      className={`mb-4 mt-[118px] w-full max-w-96 select-none text-left text-6xl font-bold text-[#E8E8E3] md:w-4/5 md:max-w-none md:text-7xl lg:m-0 lg:w-full lg:text-[clamp(5rem,8vw,8rem)] lg:leading-[1.08] ${oldschoolGrotesk.className}`}
    >
      {lines.map((words, line) => (
        <Fragment key={words[0]}>
          <motion.span
            className={
              line === 2
                ? 'block'
                : 'inline-block max-w-full align-top lg:block'
            }
            style={{
              x: !desktop || reducedMotion ? 0 : line % 2 === 0 ? left : right,
            }}
          >
            {words.map((word, index) => (
              <span key={word}>
                {index > 0 && ' '}
                <span className="inline-block overflow-hidden align-top">
                  <motion.span
                    className="inline-block"
                    initial={reducedMotion ? false : { y: '105%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      delay: reducedMotion
                        ? 0
                        : 2.22 + (line * lines[0].length + index) * 0.055,
                      duration: reducedMotion ? 0 : 0.48,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {word === 'favorito' ? (
                      <TitleHighlight text={word} />
                    ) : word === 'aqui.' ? (
                      <span className="relative inline-block pb-[0.09em] after:absolute after:inset-x-0 after:bottom-0 after:h-[0.055em] after:origin-left after:rotate-[-3deg] after:rounded-full after:bg-[#FF643D] after:content-['']">
                        {word}
                      </span>
                    ) : (
                      word
                    )}
                  </motion.span>
                </span>
              </span>
            ))}
          </motion.span>
          {line < lines.length - 1 && ' '}
        </Fragment>
      ))}
    </h1>
  );
}
