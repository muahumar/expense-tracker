import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import expenses from './routes/expenses.js';

const app = express();

app.use(cors({ origin: [process.env.CLIENT_URL, 'http://localhost:5173'].filter(Boolean) }));
app.use(express.json());

app.get('/', (req, res) => res.json({ message: 'Expense Tracker API is running' }));
app.use('/api/expenses', expenses);

app.use((req, res) => res.status(404).json({ message: 'Route not found' }));
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') return res.status(400).json({ message: 'Invalid JSON body' });
  console.error(err);
  res.status(500).json({ message: 'Server error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`API running on port ${PORT}`));
