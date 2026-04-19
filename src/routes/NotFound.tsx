import { Link } from 'react-router-dom'
import { ArrowLeft, Home } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="text-center py-32 md:py-48 space-y-10">
      <div className="relative inline-block">
        <h1 className="text-[10rem] md:text-[15rem] font-black text-white/[0.03] leading-none animate-pulse">404</h1>
        <div className="absolute inset-0 flex items-center justify-center">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Lost in the <span className="gradient-text">Event?</span></h2>
        </div>
      </div>
      
      <p className="text-slate-400 max-w-lg mx-auto text-lg md:text-xl px-6">
        We couldn't find the page you're looking for. It might have been relocated or planned into another timeline.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
        <Link 
          to="/" 
          className="btn-premium px-8 py-4 flex items-center gap-2 group"
        >
          <Home size={18} />
          Back to Home
        </Link>
        <Link 
          to="/explore" 
          className="px-8 py-4 rounded-xl font-bold border border-white/10 hover:bg-white/5 transition-all flex items-center gap-2"
        >
          <ArrowLeft size={18} />
          Explore Tools
        </Link>
      </div>
    </div>
  )
}
