import { useState } from 'react'
import { Card } from '../Card'
import { Button } from '../Button'
import { BudgetItem, computeBudgetTotals } from '../../lib/computeBudgetTotals'
import budgetCategories from '../../data/budgetCategories.json'
import { Plus, Trash2, DollarSign, Wallet } from 'lucide-react'

interface BudgetEstimatorProps {
  occasion: string
  onSave?: (items: BudgetItem[]) => void
}

export const BudgetEstimator = ({ occasion, onSave }: BudgetEstimatorProps) => {
  const [items, setItems] = useState<BudgetItem[]>([])
  const [newItem, setNewItem] = useState({
    category: budgetCategories[0],
    name: '',
    estimated: ''
  })

  const addItem = () => {
    if (!newItem.name || !newItem.estimated) return
    const updated = [...items, { 
      id: crypto.randomUUID(), 
      category: newItem.category,
      name: newItem.name,
      estimated: parseFloat(newItem.estimated),
      actual: 0
    }]
    setItems(updated)
    setNewItem({ ...newItem, name: '', estimated: '' })
    onSave?.(updated)
  }

  const removeItem = (id: string) => {
    const updated = items.filter(i => i.id !== id)
    setItems(updated)
    onSave?.(updated)
  }

  const updateActual = (id: string, value: string) => {
    const updated = items.map(item => 
      item.id === id ? { ...item, actual: parseFloat(value) || 0 } : item
    )
    setItems(updated)
    onSave?.(updated)
  }

  const { totalEstimated, totalActual, difference } = computeBudgetTotals(items)

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="text-center">
          <p className="text-slate-400 text-sm mb-1 uppercase tracking-wider font-bold">Estimated</p>
          <div className="text-3xl font-black text-white">${totalEstimated.toLocaleString()}</div>
        </Card>
        <Card className="text-center">
          <p className="text-slate-400 text-sm mb-1 uppercase tracking-wider font-bold">Actual Spent</p>
          <div className="text-3xl font-black text-brand-500">${totalActual.toLocaleString()}</div>
        </Card>
        <Card className="text-center">
          <p className="text-slate-400 text-sm mb-1 uppercase tracking-wider font-bold">Remaining</p>
          <div className={`text-3xl font-black ${difference >= 0 ? 'text-green-500' : 'text-red-500'}`}>
            ${difference.toLocaleString()}
          </div>
        </Card>
      </div>

      <Card>
        <h2 className="text-2xl font-bold mb-6">Add Expense</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <select 
            className="bg-slate-800 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-500 text-slate-200"
            value={newItem.category}
            onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
          >
            {budgetCategories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
          <input 
            className="bg-slate-800 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-500 md:col-span-2"
            placeholder="Item name (e.g. Venue Deposit)" 
            value={newItem.name}
            onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
          />
          <div className="relative">
            <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input 
              type="number"
              className="w-full bg-slate-800 border border-white/10 rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:border-brand-500"
              placeholder="0.00" 
              value={newItem.estimated}
              onChange={(e) => setNewItem({ ...newItem, estimated: e.target.value })}
            />
          </div>
        </div>
        <Button onClick={addItem} className="w-full mt-4">Add to Budget</Button>
      </Card>

      <Card className="overflow-hidden p-0">
        <table className="w-full text-left">
          <thead className="bg-white/5 text-slate-400 text-sm uppercase tracking-wider">
            <tr>
              <th className="px-6 py-4 font-bold">Category</th>
              <th className="px-6 py-4 font-bold">Item</th>
              <th className="px-6 py-4 font-bold">Estimated</th>
              <th className="px-6 py-4 font-bold">Actual</th>
              <th className="px-6 py-4 font-bold text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {items.map(item => (
              <tr key={item.id} className="hover:bg-white/5 transition-colors">
                <td className="px-6 py-4 text-sm text-brand-400">{item.category}</td>
                <td className="px-6 py-4 font-medium">{item.name}</td>
                <td className="px-6 py-4">${item.estimated.toLocaleString()}</td>
                <td className="px-6 py-4">
                  <input 
                    type="number"
                    className="w-24 bg-slate-800/50 border border-white/10 rounded-lg px-2 py-1 focus:outline-none focus:border-brand-500"
                    value={item.actual || ''}
                    onChange={(e) => updateActual(item.id, e.target.value)}
                  />
                </td>
                <td className="px-6 py-4 text-right">
                  <button onClick={() => removeItem(item.id)} className="text-slate-600 hover:text-red-500 p-2">
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-slate-500 italic">
                  No items added yet. Start planning your budget above!
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </Card>
    </div>
  )
}
