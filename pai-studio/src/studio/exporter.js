// @ts-nocheck
import {
  Output,
  BufferTarget,
  Mp4OutputFormat,
  WebMOutputFormat,
  CanvasSource,
  AudioBufferSource,
  Input,
  ALL_FORMATS,
  BlobSource,
  CanvasSink,
  canEncodeVideo,
  canEncodeAudio,
} from "mediabunny";
import { pn, jv, spd, planSegment, audibleSegments } from "./engine.js";

export const RESOLUTIONS = [
  { id: "1080", label: "1080p", sub: "1080 × 1920", w: 1080, h: 1920 },
  { id: "1440", label: "2K", sub: "1440 × 2560", w: 1440, h: 2560 },
  { id: "2160", label: "4K", sub: "2160 × 3840", w: 2160, h: 3840 },
];
export const FPS_OPTIONS = [24, 30, 60, 120];

export function pickBitrate(w, h, fps) {
  const bpp = 0.16 * Math.pow(30 / fps, 0.5);
  return Math.round(Math.min(120e6, Math.max(4e6, w * h * fps * bpp)));
}

/** ตรวจว่าเบราว์เซอร์เข้ารหัสค่าที่เลือกได้ไหม แล้วเลือก codec ที่ดีที่สุด */
export async function pickCodecs(w, h, fps, needAudio) {
  const bitrate = pickBitrate(w, h, fps);
  const cfg = { width: w, height: h, bitrate, frameRate: fps };
  const aac = needAudio ? await canEncodeAudio("aac", { numberOfChannels: 2, sampleRate: 48000 }).catch(() => false) : true;
  if ((await canEncodeVideo("avc", cfg).catch(() => false)) && aac) return { video: "avc", audio: "aac", mp4: true, bitrate };
  for (const v of ["vp9", "av1", "vp8"]) {
    if (await canEncodeVideo(v, cfg).catch(() => false)) return { video: v, audio: "opus", mp4: false, bitrate };
  }
  if (await canEncodeVideo("avc", cfg).catch(() => false)) return { video: "avc", audio: "aac", mp4: true, bitrate, noAudio: !aac };
  return null;
}

export async function exportWebCodecs(p, opt, signal, onProgress) {
  const { fps, w, h } = opt;
  const k = w / 1080;
  const audible = audibleSegments(p);
  const pick = await pickCodecs(w, h, fps, audible.length > 0);
  if (!pick) throw Error(`เบราว์เซอร์นี้เข้ารหัส ${h === 3840 ? "4K" : h === 2560 ? "2K" : "1080p"} ที่ ${fps} FPS ไม่ได้ ลองลดความละเอียดหรือ FPS`);
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const f = canvas.getContext("2d");
  const out = new Output({ target: new BufferTarget(), format: pick.mp4 ? new Mp4OutputFormat() : new WebMOutputFormat() });
  const vsrc = new CanvasSource(canvas, { codec: pick.video, bitrate: pick.bitrate, keyFrameInterval: 2 });
  out.addVideoTrack(vsrc, { frameRate: fps });
  const total = pn(p.clips);

  // ── เสียง: มิกซ์คลิป + ไฟล์เสียง (รองรับความเร็ว/ตำแหน่ง) ──
  const asrc = new AudioBufferSource({ codec: pick.audio, bitrate: 192000 });
  let hasAudio = false;
  const off = new OfflineAudioContext(2, Math.max(1, Math.ceil(48000 * total)), 48000);
  if (!pick.noAudio) {
    for (const { seg, start } of audible) {
      signal.throwIfAborted();
      const plan = await planSegment(seg);
      if (!plan) continue;
      const node = off.createBufferSource();
      node.buffer = plan.buffer;
      node.playbackRate.value = plan.rate;
      const g = off.createGain();
      const tl = plan.dur / plan.rate;
      g.gain.setValueAtTime(0, start);
      g.gain.linearRampToValueAtTime(1, start + 0.004);
      if (tl > 0.03) {
        g.gain.setValueAtTime(1, start + tl - 0.008);
        g.gain.linearRampToValueAtTime(0, start + tl);
      }
      node.connect(g);
      g.connect(off.destination);
      node.start(start, plan.offset, plan.dur);
      hasAudio = true;
    }
  }
  if (hasAudio) out.addAudioTrack(asrc);
  signal.throwIfAborted();
  await out.start();
  try {
    let x = 0,
      P = 0;
    for (const clip of p.clips) {
      signal.throwIfAborted();
      const input = new Input({ formats: ALL_FORMATS, source: new BlobSource(await (await fetch(clip.url, { signal })).blob()) });
      try {
        const track = await input.getPrimaryVideoTrack();
        if (!track) throw Error("ไม่พบภาพวิดีโอ");
        const sink = new CanvasSink(track, { width: w, height: h, fit: "cover", poolSize: 3 });
        const first = await track.getFirstTimestamp();
        let dur = Infinity;
        try {
          dur = await input.computeDuration();
        } catch {}
        const sp = spd(clip);
        const R = x + clip.length;
        const n = Math.ceil(R * fps - 1e-7) - P;
        const stamps = Array.from({ length: Math.max(0, n) }, (_, i) =>
          Math.min(Math.max(first, clip.offset + ((P + i) / fps - x) * sp), Math.max(first, dur - 0.002)),
        );
        for await (const fr of sink.canvasesAtTimestamps(stamps)) {
          signal.throwIfAborted();
          if (!fr) throw Error("ไม่พบเฟรมในคลิป");
          f.setTransform(1, 0, 0, 1, 0, 0);
          f.filter = p.filter || "none";
          f.drawImage(fr.canvas, 0, 0, w, h);
          f.filter = "none";
          f.save();
          f.scale(k, k);
          jv(f, p, P / fps);
          f.restore();
          await vsrc.add(P / fps, 1 / fps);
          P++;
          if (P % 5 === 0) onProgress(P / fps);
        }
        x = R;
      } finally {
        input.dispose();
      }
    }
    vsrc.close();
    if (hasAudio) {
      signal.throwIfAborted();
      await asrc.add(await off.startRendering());
      asrc.close();
    }
    signal.throwIfAborted();
    onProgress(total);
    await out.finalize();
    return { blob: new Blob([out.target.buffer], { type: pick.mp4 ? "video/mp4" : "video/webm" }), info: pick };
  } catch (e) {
    await out.cancel().catch(() => {});
    throw e;
  }
}
