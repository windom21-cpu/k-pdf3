// Overlay edit-commit + measurement helpers.
//
// Owns the "after you finish editing / dragging / resizing, save it"
// path: handleTextEditCommit / handleOverlayDragEnd / handleOverlayResizeEnd
// / handleCalloutArrowEnd. Also exposes measureTextOverlaySize and
// measureCalloutSize / measureCalloutWrappedHeight, which give the
// canonical box dimensions for a given text body so the saved w/h
// matches what the renderer and exporter will actually draw.
//
// State (isOpen, projectStore, history, viewer) is owned by renderer.js
// and reached via getters passed into initOverlayEdit — this way the
// active-tab alias rebind (applyTab) is picked up live without any
// re-init dance.

import { UpdateOverlayCommand, CompositeCommand } from "../domain/commands.js";
import { getTextFontStack } from "./fonts.js";
import { fitTextOverlayBoxToLayout, refitTextOverlayBoxForStyle } from "./exporter.js";
import { planLinkPropagation } from "./form-link.js";
import { getCurrentTabOrder } from "./form-fill.js";

let _isOpen = () => false;
let _projectStore = () => null;
let _history = () => null;
let _viewer = null;

export function initOverlayEdit({ isOpen, projectStore, history, viewer }) {
  _isOpen = isOpen;
  _projectStore = projectStore;
  _history = history;
  _viewer = viewer;
}

// Callout layout: the box hugs the line-box — only the 1px outer
// border separates the text from the frame. Horizontal padding 4px
// remains for readability; vertical padding is zero so the frame
// "上付きかつ下付き" — the text edges touch the frame top and bottom
// (modulo CSS line-height leading inherent to the font). Exporter
// matches this with padY = 1 * zoom for the border-only inset.
const CALLOUT_PAD_X = 5;        // 4 (textNode horizontal) + 1 (border)
const CALLOUT_PAD_Y_TOP = 1;    // 1 (border) only
const CALLOUT_PAD_Y_BOTTOM = 1; // 1 (border) only
// line-height 1.0 means the line-box equals the font-size, so glyphs
// touch the frame on top and bottom (no leading slack). 1.2 left a
// visible bottom gap because CJK font metrics push glyphs toward the
// top of each line-box. Stay matched with editor-side style.lineHeight.
const CALLOUT_LINE_HEIGHT = 1.0;

// Content rotation carried onto the overlay by rotatePageBy (0/90/180/270).
// At 90/270 the stored canonical w/h are the POST-rotation outer box while
// the text flows in the pre-rotation (natural) frame with the axes swapped
// — see the rotated textNode in viewer.js and drawOverlay in exporter.js.
// Every fit/measure in this file must therefore work in the natural frame
// and map the result back, or a rotated callout snaps on the wrong axis.
function isVertRotation(ov) {
  const rot = (((ov?.properties?.rotation ?? 0) % 360) + 360) % 360;
  return rot === 90 || rot === 270;
}

