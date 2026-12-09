// Renders the shared Open Graph / Twitter card: the vector logo, centered on
// the site's white, lifted by the soft "raised" shadow the UI uses. Nothing
// else on the card, by design.
//
//   node scripts/make-og.mjs
//
// Output: public/og/tgma-og.png (1200x630). Rerun after the logo changes
// (scripts/trace-logo.mjs).
import { mkdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { gradients, layers, LOGO_HEIGHT, LOGO_WIDTH } from "../src/components/site/logo/paths.ts";

const root = path.resolve(import.meta.dirname, "..");
const OUT = path.join(root, "public/og/tgma-og.png");
const W = 1200;
const H = 630;
const LOGO_W = 900;

const scale = LOGO_W / LOGO_WIDTH;
const x = (W - LOGO_W) / 2;
const y = (H - LOGO_HEIGHT * scale) / 2;

const grad = (id, { axis, stops }) =>
  `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${axis === "x" ? LOGO_WIDTH : 0}" y2="${axis === "y" ? LOGO_HEIGHT : 0}">${stops
    .map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`)
    .join("")}</linearGradient>`;
const keys = Object.keys(layers);

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    ${keys.map((k) => grad(k, gradients[k])).join("")}
    <filter id="raised" x="-15%" y="-40%" width="130%" height="190%">
      <feDropShadow dx="0" dy="22" stdDeviation="26" flood-color="#16191d" flood-opacity="0.13"/>
      <feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#16191d" flood-opacity="0.08"/>
    </filter>
  </defs>
  <rect width="${W}" height="${H}" fill="#ffffff"/>
  <g filter="url(#raised)" transform="translate(${x} ${y}) scale(${scale})">
    ${keys.map((k) => `<path d="${layers[k]}" fill="url(#${k})" fill-rule="evenodd"/>`).join("")}
  </g>
</svg>`;

await mkdir(path.dirname(OUT), { recursive: true });
// Rendered at 2x and scaled down for clean edges on the thin gold lines.
await sharp(Buffer.from(svg), { density: 144 })
  .resize(W, H)
  .flatten({ background: "#ffffff" })
  .png({ compressionLevel: 9 })
  .toFile(OUT);
const { size } = await stat(OUT);
console.log(`public/og/tgma-og.png: ${W}x${H}, ${(size / 1024).toFixed(0)} KB`);
