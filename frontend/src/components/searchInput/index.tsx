'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { GoArrowUpRight } from 'react-icons/go';
import { geist } from '../../../public/fonts/fonts';

export default function SearchInput({
  entranceDelay,
  stacked = false,
}: {
  entranceDelay?: number;
  stacked?: boolean;
}) {
  const reducedMotion = useReducedMotion();
  const [query, setQuery] = useState('');
  const Router = useRouter();
  const [isHoverInput, setIsHoverInput] = useState(false);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (!query.trim()) return;
    Router.push(`/search?q=${encodeURIComponent(query)}`);
  }

  return (
    <motion.form
      initial={
        entranceDelay === undefined || reducedMotion
          ? false
          : { opacity: 0, y: 16 }
      }
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: reducedMotion ? 0 : entranceDelay,
        duration: reducedMotion ? 0 : 0.46,
        ease: [0.22, 1, 0.36, 1],
      }}
      onSubmit={handleSearch}
      className={`flex flex-col gap-4 overflow-hidden py-1 ${
        stacked
          ? 'w-[calc(100%+16px)] max-w-[408px] items-center md:w-auto md:max-w-none md:flex-row md:pr-1 lg:grid lg:w-full lg:max-w-[660px] lg:grid-cols-[minmax(0,26rem)_auto] lg:justify-start lg:pr-0'
          : 'w-[calc(100%+16px)] max-w-[408px] items-center md:w-auto md:max-w-none md:flex-row md:pr-1'
      }`}
    >
      <motion.div
        className={
          stacked ? 'flex w-full md:w-auto lg:w-full' : 'flex w-full md:w-auto'
        }
        initial={
          entranceDelay !== undefined || reducedMotion ? false : { y: 50 }
        }

        animate={{
          y: 0,
        }}

        transition={{
          delay: 2.2,
          duration: 0.6,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        <motion.input
          onHoverStart={() => setIsHoverInput(true)}
          onHoverEnd={() => setIsHoverInput(false)}
          type="search"
          value={query}
          name="search"
          id="search"
          placeholder="Buscar jogos..."
          onChange={(e) => setQuery(e.target.value)}
          className={`mb-1 h-12 w-full rounded-[0.400rem] bg-[#292929] px-4 text-[#E8E8E3] outline-none ${stacked ? 'md:w-[352px] lg:mb-0 lg:w-full' : 'md:w-[352px] lg:w-[416px]'}`}
        />
      </motion.div>

      <motion.div
        className="flex shrink-0"
        initial={
          entranceDelay !== undefined || reducedMotion ? false : { y: 50 }
        }
        animate={{
          y: 0,
        }}

        transition={{
          delay: 2.25,
          duration: 0.6,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        <button
          type="submit"
          className={`flex h-12 w-[212px] items-center justify-center gap-2 rounded-md border-[2px] border-solid border-black bg-[#FF643D] px-3 text-base font-bold tracking-wide text-[#0A0A0A] transition-transform hover:-translate-y-px active:translate-y-1 ${stacked ? '' : 'lg:w-32'} ${geist.className}`}
        >
          BUSCAR
          <GoArrowUpRight
            aria-hidden="true"
            className="shrink-0"
            size={20}
            strokeWidth={0.8}
          />
        </button>
      </motion.div>
    </motion.form>
  );
}
