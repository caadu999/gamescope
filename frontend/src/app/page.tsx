import SecaoDestaque from '@/components/destaque/SecaoDestaque';
import Hero from '@/components/hero';
import Intro from './_intro';

export default function Home() {
  return (
    <div className="w-full overflow-x-clip">
      <Intro />
      <Hero />
      <SecaoDestaque />
    </div>
  );
}
