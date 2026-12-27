import { ArrowRight } from 'lucide-react';
import CategoryBreakdown from '../components/CategoryBreakdown.jsx';
import EmptyState from '../components/EmptyState.jsx';
import ExpenseCard from '../components/ExpenseCard.jsx';
import SummaryCards from '../components/SummaryCards.jsx';
import WeekChart from '../components/WeekChart.jsx';
import { monthOf, sortNewestFirst } from '../utils/expenses.js';

export default function DashboardPage({ expenses, today, currency, onAdd, onDelete }) {
  const thisMonth = expenses.filter(
    (expense) => monthOf(expense) === today.slice(0, 7),
  );

  return (
    <>
      <SummaryCards
        expenses={expenses}
        thisMonth={thisMonth}
        today={today}
        currency={currency}
      />

      {expenses.length === 0 ? (
        <EmptyState onAdd={onAdd} />
      ) : (
        <div className="overview-grid">
          <section className="recent">
            <div className="panel-head">
              <h2>Recent expenses</h2>
              <a className="text-link" href="#/expenses">
                View all <ArrowRight size={17} aria-hidden="true" />
              </a>
            </div>
            <ul className="expense-list">
              {sortNewestFirst(expenses).slice(0, 6).map((expense) => (
                <ExpenseCard
                  key={expense.id}
                  expense={expense}
                  currency={currency}
                  onDelete={onDelete}
                  showDate
                />
              ))}
            </ul>
          </section>

          <div className="overview-side">
            <WeekChart expenses={expenses} currency={currency} />
            <section className="panel">
              <div className="panel-head">
                <h2>Top categories this month</h2>
              </div>
              {thisMonth.length === 0 ? (
                <p className="muted">Nothing spent yet this month.</p>
              ) : (
                <CategoryBreakdown expenses={thisMonth} currency={currency} limit={4} />
              )}
            </section>
          </div>
        </div>
      )}
    </>
  );
}
