const CATEGORIES = ['Food', 'Travel', 'Bills', 'Other'];
const TYPES = ['Income', 'Expense'];

function isValidDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

// partial = true is used by PATCH: only the fields that were sent are checked
export function validateExpense(body = {}, partial = false) {
  const data = {};
  const sent = (key) => !partial || body[key] !== undefined;

  if (sent('title')) {
    if (typeof body.title !== 'string' || !body.title.trim()) return { error: 'Title is required' };
    data.title = body.title.trim();
  }
  if (sent('amount')) {
    // only accept a number or numeric text (Number(true) would give 1)
    const amount = ['number', 'string'].includes(typeof body.amount) ? Number(body.amount) : NaN;
    if (!Number.isFinite(amount) || amount < 0.01 || amount > 1e9) {
      return { error: 'Amount must be a number from 0.01 to 1,000,000,000' };
    }
    data.amount = amount;
  }
  if (sent('category')) {
    if (!CATEGORIES.includes(body.category)) return { error: 'Category must be Food, Travel, Bills or Other' };
    data.category = body.category;
  }
  if (sent('date')) {
    if (!isValidDate(body.date)) return { error: 'A valid date (YYYY-MM-DD) is required' };
    data.date = body.date;
  }
  if (sent('type')) {
    if (!TYPES.includes(body.type)) return { error: 'Type must be Income or Expense' };
    data.type = body.type;
  }
  if (Object.keys(data).length === 0) return { error: 'No fields to update' };
  return { data };
}
