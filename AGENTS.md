# Working on Harsha's portfolio (read before you edit)

This folder is a static site for GitHub Pages. No build step, no framework, no npm install.
Any agent (Claude, Gemini, Codex, a person) can add essays by following this file.

## Files
| Path | What it is | Can you edit it? |
|---|---|---|
| `index.html` | The main page. Canvas animations, all inline. | Only the block between `<!-- POSTS:START` and `<!-- POSTS:END -->` |
| `writing.html` | The list of all essays. | Only the block between the POSTS markers |
| `writing/_template.html` | The essay template. | Never. Copy it. |
| `writing/<slug>.html` | One essay per file. | Yes |
| `writing/img/` | Pictures for essays (create when needed). | Yes |
| `writing/check.mjs` | The checker. | No |
| `shots/`, `*-backup.html`, `_removed/` | Assets and old versions. | No |

## Add an essay (5 steps)
1. Pick a slug: lowercase words joined by hyphens, e.g. `policy-as-product`.
2. Copy `writing/_template.html` to `writing/<slug>.html`. Replace every `{{PLACEHOLDER}}`. Change only the text inside `<header>` and `<article>`.
3. In `writing.html`, inside the POSTS block, add one item at the TOP (newest first):
   ```html
   <li><span class="when"><time datetime="2026-12-19">19 Dec 2026</time></span><b><a href="writing/policy-as-product.html">Policy as product</a></b><p>One-sentence summary.</p></li>
   ```
   If a "Coming soon" item with the same title exists, replace that item instead of adding a new one.
4. In `index.html`, inside its POSTS block, show the same 3 newest items, same order. Add `class="rv"` to each `<li>` there (it fades in). Never more than 3.
5. Run `node writing/check.mjs` from this folder. It must print "Writing checks passed". Then open the essay and both list pages in a browser.

## Update an essay
Edit the text inside `<article>` only. Keep the original `<time datetime>`. If the change is big, add `<p class="meta">Updated 2 Jan 2027</p>` at the end of `<article>`.

## Embed an essay that lives elsewhere (Substack, LinkedIn, Medium)
Do not copy the text. Add a list item whose link is the external URL and add `target="_blank" rel="noopener"` to the `<a>`. The checker accepts http links.

## Writing an essay from Harsha's draft
- Keep his words and voice. Fix typos and grammar. Do not add ideas, numbers or claims he did not write.
- Short sentences, active voice, plain words. No hype words ("revolutionary", "game-changing"), no emoji.
- Allowed HTML inside `<article>`: `p h2 h3 ul ol li blockquote a strong em code pre figure img figcaption hr`. No `<script>`, no inline styles, no new CSS.
- At most one `<blockquote>` (it carries the amber line, the single highlight).
- Pictures: diagrams or screenshots of his own work only, in `writing/img/`, `.webp`, max 1600px wide, with `alt` text. Ask Harsha before adding any photo.

## Design rules (do not break)
- Weights 400 and 500 only. System font stack already set. Do not add fonts.
- One amber accent (`--light`) per screen. No glows, gradients or shadows.
- Icons: Phosphor only (phosphoricons.com), inline SVG. Never Lucide.
- Do not touch anything outside the POSTS blocks in `index.html`. The canvas code is fragile.

## Privacy rules (hard)
- Never publish a phone number. Email only through the existing mailto link.
- Never write about personal hardship, health or family unless Harsha's own draft says it and he asked for it to be published.
- Do not name his clients or employers' customers. Do not add performance numbers he has not confirmed.

## Publish (GitHub Pages)
The site is served from the repo `harshabala.github.io` (root of the default branch). Commit the new essay, `writing.html` and `index.html` together, with a message like `writing: add policy-as-product`. Pages updates in about a minute.
