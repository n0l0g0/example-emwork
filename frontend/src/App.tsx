import React, { useEffect, useMemo, useState } from 'react';
import axios from 'axios';

type TransactionType = 'income' | 'expense';

interface Transaction {
  id: number;
  type: TransactionType;
  title: string;
  amount: number;
  spent_date: string;
  created_at: string;
  updated_at: string;
}

interface Summary {
  total_income: number;
  total_expense: number;
  balance: number;
}

const API_BASE = 'http://localhost:4000';

function formatMoney(value: number): string {
  return value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function formatDateEn(dateStr: string): string {
  if (!dateStr) return '';
  const [y, m, d] = dateStr.split('-');
  if (!y || !m || !d) return dateStr;
  return `${d}/${m}/${y}`;
}

function toBangkokDate(dateTimeStr: string): Date | null {
  if (!dateTimeStr) return null;
  const base = new Date(dateTimeStr);
  if (Number.isNaN(base.getTime())) return null;
  const bangkokMs = base.getTime() + 7 * 60 * 60 * 1000;
  return new Date(bangkokMs);
}

function formatTimeTh(dateTimeStr: string): string {
  const dt = toBangkokDate(dateTimeStr);
  if (!dt) return '';
  return dt.toLocaleTimeString('th-TH', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  });
}

function formatDateTimeTh(dateTimeStr: string): string {
  const dt = toBangkokDate(dateTimeStr);
  if (!dt) return '';
  const datePart = dt.toLocaleDateString('th-TH', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });
  const timePart = dt.toLocaleTimeString('th-TH', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  });
  return `${datePart} ${timePart}`;
}

const App: React.FC = () => {
  const [month, setMonth] = useState<string>('2026-01');
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [editing, setEditing] = useState<Transaction | null>(null);
  const [form, setForm] = useState({
    type: 'expense' as TransactionType,
    title: '',
    amount: '',
    spent_date: ''
  });

  const isEditing = useMemo(() => !!editing, [editing]);

  const loadData = async (targetMonth: string) => {
    setLoading(true);
    setError(null);
    try {
      const [txRes, sumRes] = await Promise.all([
        axios.get<Transaction[]>(`${API_BASE}/transactions`, { params: { month: targetMonth } }),
        axios.get<Summary>(`${API_BASE}/reports/summary`, { params: { month: targetMonth } })
      ]);
      setTransactions(txRes.data);
      setSummary(sumRes.data);
    } catch (e) {
      setError('โหลดข้อมูลไม่สำเร็จ');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData(month);
  }, [month]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setEditing(null);
    setForm({
      type: 'expense',
      title: '',
      amount: '',
      spent_date: ''
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const payload = {
      type: form.type,
      title: form.title,
      amount: Number(form.amount),
      spent_date: form.spent_date
    };
    try {
      if (isEditing && editing) {
        await axios.put(`${API_BASE}/transactions/${editing.id}`, payload);
      } else {
        await axios.post(`${API_BASE}/transactions`, payload);
      }
      resetForm();
      await loadData(month);
    } catch {
      setError('บันทึกข้อมูลไม่สำเร็จ');
    }
  };

  const handleEdit = (tx: Transaction) => {
    setEditing(tx);
    setForm({
      type: tx.type,
      title: tx.title,
      amount: String(tx.amount),
      spent_date: tx.spent_date
    });
  };

  const handleDelete = async (tx: Transaction) => {

    const ok = window.confirm(`ต้องการลบรายการ "${tx.title}" หรือไม่?`);
    if (!ok) return;
    try {
      await axios.delete(`${API_BASE}/transactions/${tx.id}`);
      await loadData(month);
    } catch {
      setError('ลบข้อมูลไม่สำเร็จ');
    }
  };

  const thisMonthText = useMemo(() => {
    const [y, m] = month.split('-');
    if (!y || !m) return month;
    const monthNamesEn = [
      '',
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December'
    ];
    const monthIndex = Number(m);
    const name = monthNamesEn[monthIndex] || m;
    return `${name} ${y}`;
  }, [month]);

  return (
    <div className="app">
      <header>
        <h1>ระบบบันทึกรายรับรายจ่ายประจำเดือน</h1>
      </header>

      <section className="filters">
        <div>
          <label>เลือกเดือน: </label>
          <input
            type="month"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
          />
        </div>
      </section>

      <section className="summary">
        <h2>สรุปประจำเดือน {thisMonthText}</h2>
        {summary ? (
          <div className="summary-grid">
            <div className="card income">
              <span>รายรับรวม</span>
              <strong>{formatMoney(summary.total_income)} ฿</strong>
            </div>
            <div className="card expense">
              <span>รายจ่ายรวม</span>
              <strong>{formatMoney(summary.total_expense)} ฿</strong>
            </div>
            <div className="card balance">
              <span>ยอดคงเหลือ</span>
              <strong>{formatMoney(summary.balance)} ฿</strong>
            </div>
          </div>
        ) : (
          <p>ไม่มีข้อมูลสรุป</p>
        )}
      </section>

      <section className="form-section">
        <h2>{isEditing ? 'แก้ไขรายการ' : 'เพิ่มรายการใหม่'}</h2>
        <form onSubmit={handleSubmit} className="tx-form">
          <div className="form-row">
            <label>ประเภท</label>
            <select name="type" value={form.type} onChange={handleChange}>
              <option value="income">รายรับ</option>
              <option value="expense">รายจ่าย</option>
            </select>
          </div>
          <div className="form-row">
            <label>ชื่อรายการ</label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-row">
            <label>จำนวนเงิน</label>
            <input
              name="amount"
              type="number"
              step="0.01"
              value={form.amount}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-row">
            <label>วันที่ใช้จ่าย</label>
            <input
              name="spent_date"
              type="date"
              value={form.spent_date}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-actions">
            <button type="submit">{isEditing ? 'บันทึกการแก้ไข' : 'เพิ่มรายการ'}</button>
            {isEditing && (
              <button type="button" className="secondary" onClick={resetForm}>
                ยกเลิก
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="list-section">
        <h2>รายการรายรับรายจ่ายประจำเดือน {thisMonthText}</h2>
        {loading && <p>กำลังโหลดข้อมูล...</p>}
        {error && <p className="error">{error}</p>}
        {!loading && transactions.length === 0 && <p>ยังไม่มีรายการในเดือนนี้</p>}
        {!loading && transactions.length > 0 && (
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Type</th>
                <th>Title</th>
                <th className="right">Amount</th>
                <th>บันทึกเมื่อ</th>
                <th>ปรับปรุงล่าสุด</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx) => (
                <tr key={tx.id}>
                  <td>{formatDateEn(tx.spent_date)}</td>
                  <td>
                    <span className={`badge ${tx.type}`}>
                      {tx.type === 'income' ? 'รายรับ' : 'รายจ่าย'}
                    </span>
                  </td>
                  <td>{tx.title}</td>
                  <td className="right">{formatMoney(tx.amount)} ฿</td>
                  <td>{formatDateTimeTh(tx.created_at)}</td>
                  <td>{formatDateTimeTh(tx.updated_at)}</td>
                  <td>
                    <button type="button" onClick={() => handleEdit(tx)}>
                      แก้ไข
                    </button>
                    <button
                      type="button"
                      className="danger"
                      onClick={() => handleDelete(tx)}
                    >
                      ลบ
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
};

export default App;

