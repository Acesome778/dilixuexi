import { ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

interface TextPanelProps {
  section: {
    title: string
    content: string
    subItems?: {
      label: string
      content: string
    }[]
  }
}

export default function TextPanel({ section }: TextPanelProps) {
  return (
    <div className="flex w-full flex-col gap-4 md:w-[30%]">
      <h2 className="text-2xl font-bold text-white">{section.title}</h2>
      <div className="max-h-[calc(100vh-250px)] overflow-y-auto pr-2">
        <p className="leading-7 text-blue-100/90">{section.content}</p>

        {section.subItems && section.subItems.length > 0 && (
          <div className="mt-4 flex flex-col gap-3">
            {section.subItems.map((item, index) => (
              <div
                key={index}
                className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm"
              >
                <div className="mb-1.5 flex items-center gap-1.5">
                  <ChevronRight className="h-4 w-4 text-[#dd6b20]" />
                  <span className="font-bold text-white">{item.label}</span>
                </div>
                <p className="leading-6 text-blue-100/80">{item.content}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
