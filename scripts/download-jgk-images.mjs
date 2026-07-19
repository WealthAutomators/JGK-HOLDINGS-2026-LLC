/**
 * Downloads curated Unsplash imagery for JGK HOLDINGS 2026 LLC.
 * Uses direct CDN URLs (no API key required). Run locally before commit.
 *
 * Usage: node scripts/download-jgk-images.mjs
 */
import fs from "fs";
import path from "path";
import https from "https";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const PUBLIC = path.join(ROOT, "public");

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function download(url, dest) {
  return new Promise((resolve, reject) => {
    ensureDir(path.dirname(dest));
    const file = fs.createWriteStream(dest);
    https
      .get(url, { headers: { "User-Agent": "JGK-Holdings-ImageScript/1.0" } }, (res) => {
        if (res.statusCode && res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          file.close();
          fs.unlinkSync(dest);
          return download(res.headers.location, dest).then(resolve).catch(reject);
        }
        if (res.statusCode !== 200) {
          file.close();
          fs.unlinkSync(dest);
          return reject(new Error(`HTTP ${res.statusCode} for ${url}`));
        }
        res.pipe(file);
        file.on("finish", () => file.close(resolve));
      })
      .on("error", (err) => {
        try {
          fs.unlinkSync(dest);
        } catch {}
        reject(err);
      });
  });
}

function unsplash(id, w = 1200) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;
}

const DOWNLOADS = [
  // Magazine hero
  ["hero/magazine-feature.jpg", unsplash("photo-1441986300917-64674bd600d8", 1600)],
  ["hero/panel-home.jpg", unsplash("photo-1616486338812-3dadae4b4ace", 900)],
  ["hero/panel-tech.jpg", unsplash("photo-1519389950473-47ba0277781c", 900)],
  ["hero/panel-deals.jpg", unsplash("photo-1607082348824-0a96f2a4b9da", 900)],
  ["hero/panel-workspace.jpg", unsplash("photo-1497366216548-37526070297c", 900)],

  // Departments / editorial
  ["banners/kitchen-dept.jpg", unsplash("photo-1556911220-e15b29be8c8f", 1200)],
  ["banners/editorial.jpg", unsplash("photo-1556742049-0cfed4f6a45d", 1400)],
  ["banners/about.jpg", unsplash("photo-1556740749-887f6717d7e4", 1400)],
  ["banners/featured.jpg", unsplash("photo-1483985988355-763728e1935b", 1400)],

  // Brand spotlight
  ["brands/novapulse.jpg", unsplash("photo-1546435770-a3e426bf472b", 1000)],
  ["brands/harbor-hearth.jpg", unsplash("photo-1556912173-46c336c7fd55", 1000)],
  ["brands/aetherglow.jpg", unsplash("photo-1596462502278-27bfdc403348", 1000)],
  ["brands/phantomx.jpg", unsplash("photo-1542751371-adc38448a05e", 1000)],
  ["brands/trailform.jpg", unsplash("photo-1517836357463-d25dfeac3438", 1000)],
  ["brands/lumendesk.jpg", unsplash("photo-1497366811353-6870744d04b2", 1000)],

  // New product imagery (~40%)
  ["products/smart-led-strip-1.jpg", unsplash("photo-1558618666-fcd25c85cd64", 1000)],
  ["products/smart-led-strip-2.jpg", unsplash("photo-1558002038-1055907df827", 1000)],
  ["products/espresso-machine-1.jpg", unsplash("photo-1517668808822-9ebb02f2a0e6", 1000)],
  ["products/espresso-machine-2.jpg", unsplash("photo-1495474472287-4d71bcdd2085", 1000)],
  ["products/ceramic-cookware-1.jpg", unsplash("photo-1556910103-1c02745aae4d", 1000)],
  ["products/ceramic-cookware-2.jpg", unsplash("photo-1556910103-1c02745aae4d", 1000)],
  ["products/balance-bike-1.jpg", unsplash("photo-1596462502278-27bfdc403348", 1000)],
  ["products/balance-bike-2.jpg", unsplash("photo-1503454537195-1dcabb73ffb9", 1000)],
  ["products/storage-cubes-1.jpg", unsplash("photo-1595428774223-ef52624120d2", 1000)],
  ["products/storage-cubes-2.jpg", unsplash("photo-1595428774223-ef52624120d2", 1000)],
  ["products/makeup-brushes-1.jpg", unsplash("photo-1512496015851-a90fb38ba796", 1000)],
  ["products/makeup-brushes-2.jpg", unsplash("photo-1522335789203-aabd1fc54bc9", 1000)],
  ["products/water-bottle-1.jpg", unsplash("photo-1602143407151-7111542de6e8", 1000)],
  ["products/water-bottle-2.jpg", unsplash("photo-1523362628745-0c100150b504", 1000)],
  ["products/laptop-stand-1.jpg", unsplash("photo-1527864550417-7fd91fc51a46", 1000)],
  ["products/laptop-stand-2.jpg", unsplash("photo-1496181133206-80ce9b88a853", 1000)],
  ["products/travel-pillow-1.jpg", unsplash("photo-1631049307264-da0ec9d70304", 1000)],
  ["products/travel-pillow-2.jpg", unsplash("photo-1631049307264-da0ec9d70304", 1000)],
  ["products/camping-lantern-1.jpg", unsplash("photo-1478131143081-80f7f84ca84d", 1000)],
  ["products/camping-lantern-2.jpg", unsplash("photo-1478131143081-80f7f84ca84d", 1000)],
  ["products/wireless-charger-1.jpg", unsplash("photo-1586816879360-004f5b0c51e5", 1000)],
  ["products/wireless-charger-2.jpg", unsplash("photo-1586816879360-004f5b0c51e5", 1000)],
  ["products/over-ear-headphones-1.jpg", unsplash("photo-1505740420928-5e560c06d30e", 1000)],
  ["products/over-ear-headphones-2.jpg", unsplash("photo-1484704849700-f032a568e944", 1000)],

  // Fresh category images for featured depts
  ["categories/electronics.jpg", unsplash("photo-1498049794561-7780e7231661", 1000)],
  ["categories/home-kitchen.jpg", unsplash("photo-1556912172-45b7abe8b7e1", 1000)],
  ["categories/gaming.jpg", unsplash("photo-1612287230202-1ff1d85d1bdf", 1000)],
  ["categories/fashion-accessories.jpg", unsplash("photo-1445205170230-053b83016050", 1000)],
  ["categories/sports-outdoors.jpg", unsplash("photo-1571902943202-507ec2618e8f", 1000)],
];

async function main() {
  console.log(`Downloading ${DOWNLOADS.length} images for JGK HOLDINGS 2026 LLC...`);
  let ok = 0;
  let fail = 0;
  for (const [rel, url] of DOWNLOADS) {
    const dest = path.join(PUBLIC, rel);
    try {
      await download(url, dest);
      ok += 1;
      console.log(`✓ ${rel}`);
    } catch (err) {
      fail += 1;
      console.error(`✗ ${rel}: ${err.message}`);
    }
  }
  console.log(`Done. ${ok} ok, ${fail} failed.`);
}

main();
