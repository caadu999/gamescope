'use client';

import { CardContext } from '@/context/cardContext';
import { useContext, useEffect, useState } from 'react';
import useScrollLock from '@/components/SmoothScroll/useScrollLock';
import {
  AnimatePresence,
  easeIn,
  motion,
  useReducedMotion,
} from 'framer-motion';
import { geist, suisse } from '../../../public/fonts/fonts';

const aboutParagraphs = [
  'O Gamescope existe para aproximar pessoas dos jogos que realmente importam para elas. Em vez de transformar a descoberta em uma lista infinita de resultados, organizamos cada coleção para que explorar novos títulos seja simples e rápido.',
  'Cada página foi projetada para destacar o que faz um jogo ser memorável, sua história e as informações que ajudam você a decidir o que jogar em seguida.',
  'O Gamescope é uma experiência construída para explorar, descobrir e acompanhar o universo dos games através de uma interface moderna, limpa e focada no que realmente importa: os jogos.',
];

export default function PainelLateral() {
  const reducedMotion = useReducedMotion();
  const context = useContext(CardContext);
  const [isHover, setIsHover] = useState(false);

  if (!context) {
    throw new Error('Erro');
  }

  const { isOpen, setIsOpen } = context;

  useScrollLock(Boolean(isOpen));

  useEffect(() => {
    if (!isOpen) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') setIsOpen(false);
    }

    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [isOpen, setIsOpen]);

  return (
    <>
      <motion.div
        inert={!isOpen}
        data-scroll-lock={isOpen ? '' : undefined}
        data-lenis-prevent
        initial={{ clipPath: 'inset(0 0 0 100%)' }}
        animate={{ clipPath: isOpen ? 'inset(0 0 0 0%)' : 'inset(0 0 0 100%)' }}
        exit={{
          clipPath: 'inset(0 0 0 100%)',
        }}
        transition={{
          delay: isOpen || reducedMotion ? 0 : 0.64,
          duration: reducedMotion ? 0 : 0.5,
          ease: 'easeInOut',
        }}
        className={`fixed right-0 top-0 z-[9999] flex h-dvh w-full flex-col justify-between gap-6 overflow-y-auto overscroll-contain bg-[#E8E8E3] px-5 py-5 text-[#141414] sm:px-7 sm:py-8 xl:w-[50%] ${geist.className}`}
      >
        <div className="flex flex-col gap-5 sm:gap-8">
          <div className="flex h-fit w-full items-center justify-between gap-4 font-bold">
            <div className="flex items-center gap-3">
              <div className="h-4 w-4 rounded-full bg-gray-600"></div>
              <p className="text-[20px] xl:text-[22px]">Sobre</p>
            </div>
            <button
              type="button"
              aria-label="Fechar painel Sobre"
              onClick={() => setIsOpen(false)}
              onMouseEnter={() => setIsHover(true)}
              onMouseLeave={() => setIsHover(false)}
              className={`relative flex h-10 w-28 shrink-0 items-center justify-center overflow-hidden whitespace-nowrap rounded-[3px] bg-[#141414] px-[10px] py-[10px] text-base font-bold text-[#E8E8E3] sm:w-36 sm:text-xl ${geist.className}`}
            >
              <motion.div
                initial={false}
                animate={{
                  y: isHover ? 0 : 30,
                }}
                transition={{
                  duration: 0.15,
                }}
                className="absolute left-0 ml-3"
              >
                Fechar
              </motion.div>
              <motion.div
                animate={{
                  y: isHover ? -50 : 0,
                }}
                transition={{
                  duration: 0.15,
                }}
                className="absolute left-0 ml-3"
              >
                Fechar
              </motion.div>
              <motion.div
                animate={{
                  scale: isHover ? 0.9 : 1,
                }}
                className="absolute right-0 mr-2 flex h-7 w-7 items-center justify-center overflow-hidden rounded-[2px] bg-[#343530] object-contain p-2 text-[#b6b6b6]"
              >
                <motion.p
                  className="text-[8px]"
                  animate={{
                    scale: isHover ? 0.9 : 1,
                  }}
                >
                  ESC
                </motion.p>
              </motion.div>
            </button>
          </div>
          <div className="flex w-full flex-col gap-4 text-base font-[500] leading-relaxed sm:w-[84%] sm:text-[23px] sm:leading-7 xl:text-[26px]">
            <AnimatePresence initial={false}>
              {isOpen &&
                aboutParagraphs.map((paragraph, index) => (
                  <motion.p
                    key={paragraph}
                    initial={{ opacity: 0, y: reducedMotion ? 0 : 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{
                      opacity: 0,
                      y: reducedMotion ? 0 : 12,
                      transition: {
                        delay: reducedMotion
                          ? 0
                          : (aboutParagraphs.length - 1 - index) * 0.14,
                        duration: reducedMotion ? 0 : 0.36,
                        ease: [0.64, 0, 0.78, 0],
                      },
                    }}
                    transition={{
                      delay: reducedMotion ? 0 : 0.4 + index * 0.14,
                      duration: reducedMotion ? 0 : 0.42,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {paragraph}
                  </motion.p>
                ))}
            </AnimatePresence>
          </div>
        </div>
        <div
          className={`flex w-full flex-wrap items-baseline justify-between gap-x-4 gap-y-2 text-[12px] text-[#6b645c] ${suisse.className}`}
        >
          <p>EST. 2026</p>
          <p>POWERED BY IGDB API</p>
          <p>100,000+ GAMES </p>
        </div>
      </motion.div>

      <motion.div
        className={`backdrop-saturate-75 fixed inset-0 z-[8888] bg-black/30 backdrop-blur-[20px] backdrop-brightness-75 transition-all duration-300 ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}

        initial={{
          opacity: 0,
        }}

        animate={{
          opacity: isOpen ? 1 : 0,
        }}

        transition={{
          duration: 0.3,
          ease: easeIn,
        }}
      ></motion.div>
    </>
  );
}
