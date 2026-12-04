# Template 5 — ชุด UI แบบ "Workspace" ขาว-ส้ม (t5-ui v1.0)

> **สรุป 3 บรรทัด**
> 1. หน้าตาได้แรงบันดาลใจจากภาพหน้าจอระบบที่ปรึกษาด้าน Privacy (หน้า Dashboard และหน้าแบบประเมิน 3 ช่อง) ที่ผู้ใช้ส่งมาเมื่อ 18 พ.ย. 2569 — พื้นเทาอ่อน การ์ดขาวลอย สีส้ม ไอคอนเมนูหลายสี ปุ่มกรองเม็ดยา ตัวเลขสีสด แถบความคืบหน้าเส้นบาง
> 2. แยกจาก Template 1–4 ทั้งหมด: คลาสขึ้นต้น `t5-` ไฟล์หลักคือ `assets/t5-ui.css` + `assets/t5-ui.js` (`window.T5`) ไม่ต้อง build ไม่พึ่ง framework
> 3. ชื่อระบบ (SMMS) ชื่อคน เลขที่ใบแจ้ง และตัวเลขทั้งหมดเป็น **ข้อมูลสมมติ** ชุดเดียวกับ Template 1, 3, 4 เพื่อเปิดเทียบกันได้ — ต้องแทนที่ทั้งหมดก่อนใช้งานจริง

---

## 1. ที่มา และสิ่งที่ต่างจากต้นฉบับ

| เรื่อง | ทำอย่างไร |
|---|---|
| สี มุมโค้ง โทน | พื้น `#f4f5f8` + แสงฟุ้งอุ่น/ม่วงอ่อน การ์ดขาวมุม 18px ส้ม `#f97316` สำหรับแท่งกราฟและจุด — ปุ่มที่มีตัวอักษรขาวใช้ส้มเข้ม `--t5-accent-strong` (`#c9480a`) และตัวอักษรส้มใช้ `--t5-accent-ink` (`#c2410c`) เพื่อให้ผ่าน WCAG AA |
| องค์ประกอบเด่น | เมนูซ้ายเป็นการ์ดลอยแบ่งกลุ่ม A · B · C ไอคอนแต่ละเมนูคนละสี · แถบหัวเป็นการ์ด (เส้นทาง + ชื่อหน้า + ปุ่ม) · ปุ่มกรองเม็ดยา (ตัวที่เลือกเป็นส้มทึบ) · การ์ดตัวเลข 6 ใบตัวเลขคนละสี · ตารางมีแถบความคืบหน้า 2 สี · คิวรอตรวจ · หน้าทำงาน 3 ช่อง (หมวด / รายการ / ฟอร์มคำตอบ) |
| ฟอนต์ | **Prompt** จาก Google Fonts (ยังไม่มีชุดอื่นใช้) |
| โลโก้ / ข้อความ / รูป | **ไม่ได้ใช้** ชื่อผลิตภัณฑ์ โลโก้ หรือข้อความจากภาพต้นฉบับ — เนื้อหาเป็นระบบแจ้งซ่อมสมมติ หน้าแบบประเมินถูกดัดแปลงเป็น "แบบตรวจเช็ก PM" |
| เพิ่มจากต้นฉบับ | เมนูย่อย · ย่อเมนูเหลือแต่ไอคอน · ฟอร์มพร้อมตรวจช่องบังคับ · ปฏิทินไทย · select แบบพิมพ์ค้นหา · หน้าต่างยืนยัน · หน้า login / error · เอกสาร A4 · โหมดมืด · รองรับมือถือ |

## 2. ไฟล์

```
template5/
├─ README.md            คู่มือนี้
├─ assets/
│  ├─ t5-ui.css         token + โครงหน้า + คอมโพเนนต์ทั้งหมด (คลาส t5-)
│  └─ t5-ui.js          ไอคอน + พฤติกรรมทั้งหมด (window.T5)
└─ pages/
   ├─ dashboard.html    ภาพรวม: ค้นหา + ปุ่มกรอง + การ์ดตัวเลข + กราฟ 3 แบบ + ตารางติดตาม + คิว  ← ต้นแบบ app shell
   ├─ list.html         รายการ: ค้นหา + ปุ่มกรอง + ตัวกรอง select + ตาราง + เลือกหลายแถว + เลขหน้า
   ├─ form.html         ฟอร์ม: 3 ส่วนมีเลขกำกับ + ตรวจช่องบังคับ + ปฏิทินไทย + พิมพ์ค้นหาใน select + แนบรูป
   ├─ detail.html       รายละเอียด: แถบขั้นตอน + ข้อมูล + ประวัติ + บันทึก + ข้อมูลข้าง + หน้าต่างปิดงาน
   ├─ checklist.html    หน้าทำงาน 3 ช่อง (แบบตรวจเช็ก PM): หมวด | รายการ | ฟอร์มคำตอบ
   ├─ login.html        เข้าสู่ระบบ (ไม่มีเมนูซ้าย)
   ├─ error.html        404 (ใช้แบบเดียวกันกับ 403 / 500 / 503)
   ├─ print.html        เอกสารพิมพ์ A4 (ใบแจ้งซ่อม / ใบสั่งงาน) พร้อมแถบ "พิมพ์" บนจอ
   └─ starter.html      หน้าเปล่าสำหรับเริ่มหน้าใหม่ (ตัวอย่างเมนูย่อยที่ถูกเลือก)
```

