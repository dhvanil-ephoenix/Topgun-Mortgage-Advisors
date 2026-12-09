// Normalizes the assets downloaded from the live site into /public.
//
//   node scripts/prepare-assets.mjs <dir-with-downloaded-live-assets>
//
// Expects: logo.png, favicon.png, team.png, <crew-id>.png (see src/content/crew.ts)
// and hero-video.mp4. Video is handled separately with ffmpeg (see docs/image-credits.md).
import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const src = process.argv[2];
if (!src) {
  console.error("Usage: node scripts/prepare-assets.mjs <source-dir>");
  process.exit(1);
}

const root = path.resolve(import.meta.dirname, "..");
const out = (...p) => path.join(root, ...p);
await mkdir(out("public/images/crew"), { recursive: true });
await mkdir(out("public/images/brand"), { recursive: true });

// --- Headshots: one 4:5 portrait size, one gentle grade. ---------------------
// Most frame tightly enough for an attention crop; two are shot from further
// back and get a manual box (x, y, width, height in source pixels).
const manualCrops = {
  "alex-klein": { left: 45, top: 40, width: 340, height: 425 },
  "amaylia-aiken": { left: 290, top: 40, width: 500, height: 625 },
  "diane-yates": { left: 190, top: 30, width: 400, height: 500 },
};
const crewIds = [
  "john-crivea",
  "robert-balding",
  "alex-klein",
  "diane-yates",
  "amaylia-aiken",
  "monica-armatrading",
  "crystal-mccaster",
  "khalia-cross",
  "john-ortiz",
  "lavena-crivea",
];

for (const id of crewIds) {
  let img = sharp(path.join(src, `${id}.png`)).flatten({ background: "#000" });
  if (manualCrops[id]) img = img.extract(manualCrops[id]);
  await img
    .resize(640, 800, { fit: "cover", position: sharp.strategy.attention })
    .modulate({ saturation: 0.94 })
    .linear(1.03, -3)
    .webp({ quality: 86 })
    .toFile(out("public/images/crew", `${id}.webp`));
  console.log("crew", id);
}

// --- Brand ------------------------------------------------------------------
await sharp(path.join(src, "logo.png"))
  .trim()
  .resize({ width: 1200 })
  .png({ compressionLevel: 9 })
  .toFile(out("public/images/brand/logo.png"));

// The crew row from the team flyer (everything above the red name band).
await sharp(path.join(src, "team.png"))
  .extract({ left: 0, top: 500, width: 1999, height: 352 })
  .webp({ quality: 84 })
  .toFile(out("public/images/brand/crew-strip.webp"));

// App icons: the jet silhouette in gold on a night tile.
// Two passes: sharp pads (contain) before it negates, which would turn the
// padding white, so invert first and pad in a second pipeline.
const jetInverted = await sharp(path.join(src, "favicon.png"))
  .flatten({ background: "#fff" })
  .greyscale()
  .negate()
  .trim()
  .png()
  .toBuffer();
const jetMask = await sharp(jetInverted)
  .resize(340, 340, { fit: "contain", background: "#000" })
  .flatten({ background: "#000" })
  .extractChannel(0)
  .raw()
  .toBuffer({ resolveWithObject: true });

async function icon(size, file, radius) {
  const scale = size / 512;
  const jet = await sharp({
    create: { width: 340, height: 340, channels: 3, background: "#e3b04b" },
  })
    .joinChannel(jetMask.data, { raw: jetMask.info })
    .png()
    .toBuffer();
  const tile = Buffer.from(
    `<svg width="512" height="512"><rect width="512" height="512" rx="${radius}" fill="#0a0b0d"/></svg>`,
  );
  const composed = await sharp(tile)
    .composite([{ input: jet, left: 86, top: 86 }])
    .png()
    .toBuffer();
  await sharp(composed)
    .resize(Math.round(512 * scale))
    .png()
    .toFile(out(file));
  console.log("icon", file);
}
await icon(512, "src/app/icon.png", 112);
await icon(180, "src/app/apple-icon.png", 0);
