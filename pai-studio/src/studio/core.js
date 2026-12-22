// @ts-nocheck
import * as Be from 'react';
const R3 = (n) => (n.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g) ?? []).join("-").toLowerCase();
function N3(n, e, t = []) {
  if (e == null) throw new Error("[lucide]: iconNode is required when icon name is used");
  return { name: R3(n), size: 24, node: e, ...(t.length > 0 ? { aliases: t } : {}) };
}
const D3 = (n) => {
    let e = "",
      t = !1;
    for (const i of n) {
      if (i === "-" || i === "_" || i <= " ") {
        t = e.length > 0;
        continue;
      }
      (e.length === 0 ? (e += i.toLowerCase()) : (e += t ? i.toUpperCase() : i), (t = !1));
    }
    return e;
  },
  O3 = (n) => {
    const e = D3(n);
    return e.charAt(0).toUpperCase() + e.slice(1);
  },
  _m = (...n) => {
    const e = new Set();
    for (const t of n) if (typeof t == "string") for (const i of t.split(/\s+/)) i && e.add(i);
    return [...e].join(" ");
  },
  $s = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": 2,
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
  };
function Zf(n) {
  return n != null;
}
function L3(n, e = {}) {
  const t = e.attributeNames ?? {},
    i = (g) => t[g] ?? g,
    s = n.size ?? n.width ?? $s.width,
    o = n.size ?? n.height ?? $s.height,
    c = n.aliases?.filter((g) => typeof g == "string" && g.trim() !== "").map((g) => `lucide-${g}`) ?? [],
    u = [...(n.name ? [`lucide-${n.name}`] : []), ...c],
    h = e.className?.split(" ").filter(Boolean) ?? [],
    f = e.includeDefaultClasses === !1 ? _m(...h) : _m("lucide", ...u, ...h);
  let m = e.strokeWidth ?? $s["stroke-width"];
  if (e.absoluteStrokeWidth) {
    const g = (Number(m) * Number(n.size ?? n.width ?? $s.width)) / Number(e.size ?? e.width ?? $s.width);
    Number.isFinite(g) && (m = g);
  }
  return [
    "svg",
    {
      ...Object.entries($s).reduce((g, [k, b]) => ((g[i(k)] = b), g), {}),
      ...("color" in e && e.color && { [i("stroke")]: e.color }),
      ...("size" in e && Zf(e.size) && { [i("width")]: e.size, [i("height")]: e.size }),
      ...("width" in e && Zf(e.width) && { [i("width")]: e.width }),
      ...("height" in e && Zf(e.height) && { [i("height")]: e.height }),
      [i("stroke-width")]: m,
      ...(f && { [i("class")]: f }),
      [i("viewBox")]: `0 0 ${s} ${o}`,
      ...(e.hasA11yProp === !1 ? { [i("aria-hidden")]: "true" } : {}),
      ...("attributes" in e && e.attributes),
    },
    n.node.map((g) => {
      const [k, b, w] = g,
        v = e.nonScalingStroke ? { [i("vector-effect")]: "non-scaling-stroke", ...b } : b;
      return w ? [k, v, w] : [k, v];
    }),
  ];
}
function j3(n, e = {}) {
  return L3(n, {
    ...e,
    attributeNames: {
      ...e.attributeNames,
      class: "className",
      "stroke-width": "strokeWidth",
      "stroke-linecap": "strokeLinecap",
      "stroke-linejoin": "strokeLinejoin",
      "vector-effect": "vectorEffect",
    },
  });
}
const U3 = (n) => {
    if (n == null || typeof n != "object") return !1;
    for (const e in n)
      if (Object.prototype.hasOwnProperty.call(n, e) && (e.startsWith("aria-") || e === "role" || e === "title") && n[e] != null) return !0;
    return !1;
  },
  W3 = Be.createContext({}),
  q3 = () => Be.useContext(W3),
  V3 = Be.forwardRef(
    (
      {
        color: n,
        size: e,
        width: t,
        height: i,
        strokeWidth: s,
        absoluteStrokeWidth: o,
        nonScalingStroke: c,
        className: u = "",
        children: h,
        iconNode: f = [],
        icon: m = { node: f, aliases: [], size: 24 },
        ...g
      },
      k,
    ) => {
      const {
          size: b = 24,
          strokeWidth: w = 2,
          absoluteStrokeWidth: v = !1,
          nonScalingStroke: S = !1,
          color: C = "currentColor",
          className: M = "",
        } = q3() ?? {},
        x = U3(g),
        [P, _, A = []] = j3(m, {
          color: n ?? C,
          width: t ?? e ?? b,
          height: i ?? e ?? b,
          strokeWidth: s ?? w,
          absoluteStrokeWidth: o ?? v,
          nonScalingStroke: c ?? S,
          className: _m(M, u),
          hasA11yProp: x,
          attributes: g,
        });
      return Be.createElement(P, { ref: k, ..._ }, [...A.map(([B, O]) => Be.createElement(B, O)), ...(Array.isArray(h) ? h : [h])]);
    },
  );
function Oe(n, e = [], t = []) {
  const i = typeof n == "string" ? N3(n, e, t) : n,
    s = Be.forwardRef(({ className: o, ...c }, u) => Be.createElement(V3, { ref: u, icon: i, className: o, ...c }));
  return (i.name && (s.displayName = O3(i.name)), s);
}
const Uv = {
  name: "activity",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
        key: "169zse",
      },
    ],
  ],
};
Uv.node;
const sb = Oe(Uv),
  Wv = {
    name: "arrow-down-to-line",
    size: 24,
    node: [
      ["path", { d: "M12 17V3", key: "1cwfxf" }],
      ["path", { d: "m6 11 6 6 6-6", key: "12ii2o" }],
      ["path", { d: "M19 21H5", key: "150jfl" }],
    ],
  };
Wv.node;
const ob = Oe(Wv),
  qv = {
    name: "captions",
    size: 24,
    node: [
      ["rect", { width: "18", height: "14", x: "3", y: "5", rx: "2", ry: "2", key: "12ruh7" }],
      ["path", { d: "M7 15h4m4 0h2M7 11h2m4 0h4", key: "to4pha" }],
    ],
    aliases: ["subtitles"],
  };
qv.node;
const ld = Oe(qv),
  Vv = { name: "check", size: 24, node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]] };
Vv.node;
const H3 = Oe(Vv),
  Hv = { name: "chevron-down", size: 24, node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]] };
Hv.node;
const $3 = Oe(Hv),
  $v = {
    name: "clipboard-list",
    size: 24,
    node: [
      ["rect", { width: "8", height: "4", x: "8", y: "2", rx: "1", ry: "1", key: "tgr4d6" }],
      ["path", { d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2", key: "116196" }],
      ["path", { d: "M12 11h4", key: "1jrz19" }],
      ["path", { d: "M12 16h4", key: "n85exb" }],
      ["path", { d: "M8 11h.01", key: "1dfujw" }],
      ["path", { d: "M8 16h.01", key: "18s6g9" }],
    ],
  };
$v.node;
const Q3 = Oe($v),
  Qv = {
    name: "copy",
    size: 24,
    node: [
      ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
      ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }],
    ],
  };
Qv.node;
const Xv = Oe(Qv),
  Kv = {
    name: "eighth-note",
    size: 24,
    node: [
      ["path", { d: "m19 6-5.2-3.9a.5.5 0 0 0-.8.4V18", key: "nsdg4r" }],
      ["circle", { cx: "9", cy: "18", r: "4", key: "1972g7" }],
    ],
    aliases: ["music-2"],
  };
Kv.node;
const ud = Oe(Kv),
  Yv = {
    name: "ellipsis",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
      ["circle", { cx: "19", cy: "12", r: "1", key: "1wjl8i" }],
      ["circle", { cx: "5", cy: "12", r: "1", key: "1pcz8c" }],
    ],
    aliases: ["more-horizontal"],
  };
Yv.node;
const Gv = Oe(Yv),
  Jv = {
    name: "eye-off",
    size: 24,
    node: [
      ["path", { d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49", key: "sschsj" }],
      ["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242", key: "151rxh" }],
      ["path", { d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143", key: "13bj9a" }],
      ["path", { d: "m2 2 20 20", key: "1ooewy" }],
    ],
  };
Jv.node;
const Mm = Oe(Jv),
  Zv = {
    name: "eye",
    size: 24,
    node: [
      [
        "path",
        { d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0", key: "1nclc0" },
      ],
      ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }],
    ],
  };
Zv.node;
const Am = Oe(Zv),
  eT = {
    name: "film",
    size: 24,
    node: [
      ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
      ["path", { d: "M7 3v18", key: "bbkbws" }],
      ["path", { d: "M3 7.5h4", key: "zfgn84" }],
      ["path", { d: "M3 12h18", key: "1i2n21" }],
      ["path", { d: "M3 16.5h4", key: "1230mu" }],
      ["path", { d: "M17 3v18", key: "in4fa5" }],
      ["path", { d: "M17 7.5h4", key: "myr1c1" }],
      ["path", { d: "M17 16.5h4", key: "go4c1d" }],
    ],
  };
eT.node;
const tT = Oe(eT),
  rT = {
    name: "folder-open",
    size: 24,
    node: [
      [
        "path",
        {
          d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",
          key: "usdka0",
        },
      ],
    ],
  };
rT.node;
const X3 = Oe(rT),
  nT = {
    name: "grid-2x2",
    size: 24,
    node: [
      ["path", { d: "M12 3v18", key: "108xh3" }],
      ["path", { d: "M3 12h18", key: "1i2n21" }],
      ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "2", key: "h1oib" }],
    ],
    aliases: ["grid-2-x-2"],
  };
