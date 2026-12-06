import { Poppins } from 'next/font/google';
import styles from '@/components/hero/hero.module.scss';
import { IoGameController } from 'react-icons/io5';
import Destaque from '../destaque';
import TituloHome from '../tituloHome';
import CardFlutuante from '../cardFlutuante/cardFlutuante';
import { FaArrowDown, FaFireAlt } from 'react-icons/fa';
import { BiSolidGame } from 'react-icons/bi';
import SearchInput from '../searchInput';
import HomeReveal from './HomeReveal';

const poppins = Poppins({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
});

export default function Hero() {
  return (
    <section className={styles.container}>
      <div className="contents lg:mt-16 lg:flex lg:w-full lg:max-w-[1480px] lg:flex-col lg:items-start lg:gap-8">
        <div className="contents lg:grid lg:w-full lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-8">
          <TituloHome />
          <div
            aria-hidden="true"
            className="hidden lg:grid lg:grid-cols-2 lg:gap-4 xl:gap-6"
          >
            <CardFlutuante
              entranceDelay={2.94}
              className="relative left-7 top-2 col-span-2 flex h-36 w-36 items-center justify-center justify-self-center rounded-full bg-[#FF643D] text-white xl:h-48 xl:w-48"
            >
              <FaFireAlt className="h-20 w-20 xl:h-24 xl:w-24" />
            </CardFlutuante>
            <CardFlutuante
              entranceDelay={3}
              className="relative -left-2 -top-3 flex h-36 w-36 items-center justify-center rounded-full bg-[#7A78FF] text-white xl:h-48 xl:w-48"
            >
              <IoGameController className="h-20 w-20 xl:h-24 xl:w-24" />
            </CardFlutuante>
            <CardFlutuante
              entranceDelay={3.06}
              className="relative left-2 top-3 flex h-36 w-36 items-center justify-center rounded-full bg-[#FDC317] text-white xl:h-48 xl:w-48"
            >
              <BiSolidGame className="h-20 w-20 xl:h-24 xl:w-24" />
            </CardFlutuante>
          </div>
        </div>
        <HomeReveal
          className="mb-2 mt-8 w-[calc(100%+16px)] max-w-[408px] md:w-4/5 md:max-w-none lg:m-0 lg:w-full"
          delay={2.86}
        >
          <p
            className={`max-w-lg text-[17px] font-normal leading-relaxed text-[#CACACA] lg:max-w-2xl lg:text-[20px] ${poppins.className}`}
          >
            <span className="rounded-md bg-[#FF643D] px-1 text-[#0A0A0A]">
              Descubra jogos
            </span>
            , explore gêneros e confira os detalhes de cada título. Salve os que
            chamarem sua atenção na sua lista de favoritos e encontre o que
            jogar a seguir.
          </p>
        </HomeReveal>
        <SearchInput entranceDelay={3.02} stacked />
        <HomeReveal
          className="relative mx-auto flex h-9 w-fit items-center justify-center gap-2 lg:mx-0"
          delay={3.1}
        >
          <p className="font-bold">ou conheça nosso destaque</p>
          <FaArrowDown aria-hidden="true" />

          <span className="absolute bottom-0 h-[1px] w-full bg-white"></span>
        </HomeReveal>
      </div>
      <HomeReveal
        className="mb-10 mt-3 flex w-full items-center justify-center"
        delay={3.17}
      >
        <Destaque />
      </HomeReveal>
    </section>
  );
}
