export interface ChecklistItem {
  id: string;
  task: string;
  completed: boolean;
  category?: string;
  dueDate?: string;
}

export const calculateProgress = (items: ChecklistItem[]) => {
  if (items.length === 0) return 0;
  const completedCount = items.filter(item => item.completed).length;
  return Math.round((completedCount / items.length) * 100);
};

export const filterByStatus = (items: ChecklistItem[], status: 'all' | 'pending' | 'completed') => {
  if (status === 'pending') return items.filter(i => !i.completed);
  if (status === 'completed') return items.filter(i => i.completed);
  return items;
};
