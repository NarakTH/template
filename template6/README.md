# Template 6 — ชุด UI แบบ "Soft shelf" ฟ้าอ่อน + ภาพดินปั้น 3 มิติ (t6-ui v1.0)

> **สรุป 3 บรรทัด**
> 1. หน้าตาได้แรงบันดาลใจจากหน้าแรกของ bookscap.com (ผู้ใช้ขอเมื่อ 4 ธ.ค. 2569) — พื้นฟ้าขาว แถบเมนูบนแบบกระจกฝ้า เมนูเม็ดยา (ไม่มีเมนูซ้าย) หัวข้อตัวใหญ่ การ์ดขาวมุมโค้งมาก แผงฟ้าอ่อนวางภาพ 3 มิติแบบดินปั้น ปุ่มเม็ดยาสีเกือบดำ
> 2. แยกจาก Template 1–5 ทั้งหมด: คลาสขึ้นต้น `t6-` ไฟล์หลักคือ `assets/t6-ui.css` + `assets/t6-ui.js` (`window.T6`) + ภาพ `assets/art/*.svg` ไม่ต้อง build ไม่พึ่ง framework
> 3. ชื่อระบบ (SMMS) ชื่อคน เลขที่ใบแจ้ง และตัวเลขทั้งหมดเป็น **ข้อมูลสมมติ** ชุดเดียวกับ Template 1, 3, 4, 5 เพื่อเปิดเทียบกันได้ — ต้องแทนที่ทั้งหมดก่อนใช้งานจริง

---

## 1. ที่มา และสิ่งที่ต่างจากต้นฉบับ

| เรื่อง | ทำอย่างไร |
|---|---|
| สี มุมโค้ง โทน | พื้น `#f4f7fd` + แสงฟุ้งฟ้าจาง ๆ · การ์ดขาวมุม 26px เงาต่ำนุ่ม · แผงฟ้าอ่อน `#e8effc` · สีหลักน้ำเงิน `#2f66d8` · ปุ่มหลักเป็นเม็ดยาสีเกือบดำ `--t6-ink` (โหมดมืดกลับเป็นเม็ดยาสีขาว) |
| องค์ประกอบเด่น | แถบเมนูบนติดจอแบบกระจกฝ้า เมนูที่เลือกเป็นเม็ดยาฟ้าอ่อน · หัวข้อใหญ่ Prompt 600 ตัวชิด · การ์ดขั้นตอนมีเลขในวงกลมฟ้า · รายการมีไอคอนถูกสีฟ้า · คำถามพับเปิดด้วยปุ่ม "+" · แถบปิดท้ายสีฟ้าอ่อน · ภาพประกอบลอยขึ้นลงช้า ๆ |
| ฟอนต์ | **Prompt** 500/600/700 สำหรับหัวข้อและตัวเลข + **IBM Plex Sans Thai** 400–700 สำหรับเนื้อความ (Google Fonts) |
| ภาพประกอบ | วาดขึ้นใหม่ทั้งหมดเป็น SVG 11 ไฟล์ใน `assets/art/` (ประแจ เฟือง กล่อง คลิปบอร์ด ปฏิทิน กราฟ หนังสือ เอกสาร แว่นขยาย ตราประทับ สายฟ้า) — **ไม่ได้ใช้** มาสคอต โลโก้ รูป หรือข้อความของต้นฉบับ |
| เนื้อหา | ระบบแจ้งซ่อมสมมติ (SMMS) ไม่ใช่ร้านหนังสือ — เอาแค่ "ภาษาภาพ" มาใช้ |
| เพิ่มจากต้นฉบับ | ต้นฉบับเป็นหน้าแนะนำสินค้าหน้าเดียว ชุดนี้เพิ่มทุกอย่างที่ระบบงานต้องมี: ตาราง + ตัวกรอง + เลือกหลายแถว · ฟอร์มพร้อมตรวจช่องบังคับ · ปฏิทินไทย · select แบบพิมพ์ค้นหา · หน้าต่างยืนยัน · login / error · เอกสาร A4 · โหมดมืด · รองรับมือถือ |

## 2. ไฟล์

