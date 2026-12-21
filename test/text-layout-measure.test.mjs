// ADR-0028 案 C: 非編集時テキスト表示の共有採寸 measureOverlayTextLayout
//
// viewer の「1 行 = 1 span」絶対配置が使う行分割・行位置 (canonical pt) の
// 数式を stub ctx で固定する。実フォント採寸は DOM が要るのでここでは
// 「wrap / align / baseline / 回転 natural frame / 空行スキップ」の構造を
// 検証する (exporter の drawOverlay / vector ops と同一数式であることが
// 契約 — exporter.js 側のコメント参照)。
//
// stub の規約: 文字幅 = フォント px × 0.5 / 一定、baseline offset
// (textBaseline top→alphabetic の actualBoundingBoxAscent 差) = フォント px × 0.6。
// EXPORT_ZOOM = 12.5 なので canonical pt に直すと 1 文字 = fontSize×0.5 pt、
// baseOff = fontSize×0.6 pt。

import { test } from "node:test";
import assert from "node:assert/strict";
import {
  measureOverlayTextLayout, measuredLineScaleX, fitTextOverlayBoxToLayout,
  refitTextOverlayBoxForStyle, EXPORT_ZOOM,
} from "../src/renderer/exporter.js";

function stubCtx() {
  return {
    font: "",
    textBaseline: "alphabetic",
    measureText(s) {
      const px = parseFloat(this.font); // "150px ..." → 150
      return {
        width: [...s].length * px * 0.5,
        actualBoundingBoxAscent: this.textBaseline === "top" ? 0 : px * 0.6,
      };
    },
  };
}

const approx = (a, b, eps = 1e-9) =>
  assert.ok(Math.abs(a - b) < eps, `${a} !≈ ${b}`);

test("text overlay: wrap 幅は canonical w × EXPORT_ZOOM、行位置は i×lineHeight+baseOff", () => {
  // fontSize 12 → 1 文字 6pt。w=30pt → 5 文字/行。
  const ov = {
    type: "text",
    x: 10, y: 20, w: 30, h: 24,
    properties: { text: "aaaaaa", fontSize: 12 },
  };
  const r = measureOverlayTextLayout(ov, stubCtx());
  assert.equal(r.rot, 0);
  assert.equal(r.naturalW, 30);
  assert.equal(r.naturalH, 24);
  assert.deepEqual(r.lines.map((l) => l.text), ["aaaaa", "a"]);
  // baseOff = 12×0.6 = 7.2pt、lineHeight = fontSize×1 = 12pt
  approx(r.lines[0].x, 0);
  approx(r.lines[0].baseline, 7.2);
  approx(r.lines[1].baseline, 12 + 7.2);
  assert.equal(EXPORT_ZOOM, 900 / 72);
});

test("text overlay: 空行は含めないが後続行の絶対位置はずれない", () => {
  const ov = {
    type: "text",
    x: 0, y: 0, w: 100, h: 40,
    properties: { text: "A\n\nB", fontSize: 10, lineHeight: 1.5 },
  };
  const r = measureOverlayTextLayout(ov, stubCtx());
  assert.deepEqual(r.lines.map((l) => l.text), ["A", "B"]);
  // lineHeight = 10×1.5 = 15、baseOff = 10×0.6 = 6
  approx(r.lines[0].baseline, 6);
  approx(r.lines[1].baseline, 2 * 15 + 6); // 空行 (i=1) の分を飛ばした絶対位置
});

test("text overlay 90°: natural frame は w/h スワップ、wrap は回転前幅", () => {
  // fontSize 10 → 1 文字 5pt。naturalW = h = 40pt → 8 文字/行。
  const ov = {
    type: "text",
    x: 0, y: 0, w: 20, h: 40,
    properties: { text: "ccccccccc", fontSize: 10, rotation: 90 },
  };
  const r = measureOverlayTextLayout(ov, stubCtx());
  assert.equal(r.rot, 90);
  assert.equal(r.naturalW, 40);
  assert.equal(r.naturalH, 20);
  assert.deepEqual(r.lines.map((l) => l.text), ["cccccccc", "c"]);
});

test("form_field(text): padX=1pt / alignH / alignV middle の per-line 解決", () => {
  // fontSize 12 → 1 文字 6pt。"abc" は 18pt 幅の 1 行。
  const base = {
    type: "form_field",
    x: 0, y: 0, w: 100, h: 30,
    properties: { fieldKind: "text", value: "abc", fontSize: 12 },
  };
  const mk = (alignH) => measureOverlayTextLayout(
    { ...base, properties: { ...base.properties, alignH } }, stubCtx(),
  );
  const left = mk("left");
  const center = mk("center");
  const right = mk("right");
  assert.equal(left.lines.length, 1);
  // lineHeight = 12×1.2 = 14.4、middle: baseY = (30−14.4)/2 = 7.8、baseOff = 7.2
  approx(left.lines[0].baseline, 7.8 + 7.2);
  approx(left.lines[0].x, 1); // padX
  approx(center.lines[0].x, (100 - 18) / 2);
  approx(right.lines[0].x, 100 - 1 - 18);
});

