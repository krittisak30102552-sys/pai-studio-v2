// @ts-nocheck
import * as Be from 'react';
import * as F from 'react/jsx-runtime';
import { Oe, $3, AT, Am, Bm, Ec, G3, Gv, H3, J3, K3, LT, Mm, Q3, UT, X3, Xv, Y3, Z3, _u, a4, bT, bp, c4, cb, dT, e4, i4, kT, kp, l4, lT, ld, n4, o4, ob, r4, s4, sT, sb, t4, tT, ud, wp, yp, Hu, I4, P4, bb, qi, go } from './core.js';
import { rx } from './timeline.jsx';
import { Engine as F3, pn, gp, newId, spd, clampSpeed, waveOf, MIN_SPEED, MAX_SPEED, planSegment } from './engine.js';
import { importFile as B3 } from './media.js';
import { exportWebCodecs, pickCodecs, RESOLUTIONS, FPS_OPTIONS } from './exporter.js';
import { makeProject, makeSamples } from './samples.js';
import { saveProject, listProjects, deleteProject, loadProject, newProjectId, requestPersistence, AUTOSAVE_ID } from './persist.js';
import { downloadHtml, downloadSource } from './download.js';
import { IcGauge, IcSave, IcDownload, IcUnlink, IcFolder, IcCode, IcFile } from './extraIcons.js';
import { makeOps, applySpeed, SPEED_PRESETS, fmtSpeed } from './ops.js';
import { WordTimingEditor, createWordTimings } from './wordTiming.jsx';
function vp({ values: n }) {
  return F.jsx("svg", {
    viewBox: "0 0 1000 80",
    preserveAspectRatio: "none",
    className: "wave",
    children: Array.from({ length: 500 }, (e, t) => {
      const i = n
        ? Math.min(38, n[Math.floor((t * n.length) / 500)] * 52)
        : 3 + Math.abs(Math.sin(t * 0.31) * Math.cos(t * 0.053) * Math.sin(t * 8)) * 28 + Math.sin(t * 29) ** 2 * 9;
      return F.jsx("path", { strokeWidth: "1.55", stroke: "currentColor", d: `M${t * 2} ${40 - i}v${2 * i}` }, t);
    }),
  });
}
function _4({ p: n, time: e, seek: t, commit: i, undo: s, redo: o, selected: c, select: u, track: h, setTrack: f, add: m, ops: OPS, aud: AUD, setAud: SETAUD }) {
  const [g, k] = Be.useState(1),
    [b, w] = Be.useState(!0),
    v = Be.useRef(null),
    S = pn(n.clips),
    { index: C, start: M } = gp(n.clips, e),
    x = n.clips[C],
    P = e - M,
    _ = (R) => `${(R / S) * 100}%`,
    A = [0.25, 0.5, 1, 2, 5, 10, 20, 30, 60, 120, 300, 600, 1200, 3600].find((R) => R >= S / g / 10) ?? 7200;
  const B = () => OPS.split(),
    O = () => OPS.remove();
  function j(R, V = !1) {
    const H = v.current.getBoundingClientRect();
    let ae = Math.max(0, Math.min(1, (R - H.left) / H.width)) * S;
    if (b && V) {
      const re = n.cues.find((pe) => Math.abs(pe.start - ae) < (S / H.width) * 6);
      re && (ae = re.start);
    }
    t(ae);
  }
  return F.jsxs("section", {
    className: "timeline",
    children: [
      F.jsxs("div", {
        className: "tools bar",
        children: [
          F.jsx("button", { title: "เลิกทำ", disabled: !s, onClick: s, children: F.jsx(AT, {}) }),
          F.jsx("button", { title: "ทำซ้ำ", disabled: !o, onClick: o, children: F.jsx(kT, {}) }),
          F.jsx("i", {}),
          F.jsx("button", { title: "แยกคลิปที่หัวอ่าน", disabled: !OPS.canSplit, onClick: B, children: F.jsx(bT, {}) }),
          F.jsx("button", { title: "ทำสำเนาคลิป", onClick: () => OPS.duplicate(), children: F.jsx(Xv, {}) }),
          F.jsx("button", { title: "ความเร็ว คลิป/เสียง", disabled: !OPS.canSpeed, onClick: () => OPS.speed(), children: F.jsx(IcGauge, {}) }),
          F.jsx("button", { title: "แยกเสียงออกจากคลิป", disabled: !OPS.canDetach, onClick: () => OPS.detach(), children: F.jsx(IcUnlink, {}) }),
          F.jsx("button", { title: "เปิด/ปิดเสียงของคลิปนี้", disabled: !OPS.canToggleSound, onClick: () => OPS.toggleSound(), children: OPS.clipSilent ? F.jsx(bp, {}) : F.jsx(wp, {}) }),
          F.jsx("button", {
            title: "ลบรายการที่เลือก",
            disabled: !OPS.canDelete,
            onClick: O,
            children: F.jsx(yp, {}),
          }),
          F.jsx("i", {}),
          F.jsxs("button", { title: "เพิ่มคำบรรยาย", onClick: m, children: [F.jsx(kp, {}), F.jsx(_u, { size: 11 })] }),
          F.jsx("div", { className: "grow" }),
          F.jsx("button", { title: "ดูดตำแหน่งเข้าขอบคำบรรยาย", className: b ? "lit" : "", onClick: () => w(!b), children: F.jsx(sT, {}) }),
          F.jsx("i", {}),
          F.jsx("button", { title: "ย่อ", onClick: () => k(Math.max(1, g - 0.5)), children: F.jsx(UT, {}) }),
          F.jsx("input", {
            "aria-label": "ซูมไทม์ไลน์",
            type: "range",
            min: 1,
            max: 6,
            step: 0.1,
            value: g,
            onChange: (R) => k(+R.target.value),
          }),
          F.jsx("button", { title: "ขยาย", onClick: () => k(Math.min(6, g + 0.5)), children: F.jsx(LT, {}) }),
          F.jsx("button", { title: "พอดีไทม์ไลน์", onClick: () => k(1), children: F.jsx(lT, {}) }),
        ],
      }),
      F.jsxs("div", {
        className: "trackarea",
        children: [
          F.jsxs("div", {
            className: "heads lanes",
            children: [
              F.jsx("div", {}),
              F.jsxs("div", {
                children: [
                  F.jsx(ld, {}),
                  F.jsx("button", {
                    title: "แสดง/ซ่อนคำบรรยาย",
                    onClick: () => i({ ...n, hidden: !n.hidden }),
                    children: n.hidden ? F.jsx(Mm, {}) : F.jsx(Am, {}),
                  }),
                ],
              }),
              F.jsxs("div", {
                children: [
                  F.jsx(tT, {}),
                  F.jsx("button", {
                    title: "แสดง/ซ่อนวิดีโอ",
                    onClick: () => i({ ...n, hideVideo: !n.hideVideo }),
                    children: n.hideVideo ? F.jsx(Mm, {}) : F.jsx(Am, {}),
                  }),
                ],
              }),
              F.jsxs("div", {
                children: [
                  F.jsx(ud, {}),
                  F.jsx("button", {
                    title: "เปิด/ปิดเสียง",
                    onClick: () => i({ ...n, muted: !n.muted }),
                    children: n.muted ? F.jsx(bp, {}) : F.jsx(wp, {}),
                  }),
                ],
              }),
            ],
          }),
          F.jsx("div", {
            className: "scrolltime",
            children: F.jsxs("div", {
              className: "lanes contenttime",
              style: { width: `${g * 100}%` },
              ref: v,
              onPointerDown: (R) => {
                (R.currentTarget.setPointerCapture(R.pointerId), j(R.clientX));
              },
              onPointerMove: (R) => {
                R.currentTarget.hasPointerCapture(R.pointerId) && R.buttons && j(R.clientX, !0);
              },
              children: [
                F.jsx("div", {
                  className: "ruler",
                  children: Array.from({ length: Math.ceil((S / A) * 5) }, (R, V) =>
                    F.jsx("span", { style: { left: _((V * A) / 5) }, children: V % 5 === 0 ? qi((V * A) / 5, A < 1) : "" }, V),
                  ),
                }),
                F.jsx("div", {
                  className: "line",
                  style: { opacity: n.hidden ? 0.4 : 1 },
                  children: n.cues.map((R, V) =>
                    F.jsx(
                      "button",
                      {
                        className: "blockcue " + (h === "text" && c === V ? "chosen" : ""),
                        title: R.text,
                        onPointerDown: () => u(V),
                        style: { left: _(R.start), width: `calc(${_(R.end - R.start)} - 3px)` },
                        children: R.text,
                      },
                      V,
                    ),
                  ),
                }),
                F.jsx("div", {
                  className: "line videos",
                  style: { opacity: n.hideVideo ? 0.35 : 1 },
                  children: n.clips.map((R, V) =>
                    F.jsx(
                      "button",
                      {
                        className: h === "video" && V === C ? "chosen" : "",
                        onPointerDown: () => f("video"),
                        style: { width: _(R.length), backgroundImage: `url(${R.thumb})` },
                        children: F.jsx("small", { children: fmtSpeed(R.speed) + R.name }),
                      },
                      V,
                    ),
                  ),
                }),
                F.jsx("div", {
                  className: "line audios",
                  children: (n.audios || []).length
                    ? (n.audios || []).map((Au, ai) =>
                        F.jsxs(
                          "button",
                          {
                            onPointerDown: () => {
                              f("audio");
                              SETAUD(ai);
                            },
                            className: h === "audio" && AUD === ai ? "chosen" : "",
                            style: { left: _(Au.start || 0), width: _(Math.min(S - (Au.start || 0), Au.length)), opacity: n.muted ? 0.35 : 1 },
                            children: [F.jsx("small", { children: fmtSpeed(Au.speed) + Au.name }), F.jsx(vp, { values: Au.wave })],
                          },
                          Au.id || ai,
                        ),
                      )
                    : F.jsxs("span", { children: [F.jsx(dT, { size: 13 }), " เสียงต้นฉบับ"] }),
                }),
                F.jsx("div", { className: "needle", style: { left: _(e) } }),
              ],
            }),
          }),
        ],
      }),
    ],
  });
}
const vb = [
    ["สื่อ", X3],
    ["เสียง", ud],
    ["ข้อความ", kp],
    ["คำบรรยาย", ld],
    ["สติกเกอร์", s4],
    ["เอฟเฟกต์", l4],
  ],
  M4 = ["none", "saturate(1.5)", "brightness(1.14) contrast(1.1)", "sepia(.4)", "grayscale(1)", "hue-rotate(30deg)"],
  em = (n) => (n instanceof Error ? n.message : "เกิดข้อผิดพลาด"),
  Qs = rx({
    Ce: Be,
    $n: pn,
    kT: gp,
    Os: qi,
    wS: vp,
    icons: {
      undo: AT,
      redo: kT,
      split: bT,
      copy: Xv,
      trash: yp,
      addText: kp,
      magnet: sT,
      zoomOut: UT,
      zoomIn: LT,
      fit: lT,
      pencil: Bm,
      caption: ld,
      video: tT,
      audio: ud,
      eyeOff: Mm,
      eye: Am,
      volOff: bp,
      volOn: wp,
      minus: dT,
      close: Ec,
      edit: Gv,
      gauge: IcGauge,
      unlink: IcUnlink,
    },
  });
