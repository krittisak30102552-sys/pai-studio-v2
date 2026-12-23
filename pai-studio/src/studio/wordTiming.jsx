// @ts-nocheck
import * as React from "react";

/**
 * Word-level caption timing helpers.
 * Existing cues remain valid: wordTimings is an optional additive field.
 */
export function tokenizeCaptionWords(text) {
  const value = String(text || "");
  if (!value.trim()) return [];
  if (typeof Intl !== "undefined" && Intl.Segmenter) {
    try {
      const segmenter = new Intl.Segmenter("th", { granularity: "word" });
      return Array.from(segmenter.segment(value))
        .filter((part) => part.isWordLike && /[\\p{L}\\p{N}]/u.test(part.segment))
        .map((part) => part.segment);
    } catch {}
  }
  return value.match(/[\\p{L}\\p{M}\\p{N}]+/gu) || [];
}

export function createWordTimings(text, start, end) {
  const words = tokenizeCaptionWords(text);
  if (!words.length || !Number.isFinite(start) || !Number.isFinite(end) || end <= start) return [];
  const weights = words.map((word) => Math.max(1, Array.from(word).length));
  const total = weights.reduce((sum, weight) => sum + weight, 0);
  let cursor = start;
  return words.map((word, index) => {
    const wordStart = cursor;
    cursor = index === words.length - 1 ? end : cursor + ((end - start) * weights[index]) / total;
    return { id: `word-${index}`, text: word, start: wordStart, end: cursor, estimated: true };
  });
}

export function ensureWordTimings(cue) {
  const current = Array.isArray(cue?.wordTimings) ? cue.wordTimings : [];
  const words = tokenizeCaptionWords(cue?.text);
  const matches =
    current.length === words.length &&
    current.every((item, index) => item.text === words[index] && Number.isFinite(item.start) && Number.isFinite(item.end));
  return matches ? current : createWordTimings(cue?.text, cue?.start, cue?.end);
}

export function updateWordTiming(items, index, field, value, cueStart, cueEnd) {
  if (!items[index] || !["start", "end"].includes(field)) return items;
  const next = items.map((item) => ({ ...item }));
  const min = cueStart;
  const max = cueEnd;
  const previous = next[index - 1];
  const following = next[index + 1];
  const lower = field === "start" ? Math.max(min, previous?.end ?? min) : Math.max(min, next[index].start);
  const upper = field === "start" ? Math.min(max, next[index].end) : Math.min(max, following?.start ?? max);
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) return items;
  next[index][field] = Math.max(lower, Math.min(upper, numeric));
  next[index].estimated = false;
  return next;
}

export function WordTimingEditor({ cue, onChange, onSeek }) {
  const words = ensureWordTimings(cue);
  const changed = words !== cue.wordTimings;
  const [selected, setSelected] = React.useState(0);
  React.useEffect(() => setSelected(0), [cue?.text, cue?.start, cue?.end]);
  React.useEffect(() => { if (changed) onChange(words); }, [cue?.text, cue?.start, cue?.end]);
  const commit = (next) => onChange(next);
  const nudge = (index, field, amount) => {
    const item = words[index];
    if (!item) return;
    commit(updateWordTiming(words, index, field, item[field] + amount, cue.start, cue.end));
  };
  return React.createElement("section", { className: "word-timing-editor" },
    React.createElement("div", { className: "word-timing-head" },
      React.createElement("b", null, "แก้เวลาแยกแต่ละคำ"),
      React.createElement("button", {
        type: "button",
        className: "soft",
        onClick: () => commit(createWordTimings(cue.text, cue.start, cue.end)),
      }, "แบ่งเวลาใหม่"),
    ),
    React.createElement("small", null, "เวลาเริ่ม–จบเป็นการประมาณตามความยาวคำ ปรับให้ตรงเสียงจริงก่อนส่งออก"),
    changed && React.createElement("small", { className: "word-timing-note" }, "ข้อความเปลี่ยนแล้ว กด “แบ่งเวลาใหม่” เพื่อสร้างช่วงคำให้ตรงกับข้อความ"),
    words.length
      ? React.createElement("div", { className: "word-timing-list" },
          words.map((word, index) => React.createElement("div", {
            className: "word-timing-row" + (selected === index ? " active" : ""),
            key: word.id || index,
            onClick: () => { setSelected(index); onSeek?.(word.start); },
          },
            React.createElement("b", null, word.text),
            React.createElement("label", null, "เริ่ม",
              React.createElement("input", {
                type: "number", min: cue.start, max: cue.end, step: "0.01",
                value: Number(word.start).toFixed(2),
                onClick: (event) => event.stopPropagation(),
                onChange: (event) => commit(updateWordTiming(words, index, "start", event.target.value, cue.start, cue.end)),
              }),
            ),
            React.createElement("label", null, "จบ",
              React.createElement("input", {
                type: "number", min: cue.start, max: cue.end, step: "0.01",
                value: Number(word.end).toFixed(2),
                onClick: (event) => event.stopPropagation(),
                onChange: (event) => commit(updateWordTiming(words, index, "end", event.target.value, cue.start, cue.end)),
              }),
            ),
            React.createElement("div", { className: "word-timing-nudge" },
              React.createElement("button", { type: "button", onClick: (event) => { event.stopPropagation(); nudge(index, "start", -0.05); } }, "เริ่ม −0.05"),
              React.createElement("button", { type: "button", onClick: (event) => { event.stopPropagation(); nudge(index, "end", 0.05); } }, "จบ +0.05"),
            ),
          )),
        )
      : React.createElement("p", null, "ไม่พบคำที่แบ่งเวลาได้ในข้อความนี้"),
  );
}
