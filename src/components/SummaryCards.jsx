import { CalendarDays, Sun, Wallet } from 'lucide-react';
import { sumCents } from '../utils/expenses.js';
import { formatMoney, formatMonth } from '../utils/format.js';

export default function SummaryCards({ expenses, thisMonth, today, currency }) {
  const cards = [
    { label: `Spent in ${formatMonth(today.slice(0, 7))}`, Icon: CalendarDays, list: thisMonth },
    { label: 'Today', Icon: Sun, list: expenses.filter(({ date }) => date === today) },
    { label: 'All time', Icon: Wallet, list: expenses },
  ];

  return (
    <dl className="summary" aria-label="Total expenses">
      {cards.map(({ label, Icon, list }) => (
        <div className="summary-card" key={label}>
          <dt><Icon size={18} aria-hidden="true" /> {label}</dt>
          <dd className="summary-amount">{formatMoney(sumCents(list), currency)}</dd>
          <dd className="summary-count">
            {list.length} {list.length === 1 ? 'expense' : 'expenses'}
          </dd>
        </div>
      ))}
    </dl>
  );
}
