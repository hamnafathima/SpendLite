import { useState } from 'react';
import CategoryBreakdown from '../components/CategoryBreakdown.jsx';
import EmptyState from '../components/EmptyState.jsx';
import { monthOf, monthsIn, sumCents } from '../utils/expenses.js';
import { formatMoney, formatMonth } from '../utils/format.js';

export default function CategoriesPage({ expenses, currency, onAdd }) {
  const months = monthsIn(expenses);
  const [month, setMonth] = useState(months[0] ?? 'all');

  if (expenses.length === 0) return <EmptyState onAdd={onAdd} />;

  const activeMonth = months.includes(month) ? month : 'all';
  const visible = expenses.filter(
    (expense) => activeMonth === 'all' || monthOf(expense) === activeMonth,
  );

  return (
    <>
      <div className="filters">
        <select
          aria-label="Month"
          value={activeMonth}
          onChange={(e) => setMonth(e.target.value)}
        >
          {months.map((value) => (
            <option key={value} value={value}>{formatMonth(value)}</option>
          ))}
          <option value="all">All months</option>
        </select>
        <p className="filters-total">
          Total <strong className="money">{formatMoney(sumCents(visible), currency)}</strong>
        </p>
      </div>
      <section className="panel" aria-label="Spending by category">
        <CategoryBreakdown expenses={visible} currency={currency} />
      </section>
    </>
  );
}
