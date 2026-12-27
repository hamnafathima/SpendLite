# SpendLite

A simple personal expense tracker built with React, Vite and plain CSS.
Icons are from [Lucide](https://lucide.dev).

## Run it

Requires Node.js 18, 20, or 22 and later.

```bash
npm install
npm run dev
```

Open the address shown in the terminal, usually http://localhost:5173.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Creates the production build in `dist/` |
| `npm run preview` | Serves the production build locally |

## Structure

```
src/
  pages/        LandingPage, DashboardPage (Overview), ExpensesPage, CategoriesPage
  components/   AppLayout (navigation), ExpenseDialog, ExpenseForm, ExpenseCard,
                SummaryCards, WeekChart, CategoryBreakdown and smaller pieces
  hooks/        useExpenses, useLocalStorage, useHashRoute, useToday
  data/         categories.js (edit category names, icons and colours here)
  utils/        money and date formatting, expense calculations
  styles/       base.css (colours, buttons), landing.css, app.css
```

## Data

Expenses are saved in the browser's `localStorage`. There is no server or
account, so data does not sync between devices, and clearing browser data
erases it. Changing the currency changes the symbol only; it does not convert
amounts.