test("form_field(text): alignV top / bottom と複数行", () => {
  // w=14pt (innerW=12pt) → 2 文字/行。"abcd" → ab / cd。
  const ov = {
    type: "form_field",
    x: 0, y: 0, w: 14, h: 60,
    properties: { fieldKind: "text", value: "abcd", fontSize: 12, alignV: "top" },
  };
  const top = measureOverlayTextLayout(ov, stubCtx());
  assert.deepEqual(top.lines.map((l) => l.text), ["ab", "cd"]);
  approx(top.lines[0].baseline, 7.2); // baseY=0
  approx(top.lines[1].baseline, 14.4 + 7.2);
  const bottom = measureOverlayTextLayout(
    { ...ov, properties: { ...ov.properties, alignV: "bottom" } }, stubCtx(),
  );
  // baseY = h − totalH = 60 − 28.8 = 31.2
  approx(bottom.lines[0].baseline, 31.2 + 7.2);
});

test("対象外 overlay は null (stamp / callout / check / 空値)", () => {
  const ctx = stubCtx();
  assert.equal(measureOverlayTextLayout({ type: "stamp", properties: { text: "印" } }, ctx), null);
  assert.equal(
    measureOverlayTextLayout(
      { type: "rect", properties: { kind: "callout", text: "x" } }, ctx,
    ),
    null,
  );
  assert.equal(
    measureOverlayTextLayout(
      { type: "form_field", properties: { fieldKind: "check", value: "on" } }, ctx,
    ),
    null,
  );
  const empty = measureOverlayTextLayout(
    { type: "form_field", x: 0, y: 0, w: 10, h: 10, properties: { fieldKind: "text", value: "" } },
    ctx,
  );
  assert.deepEqual(empty.lines, []);
});

test("行ごとの採寸幅 width (canonical pt) を返す — text / form_field とも", () => {
  // fontSize 8 → 1 文字 4pt。w=20pt → 5 文字/行。
  const t = measureOverlayTextLayout({
    type: "text", x: 0, y: 0, w: 20, h: 16,
    properties: { text: "aaaaaaa", fontSize: 8 },
  }, stubCtx());
  assert.deepEqual(t.lines.map((l) => l.text), ["aaaaa", "aa"]);
  approx(t.lines[0].width, 20);
  approx(t.lines[1].width, 8);
  const f = measureOverlayTextLayout({
    type: "form_field", x: 0, y: 0, w: 100, h: 30,
    properties: { fieldKind: "text", value: "abc", fontSize: 12 },
  }, stubCtx());
  approx(f.lines[0].width, 18);
});

test("measuredLineScaleX: 採寸より広く組まれた行だけ縮める (狭い・誤差内・不正値は 1)", () => {
  approx(measuredLineScaleX(100, 104), 100 / 104); // 8pt で 4% 太った行
  assert.equal(measuredLineScaleX(100, 100), 1);
  assert.equal(measuredLineScaleX(100, 100.4), 1); // 許容差内は触らない
  assert.equal(measuredLineScaleX(100, 96), 1);    // 狭い行は見切れないので触らない
  assert.equal(measuredLineScaleX(100, NaN), 1);   // 未接続で実測不能
  assert.equal(measuredLineScaleX(0, 50), 1);
  assert.equal(measuredLineScaleX(100, 0), 1);
});

// ---- 編集確定時の枠フィット (改行入りテキストの見切れ対策) ----
// stub: 1 文字 = fontSize×0.5 pt。fontSize 10.5 → 5.25pt/字。

test("fitTextOverlayBoxToLayout: 編集枠が最長行の採寸幅より僅かに狭いと幅を広げ、行が落ちない", () => {
  // 最長行 36 字 = 189pt。編集枠は offsetWidth の整数 px 丸めで 188pt に
  // なったケース (Electron 合成再現: MS 明朝 10.5pt / zoom 0.75)。
  const text = `${"あ".repeat(36)}\n${"い".repeat(10)}\nう`;
  const props = { text, fontSize: 10.5 };
  // 修正前の保存値 (188×32) では 4 行に折り返して最終行が枠外へ落ちる。
  const before = measureOverlayTextLayout(
    { type: "text", x: 0, y: 0, w: 188, h: 32, properties: props }, stubCtx(),
  );
  assert.equal(before.lines.length, 4);
  const fit = fitTextOverlayBoxToLayout(props, 188, 32, Infinity, stubCtx());
  assert.deepEqual(fit, { w: 189, h: 32 });
  const after = measureOverlayTextLayout(
    { type: "text", x: 0, y: 0, w: fit.w, h: fit.h, properties: props }, stubCtx(),
  );
  assert.equal(after.lines.length, 3);
});

test("fitTextOverlayBoxToLayout: 足りている枠は 1pt も変えない (手で広げた枠も縮めない)", () => {
  const props = { text: "あいう\nえお", fontSize: 12 };
  assert.deepEqual(
    fitTextOverlayBoxToLayout(props, 300, 80, Infinity, stubCtx()),
    { w: 300, h: 80 },
  );
  assert.deepEqual(
    fitTextOverlayBoxToLayout(props, 40, 24, Infinity, stubCtx()),
    { w: 40, h: 24 },
  );
});

test("fitTextOverlayBoxToLayout: 紙の右端 (maxW) で頭打ちの行は折り返し、その分だけ高さを広げる", () => {
  // 20 字 × 6pt = 120pt の行が maxW 100pt に収まらない → 幅 100 (16 字/行)
  // で 2 行 + 2 行目 = 計 3 行 → 高さ 36pt。
  const props = { text: `${"あ".repeat(20)}\nい`, fontSize: 12 };
  const fit = fitTextOverlayBoxToLayout(props, 90, 24, 100, stubCtx());
  assert.deepEqual(fit, { w: 100, h: 36 });
  const lay = measureOverlayTextLayout(
    { type: "text", x: 0, y: 0, w: fit.w, h: fit.h, properties: props }, stubCtx(),
  );
  assert.equal(lay.lines.length, 3);
  // 既に上限を超えている編集枠は維持 (縮めない)
  assert.equal(fitTextOverlayBoxToLayout(props, 110, 24, 100, stubCtx()).w, 110);
});

test("fitTextOverlayBoxToLayout: 行高は props.lineHeight を反映、末尾の空行も行数に数える", () => {
  const fit = fitTextOverlayBoxToLayout(
    { text: "A\n\nB\n", fontSize: 10, lineHeight: 1.5 }, 60, 10, Infinity, stubCtx(),
  );
  assert.deepEqual(fit, { w: 60, h: 60 }); // 4 行 × 15pt
});

// ---- 配置済みテキストの文字サイズを後から変えたときの枠追従 ----------------
// stub: 1 文字 = fontSize×0.5 pt、行高 = fontSize×1。

test("style refit: サイズを上げると枠が同じ比率で広がり、行分割が変わらない", () => {
  // 12pt・10 文字 = 60pt 幅・1 行 (h=15)。24pt にすると 120pt 必要。
  const prev = { text: "aaaaaaaaaa", fontSize: 12 };
  const next = { ...prev, fontSize: 24 };
  const r = refitTextOverlayBoxForStyle(prev, next, 60, 15, Infinity, stubCtx());
  assert.equal(r.w, 120);
  assert.equal(r.h, 30);
  const lay = measureOverlayTextLayout(
    { type: "text", x: 0, y: 0, w: r.w, h: r.h, properties: next }, stubCtx(),
  );
  assert.equal(lay.lines.length, 1);
});

test("style refit: 紙の右端で頭打ちになったら折り返した行数分だけ高さを広げる", () => {
  const prev = { text: "aaaaaaaaaa", fontSize: 12 };
  const next = { ...prev, fontSize: 24 };
  // maxW 80pt → 24pt では 6 文字/行 → 2 行 = 48pt
  const r = refitTextOverlayBoxForStyle(prev, next, 60, 15, 80, stubCtx());
  assert.equal(r.w, 80);
  assert.equal(r.h, 48);
});

test("style refit: サイズを下げると枠も縮むが、本文が見切れる大きさにはならない", () => {
  const prev = { text: "aaaaaaaaaa\nbb", fontSize: 24 };
  const next = { ...prev, fontSize: 12 };
  const r = refitTextOverlayBoxForStyle(prev, next, 120, 58, Infinity, stubCtx());
  assert.equal(r.w, 60);
  assert.equal(r.h, 29);
  assert.ok(r.h >= 2 * 12);
});

test("style refit: サイズが同じ (書体だけ変更) なら足りている枠は 1pt も変えない", () => {
  const p = { text: "aaaa", fontSize: 12 };
  const r = refitTextOverlayBoxForStyle(p, { ...p, fontId: "gothic" }, 200, 40, Infinity, stubCtx());
  assert.deepEqual(r, { w: 200, h: 40 });
});

test("style refit: 手で狭めて折り返させている枠は、幅を最長行まで広げ直さない", () => {
  // 12pt・10 文字 (60pt 必要) を 30pt 幅に狭めて 2 行にしている枠。
  const prev = { text: "aaaaaaaaaa", fontSize: 12 };
  const next = { ...prev, fontSize: 24 };
  const r = refitTextOverlayBoxForStyle(prev, next, 30, 24, Infinity, stubCtx());
  assert.equal(r.w, 60);   // 比率どおり (120 へは広げない)
  assert.equal(r.h, 48);   // 5 文字/行 × 2 行のまま
  // 書体だけ変更でも幅は据え置き
  const r2 = refitTextOverlayBoxForStyle(prev, { ...prev, fontId: "gothic" }, 30, 24, Infinity, stubCtx());
  assert.deepEqual(r2, { w: 30, h: 24 });
});
