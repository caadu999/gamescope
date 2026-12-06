import { getJogosSlug } from '@/lib/API/API';
import styles from '@/app/jogos/[slug]/detalhes.module.scss';
import Screenshots from './Screenshots';
import Info from './Info';
import Link from 'next/link';
import { IoIosArrowBack } from 'react-icons/io';

type Props = {
  params: Promise<{
    slug: string;
  }>;
  searchParams: Promise<{ q?: string | string[] }>;
};

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const game = await getJogosSlug(slug);

  return {
    title: `GAMESCOPE • ${game.name}`,
    description: game.summary,
    openGraph: {
      title: game.name,
      description: game.summary,
    },
  };
}

export default async function Detalhes({ params, searchParams }: Props) {
  const { slug } = await params;
  const [{ q }, detalhes] = await Promise.all([
    searchParams,
    getJogosSlug(slug),
  ]);
  const originalQuery = (Array.isArray(q) ? q[0] : q)?.trim();
  const genres = detalhes.genres?.slice(0, 2) ?? [];

  return (
    <>
      <section className={styles.detalhes}>
        <div className="flex w-[84%] flex-wrap items-center gap-x-4 gap-y-3">
          <Link
            href={{
              pathname: '/search',
              query: { q: originalQuery || detalhes.name },
            }}
            className="inline-flex flex-col font-bold"
          >
            <span className="flex items-center gap-1 text-base">
              <IoIosArrowBack size={16} aria-hidden="true" />
              Voltar
            </span>
            <span
              aria-hidden="true"
              className="mt-2 block h-[2px] w-full bg-white"
            />
          </Link>
          {genres.length > 0 && (
            <ul className="flex flex-wrap gap-2" aria-label="Gêneros">
              {genres.map((genre) => (
                <li
                  key={genre.id}
                  className="rounded-md bg-[#FF643D] px-3 py-1 text-base font-bold text-[#0A0A0A]"
                >
                  {genre.name}
                </li>
              ))}
            </ul>
          )}
        </div>
        <Info jogo={detalhes} />
        <Screenshots jogo={detalhes} />
      </section>
    </>
  );
}
