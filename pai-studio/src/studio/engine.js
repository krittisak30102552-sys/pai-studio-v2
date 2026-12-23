// @ts-nocheck
// ─────────────────────────────────────────────────────────────
// PAI STUDIO playback engine (v2)
//  • เสียง: Web Audio API ตั้งเวลาแบบ sample-accurate (ไม่กระตุก ไม่ดีเลย์)
//  • นาฬิกาหลัก = AudioContext clock → ภาพถูกซิงก์เข้ากับเสียงเสมอ
//  • วิดีโอ: สล็อตวิดีโอ 2 ตัว (ปัจจุบัน + ถัดไป) โหลดล่วงหน้า ไม่มีจอดำตอนเปลี่ยนคลิป
//  • รองรับความเร็ว 0.1×–16× ทั้งคลิปและเสียง (รักษาระดับเสียงด้วย WSOLA)
// ─────────────────────────────────────────────────────────────

export const pn = (n) => n.reduce((e, t) => e + t.length, 0);

export function gp(n, e) {
  let t = 0,
    i = n.findIndex((s, o) => (e < t + s.length || o === n.length - 1 ? !0 : ((t += s.length), !1)));
  return { start: t, index: i };
}

let uidCounter = 0;
export const newId = () => "m" + Date.now().toString(36) + (uidCounter++).toString(36) + Math.random().toString(36).slice(2, 6);

export const MIN_SPEED = 0.1;
export const MAX_SPEED = 16;
export const clampSpeed = (s) => Math.min(MAX_SPEED, Math.max(MIN_SPEED, +s || 1));
export const spd = (it) => clampSpeed(it?.speed || 1);

/** ระยะที่ใช้จากไฟล์ต้นฉบับ (วินาที) */
export const srcSpan = (it) => it.length * spd(it);

// ───────────── decode เสียง ─────────────
const decodeCache = new Map();
export function decodeAudio(url) {
  let p = decodeCache.get(url);
  if (!p) {
    p = (async () => {
      try {
        const ab = await (await fetch(url)).arrayBuffer();
        const Ctx = window.OfflineAudioContext || window.webkitOfflineAudioContext;
        return await new Ctx(2, 1, 48000).decodeAudioData(ab);
      } catch {
        return null;
      }
    })();
    decodeCache.set(url, p);
  }
  return p;
}

export async function waveOf(url, n = 600) {
  const b = await decodeAudio(url);
  if (!b) return null;
  const c = b.getChannelData(0);
  return Array.from({ length: n }, (_, h) => {
    let f = 0;
    const a = Math.floor((c.length * h) / n),
      z = Math.min(c.length, Math.floor((c.length * (h + 1)) / n));
    const step = Math.max(1, Math.floor((z - a) / 40));
    for (let m = a; m < z; m += step) f = Math.max(f, Math.abs(c[m]));
    return f;
  });
}

// ───────────── WSOLA time-stretch (เปลี่ยนความเร็วโดยไม่เปลี่ยนระดับเสียง) ─────────────
function stretchBuffer(buf, off, srcDur, sp) {
  const sr = buf.sampleRate,
    ch = buf.numberOfChannels;
  const s0 = Math.max(0, Math.floor(off * sr)),
    s1 = Math.min(buf.length, Math.floor((off + srcDur) * sr));
  const inLen = Math.max(1, s1 - s0);
  const outLen = Math.max(1, Math.round(inLen / sp));
  const out = new AudioBuffer({ length: outLen, numberOfChannels: ch, sampleRate: sr });
  const W = Math.round(sr * 0.046) & ~1,
    Hs = W / 2,
    tol = Math.round(sr * 0.012);
  const win = new Float32Array(W);
  for (let i = 0; i < W; i++) win[i] = 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / W);
  const data = [];
  for (let c = 0; c < ch; c++) data.push(buf.getChannelData(c).subarray(s0, s1));
  const mono = new Float32Array(inLen);
  for (let c = 0; c < ch; c++) for (let i = 0; i < inLen; i++) mono[i] += data[c][i] / ch;
  const acc = data.map(() => new Float32Array(outLen + W));
  const frames = Math.ceil(outLen / Hs) + 1;
  let prev = 0;
  for (let f = 0; f < frames; f++) {
    const outPos = f * Hs,
      nominal = Math.round(f * Hs * sp);
    let pos = nominal;
    if (f > 0) {
      const target = prev + Hs;
      let best = -Infinity;
      for (let d = -tol; d <= tol; d += 2) {
        const p = nominal + d;
        if (p < 0 || p + Hs >= inLen || target + Hs >= inLen) continue;
        let sum = 0;
        for (let i = 0; i < Hs; i += 4) sum += mono[p + i] * mono[target + i];
        if (sum > best) {
          best = sum;
          pos = p;
        }
      }
    }
    if (pos >= inLen) break;
    for (let c = 0; c < ch; c++) {
      const src = data[c],
        a = acc[c];
      const lim = Math.min(W, inLen - pos);
      for (let i = 0; i < lim; i++) a[outPos + i] += src[pos + i] * win[i];
    }
    prev = pos;
  }
  for (let c = 0; c < ch; c++) out.copyToChannel(acc[c].subarray(0, outLen), c);
  return out;
}

