import { getCategory } from '../data/categories.js';

const isExpense = (item) =>
  Boolean(item) &&
  typeof item.id === 'string' &&
  typeof item.description === 'string' &&
  typeof item.category === 'string' &&
  Number.isSafeInteger(item.cents) &&
  item.cents > 0 &&
  /^\d{4}-\d{2}-\d{2}$/.test(item.date) &&
  !Number.isNaN(Date.parse(item.date));

// Keeps every readable expense, so one damaged record can't lose the rest.
export const cleanExpenses = (saved) =>
  Array.isArray(saved) ? saved.filter(isExpense) : [];

export const monthOf = (expense) => expense.date.slice(0, 7);

export const sumCents = (expenses) =>
  expenses.reduce((total, expense) => total + expense.cents, 0);

// [{ id, cents }] with the largest category first.
export function totalsByCategory(expenses) {
  const totals = new Map();
  for (const { category, cents } of expenses) {
    // A category that no longer exists counts as "Other".
    const { id } = getCategory(category);
    totals.set(id, (totals.get(id) ?? 0) + cents);
  }
  return [...totals]
    .map(([id, cents]) => ({ id, cents }))
    .sort((a, b) => b.cents - a.cents);
}

// Newest date first; on the same day, most recently added first.
export const sortNewestFirst = (expenses) =>
  [...expenses].sort(
    (a, b) => b.date.localeCompare(a.date) || (b.createdAt || 0) - (a.createdAt || 0),
  );

// Months that have expenses, newest first, as YYYY-MM.
export const monthsIn = (expenses) =>
  [...new Set(expenses.map(monthOf))].sort().reverse();