nT.node;
const K3 = Oe(nT),
  aT = {
    name: "list",
    size: 24,
    node: [
      ["path", { d: "M3 5h.01", key: "18ugdj" }],
      ["path", { d: "M3 12h.01", key: "nlz23k" }],
      ["path", { d: "M3 19h.01", key: "noohij" }],
      ["path", { d: "M8 5h13", key: "1pao27" }],
      ["path", { d: "M8 12h13", key: "1za7za" }],
      ["path", { d: "M8 19h13", key: "m83p4d" }],
    ],
  };
aT.node;
const Y3 = Oe(aT),
  iT = {
    name: "magnet",
    size: 24,
    node: [
      ["path", { d: "m12 15 4 4", key: "lnac28" }],
      [
        "path",
        {
          d: "M2.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l6.029-6.029a1 1 0 1 1 3 3l-6.029 6.029a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l6.365-6.367A1 1 0 0 0 8.716 4.282z",
          key: "nlhkjb",
        },
      ],
      ["path", { d: "m5 8 4 4", key: "j6kj7e" }],
    ],
  };
iT.node;
const sT = Oe(iT),
  oT = {
    name: "maximize-2",
    size: 24,
    node: [
      ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
      ["path", { d: "m21 3-7 7", key: "1l2asr" }],
      ["path", { d: "m3 21 7-7", key: "tjx5ai" }],
      ["path", { d: "M9 21H3v-6", key: "wtvkvv" }],
    ],
  };
oT.node;
const G3 = Oe(oT),
  cT = {
    name: "maximize",
    size: 24,
    node: [
      ["path", { d: "M8 3H5a2 2 0 0 0-2 2v3", key: "1dcmit" }],
      ["path", { d: "M21 8V5a2 2 0 0 0-2-2h-3", key: "1e4gt3" }],
      ["path", { d: "M3 16v3a2 2 0 0 0 2 2h3", key: "wsl5sc" }],
      ["path", { d: "M16 21h3a2 2 0 0 0 2-2v-3", key: "18trek" }],
    ],
  };
cT.node;
const lT = Oe(cT),
  uT = { name: "minus", size: 24, node: [["path", { d: "M5 12h14", key: "1ays0h" }]] };
uT.node;
const dT = Oe(uT),
  hT = {
    name: "pause",
    size: 24,
    node: [
      ["rect", { x: "14", y: "3", width: "5", height: "18", rx: "1", key: "kaeet6" }],
      ["rect", { x: "5", y: "3", width: "5", height: "18", rx: "1", key: "1wsw3u" }],
    ],
  };
hT.node;
const J3 = Oe(hT),
  fT = {
    name: "pencil",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
          key: "1a8usu",
        },
      ],
      ["path", { d: "m15 5 4 4", key: "1mk7zo" }],
    ],
  };
fT.node;
const Bm = Oe(fT),
  mT = {
    name: "play",
    size: 24,
    node: [["path", { d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z", key: "10ikf1" }]],
  };
mT.node;
const Z3 = Oe(mT),
  pT = {
    name: "plus",
    size: 24,
    node: [
      ["path", { d: "M5 12h14", key: "1ays0h" }],
      ["path", { d: "M12 5v14", key: "s699le" }],
    ],
  };
pT.node;
const _u = Oe(pT),
  gT = {
    name: "ratio",
    size: 24,
    node: [
      ["rect", { width: "12", height: "20", x: "6", y: "2", rx: "2", key: "1oxtiu" }],
      ["rect", { width: "20", height: "12", x: "2", y: "6", rx: "2", key: "9lu3g6" }],
    ],
  };
gT.node;
const e4 = Oe(gT),
  yT = {
    name: "redo-2",
    size: 24,
    node: [
      ["path", { d: "m15 14 5-5-5-5", key: "12vg1m" }],
      ["path", { d: "M20 9H9.5A5.5 5.5 0 0 0 4 14.5 5.5 5.5 0 0 0 9.5 20H13", key: "130331" }],
    ],
  };
yT.node;
const kT = Oe(yT),
  wT = {
    name: "scissors",
    size: 24,
    node: [
      ["circle", { cx: "6", cy: "6", r: "3", key: "1lh9wr" }],
      ["path", { d: "M8.12 8.12 12 12", key: "1alkpv" }],
      ["path", { d: "M20 4 8.12 15.88", key: "xgtan2" }],
      ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }],
      ["path", { d: "M14.8 14.8 20 20", key: "ptml3r" }],
    ],
  };
wT.node;
const bT = Oe(wT),
  vT = {
    name: "settings-2",
    size: 24,
    node: [
      ["path", { d: "M14 17H5", key: "gfn3mx" }],
      ["path", { d: "M19 7h-9", key: "6i9tg" }],
      ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }],
      ["circle", { cx: "7", cy: "7", r: "3", key: "dfmy0x" }],
    ],
  };
vT.node;
const t4 = Oe(vT),
  TT = {
    name: "shield-check",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
          key: "oel41y",
        },
      ],
      ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }],
    ],
  };
TT.node;
const r4 = Oe(TT),
  ST = {
    name: "skip-back",
    size: 24,
    node: [
      ["path", { d: "M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z", key: "15892j" }],
      ["path", { d: "M3 20V4", key: "1ptbpl" }],
    ],
  };
ST.node;
const n4 = Oe(ST),
  xT = {
    name: "skip-forward",
    size: 24,
    node: [
      ["path", { d: "M21 4v16", key: "7j8fe9" }],
      ["path", { d: "M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z", key: "zs4d6" }],
    ],
  };
xT.node;
const a4 = Oe(xT),
  CT = {
    name: "sliders-horizontal",
    size: 24,
    node: [
      ["path", { d: "M10 5H3", key: "1qgfaw" }],
      ["path", { d: "M12 19H3", key: "yhmn1j" }],
      ["path", { d: "M14 3v4", key: "1sua03" }],
      ["path", { d: "M16 17v4", key: "1q0r14" }],
      ["path", { d: "M21 12h-9", key: "1o4lsq" }],
      ["path", { d: "M21 19h-5", key: "1rlt1p" }],
      ["path", { d: "M21 5h-7", key: "1oszz2" }],
      ["path", { d: "M8 10v4", key: "tgpxqk" }],
      ["path", { d: "M8 12H3", key: "a7s4jb" }],
    ],
  };
CT.node;
const i4 = Oe(CT),
  ET = {
    name: "sparkles",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",
          key: "1s2grr",
        },
      ],
      ["path", { d: "M20 2v4", key: "1rf3ol" }],
      ["path", { d: "M22 4h-4", key: "gwowj6" }],
      ["circle", { cx: "4", cy: "20", r: "2", key: "6kqj1y" }],
    ],
    aliases: ["stars"],
  };
ET.node;
const cb = Oe(ET),
  PT = {
    name: "sticker",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M21 9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z",
          key: "1dfntj",
        },
      ],
      ["path", { d: "M15 3v5a1 1 0 0 0 1 1h5", key: "6s6qgf" }],
      ["path", { d: "M8 13h.01", key: "1sbv64" }],
      ["path", { d: "M16 13h.01", key: "wip0gl" }],
      ["path", { d: "M10 16s.8 1 2 1c1.3 0 2-1 2-1", key: "1vvgv3" }],
    ],
  };
PT.node;
const s4 = Oe(PT),
  IT = {
    name: "trash",
    size: 24,
    node: [
      ["path", { d: "M10 11v6", key: "nco0om" }],
      ["path", { d: "M14 11v6", key: "outv1u" }],
      ["path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6", key: "miytrc" }],
      ["path", { d: "M3 6h18", key: "d0wm0j" }],
      ["path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2", key: "e791ji" }],
    ],
    aliases: ["trash-2"],
  };
IT.node;
const yp = Oe(IT),
  _T = {
    name: "type",
    size: 24,
    node: [
      ["path", { d: "M12 4v16", key: "1654pz" }],
      ["path", { d: "M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2", key: "e0r10z" }],
      ["path", { d: "M9 20h6", key: "s66wpe" }],
    ],
  };
