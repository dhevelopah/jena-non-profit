import sharp from "sharp";
import { readdirSync, statSync } from "node:fs";
import path from "node:path";

const dir = path.join(process.cwd(), "public", "images");
const files = readdirSync(dir).filter((f) => /\.(jpe?g|png)$/i.test(f));

for (const f of files) {
  const p = path.join(dir, f);
  const before = statSync(p).size;
  const buf = await sharp(p)
    .rotate() // respect EXIF orientation
    .resize({ width: 1920, height: 1920, fit: "inside", withoutEnlargement: true })
    .jpeg({ quality: 78, mozjpeg: true })
    .toBuffer();
  const outPath = p.replace(/\.png$/i, ".jpg");
  await sharp(buf).toFile(outPath + ".tmp");
  const fs = await import("node:fs/promises");
  await fs.rename(outPath + ".tmp", outPath);
  if (outPath !== p) await fs.unlink(p).catch(() => {});
  const after = statSync(outPath).size;
  console.log(`${f}: ${(before / 1024).toFixed(0)}KB -> ${(after / 1024).toFixed(0)}KB`);
}
