const textSources = import.meta.glob(
  [
    "../**/*.{js,jsx,ts,tsx,css,json,html,md}",
    "../../{README.md,index.html,package.json,tsconfig.json,vite.config.ts}",
  ],
  { eager: true, query: "?raw", import: "default" },
);

const assetSources = import.meta.glob("../assets/*", {
  eager: true,
  import: "default",
});

const encoder = new TextEncoder();

function crc32(bytes) {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i += 1) {
    crc ^= bytes[i];
    for (let bit = 0; bit < 8; bit += 1) {
      crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function put16(view, offset, value) {
  view.setUint16(offset, value, true);
}

function put32(view, offset, value) {
  view.setUint32(offset, value >>> 0, true);
}

function makeZip(entries) {
  const localParts = [];
  const centralParts = [];
  let localOffset = 0;
  let centralSize = 0;

  for (const entry of entries) {
    const name = encoder.encode(entry.name);
    const data = entry.data instanceof Uint8Array ? entry.data : encoder.encode(entry.data);
    const checksum = crc32(data);

    const localHeader = new Uint8Array(30);
    const localView = new DataView(localHeader.buffer);
    put32(localView, 0, 0x04034b50);
    put16(localView, 4, 20);
    put16(localView, 6, 0x0800);
    put16(localView, 8, 0);
    put16(localView, 10, 0);
    put16(localView, 12, 0x21);
    put32(localView, 14, checksum);
    put32(localView, 18, data.length);
    put32(localView, 22, data.length);
    put16(localView, 26, name.length);
    put16(localView, 28, 0);
    localParts.push(localHeader, name, data);

    const centralHeader = new Uint8Array(46);
    const centralView = new DataView(centralHeader.buffer);
    put32(centralView, 0, 0x02014b50);
    put16(centralView, 4, 20);
    put16(centralView, 6, 20);
    put16(centralView, 8, 0x0800);
    put16(centralView, 10, 0);
    put16(centralView, 12, 0);
    put16(centralView, 14, 0x21);
    put32(centralView, 16, checksum);
    put32(centralView, 20, data.length);
    put32(centralView, 24, data.length);
    put16(centralView, 28, name.length);
    put16(centralView, 30, 0);
    put16(centralView, 32, 0);
    put16(centralView, 34, 0);
    put16(centralView, 36, 0);
    put32(centralView, 38, 0);
    put32(centralView, 42, localOffset);
    centralParts.push(centralHeader, name);

    localOffset += localHeader.length + name.length + data.length;
    centralSize += centralHeader.length + name.length;
  }

  const end = new Uint8Array(22);
  const endView = new DataView(end.buffer);
  put32(endView, 0, 0x06054b50);
  put16(endView, 4, 0);
  put16(endView, 6, 0);
  put16(endView, 8, entries.length);
  put16(endView, 10, entries.length);
  put32(endView, 12, centralSize);
  put32(endView, 16, localOffset);
  put16(endView, 20, 0);

  return new Blob([...localParts, ...centralParts, end], { type: "application/zip" });
}

function archivePath(key) {
  if (key.startsWith("../../")) return "pai-studio/" + key.slice(6);
  if (key.startsWith("../")) return "pai-studio/src/" + key.slice(3);
  return "pai-studio/" + key.replace(/^\/+/, "");
}

function saveBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export async function downloadHtml() {
  const html = "<!doctype html>\n" + document.documentElement.outerHTML;
  saveBlob(new Blob([html], { type: "text/html;charset=utf-8" }), "pai-studio.html");
}

export async function downloadSource() {
  const entries = [];

  for (const [key, source] of Object.entries(textSources)) {
    if (typeof source === "string") {
      entries.push({ name: archivePath(key), data: encoder.encode(source) });
    }
  }

  for (const [key, url] of Object.entries(assetSources)) {
    const response = await fetch(url);
    if (!response.ok) throw new Error("ดาวน์โหลดไฟล์สื่อไม่สำเร็จ: " + key);
    entries.push({ name: archivePath(key), data: new Uint8Array(await response.arrayBuffer()) });
  }

  if (!entries.length) throw new Error("ไม่พบไฟล์ Source Code สำหรับดาวน์โหลด");
  saveBlob(makeZip(entries), "pai-studio-source.zip");
  return entries.length;
}