เปิดดูบน IIS เครื่องนี้: `http://localhost/template/template5/pages/dashboard.html`

## 3. การติดตั้งใน `<head>`

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Prompt:wght@400;500;600;700&display=swap">
<link rel="stylesheet" href="/template/template5/assets/t5-ui.css">
<script src="/template/template5/assets/t5-ui.js"></script>   <!-- ไม่ใส่ defer: ตั้งโหมดสีและสถานะเมนูก่อนวาดหน้า -->
```

`<body class="t5-body">` เสมอ — สไตล์พื้นฐานผูกกับคลาสนี้ และ reset ทั้งหมดเขียนด้วย `:where()` จึงไม่ทับคลาส `t5-` และไม่ไปชนกับ CSS อื่นในระบบเดิม

## 4. โครงหน้า

### 4.1 หน้าหลัง login (ทุกหน้า ยกเว้น login / error / print)

```html
<body class="t5-body">
<a class="t5-skip" href="#t5-main">ข้ามไปยังเนื้อหา</a>
<div class="t5-app">
  <aside class="t5-side" id="t5-side" aria-label="เมนูหลัก"> แบรนด์ · nav.t5-nav · ปุ่มผู้ใช้ (.t5-side__user) </aside>
  <div class="t5-scrim" data-t5-scrim hidden></div>
  <div class="t5-main">
    <header class="t5-top"> ปุ่ม ☰ · เส้นทาง (.t5-crumbs) + h1.t5-title · ปุ่มของหน้า · เต็มจอ · โหมดสี · แจ้งเตือน </header>
    <main class="t5-content" id="t5-main" tabindex="-1"> …เนื้อหา… </main>
    <footer class="t5-foot"> … </footer>
  </div>
</div>
</body>
```

- **ลอก sidebar + header + footer จาก `starter.html` ทั้งก้อน** แล้วทำเป็น layout กลางครั้งเดียว — ชื่อหน้า (h1) และเส้นทางอยู่ใน header ไม่ต้องทำหัวหน้าซ้ำในเนื้อหา
- ปุ่มเฉพาะหน้า (เช่น "มุมมองผู้แจ้ง", "พิมพ์รายงาน", สถานะบันทึกฉบับร่าง `.t5-top__status`) วางใน `.t5-top__actions` ก่อนปุ่มเต็มจอ
- เมนูแบ่งกลุ่มด้วย `<p class="t5-nav__label">A · ชื่อกลุ่ม</p>` · เมนูแต่ละอันมีไอคอนสีของตัวเอง `t5-ic--orange | amber | blue | green | red | pink | violet | slate` · เมนูของหน้าปัจจุบันใส่ `aria-current="page"` (หน้าลูก เช่น รายละเอียด ให้ไฮไลต์เมนูแม่)
- **เมนูย่อย**: `<div class="t5-nav__group">` > `<button class="t5-nav__item" data-t5-sub aria-controls="…">` + `<div class="t5-nav-sub" id="…" hidden>` ที่มี `<a class="t5-nav-sub__item">` — ใส่ `aria-current="page"` ที่เมนูย่อยของหน้านั้น กลุ่มจะเปิดเอง (ดู `starter.html`) · กลุ่มที่ผู้ใช้เปิดไว้จำไว้ข้ามหน้า (localStorage `t5-nav`)
- ตัวเลขบนเมนู: `t5-nav__badge` (แดง = เกินกำหนด) หรือ `t5-nav__badge--soft` (ส้มอ่อน = แจ้งให้ทราบ)
- **ปุ่ม ☰ (`data-t5-menu`)**: จอกว้างย่อเมนูเหลือแต่ไอคอน (localStorage `t5-side`) · จอ ≤ 1024px เปิดเมนูแบบลิ้นชัก (Esc หรือคลิกพื้นมืดเพื่อปิด) · กดกลุ่มเมนูย่อยตอนย่อ = ขยายเมนูกลับและเปิดกลุ่มนั้น

### 4.2 หน้าทำงาน 3 ช่อง — `checklist.html`
ใช้กับงาน "ไล่ตอบทีละข้อจากรายการยาว ๆ" เช่น แบบตรวจเช็ก แบบประเมิน การตรวจรับ การอนุมัติหลายรายการ
- `.t5-assess` การ์ดสรุป: ขอบเขต · ประเภท · รอบ · ผู้รับผิดชอบ · กำหนดส่ง (`.t5-assess__due` สีแดง) · `.t5-progress3` แถบความคืบหน้า 3 แถบ · หมายเหตุ
- `.t5-work` = 3 ช่อง: `.t5-clauses` (หมวด) | `.t5-items-card` (รายการ) | `.t5-detail` (ฟอร์มคำตอบ ติดจอเวลาเลื่อน)
- หมวดและปุ่มกรองสถานะกรองรายการเดียวกันได้พร้อมกัน (กลุ่มตัวกรอง 2 กลุ่มชี้ `#t5-items` เดียวกัน) — กลุ่มหมวดใส่ `data-t5-current` ให้ปุ่มที่เลือกได้ `aria-current="true"`
- กดชื่อรายการ (`button.t5-item__title[data-t5-pick="chk"]`) → การ์ดรายการเป็นสีส้ม และข้อความใน `[data-t5-slot]` ของช่องขวาเปลี่ยนตาม `data-t5-fill` (ระบบจริงให้โหลดคำตอบของรายการนั้นจาก server)
- `.t5-workbar[data-t5-bulk][data-t5-bulk-keep]` แถบล่างติดขอบ: "เลือก N รายการ" + ปุ่มที่ใช้ได้เมื่อมีรายการถูกเลือก (`data-t5-need-check`)
- ฟอร์มขวา: `.t5-q` (วิธีตรวจ/คำถาม) · `.t5-alert--warn` (ล็อกแก้ไข) · `.t5-choices` (ผลการตรวจ) · `.t5-subchecks` + `.t5-seg` (ใช่ / บางส่วน / ไม่) · textarea 2 ช่อง · แนบรูป · `data-t5-autosave` แสดง "บันทึกฉบับร่างแล้ว HH:MM น." ที่หัวหน้า
- จอ ≤ 1360px หมวดกลายเป็นแถวเลื่อนแนวนอนด้านบน · ≤ 1100px ทุกช่องเรียงลงมา

