import { Resultss } from '@/types/types';
import styles from '@/components/CardResultado/cardResultado.module.scss';
import Image from 'next/image';
import ResultButton from '@/app/search/SearchBotao';
import { oldschoolGrotesk } from '@/lib/fonts';

type Props = {
  jogo: Resultss;
  query: string;
};

export default async function CardResultado({ jogo, query }: Props) {
  const nome = jogo.name?.substring(0, 30) + '...';
  const genres = jogo.genres?.slice(0, 2) ?? [];
  const cover = `https://images.igdb.com/igdb/image/upload/t_original/${jogo.cover.image_id}.jpg`;
  const descricao = jogo.summary?.substring(0, 80) + '...';

  return (
    <li className={styles.container}>
      <div className={styles.container__img}>
        <Image
          src={cover || '/palceholder.png'}
          alt={jogo.name}
          fill
          sizes="(min-width: 2310px) 403px, (min-width: 1024px) calc(17.64vw - 4.2px), (min-width: 900px) 35.28vw, 84vw"
          quality={80}
        ></Image>
      </div>
      <div className={styles.containerInfo}>
        <div className={styles.container__info}>
          {genres.length > 0 && (
            <ul className="mb-2 mt-1 flex flex-wrap gap-2" aria-label="Gêneros">
              {genres.map((genre) => (
                <li
                  key={genre.id}
                  className="rounded-md bg-[#FF643D] px-3 py-1 text-sm font-bold text-[#0A0A0A]"
                >
                  {genre.name}
                </li>
              ))}
            </ul>
          )}
          <div className={styles.container__title}>
            <h2 className={oldschoolGrotesk.className}>
              {jogo.name.length > 30 ? nome : jogo.name}
            </h2>
            <p>{jogo.summary?.length > 80 ? descricao : jogo.summary}</p>
          </div>
        </div>

        <div className="flex w-full items-end">
          <ResultButton jogo={jogo} query={query} />
        </div>
      </div>
    </li>
  );
}
