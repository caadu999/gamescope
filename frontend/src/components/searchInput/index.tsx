'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { GoSearch, GoX } from 'react-icons/go';

export default function SearchInput({
  entranceDelay,
  stacked = false,
  afterToggle,
}: {
  entranceDelay?: number;
  stacked?: boolean;
  afterToggle?: ReactNode;
}) {
  const reducedMotion = useReducedMotion();
  const [query, setQuery] = useState('');
  const Router = useRouter();
  const [isDesktop, setIsDesktop] = useState(false);
  const [isDesktopSearchOpen, setIsDesktopSearchOpen] = useState(false);
  const searchFormId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!stacked) return;

    const breakpoint = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(breakpoint.matches);
    update();
    breakpoint.addEventListener('change', update);
    return () => breakpoint.removeEventListener('change', update);
  }, [stacked]);

  useEffect(() => {
    if (isDesktop && isDesktopSearchOpen) {
      inputRef.current?.focus({ preventScroll: true });
    }
  }, [isDesktop, isDesktopSearchOpen]);

  const cascade = stacked && isDesktop && !reducedMotion;
  const reveal =
    cascade && !isDesktopSearchOpen
      ? { opacity: 0, y: 16, rotate: -4 }
      : { opacity: 1, y: 0, rotate: 0 };

  function closeDesktopSearch() {
    setIsDesktopSearchOpen(false);
    toggleRef.current?.focus();
  }

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (!query.trim()) return;
    Router.push(`/search?q=${encodeURIComponent(query)}`);
  }

  return (
    <motion.div
      initial={
        entranceDelay === undefined || reducedMotion
          ? false
          : { opacity: 0, y: 16 }
      }
      animate={{
        opacity: 1,
        y: 0,
        paddingTop: isDesktop && isDesktopSearchOpen ? 78 : 0,
      }}
      transition={{
        delay: reducedMotion ? 0 : entranceDelay,
        duration: reducedMotion ? 0 : 0.46,
        ease: [0.22, 1, 0.36, 1],
        paddingTop: reducedMotion
          ? { duration: 0 }
          : { type: 'spring', stiffness: 300, damping: 30 },
      }}
      className={`w-[calc(100%+16px)] max-w-[408px] md:w-auto md:max-w-none ${stacked ? 'flex flex-col lg:relative lg:z-10 lg:w-full lg:flex-row lg:items-center lg:gap-4' : ''}`}
    >
      {stacked && (
        <button
          ref={toggleRef}
          type="button"
          aria-label={isDesktopSearchOpen ? 'Fechar busca' : 'Abrir busca'}
          aria-expanded={isDesktopSearchOpen}
          aria-controls={searchFormId}
          onClick={() => {
            if (isDesktopSearchOpen) closeDesktopSearch();
            else setIsDesktopSearchOpen(true);
          }}
          className="hidden h-[50px] w-[50px] shrink-0 items-center justify-center rounded-md border-2 border-black bg-[#FF643D] text-[#0A0A0A] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:inline-flex"
        >
          {isDesktopSearchOpen ? (
            <GoX aria-hidden="true" size={24} />
          ) : (
            <GoSearch
              aria-hidden="true"
              size={24}
              className="stroke-current"
              strokeWidth={1}
            />
          )}
        </button>
      )}
      {afterToggle && (
        <div className="order-last mt-5 shrink-0 lg:order-none lg:mt-0">
          {afterToggle}
        </div>
      )}
      <form
        id={searchFormId}
        onSubmit={handleSearch}
        onKeyDown={(event) => {
          if (event.key === 'Escape' && isDesktopSearchOpen && isDesktop) {
            event.preventDefault();
            closeDesktopSearch();
          }
        }}
        className={`flex w-full items-center gap-2 overflow-hidden py-1 md:gap-3 md:pr-1 ${
          stacked
            ? 'lg:absolute lg:left-0 lg:top-0 lg:grid lg:max-w-[420px] lg:grid-cols-[minmax(0,1fr)_auto] lg:overflow-visible lg:rounded-lg lg:bg-[#080807] lg:p-2'
            : ''
        } ${stacked && !isDesktopSearchOpen ? 'lg:invisible' : ''}`}
      >
        <motion.div
          className={`flex min-w-0 flex-1 md:flex-none ${stacked ? 'lg:w-full' : ''}`}
          initial={
            entranceDelay !== undefined || reducedMotion ? false : { y: 50 }
          }

          animate={reveal}
          transition={{
            delay: cascade ? 0 : 2.2,
            duration:
              reducedMotion || (cascade && !isDesktopSearchOpen)
                ? 0
                : cascade
                  ? 0.36
                  : 0.6,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          <motion.input
            ref={inputRef}
            type="search"
            value={query}
            name="search"
            id="search"
            placeholder="Buscar jogos..."
            onChange={(e) => setQuery(e.target.value)}
            className={`h-12 w-full rounded-[0.400rem] bg-[#292929] px-4 text-[#E8E8E3] outline-none ${stacked ? 'md:w-[280px] lg:w-full' : 'md:w-[280px]'}`}
          />
        </motion.div>

        <motion.div
          className="flex shrink-0"
          initial={
            entranceDelay !== undefined || reducedMotion ? false : { y: 50 }
          }
          animate={reveal}
          transition={{
            delay: cascade ? (isDesktopSearchOpen ? 0.09 : 0) : 2.25,
            duration:
              reducedMotion || (cascade && !isDesktopSearchOpen)
                ? 0
                : cascade
                  ? 0.36
                  : 0.6,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          <button
            type="submit"
            aria-label="Buscar jogos"
            className="group relative isolate flex h-[50px] w-[50px] items-center justify-center overflow-hidden rounded-md border-[2px] border-solid border-black bg-[#FF643D] text-[#0A0A0A] transition-transform hover:-translate-y-px active:translate-y-1"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-4 inset-y-0 -z-10 -translate-x-full -skew-x-12 bg-white transition-transform duration-300 ease-out group-hover:translate-x-0 group-focus-visible:translate-x-0 motion-reduce:transition-none"
            />
            <GoSearch
              aria-hidden="true"
              size={24}
              className="stroke-current"
              strokeWidth={1}
            />
          </button>
        </motion.div>
      </form>
    </motion.div>
  );
}
