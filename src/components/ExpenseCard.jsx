import { Trash2 } from 'lucide-react';
import CategoryIcon from './CategoryIcon.jsx';
import { getCategory } from '../data/categories.js';
import { formatDay, formatMoney } from '../utils/format.js';

export default function ExpenseCard({ expense, currency, onDelete, showDate }) {
  return (
    <li className="expense-card">
      <CategoryIcon id={expense.category} />
      <div className="expense-body">
        <div className="expense-text">
          <strong>{expense.description}</strong>
          <span>{getCategory(expense.category).label}</span>{' '}
          {showDate && <time dateTime={expense.date}>{formatDay(expense.date)}</time>}
        </div>
        <span className="money">{formatMoney(expense.cents, currency)}</span>
      </div>
      <button
        type="button"
        className="icon-button delete"
        aria-label={`Delete ${expense.description}`}
        onClick={() => onDelete(expense)}
      >
        <Trash2 size={18} aria-hidden="true" />
      </button>
    </li>
  );
}
