import Categoria from './categoria';
import SearchInput from '@/components/searchInput';
import Intro from '../_intro';
import TituloPaginas from '@/components/tituloPagina';

export default function Jogos() {
  return (
    <>
      <Intro />
      <div className="flex w-full flex-col items-center justify-center px-4 md:px-0">
        <div className="mb-10 mt-28 flex w-full flex-col items-center justify-between md:mt-10 lg:mt-16 lg:w-[80%] xl:w-[86%] xl:max-w-[1590px]">
          <TituloPaginas text={'Catálogo de jogos'} />
          <div className="flex w-full justify-center lg:w-auto">
            <SearchInput />
          </div>
        </div>
        <Categoria />
      </div>
    </>
  );
}