function B4() {
  const [n] = Be.useState(() => new F3()),
    [e, t] = Be.useState(makeProject),
    [i, s] = Be.useState(2.12),
    [o, c] = Be.useState(!1),
    [u, h] = Be.useState(() => [...e.clips, ...e.audios]),
    [f, m] = Be.useState(0),
    [g, k] = Be.useState(0),
    [b, w] = Be.useState(!1),
    [v, S] = Be.useState(0),
    [C, M] = Be.useState(1),
    [x, P] = Be.useState("text"),
    [_, A] = Be.useState(""),
    [B, O] = Be.useState("รีวิวเซรั่มผิวใส"),
    [j, R] = Be.useState(""),
    [V, H] = Be.useState(bb("tiktok")),
    [ae, re] = Be.useState(!1),
    [pe, W] = Be.useState(""),
    [ne, le] = Be.useState(""),
    [Fe, He] = Be.useState(60),
    [D, J] = Be.useState(),
    [ce, de] = Be.useState(),
    [we, ze] = Be.useState(!1),
    [Re, dt] = Be.useState(!1),
    [Ke, Rt] = Be.useState(0),
    [aud, setAud] = Be.useState(0),
    [spDraft, setSpDraft] = Be.useState(1),
    [spKeep, setSpKeep] = Be.useState(true),
    [spAll, setSpAll] = Be.useState(false),
    [spT, setSpT] = Be.useState({ kind: "video", idx: 0 }),
    [exRes, setExRes] = Be.useState("1080"),
    [cinfo, setCinfo] = Be.useState(""),
    [projects, setProjects] = Be.useState([]),
    [pid, setPid] = Be.useState(AUTOSAVE_ID),
    [savedAt, setSavedAt] = Be.useState(0),
    [busy, setBusy] = Be.useState(""),
    dirty = Be.useRef(false),
    loaded = Be.useRef(false),
    pidRef = Be.useRef(AUTOSAVE_ID),
    refs = Be.useRef({}),
    Et = Qs.useMobile(),
    wn = Be.useRef(null),
    bn = Be.useRef(null),
    et = Be.useRef(e),
    lr = Be.useRef([]),
    mr = Be.useRef([]),
    pr = Be.useRef(null),
    di = Be.useRef(0),
    gr = Be.useRef(null),
    Pt = pn(e.clips),
    jn = e.clips.every((U) => U.sample),
    hi = e.cues.findIndex((U) => i >= U.start && i < U.end),
    ts = e.cues[hi],
    Ht = pe === "กำลังส่งออก",
    Un = o ? hi : C;
  function Yt(U) {
    (le(U), clearTimeout(di.current), (di.current = window.setTimeout(() => le(""), 4500)));
  }
  function _r() {
    (n.pause(), c(!1));
  }
  function Bt(U) {
    (_r(), n.seek(Math.max(0, Math.min(Pt, U))), s(n.time));
  }
  function fi(U) {
    (n.playing && _r(), n.seek(Math.max(0, Math.min(Pt, U))));
  }
  function Ca() {
    if (n.playing) {
      _r();
      return;
    }
    (n.time >= Pt && Bt(0), n.play(), c(!0));
  }
  function rs(U) {
    (_r(), (dirty.current = !0), (et.current = U), t(U), (n.last = ""), n.time > pn(U.clips) && Bt(pn(U.clips)));
  }
  function Gt(U) {
    (lr.current.push(et.current), lr.current.length > 80 && lr.current.shift(), (mr.current = []), rs(U));
  }
  function sn(U) {
    const ue = U ? lr : mr,
      Pe = U ? mr : lr;
    ue.current.length && (Pe.current.push(e), rs(ue.current.pop()));
  }
  function yt(U) {
    (_r(), A(U));
  }
  function Jt(U) {
    (M(U), P("text"), S(0));
  }
  (Be.useEffect(() => {
    n.seek(2.12);
    let U = 0;
    const ue = { v: -1, at: 0, p: !1 },
      Pe = () => {
        (n.frame(et.current, wn.current), Qs.timeStore.publish(n.time, n.playing));
        const $e = performance.now();
        ((n.time !== ue.v || n.playing !== ue.p) &&
          ($e - ue.at > 50 || n.playing !== ue.p) &&
          ((ue.v = n.time), (ue.p = n.playing), (ue.at = $e), s(n.time), c(n.playing)),
          (U = requestAnimationFrame(Pe)));
      };
    return (
      Pe(),
      document.fonts.ready.then(() => (n.last = "")),
      () => {
        (cancelAnimationFrame(U), n.pause());
      }
    );
  }, [n]),
    Be.useEffect(() => {
      n.prepare(e);
    }, [e, n]),
    Be.useEffect(() => {
      if (gr.current && Un >= 0) {
        const U = gr.current.children[Un];
        U &&
          (U.offsetTop < gr.current.scrollTop || U.offsetTop + U.offsetHeight > gr.current.scrollTop + gr.current.clientHeight) &&
          (gr.current.scrollTop = U.offsetTop - 65);
      }
    }, [Un, v]),
    Be.useEffect(() => {
      const U = (ue) => {
        pe ||
          (ue.key === "Escape" && (A(""), ze(!1)),
          !(_ || /INPUT|TEXTAREA|SELECT/.test(ue.target.tagName)) &&
            (ue.code === "Space" && (ue.preventDefault(), Ca()),
            (ue.key === "ArrowRight" || ue.key === "ArrowLeft") && Bt(i + (ue.key === "ArrowRight" ? 1 : -1) / Fe),
            ue.ctrlKey && ue.key === "z" && (ue.preventDefault(), sn(!ue.shiftKey))));
      };
      return (window.addEventListener("keydown", U), () => window.removeEventListener("keydown", U));
    }));
  function Nt(U) {
    const vids = U.filter((fe) => fe.thumb),
      auds = U.filter((fe) => !fe.thumb),
      Pe = auds.length > 0,
      $e = jn && vids.length > 0,
      baseAud = $e || (Pe && (e.audios || []).every((a) => a.sample)) ? (e.audios || []).filter((a) => !a.sample) : e.audios || [];
    const addClips = vids.map((fe) => ({ ...fe, id: newId(), silent: false })),
      addAuds = auds.map((fe) => ({ ...fe, id: newId(), start: Math.max(0, Math.min(Pt, n.time)) }));
    Gt({
      ...e,
      clips: $e ? addClips : [...e.clips, ...addClips],
      audios: [...baseAud, ...addAuds],
      muted: !1,
      cues:
        $e || (Pe && e.cues[0]?.kind === "ตัวอย่าง") ? [] : Pe ? e.cues.map((fe) => ({ ...fe, kind: "ยังไม่ตรงเสียง", review: !0 })) : e.cues,
    });
    $e && O(vids[0].name.replace(/\.[^.]+$/, ""));
    J(void 0);
    Bt(0);
    Jt(0);
    if (Pe) {
      P("audio");
      setAud(baseAud.length + addAuds.length - 1);
    }
    (Pe || $e) && S(2);
  }
  async function mi(U) {
    if (U?.length) {
      _r();
      try {
        const ue = await Promise.all(Array.from(U).map(B3));
        (h((Pe) => [...ue, ...Pe]), Nt(ue), Yt("เพิ่มสื่อในไทม์ไลน์แล้ว"));
      } catch (ue) {
        Yt(em(ue));
      } finally {
        bn.current && (bn.current.value = "");
      }
    }
  }
  function Ea(U) {
    (Jt(U), de({ ...e.cues[U] }), Bt(e.cues[U].start), yt("แก้ไขคำบรรยาย"));
  }
  function pi() {
    (de({ start: Math.min(i, Math.max(0, Pt - 0.28)), end: Math.min(Pt, i + 1.5), text: "", kind: "กำหนดเอง", review: !0 }),
      yt("เพิ่มคำบรรยาย"));
  }
  function vn() {
    if (!ce || !ce.text.trim() || ce.start < 0 || ce.end > Pt || ce.end <= ce.start) return Yt("ตรวจข้อความและเวลาเริ่ม–จบอีกครั้ง");
    const U = { ...ce, kind: "กำหนดเอง", review: !0 },
      ue = e.cues
        .filter((Pe, $e) => _ === "เพิ่มคำบรรยาย" || $e !== C)
        .flatMap((Pe) => {
          if (Pe.end <= U.start || Pe.start >= U.end) return [Pe];
          const $e = [];
          return (
            Pe.start < U.start && $e.push({ ...Pe, end: U.start, review: !0 }),
            Pe.end > U.end && $e.push({ ...Pe, start: U.end, review: !0 }),
            $e
          );
        });
    (ue.push(U), ue.sort((Pe, $e) => Pe.start - $e.start), Gt({ ...e, cues: ue }), Jt(ue.indexOf(U)), Bt(U.start), A(""));
  }
  async function Tn(U) {
    if (!j.trim()) return Yt("กรุณาวางสคริปต์ก่อน");
    _r();
    const ue = (pr.current = new AbortController());
    try {
      let Pe = [];
      if (U) {
        const aud0 = (e.audios || []).find((a) => !a.sample) ?? e.audios?.[0],
          $e = aud0 ?? e.clips[0];
        if (!aud0 && (e.clips.length > 1 || $e.offset)) throw Error("โปรดใส่ไฟล์เสียงพากย์แยกสำหรับหลายคลิปหรือคลิปที่ตัดแล้ว");
        if (!aud0 && $e.length < Pt - 0.01) throw Error("โปรดใส่เสียงพากย์แยก");
        if ($e.sample) throw Error("โปรดใส่เสียงพากย์จริงแทนสื่อตัวอย่างก่อน");
        const X = await I4($e.url, ue.signal, W);
        if (ue.signal.aborted) return;
        W("กำลังจัดเวลาสคริปต์…");
        const fe = P4(j, X, aud0 ? $e.srcLen || $e.length : Math.min(Pt, $e.length), V, ae);
        if (aud0 && (aud0.offset || aud0.start || (aud0.speed || 1) !== 1)) {
          const o0 = aud0.offset,
            sp0 = aud0.speed || 1,
            st0 = aud0.start || 0;
          fe.cues = fe.cues
            .map((c) => ({ ...c, start: Math.max(st0, (c.start - o0) / sp0 + st0), end: Math.min(Pt, (c.end - o0) / sp0 + st0) }))
            .filter((c) => c.end > c.start + 0.05 && c.start < Pt);
        }
        if ((J(fe.stats), (Pe = fe.cues), !Pe.length)) {
          A("ผลวิเคราะห์");
          return;
        }
        fe.stats.missing && Yt("มีคำยังไม่ตรงเสียง • ตรวจสอบในผลวิเคราะห์");
      } else {
        const $e = Hu(j);
        if (!$e.length) throw Error("ไม่พบคำในสคริปต์");
        let X = 0;
        const fe = [];
        for (let G = 0; G < $e.length; G++) {
          const Se = j.slice(X, $e[G + 1]?.sourceStart ?? j.length);
          (G === $e.length - 1 ||
            (G + 1) % V.targetMaxWords === 0 ||
            Se.length >= V.maxGraphemes ||
            Se.includes(`
`)) &&
            (fe.push(Se.trim()), (X = $e[G + 1]?.sourceStart ?? j.length));
        }
        ((Pe = fe.map((G, Se) => ({
          text: G,
          start: (Se * Pt) / fe.length,
          end: ((Se + 1) * Pt) / fe.length,
          kind: "ประมาณ",
          review: !0,
        }))),
          J(void 0));
      }
      (Gt({ ...e, cues: Pe.map((cue) => ({ ...cue, wordTimings: createWordTimings(cue.text, cue.start, cue.end) })), hidden: !1 }), Jt(0), Bt(Pe[0].start), A(""));
    } catch (Pe) {
      Yt(em(Pe));
    } finally {
      W("");
    }
  }
  async function Pa() {
    Bt(0);
    const U = (pr.current = new AbortController());
    W("กำลังส่งออก");
    try {
      const R = RESOLUTIONS.find((r) => r.id === exRes) ?? RESOLUTIONS[0];
      let ue, label;
      if (typeof VideoEncoder < "u" && typeof AudioEncoder < "u") {
        const r = await exportWebCodecs(e, { fps: Fe, w: R.w, h: R.h }, U.signal, s);
        ((ue = r.blob), (label = `${R.label} • ${Fe} FPS • ${r.info.video.toUpperCase()}`));
      } else {
        ue = await n.export(wn.current, e, Math.min(Fe, 60), U.signal);
        label = "1080p • บันทึกแบบเรียลไทม์";
      }
      if (U.signal.aborted) return;
      if (!ue.size) throw Error("ไม่ได้รับข้อมูลวิดีโอ");
      const Pe = document.createElement("a"),
        $e = ue.type.includes("mp4") ? "mp4" : "webm";
      ((Pe.download = B + "." + $e),
        (Pe.href = URL.createObjectURL(ue)),
        document.body.appendChild(Pe),
        Pe.click(),
        Pe.remove(),
        setTimeout(() => URL.revokeObjectURL(Pe.href), 6e4),
        Yt("ส่งออกแล้ว • " + label + ($e === "mp4" ? " • MP4" : " • WebM")),
        A(""));
    } catch (ue) {
      Yt(U.signal.aborted ? "ยกเลิกการส่งออกแล้ว" : em(ue));
    } finally {
      (W(""), Bt(0));
    }
  }
  // ───────── ความเร็ว / ตัด / แยก ─────────
  function openSpeed() {
    const r = refs.current,
      cur = et.current;
    const kind = r.track === "audio" ? "audio" : "video",
      idx = kind === "audio" ? r.aud : gp(cur.clips, n.time).index,
      it = kind === "audio" ? cur.audios?.[idx] : cur.clips[idx];
    if (!it) return;
    (setSpT({ kind, idx }), setSpDraft(it.speed || 1), setSpKeep(it.keepPitch !== !1), setSpAll(!1), yt("ความเร็ว"));
  }
  function setWave(id, w) {
    const cur = et.current,
      np = { ...cur, audios: (cur.audios || []).map((a) => (a.id === id ? { ...a, wave: w } : a)) };
    ((et.current = np), t(np));
  }
  const mkOps = () =>
    makeOps({ p: et.current, time: n.time, ...refs.current, commit: Gt, setTrack: P, setAud, selectCue: Jt, openSpeed, toast: Yt, setWave });
  refs.current = { track: x, aud, selectedCue: C };
  const OPS = {
    ...mkOps(),
    split: () => mkOps().split(),
    duplicate: () => mkOps().duplicate(),
    remove: () => mkOps().remove(),
    toggleSound: () => mkOps().toggleSound(),
    detach: () => mkOps().detach(),
    speed: openSpeed,
  };
  function doSpeed() {
    const cur = et.current;
    const np = applySpeed(cur, spT, spDraft, spKeep, spAll && spT.kind === "video");
    (Gt(np), A(""), Yt(`ปรับความเร็วเป็น ${+clampSpeed(spDraft).toFixed(2)}× แล้ว`));
  }
  // ───────── ระบบเซฟ ─────────
  const refreshProjects = () => listProjects().then(setProjects).catch(() => {});
  function openProjects() {
    (yt("โปรเจกต์ของฉัน"), refreshProjects());
  }
  async function saveNow(asNew) {
    setBusy("กำลังบันทึก…");
    try {
      const id = asNew ? newProjectId() : pidRef.current;
      await saveProject({ id, name: B, project: et.current, library: u, script: j });
      ((pidRef.current = id), setPid(id), setSavedAt(Date.now()), (dirty.current = !0));
      Yt("บันทึกโปรเจกต์แล้ว");
      refreshProjects();
    } catch (err) {
      Yt("บันทึกไม่สำเร็จ: " + em(err));
    } finally {
      setBusy("");
    }
  }
  async function openSaved(id) {
    setBusy("กำลังเปิดโปรเจกต์…");
    try {
      const r = await loadProject(id);
      if (!r) return Yt("เปิดโปรเจกต์ไม่สำเร็จ (ไฟล์สื่อหาย)");
      (_r(), (lr.current = []), (mr.current = []), (et.current = r.project), t(r.project), h(r.library), O(r.name), R(r.script || ""));
      ((pidRef.current = id), setPid(id), setAud(0), (n.last = ""), Jt(0), P("video"), J(void 0), Bt(0), A(""), Yt("เปิดโปรเจกต์: " + r.name));
    } catch (err) {
      Yt("เปิดไม่สำเร็จ: " + em(err));
    } finally {
      setBusy("");
    }
  }
  function newProject() {
    const pr = makeProject();
    (_r(), (lr.current = []), (mr.current = []), (et.current = pr), t(pr), h([...pr.clips, ...pr.audios]), O("รีวิวเซรั่มผิวใส"), R(""));
    ((pidRef.current = newProjectId()), setPid(pidRef.current), (dirty.current = !1), setAud(0), (n.last = ""), Jt(0), P("video"), J(void 0), Bt(0), A(""));
    Yt("เริ่มโปรเจกต์ใหม่แล้ว");
  }
  async function removeSaved(id) {
    await deleteProject(id);
    refreshProjects();
  }
  Be.useEffect(() => {
    requestPersistence();
    let dead = !1;
    listProjects()
      .then(async (list) => {
        if (list[0]) {
          const r = await loadProject(list[0].id);
          if (r && !dead) {
            ((et.current = r.project), t(r.project), h(r.library), O(r.name), R(r.script || ""), (pidRef.current = r.id), setPid(r.id), (n.last = ""), Bt(0));
            Yt("กู้คืนงานล่าสุดแล้ว • " + r.name);
          }
        }
      })
      .catch(() => {})
      .finally(() => (loaded.current = !0));
    return () => {
      dead = !0;
    };
  }, []);
  Be.useEffect(() => {
    if (loaded.current) dirty.current = !0;
  }, [B, j]);
  Be.useEffect(() => {
    if (!loaded.current || !dirty.current) return;
    const tm = setTimeout(
      () =>
        saveProject({ id: pidRef.current, name: B, project: e, library: u, script: j })
          .then(() => setSavedAt(Date.now()))
          .catch(() => {}),
      900,
    );
    return () => clearTimeout(tm);
  }, [e, B, u, j]);
  Be.useEffect(() => {
    if (_ !== "ส่งออกวิดีโอ") return;
    const R = RESOLUTIONS.find((r) => r.id === exRes) ?? RESOLUTIONS[0];
    let dead = !1;
    setCinfo("กำลังตรวจสอบ…");
    pickCodecs(R.w, R.h, Fe, !0)
      .then((r) => !dead && setCinfo(r ? `${r.video === "avc" ? "H.264" : r.video.toUpperCase()} • ${r.mp4 ? "MP4" : "WebM"} • ${(r.bitrate / 1e6).toFixed(0)} Mbps` : "unsupported"))
      .catch(() => !dead && setCinfo("unsupported"));
    return () => {
      dead = !0;
    };
  }, [_, exRes, Fe]);
  const spItem = spT.kind === "audio" ? e.audios?.[spT.idx] : e.clips[spT.idx];
  const SPEED_UI = F.jsxs(F.Fragment, {
    children: [
      F.jsx("p", { children: spItem ? spItem.name : "" }),
      F.jsxs("label", { children: ["ความเร็ว • ", F.jsxs("b", { children: [+clampSpeed(spDraft).toFixed(2), "×"] })] }),
      F.jsx("div", {
        className: "choices speedgrid",
        children: SPEED_PRESETS.map((v) =>
          F.jsxs("button", { className: Math.abs(v - spDraft) < 0.001 ? "active" : "", onClick: () => setSpDraft(v), children: [v, "×"] }, v),
        ),
      }),
      F.jsx("input", {
        type: "range",
        min: Math.log10(MIN_SPEED),
        max: Math.log10(MAX_SPEED),
        step: "0.005",
        value: Math.log10(clampSpeed(spDraft)),
        onChange: (U) => setSpDraft(Math.round(Math.pow(10, +U.target.value) * 100) / 100),
      }),
      F.jsxs("div", { className: "speedends", children: [F.jsx("small", { children: "ช้า 0.1×" }), F.jsx("small", { children: "ปกติ 1×" }), F.jsx("small", { children: "เร็ว 16×" })] }),
      F.jsxs("label", {
        className: "chk",
        children: [F.jsx("input", { type: "checkbox", checked: spKeep, onChange: (U) => setSpKeep(U.target.checked) }), "รักษาระดับเสียงเดิม (ไม่ทุ้ม/แหลมเมื่อปรับความเร็ว)"],
      }),
      spT.kind === "video" &&
        F.jsxs("label", { className: "chk", children: [F.jsx("input", { type: "checkbox", checked: spAll, onChange: (U) => setSpAll(U.target.checked) }), "ใช้กับทุกคลิป"] }),
      spItem && F.jsxs("small", { children: ["ความยาวบนไทม์ไลน์: ", qi((spItem.length * (spItem.speed || 1)) / clampSpeed(spDraft), !0), " (เดิม ", qi(spItem.length, !0), ")"] }),
      F.jsx("button", { className: "primary", onClick: doSpeed, children: "ใช้ความเร็วนี้" }),
    ],
  });
  const PROJ_UI = F.jsxs(F.Fragment, {
    children: [
      F.jsxs("p", { children: [B, F.jsx("br", {}), F.jsx("small", { children: savedAt ? "บันทึกอัตโนมัติล่าสุด " + new Date(savedAt).toLocaleTimeString("th-TH") : "ระบบบันทึกอัตโนมัติทำงานทุกครั้งที่แก้ไข" })] }),
      F.jsxs("div", {
        className: "choices",
        children: [
          F.jsxs("button", { className: "active", disabled: !!busy, onClick: () => saveNow(!1), children: [F.jsx(IcSave, {}), " บันทึก"] }),
          F.jsxs("button", { disabled: !!busy, onClick: () => saveNow(!0), children: ["+ บันทึกเป็นใหม่"] }),
        ],
      }),
      F.jsx("label", { children: "โปรเจกต์ที่บันทึกไว้ในเครื่องนี้" }),
      F.jsxs("div", {
        className: "plist",
        children: [
          !projects.length && F.jsx("small", { children: "ยังไม่มีโปรเจกต์ที่บันทึก" }),
          projects.map((pr) =>
            F.jsxs(
              "div",
              {
                className: "prow " + (pr.id === pid ? "cur" : ""),
                children: [
                  F.jsx("span", { className: "pth", style: { backgroundImage: pr.thumb ? `url(${pr.thumb})` : "" }, children: !pr.thumb && F.jsx(tT, {}) }),
                  F.jsxs("div", {
                    children: [
                      F.jsx("b", { children: pr.name }),
                      F.jsx("small", { children: new Date(pr.updated).toLocaleString("th-TH") + " • " + qi(pr.duration || 0) }),
                    ],
                  }),
                  F.jsx("button", { disabled: !!busy, onClick: () => openSaved(pr.id), children: pr.id === pid ? "ปัจจุบัน" : "เปิด" }),
                  F.jsx("button", { className: "del", title: "ลบ", onClick: () => removeSaved(pr.id), children: F.jsx(yp, {}) }),
                ],
              },
              pr.id,
            ),
          ),
        ],
      }),
      F.jsx("button", { className: "soft", onClick: newProject, children: "+ โปรเจกต์ใหม่" }),
      F.jsx("label", { children: "ดาวน์โหลด" }),
      F.jsxs("button", { className: "soft dl", onClick: () => downloadHtml().then(() => Yt("ดาวน์โหลดไฟล์เว็บ (HTML) แล้ว")), children: [F.jsx(IcFile, {}), "ดาวน์โหลดเว็บทั้งหมด (ไฟล์ HTML)"] }),
      F.jsxs("button", {
        className: "soft dl",
        onClick: () => downloadSource().then((c) => Yt(`ดาวน์โหลด Source Code แล้ว (${c} ไฟล์)`)),
        children: [F.jsx(IcCode, {}), "ดาวน์โหลด Source Code (.zip)"],
      }),
      busy && F.jsx("small", { children: busy }),
    ],
  });
  const wr = u.filter((U) => (f === 1 ? !U.thumb : g === 0 || (g === 1 ? !!U.thumb : !U.thumb))),
    Wn = F.jsxs("div", {
      className: "form",
      children: [
        F.jsx("label", { children: "รูปแบบป็อปอัป" }),
        F.jsx("div", {
          className: "choices",
          children: ["ขอบดำ", "สีขาว", "แถบดำ"].map((U, ue) =>
            F.jsx("button", { className: e.style === ue ? "active" : "", onClick: () => Gt({ ...e, style: ue }), children: U }, U),
          ),
        }),
        F.jsx("label", { children: "สีข้อความ" }),
        F.jsxs("div", {
          className: "swatches",
          children: [
            ["#ffdf28", "#ffffff", "#ff85c0", "#4deac3", "#ad94ff"].map((U) =>
              F.jsx(
                "button",
                {
                  style: { background: U },
                  onClick: () => Gt({ ...e, color: U, style: e.style === 1 ? 0 : e.style }),
                  children: U === e.color && F.jsx(H3, {}),
                },
                U,
              ),
            ),
            F.jsx("input", { type: "color", value: e.color, onChange: (U) => Gt({ ...e, color: U.target.value }) }),
          ],
        }),
        F.jsxs("label", { children: ["ขนาดตัวอักษร • ", e.size] }),
        F.jsx("input", { type: "range", min: "54", max: "180", value: e.size, onChange: (U) => Gt({ ...e, size: +U.target.value }) }),
        F.jsxs("label", { children: ["ตำแหน่งแนวตั้ง • ", e.y, "%"] }),
        F.jsx("input", { type: "range", min: "8", max: "92", value: e.y, onChange: (U) => Gt({ ...e, y: +U.target.value }) }),
        F.jsxs("button", { className: "soft", onClick: pi, children: [F.jsx(_u, {}), "เพิ่มข้อความ"] }),
      ],
    }),
    on = F.jsxs(F.Fragment, {
      children: [
        F.jsx("label", { children: "รูปแบบการแบ่งคำ" }),
        F.jsx("div", {
          className: "choices",
          children: ["TikTok", "Natural", "Custom"].map((U) =>
            F.jsx(
              "button",
              { className: V.preset === U.toLowerCase() ? "active" : "", onClick: () => H(bb(U.toLowerCase())), children: U },
              U,
            ),
          ),
        }),
        V.preset === "custom" &&
          F.jsxs("div", {
            className: "choices",
            children: [
              F.jsxs("label", {
                children: [
                  "คำสูงสุด",
                  F.jsx("input", {
                    type: "number",
                    min: 1,
                    max: 12,
                    value: V.targetMaxWords,
                    onChange: (U) => H({ ...V, targetMaxWords: Math.max(1, Math.min(12, +U.target.value)) }),
                  }),
                ],
              }),
              F.jsxs("label", {
                children: [
                  "ตัวอักษร",
                  F.jsx("input", {
                    type: "number",
                    value: V.maxGraphemes,
                    onChange: (U) => H({ ...V, maxGraphemes: Math.max(1, +U.target.value) }),
                  }),
                ],
              }),
            ],
          }),
        F.jsxs("small", {
          children: [
            V.targetMinWords,
            "–",
            V.targetMaxWords,
            " คำ • ≤",
            " ",
            V.maxGraphemes,
            " ตัวอักษร • ",
            V.minDuration,
            "–",
            V.maxDuration,
            " วิ.",
          ],
        }),
        F.jsxs("label", {
          className: "check",
          children: [F.jsx("input", { type: "checkbox", checked: ae, onChange: (U) => re(U.target.checked) }), "เติมเวลาโดยประมาณในช่องว่าง"],
        }),
      ],
    }),
    wo = F.jsxs("button", { className: "primary", onClick: () => Tn(!0), children: [F.jsx(cb, {}), "สร้างคำบรรยายด้วย AI"] }),
    gi = (U) =>
      Ke === 1 ? U !== 2 && U !== 3 && f === U : Ke === 2 ? (U === 2 && v === 1 && f === 2) || (U === 3 && v === 2 && f === 3) : !1;
  return F.jsxs("main", {
    className: Et ? "m sh" + Ke : "",
    children: [
      F.jsxs("header", {
        className: "bar",
        children: [
          F.jsxs("div", {
            className: "brand",
            children: [
              F.jsxs("svg", {
                viewBox: "0 0 38 38",
                width: "36",
                children: [
                  F.jsx("defs", {
                    children: F.jsxs("linearGradient", {
                      id: "logo",
                      x2: "1",
                      y2: "1",
                      children: [
                        F.jsx("stop", { stopColor: "#ce8aff" }),
                        F.jsx("stop", { offset: ".55", stopColor: "#9150ff" }),
                        F.jsx("stop", { offset: "1", stopColor: "#567aff" }),
                      ],
                    }),
                  }),
                  F.jsx("path", {
                    fill: "url(#logo)",
                    fillRule: "evenodd",
                    d: "M4 34V8Q4 0 12 3L32 14Q39 18 32 23L17 31V23L25 18L11 11V30Z",
                  }),
                ],
              }),
              "PAI ",
              F.jsx("b", { children: "STUDIO" }),
            ],
          }),
          F.jsx("i", {}),
          F.jsxs("button", { className: "project", onClick: () => yt("ชื่อโปรเจกต์"), children: [B, F.jsx(Bm, { size: 14 })] }),
          jn && F.jsx("small", { className: "sample", children: "ตัวอย่าง" }),
          F.jsx("div", { className: "grow" }),
          F.jsxs("span", { className: "secure", children: [F.jsx(r4, {}), "ประมวลผลในเครื่อง"] }),
          F.jsx("button", { title: "บันทึก / โปรเจกต์ / ดาวน์โหลด", className: "savebtn", onClick: openProjects, children: F.jsx(IcSave, {}) }),
          F.jsx("button", { title: "การตั้งค่า", onClick: () => yt("ตั้งค่าโปรเจกต์"), children: F.jsx(t4, {}) }),
          F.jsxs("button", { className: "primary export", onClick: () => yt("ส่งออกวิดีโอ"), children: [F.jsx(ob, {}), "ส่งออก"] }),
        ],
      }),
      F.jsxs("div", {
        className: "work",
        children: [
          F.jsx("nav", {
            children: [
              Et &&
                F.jsxs(
                  "button",
                  {
                    className: Ke === 2 && v === 0 ? "on" : "",
                    onClick: () => {
                      Ke === 2 && v === 0 ? Rt(0) : (S(0), Rt(2));
                    },
                    children: [F.jsx(Qs.icons.pencil, {}), "แก้ไขคำ"],
                  },
                  "edit-words",
                ),
              ...vb.map(([U, ue], Pe) =>
                F.jsxs(
                  "button",
                  {
                    className: (Et ? gi(Pe) : f === Pe) ? "on" : "",
                    onClick: () => {
                      if (Et && gi(Pe)) return Rt(0);
                      (m(Pe), Pe === 3 && S(2), Pe === 2 && S(1), Et && Rt(Pe === 2 || Pe === 3 ? 2 : 1));
                    },
                    children: [F.jsx(ue, {}), U],
                  },
                  U,
                ),
              ),
            ],
          }),
          (!Et || Ke === 1) &&
            F.jsxs("aside", {
              onDragOver: (U) => {
                (U.preventDefault(), dt(!0));
              },
              onDragLeave: () => dt(!1),
              onDrop: (U) => {
                (U.preventDefault(), dt(!1), mi(U.dataTransfer.files));
              },
              children: [
                F.jsxs("div", {
                  className: "bar sectionhead",
                  children: [
                    Et && F.jsx(Qs.Grab, { close: () => Rt(0) }),
                    F.jsx("h2", { children: f === 0 ? "คลังสื่อ" : vb[f][0] }),
                    F.jsx("div", { className: "grow" }),
                    f < 2 &&
                      F.jsxs(F.Fragment, {
                        children: [
                          F.jsx("button", {
                            title: "มุมมองตาราง",
                            className: b ? "" : "lit",
                            onClick: () => w(!1),
                            children: F.jsx(K3, {}),
                          }),
                          F.jsx("button", {
                            title: "มุมมองรายการ",
                            className: b ? "lit" : "",
                            onClick: () => w(!0),
                            children: F.jsx(Y3, {}),
                          }),
                        ],
                      }),
                    Et && F.jsx("button", { className: "sheetclose", title: "ปิด", onClick: () => Rt(0), children: F.jsx(Ec, {}) }),
                  ],
                }),
                F.jsx("input", {
                  hidden: !0,
                  type: "file",
                  multiple: !0,
                  accept: f === 1 ? "audio/*" : "video/*,audio/*",
                  ref: bn,
                  onChange: (U) => mi(U.target.files),
                }),
                f < 2
                  ? F.jsxs(F.Fragment, {
                      children: [
                        F.jsxs("button", {
                          className: "drop " + (Re ? "drag" : ""),
                          onClick: () => bn.current?.click(),
                          children: [
                            F.jsxs("span", { children: [F.jsx(o4, {}), "นำเข้า", f === 1 ? "เสียง" : "สื่อ"] }),
                            F.jsxs("small", { children: ["คลิกหรือลากไฟล์", f === 1 ? "เสียง" : "วิดีโอและเสียง", "มาวาง"] }),
                          ],
                        }),
                        f === 0 &&
                          F.jsx("div", {
                            className: "filters",
                            children: ["ทั้งหมด", "วิดีโอ", "เสียง"].map((U, ue) =>
                              F.jsx("button", { className: g === ue ? "active" : "", onClick: () => k(ue), children: U }, U),
                            ),
                          }),
                        F.jsx("div", {
                          className: "library " + (b ? "list" : ""),
                          children: wr.map((U, ue) =>
                            F.jsxs(
                              "section",
                              {
                                className: "asset",
                                children: [
                                  F.jsxs("button", {
                                    title: "ดูสื่อ",
                                    onClick: () => {
                                      const Pe = e.clips.findIndex(($e) => $e.url === U.url);
                                      Pe >= 0 ? (Bt(pn(e.clips.slice(0, Pe))), P("video")) : U.thumb ? Nt([U]) : (Nt([U]), n.play());
                                    },
                                    style: { backgroundImage: U.thumb ? `url(${U.thumb})` : "" },
                                    children: [
                                      !U.thumb && F.jsx(vp, { values: U.wave }),
                                      F.jsx("small", { children: qi(U.length) }),
                                      F.jsx("em", { children: U.thumb ? F.jsx(c4, {}) : F.jsx(ud, {}) }),
                                    ],
                                  }),
                                  F.jsx("button", {
                                    className: "plus",
                                    title: "เพิ่มลงไทม์ไลน์",
                                    onClick: () => Nt([U]),
                                    children: F.jsx(_u, {}),
                                  }),
                                  F.jsx("p", { children: U.name }),
                                ],
                              },
                              ue,
                            ),
                          ),
                        }),
                      ],
                    })
                  : f === 2
                    ? Wn
                    : f === 3
                      ? F.jsxs("div", {
                          className: "form",
                          children: [
                            on,
                            F.jsxs("button", { className: "soft", onClick: () => yt("ผลวิเคราะห์"), children: [F.jsx(sb, {}), "ผลวิเคราะห์"] }),
                          ],
                        })
                      : f === 4
                        ? F.jsx("div", {
                            className: "stickers",
                            children: ["🛒", "🛍️", "✨", "💖", "🔥", "👇", "🎁", "⭐", "📌", ""].map((U) =>
                              F.jsx("button", { onClick: () => Gt({ ...e, sticker: U }), children: U || F.jsx(yp, {}) }, U),
                            ),
                          })
                        : F.jsx("div", {
                            className: "library",
                            children: M4.map((U, ue) =>
                              F.jsxs(
                                "section",
                                {
                                  className: "asset",
                                  children: [
                                    F.jsx("button", {
                                      onClick: () => Gt({ ...e, filter: U }),
                                      style: { backgroundImage: `url(${e.clips[0].thumb})`, filter: U },
                                    }),
                                    F.jsx("p", { children: ["ต้นฉบับ", "สดใส", "สว่าง", "อบอุ่น", "ขาวดำ", "โทนสี"][ue] }),
                                  ],
                                },
                                U,
                              ),
                            ),
                          }),
              ],
            }),
          F.jsxs("section", {
            className: "preview " + (we ? "expanded" : ""),
            children: [
              F.jsxs("div", {
                className: "bar sectionhead",
                children: [
                  F.jsx("h2", { children: "พรีวิว" }),
                  F.jsx("div", { className: "grow" }),
                  F.jsxs("button", {
                    className: "ratio",
                    onClick: () => yt("ตั้งค่าโปรเจกต์"),
                    children: [F.jsx(e4, {}), "9:16", F.jsx($3, { size: 13 })],
                  }),
                  F.jsx("button", { title: "เต็มจอ", onClick: () => ze(!we), children: we ? F.jsx(Ec, {}) : F.jsx(G3, {}) }),
                ],
              }),
              F.jsxs("div", {
                className: "stage",
                children: [
                  F.jsx("canvas", { onClick: Ca, ref: wn, width: 1080, height: 1920 }),
                  ts?.review && F.jsxs("small", { children: [ts.kind, " • ยังไม่ตรงเสียง"] }),
                ],
              }),
              F.jsxs("div", {
                className: "controls bar",
                children: [
                  F.jsxs("div", { children: [F.jsx("strong", { children: qi(i, !0) }), " / ", qi(Pt, !0)] }),
                  F.jsxs("div", {
                    children: [
                      F.jsx("button", {
                        title: "ก่อนหน้า",
                        onClick: () => Bt([...e.cues].reverse().find((U) => U.start < i - 0.1)?.start ?? 0),
                        children: F.jsx(n4, { fill: "currentColor" }),
                      }),
                      F.jsx("button", {
                        className: "play",
                        title: "เล่น / หยุด",
                        onClick: Ca,
                        children: o ? F.jsx(J3, { fill: "currentColor" }) : F.jsx(Z3, { fill: "currentColor" }),
                      }),
                      F.jsx("button", {
                        title: "ถัดไป",
                        onClick: () => Bt(e.cues.find((U) => U.start > i + 0.01)?.start ?? Pt),
                        children: F.jsx(a4, { fill: "currentColor" }),
                      }),
                    ],
                  }),
                  F.jsx("div", {
                    children: F.jsx("button", {
                      title: "เสียง",
                      onClick: () => Gt({ ...e, muted: !e.muted }),
                      children: e.muted ? F.jsx(bp, {}) : F.jsx(wp, {}),
                    }),
                  }),
                ],
              }),
            ],
          }),
          (!Et || Ke === 2) &&
            F.jsxs("section", {
              className: "editor",
              children: [
                F.jsxs("div", {
                  className: "bar sectionhead",
                  children: [
                    Et && F.jsx(Qs.Grab, { close: () => Rt(0) }),
                    F.jsx(ld, { className: "purple" }),
                    F.jsx("h2", { children: "คำบรรยาย" }),
                    F.jsx("span", { className: "ai", children: "AI" }),
                    F.jsx("div", { className: "grow" }),
                    F.jsx("button", { title: "ผลวิเคราะห์", onClick: () => yt("ผลวิเคราะห์"), children: F.jsx(sb, {}) }),
                    F.jsx("button", { title: "ตั้งค่าคำบรรยาย", onClick: () => yt("ตั้งค่าโปรเจกต์"), children: F.jsx(i4, {}) }),
                    Et && F.jsx("button", { className: "sheetclose", title: "ปิด", onClick: () => Rt(0), children: F.jsx(Ec, {}) }),
                  ],
                }),
                F.jsx("div", {
                  className: "tabs",
                  children: ["แก้ไขคำ", "สไตล์", "สคริปต์"].map((U, ue) =>
                    F.jsx("button", { className: v === ue ? "active" : "", onClick: () => S(ue), children: U }, U),
                  ),
                }),
                v === 0
                  ? F.jsxs(F.Fragment, {
                      children: [
                        F.jsxs("div", {
                          className: "cuehead bar",
                          children: [
                            F.jsxs("span", { children: [e.cues.length, " คำบรรยาย"] }),
                            F.jsx("div", { className: "grow" }),
                            F.jsxs("button", { onClick: pi, children: [F.jsx(_u, {}), "เพิ่มคำ"] }),
                          ],
                        }),
                        F.jsxs("div", {
                          className: "cues",
                          ref: gr,
                          children: [
                            !e.cues.length &&
                              F.jsxs("button", {
                                className: "empty",
                                onClick: () => S(2),
                                children: [F.jsx(Q3, {}), "วางสคริปต์เพื่อเริ่มสร้างคำบรรยาย"],
                              }),
                            e.cues.map((U, ue) =>
                              F.jsxs(
                                "div",
                                {
                                  className: "cue " + (Un === ue ? "active" : ""),
                                  onClick: () => {
                                    (Bt(U.start), Jt(ue));
                                  },
                                  onDoubleClick: () => Ea(ue),
                                  children: [
                                    F.jsx("span", { children: String(ue + 1).padStart(2, "0") }),
                                    F.jsxs("div", {
                                      children: [
                                        F.jsxs("small", {
                                          children: [
                                            qi(U.start, !0),
                                            " – ",
                                            qi(U.end, !0),
                                            " ",
                                            U.review && F.jsxs("b", { children: [U.kind, " • ต้องตรวจ"] }),
                                          ],
                                        }),
                                        F.jsx("p", { children: U.text }),
                                      ],
                                    }),
                                    F.jsx("button", {
                                      title: "แก้ไขคำและเวลา",
                                      onClick: (Pe) => {
                                        (Pe.stopPropagation(), Ea(ue));
                                      },
                                      children: Un === ue ? F.jsx(Bm, {}) : F.jsx(Gv, {}),
                                    }),
                                  ],
                                },
                                ue,
                              ),
                            ),
                          ],
                        }),
                      ],
                    })
                  : v === 1
                    ? Wn
                    : F.jsxs("div", {
                        className: "form script",
                        children: [
                          F.jsx("label", { children: "สคริปต์ต้นฉบับ" }),
                          F.jsx("textarea", { placeholder: "วางข้อความที่พูดในคลิปที่นี่…", value: j, onChange: (U) => R(U.target.value) }),
                          on,
                          F.jsx("button", { className: "soft", onClick: () => Tn(!1), children: "แบ่งคำแบบประมาณ (ไม่ใช้ AI)" }),
                        ],
                      }),
                F.jsx("div", {
                  className: "bottom",
                  children:
                    v === 2
                      ? wo
                      : F.jsxs("button", { className: "primary", onClick: () => S(2), children: [F.jsx(cb, {}), "สร้างคำบรรยายด้วย AI"] }),
                }),
              ],
            }),
        ],
      }),
      F.jsx(Et ? Qs.Timeline : _4, {
        ops: OPS,
        aud,
        setAud,
        p: e,
        time: i,
        seek: Bt,
        scrub: fi,
        playing: o,
        engine: n,
        commit: Gt,
        selected: C,
        select: Jt,
        track: x,
        setTrack: P,
        add: pi,
        edit: Ea,
        undo: lr.current.length ? () => sn(!0) : void 0,
        redo: mr.current.length ? () => sn(!1) : void 0,
      }),
      (_ || pe) &&
        F.jsx("div", {
          className: "shade",
          onMouseDown: (U) => {
            !pe && U.target === U.currentTarget && A("");
          },
          children: F.jsxs("section", {
            className: "dialog form",
            children: [
              F.jsxs("div", {
                className: "bar",
                children: [
                  F.jsx("h2", { children: pe || _ }),
                  F.jsx("div", { className: "grow" }),
                  !pe && F.jsx("button", { onClick: () => A(""), children: F.jsx(Ec, {}) }),
                ],
              }),
              pe
                ? F.jsxs(F.Fragment, {
                    children: [
                      F.jsx("progress", { max: Pt, value: Ht ? i : void 0 }),
                      F.jsx("small", {
                        children: Ht ? `${Math.round((i / Pt) * 100)}% • เปิดหน้านี้ไว้ระหว่างส่งออก` : "AI ทำงานในเครื่อง • ครั้งแรกต้องดาวน์โหลดโมเดล",
                      }),
                      F.jsx("button", { className: "soft", onClick: () => pr.current?.abort(), children: "ยกเลิก" }),
                    ],
                  })
                : _ === "ส่งออกวิดีโอ"
                  ? F.jsxs(F.Fragment, {
                      children: [
                        F.jsx("p", { children: B }),
                        F.jsx("label", { children: "ความละเอียด • TikTok 9:16" }),
                        F.jsx("div", {
                          className: "choices",
                          children: RESOLUTIONS.map((U) =>
                            F.jsxs("button", { className: U.id === exRes ? "active" : "", onClick: () => setExRes(U.id), children: [U.label, F.jsx("small", { className: "sub", children: U.sub })] }, U.id),
                          ),
                        }),
                        F.jsx("label", { children: "เฟรมเรต" }),
                        F.jsx("div", {
                          className: "choices",
                          children: FPS_OPTIONS.map((U) =>
                            F.jsxs("button", { className: U === Fe ? "active" : "", onClick: () => He(U), children: [U, " FPS"] }, U),
                          ),
                        }),
                        F.jsx("small", {
                          children:
                            cinfo === "unsupported"
                              ? "⚠️ เบราว์เซอร์/เครื่องนี้เข้ารหัสค่าที่เลือกไม่ได้ ลองลดความละเอียดหรือ FPS (แนะนำ Chrome/Edge บนคอมพิวเตอร์สำหรับ 4K / 120 FPS)"
                              : `เข้ารหัส: ${cinfo || "…"} • เสียง AAC/Opus 192 kbps • ความเร็วคลิป/เสียงที่ตั้งไว้จะถูกรวมในไฟล์`,
                        }),
                        e.cues.some((U) => U.review) && F.jsx("small", { children: "มีคำที่ยังไม่ตรงเสียง กรุณาตรวจพรีวิวก่อนส่งออก" }),
                        F.jsxs("button", { className: "primary", onClick: Pa, children: [F.jsx(ob, {}), "เริ่มส่งออก"] }),
                      ],
                    })
                  : _ === "ความเร็ว"
                  ? SPEED_UI
                  : _ === "โปรเจกต์ของฉัน"
                    ? PROJ_UI
                    : _ === "ชื่อโปรเจกต์"
                    ? F.jsxs(F.Fragment, {
                        children: [
                          F.jsx("input", {
                            autoFocus: !0,
                            value: B,
                            onChange: (U) => O(U.target.value),
                            onKeyDown: (U) => {
                              U.key === "Enter" && A("");
                            },
                          }),
                          F.jsx("button", { className: "primary", onClick: () => A(""), children: "เสร็จสิ้น" }),
                        ],
                      })
                    : _ === "ตั้งค่าโปรเจกต์"
                      ? F.jsxs(F.Fragment, {
                          children: [
                            F.jsx("p", { children: "TikTok • 9:16 • 1080 × 1920" }),
                            on,
                            F.jsxs("small", {
                              children: [
                                "PAI STUDIO • ฐาน v1.4.0 (83e6e8b)",
                                F.jsx("br", {}),
                                "Whisper tiny_timestamped • Transformers.js 4.3.2",
                                F.jsx("br", {}),
                                "สื่อไม่ถูกอัปโหลด • บันทึกอัตโนมัติในเครื่องนี้เท่านั้น",
                              ],
                            }),
                            F.jsx("button", { className: "primary", onClick: () => A(""), children: "เสร็จสิ้น" }),
                          ],
                        })
                      : _ === "ผลวิเคราะห์"
                        ? F.jsxs(F.Fragment, {
                            children: [
                              D
                                ? F.jsxs(F.Fragment, {
                                    children: [
                                      F.jsxs("p", { children: ["ผลการจัดเวลาครั้งล่าสุด • ", D.mode, " • ", D.items, " ", "รายการเสียง"] }),
                                      F.jsxs("p", {
                                        children: [
                                          "Text Match: ",
                                          D.matched,
                                          "/",
                                          D.total,
                                          " (",
                                          ((100 * D.matched) / D.total).toFixed(1),
                                          "%)",
                                          F.jsx("br", {}),
                                          "Timing Coverage: ",
                                          D.timed,
                                          "/",
                                          D.total,
                                          " (",
                                          ((100 * D.timed) / D.total).toFixed(1),
                                          "%)",
                                        ],
                                      }),
                                      F.jsxs("small", {
                                        children: ["เวลารวม = เวลาระดับคำ ", D.direct, " + เวลาประมาณ", " ", D.timed - D.direct],
                                      }),
                                      D.missing && F.jsxs("p", { children: ["ยังไม่ตรงเสียง: ", D.missing] }),
                                      F.jsxs("small", { children: ["AI ได้ยิน (ใช้ตรวจสอบเท่านั้น): ", D.transcript] }),
                                    ],
                                  })
                                : F.jsx("p", { children: "ยังไม่มีผล AI จากเสียงจริง" }),
                              F.jsxs("p", { children: ["คำบรรยายปัจจุบัน ", e.cues.length, " ชุด"] }),
                              [...new Set(e.cues.map((U) => U.kind))].map((U) =>
                                F.jsxs("small", { children: [U, " • ", e.cues.filter((ue) => ue.kind === U).length] }, U),
                              ),
                            ],
                          })
                        : ce &&
                          F.jsxs(F.Fragment, {
                            children: [
                              F.jsx("input", { autoFocus: !0, value: ce.text, onChange: (U) => de({ ...ce, text: U.target.value }) }),
                              F.jsx("div", {
                                className: "choices",
                                children: ["start", "end"].map((U) =>
                                  F.jsxs(
                                    "label",
                                    {
                                      children: [
                                        U === "start" ? "เริ่ม" : "จบ",
                                        " (วินาที)",
                                        F.jsx("input", {
                                          type: "number",
                                          step: ".01",
                                          value: ce[U],
                                          onChange: (ue) => de({ ...ce, [U]: +ue.target.value }),
                                        }),
                                      ],
                                    },
                                    U,
                                  ),
                                ),
                              }),
                              F.jsx(WordTimingEditor, { cue: ce, onChange: (wordTimings) => de({ ...ce, wordTimings }), onSeek: Bt }),
                              F.jsx("small", { children: "ช่วงเวลาที่ทับกับคำอื่นจะแทนที่ช่วงเดิม" }),
                              F.jsx("button", { className: "primary", onClick: vn, children: "บันทึก" }),
                              _ === "แก้ไขคำบรรยาย" &&
                                F.jsx("button", {
                                  onClick: () => {
                                    (Gt({ ...e, cues: e.cues.filter((U, ue) => ue !== C) }), A(""));
                                  },
                                  children: "ลบคำบรรยาย",
                                }),
                            ],
                          }),
            ],
          }),
        }),
      ne && F.jsx("div", { className: "toast", onClick: () => le(""), children: ne }),
    ],
  });
}
export default B4;