export function handleTextEditCommit(id, newText, opts = {}) {
  if (!_isOpen()) return;
  const projectStore = _projectStore();
  const history = _history();
  const ov = projectStore.get(id);
  if (!ov) return;
  // β.80: form_field stores the typed string under `value`. Its bbox is
  // user-defined (drag) and stays fixed on commit — we don't auto-fit
  // to the entered text because the申請書 has a printed slot whose
  // size the user has matched. Just write the value back.
  const isFormText =
    ov.type === "form_field" && ov.properties?.fieldKind === "text";
  if (isFormText) {
    const own = new UpdateOverlayCommand(projectStore, id, {
      properties: { ...ov.properties, value: newText },
    });
    // 2026-10-08 連動グループ (form-link.js): ①の commit を追従中の連動先
    // に伝播 / 連動先を空にしたら①の値に戻す。patch が無ければ従来どおり
    // 単発 Update (履歴 1 件)。あれば Composite で Undo 1 回にまとめる。
    let extra = [];
    try {
      extra = planLinkPropagation({
        fields: projectStore.snapshot(),
        editedId: id,
        oldValue: ov.properties?.value ?? "",
        newValue: newText,
        orderIds: getCurrentTabOrder().map((r) => r.id),
      });
    } catch (err) {
      console.warn("[form-link] propagation skipped:", err);
    }
    if (extra.length === 0) {
      history.execute(own);
      return;
    }
    const cmds = [own];
    for (const { id: fid, value } of extra) {
      const f = projectStore.get(fid);
      if (!f) continue;
      cmds.push(
        new UpdateOverlayCommand(projectStore, fid, {
          properties: { ...f.properties, value },
        }),
      );
    }
    history.execute(new CompositeCommand(cmds, "フォーム連動記入"));
    return;
  }
  // Auto-fit the box to the entered text so longer / multi-line content
  // doesn't overflow the initial placement size. Both callout and
  // plain text overlays use the same recipe: the editor's reported
  // visible size (already wrapped + pixel-rounded by Chromium) is the
  // source of truth, and a measure-based fallback covers callers that
  // can't report it. JS-side measureText approximations of Chromium's
  // wrap differ by 1-2 lines on long paragraphs — invisible on
  // borderless text overlays, but a visible gap below callouts.
  let sizePatch = {};
  const isCallout = ov.type === "rect" && ov.properties?.kind === "callout";
  if (ov.type === "text" || isCallout) {
    // The inline editor always runs upright, so both the reported visible
    // size and the measure fallback are natural-frame dimensions. For a
    // 90/270° rotated overlay they must be transposed before saving.
    const isVert = isVertRotation(ov);
    if (opts.visibleCanonicalW != null && opts.visibleCanonicalH != null) {
      const naturalW = Math.max(40, Math.ceil(opts.visibleCanonicalW));
      const naturalH = Math.max(
        ov.properties?.fontSize ?? 12,
        Math.ceil(opts.visibleCanonicalH),
      );
      // 編集枠 (整数 px 丸めの offsetWidth 由来) が確定後の canvas 採寸
      // より僅かに狭いと、最長行の末尾が次行へ落ちて行が枠の下へ見切れる。
      // text overlay は確定後の表示と同じ採寸で枠を広げる (縮めない)。
      // 吹き出しは確定後も DOM 折返しなので従来どおり編集枠そのまま。
      let fitW = naturalW;
      let fitH = naturalH;
      if (ov.type === "text") {
        // 幅の上限 = 紙の右端 (下の fallback と同じ定義)。90/270° 回転
        // テキストは紙の縦方向へ伸びるので上限なし。
        let maxNaturalW = Infinity;
        const row = _viewer?._pages?.find((p) => p.pageNo === ov.pageNo);
        if (row && !isVert) {
          const cw = row.cropW ?? row.width ?? 595;
          const ch = row.cropH ?? row.height ?? 842;
          const userRot = (((row.userRotation ?? 0) % 360) + 360) % 360;
          const swap = userRot === 90 || userRot === 270;
          const pageW = swap ? ch : cw;
          maxNaturalW = Math.max(60, pageW - (ov.x ?? 0) - 4);
        }
        try {
          const fit = fitTextOverlayBoxToLayout(
            { ...ov.properties, text: newText }, naturalW, naturalH, maxNaturalW,
          );
          fitW = fit.w;
          fitH = fit.h;
        } catch (err) {
          console.warn("[text-fit] canvas fit skipped:", err);
        }
      }
      sizePatch = isVert
        ? { w: fitH, h: fitW }
        : { w: fitW, h: fitH };
    } else {
      // Legacy fallback: page-edge-capped measure (β.25 C1 recipe).
      // The cap models "box left edge → paper right edge", which only
      // describes an upright overlay — a 90/270° one grows along the
      // page's vertical axis, so leave it uncapped there.
      let maxCanonicalW = Infinity;
      const row = _viewer._pages?.find((p) => p.pageNo === ov.pageNo);
      if (row && !isVert) {
        const cw = row.cropW ?? row.width ?? 595;
        const ch = row.cropH ?? row.height ?? 842;
        const userRot = (((row.userRotation ?? 0) % 360) + 360) % 360;
        const swap = userRot === 90 || userRot === 270;
        const pageW = swap ? ch : cw;
        maxCanonicalW = Math.max(60, pageW - (ov.x ?? 0) - 4);
      }
      const fontSize = ov.properties?.fontSize ?? 12;
      const fontStack = getTextFontStack(ov.properties?.fontId, {
        digitsHanko: !!ov.properties?.digitsHanko,
      });
      const measure = isCallout ? measureCalloutSize : measureTextOverlaySize;
      const m = measure(
        newText, fontSize, fontStack, isVert ? ov.h : ov.w, maxCanonicalW,
      );
      sizePatch = isVert ? { w: m.h, h: m.w } : { w: m.w, h: m.h };
    }
  }
  history.execute(
    new UpdateOverlayCommand(projectStore, id, {
      ...sizePatch,
      properties: { ...ov.properties, text: newText },
    }),
  );
}

