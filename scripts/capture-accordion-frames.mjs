import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const baseDir = path.join(root, 'docs/accordion-frames');
const url = process.env.V3_URL || 'http://localhost:5174/v3/';

const tasks = [
  { id: 'ai-agent', title: 'Let AI take the easy ones' },
  { id: 'knowledge', title: 'Keep answers consistent' },
  { id: 'copilot', title: 'Give everyone a copilot' },
  { id: 'ticket', title: 'Try a real ticket' },
  { id: 'team', title: 'Bring in your team' },
];

const FRAME_TIMES = [0, 40, 80, 120, 160, 200, 240, 280, 320, 360, 420, 500, 700, 1200, 2000];

async function main() {
  fs.mkdirSync(baseDir, { recursive: true });

  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });

  await page.goto(url, { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'Trial launchpad', exact: true }).click();
  await page.waitForTimeout(300);
  await page.addStyleTag({
    content: '[aria-label="Prototype navigation"] { display: none !important; }',
  });

  const results = [];

  for (const task of tasks) {
    const taskDir = path.join(baseDir, task.id);
    fs.mkdirSync(taskDir, { recursive: true });

    // Fresh launchpad state for each task
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: 'Trial launchpad', exact: true }).click();
    await page.waitForTimeout(300);
    await page.addStyleTag({
      content: '[aria-label="Prototype navigation"] { display: none !important; }',
    });

    const taskCollapse = page.locator(`[data-task-id="${task.id}"] button[aria-label="Collapse"]`);
    if ((await taskCollapse.count()) > 0) {
      await taskCollapse.click({ force: true });
      await page.waitForTimeout(450);
    }

    await page
      .locator(`[data-task-id="${task.id}"] button[aria-expanded="false"]`)
      .first()
      .click({ force: true });

    for (let i = 0; i < FRAME_TIMES.length; i++) {
      if (i > 0) await page.waitForTimeout(FRAME_TIMES[i] - FRAME_TIMES[i - 1]);
      const accordion = page.locator(`[data-task-id="${task.id}"]`);
      await accordion.screenshot({
        path: path.join(taskDir, `frame-${String(i).padStart(3, '0')}.png`),
      });
    }

    results.push({ id: task.id, title: task.title, frames: FRAME_TIMES.length });
    console.log(`Captured ${task.id}: ${FRAME_TIMES.length} frames`);
  }

  await browser.close();
  console.log(JSON.stringify(results, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
