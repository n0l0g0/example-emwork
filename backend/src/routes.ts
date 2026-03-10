import { Router } from 'express';
import { pool } from './db';
import { Transaction, TransactionType } from './types';

const router = Router();

function validateTransaction(body: any): { valid: boolean; message?: string } {
  const { type, title, amount, spent_date } = body;
  if (type !== 'income' && type !== 'expense') {
    return { valid: false, message: 'type must be income or expense' };
  }
  if (!title || typeof title !== 'string') {
    return { valid: false, message: 'title is required' };
  }
  const numAmount = Number(amount);
  if (Number.isNaN(numAmount) || numAmount <= 0) {
    return { valid: false, message: 'amount must be positive number' };
  }
  if (!spent_date || !/^\d{4}-\d{2}-\d{2}$/.test(spent_date)) {
    return { valid: false, message: 'spent_date must be YYYY-MM-DD' };
  }
  return { valid: true };
}

router.post('/transactions', async (req, res) => {
  const check = validateTransaction(req.body);
  if (!check.valid) {
    return res.status(400).json({ error: check.message });
  }

  const { type, title, amount, spent_date } = req.body as Transaction;

  try {
    const [result] = await pool.query(
      'INSERT INTO transactions (type, title, amount, spent_date) VALUES (?, ?, ?, ?)',
      [type, title, amount, spent_date]
    );
    const insertId = (result as any).insertId as number;
    const [rows] = await pool.query('SELECT * FROM transactions WHERE id = ?', [insertId]);
    const created = (rows as any[])[0];
    return res.status(201).json(created);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'internal error' });
  }
});

router.get('/transactions', async (req, res) => {
  const month = (req.query.month as string) || '';
  if (!/^\d{4}-\d{2}$/.test(month)) {
    return res.status(400).json({ error: 'month query param must be YYYY-MM' });
  }
  const [year, m] = month.split('-');
  try {
    const [rows] = await pool.query(
      `SELECT 
         id,
         type,
         title,
         amount,
         DATE_FORMAT(spent_date, '%Y-%m-%d') AS spent_date,
         created_at,
         updated_at
       FROM transactions
       WHERE YEAR(spent_date) = ? AND MONTH(spent_date) = ?
       ORDER BY spent_date, id`,
      [Number(year), Number(m)]
    );
    return res.json(rows);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'internal error' });
  }
});

router.put('/transactions/:id', async (req, res) => {
  const id = Number(req.params.id);
  if (!id) {
    return res.status(400).json({ error: 'invalid id' });
  }
  const check = validateTransaction(req.body);
  if (!check.valid) {
    return res.status(400).json({ error: check.message });
  }

  const { type, title, amount, spent_date } = req.body as Transaction;

  try {
    const [result] = await pool.query(
      'UPDATE transactions SET type = ?, title = ?, amount = ?, spent_date = ? WHERE id = ?',
      [type, title, amount, spent_date, id]
    );
    const info = result as any;
    if (info.affectedRows === 0) {
      return res.status(404).json({ error: 'not found' });
    }
    const [rows] = await pool.query('SELECT * FROM transactions WHERE id = ?', [id]);
    const updated = (rows as any[])[0];
    return res.json(updated);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'internal error' });
  }
});

router.delete('/transactions/:id', async (req, res) => {
  const id = Number(req.params.id);
  if (!id) {
    return res.status(400).json({ error: 'invalid id' });
  }
  try {
    const [result] = await pool.query('DELETE FROM transactions WHERE id = ?', [id]);
    const info = result as any;
    if (info.affectedRows === 0) {
      return res.status(404).json({ error: 'not found' });
    }
    return res.status(204).send();
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'internal error' });
  }
});

router.get('/reports/summary', async (req, res) => {
  const month = (req.query.month as string) || '';
  if (!/^\d{4}-\d{2}$/.test(month)) {
    return res.status(400).json({ error: 'month query param must be YYYY-MM' });
  }
  const [year, m] = month.split('-');
  try {
    const [rows] = await pool.query(
      `SELECT 
        SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END) AS total_income,
        SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END) AS total_expense
       FROM transactions
       WHERE YEAR(spent_date) = ? AND MONTH(spent_date) = ?`,
      [Number(year), Number(m)]
    );
    const row = (rows as any[])[0] || {};
    const total_income = Number(row.total_income || 0);
    const total_expense = Number(row.total_expense || 0);
    const balance = total_income - total_expense;
    return res.json({ total_income, total_expense, balance });
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error(err);
    return res.status(500).json({ error: 'internal error' });
  }
});

export default router;

