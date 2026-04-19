import { useState } from 'react'
import { Card } from '../Card'
import { Button } from '../Button'
import { ProgressBar } from '../ProgressBar'
import { ChecklistItem, calculateProgress } from '../../lib/checklistUtils'
import checklistLibrary from '../../data/checklistLibrary.json'
import { Plus, Trash2, CheckCircle2, Circle } from 'lucide-react'

interface ChecklistProps {
  occasion: string
  onSave?: (items: ChecklistItem[]) => void
}

export const Checklist = ({ occasion, onSave }: ChecklistProps) => {
  const [items, setItems] = useState<ChecklistItem[]>(() => {
    const library = checklistLibrary as Record<string, string[]>
    const initialTasks = library[occasion] || library['General']
    return initialTasks.map((task, index) => ({
      id: `task-${index}`,
      task,
      completed: false
    }))
  })

  const [newTask, setNewTask] = useState('')

  const toggleItem = (id: string) => {
    const updated = items.map(item => 
      item.id === id ? { ...item, completed: !item.completed } : item
    )
    setItems(updated)
    onSave?.(updated)
  }

  const addItem = () => {
    if (!newTask.trim()) return
    const updated = [...items, { id: crypto.randomUUID(), task: newTask, completed: false }]
    setItems(updated)
    setNewTask('')
    onSave?.(updated)
  }

  const removeItem = (id: string) => {
    const updated = items.filter(i => i.id !== id)
    setItems(updated)
    onSave?.(updated)
  }

  const progress = calculateProgress(items)

  return (
    <Card className="max-w-3xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">{occasion} Checklist</h2>
        <div className="px-4 py-1 rounded-full bg-brand-500/10 text-brand-500 text-sm font-bold">
          {items.filter(i => i.completed).length} / {items.length} Tasks
        </div>
      </div>

      <ProgressBar progress={progress} label="Completion Progress" />

      <div className="flex gap-2">
        <input 
          className="flex-1 bg-slate-800 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-500"
          placeholder="Add a new task..." 
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addItem()}
        />
        <Button onClick={addItem} className="px-4"><Plus size={24} /></Button>
      </div>

      <div className="space-y-3">
        {items.map(item => (
          <div 
            key={item.id}
            className={`flex items-center gap-4 p-4 rounded-xl border transition-all duration-300 ${item.completed ? 'bg-brand-500/5 border-brand-500/20' : 'bg-slate-800/50 border-white/5 hover:border-white/10'}`}
          >
            <button 
              onClick={() => toggleItem(item.id)}
              className={item.completed ? 'text-brand-500' : 'text-slate-500'}
            >
              {item.completed ? <CheckCircle2 size={24} /> : <Circle size={24} />}
            </button>
            <span className={`flex-1 ${item.completed ? 'text-slate-500 line-through' : 'text-slate-200'}`}>
              {item.task}
            </span>
            <button 
              onClick={() => removeItem(item.id)}
              className="text-slate-600 hover:text-red-500 transition-colors"
            >
              <Trash2 size={20} />
            </button>
          </div>
        ))}
      </div>
    </Card>
  )
}
