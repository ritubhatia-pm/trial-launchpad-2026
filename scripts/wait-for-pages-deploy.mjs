#!/usr/bin/env node
/**
 * Wait until the "Deploy GitHub Pages" workflow for a commit succeeds.
 *
 * Usage:
 *   node scripts/wait-for-pages-deploy.mjs [sha] [--path /v13/engagement/]
 *
 * Exit 0 only after the workflow concludes successfully. Prints the share URL.
 */
import { execFileSync } from 'node:child_process';
import { setTimeout as sleep } from 'node:timers/promises';

const PAGES_ORIGIN = 'https://shiny-barnacle-pzl793m.pages.github.io';
const WORKFLOW = 'Deploy GitHub Pages';
const POLL_MS = 4000;
const MAX_WAIT_MS = 8 * 60 * 1000;

function sh(cmd, args, opts = {}) {
  return execFileSync(cmd, args, {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
    ...opts,
  }).trim();
}

function parseArgs(argv) {
  let sha = null;
  let path = '/';
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--path') {
      path = argv[i + 1] || '/';
      i += 1;
      continue;
    }
    if (!arg.startsWith('-') && !sha) sha = arg;
  }
  return { sha, path };
}

function normalizePath(path) {
  if (!path || path === '/') return '/';
  return path.startsWith('/') ? path : `/${path}`;
}

function findRunId(sha) {
  // `gh run list --commit` is unreliable for some push-triggered runs; list
  // recent workflow runs and match headSha locally instead.
  const raw = sh('gh', [
    'run',
    'list',
    '--workflow',
    WORKFLOW,
    '--limit',
    '20',
    '--json',
    'databaseId,status,conclusion,url,createdAt,headSha',
  ]);
  const runs = JSON.parse(raw || '[]').filter(
    (run) => run.headSha === sha || run.headSha?.startsWith(sha.slice(0, 7)),
  );
  if (!runs.length) return null;
  // Prefer in-progress, else newest.
  const active = runs.find((run) => run.status !== 'completed');
  return active || runs[0];
}

async function main() {
  const { sha: shaArg, path: pathArg } = parseArgs(process.argv.slice(2));
  const sha = shaArg || sh('git', ['rev-parse', 'HEAD']);
  const short = sha.slice(0, 7);
  const path = normalizePath(pathArg);
  const shareUrl = `${PAGES_ORIGIN}${path}${path.includes('?') ? '&' : '?'}v=${short}`;

  console.log(`Waiting for GitHub Pages deploy of ${short}…`);

  const started = Date.now();
  let run = null;

  while (Date.now() - started < MAX_WAIT_MS) {
    run = findRunId(sha);
    if (run) break;
    await sleep(POLL_MS);
  }

  if (!run) {
    console.error(
      `No "${WORKFLOW}" run found for ${short} within ${MAX_WAIT_MS / 1000}s. Did the push reach origin/main?`,
    );
    process.exit(1);
  }

  console.log(`Found run ${run.databaseId} (${run.status}) ${run.url}`);

  if (run.status !== 'completed') {
    // Watch for progress, but do not trust watch's exit code alone — it can
    // non-zero even when the run later reports success.
    try {
      sh('gh', ['run', 'watch', String(run.databaseId)], { stdio: 'inherit' });
    } catch {
      console.warn('gh run watch exited non-zero; verifying conclusion via API…');
    }
  }

  let final = null;
  for (let attempt = 0; attempt < 15; attempt += 1) {
    const raw = sh('gh', [
      'run',
      'view',
      String(run.databaseId),
      '--json',
      'status,conclusion,url',
    ]);
    final = JSON.parse(raw);
    if (final.status === 'completed') break;
    await sleep(POLL_MS);
  }

  if (!final || final.status !== 'completed') {
    console.error(`Pages deploy did not finish in time: ${run.url}`);
    process.exit(1);
  }

  if (final.conclusion !== 'success') {
    console.error(`Pages deploy ended as ${final.conclusion}: ${run.url}`);
    process.exit(1);
  }

  // CDN / private auth can still briefly 404; give the deploy a short settle.
  await sleep(5000);

  console.log('');
  console.log('Pages deploy succeeded.');
  console.log(`Share URL: ${shareUrl}`);
  console.log(
    'Note: this site is private — open while logged into Zendesk GitHub (SSO). Logged-out browsers show a GitHub 404.',
  );
}

main().catch((error) => {
  console.error(error?.message || error);
  process.exit(1);
});
