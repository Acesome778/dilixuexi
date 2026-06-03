import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import QuizCard from '@/components/QuizCard';
import ProgressBar from '@/components/ProgressBar';
import { useQuiz } from '@/hooks/useQuiz';
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';

const levelConfig: Record<string, { label: string; color: string; bgColor: string }> = {
  basic: { label: '基础', color: 'text-green-300', bgColor: 'bg-green-500/20' },
  medium: { label: '中等', color: 'text-orange-300', bgColor: 'bg-orange-500/20' },
  advanced: { label: '提优', color: 'text-purple-300', bgColor: 'bg-purple-500/20' },
};

export default function QuizPlayPage() {
  const { level } = useParams<{ level: string }>();
  const navigate = useNavigate();

  const validLevel = (level === 'basic' || level === 'medium' || level === 'advanced') ? level : 'basic';
  const config = levelConfig[validLevel];

  const {
    questions,
    currentQuestion,
    currentIndex,
    explanations,
    toggleExplanation,
    nextQuestion,
    prevQuestion,
    reset,
    progress,
    isLastQuestion,
    isFirstQuestion,
  } = useQuiz(validLevel);

  const [userAnswers, setUserAnswers] = useState<Map<number, string>>(new Map());

  const handleUserAnswerChange = (answer: string) => {
    setUserAnswers((prev) => {
      const next = new Map(prev);
      next.set(currentIndex, answer);
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0c1e3a] via-[#1a365d] to-[#0c1e3a]">
      <Navbar />

      <main className="pt-16">
        <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
          {/* 顶部：返回按钮 + 难度标签 + 进度条 */}
          <div className="mb-6">
            <div className="mb-4 flex items-center gap-3">
              <button
                onClick={() => navigate('/quiz')}
                className="flex items-center gap-1 text-sm text-blue-300 transition-colors hover:text-[#dd6b20]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>返回</span>
              </button>
              <span className={`rounded-full px-3 py-1 text-xs font-medium ${config.bgColor} ${config.color}`}>
                {config.label}
              </span>
            </div>
            <ProgressBar current={currentIndex + 1} total={questions.length} />
          </div>

          {/* 题目卡片 */}
          {currentQuestion && (
            <QuizCard
              question={currentQuestion}
              questionIndex={currentIndex + 1}
              totalQuestions={questions.length}
              showExplanation={!!explanations.get(currentIndex)}
              onToggleExplanation={() => toggleExplanation(currentIndex)}
              userAnswer={userAnswers.get(currentIndex) || ''}
              onUserAnswerChange={handleUserAnswerChange}
            />
          )}

          {/* 底部导航按钮 */}
          <div className="mt-6 flex items-center justify-between">
            <button
              onClick={prevQuestion}
              disabled={isFirstQuestion}
              className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-blue-200 transition-all hover:border-white/20 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" />
              上一题
            </button>

            {isLastQuestion ? (
              <button
                onClick={reset}
                className="flex items-center gap-1.5 rounded-lg bg-[#1a365d] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#2a4a7f]"
              >
                <RotateCcw className="h-4 w-4" />
                重新开始
              </button>
            ) : (
              <button
                onClick={nextQuestion}
                className="flex items-center gap-1.5 rounded-lg bg-[#dd6b20] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#c45a1a]"
              >
                下一题
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
