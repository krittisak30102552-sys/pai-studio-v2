# PAI STUDIO — ตัดต่อวิดีโอ TikTok

ซอร์สโค้ดทั้งหมดของเว็บ (React + Vite + Tailwind)

## วิธีรัน
```bash
npm install
npm run dev      # เปิดโหมดพัฒนา
npm run build    # สร้างไฟล์เดียว dist/index.html (เปิดใช้งานได้ทันที)
```

## โครงสร้างสำคัญ
- src/studio/engine.js    — เอนจินเล่นวิดีโอ/เสียง (Web Audio clock, ไม่กระตุก)
- src/studio/exporter.js  — ส่งออก 1080p / 2K / 4K ที่ 24–120 FPS (WebCodecs + mediabunny)
- src/studio/persist.js   — ระบบเซฟ (IndexedDB)
- src/studio/App.jsx      — หน้าจอหลักของโปรแกรม
- src/studio/timeline.jsx — ไทม์ไลน์ (มือถือ)