_T.node;
const kp = Oe(_T),
  MT = {
    name: "undo-2",
    size: 24,
    node: [
      ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
      ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11", key: "1hiwst" }],
    ],
  };
MT.node;
const AT = Oe(MT),
  BT = {
    name: "upload",
    size: 24,
    node: [
      ["path", { d: "M12 3v12", key: "1x0j5s" }],
      ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
      ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
    ],
  };
BT.node;
const o4 = Oe(BT),
  FT = {
    name: "video",
    size: 24,
    node: [
      ["path", { d: "m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5", key: "ftymec" }],
      ["rect", { x: "2", y: "6", width: "14", height: "12", rx: "2", key: "158x01" }],
    ],
  };
FT.node;
const c4 = Oe(FT),
  zT = {
    name: "volume-2",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
          key: "uqj9uw",
        },
      ],
      ["path", { d: "M16 9a5 5 0 0 1 0 6", key: "1q6k2b" }],
      ["path", { d: "M19.364 18.364a9 9 0 0 0 0-12.728", key: "ijwkga" }],
    ],
  };
zT.node;
const wp = Oe(zT),
  RT = {
    name: "volume-x",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z",
          key: "1p7khw",
        },
      ],
      ["path", { d: "m16.5 14.5 5-5", key: "cul3yw" }],
      ["path", { d: "m16.5 9.5 5 5", key: "1akey5" }],
    ],
  };
RT.node;
const bp = Oe(RT),
  NT = {
    name: "wand-sparkles",
    size: 24,
    node: [
      [
        "path",
        {
          d: "m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72",
          key: "ul74o6",
        },
      ],
      ["path", { d: "m14 7 3 3", key: "1r5n42" }],
      ["path", { d: "M5 6v4", key: "ilb8ba" }],
      ["path", { d: "M19 14v4", key: "blhpug" }],
      ["path", { d: "M10 2v2", key: "7u0qdc" }],
      ["path", { d: "M7 8H3", key: "zfb6yr" }],
      ["path", { d: "M21 16h-4", key: "1cnmox" }],
      ["path", { d: "M11 3H9", key: "1obp7u" }],
    ],
    aliases: ["wand-2"],
  };
NT.node;
const l4 = Oe(NT),
  DT = {
    name: "x",
    size: 24,
    node: [
      ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
      ["path", { d: "m6 6 12 12", key: "d8bk6v" }],
    ],
  };
DT.node;
const Ec = Oe(DT),
  OT = {
    name: "zoom-in",
    size: 24,
    node: [
      ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
      ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }],
      ["line", { x1: "11", x2: "11", y1: "8", y2: "14", key: "1vmskp" }],
      ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }],
    ],
  };
OT.node;
const LT = Oe(OT),
  jT = {
    name: "zoom-out",
    size: 24,
    node: [
      ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
      ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }],
      ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }],
    ],
  };
