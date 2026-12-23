# UI Template สำหรับระบบงานภายในองค์กร

ชุด UI template 7 แบบ สำหรับใช้เป็น "แบบ" ให้ AI (เช่น Claude Code) สร้างระบบใหม่ หรือปรับหน้าจอระบบเดิมให้หน้าตาเหมือนกันทั้งระบบ

- เป็น HTML + CSS + JavaScript ล้วน ไม่ต้อง build และไม่พึ่ง framework
- แต่ละชุดมี CSS 1 ไฟล์ + JS 1 ไฟล์ แยกจากกันเด็ดขาด
- รองรับมือถือ และสลับโหมดมืด/สว่างได้
- **1 ระบบเลือกใช้ 1 ชุด**
- ดูทุกชุดเทียบกันในหน้าเดียวได้ที่ [`index.html`](index.html) (เลือกหน้า โหมดสี และขนาดจอ แล้วเปลี่ยนพร้อมกันทุกชุด)

## เลือก template

| ชุด | หน้าตา | ฟอนต์ | คลาส / JS | หน้าที่มี | สถานะ |
|---|---|---|---|---|---|
| [Template 1](template1/) | ทางการ เมนูซ้ายสีน้ำเงินกรมท่า ข้อมูลแน่นแบบ dashboard | Kanit | `ds-` / `window.DS` | 8 หน้า + หน้ารวมคอมโพเนนต์ + ตัวอย่างหน้า intranet | ครบชุด |
| [Template 2](template2/) | เมนูแบบแท็บด้านบน สีฟ้าสด พื้นลายตาราง | Inter + Noto Sans Thai | `t2-` / `window.T2` | 9 หน้า (มีหน้าแรกก่อน login) | ครบชุด |
| [Template 3](template3/) | ออกแบบ Template 1 ใหม่ให้ดูนุ่มและเรียบขึ้น | IBM Plex Sans Thai | `t3-` / `window.T3` | 8 หน้า | ครบชุด |
| [Template 4](template4/) | โทน "สตูดิโอ" อบอุ่น พื้นครีม/ดำ สีแดงคอรัล กล่องแดงเน้นคำ แถบตัวเลขสีเหลือง | Anuphan | `t4-` / `window.T4` | 8 หน้า | ครบชุด |
| [Template 5](template5/) | "Workspace" ขาว-ส้ม การ์ดลอย ไอคอนเมนูหลายสี ตัวเลขสีสด มีหน้าทำงาน 3 ช่องสำหรับแบบตรวจเช็ก | Prompt | `t5-` / `window.T5` | 9 หน้า | ครบชุด |
| [Template 6](template6/) | "Soft shelf" ฟ้าอ่อน เมนูเม็ดยาด้านบน (ไม่มีเมนูซ้าย) การ์ดขาวมุมโค้งมาก ภาพประกอบ 3 มิติแบบดินปั้น ดูเป็นมิตร | Prompt + IBM Plex Sans Thai | `t6-` / `window.T6` | 8 หน้า | ครบชุด |
| [Template 7](template7/) | "สมุดเดคอ" พื้นกระดาษกราฟ แผ่นสีพาสเทลติดเทปลาย ขีดปากกาเน้นคำ รูปขอบขาว สติกเกอร์ เมนูด้านบน สดใสและสนุก | Prompt | `t7-` / `window.T7` | 8 หน้า | ครบชุด |

### Template 1 — DS UI Kit

| โหมดสว่าง | โหมดมืด |
|---|---|
| ![Template 1 โหมดสว่าง](docs/screenshots/template1-light.png) | ![Template 1 โหมดมืด](docs/screenshots/template1-dark.png) |