```
template6/
├─ README.md            คู่มือนี้
├─ assets/
│  ├─ t6-ui.css         token + โครงหน้า + คอมโพเนนต์ทั้งหมด (คลาส t6-)
│  ├─ t6-ui.js          ไอคอน + พฤติกรรมทั้งหมด (window.T6)
│  └─ art/              ภาพประกอบ SVG 11 ไฟล์ (bolt book box calendar chart clipboard docs gear magnifier seal wrench)
└─ pages/
   ├─ dashboard.html    ภาพรวม: ทักทาย + การ์ดตัวเลขมีภาพ + การ์ดขั้นตอน 3 ใบ + รายการงาน + คิว + กราฟ + PM + ทางลัด + คำถามพบบ่อย + แถบปิดท้าย
   ├─ list.html         รายการ: หัวหน้า + แถบตัวเลขสถานะ + ค้นหา + ปุ่มกรอง + ตัวกรอง select + ตาราง + เลือกหลายแถว + เลขหน้า
   ├─ form.html         ฟอร์ม: 3 ส่วนมีเลขกำกับ + ตรวจช่องบังคับ + ปฏิทินไทย + พิมพ์ค้นหาใน select + แนบรูป + ขั้นตอนการกรอกด้านข้าง
   ├─ detail.html       รายละเอียด: แถบขั้นตอน + ข้อมูล + รูป + ประวัติ + เพิ่มบันทึก + ผู้เกี่ยวข้อง + SLA + ครุภัณฑ์ + หน้าต่างปิดงาน
   ├─ login.html        เข้าสู่ระบบ (ไม่มีเมนู)
   ├─ error.html        404 (ใช้แบบเดียวกันกับ 403 / 500 / 503)
   ├─ print.html        เอกสารพิมพ์ A4 (ใบแจ้งซ่อม / ใบสั่งงาน) พร้อมแถบ "พิมพ์" บนจอ
   └─ starter.html      หน้าเปล่าสำหรับเริ่มหน้าใหม่ (เมนูบน + หัวหน้า + ท้ายหน้า)
```

เปิดดูบน IIS เครื่องนี้: `http://localhost/template/template6/pages/dashboard.html`

## 3. การติดตั้งใน `<head>`

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Thai:wght@400;500;600;700&family=Prompt:wght@500;600;700&display=swap">
<link rel="stylesheet" href="/template/template6/assets/t6-ui.css">
<script src="/template/template6/assets/t6-ui.js"></script>   <!-- ไม่ใส่ defer: ตั้งโหมดสีก่อนวาดหน้า -->
```

`<body class="t6-body">` เสมอ — สไตล์พื้นฐานผูกกับคลาสนี้ และ reset ทั้งหมดเขียนด้วย `:where()` จึงไม่ทับคลาส `t6-` และไม่ไปชนกับ CSS อื่นในระบบเดิม
ไอคอนไม่ต้องวางเอง: `t6-ui.js` ใส่ sprite ให้ตอนโหลดหน้า ใช้ `<svg class="t6-ic" aria-hidden="true"><use href="#t6-i-NAME"></use></svg>`
ภาพประกอบอ้างด้วย path ของชุดนี้ เช่น `/template/template6/assets/art/wrench.svg`

## 4. โครงหน้า

### 4.1 หน้าหลัง login (dashboard, list, form, detail, starter)

```html
<body class="t6-body">
<a class="t6-skip" href="#t6-main">ข้ามไปยังเนื้อหา</a>
<header class="t6-top">
  <div class="t6-top__in">
    a.t6-brand · nav.t6-nav#t6-nav (a.t6-nav__link) · div.t6-top__end (ค้นหา · โหมดสี · แจ้งเตือน · ผู้ใช้ · ปุ่มหลัก · ☰)
  </div>
</header>
<main class="t6-wrap t6-main" id="t6-main">
  <section class="t6-pagehead"> เส้นทาง · h1.t6-h1 · คำอธิบาย · ปุ่มของหน้า | ภาพประกอบ </section>
  …เนื้อหา…
  <footer class="t6-foot"> … </footer>
</main>
</body>
```

- **ลอกแถบเมนูบน (`header.t6-top`) จาก `starter.html` ทั้งก้อน** แล้วทำเป็น layout กลางครั้งเดียว — ในหน้าตัวอย่างก้อนนี้ถูกคัดลอกไว้ 5 หน้า ถ้าแก้เมนูต้องแก้ให้ครบ
- เมนูเป็นลิงก์แนวนอน `a.t6-nav__link` (ไอคอน + ข้อความ) ไม่มีเมนูย่อย — **ไม่ควรเกิน 5–6 เมนู** ถ้าระบบมีหน้ามากกว่านั้นให้รวมเป็นหน้ากลุ่ม หรือเลือก Template 4/5 ที่มีเมนูซ้าย
- เมนูของหน้าปัจจุบันใส่ `aria-current="page"` (หน้าลูก เช่น รายละเอียด ฟอร์ม ให้ไฮไลต์เมนูแม่) · ตัวเลขบนเมนู `span.t6-nav__count` (ส้มแดง = ต้องรีบดู) ใส่ `aria-label` บอกความหมาย
- ปุ่มหลักของทั้งระบบ (เช่น "แจ้งซ่อมใหม่") อยู่ท้ายแถบเป็น `a.t6-btn.t6-btn--ink.t6-top__cta` ข้อความอยู่ใน `<span>` เพราะจอ ≤ 700px เหลือแต่ไอคอน
- จอ ≤ 1180px ชื่อผู้ใช้เหลือแต่รูป · ≤ 1040px เมนูซ่อนอยู่หลังปุ่ม ☰ (`data-t6-menu`) และเปิดเป็นกล่องลอยใต้แถบ · ≤ 560px ปุ่มค้นหาหายไป ปุ่มเล็กลง
- หัวหน้า `.t6-pagehead` = ซ้าย: `ol.t6-crumbs` · `.t6-pagehead__meta` (ป้ายเลขที่/สถานะ ถ้ามี) · `h1.t6-h1` · `p.t6-pagehead__lead` · `.t6-pagehead__actions` — ขวา: `.t6-pagehead__art` (ภาพประกอบ ซ่อนเองบนจอเล็ก)

### 4.2 ภาพประกอบ (`.t6-art` · `.t6-orb` · `.t6-spark`)

```html
<div class="t6-pagehead__art" aria-hidden="true">
  <span class="t6-orb" style="width:156px;aspect-ratio:1;left:56px;top:8px"></span>
  <img class="t6-art" src="…/art/chart.svg" alt="" style="width:120px;left:62px;top:28px;--r:-4deg">
  <img class="t6-art" src="…/art/book.svg"  alt="" style="width:74px;left:0;top:84px;--r:-10deg;--d:-3s">
