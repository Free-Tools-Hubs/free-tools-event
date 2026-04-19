import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Search, Filter, Calendar, CheckSquare, Wallet, Mail, MessageSquare, Heart } from 'lucide-react'
import pageConfigs from '../data/pageConfigs.json'

const categories = [
  { id: 'all', name: 'All Tools', icon: <Heart size={18} /> },
  { id: 'invitation-message', name: 'Invitations', icon: <Mail size={18} /> },
  { id: 'checklist', name: 'Planning', icon: <CheckSquare size={18} /> },
  { id: 'budget-estimator', name: 'Budgeting', icon: <Wallet size={18} /> },
]

export default function Explore() {
  const [searchTerm, setSearchTerm] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')

  const filteredTools = useMemo(() => {
    return (pageConfigs as any[]).filter(tool => {
      const matchesSearch = tool.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            tool.occasion.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = activeCategory === 'all' || tool.toolType === activeCategory
      return matchesSearch && matchesCategory
    })
  }, [searchTerm, activeCategory])

  return (
    <div className="space-y-12">
      <section className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-black">Explore All <span className="gradient-text">Event Tools</span></h1>
        <p className="text-slate-400 max-w-2xl mx-auto">
          Discover our full suite of 1,500+ free event planning tools. 
          Everything you need for weddings, birthdays, and corporate events.
        </p>
      </section>

      <div className="flex flex-col md:flex-row gap-6 items-center justify-between sticky top-20 z-40 bg-slate-950/80 backdrop-blur-md py-4 transition-all">
        <div className="relative w-full md:max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
          <input 
            type="text" 
            placeholder="Search for an occasion or tool..."
            className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-brand-500 transition-colors"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex gap-2 p-1 bg-white/5 rounded-xl overflow-x-auto w-full md:w-auto">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                activeCategory === cat.id 
                  ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/20' 
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {cat.icon}
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTools.slice(0, 100).map((tool, index) => (
          <Link 
            key={tool.slug} 
            to={`/${tool.slug}`}
            className="card-premium group hover:scale-[1.02] transition-all duration-300"
          >
            <div className="flex justify-between items-start mb-4">
              <span className="px-3 py-1 bg-brand-500/10 text-brand-400 text-xs font-bold rounded-full uppercase tracking-wider">
                {tool.occasion}
              </span>
              <div className="text-slate-500 group-hover:text-brand-400 transition-colors">
                {tool.toolType === 'invitation-message' && <Mail size={20} />}
                {tool.toolType === 'checklist' && <CheckSquare size={20} />}
                {tool.toolType === 'budget-estimator' && <Wallet size={20} />}
              </div>
            </div>
            <h3 className="text-lg font-bold mb-2 group-hover:text-white transition-colors">
              {tool.title.replace('Free ', '').replace(' Generator', '')}
            </h3>
            <p className="text-slate-400 text-sm line-clamp-2">
              {tool.description}
            </p>
          </Link>
        ))}
      </div>

      {filteredTools.length > 100 && (
        <div className="text-center py-10">
          <p className="text-slate-500 italic">Showing top 100 tools. Use search to find specific items.</p>
        </div>
      )}

      {filteredTools.length === 0 && (
        <div className="text-center py-32 space-y-4">
          <div className="text-6xl text-slate-800">🔍</div>
          <h3 className="text-2xl font-bold">No tools found</h3>
          <p className="text-slate-400">Try adjusting your search or filters to find what you're looking for.</p>
          <button 
            onClick={() => { setSearchTerm(''); setActiveCategory('all'); }}
            className="text-brand-400 hover:underline font-medium"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  )
}