- หน้า: `dashboard` `list` `form` `detail` `login` `error` `print` `starter` `components` + [`examples/intranet.html`](template1/examples/intranet.html)
- คู่มือสำหรับ AI: [`AI-UI-GUIDE.md`](AI-UI-GUIDE.md) (กฎ คลาส JS API checklist) และ [`PROMPTS.md`](PROMPTS.md) (prompt สำเร็จรูป) อยู่ที่ root ของ repo แต่อ้างไฟล์ใน `template1/`
- ระบบที่ใช้ไฟล์กลางบนเซิร์ฟเวอร์โหลดจาก `/template/template1/assets/ds-ui.css` และ `ds-ui.js`

### Template 2 — Service Hub

| โหมดสว่าง | โหมดมืด |
|---|---|
| ![Template 2 โหมดสว่าง](docs/screenshots/template2-light.png) | ![Template 2 โหมดมืด](docs/screenshots/template2-dark.png) |

- หน้า: `index` (หน้าแรกก่อน login) `login` `dashboard` `list` `form` `detail` `error` `print` (เอกสาร A4) `starter`
- มีหน้ารายละเอียดที่เทียบค่าเดิมกับค่าใหม่, ความคืบหน้า, ประวัติ, ตรวจช่องบังคับ, หน้าต่างยืนยัน
- คู่มือ + prompt สำเร็จรูป: [`template2/README.md`](template2/README.md) (หัวข้อ 10)

### Template 3 — SMMS แบบใหม่

| โหมดสว่าง | โหมดมืด |
|---|---|
| ![Template 3 โหมดสว่าง](docs/screenshots/template3-light.png) | ![Template 3 โหมดมืด](docs/screenshots/template3-dark.png) |

- หน้า: `dashboard` `list` `form` `detail` `login` `error` `print` (เอกสาร A4) `starter`
- มีเมนูย่อย, ย่อเมนูเหลือแต่ไอคอน, สรุปสถานะที่กดกรองได้, select แบบพิมพ์ค้นหา, ปฏิทินไทย (พ.ศ.), ตรวจช่องบังคับ, หน้าต่างยืนยัน และทุกหน้าสั่งพิมพ์ลง A4 ได้
- คู่มือ + prompt สำเร็จรูป: [`template3/README.md`](template3/README.md) (หัวข้อ 10)

### Template 4 — สตูดิโอ

| โหมดสว่าง | โหมดมืด |
|---|---|
| ![Template 4 โหมดสว่าง](docs/screenshots/template4-light.png) | ![Template 4 โหมดมืด](docs/screenshots/template4-dark.png) |

- หน้า: `dashboard` `list` `form` `detail` `login` `error` `print` (เอกสาร A4) `starter`
- มีเมนูย่อย, select แบบพิมพ์ค้นหา, ปฏิทินไทย (พ.ศ.), ตรวจช่องบังคับในฟอร์ม, หน้าต่างยืนยัน
- คู่มือ + prompt สำเร็จรูป: [`template4/README.md`](template4/README.md) (หัวข้อ 10)

### Template 5 — Workspace

| โหมดสว่าง | โหมดมืด |
|---|---|
| ![Template 5 โหมดสว่าง](docs/screenshots/template5-light.png) | ![Template 5 โหมดมืด](docs/screenshots/template5-dark.png) |

- หน้า: `dashboard` `list` `form` `detail` `checklist` (หน้าทำงาน 3 ช่อง: หมวด / รายการ / ฟอร์มคำตอบ) `login` `error` `print` (เอกสาร A4) `starter`
- มีเมนูย่อย, ย่อเมนูเหลือแต่ไอคอน, select แบบพิมพ์ค้นหา, ปฏิทินไทย (พ.ศ.), ตรวจช่องบังคับ, บันทึกฉบับร่างอัตโนมัติ (ตัวอย่าง), หน้าต่างยืนยัน
- คู่มือ + prompt สำเร็จรูป: [`template5/README.md`](template5/README.md) (หัวข้อ 10)

### Template 6 — Soft shelf

| โหมดสว่าง | โหมดมืด |
|---|---|
| ![Template 6 โหมดสว่าง](docs/screenshots/template6-light.png) | ![Template 6 โหมดมืด](docs/screenshots/template6-dark.png) |