const stretchCache = new Map();

/**
 * แผนการเล่นของเซกเมนต์ (คลิปวิดีโอ/ไฟล์เสียง)
 * → { buffer, rate, offset, dur }  (offset/dur อยู่ในหน่วยของ buffer)
 */
export async function planSegment(seg) {
  const buf = await decodeAudio(seg.url);
  if (!buf) return null;
  const sp = spd(seg);
  if (Math.abs(sp - 1) < 0.001 || seg.keepPitch === false) {
    return { buffer: buf, rate: sp, offset: seg.offset, dur: seg.length * sp };
  }
  const key = [seg.url, seg.offset.toFixed(3), seg.length.toFixed(3), sp.toFixed(3)].join("|");
  let p = stretchCache.get(key);
  if (!p) {
    p = new Promise((res, rej) =>
      setTimeout(() => {
        try {
          res(stretchBuffer(buf, seg.offset, seg.length * sp, sp));
        } catch (e) {
          rej(e);
        }
      }, 0),
    );
    stretchCache.set(key, p);
    if (stretchCache.size > 24) stretchCache.delete(stretchCache.keys().next().value);
  }
  try {
    return { buffer: await p, rate: 1, offset: 0, dur: seg.length };
  } catch {
    return { buffer: buf, rate: sp, offset: seg.offset, dur: seg.length * sp };
  }
}

/** เซกเมนต์เสียงทั้งหมดที่ต้องได้ยินในโปรเจกต์ [{seg,start}] */
export function audibleSegments(p, ignoreMute = false) {
  const out = [];
  if (p.muted && !ignoreMute) return out;
  let s = 0;
  for (const c of p.clips) {
    if (!c.silent) out.push({ seg: c, start: s });
    s += c.length;
  }
  for (const a of p.audios || []) out.push({ seg: a, start: a.start || 0 });
  return out;
}