### 4.3 หน้า login — `.t5-auth`
ซ้ายเป็นแผงส้มแนะนำระบบ (แบรนด์ หัวข้อ 3 ข้อดี ตัวเลข 3 ช่อง) ขวาเป็นการ์ดฟอร์ม · บนมือถือฟอร์มขึ้นก่อน

### 4.4 หน้า error — `.t5-error`
การ์ดกลางจอ เลขรหัสใหญ่ไล่สีส้ม-แดง + ค้นหา + ปุ่มกลับ + ลิงก์ลัด เปลี่ยนรหัส/ข้อความตามตารางใน comment หัวไฟล์

### 4.5 เอกสารพิมพ์ A4 — `print.html`
`<body class="t5-body t5-print-body">` → `.t5-print-bar` (บนจอเท่านั้น) → `.t5-sheet-wrap > article.t5-sheet[data-t5-fit]` = กระดาษ 1 แผ่น
- กระดาษพื้นขาวตัวเข้มเสมอแม้เปิดโหมดมืด · `@page` = A4 แนวตั้ง ขอบ 12 มม. · สีพิมพ์ออกตามจอ
- บนจอเล็ก `data-t5-fit` ย่อกระดาษให้พอดีจอ ตอนพิมพ์ใช้ขนาดจริง
- ทดสอบแล้ว: สั่งพิมพ์เป็น PDF ได้ 1 หน้าพอดี ถ้าเพิ่มเนื้อหาให้สั่งพิมพ์ดูว่ายังไม่ล้นไปหน้า 2

## 5. Design tokens (สรุป — ค่าเต็มอยู่ต้น `t5-ui.css`)