/** Measure the natural size of a plain text overlay. Width: longest
 *  unwrapped line OR the current box width (whichever is larger), then
 *  capped at `maxW` (default Infinity — caller may pass page-edge minus
 *  overlay left so the committed box doesn't extend past the paper).
 *  Height: number of wrapped lines × line height at the chosen width.
 *
 *  The implementation mirrors measureCalloutSize / wrapCanvasText so the
 *  saved canonical w/h matches what the renderer and exporter draw.
 */
export function measureTextOverlaySize(text, fontSize, fontFamily, currentW, maxW = Infinity) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  ctx.font = `${fontSize}px ${fontFamily}`;
  const lines = (text ?? "").split(/\r?\n/);
  let maxLineWidth = 0;
  for (const line of lines) {
    const w = ctx.measureText(line).width;
    if (w > maxLineWidth) maxLineWidth = w;
  }
  const minW = Math.max(60, fontSize * 6);
  const targetW = Math.max(minW, Math.ceil(maxLineWidth) + 4);
  // Don't shrink below current — user may have manually widened the
  // box and we shouldn't undo that. Don't exceed maxW (page edge) so
  // the committed box stays inside the paper (β15 regression).
  const w = Math.min(maxW, Math.max(currentW ?? 0, targetW));
  // Wrap at the chosen width to compute height (mirrors wrapCanvasText).
  let lineCount = 0;
  for (const para of lines) {
    if (para.length === 0) { lineCount += 1; continue; }
    let line = "";
    let count = 0;
    for (const ch of para) {
      const candidate = line + ch;
      if (line.length > 0 && ctx.measureText(candidate).width > w) {
        count += 1;
        line = ch;
      } else {
        line = candidate;
      }
    }
    if (line.length > 0) count += 1;
    lineCount += Math.max(count, 1);
  }
  const lineHeight = fontSize * 1.2;
  const h = Math.max(fontSize, Math.ceil(lineCount * lineHeight));
  return { w, h };
}

/** Measure the natural size of a callout's text in canonical points.
 *  Mirrors measureTextOverlaySize's signature so commit logic can call
 *  either function uniformly: caller passes the current box width and
 *  a page-edge max-width, the function returns the wrap-preserving box
 *  size. */
export function measureCalloutSize(text, fontSize, fontFamily, currentW = 0, maxW = Infinity) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  ctx.font = `${fontSize}px ${fontFamily}`;
  const paras = (text ?? "").split(/\r?\n/);
  let maxLineWidth = 0;
  for (const line of paras) {
    const w = ctx.measureText(line).width;
    if (w > maxLineWidth) maxLineWidth = w;
  }
  const padX = CALLOUT_PAD_X;
  const minW = Math.max(40, fontSize * 4);
  const targetW = Math.max(minW, Math.ceil(maxLineWidth) + padX * 2);
  // Don't shrink below currentW (user may have widened); cap at maxW
  // (page edge) so the committed callout stays inside the paper.
  const w = Math.min(maxW, Math.max(currentW ?? 0, targetW));
  // Wrap at the chosen w to count lines (same algorithm as
  // measureCalloutWrappedHeight, kept inline so the function stays
  // self-contained and parallel to measureTextOverlaySize).
  // innerW MUST mirror the exporter exactly (wrapCanvasText uses w - padX*2
  // with no floor). A previous `Math.max(20, …)` floor here made narrow
  // callouts wrap into FEWER lines than the exporter actually drew → the
  // print/thumb output overflowed the measured box. Keep a floor of 1 only
  // to avoid a zero/negative wrap width.
  const innerW = Math.max(1, w - padX * 2);
  let lineCount = 0;
  for (const para of paras) {
    if (para === "") { lineCount += 1; continue; }
    const chars = [...para];
    let line = "";
    for (const c of chars) {
      const next = line + c;
      if (ctx.measureText(next).width <= innerW) {
        line = next;
      } else {
        if (line) lineCount += 1;
        line = c;
      }
    }
    if (line) lineCount += 1;
  }
  // Chromium rounds line-box height up to whole CSS pixels per line, so
  // multiplying a float lineHeight by lineCount underestimates the real
  // rendered height — visible as "下に余白がはみ出る" once the box has
  // a border (callouts do; plain text overlays don't, which is why this
  // ceil-per-line treatment isn't needed in measureTextOverlaySize).
  const lineHeight = Math.ceil(fontSize * CALLOUT_LINE_HEIGHT);
  return {
    w: Math.ceil(w),
    h: Math.max(
      fontSize,
      lineHeight * Math.max(1, lineCount) + CALLOUT_PAD_Y_TOP + CALLOUT_PAD_Y_BOTTOM,
    ),
  };
}

