import { useParams, useNavigate } from 'react-router-dom';
import { countries, type CountryData } from '@/data/countries';
import { useAppStore } from '@/store/useAppStore';
import Navbar from '@/components/Navbar';
import KnowledgeNav from '@/components/KnowledgeNav';
import ImagePanel from '@/components/ImagePanel';
import TextPanel from '@/components/TextPanel';
import { ArrowLeft } from 'lucide-react';

const categoryKeyMap: Record<string, keyof CountryData['knowledge']> = {
  location: 'location',
  terrain: 'terrain',
  climate: 'climate',
  rivers: 'rivers',
  humanities: 'humanities',
};

export default function CountryPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { currentCategory, setCurrentCategory } = useAppStore();

  const country = countries.find((c) => c.id === id);

  if (!country) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="flex flex-col items-center justify-center pt-16" style={{ minHeight: 'calc(100vh - 4rem)' }}>
          <h1 className="text-6xl font-bold text-gray-300">404</h1>
          <p className="mt-4 text-lg text-gray-500">未找到该国家</p>
          <button
            onClick={() => navigate('/')}
            className="mt-6 rounded-lg bg-[#1a365d] px-6 py-2.5 text-white transition-colors hover:bg-[#2a4a7f]"
          >
            返回首页
          </button>
        </main>
      </div>
    );
  }

  const knowledgeKey = categoryKeyMap[currentCategory] || 'location';
  const section = country.knowledge[knowledgeKey];
  const imageUrl = country.images[knowledgeKey];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0c1e3a] via-[#1a365d] to-[#0c1e3a]">
      <Navbar />

      <main className="pt-16">
        {/* 国家标题 + 返回按钮 */}
        <div className="flex items-center gap-4 border-b border-white/10 bg-white/5 px-4 py-4 sm:px-6">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-1 text-sm text-blue-300 transition-colors hover:text-[#dd6b20]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>返回</span>
          </button>
          <h1 className="text-2xl font-bold text-white sm:text-3xl">{country.name}</h1>
          <span className="text-sm text-blue-300">{country.nameEn}</span>
        </div>

        {/* 知识分类导航 */}
        <div className="border-b border-white/10 bg-white/5">
          <KnowledgeNav
            activeCategory={currentCategory}
            onCategoryChange={setCurrentCategory}
          />
        </div>

        {/* 主体内容区：左右分栏 */}
        <div className="mx-auto flex max-w-7xl flex-col gap-6 p-4 md:flex-row sm:p-6">
          <ImagePanel imageUrl={imageUrl} title={section.title} />
          <TextPanel section={section} />
        </div>
      </main>
    </div>
  );
}
