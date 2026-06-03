import { MapPin, Mountain, CloudSun, Waves, Users } from 'lucide-react'
import { cn } from '@/lib/utils'

interface KnowledgeNavProps {
  activeCategory: string
  onCategoryChange: (category: string) => void
}

const categories = [
  { key: 'location', label: '地理位置', icon: MapPin },
  { key: 'terrain', label: '地形地势', icon: Mountain },
  { key: 'climate', label: '气候特征', icon: CloudSun },
  { key: 'rivers', label: '主要河流', icon: Waves },
  { key: 'humanities', label: '人文地理', icon: Users },
] as const

export default function KnowledgeNav({ activeCategory, onCategoryChange }: KnowledgeNavProps) {
  return (
    <nav className="flex items-center gap-1 overflow-x-auto px-2">
      {categories.map(({ key, label, icon: Icon }) => {
        const isActive = activeCategory === key
        return (
          <button
            key={key}
            onClick={() => onCategoryChange(key)}
            className={cn(
              'relative flex shrink-0 items-center gap-1.5 px-3 py-3 text-sm transition-all duration-300 sm:px-4',
              isActive
                ? 'font-bold text-[#dd6b20]'
                : 'font-normal text-blue-300/70 hover:text-white'
            )}
          >
            <Icon className="h-4 w-4" />
            <span>{label}</span>
            <span
              className={cn(
                'absolute bottom-0 left-0 h-0.5 bg-[#dd6b20] transition-all duration-300',
                isActive ? 'w-full' : 'w-0'
              )}
            />
          </button>
        )
      })}
    </nav>
  )
}
