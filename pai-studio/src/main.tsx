import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./studio/studio.css";
import "./studio/extra.css";
import App from "./App";

// เก็บ HTML ต้นฉบับของหน้านี้ไว้ก่อนเริ่มเรนเดอร์ — ใช้สำหรับปุ่ม "ดาวน์โหลดเว็บทั้งหมด"
(window as any).__PAI_HTML__ = "<!doctype html>\n" + document.documentElement.outerHTML;

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
