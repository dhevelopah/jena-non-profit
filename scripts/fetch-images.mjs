// Fetches freely-licensed images from Wikimedia Commons by exact file title.
// Commons only hosts media under free licenses (CC-BY, CC-BY-SA, CC0, public domain).
import { writeFile } from "node:fs/promises";
import path from "node:path";

const targets = [
  { slug: "hero-children", title: "File:African children playing together.jpg" },
  {
    slug: "hero-classroom",
    title: "File:2020 08 20 Classrooms Handover-8 (50250381828).jpg",
  },
  {
    slug: "program-clinical",
    title: "File:Polio Vaccination in Nigeria.jpg",
  },
  { slug: "program-nutrition", title: "File:Schoolboy eating an orange.jpg" },
  { slug: "program-education", title: "File:Classroom in Goma, Eastern DRC (25765237378).jpg" },
  { slug: "program-community", title: "File:Lovely children playing outside with toys.jpg" },
  { slug: "program-family", title: "File:Mother and her child with a disability.jpg" },
  { slug: "gallery-1", title: "File:Children Playing - Kigali 2007.jpg" },
  {
    slug: "gallery-2",
    title: "File:Children playing football at the crossroad Aïdjèdo Cotonot-Benin.jpg",
  },
  { slug: "gallery-3", title: "File:School children helping clean school yard.jpg" },
  { slug: "gallery-4", title: "File:School child drinking water.jpg" },
  { slug: "gallery-5", title: "File:School choir 2016.jpg" },
  { slug: "gallery-6", title: "File:Harare, Zimbabwe. 02.JPG" },
  { slug: "about-team", title: "File:African kids possing for a Photo.jpg" },
  { slug: "donate-hero", title: "File:African Children Playing in the village.jpg" },
];

const UA = "JenaNonProfitSiteBuilder/1.0 (educational nonprofit demo; contact: shelistot@gmail.com)";

async function getInfo(title) {
  const url = `https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent(
    title
  )}&prop=imageinfo&iiprop=url|size|mime|extmetadata&iiurlwidth=1600&format=json`;
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  const data = await res.json();
  const pages = Object.values(data.query.pages);
  const page = pages[0];
  if (!page || !page.imageinfo) return null;
  return { page, info: page.imageinfo[0] };
}

async function main() {
  const outDir = path.join(process.cwd(), "public", "images");
  const manifest = [];
  for (const t of targets) {
    try {
      const pick = await getInfo(t.title);
      if (!pick) {
        console.log(`NO MATCH: ${t.slug} (${t.title})`);
        continue;
      }
      const imgUrl = pick.info.thumburl || pick.info.url;
      const ext = imgUrl.toLowerCase().endsWith(".png") ? "png" : "jpg";
      const res = await fetch(imgUrl, { headers: { "User-Agent": UA } });
      const buf = Buffer.from(await res.arrayBuffer());
      const filename = `${t.slug}.${ext}`;
      await writeFile(path.join(outDir, filename), buf);
      const license = pick.info.extmetadata?.LicenseShortName?.value || "Unknown";
      const artist = (pick.info.extmetadata?.Artist?.value || "Unknown")
        .replace(/<[^>]+>/g, "")
        .trim();
      manifest.push({
        slug: t.slug,
        filename,
        title: pick.page.title,
        license,
        artist,
        sourceUrl: pick.info.descriptionurl,
      });
      console.log(`OK: ${t.slug} <- ${pick.page.title} (${license}) [${buf.length} bytes]`);
    } catch (e) {
      console.log(`ERROR: ${t.slug}: ${e.message}`);
    }
  }
  await writeFile(path.join(outDir, "credits.json"), JSON.stringify(manifest, null, 2));
  console.log(`\nDone. ${manifest.length}/${targets.length} images saved.`);
}

main();