</div>
```

- `.t6-art` วางแบบ absolute ในกล่องที่เป็น `position:relative` ตำแหน่ง/ขนาดใส่เป็น style · `--r` = เอียง · `--d` = หน่วงจังหวะลอย (ให้แต่ละภาพไม่ลอยพร้อมกัน)
- `.t6-orb` วงกลมฟ้าจางด้านหลัง · `svg.t6-spark` (+ `--blue`) ประกายดาว · `.t6-bead` (+ `--blue` `--sun`) จุดกลมเล็ก
- ภาพเป็นของตกแต่ง: ใส่ `alt=""` + `aria-hidden="true"` เสมอ · 1 จุดไม่เกิน 2–3 ภาพ · ไม่ใส่ภาพในตาราง/ฟอร์ม (ยกเว้นกล่องแนบไฟล์และหน้าว่าง) · ผู้ใช้ที่ตั้งค่าลดการเคลื่อนไหว ภาพจะหยุดลอย
- ภาพใหม่: วาด SVG ขนาด 160×160 โทนเดียวกัน (ไล่สีนุ่ม มีไฮไลต์ ไม่มีเส้นขอบดำ) แล้ววางใน `assets/art/` — ห้ามใช้รูปจากอินเทอร์เน็ตที่ไม่มีสิทธิ์

### 4.3 หน้า login — `.t6-auth`
`header.t6-auth-top` (แบรนด์ + โหมดสี) → `main.t6-auth` = ซ้าย `.t6-auth__intro` (ป้าย หัวข้อใหญ่ ข้อดี 3 ข้อ ตัวเลข 3 เม็ด) · ขวา `.t6-auth__side` (วงกลม + ภาพ 2 ภาพ + `.t6-auth__card` ฟอร์ม) → `footer.t6-auth-foot` · บนจอ ≤ 900px ฟอร์มขึ้นก่อน

### 4.4 หน้า error — `.t6-error`
ภาพประกอบกลางจอ + เลขรหัสใหญ่สีน้ำเงิน + หัวข้อ + ค้นหา + ปุ่มกลับ + ลิงก์ลัด เปลี่ยนรหัส/ข้อความ/ภาพตามตารางใน comment หัวไฟล์

### 4.5 เอกสารพิมพ์ A4 — `print.html`
`<body class="t6-body t6-print-body">` → `.t6-print-bar` (บนจอเท่านั้น) → `.t6-sheet-wrap > article.t6-sheet[data-t6-fit]` = กระดาษ 1 แผ่น
- กระดาษพื้นขาวตัวเข้มเสมอแม้เปิดโหมดมืด · `@page` = A4 แนวตั้ง ขอบ 12 มม. · สีพิมพ์ออกตามจอ · ไม่มีภาพประกอบบนกระดาษ
- บนจอเล็ก `data-t6-fit` ย่อกระดาษให้พอดีจอ ตอนพิมพ์ใช้ขนาดจริง
- ทดสอบแล้ว: สั่งพิมพ์เป็น PDF ได้ 1 หน้าพอดีทั้งโหมดสว่างและมืด ถ้าเพิ่มเนื้อหาให้สั่งพิมพ์ดูว่ายังไม่ล้นไปหน้า 2

## 5. Design tokens (สรุป — ค่าเต็มอยู่ต้น `t6-ui.css`)

| token | สว่าง | มืด | ใช้กับ |
|---|---|---|---|
| `--t6-bg` / `--t6-glow` | `#f4f7fd` / `#e3ecfc` | `#0d121d` / `#15203a` | พื้นหน้า / แสงฟุ้ง |
| `--t6-surface` | `#fff` | `#151c2b` | การ์ด |
| `--t6-tint` / `--t6-tint-2` | `#e8effc` / `#dae5fa` | `#1b2539` / `#24314c` | แผงฟ้าอ่อน ปุ่ม soft ช่องกรอก / hover |
| `--t6-ink` / `--t6-ink-2` / `--t6-muted` / `--t6-faint` | `#1b2130` / `#384156` / `#5b6476` / `#7c869a` | สว่างขึ้น | ตัวอักษร (ink = พื้นปุ่มหลักด้วย) |
| `--t6-line` | `#e4eaf5` | `#232d42` | เส้นแบ่ง |
| `--t6-accent` / `--t6-accent-2` | `#2f66d8` / `#5b8cf2` | `#7aa3ff` / `#9dbcff` | ลิงก์ เลขขั้นตอน ไอคอนถูก กราฟ เส้นโฟกัส |
| `--t6-coral` / `--t6-sun` | `#ef6c4d` / `#f5b53b` | | จุดแจ้งเตือน ตัวเลขบนเมนู / ประกายดาว |
| `--t6-{blue,green,amber,red,violet}-soft` + `-ink` · `--t6-grey-soft/-ink` | พื้นอ่อน + ตัวอักษรเข้ม | พื้นเข้ม + ตัวอักษรอ่อน | ป้าย `t6-chip` `t6-alert` ไอคอนในตาราง |
| `--t6-green` `--t6-amber` `--t6-red` | สีทึบ | | จุด แถบ meter ความเร่งด่วน |
| `--t6-r-xl` / `-lg` / `-md` / `-sm` | 34 / 26 / 20 / 14px | | กล่องใหญ่ / การ์ด / แผง ช่องกรอก / ปุ่มเล็ก |
| `--t6-shadow` / `--t6-shadow-lg` / `--t6-art-shadow` | เงานุ่มต่ำ | เข้มขึ้น | การ์ด / การ์ดลอย login / เงาภาพประกอบ |
| `--t6-wrap` / `--t6-top-h` | 1200px / 70px | | ความกว้างเนื้อหา / ความสูงแถบบน |

