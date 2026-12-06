'use client';

import { useLenis } from 'lenis/react';
import { useEffect } from 'react';

const locks = new WeakMap<
  NonNullable<ReturnType<typeof useLenis>>,
  { count: number; resume: boolean }
>();

export default function useScrollLock(active: boolean) {
  const lenis = useLenis();

  useEffect(() => {
    if (!active || !lenis) return;

    const lock = locks.get(lenis) ?? { count: 0, resume: !lenis.isStopped };
    locks.set(lenis, lock);

    if (lock.count === 0 && lock.resume) lenis.stop();
    lock.count += 1;

    return () => {
      lock.count -= 1;
      if (lock.count === 0) {
        locks.delete(lenis);
        if (lock.resume) lenis.start();
      }
    };
  }, [active, lenis]);
}
