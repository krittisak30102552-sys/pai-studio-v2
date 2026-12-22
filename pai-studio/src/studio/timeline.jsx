// @ts-nocheck
import * as me from 'react/jsx-runtime';
const f0 = "(max-width: 860px)",
  vf = 5,
  Tf = 700,
  m0 = 0.1,
  Sf = 0.2,
  Dr = (n, e, t) => Math.max(e, Math.min(t, n));
function rx(n) {
  const { Ce: e, $n: t, kT: i, Os: s, wS: o, icons: c } = n,
    { useState: u, useRef: h, useEffect: f, useLayoutEffect: m } = e,
    g = {
      t: 0,
      playing: !1,
      subs: new Set(),
      publish(S, C) {
        ((this.t = S), (this.playing = C), this.subs.forEach((M) => M(S, C)));
      },
      subscribe(S) {
        return (this.subs.add(S), () => this.subs.delete(S));
      },
    };
  function k() {
    const [S, C] = u(() => typeof window < "u" && window.matchMedia(f0).matches);
    return (
      f(() => {
        const M = window.matchMedia(f0),
          x = () => C(M.matches);
        return (M.addEventListener("change", x), x(), () => M.removeEventListener("change", x));
      }, []),
      S
    );
  }
  function b({ close: S }) {
    const C = h(null),
      M = () => {
        const x = C.current;
        x &&
          ((x.sheet.style.transition = "transform .2s ease"),
          (x.sheet.style.transform = ""),
          setTimeout(() => {
            x.sheet.style.transition = "";
          }, 220),
          (C.current = null));
      };
    return me.jsx("div", {
      className: "grab",
      onPointerDown: (x) => {
        const P = x.currentTarget.closest("aside,.editor");
        P &&
          (x.currentTarget.setPointerCapture(x.pointerId), (P.style.transition = "none"), (C.current = { y: x.clientY, sheet: P, dy: 0 }));
      },
      onPointerMove: (x) => {
        const P = C.current;
        P && ((P.dy = Math.max(0, x.clientY - P.y)), (P.sheet.style.transform = `translateY(${P.dy}px)`));
      },
      onPointerUp: () => {
        const x = C.current;
        x && (x.dy > 70 ? ((C.current = null), S()) : M());
      },
      onPointerCancel: M,
      children: me.jsx("span", {}),
    });
  }
  const w = [0.1, 0.2, 0.5, 1, 2, 5, 10, 15, 30, 60, 120, 300, 600, 1800];
  function v(S) {
    const {
        p: C,
        time: M,
        seek: x,
        commit: P,
        selected: _,
        select: A,
        track: B,
        setTrack: O,
        add: j,
        edit: R,
        undo: V,
        redo: H,
        engine: ae,
        ops: OPS,
        aud: AUD,
      } = S,
      re = c,
      pe = h(S);
    pe.current = S;
    const [W, ne] = u(() => 64),
      [le, Fe] = u(!0),
      [He, D] = u(null),
      J = h(null),
      ce = h(null),
      de = h(W),
      we = h(M || 0),
      ze = h(0),
      Re = h(new Map()),
      dt = h(null),
      Ke = h(0),
      Rt = h(0),
      Et = h(!1),
      wn = h({ k: "", i: -1, t: 0 }),
      bn = h(le);
    bn.current = le;
    const et = He ? { ...C, ...He } : C,
      lr = t(et.clips),
      mr = h(lr);
    mr.current = lr;
    const pr = () => {
      const X = ce.current;
      X && (X.style.transform = `translate3d(${-we.current * de.current + ze.current}px,0,0)`);
    };
    m(() => {
      ((de.current = W), pr());
    }, [W]);
    const di = () => Re.current.size > 0 || Ke.current !== 0 || Et.current;
    function gr(X, fe) {
      ((X = Dr(X, 0, mr.current)), (we.current = X), pr(), pe.current.scrub(X));
    }
    f(
      () =>
        g.subscribe((X) => {
          di() || (Math.abs(X - we.current) > 1e-4 && ((we.current = X), pr()));
        }),
      [],
    );
    function Pt(X, fe) {
      (cancelAnimationFrame(Rt.current), (X = Dr(X, vf, Tf)));
      const G = de.current,
        Se = performance.now(),
        Te = fe,
        _e = we.current;
      Et.current = !0;
      const je = (Ee) => {
        const qe = Math.min(1, (Ee - Se) / 240),
          Dt = 1 - Math.pow(1 - qe, 3);
        (Te != null && (we.current = _e + (Te - _e) * Dt),
          ne(G * Math.pow(X / G, Dt)),
          qe < 1 ? (Rt.current = requestAnimationFrame(je)) : ((Et.current = !1), Te != null && pe.current.seek(Te)));
      };
      Rt.current = requestAnimationFrame(je);
    }
    const jn = () => J.current?.clientWidth || 320,
      hi = (X) => Pt(de.current * X),
      ts = () => Pt((jn() * 0.86) / Math.max(1, mr.current));
    function Ht() {
      const X = pe.current.p.cues[pe.current.selected];
      X && Pt((jn() * 0.72) / Math.max(0.3, X.end - X.start), (X.start + X.end) / 2);
    }
    function Un() {
      const { p: X } = pe.current,
        fe = [0, t(X.clips)];
      let G = 0;
      for (const Se of X.clips) ((G += Se.length), fe.push(G));
      for (const Se of X.cues) fe.push(Se.start, Se.end);
      return fe;
    }
    function Yt(X, fe, G) {
      if (!bn.current) return X;
      let Se = X,
        Te = G;
      for (const _e of fe) {
        const je = Math.abs(_e - X);
        je < Te && ((Te = je), (Se = _e));
      }
      return Se;
    }
    function _r() {
      (Ke.current && cancelAnimationFrame(Ke.current), (Ke.current = 0));
    }
    function Bt(X) {
      let fe = (-X / de.current) * 1e3,
        G = performance.now();
      const Se = (Te) => {
        const _e = Math.min(48, Te - G);
        ((G = Te), (fe *= Math.exp((-_e / 1e3) * 3.4)));
        const je = we.current + (fe * _e) / 1e3;
        if ((gr(je), Math.abs(fe * de.current) < 12 || je <= 0 || je >= mr.current)) {
          Ke.current = 0;
          return;
        }
        Ke.current = requestAnimationFrame(Se);
      };
      Ke.current = requestAnimationFrame(Se);
    }
    const fi = (X) => (Number.isFinite(X.srcLen) && X.srcLen > 0 ? Math.max(X.srcLen, X.offset + X.length * (X.speed || 1)) : X.offset + X.length * (X.speed || 1));
    function Ca(X, fe) {
      const G = X.base,
        Se = fe / de.current,
        { kind: Te, idx: _e, h: je } = X.tgt;
      if (Te === "cue") {
        const Ee = G.cues.slice(),
          qe = { ...Ee[_e] },
          Dt = _e > 0 ? Ee[_e - 1].end : 0,
          It = _e < Ee.length - 1 ? Ee[_e + 1].start : t(G.clips),
          yi = 8 / de.current;
        if (je === "l") {
          let Ia = Yt(qe.start + Se, X.pts, yi);
          qe.start = Dr(Ia, Dt, qe.end - m0);
        } else {
          let Ia = Yt(qe.end + Se, X.pts, yi);
          qe.end = Dr(Ia, qe.start + m0, It);
        }
        return ((Ee[_e] = qe), { cues: Ee });
      }
      if (Te === "clip") {
        const Ee = G.clips.slice(),
          qe = { ...Ee[_e] },
          Dt = fi(qe);
        const sp = qe.speed || 1;
        if (je === "r") qe.length = Dr(qe.length + Se, Sf, (Dt - qe.offset) / sp);
        else {
          const It = Dr(Se, -qe.offset / sp, qe.length - Sf);
          ((qe.offset += It * sp), (qe.length -= It), (X.shift = It * de.current), (X.d = It));
        }
        return ((Ee[_e] = qe), { clips: Ee });
      }
      if (Te === "music") {
        const As = (G.audios || []).slice(),
          Ee = { ...As[_e] },
          sp = Ee.speed || 1;
        if (je === "l") {
          const It = Dr(Se, Math.max(-Ee.offset / sp, -(Ee.start || 0)), Ee.length - Sf);
          ((Ee.offset += It * sp), (Ee.length -= It), (Ee.start = (Ee.start || 0) + It));
        } else Ee.length = Dr(Ee.length + Se, Sf, (fi(Ee) - Ee.offset) / sp);
        return ((As[_e] = Ee), { audios: As });
      }
      return null;
    }
    function rs(X, fe) {
      const G = X.base,
        Se = fe / de.current;
      if (X.tgt.kind === "music") {
        const As = (G.audios || []).slice(),
          Ee = { ...As[X.tgt.idx] };
        let st = Math.max(0, (Ee.start || 0) + Se);
        for (const q of X.pts) {
          if (Math.abs(q - st) < 8 / de.current) st = q;
          if (Math.abs(q - (st + Ee.length)) < 8 / de.current) st = q - Ee.length;
        }
        Ee.start = Math.max(0, st);
        As[X.tgt.idx] = Ee;
        return { audios: As };
      }
      const Te = G.cues.slice(),
        { idx: _e } = X.tgt,
        je = { ...Te[_e] },
        Ee = je.end - je.start,
        qe = _e > 0 ? Te[_e - 1].end : 0,
        Dt = _e < Te.length - 1 ? Te[_e + 1].start : t(G.clips);
      let It = je.start + Se;
      const yi = 8 / de.current,
        Ia = Yt(It, X.pts, yi),
        bo = Yt(It + Ee, X.pts, yi) - Ee;
      return (
        (It = Math.abs(Ia - It) <= Math.abs(bo - It) ? Ia : bo),
        (It = Dr(It, qe, Math.max(qe, Dt - Ee))),
        (je.start = It),
        (je.end = It + Ee),
        (Te[_e] = je),
        { cues: Te }
      );
    }
    function Gt(X) {
      const fe = X.draft;
      if (((ze.current = 0), D(null), !fe)) return pr();
      const G = X.base;
      let Se = { ...G, ...fe };
      if (fe.clips) {
        const Te = t(fe.clips),
          _e = t(G.clips);
        if (Math.abs(Te - _e) > 0.001) {
          const je = X.tgt.h === "l";
          Se.cues = G.cues
            .filter((Ee) => Ee.start < Te)
            .map((Ee) => {
              const qe = Ee.end > Te;
              return { ...Ee, end: Math.min(Ee.end, Te), ...(je || qe ? { review: !0, kind: "ยังไม่ตรงเสียง" } : {}) };
            });
        }
      }
      if ((P(Se), X.tgt.kind === "clip" && X.tgt.h === "l" && X.d)) {
        const Te = G.clips.slice(0, X.tgt.idx).reduce((je, Ee) => je + Ee.length, 0),
          _e = Math.max(Te, we.current - X.d);
        ((we.current = _e), pe.current.seek(_e));
      }
      pr();
    }
    function sn(X, fe) {
      const G = pe.current,
        Se = performance.now(),
        Te = wn.current,
        _e = Te.k === X.kind && Te.i === X.idx && Se - Te.t < 320;
      if (((wn.current = { k: X.kind, i: X.idx, t: Se }), X.kind === "cue")) {
        (G.select(X.idx), _e && G.edit(X.idx));
        return;
      }
      if (X.kind === "clip") {
        G.setTrack("video");
        const je = G.p.clips.slice(0, X.idx).reduce((Dt, It) => Dt + It.length, 0),
          Ee = G.p.clips[X.idx];
        if (i(G.p.clips, we.current).index !== X.idx) {
          const Dt = je + Math.min(0.02, Ee.length / 2);
          ((we.current = Dt), pr(), G.seek(Dt));
        }
        return;
      }
      if (X.kind === "music") {
        G.setTrack("audio");
        G.setAud?.(X.idx);
        return;
      }
      if (X.kind === "ruler") {
        const je = J.current.getBoundingClientRect(),
          Ee = Dr(we.current + (fe - je.left - je.width / 2) / de.current, 0, mr.current);
        ((we.current = Ee), pr(), G.seek(Ee));
      }
    }
    function yt(X) {
      const fe = X.closest?.("[data-h]"),
        G = X.closest?.("[data-k]");
      return G
        ? { kind: G.dataset.k, idx: +(G.dataset.i ?? -1), sel: G.dataset.sel === "1", h: fe ? fe.dataset.h : null }
        : { kind: "none" };
    }
    function Jt(X) {
      if (X.pointerType === "mouse" && X.button !== 0) return;
      (_r(), cancelAnimationFrame(Rt.current), (Et.current = !1));
      const fe = X.currentTarget;
      try {
        fe.setPointerCapture(X.pointerId);
      } catch {}
      if ((Re.current.set(X.pointerId, { x: X.clientX, y: X.clientY }), Re.current.size === 2)) {
        const [Te, _e] = [...Re.current.values()];
        dt.current = { mode: "pinch", d0: Math.max(10, Math.hypot(Te.x - _e.x, Te.y - _e.y)), pps0: de.current };
        return;
      }
      if (Re.current.size > 2) return;
      const G = yt(X.target),
        Se = pe.current;
      dt.current = {
        mode: G.h ? "trim" : "pan",
        tgt: G,
        x0: X.clientX,
        y0: X.clientY,
        t0: we.current,
        at: performance.now(),
        moved: !1,
        vel: 0,
        lx: X.clientX,
        lt: performance.now(),
        base: Se.p,
        pts: Un(),
        draft: null,
        shift: 0,
      };
    }
    function Nt(X) {
      const fe = Re.current.get(X.pointerId);
      if (!fe) return;
      ((fe.x = X.clientX), (fe.y = X.clientY));
      const G = dt.current;
      if (!G) return;
      if (G.mode === "pinch") {
        if (Re.current.size < 2) return;
        const [Te, _e] = [...Re.current.values()],
          je = Math.hypot(Te.x - _e.x, Te.y - _e.y);
        ne(Dr(G.pps0 * (je / G.d0), vf, Tf));
        return;
      }
      if (G.mode === "dead") return;
      const Se = X.clientX - G.x0;
      if ((!G.moved && Math.abs(Se) + Math.abs(X.clientY - G.y0) > 6 && (G.moved = !0), !!G.moved)) {
        if ((G.mode === "pan" && (G.tgt.kind === "cue" || G.tgt.kind === "music") && G.tgt.sel && G.tgt.h == null && (G.mode = "move"), G.mode === "pan")) {
          const Te = G.t0 - Se / de.current,
            _e = Yt(Dr(Te, 0, mr.current), G.pts, 6 / de.current);
          (_e !== we.current && _e !== Te && navigator.vibrate && G.lastSnap !== _e && navigator.vibrate(3),
            (G.lastSnap = _e === Te ? void 0 : _e),
            gr(_e));
          const je = performance.now(),
            Ee = je - G.lt;
          Ee > 0 && ((G.vel = 0.75 * ((X.clientX - G.lx) / Ee) + 0.25 * G.vel), (G.lx = X.clientX), (G.lt = je));
        } else if (G.mode === "trim" || G.mode === "move") {
          G.shift = 0;
          const Te = G.mode === "trim" ? Ca(G, Se) : rs(G, Se);
          Te && ((G.draft = Te), (ze.current = G.shift || 0), D(Te), pr());
        }
      }
    }
    function mi(X) {
      if (!Re.current.delete(X.pointerId)) return;
      const G = dt.current;
      if (G) {
        if (G.mode === "pinch") {
          (Re.current.size < 2 && (dt.current = { mode: "dead" }), Re.current.size === 0 && (dt.current = null));
          return;
        }
        if (G.mode === "dead") {
          Re.current.size === 0 && (dt.current = null);
          return;
        }
        if (((dt.current = null), X.type === "pointercancel")) {
          (G.mode === "trim" || G.mode === "move") && ((ze.current = 0), D(null), pr());
          return;
        }
        G.mode === "pan"
          ? !G.moved && performance.now() - G.at < 500
            ? sn(G.tgt, X.clientX)
            : G.moved && Math.abs(G.vel) > 0.12 && performance.now() - G.lt < 90 && Bt(G.vel)
          : (G.mode === "trim" || G.mode === "move") && Gt(G);
      }
    }
    (f(() => {
      const X = J.current;
      if (!X) return;
      const fe = (G) => {
        if ((G.preventDefault(), G.ctrlKey || G.metaKey)) ne((Se) => Dr(Se * Math.exp(-G.deltaY * 0.01), vf, Tf));
        else {
          const Se = Math.abs(G.deltaX) > Math.abs(G.deltaY) ? G.deltaX : G.deltaY;
          gr(we.current + Se / de.current);
        }
      };
      return (X.addEventListener("wheel", fe, { passive: !1 }), () => X.removeEventListener("wheel", fe));
    }, []),
      f(
        () => () => {
          (_r(), cancelAnimationFrame(Rt.current));
        },
        [],
      ));
    const { index: Ea, start: pi } = i(et.clips, M),
      vn = et.clips[Ea],
      Tn = M - pi,
      Pa = et.cues[_],
      wr = w.find((X) => X * W >= 76) ?? 3600,
      Wn = Math.min(2400, Math.ceil((lr / wr) * 5) + 1),
      on = Dr(10 + W / 28, 11, 17);
    const wo = () => OPS.split(),
      gi = () => OPS.remove();
    const U = !OPS.canDelete,
      $e = () => [me.jsx("b", { className: "hd l", "data-h": "l" }, "l"), me.jsx("b", { className: "hd r", "data-h": "r" }, "r")];
    return me.jsxs("section", {
      className: "timeline mtl",
      children: [
        me.jsxs("div", {
          className: "tools bar mtools",
          children: [
            me.jsx("button", { title: "เลิกทำ", disabled: !V, onClick: V, children: me.jsx(re.undo, {}) }),
            me.jsx("button", { title: "ทำซ้ำ", disabled: !H, onClick: H, children: me.jsx(re.redo, {}) }),
            me.jsx("i", {}),
            me.jsxs("button", {
              className: "mb",
              title: "แยกคลิปที่หัวอ่าน",
              disabled: !OPS.canSplit,
              onClick: wo,
              children: [me.jsx(re.split, {}), me.jsx("span", { children: "แยก" })],
            }),
            me.jsxs("button", {
              className: "mb",
              title: "ทำสำเนาคลิป",
              onClick: () => OPS.duplicate(),
              children: [me.jsx(re.copy, {}), me.jsx("span", { children: "ทำสำเนา" })],
            }),
            me.jsxs("button", {
              className: "mb hot",
              title: "ความเร็ว คลิป/เสียง",
              disabled: !OPS.canSpeed,
              onClick: () => OPS.speed(),
              children: [me.jsx(re.gauge, {}), me.jsx("span", { children: OPS.speedLabel || "ความเร็ว" })],
            }),
            me.jsxs("button", {
              className: "mb",
              title: "แยกเสียงออกจากคลิป",
              disabled: !OPS.canDetach,
              onClick: () => OPS.detach(),
              children: [me.jsx(re.unlink, {}), me.jsx("span", { children: "แยกเสียง" })],
            }),
            me.jsxs("button", {
              className: "mb",
              title: "เปิด/ปิดเสียงของคลิปนี้",
              disabled: !OPS.canDetach && !OPS.canToggleSound,
              onClick: () => OPS.toggleSound(),
              children: [OPS.clipSilent ? me.jsx(re.volOff, {}) : me.jsx(re.volOn, {}), me.jsx("span", { children: OPS.clipSilent ? "เปิดเสียง" : "ปิดเสียง" })],
            }),
            me.jsxs("button", {
              className: "mb",
              title: "ลบรายการที่เลือก",
              disabled: U,
              onClick: gi,
              children: [me.jsx(re.trash, {}), me.jsx("span", { children: "ลบ" })],
            }),
            me.jsx("i", {}),
            me.jsxs("button", {
              className: "mb",
              title: "เพิ่มคำบรรยาย",
              onClick: j,
              children: [me.jsx(re.addText, {}), me.jsx("span", { children: "เพิ่มคำ" })],
            }),
            B === "text" &&
              Pa &&
              me.jsxs(me.Fragment, {
                children: [
                  me.jsxs("button", {
                    className: "mb hot",
                    title: "แก้ไขข้อความ",
                    onClick: () => R(_),
                    children: [me.jsx(re.pencil, {}), me.jsx("span", { children: "แก้คำ" })],
                  }),
                  me.jsxs("button", {
                    className: "mb hot",
                    title: "ขยายให้เห็นข้อความเต็ม",
                    onClick: Ht,
                    children: [me.jsx(re.zoomIn, {}), me.jsx("span", { children: "ขยายคำ" })],
                  }),
                ],
              }),
            me.jsx("i", {}),
            me.jsx("button", {
              title: "ดูดตำแหน่งเข้าขอบคำบรรยาย",
              className: le ? "lit" : "",
              onClick: () => Fe(!le),
              children: me.jsx(re.magnet, {}),
            }),
            me.jsx("button", { title: "ย่อ", onClick: () => hi(1 / 1.6), children: me.jsx(re.zoomOut, {}) }),
            me.jsx("button", { title: "ขยาย", onClick: () => hi(1.6), children: me.jsx(re.zoomIn, {}) }),
            me.jsx("button", { title: "พอดีไทม์ไลน์", onClick: ts, children: me.jsx(re.fit, {}) }),
          ],
        }),
        me.jsxs("div", {
          className: "trackarea",
          children: [
            me.jsxs("div", {
              className: "heads lanes",
              children: [
                me.jsx("div", {}),
                me.jsxs("div", {
                  children: [
                    me.jsx(re.caption, {}),
                    me.jsx("button", {
                      title: "แสดง/ซ่อนคำบรรยาย",
                      onClick: () => P({ ...C, hidden: !C.hidden }),
                      children: C.hidden ? me.jsx(re.eyeOff, {}) : me.jsx(re.eye, {}),
                    }),
                  ],
                }),
                me.jsxs("div", {
                  children: [
                    me.jsx(re.video, {}),
                    me.jsx("button", {
                      title: "แสดง/ซ่อนวิดีโอ",
                      onClick: () => P({ ...C, hideVideo: !C.hideVideo }),
                      children: C.hideVideo ? me.jsx(re.eyeOff, {}) : me.jsx(re.eye, {}),
                    }),
                  ],
                }),
                me.jsxs("div", {
                  children: [
                    me.jsx(re.audio, {}),
                    me.jsx("button", {
                      title: "เปิด/ปิดเสียง",
                      onClick: () => P({ ...C, muted: !C.muted }),
                      children: C.muted ? me.jsx(re.volOff, {}) : me.jsx(re.volOn, {}),
                    }),
                  ],
                }),
              ],
            }),
            me.jsxs("div", {
              className: "mscroll",
              ref: J,
              onPointerDown: Jt,
              onPointerMove: Nt,
              onPointerUp: mi,
              onPointerCancel: mi,
              onContextMenu: (X) => X.preventDefault(),
              children: [
                me.jsxs("div", {
                  className: "lanes mcontent",
                  ref: ce,
                  style: { width: lr * W },
                  children: [
                    me.jsx("div", {
                      className: "ruler",
                      "data-k": "ruler",
                      children: Array.from({ length: Wn }, (X, fe) =>
                        me.jsx("span", { style: { left: (fe * wr * W) / 5 }, children: fe % 5 === 0 ? s((fe * wr) / 5, wr < 1) : "" }, fe),
                      ),
                    }),
                    me.jsx("div", {
                      className: "line",
                      style: { opacity: et.hidden ? 0.4 : 1 },
                      children: et.cues.map((X, fe) => {
                        const G = B === "text" && _ === fe;
                        return me.jsxs(
                          "button",
                          {
                            className: "blockcue " + (G ? "chosen" : "") + (X.review ? " warn" : ""),
                            "data-k": "cue",
                            "data-i": fe,
                            "data-sel": G ? 1 : 0,
                            title: X.text,
                            style: { left: X.start * W, width: Math.max(6, (X.end - X.start) * W - 3), fontSize: on },
                            children: [me.jsx("span", { children: X.text }), G && $e()],
                          },
                          fe,
                        );
                      }),
                    }),
                    me.jsx("div", {
                      className: "line videos",
                      style: { opacity: et.hideVideo ? 0.35 : 1 },
                      children: (() => {
                        let X = 0;
                        return et.clips.map((fe, G) => {
                          const Se = X;
                          X += fe.length;
                          const Te = B === "video" && G === Ea;
                          return me.jsxs(
                            "button",
                            {
                              className: Te ? "chosen" : "",
                              "data-k": "clip",
                              "data-i": G,
                              "data-sel": Te ? 1 : 0,
                              style: { left: Se * W, width: Math.max(8, fe.length * W - 2), backgroundImage: `url(${fe.thumb})` },
                              children: [me.jsx("small", { children: (fe.speed && Math.abs(fe.speed - 1) > 0.001 ? fe.speed.toFixed(2).replace(/\.?0+$/, "") + "× " : "") + fe.name }), Te && $e()],
                            },
                            G,
                          );
                        });
                      })(),
                    }),
                    me.jsx("div", {
                      className: "line audios",
                      children: (et.audios || []).length
                        ? (et.audios || []).map((Au, ai) => {
                            const sel = B === "audio" && AUD === ai,
                              full = fi(Au),
                              wv = Au.wave && full ? (() => {
                                const sp = Au.speed || 1,
                                  a0 = Math.floor((Au.offset / full) * Au.wave.length),
                                  a1 = Math.max(a0 + 8, Math.ceil(((Au.offset + Au.length * sp) / full) * Au.wave.length));
                                return Au.wave.slice(a0, a1);
                              })() : Au.wave;
                            return me.jsxs(
                              "button",
                              {
                                className: sel ? "chosen" : "",
                                "data-k": "music",
                                "data-i": ai,
                                "data-sel": sel ? 1 : 0,
                                style: { left: (Au.start || 0) * W, width: Math.max(8, Au.length * W - 2), opacity: et.muted ? 0.35 : 1 },
                                children: [
                                  me.jsx("small", { children: (Au.speed && Math.abs(Au.speed - 1) > 0.001 ? Au.speed.toFixed(2).replace(/\.?0+$/, "") + "× " : "") + Au.name }),
                                  o({ values: wv }),
                                  sel && $e(),
                                ],
                              },
                              Au.id || ai,
                            );
                          })
                        : me.jsxs("span", { className: "mlabel", children: [me.jsx(re.minus, { size: 13 }), " เสียงต้นฉบับ"] }),
                    }),
                  ],
                }),
                me.jsx("div", { className: "mfade l" }),
                me.jsx("div", { className: "mfade r" }),
                me.jsx("div", { className: "mneedle" }),
              ],
            }),
          ],
        }),
      ],
    });
  }
  return { useMobile: k, Timeline: v, Grab: b, timeStore: g, icons: c };
}
export { rx, Dr };