**สีสถานะ (ห้ามใช้ผิดความหมาย)**: รอ (รอมอบหมาย รอช่าง รออะไหล่ รออนุมัติ) = เหลือง `t6-chip--amber` · กำลังดำเนินการ = ฟ้า `t6-chip--blue` · รอตรวจรับ / เสร็จสิ้น = เขียว `t6-chip--green` · เกินกำหนด = แดง `t6-chip--red`, `t6-due--late` · ยกเลิก / อื่น ๆ = เทา `t6-chip` (ไม่ใส่ modifier)
**ความเร่งด่วน** (`.t6-prio` แถบ 3 ขีด): ด่วนมาก `t6-prio--critical` (แดง 3 ขีด) · ด่วน `t6-prio--high` (เหลือง 2 ขีด) · ปกติ `t6-prio--normal` (ฟ้า 1 ขีด) · ไม่เร่งด่วน `t6-prio` (ขีดเทา)
**สีไอคอนประเภท** (`t6-tic`, `t6-job__ic`: ฟ้า/เขียว/เหลือง/ม่วง/เทา) แยกประเภทของ ไม่ได้บอกสถานะ

## 6. คอมโพเนนต์

| คลาส | ใช้ทำอะไร | ดูตัวอย่างที่ |
|---|---|---|
| `t6-btn` (+ `--ink` `--soft` `--white` `--ghost` `--danger` `--lg` `--sm` `--block`) | ปุ่มเม็ดยา: ink = หลัก (ไม่เกิน 1 ปุ่มต่อกลุ่ม) · soft = รองพื้นฟ้าอ่อน · white = บนแผงฟ้า · ghost = เส้นขอบ | ทุกหน้า |
| `t6-icon-btn` (+ `--sm` `--plain` · `__dot`) · `t6-link` | ปุ่มไอคอน (ต้องมี `aria-label`) · ลิงก์ตัวอักษรน้ำเงินมีลูกศร | แถบบน ตาราง |
| `t6-pop-wrap` > `t6-pop` (+ `--sm` · `__head` `__list` `__item` `__sep` `__who`) | กล่องแจ้งเตือน / เมนูผู้ใช้ | แถบบน |
| `t6-chip` (+ `--amber` `--blue` `--green` `--red` `--violet` `--plain`) · `t6-badge` · `t6-dot` (+ สี, `--pulse`) | ป้ายสถานะมีจุด · ป้ายขาวลอย · จุดสี | ทุกหน้า |
| `t6-pagehead` (`__meta` `__lead` `__actions` `__art`) · `t6-crumbs` · `t6-h1` `t6-h2` `t6-h3` | หัวหน้าของหน้าใน | list form detail starter |
| `t6-hero` (`__title` `__lead` `__actions` `__note`) · `t6-stage` · `t6-minis` | หัวหน้าแรกแบบทักทาย + แผงภาพ + การ์ดเล็กลอย | dashboard |
| `t6-sec` (`__head` `--center`) · `t6-card` (`__head` `__title` `__foot` · `--col`) · `t6-grid-3` · `t6-grid-main` · `t6-grid-aside` · `t6-aside` (+ `--sticky`) · `t6-col` · `t6-stack` · `t6-row` · `t6-sp` | กล่องและการจัดวาง (aside = เนื้อหา + ข้าง 340px) | ทุกหน้า |
| `t6-kpis` · `t6-kpi` (`__top` `__label` `__num` `__foot` `__art` `__link`) | การ์ดตัวเลขมีภาพในกล่องฟ้า | dashboard |
| `t6-stats` · `t6-stat` (`__label` `__num` `--red` `--green` `__sub`) | แถบตัวเลขสถานะในการ์ดเดียว (เลื่อนแนวนอนบนจอเล็ก) | list |
| `t6-steps` · `t6-step` (`__no` `__body` `__text` `__panel` `__chips` `__count`) | การ์ดขั้นตอนมีเลขในวงกลม + แผงภาพ | dashboard |
| `t6-jobs-box` · `t6-jobs` · `t6-job` (`__ic` `__main` `__title` `__meta` `__side` `__due` `__prog` `__go`) · `t6-meter` (+ `--amber` `--green` `--red`) | รายการงานแบบแถวการ์ด + แถบความคืบหน้า | dashboard |
| `t6-queue` · `t6-queue__item` (`__ic` `__no` `__title` `__meta` `__time` `--late`) | คิวรอตรวจรับ / อนุมัติ | dashboard |
| `t6-bar` (+ `--b` · `__v`) · `t6-legend` · `t6-keys` | แถบซ้อนสัดส่วน + คำอธิบายสี | dashboard |
| `t6-chart` (`__y` `__plot` `__grp` `__x`) | กราฟแท่ง HTML ล้วน (`--v` = ความสูง % ของแกน) | dashboard |
| `t6-checks` · `t6-check` (+ `--todo`) | รายการตรวจ PM มีไอคอนถูก | dashboard |
| `t6-tiles` · `t6-tile` (`__art` `__text` `__title`) | ทางลัดมีภาพ | dashboard |
| `t6-faq` · `t6-acc` (`<details>` + `t6-acc__body`) | คำถามพบบ่อยแบบพับเปิดด้วย "+" | dashboard |
| `t6-cta` (`__title` `__note` `__stage`) | แถบปิดท้ายฟ้าอ่อน | dashboard |
| `t6-toolbar` · `t6-search` · `t6-kbd` · `t6-seg` · `t6-seg__btn` (`aria-pressed`) · `t6-seg__n` | ช่องค้นหาเม็ดยา + ปุ่มกรองเม็ดยา | list, dashboard |
| `t6-table-box` · `t6-table` · `t6-table__check` · `t6-table__act` | ตาราง — คอลัมน์ `t6-col-opt` หายเมื่อการ์ด ≤ 1000px, `t6-col-opt2` ≤ 860px, ≤ 700px แถวกลายเป็นการ์ด (ใส่ `data-label` ทุก `td`) | list |
| `t6-cell-job` (`__title` `__sub`) · `t6-tic` (+ `--green` `--amber` `--violet` `--grey`) · `t6-who` · `t6-due` (+ `--late` `--today`) · `t6-prio` · `t6-row-actions` | ช่องในตาราง: เรื่อง + ไอคอนประเภท · ผู้แจ้ง · กำหนด · ความเร่งด่วน · ปุ่มท้ายแถว | list |
| `t6-filterbar` · `t6-bulk` · `t6-pager` (`__pages`) · `t6-empty` | ตัวกรอง select · แถบเลือกหลายแถว · เลขหน้า · ไม่พบข้อมูล | list |
| `t6-form` · `t6-fsec` (`__head` `__no` `__title` `__desc`) · `t6-form-grid` · `t6-span-2` | ฟอร์มแบ่งส่วน (แต่ละส่วนเป็นการ์ด มีเลขในวงกลม) | form |
| `t6-field` · `t6-label` · `t6-req` · `t6-opt` · `t6-hint` · `t6-field__row` · `t6-field__count` · `t6-field__err` | ช่องกรอก 1 ช่อง (radio/checkbox หลายตัวใช้ `<fieldset class="t6-field">` + `<legend class="t6-label">`) | form |
| `t6-input` · `t6-select` (+ `--sm`) · `t6-textarea` (+ `--sm`) · `t6-cb` · `t6-checkrow` | ตัวกรอกพื้นฟ้าอ่อน · checkbox สีน้ำเงิน | form |
| `t6-choices` (+ `--3`) · `t6-choice` (`__ic` `__text`) | ตัวเลือกแบบการ์ด (radio) — ที่เลือกเป็นกรอบน้ำเงิน | form, detail |
| `t6-seg` (ใช้กับ `<label><input type=radio>`) | ปุ่มเลือกสั้น เช่น ความเร่งด่วน | form |
| `t6-upload` · `t6-files` · `t6-file` | แนบไฟล์ (ลากวางได้) | form |
| `t6-date` (+ `__btn`) · `t6-cal` | วันที่ **พ.ศ.** พร้อมปฏิทินไทย | form |
| `<select data-t6-combo>` → `t6-combo` | ช่องเลือกที่ **พิมพ์ค้นหาได้** — ใช้เมื่อตัวเลือกเกิน ~10 รายการ (`<optgroup>` = หัวกลุ่ม) select ตัวจริงยังอยู่ในฟอร์ม | form, list |
| `t6-alert` (+ `--danger` `--warn` `--success`) | ข้อความแจ้ง / สรุปข้อผิดพลาด | form, login |
| `t6-actions` (+ `__text`) | แถบปุ่มท้ายฟอร์มติดขอบล่างจอ (กระจกฝ้า) | form |
| `t6-progress-nav` · `t6-tips` | ขั้นตอนการกรอกด้านข้าง (ติ๊กถูกเมื่อกรอกครบ) · คำแนะนำมีไอคอนถูก | form |
| `t6-track` (`li.is-done` `li.is-now`) | แถบขั้นตอนของงาน (แนวนอน → แนวตั้งบนมือถือ) | detail |
| `t6-quote` · `t6-dl` · `t6-photos` · `t6-photo` · `t6-kv` | คำพูดผู้แจ้ง · หัวข้อ–ค่า · รูป · บรรทัดซ้าย–ขวา | detail |
| `t6-timeline` (`li` ตั้ง `--c`) | ประวัติการดำเนินงาน | detail |
| `t6-people` · `t6-person` · `t6-avatar` (+ `--blue` `--green`) · `t6-sla-top` · `t6-asset` (`__art`) | ผู้เกี่ยวข้อง · SLA · ข้อมูลครุภัณฑ์ | detail |
| `t6-dialog` (`__art` `__head` `__title` `__body` `__foot`) | หน้าต่างยืนยัน (`<dialog>`) | detail |
| `t6-auth` (`__title` `__lead` `__stats` `__side` `__card`) · `t6-auth-top` · `t6-auth-foot` · `t6-pass` · `t6-pass__btn` · `t6-divider` | หน้า login | login |
| `t6-error` (`__stage` `__code` `__title` `__lead` `__actions` `__links`) | หน้า error | error |
| `t6-print-bar` · `t6-sheet` · `t6-doc-head` · `t6-doc-org` · `t6-doc-title` · `t6-doc-no` · `t6-doc-meta` · `t6-doc-sec` (`__title`) · `t6-doc-grid` · `t6-doc-box` (`--quote`) · `t6-doc-checks` / `t6-doc-check` (`.is-on`) · `t6-doc-table` · `t6-doc-num` · `t6-doc-line` · `t6-doc-sign` · `t6-doc-foot` | เอกสารพิมพ์ A4 (§4.5) | print |
| `t6-placeholder` | กรอบว่างสำหรับหน้าใหม่ | starter |
| `t6-num` · `t6-muted` · `t6-kbd` · `t6-sr-only` · `t6-toast` | ตัวเลขกว้างเท่ากัน · ตัวอักษรรอง · ปุ่มคีย์บอร์ด · ซ่อนแต่ screen reader อ่าน · ข้อความลอย | ทุกหน้า |

