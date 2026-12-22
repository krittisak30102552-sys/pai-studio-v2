// @ts-nocheck
// การตัด / แยก / ความเร็ว ของคลิปและเสียง (ใช้ร่วมกันทั้งไทม์ไลน์มือถือและเดสก์ท็อป)
import { gp, pn, newId, spd, clampSpeed, decodeAudio, waveOf } from "./engine.js";

export const SPEED_PRESETS = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 2, 3, 4, 8];
export const fmtSpeed = (s) => (s && Math.abs(s - 1) > 0.001 ? +(+s).toFixed(2) + "× " : "");

export function fixCues(cues, total, mark = true) {
  return cues
    .filter((c) => c.start < total)
    .map((c) => ({ ...c, end: Math.min(c.end, total), ...(mark ? { review: true, kind: "ยังไม่ตรงเสียง" } : {}) }));
}

/** เปลี่ยนความเร็วของคลิปหรือเสียง (ความยาวบนไทม์ไลน์ปรับตามอัตโนมัติ) */
export function applySpeed(p, target, speed, keepPitch, all = false) {
  const sp = clampSpeed(speed);
  const fix = (it) => ({ ...it, speed: sp, keepPitch, length: Math.max(0.05, (it.length * spd(it)) / sp) });
  let next;
  if (target.kind === "audio") {
    next = { ...p, audios: (p.audios || []).map((a, i) => (i === target.idx ? fix(a) : a)) };
  } else {
    next = { ...p, clips: p.clips.map((c, i) => (all || i === target.idx ? fix(c) : c)) };
  }
  const t0 = pn(p.clips),
    t1 = pn(next.clips);
  if (Math.abs(t0 - t1) > 0.001) next.cues = fixCues(next.cues, t1);
  return next;
}

export function makeOps(C) {
  const { p, time, track, aud, selectedCue, commit, setTrack, setAud, selectCue, openSpeed, toast, setWave } = C;
  const { index, start } = gp(p.clips, time);
  const clip = p.clips[index];
  const local = time - start;
  const a = track === "audio" ? p.audios?.[aud] : null;
  const aLocal = a ? time - (a.start || 0) : 0;
  const ok = (len, l) => l > 0.08 && len - l > 0.08;
  const o = {
    clipSilent: !!clip?.silent,
    canSplit: a ? ok(a.length, aLocal) : !!clip && ok(clip.length, local),
    canDelete: track === "video" ? p.clips.length > 1 : track === "audio" ? !!a : !!p.cues[selectedCue],
    canSpeed: track === "audio" ? !!a : !!clip,
    canDetach: !!clip && !clip.silent && track !== "audio",
    canToggleSound: !!clip && track !== "audio",
    speedLabel: a ? fmtSpeed(a.speed).trim() || "ความเร็ว" : fmtSpeed(clip?.speed).trim() || "ความเร็ว",
    split() {
      if (a) {
        const sp = spd(a);
        const A = (p.audios || []).slice();
        A.splice(aud, 1, { ...a, length: aLocal }, { ...a, id: newId(), start: (a.start || 0) + aLocal, offset: a.offset + aLocal * sp, length: a.length - aLocal });
        commit({ ...p, audios: A });
        setAud(aud + 1);
        return;
      }
      if (!clip || !ok(clip.length, local)) return;
      const sp = spd(clip);
      commit({
        ...p,
        clips: [
          ...p.clips.slice(0, index),
          { ...clip, length: local },
          { ...clip, id: newId(), offset: clip.offset + local * sp, length: clip.length - local },
          ...p.clips.slice(index + 1),
        ],
      });
      setTrack("video");
    },
    duplicate() {
      if (a) {
        const A = (p.audios || []).slice();
        A.splice(aud + 1, 0, { ...a, id: newId(), start: (a.start || 0) + a.length });
        commit({ ...p, audios: A });
        setAud(aud + 1);
        return;
      }
      if (!clip) return;
      commit({ ...p, clips: [...p.clips, { ...clip, id: newId() }] });
    },
    remove() {
      if (track === "video") {
        const R = p.clips.filter((_, i) => i !== index);
        commit({ ...p, clips: R, cues: fixCues(p.cues, pn(R)) });
      } else if (track === "audio") {
        commit({ ...p, audios: (p.audios || []).filter((_, i) => i !== aud), cues: p.cues.map((c) => ({ ...c, kind: "ยังไม่ตรงเสียง", review: true })) });
        setAud(Math.max(0, aud - 1));
      } else {
        commit({ ...p, cues: p.cues.filter((_, i) => i !== selectedCue) });
        selectCue(Math.max(0, selectedCue - 1));
      }
    },
    speed: () => openSpeed(),
    toggleSound() {
      if (!clip) return;
      commit({ ...p, clips: p.clips.map((c, i) => (i === index ? { ...c, silent: !c.silent } : c)) });
    },
    async detach() {
      if (!clip) return;
      const buf = await decodeAudio(clip.url);
      if (!buf) return toast("คลิปนี้ไม่มีเสียงให้แยก");
      const id = newId();
      const seg = {
        id,
        mid: clip.mid,
        sk: clip.sample ? clip.sk : undefined,
        sample: clip.sample,
        blob: clip.blob,
        name: clip.name.replace(/\.[^.]+$/, "") + " (เสียง)",
        url: clip.url,
        offset: clip.offset,
        length: clip.length,
        srcLen: clip.srcLen,
        start,
        speed: clip.speed || 1,
        keepPitch: clip.keepPitch !== false,
      };
      const A = [...(p.audios || []), seg];
      commit({ ...p, clips: p.clips.map((c, i) => (i === index ? { ...c, silent: true } : c)), audios: A });
      setTrack("audio");
      setAud(A.length - 1);
      toast("แยกเสียงออกจากคลิปแล้ว • ตัด/เร่ง/ลบเสียงแยกได้เลย");
      const w = await waveOf(clip.url);
      if (w) setWave(id, w);
    },
  };
  return o;
}
