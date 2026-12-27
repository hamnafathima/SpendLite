import { useState } from 'react';
import { ChartPie, Info, LayoutDashboard, Plus, ReceiptText } from 'lucide-react';
import Brand from './Brand.jsx';
import ExpenseDialog from './ExpenseDialog.jsx';
import DashboardPage from '../pages/DashboardPage.jsx';
import ExpensesPage from '../pages/ExpensesPage.jsx';
import CategoriesPage from '../pages/CategoriesPage.jsx';
import { useExpenses } from '../hooks/useExpenses.js';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { useToday } from '../hooks/useToday.js';
import { CURRENCIES } from '../utils/format.js';

const PAGES = {
  dashboard: { label: 'Overview', Icon: LayoutDashboard, Page: DashboardPage },
  expenses: { label: 'Expenses', Icon: ReceiptText, Page: ExpensesPage },
  categories: { label: 'Categories', Icon: ChartPie, Page: CategoriesPage },
};

const cleanCurrency = (saved) => (CURRENCIES.includes(saved) ? saved : 'USD');

export default function AppLayout({ route }) {
  const { expenses, saved, notice, addExpense, deleteExpense, undoDelete } = useExpenses();
  const [currency, setCurrency] = useLocalStorage('spendlite.currency', cleanCurrency);
  const today = useToday();
  const [adding, setAdding] = useState(false);
  const { label: title, Page } = PAGES[route];
  const openForm = () => setAdding(true);

  return (
    <div className="app">
      {/* A sidebar on wide screens. On phones it splits into a top bar and a tab bar. */}
      <aside className="sidebar">
        <Brand />
        <div className="tabs">
          <button type="button" className="button button-accent add-button" onClick={openForm}>
            <Plus size={20} aria-hidden="true" /> <span>Add expense</span>
          </button>
          <nav aria-label="Main">
            {Object.entries(PAGES).map(([name, { label, Icon }]) => (
              <a
                key={name}
                href={`#/${name}`}
                aria-current={name === route ? 'page' : undefined}
              >
                <Icon size={21} aria-hidden="true" /> {label}
              </a>
            ))}
          </nav>
        </div>
        <a className="about-link" href="#/">
          <Info size={18} aria-hidden="true" /> About SpendLite
        </a>
      </aside>

      <main className="app-main">
        <div className="page-head">
          <h1>{title}</h1>
          <label className="currency">
            <span>Currency</span>
            <select value={currency} onChange={(e) => setCurrency(() => e.target.value)}>
              {CURRENCIES.map((code) => (
                <option key={code}>{code}</option>
              ))}
            </select>
          </label>
        </div>

        {!saved && (
          <p className="warning" role="alert">
            Your browser blocked saving, so changes will be lost when you close
            this page. Check that site storage is allowed and not full.
          </p>
        )}

        <Page
          expenses={expenses}
          today={today}
          currency={currency}
          onAdd={openForm}
          onDelete={deleteExpense}
        />
      </main>

      {adding && (
        <ExpenseDialog
          currency={currency}
          onAdd={addExpense}
          onClose={() => setAdding(false)}
        />
      )}

      <div className="toast-region" role="status">
        {notice && (
          <div className="toast">
            <span>{notice.text}</span>
            {notice.deleted && <button type="button" onClick={undoDelete}>Undo</button>}
          </div>
        )}
      </div>
    </div>
  );
}