| token | สว่าง | มืด | ใช้กับ |
|---|---|---|---|
| `--t5-bg` (+ `--t5-glow-a/b`) | `#f4f5f8` | `#0f1218` | พื้นหน้า + แสงฟุ้ง |
| `--t5-surface` / `--t5-surface-2` | `#fff` / `#f7f8fa` | `#161a22` / `#1c212b` | การ์ด / แถว hover ช่องรอง |
| `--t5-text` / `--t5-text-2` / `--t5-muted` | `#1d2433` / `#3a4357` / `#667085` | `#e8ebf1` / `#c9cfda` / `#9aa3b2` | ตัวอักษร / เมนู ตาราง / ตัวอักษรรอง |
| `--t5-accent` | `#f97316` | `#fb923c` | แท่งกราฟ จุด เส้นเน้น (**ห้ามใช้เป็นสีตัวอักษรบนพื้นขาว**) |
| `--t5-accent-strong` | `#c9480a` | `#c2410c` | **พื้นปุ่มหลัก** ปุ่มกรองที่เลือก (ตัวอักษรขาวผ่าน AA) |
| `--t5-accent-ink` / `--t5-accent-soft` | `#c2410c` / `#fff2e8` | `#fdba74` / ส้มโปร่ง | ลิงก์ ตัวอักษรส้ม / พื้นเมนูที่เลือก การ์ดที่เลือก |
| `--t5-c-*` | ส้ม เหลือง ฟ้า เขียว แดง ชมพู ม่วง เทา | สว่างขึ้น | สีข้อมูลในกราฟ แถบ จุด (`.c-red` ฯลฯ ตั้ง `--c`) |
| `--t5-ink-*` | เข้มขึ้นจาก `--t5-c-*` | | ตัวเลขใหญ่บนการ์ด ไอคอน |
| `--t5-soft-*` / `--t5-on-*` | พื้นอ่อน / ตัวอักษร | | ป้าย `t5-tag`, `t5-status`, `t5-chip`, `t5-alert` |
| `--t5-r-lg` / `--t5-r-md` | 18px / 12px | | มุมการ์ด / มุมปุ่ม ช่องกรอก |

**สีสถานะ (ห้ามใช้ผิดความหมาย)**: รอมอบหมาย = ส้ม `t5-status--assign` · รอดำเนินการ = เหลือง `--pending` · กำลังดำเนินการ = ฟ้า `--progress` · เสร็จสิ้น = เขียว `--done` · ยกเลิก = เทา (ไม่ใส่ modifier) · เกินกำหนด = แดง (`--late`, `t5-due--late`, `t5-tag--red`)
**ความเร่งด่วน**: ด่วนมาก `t5-tag--red` · ด่วน `t5-tag--orange` · ปกติ `t5-tag` · ไม่เร่งด่วน `t5-tag--green`

## 6. คอมโพเนนต์