jT.node;
const UT = Oe(jT),
  WT =
    '(function(){"use strict";function I(e){if(e==null||typeof e!="number"&&typeof e!="string"||typeof e=="string"&&!e.trim())return null;const t=Number(e);return Number.isFinite(t)&&t>=0?t:null}function Q(e,t){const n=Number.isFinite(t)&&t>0?t:0;let c=0,u=0,a=0,o=0,m=0,i=0,f=0,l=Number.NEGATIVE_INFINITY,r=Number.NEGATIVE_INFINITY;for(const x of e){if(!String(x.text??"").trim())continue;c+=1;const S=I(x.start),M=I(x.end),L=S!==null&&n>0&&S<n+.1,z=M!==null&&n>0&&M>0&&M<=n+.1;S!==null&&!L&&(f+=1),M!==null&&!z&&(f+=1),L&&(a+=1,S<l-.02&&(m+=1),Number.isFinite(r)&&S<r-.2&&(i+=1),l=S),z&&(o+=1),L&&z&&M>S&&(u+=1,r=Math.max(r,M))}const s=u>0,w=c>0&&u===c&&m===0&&i===0&&f===0,d=Math.max(1,Math.ceil(c*.8)),A=c>0&&u>=d&&m===0&&i===0&&f===0;return{nonEmptyCount:c,validPairs:u,validStarts:a,validEnds:o,nonMonotonic:m,severeOverlaps:i,invalidBounds:f,hasRealEvidence:s,fullyTimed:w,reliable:A}}function Z(e){const t=Intl.Segmenter;let n=Array.from(e).length;if(t)try{n=Array.from(new t("th",{granularity:"grapheme"}).segment(e)).length}catch{}return Math.max(.12,Math.min(1.2,n*.12))}function j(e,t){const n=Number.isFinite(t)&&t>0?t:0;if(!n)return{words:[],repaired:0,dropped:e.filter(i=>String(i.text??"").trim()).length};const c=e.map(i=>({text:String(i.text??""),start:I(i.start),end:I(i.end)})),u=[];let a=0,o=0,m=0;for(let i=0;i<c.length;i++){const f=c[i];if(!f.text.trim())continue;const l=Z(f.text);let r=f.start,s=f.end,w=!1;if(r===null||r>=n){const A=c.slice(i+1).find(x=>x.start!==null&&x.start>m)?.start??null;if(m>0)r=m;else if(s!==null&&s>0)r=Math.max(0,s-l);else if(A!==null)r=Math.max(0,A-l);else{o+=1;continue}w=!0}let d=Math.max(m,Math.min(n,r));if(d!==r&&(w=!0),s===null||s>n+.1||s<=d){const A=c.slice(i+1).find(S=>S.start!==null&&S.start>d)?.start??null,x=A!==null?Math.min(A,d+1.2):Math.min(n,d+l);s=Math.min(n,Math.max(d+Math.min(.04,n-d),x)),w=!0}if(!Number.isFinite(d)||!Number.isFinite(s)||d<0||s<=d||s>n){o+=1;continue}w&&(a+=1),u.push({text:f.text,start:d,end:s,sourceStart:f.start,sourceEnd:f.end,...w?{estimated:!0}:{}}),m=s}return{words:u,repaired:a,dropped:o}}function ee(e,t){const n=Number.isFinite(t)&&t>0?t:0;if(!n)return{segments:[],repaired:0,dropped:e.filter(i=>String(i.text??"").trim()).length};const c=e.map(i=>({text:String(i.text??""),start:I(i.start),end:I(i.end)})).filter(i=>i.text.trim()),u=[];let a=0,o=0,m=0;for(let i=0;i<c.length;i++){const f=c[i];let l=f.start,r=f.end,s=!1;if(l===null||l>=n+.1)if(r!==null&&r>m)l=m,s=!0;else{o+=1;continue}if(l=Math.max(0,Math.min(n,l)),l<m-.2){o+=1;continue}if(l<m&&(l=m,s=!0),r===null||r>n+.1||r<=l){const w=c.slice(i+1).find(d=>d.start!==null&&d.start>l)?.start??null;if(w===null){o+=1;continue}r=Math.min(n,w),s=!0}else r=Math.min(n,r);if(!Number.isFinite(r)||r<=l||r>n){o+=1;continue}s&&(a+=1),u.push({text:f.text,start:l,end:r,sourceStart:f.start,sourceEnd:f.end,...s?{estimated:!0}:{}}),m=r}return{segments:u,repaired:a,dropped:o}}const b=typeof __PAI_APP_VERSION__<"u"?__PAI_APP_VERSION__:"unknown",E=typeof __PAI_BUILD_SHA__<"u"?__PAI_BUILD_SHA__:"unknown";E==="local"||E==="unknown"||E.slice(0,7);function C(e){const t=(e&&typeof e=="object"&&"message"in e?String(e.message??""):String(e??"")).toLowerCase();return["cross attentions","cross-attentions","cross_attentions","output_attentions","alignment_heads","alignment heads"].some(n=>t.includes(n))}function G(e){if(e.cancelled)return!1;if(e.error!==void 0&&e.error!==null)return C(e.error);const t=e.normalized;return!t||!String(t.text??"").trim()||!Number.isInteger(t.originalChunkCount)||(t.originalChunkCount??0)<=0||!t.evidence||(t.evidence.nonEmptyCount??0)<=0?!1:t.evidence.reliable!==!0}function te(e,t){const n={text:e.text,timingWarnings:e.timingWarnings,droppedWords:e.droppedWords,...t};return e.timingMode==="unavailable"?ne(e.text,t,e.fallbackReason??"AI ถอดข้อความได้ แต่ไม่พบ Timestamp ที่เชื่อถือได้"):e.timingMode==="segment"?{type:"segment-transcribed",...n,words:[],segments:e.segments,timingMode:"segment",fallbackReason:e.fallbackReason??null}:{type:"transcribed",...n,words:e.words,segments:[],timingMode:"word"}}function ne(e,t,n){return{type:"partial-transcript",text:e,timingMode:"unavailable",...t,detail:n}}const re="https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2",g="onnx-community/whisper-tiny_timestamped",_="517244293732ee2d58139af5814231b7e6830a0d",B="4.3.2",V="pai-studio-whisper-capabilities-v1",R="automatic-speech-recognition",T=16e3,ie=["q8","uint8","fp32","fp16","q4"];let W=null,h=null,k=0,F=!1;const $=new Set;function se(e){self.postMessage(e)}function p(e){return e===k}function P(e,t){p(e)&&se(t)}function ae(e){P(e,{type:"worker-ready",version:b,buildSha:E,modelId:g,modelRevision:_})}function D(e){const t=encodeURIComponent(e);return new URL(`/__pai_studio_capabilities__/${t}`,self.location.origin).toString()}async function oe(e){if($.has(e))return!0;try{return typeof caches>"u"?!1:!!await(await caches.open(V)).match(D(e))}catch{return!1}}async function q(e){$.add(e);try{if(typeof caches>"u")return;await(await caches.open(V)).put(D(e),new Response(JSON.stringify({wordTimestamps:!1,modelId:g,revision:_,dtype:h,transformersVersion:B}),{headers:{"Content-Type":"application/json"}}))}catch{}}function v(e,t,n){P(e,{type:"status",message:t,detail:n})}function y(e){return e instanceof Error?e.message:String(e??"Unknown error")}function N(e){return Number(((performance.now()-e)/1e3).toFixed(2))}async function H(){W||(W=await import(re));const{env:e}=W;return e.useBrowserCache=!0,e.allowLocalModels=!1,e.backends?.onnx?.wasm&&(e.backends.onnx.wasm.numThreads=1),W}function J(e){const t=y(e).toLowerCase();return t.includes("webgpu")||t.includes("gpu device")||t.includes("gpu adapter")||t.includes("gpuvalidationerror")||t.includes("device lost")||t.includes("device was lost")||t.includes("shader module")||t.includes("wgsl")}function le(e){const t=y(e),n=t.toLowerCase();return C(e)?"โมเดล AI ไม่สามารถระบุเวลาระดับคำได้ กรุณาตรวจสอบความเข้ากันได้ของโมเดล":n.includes("failed to fetch")||n.includes("networkerror")||n.includes("network error")?"ไม่สามารถเชื่อมต่อเพื่อดาวน์โหลดโมเดล AI ได้ กรุณาตรวจสอบอินเทอร์เน็ตแล้วลองใหม่":n.includes("404")||n.includes("not found")||n.includes("could not locate file")?"ไม่พบไฟล์โมเดล AI ที่จำเป็น กรุณาตรวจสอบรุ่นโมเดลและไฟล์ ONNX":n.includes("out of memory")||n.includes("memory allocation")||n.includes("bad_alloc")?"หน่วยความจำไม่เพียงพอสำหรับประมวลผล AI กรุณาปิดแท็บหรือโปรแกรมที่ไม่จำเป็นแล้วลองใหม่":J(e)?"ระบบประมวลผลกราฟิกไม่สามารถทำงานได้ กรุณาลองวิเคราะห์ใหม่":/[\\u0E00-\\u0E7F]/u.test(t)?t:`เกิดข้อผิดพลาดในการประมวลผล AI: ${t}`}function ce(e,t){p(e)&&(console.error("[PAI AI] Processing error:",t),P(e,{type:"error",message:le(t),detail:y(t),modelId:g,dtype:h,version:b,buildSha:E}))}async function de(e){F=!1,h=null,v(e,"กำลังตรวจสอบโมเดล AI สำหรับจับเวลาเสียง...");const{ModelRegistry:t}=await H();if(!p(e))return;if(!t)throw new Error("ไม่พบระบบตรวจสอบโมเดลใน Transformers.js");const n={revision:_},c=await t.get_available_dtypes(g,n);if(!p(e))return;if(!Array.isArray(c)||c.length===0)throw new Error("ไม่พบไฟล์ ONNX ที่รองรับสำหรับโมเดลจับเวลาเสียง");const u=ie.filter(r=>c.includes(r));if(u.length===0)throw new Error("ไม่พบรูปแบบโมเดลที่รองรับในรายการที่กำหนด");let a=null,o=null;for(const r of u){if(!p(e))return;try{const s=await t.get_pipeline_files(R,g,{dtype:r,revision:_});if(!p(e))return;const w=Array.isArray(s)&&s.some(A=>/encoder_model.*\\.onnx$/i.test(A)),d=Array.isArray(s)&&s.some(A=>/decoder_model.*\\.onnx$/i.test(A));if(Array.isArray(s)&&s.length>0&&w&&d){h=r,a=s;break}}catch(s){o=s,console.warn("[PAI AI] ไม่สามารถเตรียม dtype:",r,y(s))}}if(!h||!a)throw o||new Error("ไม่สามารถเตรียมไฟล์โมเดลจับเวลาเสียงได้");v(e,"กำลังตรวจสอบขนาดและแคชของโมเดล AI...");const m=await Promise.all(a.map(async r=>{try{return await t.get_file_metadata(g,r,{revision:_})}catch{return null}}));if(!p(e))return;const i=m.every(r=>r!==null&&Number.isFinite(Number(r.size))&&Number(r.size)>0),f=i?m.reduce((r,s)=>r+Number(s.size),0):0;let l=!1;try{l=!!await t.is_pipeline_cached(R,g,{dtype:h,revision:_})}catch(r){console.warn("[PAI AI] ตรวจสอบแคชไม่สำเร็จ:",y(r))}p(e)&&(F=!0,console.info("[PAI AI] Model prepared:",{modelId:g,dtype:h,availableDtypes:c,totalBytes:f,sizeKnown:i,cached:l,files:a}),P(e,{type:"prepared",modelId:g,modelRevision:_,dtype:h,totalBytes:f,sizeKnown:i,cached:l,dtypes:c,version:b,buildSha:E}))}function ue(e){return t=>{p(e)&&P(e,{type:"model-progress",status:t?.status||"progress",progress:Number.isFinite(t?.progress)?t.progress:void 0,file:t?.file||t?.name||"",loaded:Number.isFinite(t?.loaded)?t.loaded:void 0,total:Number.isFinite(t?.total)?t.total:void 0})}}async function me(){try{return typeof navigator>"u"||!navigator.gpu||typeof navigator.gpu.requestAdapter!="function"?!1:!!await navigator.gpu.requestAdapter()}catch(e){return console.warn("[PAI AI] WebGPU detection failed:",y(e)),!1}}async function U(e,t){const{pipeline:n}=await H();if(!p(e))return null;v(e,`กำลังเตรียม Whisper Timestamped บน ${t==="webgpu"?"WebGPU":"WASM CPU"}...`);const u=performance.now(),a=await n(R,g,{dtype:h,device:t,progress_callback:ue(e),revision:_});return p(e)?(console.info("[PAI AI] Pipeline ready:",{modelId:g,dtype:h,requestedDevice:t,loadingSeconds:N(u)}),P(e,{type:"runtime",device:t,modelId:g,dtype:h,modelLoadingSeconds:N(u),version:b,buildSha:E}),a):(await O(a),null)}async function O(e){if(e&&typeof e.dispose=="function")try{await e.dispose()}catch(t){console.warn("[PAI AI] Pipeline cleanup failed:",y(t))}}function Y(e,t,n){const c=Array.isArray(e?.chunks)?e.chunks:[],u=c.map(i=>({text:String(i?.text??""),start:Array.isArray(i?.timestamp)?i.timestamp[0]:null,end:Array.isArray(i?.timestamp)?i.timestamp[1]:null})),a=String(e?.text??"").trim()||u.map(i=>i.text).join("").trim(),o=Q(u,t);if(!o.reliable)return{text:a,items:[],repaired:0,dropped:o.nonEmptyCount,originalChunkCount:c.length,evidence:o};if(n==="word"){const i=j(u,t);return{text:a,items:i.words,repaired:i.repaired,dropped:i.dropped,originalChunkCount:c.length,evidence:o}}const m=ee(u,t);return{text:a,items:m.segments,repaired:m.repaired,dropped:m.dropped,originalChunkCount:c.length,evidence:o}}function X(e){return{language:"thai",task:"transcribe",return_timestamps:e==="word"?"word":!0,chunk_length_s:30,stride_length_s:5}}async function K(e,t,n,c){const u=n.length/T,a=`${g}@${_}:${h}:${B}:${c}`;let o=null,m="";const i=await oe(a);if(!p(e))return null;if(i)o="โมเดลและระบบประมวลผลชุดนี้ไม่รองรับเวลาระดับคำ";else{v(e,"โมเดลพร้อมแล้ว กำลังถอดเสียงภาษาไทยและจับเวลาระดับคำ...");try{const s=performance.now(),w=await t(n,X("word"));if(!p(e))return null;const d=Y(w,u,"word");if(m=d.text,console.info("[PAI AI] Word inference completed:",{seconds:N(s),audioDuration:u,wordCount:d.items.length,originalChunks:d.originalChunkCount,repaired:d.repaired,dropped:d.dropped}),d.text&&d.items.length>0&&d.evidence.reliable)return{text:d.text,words:d.items,segments:[],timingMode:"word",timingWarnings:d.repaired,droppedWords:d.dropped};if(!d.text)throw new Error("AI ไม่พบข้อความจากเสียงพากย์ กรุณาตรวจสอบไฟล์เสียง");o="AI ถอดข้อความได้ แต่หลักฐานเวลาในระดับคำไม่เพียงพอ",G({normalized:d,cancelled:!p(e)})&&await q(a)}catch(s){if(!p(e))return null;if(!C(s))throw s;o=y(s),G({error:s,cancelled:!p(e)})&&await q(a),console.warn("[PAI AI] Word timestamps unavailable:",o)}}if(!p(e))return null;v(e,"กำลังลองจับเวลาระดับช่วงเสียงด้วยวิธีสำรอง...");const f=performance.now();let l;try{l=await t(n,X("segment"))}catch(s){if(!p(e))return null;if(m)return{text:m,words:[],segments:[],timingMode:"unavailable",timingWarnings:0,droppedWords:0,fallbackReason:y(s)};throw s}if(!p(e))return null;const r=Y(l,u,"segment");if(console.info("[PAI AI] Segment inference completed:",{seconds:N(f),audioDuration:u,segmentCount:r.items.length,repaired:r.repaired,dropped:r.dropped}),r.text&&r.items.length>0&&r.evidence.reliable)return{text:r.text,words:[],segments:r.items,timingMode:"segment",timingWarnings:r.repaired,droppedWords:r.dropped,fallbackReason:o};if(r.text)return{text:r.text,words:[],segments:[],timingMode:"unavailable",timingWarnings:r.repaired,droppedWords:r.dropped,fallbackReason:"AI ถอดข้อความได้ แต่ไม่มี Timestamp ที่เชื่อถือได้"};throw new Error("ไม่พบข้อความหรือช่วงเวลาจากเสียงพากย์ กรุณาตรวจสอบไฟล์เสียง")}async function pe(e,t){if(!F||!h)throw new Error("ยังไม่ได้เตรียมโมเดล AI กรุณาเริ่มขั้นตอนเตรียมโมเดลก่อน");const n=t.audio;if(!(n instanceof Float32Array)||n.length===0)throw new Error("ไม่พบข้อมูลเสียงที่สามารถนำไปวิเคราะห์ได้");const c=performance.now(),u=n.length/T;console.info("[PAI AI] Starting transcription:",{modelId:g,dtype:h,audioDuration:u,sampleRate:T});let a=null,o="wasm";try{const m=await me();if(!p(e))return;if(m)try{a=await U(e,"webgpu"),o="webgpu"}catch(l){if(!p(e))return;console.warn("[PAI AI] WebGPU initialization failed:",y(l)),v(e,"ไม่สามารถเตรียม WebGPU ได้ กำลังเปลี่ยนเป็น CPU...",y(l)),a=null}if(!p(e)||(a||(o="wasm",a=await U(e,"wasm")),!p(e)||!a))return;let i;try{i=await K(e,a,n,o)}catch(l){if(!p(e))return;if(o!=="webgpu"||!J(l)||C(l))throw l;if(console.warn("[PAI AI] WebGPU inference failed:",y(l)),v(e,"WebGPU ประมวลผลไม่สำเร็จ กำลังลองใช้ CPU..."),await O(a),a=null,!p(e)||(o="wasm",a=await U(e,"wasm"),!p(e)||!a))return;i=await K(e,a,n,o)}if(!p(e)||!i)return;const f=N(c);console.info("[PAI AI] Processing completed:",{modelId:g,dtype:h,device:o,timingMode:i.timingMode,wordCount:i.words.length,segmentCount:i.segments.length,audioDuration:u,processingSeconds:f}),P(e,te(i,{modelId:g,modelRevision:_,dtype:h,device:o,processingSeconds:f,audioDuration:u,sampleRate:T,version:b,buildSha:E}))}finally{await O(a)}}self.onmessage=async e=>{const t=e.data;if(!t||!t.type)return;if(t.type==="cancel"){k+=1,console.info("[PAI AI] Job canceled");return}if(t.type!=="prepare"&&t.type!=="transcribe")return;const n=++k;try{if(t.type==="prepare"){ae(n),await de(n);return}t.type==="transcribe"&&await pe(n,t)}catch(c){ce(n,c)}}})();\n',
  lb =
    typeof self < "u" &&
    self.Blob &&
    new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", WT], { type: "text/javascript;charset=utf-8" });
