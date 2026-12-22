// @ts-nocheck
import { newId, decodeAudio, waveOf } from "./engine.js";

function once(el, ev, ms = 4000) {
  return new Promise((res) => {
    let done = false;
    const fin = () => {
      if (done) return;
      done = true;
      el.removeEventListener(ev, fin);
      res();
    };
    el.addEventListener(ev, fin);
    setTimeout(fin, ms);
  });
}

function brightness(ctx, w, h) {
  try {
    const d = ctx.getImageData(0, 0, w, h).data;
    let s = 0,
      n = 0;
    for (let i = 0; i < d.length; i += 64) {
      s += d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11;
      n++;
    }
    return s / Math.max(1, n);
  } catch {
    return 255;
  }
}

/** ถ่ายภาพปก — ข้ามเฟรมที่เป็นสีดำ (แก้ปัญหาจอดำ) */
async function captureThumb(v) {
  const c = document.createElement("canvas");
  c.width = 270;
  c.height = Math.round((270 * v.videoHeight) / v.videoWidth);
  const g = c.getContext("2d", { willReadFrequently: true });
  const d = v.duration;
  const times = [Math.min(0.12, d * 0.1), d * 0.2, d * 0.4, 0.8, d * 0.6, d * 0.8].filter((t) => t >= 0 && t < d);
  let best = null,
    bestL = -1;
  for (const t of times) {
    v.currentTime = t;
    await once(v, "seeked", 2500);
    g.drawImage(v, 0, 0, c.width, c.height);
    const l = brightness(g, c.width, c.height);
    if (l > bestL) {
      bestL = l;
      best = c.toDataURL("image/jpeg", 0.82);
    }
    if (l > 14) break;
  }
  return best || c.toDataURL("image/jpeg", 0.82);
}

export async function importFile(file) {
  const isVideo = file.type.startsWith("video/") || /\.(mov|mp4|webm|m4v|mkv)$/i.test(file.name);
  const el = document.createElement(isVideo ? "video" : "audio");
  const url = URL.createObjectURL(file);
  el.muted = true;
  el.preload = "auto";
  el.playsInline = true;
  el.src = url;
  await new Promise((res, rej) => {
    el.onloadeddata = () => res();
    el.onerror = () => rej(Error("อ่านไฟล์ไม่ได้ กรุณาใช้ MP4 หรือ MP3"));
  });
  if (!isFinite(el.duration)) {
    el.currentTime = 1e7;
    await once(el, "durationchange", 1500);
    await once(el, "seeked", 1500);
  }
  if (!isFinite(el.duration) || !el.duration) throw Error("ไม่พบความยาวไฟล์");
  const item = {
    id: newId(),
    mid: newId(),
    name: file.name,
    url,
    blob: file,
    length: el.duration,
    srcLen: el.duration,
    offset: 0,
    speed: 1,
    keepPitch: true,
  };
  if (isVideo) {
    if (!el.videoWidth) throw Error("ไม่รองรับรูปแบบวิดีโอนี้ (ลองแปลงเป็น MP4 H.264)");
    item.thumb = await captureThumb(el);
  } else {
    await decodeAudio(url);
    item.wave = (await waveOf(url)) || undefined;
  }
  el.removeAttribute("src");
  el.load();
  return item;
}