| คลาส | ใช้ทำอะไร | ดูตัวอย่างที่ |
|---|---|---|
| `t5-btn` (+ `--lg` `--sm` `--outline` `--ghost` `--danger` `--block`) | ปุ่ม: หลัก = ส้มทึบมีเงา (ไม่เกิน 1 ปุ่มต่อกลุ่ม) · outline = ปุ่มรองบน header | ทุกหน้า |
| `t5-icon-btn` (+ `__dot`) | ปุ่มไอคอน ต้องมี `aria-label` | header, ตาราง |
| `t5-pop-wrap` > `t5-pop` (`__head` `__list` `__item` `__sep` `__foot`) | กล่องแจ้งเตือน / เมนูผู้ใช้ | header, sidebar |
| `t5-crumbs` · `t5-title` · `t5-top__status` (`.is-saving` `.is-saved`) | เส้นทาง ชื่อหน้า สถานะบันทึก | header ทุกหน้า |
| `t5-nav__label` · `t5-nav__item` · `t5-nav__badge` (`--soft`) · `t5-nav__group` · `t5-nav-sub` · `t5-nav-sub__item` · `t5-nav__chev` | เมนูซ้าย + เมนูย่อย (§4.1) | ทุกหน้าที่มีเมนู |
| `t5-toolbar` · `t5-search` · `t5-kbd` · `t5-pills` · `t5-pill` (`aria-pressed`) | แถวค้นหา + ปุ่มกรอง + ปุ่มหลัก | dashboard, list |
| `t5-kpis` (+ `--compact`) · `t5-kpi` (+ `--orange` `--amber` `--blue` `--green` `--red` `--pink`) | การ์ดตัวเลข 6 ใบ | dashboard, list |
| `t5-card` (`__head` `__title` `__meta` `__sub` `__foot`) · `t5-count-pill` | กล่องเนื้อหา | ทุกหน้า |
| `t5-grid` (+ `--3` `--2` `--main` `--aside`) · `t5-stack` · `t5-row` · `t5-sp` | จัดวาง (aside = เนื้อหา + ข้าง 340px) | ทุกหน้า |
| `t5-hbar` (`__row` `__label` `__track` `__bar` `__val` `__axis`) | กราฟแท่งแนวนอน (`--v` = ความยาว %, `--ticks` = จำนวนช่องเส้น) | dashboard |
| `t5-cols` (`__axis` `__plot` `__group` `__bar` `--2` `__labels`) | กราฟแท่งคู่ | dashboard |
| `t5-donut[data-t5-donut]` + `t5-legend` (`li.c-สี[data-v]`) | วงโดนัท (วาดจากตัวเลขใน legend) | dashboard |
| `t5-table-wrap` · `t5-table` · `t5-card--table` | ตาราง — คอลัมน์ `t5-col-opt` หายก่อน `t5-col-opt2` หายถัดไปตามความกว้างการ์ด แล้วกลายเป็นการ์ดเมื่อการ์ดแคบกว่า ~900px (ใส่ `data-label` ทุก `td`) | dashboard, list |
| `t5-job` (`__title` `__sub`) · `t5-tag` · `t5-status` · `t5-meter` (`--over`) · `t5-cost` · `t5-count` · `t5-due` (`--late`) · `t5-who` · `t5-row-actions` | ช่องในตาราง | dashboard, list |
| `t5-key` | คำอธิบายสีแบบจุด | dashboard |
| `t5-queue` · `t5-queue__item` (`__code` `__title` `__meta` `__time` `__miss`) | คิวรอตรวจ / อนุมัติ | dashboard |
| `t5-filterbar` · `t5-bulk` · `t5-pager` · `t5-empty` · `t5-table__check` | ตัวกรอง select · แถบเลือกหลายแถว · เลขหน้า · ไม่พบข้อมูล · ช่อง checkbox | list |
| `t5-form` · `t5-form-grid` (`--3`) · `t5-span-2` · `t5-fsec__head` (`__num` `__title` `__desc`) | โครงฟอร์ม ส่วนมีเลขกำกับ | form |
| `t5-field` · `t5-label` · `t5-req` · `t5-opt` · `t5-hint` · `t5-field__row` · `t5-field__count` · `t5-field__err` | ช่องกรอก 1 ช่อง (radio/checkbox หลายตัวใช้ `<fieldset class="t5-field">` + `<legend class="t5-label">`) | form |
| `t5-input` · `t5-select` · `t5-textarea` (+ `--sm`) · `t5-check` | ตัวกรอก | form |
| `t5-choices` (+ `--3`) · `t5-choice` | ตัวเลือกแบบการ์ด (radio) — ที่เลือกเป็นกรอบส้ม | form, checklist, detail |
| `t5-seg` | ปุ่มตอบสั้นแบบ ใช่ / บางส่วน / ไม่, ความเร่งด่วน (radio) | form, checklist |
| `t5-upload` · `t5-files` · `t5-file` | แนบไฟล์ (ลากวางได้) | form, checklist |
| `t5-date` (+ `__btn`) · `t5-cal` | วันที่ **พ.ศ.** พร้อมปฏิทินไทย | form |
| `<select data-t5-combo>` → `t5-combo` | ช่องเลือกที่ **พิมพ์ค้นหาได้** — ใช้เมื่อตัวเลือกเกิน ~10 รายการ (`<optgroup>` = หัวกลุ่ม คำที่ตรงไฮไลต์สีเหลือง) select ตัวจริงยังอยู่ในฟอร์ม · ไม่ `required` = ตัวเลือกค่าว่างเลือกได้ | form, list |
| `t5-pass` · `t5-pass__btn` | รหัสผ่าน + ปุ่มแสดง/ซ่อน | login |
| `t5-alert` (+ `--danger` `--warn` `--info` `--success`) | ข้อความแจ้ง / สรุปข้อผิดพลาด / ล็อกแก้ไข | form, checklist, login |
| `t5-actions` (+ `__text`) | แถบปุ่มท้ายฟอร์มติดขอบล่างจอ | form |
| `t5-tips` | รายการคำแนะนำมีไอคอนถูก | form |
| `t5-steps` (`li.is-done` `li.is-now`) | แถบขั้นตอนของงาน | detail |
| `t5-dl` (+ `--1`) · `t5-quote` · `t5-photos` · `t5-photo` · `t5-kv` | หัวข้อ–ค่า · คำพูดผู้แจ้ง · รูป · บรรทัดซ้าย–ขวา | detail, form |
| `t5-timeline` (`li` ตั้ง `--c`) | ประวัติ | detail, form |
| `t5-person` · `t5-avatar` (+ `--blue` `--green`) | ผู้เกี่ยวข้อง | detail |
| `t5-dialog` (`__head` `__ic` `__title` `__body` `__foot`) | หน้าต่างยืนยัน (`<dialog>`) | detail |
| `t5-assess` (`__meta` `__due` `__note`) · `t5-progress3` · `t5-progress__top` · `t5-bar` | สรุปงานตรวจ + แถบความคืบหน้า | checklist |
| `t5-work` · `t5-clauses` · `t5-clause` · `t5-items-card` · `t5-items` · `t5-item` (`__check` `__code` `__due` `__title` `__meta`) · `t5-chip` (+ `--orange` `--green` `--red` `--blue`) · `t5-workbar` | หน้าทำงาน 3 ช่อง (§4.2) | checklist |
| `t5-detail` (`__top` `__code` `__sheet` `__title`) · `t5-q` · `t5-qsec` · `t5-subchecks` · `t5-subcheck` | ฟอร์มคำตอบช่องขวา | checklist |
| `t5-auth` (`__intro` `__body` `__title` `__list` `__stats` `__side` `__card`) · `t5-divider` | หน้า login | login |
| `t5-error` (`__card` `__code` `__title` `__lead` `__links`) | หน้า error | error |
| `t5-print-bar` · `t5-sheet` · `t5-doc-head` · `t5-doc-meta` · `t5-doc-sec` (`__title` มีเลขในกล่องส้ม) · `t5-doc-grid` · `t5-doc-box` (`--quote`) · `t5-doc-checks` / `t5-doc-check` (`.is-on`) · `t5-doc-table` · `t5-doc-num` · `t5-doc-line` · `t5-doc-sign` · `t5-doc-foot` | เอกสารพิมพ์ A4 (§4.5) | print |
| `t5-placeholder` | กรอบว่างสำหรับหน้าใหม่ | starter |
| `t5-num` · `t5-muted` · `t5-sr-only` · `t5-toast` | ตัวเลขกว้างเท่ากัน · ตัวอักษรรอง · ซ่อนแต่ screen reader อ่าน · ข้อความลอย | ทุกหน้า |

