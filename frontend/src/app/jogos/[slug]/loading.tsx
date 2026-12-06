import Loader from '@/components/loadplaceholder';

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-[#080807]">
      <Loader />
    </div>
  );
}
