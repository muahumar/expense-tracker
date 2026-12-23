import { useEffect, useState } from 'react';
import * as api from './api.js';
import Header from './components/Header.jsx';
import Summary from './components/Summary.jsx';
import ExpenseForm from './components/ExpenseForm.jsx';
import FilterBar from './components/FilterBar.jsx';
import ExpenseList from './components/ExpenseList.jsx';

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState(null);

  async function load() {
    try {
      setExpenses(await api.getExpenses());
      setError('');
    } catch {
      setError('Could not load records. Check your connection and try again.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  // runs an API call, then reloads the list; returns true on success
  async function run(action) {
    try {
      await action();
      await load();
      return true;
    } catch (err) {
      setError(`Something went wrong: ${err.message}`);
      return false;
    }
  }

  async function handleSave(expense) {
    const ok = await run(() => (editing ? api.updateExpense(editing.id, expense) : api.createExpense(expense)));
    if (ok) setEditing(null);
    return ok;
  }

  function handleDelete(expense) {
    if (!window.confirm(`Delete "${expense.title}"?`)) return;
    if (editing?.id === expense.id) setEditing(null);
    run(() => api.deleteExpense(expense.id));
  }

  const visible = expenses.filter(
    (e) => (category === 'All' || e.category === category) && e.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="container">
      <Header />
      <Summary expenses={expenses} />
      <ExpenseForm key={editing?.id ?? 'new'} expense={editing} onSave={handleSave} onCancel={() => setEditing(null)} />
      <FilterBar category={category} onCategory={setCategory} search={search} onSearch={setSearch} />
      {error && <p className="error banner">{error}</p>}
      {loading ? (
        <p>Loading…</p>
      ) : error && expenses.length === 0 ? null : (
        <ExpenseList expenses={visible} onEdit={setEditing} onDelete={handleDelete} />
      )}
    </main>
  );
}
