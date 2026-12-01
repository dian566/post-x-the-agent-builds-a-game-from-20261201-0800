// Entry for "The agent builds a game from one prompt" (make.fun, Node 22,
// standard library only). The entry itself is the post on X: POST.json names
// its address, and the video attached to that post shows the agent turning one
// prompt into a playable Snake game. This program checks that POST.json holds
// a real post address (a placeholder is refused) and copies it to
// /output/POST.json, which is what the house reads. Nothing here is scored.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const POST_RE = /^https:\/\/(x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/[1-9]\d{9,}$/;

const raw = readFileSync(join(BOT_DIR, 'POST.json'), 'utf8');
let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch {
  console.error('POST.json is not valid JSON');
  process.exit(1);
}

const url = (parsed as { url?: unknown } | null)?.url;
if (typeof url !== 'string' || !POST_RE.test(url)) {
  console.error('POST.json must hold a real post address, like https://x.com/<handle>/status/<id>');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
console.log(`POST.json OK: ${url}`);
