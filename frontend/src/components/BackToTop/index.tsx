'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useLenis } from 'lenis/react';
import { useEffect, useState } from 'react';
import { GoArrowUp } from 'react-icons/go';

export default function BackToTop() {
  const lenis = useLenis();
  const reducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function updateProgress() {
      const page = document.documentElement;
      const distance = page.scrollHeight - page.clientHeight;
      const position = window.scrollY;

      setVisible(distance > 0 && position >= Math.min(240, distance));
      setProgress(
        distance > 0 ? Math.min(1, Math.max(0, position / distance)) : 0,
      );
    }

    const observer = new ResizeObserver(updateProgress);
    observer.observe(document.body);
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    updateProgress();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  function scrollToTop() {
    if (lenis) {
      lenis.scrollTo(0, { immediate: reducedMotion === true });
    } else {
      window.scrollTo({
        top: 0,
        behavior: reducedMotion ? 'instant' : 'smooth',
      });
    }
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{
            opacity: 0,
            rotate: reducedMotion ? 0 : -12,
            scale: reducedMotion ? 1 : 0.94,
          }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{
            opacity: 0,
            rotate: reducedMotion ? 0 : -12,
            scale: reducedMotion ? 1 : 0.94,
            transition: {
              opacity: {
                delay: reducedMotion ? 0 : 0.1,
                duration: reducedMotion ? 0 : 0.12,
              },
              default: {
                duration: reducedMotion ? 0 : 0.24,
                ease: 'easeInOut',
              },
            },
          }}
          transition={{
            opacity: { duration: reducedMotion ? 0 : 0.24 },
            rotate: {
              delay: reducedMotion ? 0 : 0.04,
              duration: reducedMotion ? 0 : 0.24,
              ease: 'easeInOut',
            },
            default: {
              delay: reducedMotion ? 0 : 0.08,
              duration: reducedMotion ? 0 : 0.24,
              ease: 'easeInOut',
            },
          }}
          type="button"
          aria-label="Voltar ao topo"
          onClick={scrollToTop}
          className="fixed bottom-5 right-5 z-50 grid h-12 w-12 place-items-center rounded-full text-[#FF643D] shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF643D] md:bottom-8 md:right-8"
          style={{
            background: `conic-gradient(#FF643D ${progress * 100}%, #3A3A3A 0)`,
          }}
        >
          <span className="grid h-[42px] w-[42px] place-items-center rounded-full bg-[#0A0A0A]">
            <GoArrowUp size={22} aria-hidden="true" />
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
