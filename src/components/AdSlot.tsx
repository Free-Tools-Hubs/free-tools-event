import { useEffect, useState } from 'react'
import { Card } from './Card'

interface AdSlotProps {
  position: 'top' | 'mid' | 'sidebar' | 'bottom' | 'native'
  className?: string
}

export const AdSlot = ({ position, className = '' }: AdSlotProps) => {
  const [isVisible, setIsVisible] = useState(false)

  // Simulation of ad loading with a delay to avoid layout shift (pre-reserved space)
  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 500)
    return () => clearTimeout(timer)
  }, [])

  const style = {
    top: 'min-h-[90px] w-full max-w-[970px] mx-auto mb-12',
    mid: 'min-h-[250px] w-full max-w-[300px] mx-auto my-8',
    sidebar: 'min-h-[600px] w-[300px] sticky top-24 hidden lg:block',
    bottom: 'min-h-[90px] w-full max-w-[728px] mx-auto mt-12',
    native: 'min-h-[150px] w-full bg-white/5 border border-white/10 rounded-xl'
  }

  return (
    <div 
      className={`ad-slot bg-slate-900/50 border border-white/5 flex items-center justify-center text-slate-700 text-xs font-bold uppercase tracking-widest overflow-hidden transition-opacity duration-500 ${style[position]} ${isVisible ? 'opacity-100' : 'opacity-50'} ${className}`}
      data-ad-position={position}
      data-ad-status={isVisible ? 'loaded' : 'loading'}
    >
      <div className="text-center group">
        <div className="mb-1 opacity-50">Advertisement</div>
        <div className="hidden group-hover:block text-[10px] lowercase text-slate-800">
          Reserved Space for AdSense / Mediavine
        </div>
      </div>
    </div>
  )
}
