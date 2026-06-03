import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import { Star, Zap, Trophy } from 'lucide-react';

const difficulties = [
  {
    level: 'basic',
    title: '基础',
    subtitle: '简单',
    icon: Star,
    description: '巩固基础知识，适合课前预习',
    bg: 'bg-green-900/30',
    border: 'border-green-500/30',
    iconBg: 'bg-green-500/20',
    iconColor: 'text-green-400',
    titleColor: 'text-green-300',
    hoverBorder: 'hover:border-green-400',
  },
  {
    level: 'medium',
    title: '中等',
    subtitle: '',
    icon: Zap,
    description: '提升应用能力，适合课后巩固',
    bg: 'bg-orange-900/30',
    border: 'border-orange-500/30',
    iconBg: 'bg-orange-500/20',
    iconColor: 'text-orange-400',
    titleColor: 'text-orange-300',
    hoverBorder: 'hover:border-orange-400',
  },
  {
    level: 'advanced',
    title: '提优',
    subtitle: '提高',
    icon: Trophy,
    description: '挑战综合分析，适合考前冲刺',
    bg: 'bg-purple-900/30',
    border: 'border-purple-500/30',
    iconBg: 'bg-purple-500/20',
    iconColor: 'text-purple-400',
    titleColor: 'text-purple-300',
    hoverBorder: 'hover:border-purple-400',
  },
] as const;

export default function QuizPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0c1e3a] via-[#1a365d] to-[#0c1e3a]">
      <Navbar />

      <main className="pt-16">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
          {/* 标题区域 */}
          <div className="mb-10 text-center">
            <h1 className="text-3xl font-bold text-white sm:text-4xl">练习题</h1>
            <p className="mt-2 text-lg text-blue-200">选择难度开始练习</p>
          </div>

          {/* 难度选择卡片 */}
          <div className="flex flex-col gap-6 sm:flex-row sm:justify-center">
            {difficulties.map(({ level, title, subtitle, icon: Icon, description, bg, border, iconBg, iconColor, titleColor, hoverBorder }) => (
              <button
                key={level}
                onClick={() => navigate(`/quiz/${level}`)}
                className={`group flex flex-col items-center rounded-2xl border-2 ${border} ${bg} ${hoverBorder} p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-white/5 sm:w-64`}
              >
                <div className={`mb-4 flex h-16 w-16 items-center justify-center rounded-full ${iconBg}`}>
                  <Icon className={`h-8 w-8 ${iconColor}`} />
                </div>
                <h2 className={`text-2xl font-bold ${titleColor}`}>
                  {title}
                  {subtitle && <span className="ml-1 text-base font-normal text-blue-300/50">（{subtitle}）</span>}
                </h2>
                <p className="mt-2 text-sm text-blue-200/70">{description}</p>
              </button>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
