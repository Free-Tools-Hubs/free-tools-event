import { useStore } from '../store/useStore'
import { Card } from '../components/Card'
import { Button } from '../components/Button'
import { Trash2, ArrowRight, Calendar } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function MyEvents() {
  const { savedEvents, deleteEvent } = useStore()

  return (
    <div className="space-y-12">
      <section className="text-center space-y-4">
        <h1 className="text-4xl md:text-6xl font-black">My Events</h1>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg">
          Your saved invitations, checklists, and budgets. Everything is stored locally on your device.
        </p>
      </section>

      {savedEvents.length === 0 ? (
        <Card className="text-center py-20">
          <Calendar size={48} className="mx-auto text-slate-600 mb-4" />
          <p className="text-slate-500 italic mb-6">No events saved yet. Start by using any of our tools!</p>
          <Link to="/">
            <Button>Explore Tools</Button>
          </Link>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedEvents.map((event) => (
            <Card key={event.id} className="group relative flex flex-col justify-between h-full">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div className="text-xs font-bold uppercase tracking-widest text-brand-500 bg-brand-500/10 px-2 py-1 rounded">
                    {event.occasion}
                  </div>
                  <button 
                    onClick={() => deleteEvent(event.id)}
                    className="text-slate-600 hover:text-red-500 transition-colors p-1"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
                <h3 className="text-xl font-bold mb-4">{event.name}</h3>
                <div className="space-y-2 text-sm text-slate-400 mb-8">
                  {event.invitationData && <div className="flex items-center gap-2">✓ Invitation Generated</div>}
                  {event.checklistData && <div className="flex items-center gap-2">✓ Checklist Started</div>}
                  {event.budgetData && <div className="flex items-center gap-2">✓ Budget Estimated</div>}
                </div>
              </div>
              
              <Link to={`/${event.occasion.toLowerCase().replace(/\s+/g, '-')}-elegant-invitation-message`}>
                <Button variant="outline" className="w-full group-hover:bg-brand-500 group-hover:text-white transition-all">
                  Open Plan <ArrowRight size={18} className="ml-2" />
                </Button>
              </Link>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
