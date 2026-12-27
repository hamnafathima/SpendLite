import CategoryIcon from './CategoryIcon.jsx';
import { getCategory } from '../data/categories.js';
import { sumCents, totalsByCategory } from '../utils/expenses.js';
import { formatMoney } from '../utils/format.js';

const formatShare = (share) => (share < 0.01 ? 'under 1%' : `${Math.round(share * 100)}%`);

// Categories ranked by spending. Each bar is that category's share of the total.
export default function CategoryBreakdown({ expenses, currency, limit }) {
  const total = sumCents(expenses);

  return (
    <ul className="breakdown">
      {totalsByCategory(expenses).slice(0, limit).map(({ id, cents }) => (
        <li key={id}>
          <CategoryIcon id={id} />
          <div>
            <div className="breakdown-row">
              <strong>{getCategory(id).label}</strong>
              <span className="money">{formatMoney(cents, currency)}</span>
            </div>
            <div className="breakdown-row">
              <span className="bar" aria-hidden="true">
                <span style={{ width: `${(cents / total) * 100}%` }} />
              </span>
              <span className="share">{formatShare(cents / total)}</span>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
