import { ArrowRight, ChartPie, Search, ShieldCheck, Wallet, Zap } from 'lucide-react';
import CategoryIcon from '../components/CategoryIcon.jsx';
import Header from '../components/Header.jsx';
import { formatMoney } from '../utils/format.js';
import { sumCents } from '../utils/expenses.js';

const SAMPLE = [
  { category: 'groceries', description: 'Weekly groceries', cents: 4820 },
  { category: 'transport', description: 'Bus pass', cents: 2500 },
  { category: 'food', description: 'Lunch with Sam', cents: 1675 },
  { category: 'entertainment', description: 'Cinema ticket', cents: 1200 },
];

const FEATURES = [
  {
    Icon: Zap,
    title: 'Add an expense in seconds',
    text: 'Enter an amount, a short note and a category. The date is already set to today.',
  },
  {
    Icon: ChartPie,
    title: 'See where it goes',
    text: 'Nine everyday categories, ranked by how much you spent on each one this month.',
  },
  {
    Icon: Wallet,
    title: 'Know your total',
    text: 'This month, today and all time, updated the moment you add something.',
  },
  {
    Icon: Search,
    title: 'Look anything up',
    text: 'Filter your history by month or category, and remove mistakes with an undo.',
  },
];

export default function LandingPage() {
  return (
    <>
      <Header />
      <main>
        <section className="hero">
          <div className="container hero-inner">
            <div>
              <h1>Know what you spent today.</h1>
              <p className="lead">
                SpendLite is a simple tracker for daily expenses. Write down what
                you spend and see your totals straight away.
              </p>
              <a className="button button-accent" href="#/dashboard">
                Start tracking <ArrowRight size={20} aria-hidden="true" />
              </a>
              <p className="hint">Free to use, with no account needed.</p>
            </div>

            <figure className="receipt">
              <figcaption>Example day</figcaption>
              <ul>
                {SAMPLE.map((item) => (
                  <li key={item.description}>
                    <CategoryIcon id={item.category} />
                    <span>{item.description}</span>
                    <span className="money">{formatMoney(item.cents, 'USD')}</span>
                  </li>
                ))}
              </ul>
              <p className="receipt-total">
                <span>Total</span>
                <span className="money">{formatMoney(sumCents(SAMPLE), 'USD')}</span>
              </p>
            </figure>
          </div>
        </section>

        <section className="features" id="features">
          <div className="container">
            <h2>Everything you need, nothing to set up</h2>
            <dl className="feature-list">
              {FEATURES.map(({ Icon, title, text }) => (
                <div key={title}>
                  <dt><Icon size={24} aria-hidden="true" /> {title}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="privacy container" id="privacy">
          <ShieldCheck size={56} strokeWidth={1.5} aria-hidden="true" />
          <div>
            <h2>Your expenses stay on your device</h2>
            <p>
              SpendLite saves everything in this browser and sends nothing to a
              server. That also means clearing your browser data erases your
              expenses, and they won’t appear on your other devices.
            </p>
          </div>
          <a className="button" href="#/dashboard">
            Open app <ArrowRight size={18} aria-hidden="true" />
          </a>
        </section>
      </main>
      <footer className="footer">
        <div className="container">SpendLite, a simple expense tracker</div>
      </footer>
    </>
  );
}
