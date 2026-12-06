'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { oldschoolGrotesk } from '@/lib/fonts';
import Image from 'next/image';
import useScrollLock from '@/components/SmoothScroll/useScrollLock';

const covered = 'inset(0 0 0% 0)';
const revealed = 'inset(0 0 100% 0)';
const sweep = { ease: [0.76, 0, 0.24, 1] as const, duration: 0.6 };

export default function Intro() {
  const [showIntro, setShowIntro] = useState(true);
  const [isLeaving, setIsLeaving] = useState(false);

  useScrollLock(showIntro);

  useEffect(() => {
    const leaveTimer = setTimeout(() => setIsLeaving(true), 1800);

    return () => clearTimeout(leaveTimer);
  }, []);

  if (!showIntro) return null;

  const clipPath = isLeaving ? revealed : covered;

  return (
    <div data-scroll-lock className="fixed inset-0 z-[10000]">
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 bg-white"
        initial={false}
        animate={{ clipPath }}
        transition={{ ...sweep, delay: 0.16 }}
        onAnimationComplete={() => {
          if (isLeaving) setShowIntro(false);
        }}
      />
      <motion.div
        className={`absolute inset-0 flex items-center justify-center bg-[#FF643D] ${oldschoolGrotesk.className}`}
        initial={false}
        animate={{ clipPath }}
        transition={sweep}
      >
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="text-[100px] text-black"
        >
          <Image src={'/logo-preta.png'} alt="logo" width={200} height={200} />
        </motion.div>
      </motion.div>
    </div>
  );
}
