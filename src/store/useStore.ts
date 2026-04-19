import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface SavedEvent {
  id: string
  name: string
  occasion: string
  date?: string
  invitationData?: any
  checklistData?: any
  budgetData?: any
  lastModified: number
}

interface AppState {
  savedEvents: SavedEvent[]
  currentEventId: string | null
  
  // Actions
  addEvent: (event: Omit<SavedEvent, 'id' | 'lastModified'>) => string
  updateEvent: (id: string, data: Partial<SavedEvent>) => void
  deleteEvent: (id: string) => void
  setCurrentEvent: (id: string | null) => void
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      savedEvents: [],
      currentEventId: null,

      addEvent: (event) => {
        const id = crypto.randomUUID()
        set((state) => ({
          savedEvents: [
            ...state.savedEvents,
            { ...event, id, lastModified: Date.now() }
          ],
          currentEventId: id
        }))
        return id
      },

      updateEvent: (id, data) => {
        set((state) => ({
          savedEvents: state.savedEvents.map((e) =>
            e.id === id ? { ...e, ...data, lastModified: Date.now() } : e
          )
        }))
      },

      deleteEvent: (id) => {
        set((state) => ({
          savedEvents: state.savedEvents.filter((e) => e.id !== id),
          currentEventId: state.currentEventId === id ? null : state.currentEventId
        }))
      },

      setCurrentEvent: (id) => set({ currentEventId: id }),
    }),
    {
      name: 'event-hub-storage',
    }
  )
)
