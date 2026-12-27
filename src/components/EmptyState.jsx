import { Plus, ReceiptText } from 'lucide-react';

export default function EmptyState({ onAdd }) {
  return (
    <section className="panel empty-state">
      <ReceiptText size={36} strokeWidth={1.6} aria-hidden="true" />
      <h2>No expenses yet</h2>
      <p>Add the first thing you spent money on today.</p>
      <button type="button" className="button" onClick={onAdd}>
        <Plus size={20} aria-hidden="true" /> Add your first expense
      </button>
    </section>
  );
}