export function handleOverlayDragEnd(id, newX, newY) {
  if (!_isOpen()) return;
  const projectStore = _projectStore();
  const history = _history();
  const ov = projectStore.get(id);
  if (!ov) return;
  // No-op when the gesture didn't actually move anything (rounding edge).
  if (ov.x === newX && ov.y === newY) return;
  history.execute(
    new UpdateOverlayCommand(projectStore, id, { x: newX, y: newY }),
  );
}

export function handleCalloutArrowEnd(id, arrowDx, arrowDy) {
  if (!_isOpen()) return;
  const projectStore = _projectStore();
  const history = _history();
  const ov = projectStore.get(id);
  if (!ov || ov.type !== "rect" || ov.properties?.kind !== "callout") return;
  const oldDx = ov.properties.arrowDx ?? -30;
  const oldDy = ov.properties.arrowDy ?? ov.h + 25;
  if (Math.abs(oldDx - arrowDx) < 1e-3 && Math.abs(oldDy - arrowDy) < 1e-3) return;
  history.execute(new UpdateOverlayCommand(projectStore, id, {
    properties: { ...ov.properties, arrowDx, arrowDy },
  }));
}

export function handleOverlayResizeEnd(id, bbox) {
  if (!_isOpen()) return;
  const projectStore = _projectStore();
  const history = _history();
  const ov = projectStore.get(id);
  if (!ov) return;
  if (
    ov.x === bbox.x &&
    ov.y === bbox.y &&
    ov.w === bbox.w &&
    ov.h === bbox.h
  ) {
    return;
  }
  // Callouts: the box always GROWS to fit the text (user choice 2026-06-02
  // "枠を本文に合わせて自動拡大"). Width is floored at the widest single
  // glyph + padding so no character is ever wider than the box; height is
  // snapped to the wrapped text at that width. Dragging a handle smaller
  // than the text snaps back to the minimum that contains it — so the
  // editor and the print/thumb output can never disagree (no overflow).
  if (ov.type === "rect" && ov.properties?.kind === "callout") {
    const fontStack = getTextFontStack(ov.properties.fontId, {
      digitsHanko: !!ov.properties.digitsHanko,
    });
    const fontSize = ov.properties.fontSize ?? 12;
    const text = ov.properties.text ?? "";
    const minW = measureCalloutMinWidth(text, fontSize, fontStack);
    // 90/270° rotated callout: the text wraps at the natural width,
    // which is the canonical (displayed) HEIGHT — fit in the natural
    // frame, then transpose back into canonical w/h.
    const isVert = isVertRotation(ov);
    const naturalW = Math.max(isVert ? bbox.h : bbox.w, minW);
    const wrappedH = measureCalloutWrappedHeight(text, fontSize, fontStack, naturalW);
    bbox = isVert
      ? { ...bbox, w: wrappedH, h: naturalW }
      : { ...bbox, w: naturalW, h: wrappedH };
  }
  history.execute(new UpdateOverlayCommand(projectStore, id, bbox));
}

/** Minimum callout box width (canonical pt) that still fits the widest
 *  single glyph in `text` plus the horizontal padding — so no character is
 *  ever wider than the inner box and the greedy wrap always places at least
 *  one glyph per line. Used to clamp manual resizes (auto-grow on shrink).
 *  Floors at ~1em so an empty / whitespace-only callout still has a sane
 *  minimum. */
export function measureCalloutMinWidth(text, fontSize, fontFamily) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  ctx.font = `${fontSize}px ${fontFamily}`;
  let widest = fontSize; // ~1em floor (covers full-width CJK glyphs)
  for (const ch of String(text ?? "")) {
    if (ch === "\n" || ch === "\r") continue;
    const w = ctx.measureText(ch).width;
    if (w > widest) widest = w;
  }
  return Math.ceil(widest) + CALLOUT_PAD_X * 2;
}

