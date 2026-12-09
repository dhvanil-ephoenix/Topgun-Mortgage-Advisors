// Traces the raster logo (public/images/brand/logo.png) into vector paths.
//
//   node scripts/trace-logo.mjs
//
// The logo is drawn in three tones: a bronze-gold base under everything, bright
// gold highlights on the edges, and near-black bodies. Each tone is separated
// into a mask at 4x resolution, traced with potrace, and scaled back to the
// PNG's own 1200x262 coordinates. Gradients are sampled from the PNG row by
// row. The result is written to src/components/site/logo/paths.ts, then the
// SVG is rendered and compared with the PNG to report how closely it matches.
//
// potrace is a dev dependency used only here; nothing from it ships.
import { writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import potrace from "potrace";

const root = path.resolve(import.meta.dirname, "..");
const SRC = path.join(root, "public/images/brand/logo.png");
const OUT = path.join(root, "src/components/site/logo/paths.ts");
const SCALE = 4;

const { data: src, info } = await sharp(SRC).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const W = info.width;
const H = info.height;

const up = await sharp(SRC)
  .ensureAlpha()
  .resize(W * SCALE, H * SCALE, { kernel: "lanczos3" })
  .raw()
  .toBuffer();
const UW = W * SCALE;
const UH = H * SCALE;

// --- Classify every pixel into a tone. ----------------------------------------
// Gold is posterized into three levels (bronze base, mid, bright) so the bevel
// keeps its shading; each level is stacked over the one below, so no seams.
const luma = (r, g, b) => 0.2126 * r + 0.7152 * g + 0.0722 * b;
const isDark = (r, g, b) => Math.max(r, g, b) < 78 || (luma(r, g, b) < 70 && Math.max(r, g, b) - Math.min(r, g, b) < 26);
const isMid = (r, g, b) => !isDark(r, g, b) && luma(r, g, b) >= 135;
const isBright = (r, g, b) => luma(r, g, b) >= 192;
const LAYERS = {
  base: { test: () => true, blur: 0 },
  mid: { test: isMid, blur: 2.2 },
  bright: { test: isBright, blur: 2.2 },
  dark: { test: isDark, blur: 1.4 },
};

/** Binary mask of one tone, smoothed so posterization edges trace as clean curves. */
async function mask({ test, blur }) {
  const m = Buffer.alloc(UW * UH, 0);
  for (let i = 0, p = 0; p < m.length; i += 4, p++) {
    if (up[i + 3] >= 128 && test(up[i], up[i + 1], up[i + 2])) m[p] = 255;
  }
  let img = sharp(m, { raw: { width: UW, height: UH, channels: 1 } });
  if (blur) img = sharp(await img.blur(blur).extractChannel(0).raw().toBuffer(), { raw: { width: UW, height: UH, channels: 1 } });
  return img.negate().png().toBuffer();
}

function trace(png) {
  return new Promise((resolve, reject) => {
    const p = new potrace.Potrace({ threshold: 128, turdSize: 10, alphaMax: 0.8, optCurve: true, optTolerance: 0.4 });
    p.loadImage(png, (err) => (err ? reject(err) : resolve(/ d="([^"]+)"/.exec(p.getPathTag())[1])));
  });
}

/**
 * Scales potrace's absolute path back to PNG space and rewrites it with
 * relative commands at 0.1px precision. Each outline keeps an absolute `M`, so
 * the path can still be split into outlines. Deltas are taken between rounded
 * points, so rounding never accumulates.
 */
function shrink(d) {
  const tokens = d.match(/[MLC]|-?\d+(\.\d+)?/g);
  const num = (v) => {
    const s = String(v / 10);
    return s.replace(/^(-?)0\./, "$1.");
  };
  let out = "", last = "", cmd = "", cx = 0, cy = 0, i = 0;
  /** Appends a command; the letter is dropped when it repeats the previous one. */
  const emit = (c, vals) => {
    const body = vals.map(num).join(" ").replace(/ -/g, "-");
    if (c === last) out += body.startsWith("-") ? body : ` ${body}`;
    else out += c + body;
    last = c;
  };
  const pt = () => [Math.round((Number(tokens[i++]) / SCALE) * 10), Math.round((Number(tokens[i++]) / SCALE) * 10)];
  while (i < tokens.length) {
    if (/[MLC]/.test(tokens[i])) cmd = tokens[i++];
    if (cmd === "M") {
      [cx, cy] = pt();
      emit("M", [cx, cy]);
      cmd = "L";
    } else if (cmd === "L") {
      const [x, y] = pt();
      emit("l", [x - cx, y - cy]);
      [cx, cy] = [x, y];
    } else {
      const ps = [pt(), pt(), pt()];
      emit("c", ps.flatMap(([x, y]) => [x - cx, y - cy]));
      [cx, cy] = ps[2];
    }
  }
  return out;
}

/** Absolute bounding box of one potrace outline, in PNG pixels. */
function bbox(d) {
  const n = d.match(/-?\d+(\.\d+)?/g).map((v) => Number(v) / SCALE);
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (let i = 0; i < n.length; i += 2) {
    x0 = Math.min(x0, n[i]); x1 = Math.max(x1, n[i]);
    y0 = Math.min(y0, n[i + 1]); y1 = Math.max(y1, n[i + 1]);
  }
  return { x0, y0, x1, y1, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 };
}

const raw = Object.fromEntries(
  await Promise.all(Object.entries(LAYERS).map(async ([k, layer]) => [k, await trace(await mask(layer))])),
);
const layers = Object.fromEntries(Object.entries(raw).map(([k, d]) => [k, shrink(d)]));

// --- Gradients: mean colour of each tone per band. ----------------------------
// Gold shading runs top to bottom; the black bodies run left to right (the left
// wing is lit, the right wing is in shadow).
function gradient(test, axis, bands) {
  const len = axis === "y" ? H : W;
  const stops = [];
  for (let b = 0; b < bands; b++) {
    const a0 = Math.floor((b * len) / bands);
    const a1 = Math.floor(((b + 1) * len) / bands);
    let r = 0, g = 0, bl = 0, n = 0;
    for (let p = a0; p < a1; p++)
      for (let q = 0; q < (axis === "y" ? W : H); q++) {
        const i = (axis === "y" ? p * W + q : q * W + p) * 4;
        if (src[i + 3] < 250 || !test(src[i], src[i + 1], src[i + 2])) continue;
        r += src[i]; g += src[i + 1]; bl += src[i + 2]; n++;
      }
    if (n > 20) {
      const hex = [r, g, bl].map((v) => Math.round(v / n).toString(16).padStart(2, "0")).join("");
      stops.push([Math.round(((a0 + a1) / 2 / len) * 1000) / 1000, `#${hex}`]);
    }
  }
  return { axis, stops };
}
const neutral = (r, g, b) => Math.max(r, g, b) - Math.min(r, g, b) < 14;
const gradients = {
  base: gradient((r, g, b) => !isDark(r, g, b) && !isMid(r, g, b), "y", 14),
  mid: gradient((r, g, b) => isMid(r, g, b) && !isBright(r, g, b), "y", 14),
  bright: gradient(isBright, "y", 14),
  dark: gradient((r, g, b) => isDark(r, g, b) && neutral(r, g, b), "x", 24),
};

// --- Outline contours for the draw-in animation, grouped by logo part. --------
function group({ x0, y0, x1, y1, cy }) {
  if (y0 >= 220) return "base";
  if (x1 <= 224) return "wingL";
  if (x0 >= 976) return "wingR";
  if (x0 >= 775 && y1 <= 126) return "hangar";
  if (cy < 118 && x0 >= 440 && x1 <= 765) return "topGun";
  if (cy < 122 && x1 < 445) return (x1 - x0) * (y1 - y0) > 1500 ? "jet" : "contrail";
  return "advisors";
}
const order = {
  wingL: (b) => b.cy,
  wingR: (b) => b.cy,
  base: (b) => b.cx,
  hangar: (b) => -((b.x1 - b.x0) * (b.y1 - b.y0)),
  topGun: (b) => b.cx,
  jet: (b) => -b.cy,
  contrail: (b) => -b.cy,
  advisors: (b) => b.cx,
};
const contours = raw.base
  .split(/(?=M)/)
  .map((d) => ({ d: shrink(d), b: bbox(d) }))
  .map((c) => ({ ...c, g: group(c.b) }));
for (const g of Object.keys(order)) {
  const list = contours.filter((c) => c.g === g).sort((a, b) => order[g](a.b) - order[g](b.b));
  list.forEach((c, i) => (c.i = list.length > 1 ? Math.round((i / (list.length - 1)) * 100) / 100 : 0));
}

// --- Write paths.ts -----------------------------------------------------------
const ts = `// Generated by scripts/trace-logo.mjs from public/images/brand/logo.png. Do not edit.
// Coordinates are the PNG's own pixels (viewBox 0 0 ${W} ${H}).

export const LOGO_WIDTH = ${W};
export const LOGO_HEIGHT = ${H};

/**
 * Fill layers in paint order: bronze-gold silhouette, mid gold, bright gold
 * highlights, near-black bodies.
 */
export const layers = ${JSON.stringify(layers, null, 2)} as const;

export type LogoLayer = keyof typeof layers;

/** Vertical gradient stops per layer: [offset 0-1, colour]. */
export const gradients: Record<LogoLayer, { axis: "x" | "y"; stops: readonly (readonly [number, string])[] }> = ${JSON.stringify(gradients)};

export type LogoPart = "wingL" | "wingR" | "base" | "topGun" | "advisors" | "jet" | "contrail" | "hangar";

/** Each outline of the silhouette, its part, and its position (0-1) in that part's draw order. */
export const contours: { d: string; part: LogoPart; at: number }[] = ${JSON.stringify(
  contours.map((c) => ({ d: c.d, part: c.g, at: c.i })),
)};
`;
await writeFile(OUT, ts);

// --- Compare a render of the SVG with the PNG. -------------------------------
const grad = (id, { axis, stops }) =>
  `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${axis === "x" ? W : 0}" y2="${axis === "y" ? H : 0}">${stops
    .map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`)
    .join("")}</linearGradient>`;
const keys = Object.keys(layers);
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><defs>${keys
  .map((k) => grad(k, gradients[k]))
  .join("")}</defs>${keys.map((k) => `<path d="${layers[k]}" fill="url(#${k})" fill-rule="evenodd"/>`).join("")}</svg>`;
const flat = (buf) => sharp(buf).flatten({ background: "#ffffff" }).resize(W, H).removeAlpha().raw().toBuffer();
const [a, b] = await Promise.all([flat(SRC), flat(Buffer.from(svg))]);
let close = 0, inked = 0, err = 0;
for (let i = 0; i < a.length; i += 3) {
  const ink = a[i] < 245 || a[i + 1] < 245 || a[i + 2] < 245 || b[i] < 245 || b[i + 1] < 245 || b[i + 2] < 245;
  if (!ink) continue;
  inked++;
  const d = Math.max(Math.abs(a[i] - b[i]), Math.abs(a[i + 1] - b[i + 1]), Math.abs(a[i + 2] - b[i + 2]));
  err += d;
  if (d <= 40) close++;
}
const kb = (s) => (s.length / 1024).toFixed(1);
console.log(
  `paths.ts: ${kb(ts)} KB (${keys.map((k) => `${k} ${kb(layers[k])}`).join(", ")}), ${contours.length} outlines\n` +
    `match vs PNG (logo pixels): ${((close / inked) * 100).toFixed(1)}% within 40/255, mean error ${(err / inked).toFixed(1)}/255`,
);
