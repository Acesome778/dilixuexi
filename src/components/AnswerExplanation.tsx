import { CheckCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

interface AnswerExplanationProps {
  answer: string
  explanation: string
  isVisible: boolean
}

export default function AnswerExplanation({ answer, explanation, isVisible }: AnswerExplanationProps) {
  return (
    <div
      className={cn(
        'overflow-hidden transition-[max-height] duration-300 ease-in-out',
        isVisible ? 'max-h-[500px]' : 'max-h-0'
      )}
    >
      <div className="mt-4 rounded-lg border-l-4 border-green-500 bg-green-500/10 p-4">
        <div className="mb-2 flex items-center gap-2">
          <CheckCircle className="h-5 w-5 shrink-0 text-green-400" />
          <span className="text-sm text-blue-300/60">正确答案</span>
        </div>
        <p className="mb-3 pl-7 font-bold text-green-300">{answer}</p>
        <div className="pl-7">
          <span className="text-sm text-blue-300/60">解析</span>
          <p className="mt-1 leading-relaxed text-blue-100/80">{explanation}</p>
        </div>
      </div>
    </div>
  )
}
