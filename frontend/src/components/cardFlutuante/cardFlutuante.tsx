'use client';
import styles from '@/components/cardFlutuante/cardFlutuante.module.scss';
import { oldschoolGrotesk } from '@/lib/fonts';
import { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

type Props = {
  children: React.ReactNode;
  className?: string;
  entranceDelay?: number;
};

export default function CardFlutuante({
  children,
  className,
  entranceDelay,
}: Props) {
  const reducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const dx = e.clientX - centerX;
    const dy = e.clientY - centerY;

    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < 200) {
      const angle = Math.atan2(dy, dx);

      const moveX = -Math.cos(angle) * 30;
      const moveY = -Math.sin(angle) * 30;

      cardRef.current.style.translate = `${moveX}px ${moveY}px`;
    } else {
      cardRef.current.style.translate = '0px 0px';
    }
  }

  return (
    <motion.div
      initial={
        entranceDelay === undefined || reducedMotion
          ? false
          : { opacity: 0, scale: 0.65, rotate: -18 }
      }
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{
        delay: reducedMotion ? 0 : entranceDelay,
        duration: reducedMotion ? 0 : 0.55,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseMove={handleMouseMove}
      ref={cardRef}
      className={`${styles.container} ${className || ' '} ${oldschoolGrotesk.className}`}
    >
      {children}
    </motion.div>
  );
}