// ───────────── วาดคำบรรยาย/สติกเกอร์ (พิกัดฐาน 1080×1920) ─────────────
export function jv(n, e, t) {
  const i = !e.hidden && e.cues.find((s) => t >= s.start && t < s.end);
  if (
    (e.hideVideo && ((n.fillStyle = "#000"), n.fillRect(0, 0, 1080, 1920)),
    (n.textAlign = "center"),
    (n.textBaseline = "middle"),
    e.sticker && ((n.font = "155px Symbols,sans-serif"), n.fillText(e.sticker, 880, 370)),
    i)
  ) {
    const s = i.text.replace(/\s*\n\s*/g, " "),
      o = e.y * 19.2;
    (n.save(), n.translate(540, o));
    const c = Math.min(1, Math.max(0, (t - i.start) / 0.18)),
      u = 0.78 + 0.22 * c + 0.15 * Math.sin(c * Math.PI);
    (n.scale(u, u), (n.font = `900 ${e.size}px "Noto Sans Thai Variable",Symbols,sans-serif`));
    const h = n.measureText(s).width;
    (n.scale(Math.min(1, 965 / h), 1),
      (n.lineJoin = "round"),
      (n.strokeStyle = "#110e18"),
      (n.lineWidth = 23),
      e.style === 2
        ? ((n.fillStyle = "#100d1def"), n.beginPath(), n.roundRect(-h / 2 - 32, -e.size * 0.86, h + 64, e.size * 1.58, 26), n.fill())
        : ((n.shadowColor = "#0008"), (n.shadowBlur = 10), (n.shadowOffsetY = 9), n.strokeText(s, 0, 0), (n.shadowColor = "transparent")),
      (n.fillStyle = e.style === 1 ? "white" : e.color),
      Array.isArray(i.wordTimings) && i.wordTimings.length && typeof Intl !== "undefined" && Intl.Segmenter
        ? (() => {
            const parts = Array.from(new Intl.Segmenter("th", { granularity: "word" }).segment(s));
            const timed = i.wordTimings;
            let wordIndex = 0;
            let x = -h / 2;
            n.textAlign = "left";
            for (const part of parts) {
              const width = n.measureText(part.segment).width;
              const isWord = part.isWordLike && /[\\p{L}\\p{N}]/u.test(part.segment);
              const timing = isWord ? timed[wordIndex++] : null;
              const active = timing && t >= timing.start && t < timing.end;
              n.fillStyle = active ? "#ffffff" : e.style === 1 ? "white" : e.color;
              if (e.style !== 2) n.strokeText(part.segment, x, 0);
              n.fillText(part.segment, x, 0);
              x += width;
            }
          })()
        : n.fillText(s, 0, 0),
      e.style === 0 && s.startsWith("ผิวฉ่ำโกลว์") && !i.wordTimings?.length && ((n.textAlign = "left"), (n.fillStyle = "white"), n.fillText("ผิวฉ่ำ", -h / 2, 0)),
      n.restore());
  }
}

function makeSlot() {
  const el = document.createElement("video");
  el.muted = true;
  el.defaultMuted = true;
  el.playsInline = true;
  el.preload = "auto";
  el.setAttribute("playsinline", "");
  el.setAttribute("webkit-playsinline", "");
  el.disablePictureInPicture = true;
  const s = { el, id: null, url: "", ready: false, target: 0 };
  el.addEventListener("seeked", () => {
    if (Math.abs(el.currentTime - s.target) < 0.3 || !el.paused) s.ready = true;
  });
  return s;
}

export class Engine {
  slots = [makeSlot(), makeSlot()];
  images = new Map();
  elements = new Map(); // เก็บไว้เพื่อความเข้ากันได้
  ctx = null;
  master = null;
  dest = null;
  srcs = [];
  agen = 0;
  pgen = 0;
  playing = false;
  started = false;
  time = 0;
  t0 = 0;
  c0 = 0;
  last = "";
  rec;
  project = null;
  drawnId = null;

  ensureCtx() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC({ latencyHint: "playback" });
      this.master = this.ctx.createGain();
      this.master.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  /** เตรียมเสียง/รูปตัวอย่างล่วงหน้า (เรียกทุกครั้งที่โปรเจกต์เปลี่ยน) */
  prepare(p) {
    this.project = p;
    for (const c of p.clips) {
      if (c.thumb && !this.images.has(c.url)) {
        const i = new Image();
        i.src = c.thumb;
        this.images.set(c.url, i);
      }
    }
    for (const { seg } of audibleSegments(p, true)) planSegment(seg).catch(() => {});
  }

  media(item) {
    return item;
  }

  seek(e) {
    this.time = e;
    this.last = "";
    if (this.playing && this.started && this.ctx) {
      this.t0 = e;
      this.c0 = this.ctx.currentTime + 0.12;
      this.stopAudio();
      this.scheduleAudio();
      this.slots.forEach((s) => (s.ready = false));
    }
  }

  stopAudio() {
    this.agen++;
    for (const s of this.srcs) {
      try {
        s.stop();
      } catch {}
      try {
        s.disconnect();
      } catch {}
    }
    this.srcs = [];
  }

  pause() {
    this.playing = false;
    this.started = false;
    this.pgen++;
    this.stopAudio();
    this.slots.forEach((s) => s.el.pause());
  }

  play() {
    if (this.playing) return;
    this.playing = true;
    this.started = false;
    const ctx = this.ensureCtx(),
      gen = ++this.pgen;
    const go = () => {
      if (!this.playing || gen !== this.pgen) return;
      this.t0 = this.time;
      this.c0 = ctx.currentTime + 0.12;
      this.started = true;
      this.scheduleAudio();
    };
    ctx.state === "running" ? go() : ctx.resume().then(go, () => (this.playing = false));
  }