ไอคอน: `<svg class="t5-ic t5-ic--blue" aria-hidden="true"><use href="#t5-i-NAME"></use></svg>` (`t5-ic--sm` 15px) ดูรายชื่อด้วย `T5.icons` ในคอนโซล — ห้ามใช้ emoji แทนไอคอน

## 7. JavaScript (`window.T5`)

ใส่ attribute แล้วทำงานเอง ไม่ต้องเขียน JS ในหน้า:

| attribute | ทำอะไร |
|---|---|
| `data-t5-theme-toggle` | สลับโหมดสว่าง/มืด (localStorage `t5-theme`) |
| `data-t5-menu` · `data-t5-scrim` | จอกว้าง = ย่อเมนูเหลือไอคอน (localStorage `t5-side`) · จอ ≤ 1024px = เปิด/ปิดลิ้นชักเมนู |
| `data-t5-sub` (+ `aria-controls`) | เปิด/ปิดเมนูย่อย (localStorage `t5-nav`) |
| `data-t5-pop="id"` | เปิด/ปิด `.t5-pop#id` (คลิกนอก หรือ Esc เพื่อปิด) |
| `data-t5-fullscreen` | เต็มจอ / ออกจากเต็มจอ |
| `data-t5-filters="listId"` + ปุ่ม `data-t5-filter="key"` | กรองแถวใน `#listId` ที่ `data-t5-kind` มีคำนั้น (`all` = ไม่กรอง) · มีหลายกลุ่มชี้รายการเดียวกันได้ (ใช้ร่วมกันแบบ "และ") · กลุ่มที่มี `data-t5-current` ใช้ `aria-current` แทน `aria-pressed` |
| `data-t5-search="listId"` · `data-t5-match="listId"` · `data-t5-clear="listId"` | ช่องค้นหาข้อความ · select กรองตามค่า · ปุ่มล้างตัวกรองทั้งหมด |
| `data-t5-filter-count="listId"` · `data-t5-empty="listId"` | จำนวนแถวที่เห็น · กล่อง "ไม่พบ" |
| `data-t5-check="listId"` · `data-t5-check-all="listId"` · `data-t5-bulk="listId"` (+ `data-t5-bulk-keep`) · `data-t5-bulk-count` · `data-t5-need-check` · `data-t5-bulk-clear="listId"` | เลือกหลายรายการ + แถบคำสั่ง (ใช้ได้ทั้งตารางและรายการการ์ด) |
| `data-t5-pick="group"` + `data-t5-fill='{"slot":"ข้อความ"}'` · `data-t5-detail="group"` · `data-t5-slot="slot"` | เลือกรายการแล้วแสดงในช่องรายละเอียด (master–detail) |
| `<form novalidate data-t5-validate>` + `[data-t5-summary]` | ตรวจ `required` `pattern` `type=email` แสดงข้อผิดพลาดใต้ช่องและในกล่องสรุป (กดลิงก์ในกล่องเพื่อไปที่ช่อง) |
| `data-t5-msg` · `data-t5-msg-format` | ข้อความเมื่อว่าง · เมื่อรูปแบบผิด |
| `data-t5-ok="ข้อความ"` · `data-t5-next="url"` · `data-t5-reset` | หลังผ่าน: toast · ไปหน้าถัดไป · ล้างฟอร์ม (**ต้นแบบเท่านั้น** ระบบจริง submit ไป server) |
| `data-t5-autosave="statusId"` บน `<form>` | แสดง "กำลังบันทึก…" → "บันทึกฉบับร่างแล้ว HH:MM น." ใน `#statusId` (ระบบจริงต่อ AJAX บันทึกร่างเอง) |
| `data-t5-counter` (+ `maxlength`) · `data-t5-files` | ตัวนับตัวอักษร · แสดงชื่อไฟล์ที่เลือก |
| `data-t5-date="YYYY-MM-DD"` บน `.t5-date` | ปฏิทินไทย ค่า `วว/ดด/ปปปป` (พ.ศ.) · ค่าใน attribute = "วันนี้" สำหรับตัวอย่าง (ระบบจริงปล่อยว่าง) |
| `data-t5-combo` บน `<select>` | พิมพ์ค้นหา · ↓ เปิด · ↑↓ เลื่อน · Enter เลือก · Esc ปิด · ลบข้อความ = ล้างค่า |
| `data-t5-reveal="inputId"` | แสดง/ซ่อนรหัสผ่าน |
| `data-t5-open="dialogId"` · `data-t5-close` | เปิด/ปิด `<dialog class="t5-dialog">` |
| `data-t5-print` · `data-t5-fit` | สั่งพิมพ์ · ย่อกระดาษ A4 ให้พอดีจอเล็ก |
| `data-t5-donut` | วาดวงโดนัทจาก legend ข้าง ๆ (วาดใหม่เองเมื่อเปลี่ยนโหมดสี) |
| `data-t5-demo="ข้อความ"` | toast แทนการทำงานจริง — **ลบทิ้งในระบบจริง** |
| Ctrl/Cmd + K | ไปที่ช่องค้นหาแรกของหน้า |

