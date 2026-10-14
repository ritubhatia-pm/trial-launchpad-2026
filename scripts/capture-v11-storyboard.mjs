/**
 * Capture every V11 Swift Finance storyboard frame to docs/v11-storyboard/.
 * Requires: npm run dev (localhost:5173)
 */
import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const outDir = join(root, 'docs/v11-storyboard');
const base = process.env.V11_BASE_URL || 'http://localhost:5173/v11/';

const FRAMES = [
  '01-welcome-title',
  '02-welcome-subline',
  '03-welcome-form-enter',
  '04-welcome-form',
  '05-setup-skeleton-loading-1',
  '06-setup-snapshot',
  '07-setup-snapshot-overlay',
  '08-setup-card-1-loading-2',
  '09-setup-card-2-loading-3',
  '10-setup-cards-3',
  '11-review',
  '12-launchpad-floater',
  '13-launchpad-agent',
];

async function main() {
  await mkdir(outDir, { recursive: true });
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({
    viewport: { width: 1280, height: 900 },
    deviceScaleFactor: 2,
  });

  const manifest = [];
  for (const id of FRAMES) {
    const url = `${base}?v11Frame=${id}`;
    await page.goto(url, { waitUntil: 'networkidle' });
    // Let fonts / word animation settle
    await page.waitForTimeout(id.startsWith('01') ? 1600 : 700);
    const file = `${id}.png`;
    const path = join(outDir, file);
    await page.screenshot({ path, fullPage: false });
    manifest.push({ id, file, url, label: id });
    console.log('captured', id);
  }

  await writeFile(join(outDir, 'manifest.json'), JSON.stringify(manifest, null, 2));
  await browser.close();
  console.log(`Wrote ${FRAMES.length} frames → ${outDir}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
