## Frontend – Monthly Income/Expense UI

React + Vite สำหรับจัดการและดูรายรับ–รายจ่ายประจำเดือน

### 1. เตรียม Backend และ Database

ให้แน่ใจว่าได้รัน backend แล้ว และ MySQL ทำงานอยู่:

```bash
cd /Users/kanessrichum/Work/Other/testing
docker-compose up -d

cd backend
npm install        # ทำครั้งแรกเท่านั้น
npm run dev        # รันเซิร์ฟเวอร์ที่ http://localhost:4000
```

สามารถ seed ข้อมูลตัวอย่างได้ด้วย:

```bash
cd /Users/kanessrichum/Work/Other/testing/backend
npm run seed
```

### 2. ติดตั้ง Dependencies ฝั่ง Frontend

```bash
cd /Users/kanessrichum/Work/Other/testing/frontend
npm install
```

### 3. รันหน้าเว็บ

```bash
cd /Users/kanessrichum/Work/Other/testing/frontend
npm run dev
```

โดยปกติ Vite จะรันที่ `http://localhost:5173`

> หากต้องการเปลี่ยนพอร์ตหรือ URL ของ backend ให้แก้ค่าคงที่ `API_BASE` ในไฟล์ `src/App.tsx`

### 4. ฟีเจอร์หลักของหน้าเว็บ

- เลือกเดือน (`input type="month"`) เพื่อดูรายการของเดือนนั้น
- สรุปยอด:
  - รายรับรวมทั้งเดือน
  - รายจ่ายรวมทั้งเดือน
  - ยอดคงเหลือ
- ฟอร์มเพิ่ม/แก้ไขรายการ:
  - ประเภท: รายรับ / รายจ่าย
  - ชื่อรายการ
  - จำนวนเงิน (แสดงเป็นทศนิยม 2 ตำแหน่ง)
  - วันที่ใช้จ่าย
- แก้ไข / ลบ รายการจากตาราง
- รูปแบบวันที่แสดงในตาราง: `DD/MM/YYYY`
- เวลา “บันทึกเมื่อ (เวลา)” ใช้ฟิลด์ `created_at` จากฐานข้อมูล แปลงเป็นเวลาไทย (UTC+7) แสดงเฉพาะ `HH:mm`

