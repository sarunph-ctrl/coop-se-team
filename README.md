# ระบบจัดการสหกิจศึกษา (CO-OP) | Software Engineering

Repository โครงงานรายวิชา Software Engineering สำหรับทีมพัฒนาต่อยอดระบบจัดการสหกิจศึกษาของวิทยาลัยการคอมพิวเตอร์ มหาวิทยาลัยขอนแก่น ระบบครอบคลุมการยื่นคำร้อง เอกสารสหกิจ การนิเทศ และการติดตามสถานะของนักศึกษา อาจารย์ และเจ้าหน้าที่

ทีมเริ่มจากโค้ดต้นแบบ [kirawat1/Co_project](https://github.com/kirawat1/Co_project) (commit `869bc76`) เพื่อนำมาวิเคราะห์ความต้องการ ออกแบบ พัฒนา และทดสอบฟีเจอร์เพิ่มเติมตามขอบเขตงานของทีม

## วัตถุประสงค์

- วิเคราะห์ความต้องการของผู้ใช้และจัดลำดับงานที่ต้องพัฒนาต่อยอด
- ออกแบบและพัฒนาฟีเจอร์ด้วยกระบวนการ Software Engineering
- ทำงานร่วมกันผ่าน Git, Code Review และการทดสอบ พร้อมบันทึกหลักฐานการพัฒนา

## สมาชิกทีม Team 5 Section 2

| ลำดับ | ชื่อ-นามสกุล | รหัสนักศึกษา |
| --- | --- | --- |
| 1 | นางสาวณัฐนันท์ บุษดี | 673380037-1 |
| 2 | นายรัฐภูมิ เกิดพระจีน | 673380057-5 |
| 3 | นายพีรพล แก้วเจริญสันติสุข | 673380287-8 |
| 4 | นายวิภู หากันได้ | 673380291-7 |
| 5 | นางสาวสโรชา เสาทอง | 673380296-7 |
| 6 | นายศรัณย์ พาพรชัย | 673380515-1 |
| 7 | นายอภิวิชญ์ เอกะ | 673380517-7 |

## โครงสร้าง Repository

| โฟลเดอร์ | รายละเอียด |
| --- | --- |
| [`submission/`](submission/README.md) | เอกสารส่งงานสำหรับ TA |
| [`Frontend/`](Frontend/) | React, TypeScript, Vite |
| [`backend/`](backend/) | Node.js, Express, Prisma, MySQL |
| [`docs/`](docs/) | เอกสารอ้างอิงและคู่มือติดตั้งระบบ |

## การทำงานร่วมกัน

ใช้ `develop` สำหรับรวมงานระหว่าง Sprint และ `main` สำหรับเวอร์ชันที่ตรวจสอบแล้ว สมาชิกแต่ละคนสร้าง branch จาก Issue และส่ง Pull Request เพื่อให้ทีม review ก่อนรวมงาน

- [คู่มือ Git Workflow](CONTRIBUTING.md)
- [Issues](https://github.com/sarunph-ctrl/coop-se-team/issues) · [Pull Requests](https://github.com/sarunph-ctrl/coop-se-team/pulls) · [GitHub Actions](https://github.com/sarunph-ctrl/coop-se-team/actions)

## วิธีเริ่มต้น

ต้องมี Node.js 22 และ MySQL 8

```bash
git clone https://github.com/sarunph-ctrl/coop-se-team.git
cd coop-se-team
git switch develop
npm --prefix backend ci
npm --prefix Frontend ci
```

ตั้งค่า `.env` และฐานข้อมูลก่อนรันระบบตาม [คู่มือการติดตั้งและระบบต้นแบบ](docs/template-guide.md) จากนั้นเปิด Backend และ Frontend ด้วย `npm run dev` ในแต่ละโฟลเดอร์

## เอกสารส่งงาน

TA สามารถตรวจเอกสารและหลักฐานของทีมได้ที่ [Submission](submission/README.md) รวมถึงติดตามการพัฒนาจากประวัติ Commit, Issue และ Pull Request ของ Repository นี้