ไอคอน: `<svg class="t6-ic" aria-hidden="true"><use href="#t6-i-NAME"></use></svg>` (`t6-ic--sm` เล็ก, `t6-ic--lg` ใหญ่) ดูรายชื่อด้วย `T6.icons` ในคอนโซล — ห้ามใช้ emoji แทนไอคอน

## 7. JavaScript (`window.T6`)

ใส่ attribute แล้วทำงานเอง ไม่ต้องเขียน JS ในหน้า:

| attribute | ทำอะไร |
|---|---|
| `data-t6-theme-toggle` | สลับโหมดสว่าง/มืด (localStorage `t6-theme` · ถ้าไม่เคยเลือกจะตามระบบปฏิบัติการ) |
| `data-t6-menu` | จอ ≤ 1040px เปิด/ปิดเมนู `#t6-nav` เป็นกล่องลอยใต้แถบบน |
| `data-t6-pop="id"` | เปิด/ปิด `.t6-pop#id` (คลิกนอก หรือ Esc เพื่อปิด) |
| `data-t6-filters="listId"` + ปุ่ม `data-t6-filter="key"` | กรองแถวใน `#listId` ที่ `data-t6-kind` มีคำนั้น (`all` = ไม่กรอง) · มีหลายกลุ่มชี้รายการเดียวกันได้ (ใช้ร่วมกันแบบ "และ") |
| `data-t6-search="listId"` · `data-t6-match="listId"` · `data-t6-clear="listId"` | ช่องค้นหาข้อความ · select กรองตามค่า · ปุ่มล้างตัวกรองทั้งหมด · ช่องค้นหา `name="q"` รับค่าจาก `?q=` ใน URL ให้เอง |
| `data-t6-filter-count="listId"` · `data-t6-empty="listId"` | จำนวนแถวที่เห็น · กล่อง "ไม่พบ" |
| `data-t6-check="listId"` · `data-t6-check-all="listId"` · `data-t6-bulk="listId"` · `data-t6-bulk-count` · `data-t6-bulk-clear="listId"` | เลือกหลายแถว + แถบคำสั่ง |
| `<form novalidate data-t6-validate>` + `[data-t6-summary]` | ตรวจ `required` `pattern` `type=email` แสดงข้อผิดพลาดใต้ช่องและในกล่องสรุป (กดลิงก์ในกล่องเพื่อไปที่ช่อง) |
| `data-t6-msg` · `data-t6-msg-format` | ข้อความเมื่อว่าง · เมื่อรูปแบบผิด |
| `data-t6-ok="ข้อความ"` · `data-t6-next="url"` · `data-t6-reset` | หลังผ่าน: toast · ไปหน้าถัดไป · ล้างฟอร์ม (**ต้นแบบเท่านั้น** ระบบจริง submit ไป server) |
| `data-t6-progress="formId"` | รายการลิงก์ `a[href="#sectionId"]` ติ๊กถูก (`.is-done`) เมื่อช่องบังคับของส่วนนั้นกรอกครบ และไฮไลต์ส่วนที่กำลังดู |
| `data-t6-autosave="statusId"` บน `<form>` | แสดง "กำลังบันทึก…" → "บันทึกฉบับร่างแล้ว HH:MM น." ใน `#statusId` (ระบบจริงต่อ AJAX บันทึกร่างเอง) |
| `data-t6-counter` (+ `maxlength`) · `data-t6-files` | ตัวนับตัวอักษร · แสดงชื่อไฟล์ที่เลือก |
| `data-t6-date="YYYY-MM-DD"` บน `.t6-date` | ปฏิทินไทย ค่า `วว/ดด/ปปปป` (พ.ศ.) · ค่าใน attribute = "วันนี้" สำหรับตัวอย่าง (ระบบจริงปล่อยว่าง) |
| `data-t6-combo` บน `<select>` | พิมพ์ค้นหา · ↓ เปิด · ↑↓ เลื่อน · Enter เลือก · Esc ปิด · ลบข้อความ = ล้างค่า · ถ้าโค้ดเปลี่ยนค่า select แล้วส่ง `change` ช่องจะอัปเดตเอง |
| `data-t6-reveal="inputId"` | แสดง/ซ่อนรหัสผ่าน |
| `data-t6-open="dialogId"` · `data-t6-close` | เปิด/ปิด `<dialog class="t6-dialog">` |
| `data-t6-print` · `data-t6-fit` | สั่งพิมพ์ · ย่อกระดาษ A4 ให้พอดีจอเล็ก |
| `data-t6-demo="ข้อความ"` | toast แทนการทำงานจริง — **ลบทิ้งในระบบจริง** |
| Ctrl/Cmd + K | ไปที่ช่องค้นหาแรกของหน้า |

