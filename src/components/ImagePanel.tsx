import { useState } from 'react'
import { cn } from '@/lib/utils'

interface ImagePanelProps {
  imageUrl: string | string[]
  title: string
}

export default function ImagePanel({ imageUrl, title }: ImagePanelProps) {
  const urls = Array.isArray(imageUrl) ? imageUrl : [imageUrl]
  const [loadedStates, setLoadedStates] = useState<Record<string, boolean>>({})
  const [currentUrls, setCurrentUrls] = useState<string[]>(urls)

  // 检测url变化
  if (JSON.stringify(urls) !== JSON.stringify(currentUrls)) {
    setCurrentUrls(urls)
    setLoadedStates({})
  }

  const handleLoad = (url: string) => {
    setLoadedStates(prev => ({ ...prev, [url]: true }))
  }

  return (
    <div className="flex w-full flex-col gap-4 md:w-[70%]">
      <div className={cn("flex flex-col gap-3", urls.length > 1 && "max-h-[calc(100vh-260px)] overflow-y-auto pr-2")}>
        {urls.map((url, index) => (
          <div key={index} className="w-full">
            <div className="relative overflow-hidden rounded-xl shadow-lg bg-white/5 border border-white/10">
              {!loadedStates[url] && (
                <div className="aspect-[4/3] w-full animate-pulse bg-white/10" />
              )}
              <img
                src={url}
                alt={title + (urls.length > 1 ? ` ${index + 1}` : '')}
                onLoad={() => handleLoad(url)}
                className={cn(
                  'w-full h-auto transition-opacity duration-500',
                  loadedStates[url] ? 'opacity-100' : 'opacity-0'
                )}
                style={{
                  objectFit: 'contain',
                  maxWidth: '100%',
                  height: 'auto',
                  imageRendering: 'auto',
                  WebkitFontSmoothing: 'antialiased',
                  MozOsxFontSmoothing: 'grayscale'
                }}
                loading="eager"
                decoding="async"
              />
            </div>
          </div>
        ))}
      </div>
      <h2 className="text-xl font-bold text-white">{title}</h2>
    </div>
  )
}