  clock() {
    const ctx = this.ctx;
    return this.t0 + (ctx.currentTime - (ctx.outputLatency || 0) - this.c0);
  }

  scheduleAudio() {
    const p = this.project;
    if (!p) return;
    const gen = this.agen;
    for (const { seg, start } of audibleSegments(p, true)) {
      if (start + seg.length <= this.t0) continue;
      planSegment(seg).then((plan) => {
        if (plan && gen === this.agen) this.startSource(plan, start);
      });
    }
  }

  startSource(plan, start) {
    const ctx = this.ctx,
      segCtx = this.c0 + (start - this.t0),
      now = ctx.currentTime + 0.01;
    let when = segCtx,
      skip = 0;
    if (when < now) {
      skip = now - when;
      when = now;
    }
    const rate = plan.rate,
      bufOff = plan.offset + skip * rate,
      bufDur = plan.dur - skip * rate;
    if (bufDur <= 0.005 || bufOff >= plan.buffer.duration) return;
    const src = ctx.createBufferSource();
    src.buffer = plan.buffer;
    src.playbackRate.value = rate;
    const g = ctx.createGain(),
      tl = bufDur / rate;
    g.gain.setValueAtTime(0, when);
    g.gain.linearRampToValueAtTime(1, when + 0.004);
    if (tl > 0.03) {
      g.gain.setValueAtTime(1, when + tl - 0.008);
      g.gain.linearRampToValueAtTime(0, when + tl);
    }
    src.connect(g);
    g.connect(this.master);
    src.onended = () => {
      this.srcs = this.srcs.filter((x) => x !== src);
      try {
        g.disconnect();
      } catch {}
    };
    src.start(when, bufOff, bufDur);
    this.srcs.push(src);
  }

  // ───────────── วิดีโอ ─────────────
  attach(clip, target, keep) {
    let s = this.slots.find((x) => x.id === clip.id && x.url === clip.url);
    if (s) return s;
    s = this.slots.find((x) => !keep.includes(x.id)) || this.slots[0];
    s.id = clip.id;
    s.ready = false;
    s.target = target;
    s.el.pause();
    if (s.url !== clip.url) {
      s.url = clip.url;
      s.el.src = clip.url;
    }
    try {
      s.el.currentTime = target;
    } catch {}
    return s;
  }

  drive(s, vt, sp, live) {
    const el = s.el;
    if (el.readyState < 1) return;
    if (live) {
      const drift = el.currentTime - vt;
      if (Math.abs(drift) > 0.35 && !el.seeking) {
        s.target = vt;
        s.ready = false;
        el.currentTime = vt;
      } else {
        const adj = Math.max(-0.08, Math.min(0.08, drift * 0.6));
        const r = Math.min(16, Math.max(0.0625, sp * (1 - adj)));
        if (Math.abs(r - el.playbackRate) > 0.004) el.playbackRate = r;
      }
      if (el.paused && !el.ended) el.play().catch(() => {});
    } else {
      if (!el.paused) el.pause();
      if (Math.abs(el.playbackRate - 1) > 0.001) el.playbackRate = 1;
      if (!el.seeking && Math.abs(el.currentTime - vt) > 0.004) {
        s.target = vt;
        s.ready = false;
        el.currentTime = vt;
      }
    }
  }