ฟังก์ชัน: `T6.theme.get()` / `T6.theme.set('dark')` · `T6.toast(msg)` · `T6.filter(listId)` (เรียกหลังเติมแถวด้วย AJAX) · `T6.checks(listId)` · `T6.validate(form)` · `T6.progress(formId)` · `T6.date.format(date)` / `T6.date.parse('16/05/2568')` · `T6.combo.init(selectEl)` / `T6.combo.sync()` · `T6.icons`

## 8. เลือกหน้าต้นแบบให้ตรงงาน

| งาน | ลอกจาก |
|---|---|
| หน้าแรกหลัง login / ภาพรวม ตัวชี้วัด งานที่ต้องทำ กราฟ คิว | `dashboard.html` |
| รายการ + ค้นหา + ตัวกรอง + ตาราง + เลือกหลายแถว | `list.html` |
| เพิ่ม/แก้ไขข้อมูล | `form.html` |
| ดูรายละเอียด 1 รายการ + ประวัติ + อนุมัติ/ปิดงาน | `detail.html` |
| เข้าสู่ระบบ | `login.html` |
| ไม่พบหน้า / ไม่มีสิทธิ์ / ระบบขัดข้อง | `error.html` |
| เอกสารสำหรับพิมพ์ / บันทึก PDF / แบบฟอร์มที่ต้องเซ็น | `print.html` |
| หน้าอื่น ๆ | `starter.html` แล้วหยิบส่วนประกอบจากหน้าข้างบน |