ฟังก์ชัน: `T5.theme.get()` / `T5.theme.set('dark')` · `T5.toast(msg)` · `T5.filter(listId)` (เรียกหลังเติมแถวด้วย AJAX) · `T5.checks(listId)` · `T5.pick(el)` · `T5.validate(form)` · `T5.date.format(date)` / `T5.date.parse('16/05/2568')` · `T5.combo.init(selectEl)` / `T5.combo.sync()` · `T5.donut()` · `T5.side.toggle()` / `T5.side.drawer(true|false)` / `T5.side.rail(true|false)`

## 8. เลือกหน้าต้นแบบให้ตรงงาน

| งาน | ลอกจาก |
|---|---|
| หน้าแรกหลัง login / ภาพรวม ตัวชี้วัด กราฟ คิวงาน | `dashboard.html` |
| รายการ + ค้นหา + ตัวกรอง + ตาราง + เลือกหลายแถว | `list.html` |
| เพิ่ม/แก้ไขข้อมูล | `form.html` |
| ดูรายละเอียด 1 รายการ + ประวัติ + อนุมัติ/ปิดงาน | `detail.html` |
| ไล่ตอบ/ตรวจทีละข้อ: แบบตรวจเช็ก แบบประเมิน ตรวจรับ อนุมัติเป็นชุด | `checklist.html` |
| เข้าสู่ระบบ | `login.html` |
| ไม่พบหน้า / ไม่มีสิทธิ์ / ระบบขัดข้อง | `error.html` |
| เอกสารสำหรับพิมพ์ / บันทึก PDF / แบบฟอร์มที่ต้องเซ็น | `print.html` |
| หน้าอื่น ๆ | `starter.html` แล้วหยิบส่วนประกอบจากหน้าข้างบน |

## 9. ข้อควรรู้

- **ส้มมี 3 ระดับ ใช้ให้ถูก**: `--t5-accent` (ส้มสด) สำหรับแท่งกราฟ/จุด/เส้นเท่านั้น · ตัวอักษรส้มใช้ `--t5-accent-ink` · พื้นที่มีตัวอักษรขาวใช้ `--t5-accent-strong`
- หน้าหนึ่งมีปุ่มส้มทึบ (ปุ่มหลัก) ได้ไม่เกิน 1–2 ปุ่ม ที่เหลือใช้ `--ghost` หรือ `--outline`
- **วันที่แสดงเป็น พ.ศ.** (`15/05/2568`, `15 พ.ค. 2568`) เสมอ ส่งเข้า server ให้แปลงเป็น ค.ศ. (`T5.date.parse`)
- ต้องใช้เบราว์เซอร์รุ่นใหม่: `:has()` (Chrome/Edge 105+, Firefox 121+, Safari 15.4+), container query และ `color-mix()` (Chrome/Edge 111+, Firefox 113+, Safari 16.2+), `<dialog>` — ถ้าเบราว์เซอร์เก่ากว่านี้ ตารางจะเลื่อนแนวนอนแทนการซ่อนคอลัมน์
- ข้อมูลตัวอย่าง (SMMS, บริษัท ตัวอย่าง จำกัด, ชื่อคน, เบอร์ 1150, เลขครุภัณฑ์) ห้ามหลุดเข้าระบบจริง
- ฟอร์มทุกฟอร์มต้องตรวจซ้ำที่ server และส่งด้วย POST + CSRF token · ออกจากระบบด้วย POST · อย่าใส่ข้อมูลส่วนบุคคลใน URL
- localStorage ที่ชุดนี้ใช้: `t5-theme` (โหมดสี) · `t5-side` (ย่อเมนู) · `t5-nav` (เมนูย่อยที่เปิดไว้) — เป็นค่าความสะดวกของผู้ใช้แต่ละเครื่องเท่านั้น
- ถ้าต้องการส่วนที่ชุดนี้ยังไม่มี ให้ยืม "แนวคิด" จาก template อื่นแล้วเขียนเป็นคลาส `t5-` ใหม่ใน `t5-ui.css` (ห้าม copy คลาส `ds-` `t2-` `t3-` `t4-` มาใช้)

