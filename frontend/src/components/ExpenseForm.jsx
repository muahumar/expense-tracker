import { useState } from 'react';

const EMPTY = { title: '', amount: '', category: 'Food', date: '', type: 'Expense' };

export default function ExpenseForm({ expense, onSave, onCancel }) {
  const [form, setForm] = useState(expense ?? EMPTY);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    const found = {};
    if (!form.title.trim()) found.title = 'Title is required';
    if (!(Number(form.amount) >= 0.01)) found.amount = 'Amount must be greater than 0';
    if (!form.date) found.date = 'Enter a valid date';
    setErrors(found);
    if (Object.keys(found).length) return;

    setSaving(true);
    const ok = await onSave({ ...form, amount: Number(form.amount) });
    setSaving(false);
    if (ok && !expense) setForm(EMPTY);
  }

  return (
    <form className="card" onSubmit={submit} noValidate>
      <h2>{expense ? 'Edit record' : 'Add record'}</h2>
      <input name="title" placeholder="Title" value={form.title} onChange={change} />
      {errors.title && <small className="error">{errors.title}</small>}
      <input type="number" name="amount" placeholder="Amount" min="0.01" step="0.01" value={form.amount} onChange={change} />
      {errors.amount && <small className="error">{errors.amount}</small>}
      <div className="row">
        <select name="category" value={form.category} onChange={change}>
          <option>Food</option>
          <option>Travel</option>
          <option>Bills</option>
          <option>Other</option>
        </select>
        <select name="type" value={form.type} onChange={change}>
          <option>Expense</option>
          <option>Income</option>
        </select>
        <input type="date" name="date" value={form.date} onChange={change} />
      </div>
      {errors.date && <small className="error">{errors.date}</small>}
      <div className="row">
        <button disabled={saving}>{saving ? 'Saving…' : expense ? 'Update' : 'Add'}</button>
        {expense && <button type="button" className="secondary" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