function u4(n) {
  let e;
  try {
    if (((e = lb && (self.URL || self.webkitURL).createObjectURL(lb)), !e)) throw "";
    const t = new Worker(e, { name: n?.name });
    return (
      t.addEventListener("error", () => {
        (self.URL || self.webkitURL).revokeObjectURL(e);
      }),
      t
    );
  } catch {
    return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(WT), { name: n?.name });
  }
}
function d4(n) {
  if (typeof Intl.Segmenter < "u")
    try {
      return Array.from(new Intl.Segmenter("th", { granularity: "grapheme" }).segment(n), (t) => t.segment);
    } catch {}
  const e = [];
  for (const t of Array.from(n))
    e.length && (new RegExp("\\p{M}", "u").test(t) || t === "‍" || e[e.length - 1].endsWith("‍")) ? (e[e.length - 1] += t) : e.push(t);
  return e;
}
const h4 = "๐๑๒๓๔๕๖๗๘๙";
function qT(n) {
  return n.replace(/[๐-๙]/gu, (e) => String(h4.indexOf(e)));
}
function Ur(n) {
  return qT(n)
    .normalize("NFC")
    .toLocaleLowerCase("th-TH")
    .replace(/[\u200B-\u200D\uFEFF]/gu, "")
    .replace(/\s+/gu, "")
    .replace(/[^\p{L}\p{M}\p{N}+\-.%]/gu, "");
}
const f4 = [
    ["ศูนย์", 0],
    ["หนึ่ง", 1],
    ["เอ็ด", 1],
    ["สอง", 2],
    ["ยี่", 2],
    ["สาม", 3],
    ["สี่", 4],
    ["ห้า", 5],
    ["หก", 6],
    ["เจ็ด", 7],
    ["แปด", 8],
    ["เก้า", 9],
    ["สิบ", "ten"],
    ["ร้อย", "hundred"],
    ["พัน", "thousand"],
    ["หมื่น", "ten-thousand"],
    ["แสน", "hundred-thousand"],
    ["ล้าน", "million"],
  ],
  VT = [...f4].sort((n, e) => e[0].length - n[0].length);
