'use client';

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionStyle,
  type MotionValue,
} from 'framer-motion';
import { Children, useRef, type ReactNode } from 'react';

function CamadaDestaque({
  children,
  index,
  total,
  progresso,
}: {
  children: ReactNode;
  index: number;
  total: number;
  progresso: MotionValue<number>;
}) {
  const inicio = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: inicio,
    offset: ['start end', 'start start'],
  });
  const capas = useTransform(scrollYProgress, [0, 1], [1.45, 1]);
  const restantes = total - index - 1;
  const escala = useTransform(
    progresso,
    [index / total, 1],
    [1, 1 - restantes * 0.035],
  );

  const intervalos = Math.max(total - 1, 1);
  const transicao = [index / intervalos, (index + 1) / intervalos];
  const sombra = useTransform(progresso, transicao, [0, 0.48]);
  const inclinacao = useTransform(progresso, transicao, [
    0,
    index % 2 === 0 ? -1 : 1,
  ]);

  return (
    <>
      <div ref={inicio} aria-hidden="true" />
      <div className="pointer-events-none relative flex items-start justify-center motion-safe:sticky motion-safe:top-4 motion-safe:min-h-[100svh] lg:motion-safe:top-20 [&:has(:focus-visible)]:z-10">
        <motion.div
          className="pointer-events-auto relative w-full origin-top motion-safe:top-[var(--deslocamento-card)]"
          style={
            {
              '--deslocamento-card': `${index * 16 + 16}px`,
              '--escala-capa': reducedMotion ? 1 : capas,
              scale: reducedMotion ? 1 : escala,
              rotate: reducedMotion || restantes === 0 ? 0 : inclinacao,
            } as MotionStyle
          }
        >
          {children}
          {restantes > 0 && !reducedMotion && (
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 rounded-[20px] bg-black"
              style={{ opacity: sombra }}
            />
          )}
        </motion.div>
      </div>
    </>
  );
}

export default function PilhaDestaques({ children }: { children: ReactNode }) {
  const pilha = useRef<HTMLDivElement>(null);
  const total = Children.toArray(children).length;
  const { scrollYProgress } = useScroll({
    target: pilha,
    offset: ['start start', 'end end'],
  });

  return (
    <div
      ref={pilha}
      className="isolate flex w-full max-w-[408px] flex-col motion-reduce:gap-6 md:max-w-none lg:max-w-[944px] xl:max-w-[1140px]"
    >
      {Children.map(children, (card, index) => (
        <CamadaDestaque index={index} total={total} progresso={scrollYProgress}>
          {card}
        </CamadaDestaque>
      ))}
    </div>
  );
}
