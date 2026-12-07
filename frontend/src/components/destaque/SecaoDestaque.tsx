import { getJogosDestacados } from '@/lib/API/API';
import Link from 'next/link';
import { GoArrowUpRight } from 'react-icons/go';
import HomeReveal from '../hero/HomeReveal';
import Destaque from './index';
import PilhaDestaques from './PilhaDestaques';
import TituloDestaque from './TituloDestaque';

export default async function SecaoDestaque() {
  const jogos = await getJogosDestacados();
  return (
    <section aria-labelledby="titulo-destaque" className="mt-8 w-full">
      <HomeReveal className="flex min-h-screen w-full flex-col" delay={3.17}>
        <svg
          aria-hidden="true"
          className="block h-9 w-full shrink-0 text-[#e6fdd0] md:h-16"
          viewBox="0 0 1440 64"
          preserveAspectRatio="none"
        >
          <path
            d="M0 44 C220 98 439 -18 715 21 S1160 -23 1440 37 V64 H0 Z"
            fill="currentColor"
          />
          <path
            d="M0 44 C220 98 439 -18 715 21 S1160 -23 1440 37"
            fill="none"
            stroke="#9aef2f"
            strokeWidth="4"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <div className="-mt-px flex flex-1 flex-col items-center justify-center gap-12 bg-[#e6fdd0] px-7 py-12 md:gap-20 md:py-16">
          <header className="flex w-full max-w-[408px] flex-col items-start gap-6 text-[#141414] md:max-w-none lg:max-w-[944px] lg:flex-row lg:items-end lg:justify-between xl:max-w-[1140px]">
            <div className="min-w-0">
              <p className="mb-5 flex items-center gap-2 text-sm font-bold tracking-[0.18em]">
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 rounded-full border-2 border-[#141414] bg-[#9aef2f]"
                />
                Destaque
              </p>
              <TituloDestaque />
              <p className="mt-5 max-w-lg text-base leading-relaxed text-[#34432a] md:text-lg">
                Explore os jogos em destaque, confira os detalhes e escolha
                quais merecem um lugar na sua lista de favoritos.
              </p>
            </div>
            <Link
              href="/jogos"
              className="group relative isolate inline-flex min-h-14 shrink-0 items-center justify-center gap-3 overflow-hidden rounded-md bg-[#141414] px-6 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:text-[#141414] focus-visible:text-[#141414] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141414] motion-reduce:transition-none"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-4 inset-y-0 -z-10 -translate-x-full -skew-x-12 bg-[#9aef2f] transition-transform duration-300 ease-out group-hover:translate-x-0 group-focus-visible:translate-x-0 motion-reduce:transition-none"
              />
              Todos os jogos
              <GoArrowUpRight aria-hidden="true" className="h-5 w-5" />
            </Link>
          </header>
          {jogos.length > 0 && (
            <PilhaDestaques>
              {jogos.map((jogo, index) => (
                <Destaque key={jogo.id} jogo={jogo} posicao={index + 1} />
              ))}
            </PilhaDestaques>
          )}
        </div>
      </HomeReveal>
    </section>
  );
}
