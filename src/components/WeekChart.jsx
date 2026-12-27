import { sumCents } from '../utils/expenses.js';
import { formatDay, formatMoney, formatWeekday, lastDays } from '../utils/format.js';

// Spending on each of the last 7 days. Hover, tap or focus a bar for its amount.
export default function WeekChart({ expenses, currency }) {
  const days = lastDays(7).map((date) => ({
    date,
    cents: sumCents(expenses.filter((expense) => expense.date === date)),
  }));
  const largest = Math.max(...days.map((day) => day.cents));
  const total = sumCents(days);

  return (
    <section className="panel">
      <div className="panel-head">
        <h2>Last 7 days</h2>
        <span className="money">{formatMoney(total, currency)}</span>
      </div>
      <ol className="week">
        {days.map(({ date, cents }) => (
          <li key={date} tabIndex={0}>
            <span className="week-tip">
              {formatDay(date)}<b className="money">{formatMoney(cents, currency)}</b>
            </span>
            <span className="week-plot" aria-hidden="true">
              <span style={{ height: largest ? `${(cents / largest) * 100}%` : 0 }} />
            </span>
            <span className="week-day" aria-hidden="true">{formatWeekday(date)}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
