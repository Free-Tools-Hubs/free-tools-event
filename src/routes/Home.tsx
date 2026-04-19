import { Link, useNavigate } from 'react-router-dom'
import { Calendar, CheckSquare, Wallet, ArrowRight, Sparkles, Shield, Zap } from 'lucide-react'

export default function Home() {
  const navigate = useNavigate()

  return (
    <div className="space-y-32">
      {/* Hero Section */}
      <section className="text-center space-y-8 py-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-sm font-bold mb-4">
          <Sparkles size={16} />
          <span>New: AI-Powered Invitation Generator</span>
        </div>
        <h1 className="text-5xl md:text-8xl font-black tracking-tighter leading-tight">
          Event Planning <br />
          <span className="gradient-text">Redefined.</span>
        </h1>
        <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
          The ultimate suite of 1,500+ professional tools for invitations, checklists, and budgeting. 100% free, private, and runs entirely in your browser.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-6 pt-4">
          <button 
            onClick={() => navigate('/explore')}
            className="btn-premium text-lg px-10 py-4 flex items-center justify-center gap-2 group"
          >
            Start Planning Now
            <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
          </button>
          <button 
            onClick={() => navigate('/about')}
            className="px-10 py-4 rounded-xl font-bold border border-white/10 hover:bg-white/5 transition-all text-lg"
          >
            How it works
          </button>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="grid md:grid-cols-3 gap-8">
        <Link to="/wedding-warm-invitation-message" className="card-premium group relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <Calendar size={120} />
          </div>
          <div className="w-14 h-14 rounded-2xl bg-brand-500/10 flex items-center justify-center mb-8 text-brand-400 group-hover:bg-brand-500 group-hover:text-white transition-all duration-500">
            <Calendar size={28} />
          </div>
          <h3 className="text-2xl font-bold mb-4">Invitation Generator</h3>
          <p className="text-slate-400 leading-relaxed mb-6">
            Generate stunning, human-like invitations for any occasion. Choose from 8+ tones including Warm, Elegant, and Fun.
          </p>
          <div className="flex items-center gap-2 text-brand-400 font-bold group-hover:gap-4 transition-all italic">
            Try it now <ArrowRight size={18} />
          </div>
        </Link>

        <Link to="/wedding-warm-checklist" className="card-premium group relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <CheckSquare size={120} />
          </div>
          <div className="w-14 h-14 rounded-2xl bg-brand-500/10 flex items-center justify-center mb-8 text-brand-400 group-hover:bg-brand-500 group-hover:text-white transition-all duration-500">
            <CheckSquare size={28} />
          </div>
          <h3 className="text-2xl font-bold mb-4">Smart Checklists</h3>
          <p className="text-slate-400 leading-relaxed mb-6">
            Detailed planning timelines for weddings, corporate galas, and birthday bashes. Never miss a detail again.
          </p>
          <div className="flex items-center gap-2 text-brand-400 font-bold group-hover:gap-4 transition-all italic">
            Check it out <ArrowRight size={18} />
          </div>
        </Link>

        <Link to="/birthday-warm-budget-estimator" className="card-premium group relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <Wallet size={120} />
          </div>
          <div className="w-14 h-14 rounded-2xl bg-brand-500/10 flex items-center justify-center mb-8 text-brand-400 group-hover:bg-brand-500 group-hover:text-white transition-all duration-500">
            <Wallet size={28} />
          </div>
          <h3 className="text-2xl font-bold mb-4">Budget Estimator</h3>
          <p className="text-slate-400 leading-relaxed mb-6">
            Track every cent with our auto-calculating estimators. Stay within your limits and optimize your spending.
          </p>
          <div className="flex items-center gap-2 text-brand-400 font-bold group-hover:gap-4 transition-all italic">
            Start budgeting <ArrowRight size={18} />
          </div>
        </Link>
      </section>

      {/* Trust Badges */}
      <section className="py-20 border-y border-white/5 bg-white/[0.02] -mx-6 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12 text-center">
          <div className="space-y-4">
            <div className="flex justify-center text-brand-500"><Shield size={40} /></div>
            <h4 className="text-xl font-bold uppercase tracking-widest">Privacy First</h4>
            <p className="text-slate-500 text-sm">We don't store your data on servers. Your events stay on your device.</p>
          </div>
          <div className="space-y-4">
            <div className="flex justify-center text-brand-500"><Zap size={40} /></div>
            <h4 className="text-xl font-bold uppercase tracking-widest">Lightning Fast</h4>
            <p className="text-slate-500 text-sm">Zero loading times. Everything runs client-side for the ultimate experience.</p>
          </div>
          <div className="space-y-4">
            <div className="flex justify-center text-brand-500"><Sparkles size={40} /></div>
            <h4 className="text-xl font-bold uppercase tracking-widest">Always Free</h4>
            <p className="text-slate-500 text-sm">No credit cards, no logins. 100% free tool for the global community.</p>
          </div>
        </div>
      </section>
    </div>
  )
}
