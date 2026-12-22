// @ts-nocheck
import serumV from "../assets/serum.mp4";
import serumT from "../assets/serum.jpg";
import detailV from "../assets/detail.mp4";
import detailT from "../assets/detail.jpg";
import skinV from "../assets/skin.mp4";
import skinT from "../assets/skin.jpg";
import glowA from "../assets/Glow.mp3";
import { newId } from "./engine.js";

const SAMPLE_SRC = {
  serum: { url: serumV, thumb: serumT },
  detail: { url: detailV, thumb: detailT },
  skin: { url: skinV, thumb: skinT },
  glow: { url: glowA },
};
export const sampleSrc = (sk) => SAMPLE_SRC[sk];

export const makeSamples = () => {
  const names = ["Glow Serum", "Texture", "Skin Care"];
  const clips = ["serum", "detail", "skin"].map((sk, i) => ({
    id: newId(),
    sk,
    name: names[i] + ".mp4",
    url: SAMPLE_SRC[sk].url,
    thumb: SAMPLE_SRC[sk].thumb,
    offset: 0,
    length: 5,
    srcLen: 5,
    speed: 1,
    keepPitch: true,
    silent: true,
    sample: true,
  }));
  const music = { id: newId(), sk: "glow", name: "Glow.mp3", url: SAMPLE_SRC.glow.url, offset: 0, length: 15, srcLen: 15, start: 0, speed: 1, keepPitch: true, sample: true };
  return { clips, music };
};

export const makeProject = () => {
  const { clips, music } = makeSamples();
  return {
    clips,
    audios: [music],
    cues: ["ใครอยากมี", "ผิวฉ่ำโกลว์ ✨", "ต้องลองตัวนี้เลย", "โกลว์เซรั่ม", "เนื้อบางเบา", "ซึมไวมาก", "ไม่เหนียวผิว", "ผิวดูสดใส", "พิกัดอยู่ที่", "ตะกร้าเลยนะ"].map(
      (n, e) => ({ text: n, start: e * 1.5, end: e * 1.5 + 1.5, kind: "ตัวอย่าง" }),
    ),
    color: "#ffdf28",
    y: 72,
    size: 117,
    style: 0,
    muted: !1,
    hidden: !1,
    filter: "none",
    sticker: "",
  };
};
