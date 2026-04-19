export interface BudgetItem {
  id: string;
  category: string;
  name: string;
  estimated: number;
  actual: number;
}

export const computeBudgetTotals = (items: BudgetItem[]) => {
  const totalEstimated = items.reduce((sum, item) => sum + (Number(item.estimated) || 0), 0);
  const totalActual = items.reduce((sum, item) => sum + (Number(item.actual) || 0), 0);
  const difference = totalEstimated - totalActual;

  const byCategory = items.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = { estimated: 0, actual: 0 };
    acc[item.category].estimated += Number(item.estimated) || 0;
    acc[item.category].actual += Number(item.actual) || 0;
    return acc;
  }, {} as Record<string, { estimated: number; actual: number }>);

  return {
    totalEstimated,
    totalActual,
    difference,
    byCategory
  };
};
