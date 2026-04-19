import { useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { InvitationGenerator } from '../components/tools/InvitationGenerator'
import { Checklist } from '../components/tools/Checklist'
import { BudgetEstimator } from '../components/tools/BudgetEstimator'
import pageConfigs from '../data/pageConfigs.json'
import { useStore } from '../store/useStore'
import { Card } from '../components/Card'
import { AdSlot } from '../components/AdSlot'
import { RetentionBanner } from '../components/RetentionBanner'
import { ArrowLeft, ChevronRight, Share2, Shield, Zap, Info, Sparkles } from 'lucide-react'
import SEO from '../components/SEO'
import JSONLD from '../components/JSONLD'

export default function ToolPage() {
  const { slug } = useParams<{ slug: string }>()
  const allConfigs = pageConfigs as any[]
  const config = allConfigs.find(c => c.slug === slug)
  const { savedEvents, updateEvent, addEvent } = useStore()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  if (!config) {
    return (
      <div className="text-center py-32 space-y-6">
        <h1 className="text-9xl font-black text-white/5">404</h1>
        <h2 className="text-3xl font-bold">Tool Not Found</h2>
        <p className="text-slate-400">The page you're looking for doesn't exist or has been moved.</p>
        <Link to="/explore" className="btn-premium inline-block">Browse All Tools</Link>
      </div>
    )
  }

  // Related tools logic: find other tools for the same occasion
  const relatedTools = allConfigs
    .filter(c => c.occasion === config.occasion && c.slug !== config.slug)
    .slice(0, 4)

  const existingEvent = savedEvents.find(e => e.occasion === config.occasion)

  const handleSave = (data: any) => {
    const updateKey = config.toolType === 'invitation-message' ? 'invitationData' : 
                      config.toolType === 'checklist' ? 'checklistData' : 'budgetData'
                      
    if (existingEvent) {
      updateEvent(existingEvent.id, { [updateKey]: data })
    } else {
      addEvent({
        name: `${config.occasion} Plan`,
        occasion: config.occasion,
        [updateKey]: data
      })
    }
  }

  const renderTool = () => {
    switch (config.toolType) {
      case 'invitation-message':
        return <InvitationGenerator occasion={config.occasion} onSave={handleSave} />
      case 'checklist':
        return <Checklist occasion={config.occasion} onSave={handleSave} />
      case 'budget-estimator':
        return <BudgetEstimator occasion={config.occasion} onSave={handleSave} />
      default:
        return <div>Unknown Tool Type</div>
    }
  }

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": config.title,
    "description": config.description,
    "applicationCategory": "PlanningApplication",
    "operatingSystem": "All",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "featureList": [
      "AI-powered generation",
      "100% Client-side privacy",
      "No account required",
      "Export as PDF/Text"
    ]
  }

  return (
    <div className="space-y-16">
      <SEO title={config.title} description={config.description} />
      <JSONLD data={structuredData} />

      <div className="flex flex-col lg:flex-row gap-12 relative">
        <div className="flex-1 space-y-12">
          <Link to="/explore" className="inline-flex items-center text-sm text-slate-500 hover:text-brand-400 transition-colors uppercase tracking-widest font-bold group">
            <ArrowLeft size={16} className="mr-2 group-hover:-translate-x-1 transition-transform" /> Back to Explore
          </Link>

          <section className="space-y-6">
            <div className="flex items-center gap-3 text-brand-400">
              <Sparkles size={24} />
              <span className="text-sm font-bold uppercase tracking-[0.2em]">{config.occasion} • {config.toolName}</span>
            </div>
            <RetentionBanner />
            <h1 className="text-4xl md:text-7xl font-black tracking-tight leading-tight">{config.heroCopy}</h1>
            <p className="text-slate-400 max-w-2xl text-xl leading-relaxed">{config.description}</p>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <div className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full text-xs text-slate-400 border border-white/5">
                <Shield size={14} /> 100% Private
              </div>
              <div className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full text-xs text-slate-400 border border-white/5">
                <Zap size={14} /> Instant Generation
              </div>
              <div className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full text-xs text-slate-400 border border-white/5">
                <Info size={14} /> No Sign-up
              </div>
            </div>
          </section>

          <AdSlot position="top" />

          <div className="min-h-[500px]">
            {renderTool()}
          </div>

          <AdSlot position="mid" />

          <section className="max-w-4xl space-y-12">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold">Frequently Asked Questions</h2>
              <p className="text-slate-500 text-sm">Everything you need to know about our {config.occasion} {config.toolName}.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {config.faq?.map((item: any, i: number) => (
                <Card key={i} className="space-y-2 border-white/10 p-6">
                  <h3 className="text-lg font-bold text-brand-400">{item.q}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{item.a}</p>
                </Card>
              ))}
            </div>
          </section>

          {relatedTools.length > 0 && (
            <section className="space-y-8">
              <h2 className="text-3xl font-bold">More for {config.occasion}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {relatedTools.map((tool) => (
                  <Link key={tool.slug} to={`/${tool.slug}`}>
                    <Card className="h-full hover:border-brand-500/50 transition-all group p-4 bg-white/5 border-white/10">
                      <div className="text-xs font-bold text-slate-500 mb-2 uppercase">{tool.toolName}</div>
                      <div className="font-bold text-slate-200 group-hover:text-brand-400 transition-colors line-clamp-2">{tool.title.split('Generator')[0]}</div>
                      <ChevronRight size={16} className="mt-4 text-slate-600 group-hover:text-brand-500 transition-colors" />
                    </Card>
                  </Link>
                ))}
              </div>
            </section>
          )}

          <AdSlot position="bottom" />
        </div>

        <aside className="lg:w-[320px] space-y-8">
          <div className="p-6 rounded-2xl bg-brand-500/5 border border-brand-500/10 space-y-4 sticky top-24">
            <h4 className="font-bold flex items-center gap-2">
              <Share2 size={18} /> Share this Tool
            </h4>
            <p className="text-slate-500 text-sm">Help others plan their perfect event by sharing this free generator.</p>
            <button 
              onClick={() => {
                navigator.share?.({ title: config.title, url: window.location.href })
                  .catch(() => {
                    navigator.clipboard.writeText(window.location.href);
                    alert('Link copied to clipboard!');
                  })
              }}
              className="w-full py-3 bg-white/5 hover:bg-white/10 rounded-lg text-sm font-bold transition-colors border border-white/10"
            >
              Copy URL
            </button>
            <AdSlot position="sidebar" className="pt-4" />
          </div>
        </aside>
      </div>
    </div>
  )
}
