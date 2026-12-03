// Entry program for make.fun bounty boost-x-daily-20261203-0800 (Node 22,
// standard library only). It reads POSTS.json from the repository root,
// validates it, and copies it byte-for-byte to /output/POSTS.json.
//
// POSTS.json must be {"posts": [...]} with 1 to 4 addresses of your own
// posts on X, each a quote of, or a direct reply to, a different one of
// make.fun's pool posts. Accepted forms:
//   https://x.com/<handle>/status/<id>
//   https://twitter.com/<handle>/status/<id>
// (www. or mobile. prefixes, and /i/web/status/<id>, are accepted too.)
// Duplicates (same status id twice, in any address form) are rejected, and
// so is the placeholder address this repository ships with — replace
// POSTS.json with your real posts' addresses before you submit.
//
// The output directory is NEVER removed itself: the grader mounts /output,
// so deleting it fails. Only the files inside it are cleared, one by one,
// before the fresh copy is written.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

// A status URL is accepted when it points at x.com or twitter.com (with an
// optional www./mobile. prefix), has a /status/<digits> or
// /i/web/status/<digits> path, and its id is a real (non-zero) status id.
const STATUS_URL = /^(?:https?:\/\/)?(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/(?:i\/web\/status\/(\d+)|[^/?#]+\/status\/(\d+))(?:[?#].*)?$/;

function statusId(url: unknown): string {
  if (typeof url !== 'string') fail(`POSTS.json entry is not a string: ${JSON.stringify(url)}`);
  const match = STATUS_URL.exec(url.trim());
  if (!match) fail(`not a valid X status URL: ${url}`);
  const id = match[1] ?? match[2];
  if (id === '0') fail(`placeholder status id in POSTS.json: ${url}`);
  return id;
}

const postsPath = join(BOT_DIR, 'POSTS.json');
if (!existsSync(postsPath)) fail(`POSTS.json not found in ${BOT_DIR}`);

let parsed: unknown;
try {
  parsed = JSON.parse(readFileSync(postsPath, 'utf8'));
} catch (err) {
  fail(`POSTS.json is not valid JSON: ${(err as Error).message}`);
}

if (typeof parsed !== 'object' || parsed === null || !Array.isArray((parsed as { posts?: unknown }).posts)) {
  fail('POSTS.json must be an object of the form {"posts": [...]}');
}
const posts = (parsed as { posts: unknown[] }).posts;
if (posts.length < 1 || posts.length > 4) {
  fail(`POSTS.json must name 1 to 4 posts, got ${posts.length}`);
}

const seen = new Set<string>();
for (const url of posts) {
  const id = statusId(url);
  if (seen.has(id)) fail(`duplicate post in POSTS.json: ${url}`);
  seen.add(id);
  if (typeof url === 'string' && url.includes('placeholder')) {
    fail(`placeholder address in POSTS.json: ${url}`);
  }
}

// Clear the CONTENTS of the output directory only — never the directory
// itself (the grader mounts /output, so removing it fails with EBUSY).
mkdirSync(OUTPUT_DIR, { recursive: true });
for (const entry of readdirSync(OUTPUT_DIR)) {
  const target = join(OUTPUT_DIR, entry);
  rmSync(target, { recursive: statSync(target).isDirectory(), force: true });
}

try {
  copyFileSync(postsPath, join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  fail(`POSTS.json could not be copied to ${OUTPUT_DIR}: ${(err as Error).message}`);
}

console.log(`main.ts: copied ${posts.length} validated post(s) to ${join(OUTPUT_DIR, 'POSTS.json')}`);
