import { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  glass?: boolean
}

export const Card = ({ children, className = '', glass = true }: CardProps) => {
  return (
    <div className={`p-6 rounded-2xl transition-all duration-300 ${glass ? 'glass' : 'bg-slate-900 border border-white/5'} ${className}`}>
      {children}
    </div>
  )
}
