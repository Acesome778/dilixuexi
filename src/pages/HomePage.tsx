import Navbar from '@/components/Navbar';
import WorldMap from '@/components/WorldMap';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0c1e3a] via-[#1a365d] to-[#0c1e3a]">
      <Navbar />

      <main className="pt-16">
        {/* 标题区域 */}
        <div className="px-4 pt-8 pb-6 text-center">
          <h1 className="text-3xl font-bold text-white sm:text-4xl md:text-5xl">
            探索世界，走进国家
          </h1>
          <p className="mt-3 text-base text-blue-200 sm:text-lg md:text-xl">
            七年级下册·新湘教版《走进国家》互动学习
          </p>
        </div>

        {/* 世界地图 */}
        <div className="mx-auto max-w-7xl px-4 pb-8">
          <WorldMap />
        </div>
      </main>
    </div>
  );
}
