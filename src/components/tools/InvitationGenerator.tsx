import { useState, useEffect } from 'react'
import { Card } from '../Card'
import { Button } from '../Button'
import { generateVariations, InvitationTemplate } from '../../lib/variationEngine'
import templatesData from '../../data/invitationTemplates.json'
import { Copy, Share2, Download } from 'lucide-react'

interface InvitationGeneratorProps {
  occasion: string
  onSave?: (data: any) => void
}

export const InvitationGenerator = ({ occasion, onSave }: InvitationGeneratorProps) => {
  const [details, setDetails] = useState({
    host: '',
    guestOfHonor: '',
    date: '',
    time: '',
    location: '',
    rsvp: ''
  })
  const [variations, setVariations] = useState<{ id: string; tone: string; content: string }[]>([])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDetails(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleGenerate = () => {
    const result = generateVariations(occasion, details, templatesData as InvitationTemplate[])
    setVariations(result)
    onSave?.({ details, variations: result })
  }

  return (
    <div className="space-y-8">
      <Card className="max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold mb-6">Event Details</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input 
            className="bg-slate-800 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-500"
            placeholder="Host Name(s)" 
            name="host"
            value={details.host}
            onChange={handleInputChange}
          />
          <input 
            className="bg-slate-800 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-500"
            placeholder="Guest of Honor" 
            name="guestOfHonor"
            value={details.guestOfHonor}
            onChange={handleInputChange}
          />
          <input 
            type="date"
            className="bg-slate-800 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-500"
            name="date"
            value={details.date}
            onChange={handleInputChange}
          />
          <input 
            type="time"
            className="bg-slate-800 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-500"
            name="time"
            value={details.time}
            onChange={handleInputChange}
          />
          <input 
            className="bg-slate-800 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-500 md:col-span-2"
            placeholder="Location" 
            name="location"
            value={details.location}
            onChange={handleInputChange}
          />
          <input 
            className="bg-slate-800 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-500 md:col-span-2"
            placeholder="RSVP Email/Phone" 
            name="rsvp"
            value={details.rsvp}
            onChange={handleInputChange}
          />
        </div>
        <Button onClick={handleGenerate} className="w-full mt-6">Generate Invitations</Button>
      </Card>

      {variations.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {variations.map((v) => (
            <Card key={v.id} className="relative group overflow-hidden">
              <div className="absolute top-4 right-4 text-xs font-bold uppercase tracking-wider text-brand-500 bg-brand-500/10 px-2 py-1 rounded">
                {v.tone}
              </div>
              <p className="text-slate-300 leading-relaxed mb-6 mt-4">{v.content}</p>
              <div className="flex gap-2">
                <button className="p-2 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-colors" title="Copy">
                  <Copy size={20} />
                </button>
                <button className="p-2 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-colors" title="Share">
                  <Share2 size={20} />
                </button>
                <button className="p-2 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-colors" title="Download">
                  <Download size={20} />
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
