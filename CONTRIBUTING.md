# แนวทางทำงานร่วมกัน

เริ่มจากอ่าน Issue ที่รับผิดชอบและคุยกับทีมเพื่อกำหนดขอบเขตงานกับเกณฑ์การยอมรับ (Acceptance Criteria) ให้ชัดเจน

## Branches

| Branch | ใช้สำหรับ |
| --- | --- |
| `main` | เวอร์ชันที่ทีมตรวจสอบแล้ว พร้อมส่งงานหรือสาธิต |
| `develop` | รวมงานที่ผ่านการตรวจสอบในแต่ละ Sprint |
| `feature/<issue>-<name>` | พัฒนาฟีเจอร์ เช่น `feature/12-student-login` |
| `fix/<issue>-<name>` | แก้ข้อผิดพลาด เช่น `fix/15-login-validation` |
| `docs/<issue>-<name>` | แก้เอกสาร เช่น `docs/18-use-case-diagram` |

## ขั้นตอนรับงาน

1. สร้างหรือเลือก Issue และ Assign ให้ตัวเอง
2. อัปเดต `develop` แล้วสร้าง branch ของงาน

   ```bash
   git switch develop
   git pull --ff-only origin develop
   git switch -c feature/12-student-login
   ```

3. พัฒนาและทดสอบตาม Acceptance Criteria
4. ตรวจ diff แล้ว commit เฉพาะไฟล์ที่เกี่ยวข้อง

   ```bash
   git status
   git add <files>
   git commit -m "feat: add student login validation"
   git push -u origin feature/12-student-login
   ```

5. เปิด Pull Request ไปที่ `develop` พร้อมอ้างอิง Issue (เช่น `Closes #12`) และแนบผลทดสอบ
6. ให้เพื่อนร่วมทีมอย่างน้อยหนึ่งคน review หลังแก้ข้อคิดเห็นและ CI ผ่าน จึง merge
7. เมื่อจบ Sprint ให้เปิด PR จาก `develop` ไป `main` หลังตรวจสอบงานรวม ใช้ merge commit สำหรับ PR นี้เพื่อรักษาประวัติ branch

หลัง merge งานเข้า `develop` ให้ปิด Issue ที่ทำเสร็จแล้วด้วยตัวเอง เนื่องจาก `main` เป็น default branch ของ repository และลบเฉพาะ branch งานที่ merge แล้ว เก็บ `develop` ไว้สำหรับ Sprint ต่อไป

## Commit messages

ใช้รูปแบบ `type: description` เช่น `feat: add application form`, `fix: validate student ID`, `docs: update use case` หรือ `test: cover login failure` โดยใช้ `refactor`, `chore` ได้ตามลักษณะงาน

## Definition of Done

- ทำงานครบ Acceptance Criteria และตรวจสิทธิ์ของผู้ใช้งานที่เกี่ยวข้อง
- ทดสอบกรณีปกติและกรณีผิดพลาดที่เกี่ยวข้อง
- อัปเดตเอกสารหรือ schema migration เมื่อมีการเปลี่ยนแปลง
- CI ผ่าน มี reviewer และ PR อ้างอิง Issue
- ไม่ commit `.env` รหัสผ่าน ข้อมูลนักศึกษาจริง หรือไฟล์ฐานข้อมูล

สำหรับแต่ละ Sprint ให้ติดตาม Issue บน GitHub Projects ผ่าน Todo, In Progress, In Review และ Done พร้อมสาธิตผลลัพธ์และบันทึกประเด็นที่ต้องปรับปรุงใน Sprint ถัดไป