/** Re-fit a callout box to its text after a property change (e.g. the user
 *  changed font / size from the options bar). Keeps the current width but
 *  floors it at measureCalloutMinWidth and snaps height to the wrapped
 *  text — the same auto-grow contract as handleOverlayResizeEnd. Returns
 *  the new { w, h } (canonical pt) without touching the store, so callers
 *  can fold it into their own update/patch. */
export function fitCalloutBox(ov) {
  const fontStack = getTextFontStack(ov.properties?.fontId, {
    digitsHanko: !!ov.properties?.digitsHanko,
  });
  const fontSize = ov.properties?.fontSize ?? 12;
  const text = ov.properties?.text ?? "";
  const minW = measureCalloutMinWidth(text, fontSize, fontStack);
  // Same natural-frame mapping as handleOverlayResizeEnd: at 90/270 the
  // current natural width is ov.h, and the fitted natural box transposes
  // back into canonical { w: naturalH, h: naturalW }.
  const isVert = isVertRotation(ov);
  const naturalW = Math.max((isVert ? ov.h : ov.w) ?? 0, minW);
  const naturalH = measureCalloutWrappedHeight(text, fontSize, fontStack, naturalW);
  return isVert ? { w: naturalH, h: naturalW } : { w: naturalW, h: naturalH };
}

/** 配置済みテキスト枠の書式 (文字サイズ / 書体) を後から変えたときの
 *  canonical { w, h } を返す (fitCalloutBox のテキスト版)。枠は文字サイズの
 *  比率で拡縮し、紙の右端で頭打ち、足りない分は確定時と同じ canvas 採寸で
 *  広げる。90/270° 回転テキストは natural frame で計算して転置で戻す。
 *  @param {any} ov        変更前の overlay
 *  @param {object} nextProps 変更後の properties */
export function fitTextBoxForStyle(ov, nextProps) {
  const isVert = isVertRotation(ov);
  const naturalW = (isVert ? ov.h : ov.w) ?? 0;
  const naturalH = (isVert ? ov.w : ov.h) ?? 0;
  // 幅の上限 = 紙の右端 (handleTextEditCommit と同じ定義)。
  let maxNaturalW = Infinity;
  const row = _viewer?._pages?.find((p) => p.pageNo === ov.pageNo);
  if (row && !isVert) {
    const cw = row.cropW ?? row.width ?? 595;
    const ch = row.cropH ?? row.height ?? 842;
    const userRot = (((row.userRotation ?? 0) % 360) + 360) % 360;
    const swap = userRot === 90 || userRot === 270;
    const pageW = swap ? ch : cw;
    maxNaturalW = Math.max(60, pageW - (ov.x ?? 0) - 4);
  }
  const fit = refitTextOverlayBoxForStyle(
    ov.properties, nextProps, naturalW, naturalH, maxNaturalW,
  );
  return isVert ? { w: fit.h, h: fit.w } : { w: fit.w, h: fit.h };
}

/** Measure the height (canonical pt) needed to fit `text` in a box of
 *  width `boxW` at the given font, including padding. Honours CJK
 *  word-wrap via the same character-by-character algorithm the
 *  exporter uses. */
export function measureCalloutWrappedHeight(text, fontSize, fontFamily, boxW) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  ctx.font = `${fontSize}px ${fontFamily}`;
  const padX = CALLOUT_PAD_X;
  const lineHeight = fontSize * CALLOUT_LINE_HEIGHT;
  // innerW mirrors the exporter's wrapCanvasText width (boxW - padX*2, no
  // floor) so the measured height equals the number of lines the exporter
  // actually paints — see the note in measureCalloutSize. Floor of 1 only.
  const innerW = Math.max(1, boxW - padX * 2);
  // Wrap: hard breaks on \n, otherwise greedy character-by-character
  // fit within innerW.
  const paras = (text ?? "").split(/\r?\n/);
  let lineCount = 0;
  for (const para of paras) {
    if (para === "") { lineCount += 1; continue; }
    const chars = [...para]; // codepoint-safe
    let line = "";
    for (const c of chars) {
      const next = line + c;
      if (ctx.measureText(next).width <= innerW) {
        line = next;
      } else {
        if (line) lineCount += 1;
        line = c;
      }
    }
    if (line) lineCount += 1;
  }
  // Match measureCalloutSize: ceil per-line for Chromium line-box rounding.
  return Math.max(
    fontSize,
    Math.ceil(fontSize * CALLOUT_LINE_HEIGHT) * Math.max(1, lineCount)
      + CALLOUT_PAD_Y_TOP + CALLOUT_PAD_Y_BOTTOM,
  );
}