  frame(e, t) {
    this.project = e;
    const total = pn(e.clips);
    if (this.ctx && this.master) {
      const m = e.muted ? 0 : 1;
      if (Math.abs(this.master.gain.value - m) > 0.001) this.master.gain.setTargetAtTime(m, this.ctx.currentTime, 0.01);
    }
    if (this.playing && this.started) {
      this.time = Math.max(this.t0, Math.min(total, this.clock()));
      if (this.time >= total) {
        this.time = total;
        this.pause();
        this.rec?.state === "recording" && this.rec.stop();
      }
    }
    const { index: s, start: o } = gp(e.clips, this.time),
      c = e.clips[s];
    if (!c) return;
    const nextClip = e.clips[s + 1],
      sp = spd(c),
      vt = Math.max(0, Math.min(c.offset + (this.time - o) * sp, (c.srcLen || 1e9) - 0.001));
    const cur = this.attach(c, vt, [c.id, nextClip?.id]);
    const nxt = nextClip ? this.attach(nextClip, nextClip.offset, [c.id, nextClip.id]) : null;
    for (const sl of this.slots) if (sl !== cur && sl !== nxt && !sl.el.paused) sl.el.pause();
    const live = this.playing && this.started && this.ctx.currentTime >= this.c0;
    this.drive(cur, vt, sp, live);
    if (nxt && nxt !== cur) {
      if (!nxt.el.paused) nxt.el.pause();
      if (nxt.el.readyState >= 1 && !nxt.el.seeking && Math.abs(nxt.el.currentTime - nextClip.offset) > 0.05) {
        nxt.target = nextClip.offset;
        nxt.ready = false;
        nxt.el.currentTime = nextClip.offset;
      }
    }
    const el = cur.el;
    if (!cur.ready && el.readyState >= 2 && !el.seeking && Math.abs(el.currentTime - cur.target) < 0.3) cur.ready = true;
    const ready = cur.ready && el.readyState >= 2;
    const f = !e.hidden && e.cues.find((C) => this.time >= C.start && this.time < C.end),
      key = [c.id, ready ? 1 : 0, el.currentTime, this.time, JSON.stringify(f), e.color, e.style, e.size, e.y, e.filter, e.sticker, e.hideVideo].join("|");
    if (key === this.last) return;
    const g = t.getContext("2d"),
      img = this.images.get(c.url);
    let src = null,
      w = 0,
      v = 0;
    if (ready) {
      src = el;
      w = el.videoWidth;
      v = el.videoHeight;
    } else if (img && img.naturalWidth && !this.playing && this.drawnId !== c.id) {
      src = img;
      w = img.naturalWidth;
      v = img.naturalHeight;
    }
    if (!src || !w || !v) return;
    this.last = key;
    if (ready) this.drawnId = c.id;
    const S = Math.max(1080 / w, 1920 / v);
    g.filter = e.filter || "none";
    g.drawImage(src, (1080 - w * S) / 2, (1920 - v * S) / 2, w * S, v * S);
    g.filter = "none";
    jv(g, e, this.time);
  }

  /** ตัวสำรอง (เบราว์เซอร์ที่ไม่มี WebCodecs): บันทึกแบบเรียลไทม์ */
  async export(e, t, i, s) {
    const o = [
      "video/mp4;codecs=avc1.42002a,mp4a.40.2",
      "video/mp4;codecs=avc1.64002a,mp4a.40.2",
      "video/webm;codecs=vp9,opus",
      "video/webm",
    ].find((f) => MediaRecorder.isTypeSupported(f));
    if (!o) throw Error("ไม่รองรับการบันทึกวิดีโอ");
    this.pause();
    this.seek(0);
    const ctx = this.ensureCtx();
    await ctx.resume();
    if (!this.dest) {
      this.dest = ctx.createMediaStreamDestination();
      this.master.connect(this.dest);
    }
    this.prepare(t);
    await Promise.all(audibleSegments(t, true).map(({ seg }) => planSegment(seg).catch(() => {})));
    this.last = "";
    this.frame(t, e);
    await new Promise((f) => setTimeout(f, 400));
    s.throwIfAborted();
    const c = e.captureStream(i);
    c.addTrack(this.dest.stream.getAudioTracks()[0]);
    const u = [],
      h = (this.rec = new MediaRecorder(c, { mimeType: o, videoBitsPerSecond: 14e6 }));
    try {
      return await new Promise((f, m) => {
        h.ondataavailable = (g) => {
          g.data.size && u.push(g.data);
        };
        h.onstop = () => f(new Blob(u, { type: h.mimeType || o }));
        h.onerror = () => m(Error("เบราว์เซอร์บันทึกไม่สำเร็จ"));
        s.addEventListener(
          "abort",
          () => {
            this.pause();
            h.state === "recording" && h.stop();
          },
          { once: !0 },
        );
        h.start(500);
        this.play();
      });
    } finally {
      this.rec = void 0;
      c.getVideoTracks().forEach((f) => f.stop());
      this.pause();
    }
  }
}
