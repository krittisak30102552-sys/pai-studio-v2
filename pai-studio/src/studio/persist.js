// @ts-nocheck
// ระบบเซฟ: IndexedDB (เก็บโปรเจกต์ + ไฟล์วิดีโอ/เสียงต้นฉบับ) → เปิดกลับมาแก้ต่อได้
import { sampleSrc } from "./samples.js";
import { newId } from "./engine.js";

const DB = "pai-studio-v2";
let dbp;
function db() {
  return (dbp ??= new Promise((res, rej) => {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => {
      r.result.createObjectStore("projects", { keyPath: "id" });
      r.result.createObjectStore("blobs");
    };
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  }));
}
const run = async (store, mode, fn) => {
  const d = await db();
  return new Promise((res, rej) => {
    const tx = d.transaction(store, mode);
    const out = fn(tx.objectStore(store));
    tx.oncomplete = () => res(out?.result);
    tx.onerror = () => rej(tx.error);
    tx.onabort = () => rej(tx.error);
  });
};

const savedBlobs = new Set();

const strip = (it) => {
  const { blob, ...rest } = it;
  if (it.sample) return { ...rest, url: undefined, thumb: undefined };
  return { ...rest, url: undefined };
};

function collectItems(project, library) {
  const m = new Map();
  for (const it of [...project.clips, ...(project.audios || []), ...library]) if (it.mid && it.blob) m.set(it.mid, it.blob);
  return m;
}

export const AUTOSAVE_ID = "autosave";

export async function saveProject({ id, name, project, library, script }, { named = false } = {}) {
  const blobs = collectItems(project, library);
  for (const [mid, blob] of blobs) {
    if (savedBlobs.has(mid)) continue;
    await run("blobs", "readwrite", (s) => s.put(blob, mid));
    savedBlobs.add(mid);
  }
  const rec = {
    id,
    named,
    name,
    updated: Date.now(),
    thumb: project.clips.find((c) => c.thumb && !c.sample)?.thumb || project.clips[0]?.thumb || "",
    duration: project.clips.reduce((a, c) => a + c.length, 0),
    data: {
      project: { ...project, clips: project.clips.map(strip), audios: (project.audios || []).map(strip) },
      library: library.map(strip),
      script: script || "",
    },
  };
  // thumb ของตัวอย่างเป็น asset ภายในไฟล์ — ไม่ต้องเก็บซ้ำ
  if (project.clips.every((c) => c.sample)) rec.thumb = "";
  await run("projects", "readwrite", (s) => s.put(rec));
  return rec;
}

export async function listProjects() {
  const all = (await run("projects", "readonly", (s) => s.getAll())) || [];
  return all.map(({ data, ...meta }) => meta).sort((a, b) => b.updated - a.updated);
}

export async function deleteProject(id) {
  await run("projects", "readwrite", (s) => s.delete(id));
}

export async function loadProject(id) {
  const rec = await run("projects", "readonly", (s) => s.get(id));
  if (!rec) return null;
  const urls = new Map();
  const restore = async (it) => {
    if (it.sk && sampleSrc(it.sk)) return { ...it, ...sampleSrc(it.sk) };
    if (!it.mid) return null;
    let e = urls.get(it.mid);
    if (!e) {
      const blob = await run("blobs", "readonly", (s) => s.get(it.mid));
      if (!blob) return null;
      e = { url: URL.createObjectURL(blob), blob };
      urls.set(it.mid, e);
      savedBlobs.add(it.mid);
    }
    return { ...it, ...e };
  };
  const d = rec.data;
  const clips = (await Promise.all(d.project.clips.map(restore))).filter(Boolean);
  if (!clips.length) return null;
  const audios = (await Promise.all((d.project.audios || []).map(restore))).filter(Boolean);
  const library = (await Promise.all(d.library.map(restore))).filter(Boolean);
  return { id: rec.id, name: rec.name, script: d.script, project: { ...d.project, clips, audios }, library };
}

export const newProjectId = () => "p-" + newId();
export async function requestPersistence() {
  try {
    await navigator.storage?.persist?.();
  } catch {}
}
