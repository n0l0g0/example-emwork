import { pool, initDb } from './db';
import { TransactionType } from './types';

interface SeedRecord {
  type: TransactionType;
  title: string;
  amount: number;
  spent_date: string;
}

const january2026: SeedRecord[] = [
  { type: 'income', title: 'เงินเดือนประจำ', amount: 30000.0, spent_date: '2026-01-01' },
  { type: 'income', title: 'งานพาร์ทไทม์วันหยุด', amount: 1500.0, spent_date: '2026-01-06' },
  { type: 'income', title: 'ขายของออนไลน์', amount: 2200.0, spent_date: '2026-01-12' },
  { type: 'income', title: 'คืนเงินจากเพื่อน', amount: 800.0, spent_date: '2026-01-18' },
  { type: 'income', title: 'โบนัสเล็กน้อย', amount: 3000.0, spent_date: '2026-01-25' },

  { type: 'expense', title: 'ค่าเช่าห้อง', amount: 8000.0, spent_date: '2026-01-01' },
  { type: 'expense', title: 'ค่าไฟฟ้า', amount: 950.5, spent_date: '2026-01-03' },
  { type: 'expense', title: 'ค่าน้ำประปา', amount: 220.75, spent_date: '2026-01-04' },
  { type: 'expense', title: 'ค่าอินเทอร์เน็ต', amount: 690.0, spent_date: '2026-01-05' },
  { type: 'expense', title: 'ของใช้ในบ้าน', amount: 430.25, spent_date: '2026-01-07' },
  { type: 'expense', title: 'กินข้าวนอกบ้าน', amount: 180.0, spent_date: '2026-01-09' },
  { type: 'expense', title: 'เดินทางโดย BTS', amount: 120.0, spent_date: '2026-01-10' },
  { type: 'expense', title: 'ค่าน้ำมันรถ', amount: 950.0, spent_date: '2026-01-14' },
  { type: 'expense', title: 'ดูหนังกับเพื่อน', amount: 260.0, spent_date: '2026-01-15' },
  { type: 'expense', title: 'กาแฟตอนเช้า', amount: 65.0, spent_date: '2026-01-16' },
  { type: 'expense', title: 'ซื้อเสื้อผ้า', amount: 790.0, spent_date: '2026-01-20' },
  { type: 'expense', title: 'ซื้อของใน 7-11', amount: 95.0, spent_date: '2026-01-22' },
  { type: 'expense', title: 'ค่ารักษาพยาบาลเล็กน้อย', amount: 450.0, spent_date: '2026-01-24' },
  { type: 'expense', title: 'ค่าโทรศัพท์มือถือ', amount: 399.0, spent_date: '2026-01-26' },
  { type: 'expense', title: 'อาหารกลางวันออฟฟิศ', amount: 70.0, spent_date: '2026-01-28' }
];

const february2026: SeedRecord[] = [
  { type: 'income', title: 'เงินเดือนประจำ', amount: 30000.0, spent_date: '2026-02-01' },
  { type: 'income', title: 'ขายของออนไลน์', amount: 1800.0, spent_date: '2026-02-05' },
  { type: 'income', title: 'งานฟรีแลนซ์เล็กๆ', amount: 2500.0, spent_date: '2026-02-11' },
  { type: 'income', title: 'รับเงินคืนภาษี', amount: 1200.0, spent_date: '2026-02-18' },
  { type: 'income', title: 'ดอกเบี้ยออมทรัพย์', amount: 150.5, spent_date: '2026-02-25' },

  { type: 'expense', title: 'ค่าเช่าห้อง', amount: 8000.0, spent_date: '2026-02-01' },
  { type: 'expense', title: 'ค่าไฟฟ้า', amount: 880.75, spent_date: '2026-02-03' },
  { type: 'expense', title: 'ค่าน้ำประปา', amount: 210.25, spent_date: '2026-02-04' },
  { type: 'expense', title: 'ค่าอินเทอร์เน็ต', amount: 690.0, spent_date: '2026-02-05' },
  { type: 'expense', title: 'อาหารเช้าร้านใกล้บ้าน', amount: 55.0, spent_date: '2026-02-06' },
  { type: 'expense', title: 'อาหารกลางวันออฟฟิศ', amount: 75.0, spent_date: '2026-02-07' },
  { type: 'expense', title: 'เดินทางด้วย MRT', amount: 110.0, spent_date: '2026-02-08' },
  { type: 'expense', title: 'ค่าน้ำมันรถ', amount: 920.0, spent_date: '2026-02-10' },
  { type: 'expense', title: 'เลี้ยงข้าวครอบครัว', amount: 650.0, spent_date: '2026-02-14' },
  { type: 'expense', title: 'ซื้อของเข้าบ้าน', amount: 520.0, spent_date: '2026-02-16' },
  { type: 'expense', title: 'ค่ารักษาพยาบาลเล็กน้อย', amount: 380.0, spent_date: '2026-02-19' },
  { type: 'expense', title: 'ของใช้ส่วนตัว', amount: 240.0, spent_date: '2026-02-21' },
  { type: 'expense', title: 'ซื้อขนม', amount: 60.0, spent_date: '2026-02-23' },
  { type: 'expense', title: 'กาแฟกับเพื่อน', amount: 90.0, spent_date: '2026-02-24' },
  { type: 'expense', title: 'ค่าโทรศัพท์มือถือ', amount: 399.0, spent_date: '2026-02-26' },
  { type: 'expense', title: 'อาหารเย็นนอกบ้าน', amount: 140.0, spent_date: '2026-02-27' }
];

async function insertRecords(records: SeedRecord[]) {
  const conn = await pool.getConnection();
  try {
    for (const r of records) {
      await conn.query(
        'INSERT INTO transactions (type, title, amount, spent_date) VALUES (?, ?, ?, ?)',
        [r.type, r.title, r.amount, r.spent_date]
      );
    }
  } finally {
    conn.release();
  }
}

async function main() {
  await initDb();
  await pool.query('DELETE FROM transactions');
  await insertRecords(january2026);
  await insertRecords(february2026);
  console.log('Seed completed for Jan and Feb 2026 with mock data');
  process.exit(0);
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });

