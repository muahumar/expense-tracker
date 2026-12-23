import { Router } from 'express';
import { supabase } from '../supabase.js';
import { validateExpense } from '../validate.js';

const router = Router();

const toExpense = ({ created_at, amount, ...row }) => ({ ...row, amount: Number(amount), createdAt: created_at });
const notFound = (res) => res.status(404).json({ message: 'Expense not found' });

// wraps every handler in try/catch so unexpected errors return 500
const safe = (handler) => async (req, res) => {
  try {
    await handler(req, res);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error, please try again' });
  }
};

router.param('id', (req, res, next, id) => (/^\d{1,15}$/.test(id) ? next() : notFound(res)));

router.get('/', safe(async (req, res) => {
  const { data, error } = await supabase.from('expenses').select('*').order('date', { ascending: false });
  if (error) throw error;
  res.status(200).json(data.map(toExpense));
}));

router.get('/:id', safe(async (req, res) => {
  const { data, error } = await supabase.from('expenses').select('*').eq('id', req.params.id).maybeSingle();
  if (error) throw error;
  if (!data) return notFound(res);
  res.status(200).json(toExpense(data));
}));

router.post('/', safe(async (req, res) => {
  const { data: fields, error: invalid } = validateExpense(req.body);
  if (invalid) return res.status(400).json({ message: invalid });

  const { data, error } = await supabase.from('expenses').insert(fields).select().single();
  if (error) throw error;
  res.status(201).json(toExpense(data));
}));

const update = (partial) => safe(async (req, res) => {
  const { data: fields, error: invalid } = validateExpense(req.body, partial);
  if (invalid) return res.status(400).json({ message: invalid });

  const { data, error } = await supabase.from('expenses').update(fields).eq('id', req.params.id).select().maybeSingle();
  if (error) throw error;
  if (!data) return notFound(res);
  res.status(200).json(toExpense(data));
});

router.put('/:id', update(false));
router.patch('/:id', update(true));

router.delete('/:id', safe(async (req, res) => {
  const { data, error } = await supabase.from('expenses').delete().eq('id', req.params.id).select().maybeSingle();
  if (error) throw error;
  if (!data) return notFound(res);
  res.status(200).json({ message: 'Expense deleted' });
}));

export default router;
