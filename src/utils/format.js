export const CURRENCIES = ['USD', 'EUR', 'GBP', 'INR', 'AED', 'AUD', 'CAD'];

// Amounts are stored in cents so that totals never pick up rounding errors.
export const formatMoney = (cents, currency) =>
  new Intl.NumberFormat(currency === 'INR' ? 'en-IN' : 'en-US', {
    style: 'currency',
    currency,
  }).format(cents / 100);

const toISO = (date) =>
  [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-');

// Today's date in the user's own time zone, as YYYY-MM-DD.
export const todayISO = () => toISO(new Date());

const parseDay = (iso) => new Date(`${iso}T00:00:00`);

export const formatDate = (iso) =>
  parseDay(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

export const formatMonth = (month) =>
  parseDay(`${month}-01`).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

// The `count` days ending today, oldest first, as YYYY-MM-DD.
export function lastDays(count) {
  return Array.from({ length: count }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (count - 1 - index));
    return toISO(date);
  });
}

export const formatWeekday = (iso) =>
  parseDay(iso).toLocaleDateString('en-US', { weekday: 'short' });

// "Today", "Yesterday", or the full date.
export function formatDay(iso) {
  const [yesterday, today] = lastDays(2);
  if (iso === today) return 'Today';
  if (iso === yesterday) return 'Yesterday';
  return formatDate(iso);
}
