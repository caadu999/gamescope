'use client';

import Link from 'next/link';
import { useContext } from 'react';
import { CardContext } from '@/context/cardContext';
import { rotas } from '../header/data';

export default function HeaderMobile() {
  const card = useContext(CardContext);

  return (
    <header className="fixed z-20 flex h-20 w-[90%] items-center rounded-full border border-solid border-[#242424] bg-[#0E0E0E]/95 px-5 backdrop-blur-[3px] md:hidden">
      <nav
        aria-label="Menu principal"
        className="flex w-full items-center justify-evenly gap-3 text-sm font-bold text-white"
      >
        {rotas.map((rota) =>
          rota.id === 'sobre' ? (
            <button
              key={rota.id}
              type="button"
              className="py-2 text-white"
              onClick={() => card?.setIsOpen(true)}
            >
              {rota.title}
            </button>
          ) : (
            <Link key={rota.id} href={rota.url} className="py-2">
              {rota.title}
            </Link>
          ),
        )}
      </nav>
    </header>
  );
}
