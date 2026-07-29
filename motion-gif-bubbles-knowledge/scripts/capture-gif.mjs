import { chromium } from '@playwright/test';
import { execSync } from 'node:child_process';
import { copyFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const framesDir = path.join(root, 'frames');
const outputGif = path.join(root, 'output', 'animation-bubbles-knowledge.gif');
const htmlPath = path.join(root, 'index.html');

const FPS = 15;
const HOLD_END_MS = 3200;
const HOLD_FRAMES = 20;
const ANIMATION_FRAME_COUNT = Math.floor((HOLD_END_MS / 1000) * FPS);
const TOTAL_FRAME_COUNT = ANIMATION_FRAME_COUNT + 1 + HOLD_FRAMES;

async function captureFrame(page, frameIndex, timeMs) {
  await page.evaluate((t) => window.seekTo(t), timeMs);
  await page.waitForTimeout(20);
  const framePath = path.join(framesDir, `frame-${String(frameIndex).padStart(4, '0')}.png`);
  await page.locator('#stage').screenshot({ path: framePath, omitBackground: true });
  process.stdout.write(`Captured frame ${frameIndex + 1}/${TOTAL_FRAME_COUNT} @ ${timeMs}ms\r`);
  return framePath;
}

async function main() {
  if (existsSync(framesDir)) {
    rmSync(framesDir, { recursive: true, force: true });
  }
  mkdirSync(framesDir, { recursive: true });
  mkdirSync(path.dirname(outputGif), { recursive: true });

  const browser = await chromium.launch();
  const page = await browser.newPage({
    viewport: { width: 520, height: 760 },
    deviceScaleFactor: 1,
  });

  await page.goto(`file://${htmlPath}`);
  await page.waitForFunction(() => typeof window.seekTo === 'function');
  await page.waitForFunction(() =>
    [...document.querySelectorAll('img')].every((img) => img.complete && img.naturalWidth > 0),
  );
  await page.evaluate(() => {
    window.__CAPTURE_MODE__ = true;
  });

  let frameIndex = 0;
  for (let i = 0; i < ANIMATION_FRAME_COUNT; i += 1) {
    const timeMs = Math.round((i / FPS) * 1000);
    await captureFrame(page, frameIndex, timeMs);
    frameIndex += 1;
  }

  const finalFramePath = await captureFrame(page, frameIndex, HOLD_END_MS);
  frameIndex += 1;

  for (let h = 0; h < HOLD_FRAMES; h += 1) {
    const holdPath = path.join(framesDir, `frame-${String(frameIndex).padStart(4, '0')}.png`);
    copyFileSync(finalFramePath, holdPath);
    process.stdout.write(`Captured frame ${frameIndex + 1}/${TOTAL_FRAME_COUNT} @ ${HOLD_END_MS}ms (hold)\r`);
    frameIndex += 1;
  }

  await browser.close();
  console.log('\nAssembling GIF with ffmpeg...');

  execSync(
    `ffmpeg -y -framerate ${FPS} -i "${framesDir}/frame-%04d.png" -vf "split[s0][s1];[s0]palettegen=max_colors=128:reserve_transparent=1[p];[s1][p]paletteuse=alpha_threshold=128:dither=bayer:bayer_scale=3" -loop -1 "${outputGif}"`,
    { stdio: 'inherit' },
  );

  console.log(`GIF saved to ${outputGif} (${TOTAL_FRAME_COUNT} frames, holds on final frame)`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
