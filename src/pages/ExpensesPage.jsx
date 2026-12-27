import { useState } from 'react';
import EmptyState from '../components/EmptyState.jsx';
import ExpenseCard from '../components/ExpenseCard.jsx';
import { CATEGORIES, getCategory } from '../data/categories.js';
import { monthOf, monthsIn, sortNewestFirst, sumCents } from '../utils/expenses.js';
import { formatDay, formatMoney, formatMonth } from '../utils/format.js';

export default function ExpensesPage({ expenses, currency, onAdd, onDelete }) {
  const [month, setMonth] = useState('all');
  const [category, setCategory] = useState('all');

  if (expenses.length === 0) return <EmptyState onAdd={onAdd} />;

  const months = monthsIn(expenses);
  // If the last expense of the chosen month is deleted, show all months.
  const activeMonth = months.includes(month) ? month : 'all';
  const visible = sortNewestFirst(expenses).filter(
    (expense) =>
      (activeMonth === 'all' || monthOf(expense) === activeMonth) &&
      (category === 'all' || getCategory(expense.category).id === category),
  );
  const days = [...new Set(visible.map((expense) => expense.date))];

  return (
    <>
      <div className="filters">
        <select
          aria-label="Filter by month"
          value={activeMonth}
          onChange={(e) => setMonth(e.target.value)}
        >
          <option value="all">All months</option>
          {months.map((value) => (
            <option key={value} value={value}>{formatMonth(value)}</option>
          ))}
        </select>
        <select
          aria-label="Filter by category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="all">All categories</option>
          {CATEGORIES.map(({ id, label }) => (
            <option key={id} value={id}>{label}</option>
          ))}
        </select>
        <p className="filters-total">
          Total shown <strong className="money">{formatMoney(sumCents(visible), currency)}</strong>
        </p>
      </div>

      {visible.length === 0 && (
        <p className="panel muted">No expenses match these filters.</p>
      )}

      {days.map((day) => {
        const items = visible.filter((expense) => expense.date === day);
        return (
          <section className="day" key={day}>
            <div className="day-head">
              <h2>{formatDay(day)}</h2>
              <span className="money">{formatMoney(sumCents(items), currency)}</span>
            </div>
            <ul className="expense-list">
              {items.map((expense) => (
                <ExpenseCard
                  key={expense.id}
                  expense={expense}
                  currency={currency}
                  onDelete={onDelete}
                />
              ))}
            </ul>
          </section>
        );
      })}
    </>
  );
}
