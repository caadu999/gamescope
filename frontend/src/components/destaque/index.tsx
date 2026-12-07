import type { Resultss } from '@/types/types';
import Link from 'next/link';

import { oldschoolGrotesk } from '@/lib/fonts';
import Salvar from '../salvarButton/salvar';
import { CursorFollow } from './cursorHover';
import { geist } from '../../../public/fonts/fonts';

export default function Destaque({
  jogo,
  posicao,
}: {
  jogo: Resultss;
  posicao: number;
}) {
  const descricao = `${jogo.summary?.substring(0, 180)}...`;

  return (
    <CursorFollow label="Veja o destaque">
      <article className="relative flex w-full flex-col items-center rounded-[20px] bg-[#0a0a0a] p-4 text-white lg:h-[400px] lg:flex-row lg:gap-6">
        <div className="relative flex h-[clamp(9rem,32vh,20rem)] w-full flex-col justify-between overflow-hidden rounded-lg p-4 lg:h-full lg:w-96">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-cover bg-center [transform:scale(var(--escala-capa,1))]"
            style={{
              backgroundImage: `url(https://images.igdb.com/igdb/image/upload/t_cover_big/${jogo?.cover?.image_id}.jpg)`,
            }}
          />
          <div
            className={`relative flex h-14 w-14 items-center justify-center rounded-xl bg-[#0d0d0d] text-3xl leading-none text-white ${oldschoolGrotesk.className}`}
          >
            {posicao}
          </div>
        </div>
        <div className="flex w-[100%] flex-col justify-center gap-4 overflow-hidden p-4 lg:h-full lg:w-5/6 lg:justify-between lg:p-0 2xl:h-full">
          <h3
            className={`mt-4 w-[90%] border-b border-dotted border-[#638348] pb-2 text-3xl lg:mt-0 lg:pb-3 lg:text-5xl ${oldschoolGrotesk.className}`}
          >
            {jogo.name}
          </h3>
          <p className="mb-2 lg:w-[90%] xl:text-lg 2xl:mb-4 2xl:w-[84%]">
            {descricao}
          </p>
          <div className="flex items-center justify-between gap-4 lg:w-full">
            <ul className={`hidden gap-4 lg:flex ${geist.className}`}>
              {jogo?.genres?.slice(0, 3).map((genre) => (
                <li
                  key={genre.id}
                  className="rounded-[3px] bg-[#cdf2aa] px-4 py-1 text-[18px] font-bold text-[#141414]"
                >
                  {genre.name}
                </li>
              ))}
            </ul>
            <div className="relative z-10 text-white">
              <Salvar jogo={jogo} />
            </div>
          </div>
        </div>
        <Link
          href={`/jogos/${jogo.slug}`}
          aria-label={jogo.name}
          className="absolute inset-0 rounded-[20px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141414]"
        />
      </article>
    </CursorFollow>
  );
}
