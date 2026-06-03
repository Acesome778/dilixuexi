import { ChevronDown, ChevronUp } from 'lucide-react'
import { cn } from '@/lib/utils'
import AnswerExplanation from '@/components/AnswerExplanation'

interface QuizCardProps {
  question: {
    id: number
    level: 'basic' | 'medium' | 'advanced'
    type: 'choice' | 'fill' | 'short'
    country: string
    question: string
    options?: string[]
    answer: string
    explanation: string
  }
  questionIndex: number
  totalQuestions: number
  showExplanation: boolean
  onToggleExplanation: () => void
  userAnswer: string
  onUserAnswerChange: (answer: string) => void
}

const typeLabels: Record<string, string> = {
  choice: '选择题',
  fill: '填空题',
  short: '简答题',
}

const optionLabels = ['A', 'B', 'C', 'D']

export default function QuizCard({
  question,
  questionIndex,
  totalQuestions,
  showExplanation,
  onToggleExplanation,
  userAnswer,
  onUserAnswerChange,
}: QuizCardProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-lg backdrop-blur-sm md:p-8">
      {/* 顶部：题号 + 类型标签 */}
      <div className="mb-4 flex items-center justify-between">
        <span className="text-sm font-medium text-blue-300/60">
          第 {questionIndex} / {totalQuestions} 题
        </span>
        <span
          className={cn(
            'rounded-full px-3 py-1 text-xs font-medium',
            question.type === 'choice' && 'bg-orange-500/20 text-orange-300',
            question.type === 'fill' && 'bg-blue-500/20 text-blue-300',
            question.type === 'short' && 'bg-purple-500/20 text-purple-300'
          )}
        >
          {typeLabels[question.type]}
        </span>
      </div>

      {/* 题目文字 */}
      <h2 className="mb-6 text-lg font-semibold leading-relaxed text-white md:text-xl">
        {question.question}
      </h2>

      {/* 答题区域 */}
      {question.type === 'choice' && question.options && (
        <div className="space-y-3">
          {question.options.map((option, index) => (
            <button
              key={index}
              onClick={() => onUserAnswerChange(optionLabels[index])}
              className={cn(
                'w-full text-left rounded-xl border-2 px-4 py-3 transition-all duration-200',
                'hover:border-[#dd6b20]/60',
                userAnswer === optionLabels[index]
                  ? 'border-[#dd6b20] bg-[#dd6b20] text-white font-medium'
                  : 'border-white/10 bg-white/5 text-blue-100'
              )}
            >
              <span
                className={cn(
                  'mr-3 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-medium',
                  userAnswer === optionLabels[index]
                    ? 'bg-white/20 text-white'
                    : 'bg-white/10 text-blue-300'
                )}
              >
                {optionLabels[index]}
              </span>
              {option}
            </button>
          ))}
        </div>
      )}

      {question.type === 'fill' && (
        <input
          type="text"
          value={userAnswer}
          onChange={(e) => onUserAnswerChange(e.target.value)}
          placeholder="请输入答案"
          className="w-full rounded-xl border-2 border-white/10 bg-white/5 px-4 py-3 text-white placeholder-blue-300/40 transition-colors duration-200 focus:border-[#dd6b20] focus:outline-none"
        />
      )}

      {question.type === 'short' && (
        <textarea
          value={userAnswer}
          onChange={(e) => onUserAnswerChange(e.target.value)}
          placeholder="请输入答案"
          rows={4}
          className="w-full resize-y rounded-xl border-2 border-white/10 bg-white/5 px-4 py-3 text-white placeholder-blue-300/40 transition-colors duration-200 focus:border-[#dd6b20] focus:outline-none"
        />
      )}

      {/* 查看答案解析按钮 */}
      <button
        onClick={onToggleExplanation}
        className="mt-6 flex items-center gap-1 text-sm font-medium text-[#dd6b20] transition-colors hover:underline"
      >
        {showExplanation ? (
          <>
            收起答案解析
            <ChevronUp className="h-4 w-4" />
          </>
        ) : (
          <>
            查看答案解析
            <ChevronDown className="h-4 w-4" />
          </>
        )}
      </button>

      {/* 答案解析区域 */}
      <AnswerExplanation
        answer={question.answer}
        explanation={question.explanation}
        isVisible={showExplanation}
      />
    </div>
  )
}
