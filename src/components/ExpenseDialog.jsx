import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import ExpenseForm from './ExpenseForm.jsx';

export default function ExpenseDialog({ onAdd, onClose, currency }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current.open) ref.current.showModal();
    ref.current.querySelector('#amount').focus();
  }, []);

  // Closing the native dialog fires onClose and returns focus to the opener.
  const close = () => ref.current.close();

  return (
    <dialog ref={ref} className="dialog" aria-labelledby="dialog-title" onClose={onClose}>
      <div className="panel-head">
        <h2 id="dialog-title">Add an expense</h2>
        <button type="button" className="icon-button" aria-label="Close" onClick={close}>
          <X size={22} aria-hidden="true" />
        </button>
      </div>
      <ExpenseForm
        currency={currency}
        onAdd={(expense) => {
          onAdd(expense);
          close();
        }}
      />
    </dialog>
  );
}