- หน้า: `dashboard` `list` `form` `detail` `login` `error` `print` (เอกสาร A4) `starter`
- เมนูอยู่แถบบน (เหมาะกับระบบที่มีเมนูไม่เกิน 6 รายการ) · ภาพประกอบ SVG 11 ภาพที่วาดขึ้นสำหรับชุดนี้ใน `assets/art/`
- มี select แบบพิมพ์ค้นหา, ปฏิทินไทย (พ.ศ.), ตรวจช่องบังคับ, ขั้นตอนการกรอกด้านข้างฟอร์ม, บันทึกฉบับร่างอัตโนมัติ (ตัวอย่าง), หน้าต่างยืนยัน
- คู่มือ + prompt สำเร็จรูป: [`template6/README.md`](template6/README.md) (หัวข้อ 10)

### Template 7 — สมุดเดคอ

| โหมดสว่าง | โหมดมืด |
|---|---|
| ![Template 7 โหมดสว่าง](docs/screenshots/template7-light.png) | ![Template 7 โหมดมืด](docs/screenshots/template7-dark.png) |

- หน้า: `dashboard` `list` `form` `detail` `login` `error` `print` (เอกสาร A4) `starter`
- เหมาะกับระบบกิจกรรม หรือระบบภายในที่อยากให้ดูสนุก เมนูอยู่แถบบน ไม่เกิน 6 รายการ · 1 เรื่อง 1 สี ใช้สีเดิมทุกหน้า
- มีธงดัชนีเลือกสถานะ, select แบบพิมพ์ค้นหา, ปฏิทินไทย (พ.ศ.), ตรวจช่องบังคับ, แนบรูปเห็นตัวอย่าง, รูปเปิดใหญ่, หน้าต่างยืนยัน และทุกหน้าสั่งพิมพ์ลง A4 ได้
- สติกเกอร์และภาพตัวอย่างเป็น SVG ที่วาดขึ้นสำหรับชุดนี้ อยู่ใน `assets/stickers/` และ `assets/photos/`
- คู่มือ + prompt สำเร็จรูป: [`template7/README.md`](template7/README.md) (หัวข้อ 10)

## โครงสร้าง repo

```
template/
├─ README.md            หน้านี้
├─ index.html           หน้ารวม ดูทุกชุดเทียบกัน
├─ AI-UI-GUIDE.md       คู่มือ AI ของ Template 1
├─ PROMPTS.md           prompt สำเร็จรูปของ Template 1
├─ docs/screenshots/    ภาพหน้าจอในหน้านี้
├─ template1/           assets/ (ds-ui.css, ds-ui.js) · pages/ · examples/
├─ template2/           README.md · assets/ (t2-ui.css, t2-ui.js, logo.svg) · pages/
├─ template3/           README.md · assets/ (t3-ui.css, t3-ui.js) · pages/
├─ template4/           README.md · assets/ (t4-ui.css, t4-ui.js) · pages/
├─ template5/           README.md · assets/ (t5-ui.css, t5-ui.js) · pages/
├─ template6/           README.md · assets/ (t6-ui.css, t6-ui.js, art/) · pages/
└─ template7/           README.md · assets/ (t7-ui.css, t7-ui.js, stickers/, photos/) · pages/
```

## เปิดดูตัวอย่าง

clone ไว้ในโฟลเดอร์เว็บของ IIS:

```bash
git clone https://github.com/NarakTH/template.git C:\inetpub\wwwroot\template
```

แล้วเปิด `http://localhost/template/` เพื่อดูทุกชุดเทียบกัน หรือเปิดทีละชุดที่ `http://localhost/template/template4/pages/dashboard.html` (เปลี่ยน `template4` เป็นชุดที่ต้องการ)

หรือดับเบิลคลิกไฟล์ `.html` ใน `pages/` เปิดในเบราว์เซอร์ได้เลย เพราะทุกหน้าอ้างไฟล์ CSS/JS แบบ relative (`../assets/`)

