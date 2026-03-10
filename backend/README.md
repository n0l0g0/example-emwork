## Backend – Monthly Income/Expense API

Node.js + Express + MySQL (Docker) สำหรับจัดการรายรับ–รายจ่ายประจำเดือน

### 1. เตรียมระบบฐานข้อมูล

จากโฟลเดอร์ `testing` (root ของโปรเจกต์):

```bash
cd /Users/kanessrichum/Work/Other/testing
docker-compose up -d
```

คอนฟิกฐานข้อมูล (ให้ใช้ค่าตามนี้เมื่อต่อผ่าน client อื่น ๆ):

- Host: `127.0.0.1`
- Port: `3306`
- Database: `expense_db`
- User: `appuser`
- Password: `apppass`

### 2. ติดตั้ง Dependencies

```bash
cd /Users/kanessrichum/Work/Other/testing/backend
npm install
```

### 3. ตั้งค่า Environment (ถ้ายังไม่ได้ตั้ง)

ไฟล์ `.env` (สร้างแล้วในโปรเจกต์ สามารถแก้ไขได้ตามต้องการ):

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=appuser
DB_PASSWORD=apppass
DB_NAME=expense_db
PORT=4000
```

### 4. รันเซิร์ฟเวอร์ Backend

โหมดพัฒนา (watch + restart อัตโนมัติ):

```bash
cd /Users/kanessrichum/Work/Other/testing/backend
npm run dev
```

API จะให้บริการที่ `http://localhost:4000`

### 5. Seed ข้อมูลตัวอย่าง (2 เดือน เดือนละ 20 รายการ)

คำสั่งนี้จะล้างตาราง `transactions` แล้วใส่ mock data ให้ใหม่:

```bash
cd /Users/kanessrichum/Work/Other/testing/backend
npm run seed
```

### 6. Endpoints ที่สำคัญ

- `GET /` – health check / ทดสอบว่า API ทำงาน
- `POST /transactions`
  - สร้างรายการใหม่  
  - body:
    - `type`: `"income"` หรือ `"expense"`
    - `title`: ชื่อรายการ
    - `amount`: จำนวนเงิน (number)
    - `spent_date`: วันที่ใช้จ่าย `YYYY-MM-DD`
- `GET /transactions?month=YYYY-MM`
  - ดึงรายการทั้งหมดของเดือนที่ระบุ
  - ตัวอย่าง: `/transactions?month=2026-01`
- `PUT /transactions/:id`
  - แก้ไขรายการตาม `id`
- `DELETE /transactions/:id`
  - ลบรายการตาม `id`
- `GET /reports/summary?month=YYYY-MM`
  - สรุปรายรับรวม, รายจ่ายรวม, ยอดคงเหลือของเดือนนั้น