**เหมาะกับ**: ระบบที่ผู้ใช้ทั่วไปเข้ามาแจ้ง/ยื่น/ติดตามเรื่อง เมนูไม่มาก (≤ 6) อยากให้ดูเป็นมิตร · **ไม่เหมาะกับ**: ระบบหลังบ้านที่มีเมนูหลายชั้น หรือหน้าจอข้อมูลแน่น ๆ (ใช้ Template 4/5 ที่มีเมนูซ้ายแทน)

## 9. ข้อควรรู้

- **ปุ่มหลักสีเกือบดำ** (`t6-btn--ink`) ไม่เกิน 1 ปุ่มต่อกลุ่ม ที่เหลือใช้ `--soft` หรือ `--ghost` · ตัวอักษรน้ำเงินใช้ `--t6-accent` หรือ `--t6-blue-ink`
- ภาพประกอบใช้ให้พอดี: หัวหน้าหน้า 1 จุด, การ์ดตัวเลข, หน้าว่าง, login, error — ไม่ใส่ในตาราง/ฟอร์มยาว ๆ และไม่ใส่บนเอกสารพิมพ์
- **วันที่แสดงเป็น พ.ศ.** (`15/05/2568`, `15 พ.ค. 2568`) เสมอ ส่งเข้า server ให้แปลงเป็น ค.ศ. (`T6.date.parse`)
- ต้องใช้เบราว์เซอร์รุ่นใหม่: `:has()` (Chrome/Edge 105+, Firefox 121+, Safari 15.4+), container query และ `color-mix()` (Chrome/Edge 111+, Firefox 113+, Safari 16.2+), `backdrop-filter`, `<dialog>` — ถ้าเบราว์เซอร์เก่ากว่านี้ ตารางจะเลื่อนแนวนอนแทนการซ่อนคอลัมน์
- ข้อมูลตัวอย่าง (SMMS, บริษัท ตัวอย่าง จำกัด, ชื่อคน, เบอร์ 1150, เลขครุภัณฑ์) ห้ามหลุดเข้าระบบจริง
- ฟอร์มทุกฟอร์มต้องตรวจซ้ำที่ server และส่งด้วย POST + CSRF token · ออกจากระบบด้วย POST · อย่าใส่ข้อมูลส่วนบุคคลใน URL
- localStorage ที่ชุดนี้ใช้: `t6-theme` (โหมดสี) อย่างเดียว — เป็นค่าความสะดวกของผู้ใช้แต่ละเครื่องเท่านั้น
- ถ้าต้องการส่วนที่ชุดนี้ยังไม่มี ให้ยืม "แนวคิด" จาก template อื่นแล้วเขียนเป็นคลาส `t6-` ใหม่ใน `t6-ui.css` (ห้าม copy คลาส `ds-` `t2-` `t3-` `t4-` `t5-` มาใช้)