## 10. Prompt สำเร็จรูป (สั่ง AI ให้ทำระบบด้วย Template 5)

```text
พัฒนาระบบ "{system_name}" ({คำอธิบายสั้น ๆ})
UI ทั้งหมดใช้ Template 5 ที่ C:\inetpub\wwwroot\template\template5\ เท่านั้น

ก่อนเริ่ม อ่านให้ครบ:
- C:\inetpub\wwwroot\template\template5\README.md
- หน้าต้นแบบใน C:\inetpub\wwwroot\template\template5\pages\ : dashboard, list, form, detail, checklist, login, error, print, starter
- comment หัวไฟล์ assets\t5-ui.css และ assets\t5-ui.js

ข้อกำหนด UI:
- โหลด /template/template5/assets/t5-ui.css และ t5-ui.js ตาม README §3 และ <body class="t5-body">
- ทำ layout กลางจาก sidebar + header + footer ของ starter.html ครั้งเดียว ชื่อหน้าและเส้นทางอยู่ใน header.t5-top
- แต่ละหน้าลอกโครง markup จากหน้าต้นแบบที่ตรงที่สุด (README §8) ห้ามออกแบบ UI เอง
- ใช้เฉพาะคลาส t5- ที่มีใน t5-ui.css, สีจาก token --t5-* เท่านั้น, ห้ามปนคลาสของ template อื่น (ds-, t2-, t3-, t4-)
- สีสถานะและความเร่งด่วนตาม README §5, ตัวอักษรส้มใช้ --t5-accent-ink
- ภาษาไทย, วันที่ พ.ศ. ด้วย .t5-date, รองรับมือถือ (ตารางใส่ data-label ทุกช่อง, คอลัมน์รองใส่ t5-col-opt / t5-col-opt2)
- select ที่มีตัวเลือกเกิน ~10 รายการใส่ data-t5-combo; เมนูซ้ายที่มีหน้าย่อยใช้เมนูย่อย (README §4.1)
- งานที่ต้องตอบ/ตรวจทีละข้อ ใช้หน้าทำงาน 3 ช่องตาม checklist.html (README §4.2)
- เอกสารที่ต้องพิมพ์/เซ็นทำตาม print.html (A4 หน้าเดียว ทดสอบด้วยการสั่งพิมพ์จริง)
- ลบ data-t5-demo / data-t5-ok / data-t5-next ออกจากระบบจริง; ข้อความตัวอย่างห้ามหลุดเข้าระบบ

ข้อมูลระบบ:
- stack: {Laravel + Blade / PHP + MySQL / ASP.NET / ...}
- ชื่อระบบบนเมนูซ้าย: "{short_name}" / "{full_name}"   หน่วยงาน: "{agency}"
- เมนูซ้าย (กลุ่ม A/B/C > รายการ > เมนูย่อย): {เช่น A · งานของฉัน > แดชบอร์ด, รายการคำขอ ; C · รายงาน > สรุปรายเดือน}
- งานที่ต้องตรวจ/ตอบทีละข้อ (ถ้ามี): {ชื่อแบบฟอร์ม หมวด จำนวนข้อ คำตอบที่เป็นไปได้}
- เอกสารที่ต้องพิมพ์: {เช่น ใบคำขอ, ใบสั่งงาน — หัวกระดาษ ช่องลงนาม}
- หน้าและข้อมูล: {ชื่อหน้า, แบบหน้า (dashboard/list/form/detail/checklist), ฟิลด์/คอลัมน์, สถานะ, ปุ่ม}
- ผู้ใช้/สิทธิ์: {บทบาท และสิ่งที่แต่ละบทบาททำได้}

ขั้นตอน: เสนอแผน (โครงไฟล์ + รายการหน้า) ให้ฉันอนุมัติก่อน แล้วทำ layout → ทีละหน้า
```
