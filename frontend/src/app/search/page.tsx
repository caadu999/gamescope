import CardResultado from '@/components/CardResultado/cardResultado';
import { Search } from '@/lib/API/API';
import { IoIosArrowBack } from 'react-icons/io';
import Link from 'next/link';
import { anton } from '../../../public/fonts/fonts';

export const dynamic = 'force-dynamic';

type SearchParams = {
  searchParams: Promise<{
    q?: string | string[];
  }>;
};

export default async function SearchPage({ searchParams }: SearchParams) {
  const { q } = await searchParams;
  const query = (Array.isArray(q) ? q[0] : q)?.trim() ?? '';
  const jogos = await Search(query).catch((error: unknown) => {
    console.error('[search] Falha na consulta ao IGDB', error);
    return null;
  });

  return (
    <section className="mt-28 flex w-[84%] flex-col items-center text-[#e8e8e3] md:mt-16">
      <div className="flex w-full flex-col items-start justify-between gap-2">
        <div className="mb-4">
          <Link href={'/'} className="flex items-center gap-1 font-bold">
            <IoIosArrowBack size={16} />
            <span className="text-[16px]">Voltar para Home</span>
          </Link>
          <span
            aria-hidden="true"
            className="mt-2 block h-[2px] w-full bg-white"
          />
        </div>
        <div className="flex h-fit flex-col">
          <p>Você procurou por:</p>
          <h1
            className={`${anton.className} text-[3em] text-[#FF643D] lg:text-[4.1em]`}
          >
            {` "${query.toUpperCase()}"`}
          </h1>
          <p className="mb-2 mt-4 text-[#bbbbbb]">
            {jogos
              ? `Exibindo ${jogos.length} resultados`
              : 'Não foi possível buscar jogos agora. Tente novamente em instantes.'}
          </p>
        </div>
      </div>
      <ul className="mb-20 grid w-full grid-cols-1 gap-5 lg:grid-cols-2">
        {jogos?.map((jogo) => (
          <CardResultado jogo={jogo} query={query} key={jogo.id} />
        ))}
      </ul>
    </section>
  );
}
