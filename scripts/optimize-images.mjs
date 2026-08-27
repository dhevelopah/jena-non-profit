import sharp from "sharp";
import { readdirSync, statSync } from "node:fs";
import { rename, unlink } from "node:fs/promises";
import path from "node:path";

const dir = path.join(process.cwd(), "public", "images");
const files = readdirSync(dir).filter((f) => /\.(jpe?g|png)$/i.test(f));

// Hero/full-bleed images get a bit more room; everything else is a card/gallery tile.
const HERO = new Set(["hero-children.jpg", "hero-classroom.jpg", "donate-hero.jpg", "about-team.jpg"]);

for (const f of files) {
  const p = path.join(dir, f);
  const before = statSync(p).size;
  const isHero = HERO.has(f);
  const buf = await sharp(p)
    .rotate()
    .resize({
      width: isHero ? 1600 : 1000,
      height: isHero ? 1600 : 1000,
      fit: "inside",
      withoutEnlargement: true,
    })
    .webp({ quality: isHero ? 68 : 62 })
    .toBuffer();

  const outPath = p.replace(/\.(jpe?g|png)$/i, ".webp");
  await sharp(buf).toFile(outPath + ".tmp");
  await rename(outPath + ".tmp", outPath);
  if (outPath !== p) await unlink(p).catch(() => {});
  const after = statSync(outPath).size;
  console.log(`${f} -> ${path.basename(outPath)}: ${(before / 1024).toFixed(0)}KB -> ${(after / 1024).toFixed(0)}KB`);
}
