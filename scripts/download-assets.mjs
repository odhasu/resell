import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = fileURLToPath(new URL(".", import.meta.url));
const PUBLIC = join(__dirname, "..", "public");
const BASE = "https://mastery.jacobresells.com";

const ASSETS = [
  { url: `${BASE}/images/six-figures-screenshot.jpg`, dest: "images/six-figures-screenshot.jpg" },
  { url: `${BASE}/images/17k-month-screenshot.jpg`, dest: "images/17k-month-screenshot.jpg" },
  { url: `${BASE}/images/theo-1.jpg`, dest: "images/theo-1.jpg" },
  { url: `${BASE}/images/theo-2.jpg`, dest: "images/theo-2.jpg" },
  { url: `${BASE}/images/theo-3.jpg`, dest: "images/theo-3.jpg" },
  { url: `${BASE}/images/elliot-1.jpg`, dest: "images/elliot-1.jpg" },
  { url: `${BASE}/images/elliot-2.jpg`, dest: "images/elliot-2.jpg" },
  { url: `${BASE}/images/before-after-1.mp4`, dest: "videos/before-after-1.mp4" },
  { url: `${BASE}/images/before-after-2.mp4`, dest: "videos/before-after-2.mp4" },
  // Wistia thumbnail
  { url: "https://embed-ssl.wistia.com/deliveries/6e62a8765372c30e1510bfb4a772008e.webp?image_crop_resized=1920x1080", dest: "images/wistia-thumbnail.webp" },
];

async function download(url, destPath) {
  const fullPath = join(PUBLIC, destPath);
  mkdirSync(join(fullPath, ".."), { recursive: true });

  console.log(`Downloading ${url} -> ${destPath}`);
  const res = await fetch(url);
  if (!res.ok) {
    console.error(`  FAILED: ${res.status} ${res.statusText}`);
    return false;
  }
  const buf = Buffer.from(await res.arrayBuffer());
  writeFileSync(fullPath, buf);
  console.log(`  OK: ${(buf.length / 1024).toFixed(1)} KB`);
  return true;
}

async function main() {
  // Download in parallel batches of 4
  const BATCH = 4;
  let ok = 0;
  let fail = 0;

  for (let i = 0; i < ASSETS.length; i += BATCH) {
    const batch = ASSETS.slice(i, i + BATCH);
    const results = await Promise.all(
      batch.map((a) => download(a.url, a.dest))
    );
    ok += results.filter(Boolean).length;
    fail += results.filter((r) => !r).length;
  }

  console.log(`\nDone: ${ok} downloaded, ${fail} failed`);
}

main().catch(console.error);
