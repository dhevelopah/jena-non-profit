import path from "node:path";

const queries = process.argv.slice(2);
const UA = "JenaNonProfitSiteBuilder/1.0 (educational nonprofit demo; contact: shelistot@gmail.com)";

async function searchOne(query) {
  const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(
    query
  )}&gsrnamespace=6&gsrlimit=8&prop=imageinfo&iiprop=url|size|mime|extmetadata&iiurlwidth=1600&format=json`;
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  const data = await res.json();
  if (!data.query || !data.query.pages) return [];
  return Object.values(data.query.pages)
    .filter((p) => p.imageinfo && p.imageinfo[0])
    .map((p) => ({ page: p, info: p.imageinfo[0] }))
    .filter(
      (c) =>
        (c.info.mime === "image/jpeg" || c.info.mime === "image/png") &&
        c.info.width >= 900 &&
        c.info.height >= 500
    )
    .sort((a, b) => b.info.width * b.info.height - a.info.width * a.info.height);
}

for (const q of queries) {
  console.log(`\n=== ${q} ===`);
  const cands = await searchOne(q);
  cands.slice(0, 6).forEach((c) => {
    console.log(
      `  ${c.info.width}x${c.info.height} | ${c.info.extmetadata?.LicenseShortName?.value || "?"} | ${c.page.title}`
    );
  });
}
