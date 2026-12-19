// Checks the Writing section. Run from the portfolio folder:  node writing/check.mjs
// No dependencies. Exit code 1 means something must be fixed before publishing.
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const errs = [], warns = [];
const read = f => readFileSync(join(root, f), 'utf8');
const block = (html, file) => {
  const a = html.indexOf('<!-- POSTS:START'), b = html.indexOf('<!-- POSTS:END -->');
  if (a < 0 || b < 0 || b < a) { errs.push(`${file}: POSTS:START / POSTS:END markers are missing. Put them back.`); return ''; }
  return html.slice(a, b);
};
const items = s => [...s.matchAll(/<li\b[\s\S]*?<\/li>/g)].map(m => m[0]);
const href = li => (li.match(/href="([^"]+)"/) || [])[1];

// 1. the list pages
const list = block(read('writing.html'), 'writing.html'), home = block(read('index.html'), 'index.html');
const L = items(list), H = items(home);
if (!L.length) errs.push('writing.html: the list has no <li> items.');
if (H.length > 3) errs.push(`index.html: the home page shows ${H.length} essays. Keep at most 3 (the newest).`);
for (const li of L) {
  if (!/class="when"/.test(li)) errs.push(`writing.html: an item has no <span class="when">: ${li.slice(0, 90)}`);
  const h = href(li);
  if (h && !h.startsWith('http') && !existsSync(join(root, h))) errs.push(`writing.html links to ${h}, but that file does not exist.`);
}
for (const li of H) {
  const h = href(li);
  if (h && !h.startsWith('http') && !existsSync(join(root, h))) errs.push(`index.html links to ${h}, but that file does not exist.`);
}
const titles = l => l.map(li => (li.match(/<b>(?:<a[^>]*>)?([\s\S]*?)(?:<\/a>)?<\/b>/) || [])[1]);
const lt = titles(L), ht = titles(H);
ht.forEach((t, i) => { if (t !== lt[i]) warns.push(`index.html item ${i + 1} ("${t}") is not item ${i + 1} of writing.html ("${lt[i]}"). The home page should show the same newest essays, in the same order.`); });

// 2. each essay
const banned = [
  [/lucide/i, 'uses Lucide. Phosphor icons only.'],
  [/font-weight\s*:\s*(600|700|800|900|bold)/i, 'uses a heavy font weight. Weights 400 and 500 only.'],
  [/box-shadow\s*:[^;]*(?:rgba|oklch)[^;]*\d+px\s+\d+px/i, 'adds a glow or shadow. Not allowed.'],
  [/\{\{[A-Z_]/, 'still has a {{PLACEHOLDER}}. Replace it.'],
  [/<script\b/i, 'contains a <script>. Essays are plain HTML.'],
  [/(\+91[\s-]?)?\b[6-9]\d{4}[\s-]?\d{5}\b/, 'looks like it contains a phone number. Never publish one.'],
];
const essays = readdirSync(join(root, 'writing')).filter(f => f.endsWith('.html') && !f.startsWith('_'));
for (const f of essays) {
  const s = read(join('writing', f)), n = `writing/${f}`;
  for (const [re, msg] of banned) if (msg && re.test(s)) errs.push(`${n} ${msg}`);
  for (const [re, msg] of [[/<title>[^<]+·\s*Harsha Balakrishnan<\/title>/, 'needs <title>Title · Harsha Balakrishnan</title>'],
    [/<meta name="description" content="[^"{]+">/, 'needs a meta description'],
    [/<time datetime="\d{4}-\d{2}-\d{2}">/, 'needs <time datetime="YYYY-MM-DD">'],
    [/<h1>[^<]+<\/h1>/, 'needs one <h1>'],
    [/href="\.\.\/writing\.html"/, 'needs the back link to ../writing.html']]) if (!re.test(s)) errs.push(`${n} ${msg}.`);
  if ((s.match(/<h1\b/g) || []).length > 1) errs.push(`${n} has more than one <h1>.`);
  if ((s.match(/<blockquote\b/g) || []).length > 1) warns.push(`${n} has more than one pull quote. One amber highlight per screen.`);
  if (!L.some(li => href(li) === `writing/${f}`)) warns.push(`${n} exists but writing.html does not link to it (fine for a draft).`);
  for (const m of s.matchAll(/<img[^>]+src="([^"]+)"/g)) {
    if (!/alt="[^"]+"/.test(m[0])) errs.push(`${n}: image ${m[1]} needs alt text.`);
    if (!m[1].startsWith('http') && !existsSync(join(root, 'writing', m[1]))) errs.push(`${n}: image ${m[1]} does not exist.`);
  }
}

warns.forEach(w => console.log('warn  ' + w));
errs.forEach(e => console.log('FAIL  ' + e));
console.log(errs.length ? `\n${errs.length} problem(s). Fix them before publishing.` : `\nWriting checks passed: ${L.length} listed, ${essays.length} essay file(s).`);
process.exit(errs.length ? 1 : 0);