function ub(n) {
  let e = 0,
    t = 0,
    i = 0,
    s = 0,
    o = !1;
  for (; e < n.length;) {
    const c = VT.find(([h]) => n.startsWith(h, e));
    if (!c) return null;
    if (((e += c[0].length), typeof c[1] == "number")) {
      ((s = c[1]), (o = !0));
      continue;
    }
    const u =
      c[1] === "ten"
        ? 10
        : c[1] === "hundred"
          ? 100
          : c[1] === "thousand"
            ? 1e3
            : c[1] === "ten-thousand"
              ? 1e4
              : c[1] === "hundred-thousand"
                ? 1e5
                : 1e6;
    c[1] === "million" ? ((t += (i + (s || (i === 0 ? 1 : 0))) * u), (i = 0), (s = 0)) : ((i += (s || 1) * u), (s = 0));
  }
  return o ? t + i + s : null;
}
function Ji(n) {
  const e = qT(n)
    .normalize("NFC")
    .toLocaleLowerCase("th-TH")
    .replace(/[\s,]/gu, "")
    .replace(/^(?:฿|thb)/u, "")
    .replace(/(?:บาท|thb|฿)$/u, "");
  if (/^\d+(?:\.\d+)?$/u.test(e)) {
    const s = Number(e);
    return Number.isFinite(s) ? String(s) : null;
  }
  const t = e.indexOf("จุด");
  if (t >= 0) {
    const s = ub(e.slice(0, t)),
      o = e.slice(t + 3),
      c = [];
    let u = 0;
    for (; u < o.length;) {
      const h = VT.find(([f, m]) => typeof m == "number" && o.startsWith(f, u));
      if (!h) return null;
      (c.push(String(h[1])), (u += h[0].length));
    }
    return s !== null && c.length ? String(+(s + "." + c.join(""))) : null;
  }
  const i = ub(e);
  return i === null ? null : String(i);
}
function go(n) {
  return d4(n).length;
}
const m4 = [
  { original: "TikTok Shop", aliases: ["ติ๊กต็อกช็อป", "ติ๊กตอกช็อป"] },
  { original: "AI", aliases: ["เอไอ"] },
  { original: "FPS", aliases: ["เอฟพีเอส"] },
  { original: "Roblox", aliases: ["โรบล็อกซ์", "โรบล็อก"] },
  { original: "Cyborg", aliases: ["ไซบอร์ก"] },
  { original: "Blox Fruits", aliases: ["บล็อกฟรุต", "บล็อกฟรุตส์"] },
  { original: "V4", aliases: ["วีสี่", "วีโฟร์"] },
  { original: "T10 + 7", aliases: ["ทีสิบ+เจ็ด", "เทียสิบ+เจ็ด", "ทีสิบ+7", "ทีสิบบวกเจ็ด", "เทียสิบบวกเจ็ด"] },
];
function Vu(n) {
  const e = Ur(n),
    t = m4.find((i) => Ur(i.original) === e || i.aliases.some((s) => Ur(s) === e));
  return t ? [t.original, ...t.aliases].filter((i) => Ur(i) !== e) : [];
}
const p4 = [
  /TikTok\s+Shop/giu,
  /Blox\s+Fruits/giu,
  /Roblox/giu,
  /Cyborg/giu,
  /T\d+\s*\+\s*\d+/giu,
  /V\d+/giu,
  /(?:฿\s*)?\d[\d,]*(?:\.\d+)?\s*(?:บาท|THB)/giu,
  /\d[\d,]*(?:\.\d+)?\s*(?:FPS|Hz|GB|MB|ml|kg|cm)\b/giu,
  /\d[\d,]*(?:\.\d+)?p\b/giu,
  /\d[\d,]*(?:\.\d+)?\s*%/giu,
  /ซื้อ\s*1\s*แถม\s*1/giu,
];
function db(n, e) {
  const t = Intl.Segmenter;
  if (t)
    try {
      return Array.from(new t("th", { granularity: "word" }).segment(n))
        .filter((s) => s.isWordLike === !0 && /[\p{L}\p{N}]/u.test(s.segment))
        .map((s, o) => ({
          id: `s-${e + s.index}-${o}`,
          original: s.segment,
          normalized: Ur(s.segment),
          sourceStart: e + s.index,
          sourceEnd: e + s.index + s.segment.length,
          protected: !1,
          alternatives: Vu(s.segment),
          numericValue: Ji(s.segment),
        }));
    } catch {}
  const i = [];
  for (const s of n.matchAll(/[\p{L}\p{M}\p{N}]+(?:[+\-.%][\p{L}\p{M}\p{N}]+)*/gu)) {
    const o = s.index ?? 0;
    i.push({
      id: `s-${e + o}-${i.length}`,
      original: s[0],
      normalized: Ur(s[0]),
      sourceStart: e + o,
      sourceEnd: e + o + s[0].length,
      protected: !1,
      alternatives: Vu(s[0]),
      numericValue: Ji(s[0]),
    });
  }
  return i;
}
function Hu(n, e = !0) {
  const t = [];
  if (e)
    for (const u of p4) {
      u.lastIndex = 0;
      for (const h of n.matchAll(u)) {
        const f = h.index ?? 0;
        t.push({ start: f, end: f + h[0].length, value: h[0] });
      }
    }
  t.sort((u, h) => u.start - h.start || h.end - u.end);
  const i = [];
  let s = -1;
  for (const u of t) u.start < s || (i.push(u), (s = u.end));
  const o = [];
  let c = 0;
  for (const u of i)
    (u.start > c && o.push(...db(n.slice(c, u.start), c)),
      o.push({
        id: `s-${u.start}-protected`,
        original: u.value,
        normalized: Ur(u.value),
        sourceStart: u.start,
        sourceEnd: u.end,
        protected: !0,
        alternatives: Vu(u.value),
        numericValue: Ji(u.value),
      }),
      (c = u.end));
  return (c < n.length && o.push(...db(n.slice(c), c)), o.sort((u, h) => u.sourceStart - h.sourceStart));
}
function g4(n) {
  const e = Intl.Segmenter;
  if (e)
    try {
      return Array.from(new e("th", { granularity: "word" }).segment(n)).filter(
        (t) => t.isWordLike === !0 && /[\p{L}\p{N}]/u.test(t.segment),
      );
    } catch {}
  return Array.from(n.matchAll(/[\p{L}\p{M}\p{N}]+(?:[+\-.%][\p{L}\p{M}\p{N}]+)*/gu)).map((t) => ({
    segment: t[0],
    index: t.index ?? 0,
    isWordLike: !0,
  }));
}
function y4(n) {
  const e = [];
  for (const [t, i] of n.entries())
    if (!(!Number.isFinite(i.start) || !Number.isFinite(i.end) || i.start < 0 || i.end <= i.start))
      for (const [s, o] of g4(i.text).entries())
        e.push({
          id: `${i.id ?? i.source}-${t}-${s}`,
          text: o.segment,
          normalized: Ur(o.segment),
          start: i.start,
          end: i.end,
          source: i.source,
          ...(i.source === "asr-segment" ? { segmentId: i.id ?? `seg-${t}` } : {}),
        });
  return e;
}
function bc(n) {
  return n.reduce((e, t) => (e ? (/[A-Za-z0-9]$/u.test(e) && /^[A-Za-z0-9]/u.test(t) ? e + " " + t : e + t) : t), "");
}
function hb(n) {
  return [n, ...Vu(n)].map(Ur).filter(Boolean);
}
function k4(n, e) {
  const t = Array.from(n),
    i = Array.from(e);
  if (!t.length || !i.length) return 0;
  let s = Array.from({ length: i.length + 1 }, (o, c) => c);
  for (let o = 1; o <= t.length; o++) {
    const c = new Array(i.length + 1);
    c[0] = o;
    for (let u = 1; u <= i.length; u++) c[u] = Math.min(c[u - 1] + 1, s[u] + 1, s[u - 1] + (t[o - 1] === i[u - 1] ? 0 : 1));
    s = c;
  }
  return 1 - s[i.length] / Math.max(t.length, i.length);
}
function fb(n, e) {
  const t = Ji(n),
    i = Ji(e);
  if (t !== null && i !== null)
    return t !== i
      ? { similarity: 0, status: "unmatched", mismatch: !0 }
      : { similarity: 1, status: Ur(n) === Ur(e) ? "exact" : "phonetic", mismatch: !1 };
  let s = 0,
    o = !1;
  for (const u of hb(n)) for (const h of hb(e)) (u === h && (o = !0), (s = Math.max(s, k4(u, h))));
  if (o) return { similarity: 1, status: Ur(n) === Ur(e) ? "exact" : "phonetic", mismatch: !1 };
  const c = Math.min(go(n), go(e)) <= 2;
  return s >= (c ? 0.82 : 0.68)
    ? { similarity: s, status: "approximate", mismatch: !1 }
    : { similarity: s, status: "unmatched", mismatch: !1 };
}
const mb = -1,
  pb = -2,
  gb = 3,
  w4 = 15e5;