## ใช้กับ AI

1. เลือก template 1 ชุดสำหรับระบบนั้น
2. เปิด Claude Code ในโฟลเดอร์ของระบบ แล้วคัดลอก prompt สำเร็จรูปของชุดนั้นไปวาง:
   - Template 1 → [`PROMPTS.md`](PROMPTS.md)
   - Template 2 → [`template2/README.md`](template2/README.md) หัวข้อ 10
   - Template 3 → [`template3/README.md`](template3/README.md) หัวข้อ 10
   - Template 4 → [`template4/README.md`](template4/README.md) หัวข้อ 10
   - Template 5 → [`template5/README.md`](template5/README.md) หัวข้อ 10
   - Template 6 → [`template6/README.md`](template6/README.md) หัวข้อ 10
   - Template 7 → [`template7/README.md`](template7/README.md) หัวข้อ 10
3. แทนค่าในวงเล็บ `{...}` ให้ครบ เช่น ชื่อระบบ, stack, ฐานข้อมูล, รายการหน้า
4. ให้ AI ทำทีละขั้น วางแผนก่อน แล้วทำ layout กลาง แล้วจึงทำทีละหน้า และสำรองหรือ commit งานเดิมก่อนเริ่มเสมอ

ถ้าไม่อยากใช้ prompt เต็ม อย่างน้อยให้สั่งแบบนี้ (ตัวอย่างใช้ Template 4):

```text
พัฒนาระบบ "{ชื่อระบบ}" ({ระบบทำอะไร ใครใช้})
UI ทั้งหมดใช้ Template 4 ที่ C:\inetpub\wwwroot\template\template4\ เท่านั้น
ก่อนเริ่ม อ่าน template4\README.md ทั้งฉบับ และดูหน้าต้นแบบใน template4\pages\
ทุกหน้าเลือกหน้าต้นแบบที่ใกล้ที่สุดแล้วลอกโครง markup ใช้เฉพาะคลาส t4- และ token --t4-*
ห้ามออกแบบ UI เอง และห้ามใช้ข้อความตัวอย่างของ template (SMMS, ชื่อคน, ตัวเลข) ในระบบจริง
```

## ข้อควรรู้

- **ห้ามผสมชุด:** คลาส `ds-` `t2-` `t3-` `t4-` `t5-` `t6-` `t7-` และไฟล์ CSS/JS ของแต่ละชุดใช้ร่วมกันไม่ได้
- **ข้อมูลสมมติ:** ชื่อระบบ (SMMS, Service Hub), ชื่อคน, อีเมล, เลขที่เอกสาร และตัวเลขทั้งหมดในหน้าตัวอย่างเป็นข้อมูลสมมติ ต้องแทนด้วยข้อมูลจริงก่อนใช้งาน
- **ฟอนต์:** ทุกชุดโหลดฟอนต์จาก Google Fonts เครื่องที่ไม่มีอินเทอร์เน็ตต้องเก็บไฟล์ฟอนต์ไว้ในระบบเอง
- **ค่าที่จำในเบราว์เซอร์:** โหมดสี การย่อเมนู และเมนูย่อยที่เปิดค้างไว้ จำไว้ใน `localStorage` (เช่น `t4-theme`, `t5-side`)
- **ที่มาของหน้าตา:** Template 2 ได้แรงบันดาลใจจาก gsd.opdc.go.th, Template 4 จาก tubhool.com, Template 5 จากภาพหน้าจอระบบที่ปรึกษาที่ผู้ใช้ส่งมา, Template 6 จาก bookscap.com และ Template 7 จากหน้ากิจกรรมที่เจ้าของทำไว้เอง โดยไม่ได้นำโลโก้ ข้อความ หรือรูปของต้นฉบับมาใช้ (ภาพประกอบของ Template 6 และ 7 วาดขึ้นใหม่ทั้งหมด) รายละเอียดอยู่ในหัวข้อ 1 ของ README แต่ละชุด
