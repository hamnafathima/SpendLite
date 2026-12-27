import { useRef, useState } from 'react';
import { Check } from 'lucide-react';
import CategoryIcon from './CategoryIcon.jsx';
import { CATEGORIES } from '../data/categories.js';
import { todayISO } from '../utils/format.js';

const MAX_AMOUNT = 1_000_000_000;
const MIN_DATE = '2000-01-01';

function validate({ amount, description, date }) {
  const errors = {};
  const value = Number(amount);
  if (!amount || !(value >= 0.01)) {
    errors.amount = 'Enter an amount of at least 0.01.';
  } else if (!/^\d*(\.\d{0,2})?$/.test(amount)) {
    errors.amount = 'Use a number with up to 2 decimal places.';
  } else if (value > MAX_AMOUNT) {
    errors.amount = 'That amount is too large.';
  }
  if (!description.trim()) errors.description = 'Say what you spent it on.';
  if (!date) errors.date = 'Choose a date.';
  else if (date > todayISO()) errors.date = 'The date can’t be in the future.';
  else if (date < MIN_DATE) errors.date = 'Check the year.';
  return errors;
}

export default function ExpenseForm({ onAdd, currency }) {
  const [form, setForm] = useState(() => ({
    amount: '',
    description: '',
    category: CATEGORIES[0].id,
    date: todayISO(),
  }));
  const [errors, setErrors] = useState({});
  const formRef = useRef(null);

  const handleChange = ({ target: { name, value } }) => {
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const found = validate(form);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      formRef.current.elements[firstInvalid].focus();
      return;
    }

    onAdd({
      cents: Math.round(Number(form.amount) * 100),
      description: form.description.trim(),
      category: form.category,
      date: form.date,
    });
  };

  const fieldProps = (name) => ({
    id: name,
    name,
    value: form[name],
    onChange: handleChange,
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  });

  const errorFor = (name) =>
    errors[name] && (
      <p className="field-error" id={`${name}-error`}>{errors[name]}</p>
    );

  return (
    <form ref={formRef} className="expense-form" onSubmit={handleSubmit} noValidate>
      <div className="field field-amount">
        <label htmlFor="amount">Amount ({currency})</label>
        <input
          {...fieldProps('amount')}
          type="number"
          inputMode="decimal"
          min="0.01"
          step="0.01"
          placeholder="0.00"
          // Otherwise scrolling with the mouse wheel changes the amount.
          onWheel={(event) => event.currentTarget.blur()}
        />
        {errorFor('amount')}
      </div>
      <div className="field">
        <label htmlFor="description">Description</label>
        <input
          {...fieldProps('description')}
          type="text"
          maxLength={80}
          autoComplete="off"
          placeholder="Coffee, bus fare, rent"
        />
        {errorFor('description')}
      </div>
      <fieldset className="category-picker">
        <legend>Category</legend>
        {CATEGORIES.map(({ id, label }) => (
          <label key={id}>
            <input
              type="radio"
              name="category"
              value={id}
              checked={form.category === id}
              onChange={handleChange}
            />
            <CategoryIcon id={id} />
            {label}
          </label>
        ))}
      </fieldset>
      <div className="field">
        <label htmlFor="date">Date</label>
        <input {...fieldProps('date')} type="date" min={MIN_DATE} max={todayISO()} />
        {errorFor('date')}
      </div>
      <button className="button" type="submit">
        <Check size={20} aria-hidden="true" /> Save expense
      </button>
    </form>
  );
}