function b4(n, e, t) {
  const i = n.length,
    s = e.length;
  if (i * s > w4) throw new Error("บทพูดยาวเกินขอบเขตการจับคู่ในครั้งเดียว กรุณาแบ่งบทเป็นส่วนย่อย");
  const o = Array.from({ length: i + 1 }, () => new Float64Array(s + 1).fill(1 / 0)),
    c = Array.from({ length: i + 1 }, () => new Int8Array(s + 1));
  o[0][0] = 0;
  for (let w = 0; w <= i; w++) {
    if (t?.aborted) return { groups: [], unmatchedScriptIndexes: [], unmatchedAsrIndexes: [], numericMismatchPairs: [], cancelled: !0 };
    for (let v = 0; v <= s; v++) {
      const S = o[w][v];
      if (Number.isFinite(S)) {
        (w < i && S + 0.86 < o[w + 1][v] && ((o[w + 1][v] = S + 0.86), (c[w + 1][v] = mb)),
          v < s && S + 0.72 < o[w][v + 1] && ((o[w][v + 1] = S + 0.72), (c[w][v + 1] = pb)));
        for (let C = 1; C <= gb && w + C <= i; C++)
          for (let M = 1; M <= gb && v + M <= s; M++) {
            const x = fb(bc(n.slice(w, w + C).map((_) => _.original)), bc(e.slice(v, v + M).map((_) => _.text)));
            if (x.mismatch || x.similarity < 0.62) continue;
            const P = S + (1 - x.similarity) * 0.7 + (C + M - 2) * 0.035 - (x.status === "exact" || x.status === "phonetic" ? 0.08 : 0);
            P < o[w + C][v + M] && ((o[w + C][v + M] = P), (c[w + C][v + M] = C * 4 + M));
          }
      }
    }
  }
  const u = [],
    h = [],
    f = [];
  let m = i,
    g = s;
  for (; m > 0 || g > 0;) {
    const w = c[m][g];
    if (w > 0) {
      const v = Math.floor(w / 4),
        S = w % 4;
      if (!v || !S) break;
      const C = Array.from({ length: v }, (P, _) => m - v + _),
        M = Array.from({ length: S }, (P, _) => g - S + _),
        x = fb(bc(C.map((P) => n[P].original)), bc(M.map((P) => e[P].text)));
      (u.push({ scriptIndexes: C, asrIndexes: M, similarity: x.similarity, status: x.status }), (m -= v), (g -= S));
    } else if (w === mb && m > 0) h.push(--m);
    else if (w === pb && g > 0) f.push(--g);
    else if (m > 0 && g === 0) h.push(--m);
    else if (g > 0 && m === 0) f.push(--g);
    else break;
  }
  (u.reverse(), h.reverse(), f.reverse());
  const k = n.map((w, v) => ({ t: w, k: v, v: Ji(w.original) })).filter((w) => w.v !== null && h.includes(w.k)),
    b = [];
  for (const w of k)
    for (const v of f) {
      for (let S = 1; S <= 4 && v + S <= e.length; S++) {
        const C = Array.from({ length: S }, (P, _) => v + _);
        if (!C.every((P) => f.includes(P))) continue;
        const M = bc(C.map((P) => e[P].text)),
          x = Ji(M);
        if (x !== null && x !== w.v) {
          b.push({ scriptText: w.t.original, transcriptText: M });
          break;
        }
      }
      if (b.some((S) => S.scriptText === w.t.original)) break;
    }
  return { groups: u, unmatchedScriptIndexes: h, unmatchedAsrIndexes: f, numericMismatchPairs: b, cancelled: !1 };
}
function Tu(n, e, t) {
  return Number.isFinite(n) && Number.isFinite(e) && Number.isFinite(t) && t > 0 && n >= 0 && e > n && n < t + 0.02 && e <= t + 0.1;
}
function yb(n, e, t) {
  const i = n.map((c) => Math.max(1, Array.from(c.normalized).length)),
    s = i.reduce((c, u) => c + u, 0);
  if (!s || t <= e) return [];
  let o = 0;
  return i.map((c, u) => {
    const h = e + ((t - e) * o) / s;
    return ((o += c), { start: h, end: u === i.length - 1 ? t : e + ((t - e) * o) / s });
  });
}
function kb(n, e, t) {
  return {
    originalScript: n,
    actualTranscript: e,
    alignedTokens: [],
    matchedTokenCount: 0,
    unmatchedTokenCount: t,
    estimatedTokenCount: 0,
    timingCount: 0,
    coverage: 0,
    timingCoverage: 0,
    estimatedRatio: 0,
    warnings: ["ไม่มี Timestamp Evidence ที่เชื่อถือได้"],
    numericMismatches: [],
    unmatchedTranscript: [],
    timingMode: "unavailable",
  };
}
function v4(n) {
  return n.includes("approximate")
    ? "approximate"
    : n.includes("phonetic")
      ? "phonetic"
      : n.includes("normalized")
        ? "normalized"
        : "exact";
}
function T4(n) {
  const e = Hu(n.originalScript),
    t = n.words.filter((v) => Tu(v.start, v.end, n.duration)),
    i = n.segments.filter((v) => Tu(v.start, v.end, n.duration)),
    s = t.length > 0,
    o = y4(s ? t : i);
  if (!o.length) return kb(n.originalScript, n.transcript, e.length);
  const c = b4(e, o, n.signal);
  if (c.cancelled) return kb(n.originalScript, n.transcript, e.length);
  const u = new Map(),
    h = new Map();
  for (const v of c.groups) {
    const S = v.scriptIndexes.map((A) => e[A]),
      C = v.asrIndexes.map((A) => o[A]);
    if (C.some((A) => A.source === "asr-segment")) {
      for (const A of v.asrIndexes) {
        const B = o[A];
        if (B.source !== "asr-segment" || !B.segmentId) continue;
        const O = h.get(B.segmentId) ?? { scriptIndexes: new Set(), asrIndexes: new Set(), statuses: [] };
        (v.scriptIndexes.forEach((j) => O.scriptIndexes.add(j)), O.asrIndexes.add(A), O.statuses.push(v.status), h.set(B.segmentId, O));
      }
      continue;
    }
    const M = Math.min(...C.map((A) => A.start)),
      x = Math.max(...C.map((A) => A.end)),
      P = S.length > 1,
      _ = P ? yb(S, M, x) : [];
    S.forEach((A, B) => {
      const O = _[B]?.start ?? M,
        j = _[B]?.end ?? x,
        R = Tu(O, j, n.duration);
      u.set(v.scriptIndexes[B], {
        scriptTokenId: A.id,
        original: A.original,
        sourceStart: A.sourceStart,
        sourceEnd: A.sourceEnd,
        asrTokenIds: C.map((V) => V.id),
        start: R ? O : null,
        end: R ? j : null,
        timingSource: R ? (P ? "anchor-interpolated" : "asr-word") : "unresolved",
        matchStatus: v.status,
        similarity: v.similarity,
        estimated: P,
        needsReview: P || v.status === "approximate",
      });
    });
  }
  for (const v of h.values()) {
    const S = [...v.scriptIndexes].sort((H, ae) => H - ae),
      C = [...v.asrIndexes].sort((H, ae) => H - ae);
    if (!S.length || !C.length) continue;
    const M = C.map((H) => o[H]),
      x = new Set(M.map((H) => H.segmentId).filter(Boolean)),
      P = o.filter((H) => H.source === "asr-segment" && H.segmentId && x.has(H.segmentId)),
      _ = Math.min(...P.map((H) => H.start)),
      A = Math.max(...P.map((H) => H.end)),
      B = S.map((H) => e[H]),
      O = P.length > M.length,
      j = B.length > 1 || O,
      R = j ? yb(B, _, A) : [],
      V = v4(v.statuses);
    B.forEach((H, ae) => {
      const re = R[ae]?.start ?? _,
        pe = R[ae]?.end ?? A,
        W = Tu(re, pe, n.duration);
      u.set(S[ae], {
        scriptTokenId: H.id,
        original: H.original,
        sourceStart: H.sourceStart,
        sourceEnd: H.sourceEnd,
        asrTokenIds: P.map((ne) => ne.id),
        start: W ? re : null,
        end: W ? pe : null,
        timingSource: W ? (j ? "segment-estimated" : "asr-segment") : "unresolved",
        matchStatus: V,
        similarity: v.statuses.includes("exact") ? 1 : 0.9,
        estimated: j,
        needsReview: j || V === "approximate",
      });
    });
  }
  const f = e.map(
      (v, S) =>
        u.get(S) ?? {
          scriptTokenId: v.id,
          original: v.original,
          sourceStart: v.sourceStart,
          sourceEnd: v.sourceEnd,
          asrTokenIds: [],
          start: null,
          end: null,
          timingSource: "unresolved",
          matchStatus: "unmatched",
          similarity: 0,
          estimated: !1,
          needsReview: !0,
        },
    ),
    m = f.filter((v) => v.matchStatus !== "unmatched").length,
    g = f.filter((v) => v.start !== null && v.end !== null).length,
    k = f.filter((v) => v.estimated).length,
    b = f.length,
    w = [];
  return (
    b - m && w.push(`มีข้อความ ${b - m} ส่วนที่ไม่พบในเสียงพากย์`),
    c.unmatchedAsrIndexes.length && w.push(`เสียงมีข้อความเพิ่ม ${c.unmatchedAsrIndexes.length} ส่วนที่ไม่มีในบทต้นฉบับ`),
    c.numericMismatchPairs.length && w.push("พบตัวเลขหรือราคาที่อาจไม่ตรงกับเสียงพากย์"),
    k && w.push(`มีเวลาโดยประมาณ ${k} ส่วนจากขอบเขตเสียง`),
    g < b && w.push("บางข้อความยังไม่มี Timing Evidence ที่เชื่อถือได้"),
    {
      originalScript: n.originalScript,
      actualTranscript: n.transcript,
      alignedTokens: f,
      matchedTokenCount: m,
      unmatchedTokenCount: b - m,
      estimatedTokenCount: k,
      timingCount: g,
      coverage: b ? m / b : 0,
      timingCoverage: b ? g / b : 0,
      estimatedRatio: b ? k / b : 0,
      warnings: w,
      numericMismatches: c.numericMismatchPairs,
      unmatchedTranscript: c.unmatchedAsrIndexes.map((v) => o[v]?.text).filter(Boolean),
      timingMode: s ? "word" : "segment",
    }
  );
}
const wb = {
  tiktok: {
    preset: "tiktok",
    targetMinWords: 1,
    targetMaxWords: 3,
    maxGraphemes: 16,
    minDuration: 0.28,
    maxDuration: 1.5,
    maxLines: 1,
    pauseThreshold: 0.32,
    respectSpeechPauses: !0,
    preserveProtectedPhrases: !0,
    maxWidth: 864,
  },
  natural: {
    preset: "natural",
    targetMinWords: 2,
    targetMaxWords: 7,
    maxGraphemes: 32,
    minDuration: 0.6,
    maxDuration: 2.8,
    maxLines: 2,
    pauseThreshold: 0.45,
    respectSpeechPauses: !0,
    preserveProtectedPhrases: !0,
    maxWidth: 864,
  },
};
function bb(n) {
  return n === "custom" ? { ...wb.tiktok, preset: "custom" } : { ...wb[n] };
}
function S4() {
  return globalThis.crypto?.randomUUID?.() ?? `caption-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}
function x4(n) {
  return n.some((e) => e.timingSource === "segment-estimated")
    ? "segment-estimated"
    : n.some((e) => e.timingSource === "anchor-interpolated")
      ? "anchor-interpolated"
      : (n[0]?.timingSource ?? "unresolved");
}
function C4(n, e, t, i = !1) {
  const s = [];
  let o = [];
  const c = () => {
    if (!o.length) return;
    const u = o[0],
      h = o[o.length - 1],
      f = n.originalScript.slice(u.sourceStart, h.sourceEnd),
      m = Math.min(...o.map((k) => k.start ?? 0)),
      g = Math.max(...o.map((k) => k.end ?? 0));
    (f.trim() &&
      g > m &&
      s.push({
        id: S4(),
        text: f,
        start: m,
        end: g,
        estimated: o.some((k) => k.estimated),
        timingSource: x4(o),
        scriptTokenIds: o.map((k) => k.scriptTokenId),
        asrTokenIds: [...new Set(o.flatMap((k) => k.asrTokenIds))],
        needsReview: o.some((k) => k.needsReview),
        manuallyEdited: !1,
      }),
      (o = []));
  };
  for (const u of n.alignedTokens) {
    if (
      !(u.start !== null && u.end !== null && Number.isFinite(u.start) && Number.isFinite(u.end) && u.start >= 0 && u.end > u.start) ||
      u.timingSource === "unresolved" ||
      (u.matchStatus === "unmatched" && !(i && u.estimated))
    ) {
      c();
      continue;
    }
    const h = [...o, u],
      f = o[0] ?? u,
      m = n.originalScript.slice(f.sourceStart, u.sourceEnd),
      g = o.length ? (u.start ?? 0) - (o[o.length - 1].end ?? 0) : 0,
      k = go(m),
      b = h.length > e.targetMaxWords || go(m) > e.maxGraphemes,
      w = k > e.maxWidth,
      v = (u.end ?? 0) - (f.start ?? 0) > e.maxDuration,
      S = e.respectSpeechPauses && o.length > 0 && g > e.pauseThreshold;
    (o.length && (b || w || v || S) && c(), o.push(u));
  }
  return (c(), s);
}
function E4(n, e) {
  if (n.some((t) => t.start !== null))
    for (let t = 0; t < n.length;) {
      if (n[t].start !== null) {
        t++;
        continue;
      }
      const i = t;
      for (; t < n.length && n[t].start === null;) t++;
      const s = n[i - 1]?.end ?? 0,
        o = n[t]?.start ?? e,
        c = n.slice(i, t),
        u = c.map((g) => Math.max(0.18, go(g.original) * 0.065)),
        h = u.reduce((g, k) => g + k, 0),
        f = Math.min(2.5, (o - s) / h);
      if (f < 0.5) continue;
      let m = i ? s : o - f * h;
      c.forEach((g, k) => {
        ((g.start = m),
          (m += u[k] * f),
          (g.end = Math.min(o, m)),
          (g.estimated = g.needsReview = !0),
          (g.timingSource = "anchor-interpolated"));
      });
    }
}
function P4(n, e, t, i, s = !1) {
  const o = e.words.length ? e.words : e.segments,
    c = T4({
      originalScript: n,
      transcript: e.text,
      duration: t,
      words: e.words.map((k, b) => ({ ...k, id: `w${b}`, source: "asr-word" })),
      segments: e.segments.map((k, b) => ({ ...k, id: `s${b}`, source: "asr-segment" })),
    }),
    u = c.alignedTokens;
  for (let k = 0; k < u.length; k++) {
    const b = u[k];
    if (b.start === null || b.end === null) continue;
    let w = k;
    for (; u[w + 1]?.start === b.start && u[w + 1]?.end === b.end;) w++;
    const v = w - k + 1,
      S = Math.min(t, b.end),
      C = b.start,
      M = b.asrTokenIds.some((x) => {
        const P = o[Number(x.split("-")[1])];
        return P && (P.estimated || Hu(P.text, !1).length > 1);
      });
    for (let x = 0; x < v; x++) {
      const P = u[k + x];
      ((P.start = C + ((S - C) * x) / v),
        (P.end = C + ((S - C) * (x + 1)) / v),
        (v > 1 || M || !e.words.length) &&
          ((P.estimated = P.needsReview = !0), (P.timingSource = e.words.length ? "anchor-interpolated" : "segment-estimated")));
    }
    k = w;
  }
  s && E4(u, t);
  const h = C4(c, i, void 0, s),
    f = h
      .map((k, b) => {
        const w = u.filter((x) => k.scriptTokenIds.includes(x.scriptTokenId)),
          v = w.filter((x) => x.estimated).length,
          S = Math.min(t, h[b + 1]?.start ?? t),
          C = Math.min(S, k.start + i.maxDuration, Math.max(k.end, k.start + i.minDuration)),
          M = Math.abs(C - k.end) > 0.001;
        return {
          text: k.text,
          start: k.start,
          end: C,
          kind: v === w.length ? "ประมาณ" : v || M ? "ผสม" : "เสียง",
          review: k.needsReview || M || C - k.start < i.minDuration - 0.001 || go(k.text) > i.maxGraphemes,
        };
      })
      .filter((k) => k.end > k.start),
    m = Hu(n).length,
    g = u.filter((k) => k.start !== null).length;
  return {
    cues: f,
    stats: {
      total: m,
      matched: c.matchedTokenCount,
      timed: g,
      direct: u.filter((k) => k.start !== null && !k.estimated).length,
      items: o.length,
      mode: c.timingMode,
      transcript: e.text,
      missing: u.length
        ? u
            .filter((k) => k.start === null)
            .map((k) => k.original)
            .join(" ")
        : n,
    },
  };
}
async function I4(n, e, t) {
  t("กำลังเตรียมเสียง…");
  const i = new AudioContext();
  let s;
  try {
    s = await i.decodeAudioData(await (await fetch(n, { signal: e })).arrayBuffer());
  } finally {
    await i.close();
  }
  const o = new OfflineAudioContext(1, Math.ceil(s.duration * 16e3), 16e3),
    c = o.createBufferSource();
  ((c.buffer = s), c.connect(o.destination), c.start());
  const u = (await o.startRendering()).getChannelData(0);
  return (
    e.throwIfAborted(),
    new Promise((h, f) => {
      const m = new u4(),
        g = () => {
          (m.terminate(), e.removeEventListener("abort", k));
        },
        k = () => {
          (g(), f(Error("ยกเลิกแล้ว")));
        };
      (e.addEventListener("abort", k),
        (m.onerror = (b) => {
          (g(), f(Error(b.message || "เปิด AI Worker ไม่สำเร็จ")));
        }),
        (m.onmessage = ({ data: b }) => {
          (b.type === "prepared" && m.postMessage({ type: "transcribe", audio: u }, [u.buffer]),
            b.type === "status" && t(b.message),
            b.type === "model-progress" && b.progress && t("ดาวน์โหลดโมเดล " + Math.round(b.progress) + "%"),
            (b.type === "transcribed" || b.type === "segment-transcribed") && (g(), h(b)),
            (b.type === "error" || b.type === "partial-transcript") && (g(), f(Error(b.message || "ยังไม่ตรงเสียง • ไม่พบเวลาที่เชื่อถือได้"))));
        }),
        m.postMessage({ type: "prepare" }));
    })
  );
}
function qi(n, e = !1) {
  return `${String(Math.floor(n / 60)).padStart(2, "0")}:${String(Math.floor(n % 60)).padStart(2, "0")}${e ? "." + String(Math.floor((n * 100) % 100)).padStart(2, "0") : ""}`;
}
export { Oe, $3, AT, Am, Bm, Ec, G3, Gv, H3, J3, K3, LT, Mm, Q3, UT, X3, Xv, Y3, Z3, _u, a4, bT, bp, c4, cb, dT, e4, i4, kT, kp, l4, lT, ld, n4, o4, ob, r4, s4, sT, sb, t4, tT, ud, wp, yp, Hu, I4, P4, bb, qi, go };
