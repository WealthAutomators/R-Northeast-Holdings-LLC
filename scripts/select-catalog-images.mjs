/**
 * Read-only against the shared product library.
 * Picks semantically matched assets and copies them into public/products/.
 */
import { copyFileSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  absolutePath,
  pick,
} from "/Users/solomon/Documents/Ecommerce-Product-Library/scripts/select-image.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DEST = join(ROOT, "public/products");

const CONCEPTS = [
  // Reused ~20%
  { slug: "electric-kettle", query: "kettle", fallbacks: ["electric kettle"] },
  { slug: "coffee-grinder", query: "coffee grinder" },
  { slug: "bath-towel-set", query: "bath towel" },
  { slug: "standing-desk-lamp", query: "desk light", fallbacks: ["table lamp", "desk lamp"] },
  { slug: "leather-wallet", query: "wallet" },
  { slug: "yoga-mat", query: "yoga mat" },
  { slug: "essential-oil-diffuser", query: "home fragrance diffuser", fallbacks: ["essential oils"] },
  { slug: "sunglasses-classic", query: "sunglasses" },

  // Home
  { slug: "hearth-throw-blanket", query: "throw blanket" },
  { slug: "millwork-table-lamp", query: "table lamp" },
  { slug: "stoneware-floor-vase", query: "vase", fallbacks: ["bud vase"] },
  { slug: "charcoal-art-print", query: "art print" },
  { slug: "wool-lounge-cushion", query: "cushion" },
  { slug: "woven-storage-basket", query: "storage basket" },
  { slug: "entry-wall-hooks", query: "wall hooks" },
  { slug: "linen-bedding-set", query: "bedding set" },

  // Kitchen & dining
  { slug: "stoneware-dinner-plates", query: "dinner plate" },
  { slug: "stem-wine-glasses", query: "wine glass" },
  { slug: "walnut-cutting-board", query: "cutting board" },
  { slug: "everyday-ceramic-mug", query: "mug" },
  { slug: "glazed-serving-bowl", query: "serving bowl" },
  { slug: "brushed-flatware-set", query: "flatware" },
  { slug: "porcelain-teapot", query: "teapot" },
  { slug: "oak-serving-tray", query: "serving tray" },

  // Entertaining
  { slug: "beeswax-pillar-candle", query: "candle" },
  { slug: "walnut-chess-set", query: "chess set" },
  { slug: "cocktail-shaker-set", query: "shaker set" },

  // Workspace
  { slug: "linen-bound-notebook", query: "notebook" },
  { slug: "brass-desk-pen", query: "pen" },
  { slug: "cloth-weekly-planner", query: "planner" },
  { slug: "aluminum-laptop-stand", query: "laptop stand" },

  // Travel
  { slug: "canvas-weekender-bag", query: "weekender bag" },
  { slug: "leather-document-cover", query: "document cover" },
  { slug: "brass-luggage-tag", query: "luggage tag" },
  { slug: "insulated-travel-tumbler", query: "travel tumbler" },

  // Apparel
  { slug: "merino-crew-sweater", query: "sweater" },
  { slug: "wool-watch-cap", query: "beanie" },
  { slug: "merino-wrap-scarf", query: "scarf" },
  { slug: "field-overshirt", query: "overshirt" },

  // Accessories
  { slug: "saddle-leather-belt", query: "belt" },
  { slug: "analog-wristwatch", query: "watch" },
  { slug: "compact-rain-umbrella", query: "umbrella" },

  // Personal
  { slug: "olive-oil-soap-bar", query: "soap bar" },
  { slug: "travel-grooming-set", query: "grooming set" },
  { slug: "botanical-eau-de-parfum", query: "perfume" },

  // Outdoor living
  { slug: "patio-lantern", query: "lantern" },
  { slug: "weekend-picnic-blanket", query: "picnic blanket" },
  { slug: "garden-hammock", query: "hammock" },
  { slug: "insulated-field-bottle", query: "insulated bottle" },

  // Wellness + gifts + limited tech
  { slug: "cork-yoga-block", query: "yoga block" },
  { slug: "curated-gift-box", query: "gift box" },
  { slug: "porcelain-tea-set", query: "tea set" },
  { slug: "analog-alarm-clock", query: "alarm clock" },
  { slug: "espresso-cup-pair", query: "espresso cup" },
];

const STYLE_TRIES = [undefined, "editorial", "premium", "modern", "minimal", "neutral", "lifestyle"];

function pickAsset(query, avoid, seed) {
  for (const style of STYLE_TRIES) {
    const hit = pick(query, {
      avoid,
      seed,
      ...(style ? { style } : {}),
    });
    if (hit) return hit;
  }
  return pick(query, { avoid, seed });
}

mkdirSync(DEST, { recursive: true });

const avoid = [];
const usedPaths = new Set();
const results = [];
const failures = [];

for (let i = 0; i < CONCEPTS.length; i++) {
  const concept = CONCEPTS[i];
  const queries = [concept.query, ...(concept.fallbacks || [])];
  let asset = null;

  for (const q of queries) {
    asset = pickAsset(q, avoid, 4100 + i * 17);
    if (asset && !usedPaths.has(asset.path)) break;
    if (asset && usedPaths.has(asset.path)) {
      asset = pick(q, { avoid: [...avoid, asset.id], seed: 9100 + i * 13 });
      if (asset && !usedPaths.has(asset.path)) break;
    }
    asset = null;
  }

  if (!asset) {
    failures.push(concept);
    console.error(`NO MATCH: ${concept.slug} (${concept.query})`);
    continue;
  }

  avoid.push(asset.id);
  usedPaths.add(asset.path);

  const ext = asset.filename.split(".").pop();
  const destName = `${concept.slug}-1.${ext}`;
  const destPath = join(DEST, destName);
  const src = absolutePath(asset);
  if (!existsSync(src)) {
    failures.push(concept);
    console.error(`MISSING FILE: ${src}`);
    continue;
  }
  copyFileSync(src, destPath);

  results.push({
    slug: concept.slug,
    query: concept.query,
    assetId: asset.id,
    libraryName: asset.name,
    productType: asset.productType,
    category: asset.category,
    subcategory: asset.subcategory,
    description: asset.description,
    visualDescription: asset.visualDescription,
    tags: asset.tags,
    materials: asset.materials,
    designTags: asset.designTags,
    attributes: asset.attributes,
    image: `/products/${destName}`,
    sourcePath: asset.path,
  });

  console.log(`${concept.slug.padEnd(32)} ← ${asset.id}  ${asset.name}  ${asset.path}`);
}

writeFileSync(
  join(ROOT, "scripts/catalog-selection.json"),
  JSON.stringify({ generatedAt: new Date().toISOString(), count: results.length, results, failures }, null, 2)
);

console.log(`\nSelected ${results.length}/${CONCEPTS.length}. Failures: ${failures.length}`);
if (failures.length) process.exit(1);
