import { useStore } from '../store/useStore'
import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles } from 'lucide-react'

export const RetentionBanner = () => {
  const { savedEvents } = useStore()
  const latestEvent = savedEvents[savedEvents.length - 1]

  if (!latestEvent) return null

  return (
    <div className="bg-gradient-to-r from-brand-600/20 to-transparent border-l-4 border-brand-500 p-4 rounded-r-xl mb-12 flex flex-col md:flex-row items-center justify-between gap-4 animate-in fade-in slide-in-from-left-4 duration-500">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-brand-500/20 flex items-center justify-center text-brand-500">
          <Sparkles size={20} />
        </div>
        <div>
          <p className="font-bold text-white">Welcome back!</p>
          <p className="text-sm text-slate-400">Continue planning your <span className="text-brand-400 font-medium">{latestEvent.occasion}</span>.</p>
        </div>
      </div>
      <Link to="/my-events">
        <button className="flex items-center gap-2 text-sm font-bold text-brand-400 hover:text-brand-300 transition-colors uppercase tracking-widest whitespace-nowrap">
          Open Saved Plan <ArrowRight size={16} />
        </button>
      </Link>
    </div>
  )
}
