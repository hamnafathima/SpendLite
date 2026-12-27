import { useEffect, useState } from 'react';
import { useLocalStorage } from './useLocalStorage.js';
import { cleanExpenses } from '../utils/expenses.js';

const NOTICE_MS = 6000;

// The saved expenses, the actions on them, and the latest notice to show.
export function useExpenses() {
  const [expenses, setExpenses, saved] = useLocalStorage(
    'spendlite.expenses',
    cleanExpenses,
  );
  const [notice, setNotice] = useState(null);

  useEffect(() => {
    if (!notice) return undefined;
    const timer = setTimeout(() => setNotice(null), NOTICE_MS);
    return () => clearTimeout(timer);
  }, [notice]);

  const addExpense = (expense) => {
    const createdAt = Date.now();
    setExpenses((current) => [
      ...current,
      { ...expense, id: `${createdAt}-${Math.random()}`, createdAt },
    ]);
    setNotice({ text: `Added “${expense.description}”` });
  };

  const deleteExpense = (expense) => {
    setExpenses((current) => current.filter((item) => item.id !== expense.id));
    setNotice({ text: `Deleted “${expense.description}”`, deleted: expense });
  };

  const undoDelete = () => {
    const { deleted } = notice;
    setExpenses((current) =>
      current.some((item) => item.id === deleted.id) ? current : [...current, deleted],
    );
    setNotice(null);
  };

  return { expenses, saved, notice, addExpense, deleteExpense, undoDelete };
}
