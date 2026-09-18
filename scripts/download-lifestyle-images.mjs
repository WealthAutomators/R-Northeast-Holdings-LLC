/**
 * Downloads unique Unsplash lifestyle images for hero, collections, and editorial sections.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const PUBLIC = path.join(ROOT, "public");

const TARGETS = [
  { file: "hero/hero-1.jpg", photo: "photo-1600210492486-724fe5c67fb0", width: 2400 },
  { file: "lifestyle/collection-at-home.jpg", photo: "photo-1616486338812-3dadae4b4ace", width: 1400 },
  { file: "lifestyle/collection-gather.jpg", photo: "photo-1617806118233-18e1de3ddd7a", width: 1400 },
  { file: "lifestyle/collection-everyday.jpg", photo: "photo-1497366216548-37526070297c", width: 1400 },
  { file: "lifestyle/collection-away.jpg", photo: "photo-1469854523086-cc02fe5d8800", width: 1400 },
  { file: "lifestyle/collection-outdoor.jpg", photo: "photo-1600585154526-990dced4db0d", width: 1400 },
  { file: "lifestyle/collection-personal.jpg", photo: "photo-1616628188855-8c7a03445b07", width: 1400 },
  { file: "lifestyle/northeast-edit.jpg", photo: "photo-1600607687939-ce8a6c25118c", width: 1800 },
  { file: "lifestyle/home-gather.jpg", photo: "photo-1556912173-46c336c7fd55", width: 1800 },
  { file: "lifestyle/everyday-work.jpg", photo: "photo-1486312338219-ce68d2c6f44d", width: 1800 },
  { file: "lifestyle/outdoor-weekend.jpg", photo: "photo-1600566753086-00f18fb6b3ea", width: 1800 },
  { file: "lifestyle/seasonal.jpg", photo: "photo-1513693902810-1b7c3ceaa280", width: 2000 },
  { file: "banners/about.jpg", photo: "photo-1600585154340-be6161a56a0c", width: 1600 },
  { file: "banners/featured.jpg", photo: "photo-1600607687644-c7171b42498b", width: 1600 },
  { file: "banners/promo-1.jpg", photo: "photo-1600573472592-401b489b3cdc", width: 1600 },
  { file: "categories/home.jpg", photo: "photo-1586023491664-096eaf398fa1", width: 900 },
  { file: "categories/kitchen-dining.jpg", photo: "photo-1556909114-f6e7ad7d3136", width: 900 },
  { file: "categories/everyday.jpg", photo: "photo-1518455027359-f3f8164ba6bd", width: 900 },
  { file: "categories/travel.jpg", photo: "photo-1501785888041-af3ef285b470", width: 900 },
  { file: "categories/outdoor.jpg", photo: "photo-1416879595882-3373a0480b5b", width: 900 },
  { file: "categories/personal.jpg", photo: "photo-1441986300917-64674bd600d8", width: 900 },
  { file: "categories/wellness.jpg", photo: "photo-1544367567-0f2fcb009e0b", width: 900 },
  { file: "categories/gifts.jpg", photo: "photo-1513885535751-8b9238bd345a", width: 900 },
];

function unsplashUrl(photoId, width) {
  return `https://images.unsplash.com/${photoId}?fm=jpg&q=85&w=${width}&auto=format&fit=crop`;
}

async function download(url) {
  const res = await fetch(url, {
    headers: { "User-Agent": "RNortheastHoldings/1.0 (lifestyle-images)" },
    redirect: "follow",
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 8000) throw new Error("File too small");
  return buf;
}

async function main() {
  let success = 0;
  let failed = 0;
  for (const target of TARGETS) {
    const dest = path.join(PUBLIC, target.file);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    try {
      const buf = await download(unsplashUrl(target.photo, target.width));
      fs.writeFileSync(dest, buf);
      success++;
      console.log(`✓ ${target.file} (${(buf.length / 1024).toFixed(0)}kb)`);
    } catch (err) {
      failed++;
      console.error(`✗ ${target.file}: ${err.message}`);
    }
  }
  console.log(`\nDone: ${success} downloaded, ${failed} failed`);
  if (failed > 0) process.exit(1);
}

main();