## 10. Prompt สำเร็จรูป (สั่ง AI ให้ทำระบบด้วย Template 6)

```text
พัฒนาระบบ "{system_name}" ({คำอธิบายสั้น ๆ})
UI ทั้งหมดใช้ Template 6 ที่ C:\inetpub\wwwroot\template\template6\ เท่านั้น

ก่อนเริ่ม อ่านให้ครบ:
- C:\inetpub\wwwroot\template\template6\README.md
- หน้าต้นแบบใน C:\inetpub\wwwroot\template\template6\pages\ : dashboard, list, form, detail, login, error, print, starter
- comment หัวไฟล์ assets\t6-ui.css และ assets\t6-ui.js

ข้อกำหนด UI:
- โหลดฟอนต์ + /template/template6/assets/t6-ui.css และ t6-ui.js ตาม README §3 และ <body class="t6-body">
- ทำ layout กลางจากแถบเมนูบน (header.t6-top) + footer ของ starter.html ครั้งเดียว เมนูไม่เกิน 6 รายการ
- ทุกหน้าในเริ่มด้วย .t6-pagehead (เส้นทาง + h1 + คำอธิบาย + ปุ่ม + ภาพประกอบ 1 จุด)
- แต่ละหน้าลอกโครง markup จากหน้าต้นแบบที่ตรงที่สุด (README §8) ห้ามออกแบบ UI เอง
- ใช้เฉพาะคลาส t6- ที่มีใน t6-ui.css, สีจาก token --t6-* เท่านั้น, ห้ามปนคลาสของ template อื่น (ds-, t2-, t3-, t4-, t5-)
- ภาพประกอบใช้จาก assets/art/ เท่านั้น (alt="" aria-hidden="true") ห้ามใช้ emoji หรือรูปจากเว็บอื่น
- สีสถานะและความเร่งด่วนตาม README §5
- ภาษาไทย, วันที่ พ.ศ. ด้วย .t6-date, รองรับมือถือ (ตารางใส่ data-label ทุกช่อง, คอลัมน์รองใส่ t6-col-opt / t6-col-opt2)
- select ที่มีตัวเลือกเกิน ~10 รายการใส่ data-t6-combo
- เอกสารที่ต้องพิมพ์/เซ็นทำตาม print.html (A4 หน้าเดียว ทดสอบด้วยการสั่งพิมพ์จริง)
- ลบ data-t6-demo / data-t6-ok / data-t6-next ออกจากระบบจริง; ข้อความตัวอย่างห้ามหลุดเข้าระบบ

ข้อมูลระบบ:
- stack: {Laravel + Blade / PHP + MySQL / ASP.NET / ...}
- ชื่อระบบบนแถบเมนู: "{short_name}" / "{full_name}"   หน่วยงาน: "{agency}"
- เมนูบน (≤ 6): {เช่น ภาพรวม, คำขอของฉัน, ยื่นคำขอ, รายงาน}   ปุ่มหลักท้ายแถบ: "{เช่น ยื่นคำขอใหม่}"
- เอกสารที่ต้องพิมพ์: {เช่น ใบคำขอ, ใบสั่งงาน — หัวกระดาษ ช่องลงนาม}
- หน้าและข้อมูล: {ชื่อหน้า, แบบหน้า (dashboard/list/form/detail), ฟิลด์/คอลัมน์, สถานะ, ปุ่ม}
- ผู้ใช้/สิทธิ์: {บทบาท และสิ่งที่แต่ละบทบาททำได้}

ขั้นตอน: เสนอแผน (โครงไฟล์ + รายการหน้า) ให้ฉันอนุมัติก่อน แล้วทำ layout → ทีละหน้า
```
