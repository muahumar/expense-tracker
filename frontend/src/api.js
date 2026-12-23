const BASE = `${(import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/$/, '')}/api/expenses`;

async function request(path = '', method = 'GET', body) {
  const res = await fetch(BASE + path, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}

export const getExpenses = () => request();
export const createExpense = (expense) => request('', 'POST', expense);
export const updateExpense = (id, expense) => request(`/${id}`, 'PUT', expense);
export const deleteExpense = (id) => request(`/${id}`, 'DELETE');
