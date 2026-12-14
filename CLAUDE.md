# Field Guide — project instructions

Open courseware site that teaches sellers and sales engineers to have credible, confident conversations about AI risk and security. Static HTML/CSS/JS, no build step, no framework. Public and free to use (code MIT, content CC0, public domain with no credit asked, since December 13, 2026; see `LICENSE`). Served behind a strict Content-Security-Policy.

Read `docs/handoff.md` first — it explains what's been tried and rejected, the bugs that shaped the rules, and what's blocked. Then `docs/curriculum-plan.md`, which defines all 14 modules, their learning goals, visuals, and interactives.

## Hard rules

1. **No inline JavaScript, ever.** The server enforces `script-src 'self'`. Every page's script lives in `site/assets/js/<page>.js`. No `<script>` blocks in HTML, no `onclick=` attributes. `npm test` fails if you add one.
2. **No third-party hosts.** Fonts are self-hosted in `site/assets/fonts/`. Don't add CDN links, analytics, or external stylesheets.
3. **Run `npm test` before finishing any change.** It checks JS syntax, renders every page in jsdom, exercises the interactives, checks every internal link, and audits CSP compliance.
4. **Don't restructure.** One shared stylesheet (`site/assets/site.css`), one shared component script (`site/assets/site.js`), one HTML file per module in `site/track-N/`. Don't introduce a framework or build tool.

## Structure

```
site/                      the deployable site — copy this folder to the web root
  index.html               hub: all modules grouped by track; module list is the `tracks` array in assets/js/index.js
  concepts.html            term reference; content comes from FG.glossary in assets/site.js
  conversations.html       dissected calls, question bank, practice; arrays in assets/js/conversations.js
  note.html                a note from the author + “What I think right now” (opinions in assets/js/note.js, dated; keep old ones in `was` when you change your mind)
  playbooks.html           one briefing per industry (same skeleton each); data in assets/js/playbooks.js, sources in docs/playbooks/
  track-N/module-N.html    one page per module
  assets/site.css          design system + all component styles
  assets/site.js           FG namespace: theme, progress, and components (see below)
  assets/js/               one script per page
  assets/fonts*            self-hosted Bricolage Grotesque + DM Sans
docs/handoff.md            context and decisions — read first
docs/curriculum-plan.md    the 14-module plan — source of truth for content
docs/scripts/              avatar video scripts, one per module
docs/playbooks/            one source-and-confidence file per industry playbook — every claim on the page is listed there
docs/datasheet/            the one-page data sheet for sellers (datasheet.html → field-guide-datasheet.pdf via scripts/datasheet.sh); update the module list there when it changes
scripts/check.js           the test suite (npm test)
scripts/serve.sh           local preview on http://localhost:8080
scripts/deploy.sh          rsync to the VPS: FG_HOST, FG_DEST (the site's own folder, trailing slash), FG_DRY=1 for a dry run
scripts/fetch-fonts.sh     re-downloads the two font files into site/assets/fonts/ (fonts are committed)
qa-reviews/                an independent review report (Sept 2026)
```

## Design system

- **Type:** Bricolage Grotesque for headings (`h1–h3`, `.key`, `.say p`), DM Sans for body. Body is 18px; don't go smaller.
- **Color:** CSS variables in `site.css`. Each track has a color, set by `data-track="N"` on `<body>`: 1 sky, 2 mint, 3 coral, 4 violet, 5 amber. Use `var(--c)` / `var(--t)` (color / tint) in module pages; never hard-code hex.
- **Light/dark:** every color is a variable with a dark value under `[data-theme="dark"]`. New colors need both.
- **Feel:** warm, colorful, grown-up. Rounded tiles and pill buttons, tinted panels, no drop shadows, no gradients as decoration, no stock imagery, no vendor logos. Motion only in response to the user (hover lift, flip), never on load except the hero.
- **Diagrams:** inline SVG using `var(--…)` colors, one consistent line weight. Interactive markers live *inside* the SVG (`<g class="pt" data-i>`), never absolutely positioned over it.
- **Flip cards:** `.cards.tall .card` is 270px tall (420px under 600px) and the back is flex-centred, so a back that overflows clips its title. When adding or lengthening a card, check the back's scrollHeight ≤ clientHeight at 1200px and 375px, and trim copy rather than raising the height.

## Components (site/assets/site.js)

```js
FG.initModule(id)                        // progress + Watch/Read toggle + complete button; call first on every module page
FG.quiz(".quiz", rightMsg, wrongMsg)     // .opt buttons with data-a="1" on the correct one
FG.flipCards("#el", [{n, s, b?, f?, say?, g?, h?}]) // term / subtitle / back text / f: [[label, text]…] facets / line to say
                                         // g: glyph name (FG.glyph — shield, layers, chart, clipboard, doclock, terminal, target, columns, grid, seal,
                                         // lock, pulse, docs, badge, key, door, list, book, bolt, window, chip, sparkle, cloudq) / h: hook line on the front
FG.hotspots("#fig", "#note", [{t, p, q?}], selector=".pt")   // tappable points → note; highlights .seg[data-i] lines
FG.sortIt("#el", labels[], [{s, a, w}], closing)              // customer quote → pick category, feedback
FG.dial("#el", stops[{n, s?, ...facetKeys}], facets[{k, t, q?}], {ends?, label?, start?, onchange?}) → {set(i)}
                                         // range slider with labelled stops; panel shows each facet per stop;
                                         // onchange(i, stop) lets the page sync a figure (see t2-m4.js ledger)
FG.stepThrough("#el", [{t, p}], {fig?})  // one step at a time with Back/Next and dots; fig's .seg[data-i]
                                         // parts get .active (current) / .done (earlier) — see t3-m8.js scene
FG.multiPick("#el", labels[], [{s, a:[i…], first?, w}], closing, {prompt?, promptFirst?, nextFirst?, yes?, no?})
                                         // tap everyone that applies, then (if first) one to speak to first; reveal marks right/missed/wrong
FG.callWalk("#el", {who, where, setup, turns:[{c, w?} | {moves[], a, rep, why, listen?, no[], m?}], landed}, {readout?, onfinish?})
                                         // a dissected call as an exercise: customer line → pick a move → real line, why, why-not for a wrong pick,
                                         // what to listen for → Continue; ends with where it landed and a tally (see conversations.js).
                                         // w: speaker label on a customer line; m: the module the right move belongs to;
                                         // readout(r) → html appended to the ending, onfinish(r) called with r = {called, of, missed:[{m, move, pick}]}
FG.tests.get/set(id, called, of, label)/all/reset   // best mock-call result per id, localStorage-backed; progress.reset clears it
FG.modules                               // {n: {t, h}}: the fourteen modules by number, paths from the site root
FG.guessReveal("#el", [{q, min, max, step?, answer, al?, fmt?, w}], closing)
                                         // slide to a guess, reveal the real number with the gap drawn (see t3-m7.js)
FG.buildPOV("#el", [{k, t, opts[]}], {template(picks) → html, own?: placeholder | false})
                                         // pick a chip per column or write your own; template assembles the line (see t5-m14.js)
FG.coverageGrid("#el", "#note", {tools[], risks[], cells[[{s:"c"|"p"|"g", w}]]})
                                         // covers / partial / gap grid; tap a cell → note (see t4-m12.js)
FG.glossary                              // the 40 concept definitions in 5 groups — single source for concepts.html and the tooltips below
FG.terms(".mhead p, .goals li, #fmt-read") // marks the first mention of each glossary term (aliases in ALIASES) with a dotted
                                         // underline + hover/tap tooltip; initModule calls it on every module page. Agent and
                                         // training are deliberately not marked (owner's call — well known enough).
FG.progress.get/set/all/reset            // localStorage-backed
```

All components in the curriculum plan are built. Add new ones to `site.js` with the same shape; don't build one-offs inside a page.

## Adding a module

1. Write the full reference script in `docs/scripts/module-NN-slug.md` following the existing format (timed sections, `[ON SCREEN]` cues, "After this, a rep can"). This is the source for the page's Read tab — it's read-length (~7 min), not video-length.
2. Write a separate, short video script in `docs/scripts/module-NN-slug-video.md` — see "Video companions" below. Do not just trim the reference script; write it fresh for the shorter format.
3. Copy `site/track-1/module-2.html` to `site/track-N/module-NN.html`. Set `data-track`, the eyebrow, title, goals, content, quick check, and the "Up next" link.
4. Create `site/assets/js/tN-mNN.js` (see `t1-m2.js`). Call `FG.initModule(NN)` and the components the page uses.
5. In `site/assets/js/index.js`, add `href:"track-N/module-NN.html"` to the module's entry in `tracks` (and remove `draft:true` when it's final).
6. Update the previous module's "Up next" link.
7. Add any new terms to the `glossary` array in `site.js` (concepts.html renders from it) and give them aliases in `ALIASES` so module pages mark them.
8. `npm test`.

## Video companions

Each module's video is a short **companion primer**, not a narrated version of the full module — HyperFrames (the tool used to produce them) is built for short-form motion pieces, not 7-minute narration; two attempts at forcing a full-length cut both compressed to under 2 minutes regardless of prompt wording. The short format is also just better UX on its own merits — the Read tab already carries full depth, so the video's job is to hook someone into it, not replace it.

**Target: 80–100 seconds.** Structure: hook (one sentence) → the single most important idea from the module, usually via the module's key diagram → why it matters to a rep specifically, stated plainly → one sayable line for a live conversation → a short end card pointing to the Read tab for full detail ("Full detail — including X, Y, Z — is in the Read version below"). Do not try to cover everything the module covers; pick the one idea worth 90 seconds and cut the rest. See `docs/scripts/module-01-models-prompts-inference-video.md` for the reference example.

**Before sending a script to compose, check it explicitly frames why the idea belongs to this module's track** — not just a generic hook. Module 6's first draft opened with "every agentic AI pitch sounds the same," which is a fine hook in isolation but never connected to "what customers are building" (its actual track), so the finished video read as disconnected from its own module. A hook can be punchy and still name what the video is actually about.

Produced via the HyperFrames by HeyGen MCP connector (`compose` tool). Brand style, once set on a project, shouldn't need restating on later edits — but check anyway: HyperFrames sometimes drifts back toward its default `blockframe` preset (drop shadows, thick black borders) even when told not to, so verify the actual render before calling a video done. Locked-in style: background `#F6F4EE`, ink `#1E1B2E`, the module's track accent color, Bricolage Grotesque headings / DM Sans body, flat shapes, no drop shadows, voice **Calm Caleb** for every module (consistency matters more than any per-module fit — don't switch voices module to module).

**No images, logos, or brand icons of any kind — typography and flat vector shapes only.** Matches the site's own "no vendor logos" rule above, and for a separate practical reason: HyperFrames will sometimes fetch a company logo for a named product (e.g. "Salesforce," "Microsoft 365") on its own initiative, unrequested, and the fetch reliably renders as a broken-image icon in the final video. State this explicitly in every compose prompt, not just once — it doesn't seem to be a reliable default.

**Landscape must be set at project creation, and restated on every edit.** Converting an existing portrait project to landscape via a follow-up `compose` edit is unreliable — even when an edit explicitly says "keep landscape orientation exactly as already composed," a subsequent edit can still revert to portrait. State `1920x1080, 16:9` explicitly in every single compose call for a project, not just the first — don't assume it persists.

**Dense, multi-item scenes (4+ things at once) are the highest-risk case, and need prescriptive fixes, not descriptive ones.** A scene asked to show four tiles side-by-side has twice come back as a plain stacked text list pinned to a corner, wasting most of the frame. General instructions ("arrange as tiles," "use the full canvas") did not fix this. What did: naming the exact failure to avoid ("this is currently rendering as a stacked list — do not do this") plus concrete pixel dimensions and positions ("four rounded rectangles, ~420×520px, ~30px gaps, horizontally centered as a group"). When a fix doesn't land, get more specific and literal, not more general. If a scene keeps failing after two specific attempts, consider building that diagram from the site's own SVG and having a different tool (e.g. Descript) composite it with narration, rather than continuing to ask HyperFrames to invent the layout from scratch.

**Lower-risk scene shapes, based on results so far:** single-subject visuals (one iceberg, one dial) and 2–3-item comparisons have come back correctly on the first or second attempt. 4+-item grids/lists have needed 2–3 rounds each. This isn't proven, but it's worth choosing simpler scene structures by default for any module whose core idea involves comparing several things at once.

**Even "simple" 2-item comparisons have shown a distinct bug class: connector lines.** On Module 9's before/after scene, a connecting line pointed into empty space with no box at the end, another line crossed directly through a text label instead of routing to its edge, and the two halves of a supposedly matched before/after pair rendered in visibly different styles (one on-brand, one still on the default preset) despite one compose pass already having run. Check explicitly for these three things on any scene with connecting lines/arrows: (1) every line ends at a real labeled box, none pointing into empty space, (2) no line crosses through the middle of a text label, (3) paired/matched elements (a before and an after, two sides of a comparison) use identical styling to each other, not just "on brand" individually.

**Two more failure patterns, seen on Module 6:** (4) a callout/text card can render stacked directly on top of a diagram instead of as its own sequential moment, making both illegible together — diagrams and their explanatory callouts need to be separate beats, never simultaneous overlapping elements; (5) narration sometimes gets split mid-sentence into a standalone on-screen caption (e.g. "IT GOES UP BECAUSE" as its own box), which reads as nonsense in isolation — on-screen text should only ever be complete, self-contained phrases, never a fragment of a longer sentence. Check every on-screen text element in isolation: does it make sense read on its own, with nothing else visible?

**A narration-only edit is not safe from causing visual regressions, even with an explicit "keep the visual as-is" instruction.** On Module 6, a script/narration change (fixing the opening hook's framing) caused a previously-fixed box diagram to revert to the plain stacked-list bug, and caused the sayable-quote callout — which had been rendering correctly as one card — to shatter into multiple disconnected sentence fragments. Treat any edit, including narration-only ones, as a chance for previously-fixed scenes to regress. Re-check the whole video after every edit, not just the part the edit targeted.

**Exact-pixel positioning (the fix that reliably works for layout bugs) needs to account for text wrapping.** On Module 12, specifying "title at y=420, subtitle at y=520" caused an overlap because the title wrapped to two lines and the fixed y=520 landed mid-title. When giving exact coordinates for stacked text elements, say "below the title, however many lines it wraps to, with at least Npx of clear space" rather than a fixed absolute y-coordinate for anything that follows a variable-height element.

**Two things keep recurring across many modules regardless of how many times they're fixed elsewhere: orphaned sentence fragments, and lingering shadows/thick borders.** Check explicitly for both on every project, every time, even ones that seem otherwise fine — they are not a "fixed once, stays fixed" class of bug.

HyperFrames renders are a paid/metered action — confirm credits before queuing edits across many modules at once. Given the pattern above, verify one project fully (orientation, brand colors, no broken images, correct scene layout, full script narrated) before repeating the same prompt structure across the rest of the series. Multiple distinct failure modes have shown up across the videos attempted so far (preset drift, broken orientation conversion, unrequested broken logo fetches, stacked-list scenes) — "it worked once" isn't a safe assumption to build the whole series on; check every project against all of these before calling it done, even when the prompt already asked for everything correctly.

On the module page, the video tab should carry a short caption noting it's a primer, not the whole module — see `site/track-1/module-1.html` for the wording pattern to reuse.

## Writing voice

Plain, direct, confident. Short sentences. Explain to a smart colleague, not a student. No "unlock," "empower," "master," "leverage." Every module ends with a line the rep can actually say in a call, and a recap. A "quick check" should test recognition of a pattern, not recall of a fact. When citing numbers, say where they come from in the script notes.

## Status

- Final: all 14 modules.
- Concepts: 40 terms in 5 groups (the plan's 26 plus memory poisoning, token, model weights, frontier / reasoning / small language / multimodal models, guardrails, jailbreak, human in the loop — owner's pick, Sept 5 2026 — and, from the Sept 7 review, vector database, delegated access, zero data retention, OWASP LLM Top 10 · MITRE ATLAS). Each panel links to the module it goes deeper in. Conversations: question bank of 24 questions in 6 intent groups (Detection — what the SOC would see — added Sept 7), 15 practice scenarios, 7 dissected calls in the call-walk format (the seventh is the head of security operations at an MDR customer; the GRC call now lands on “not this quarter”). Conversations is complete.
- “Read this first” (Sept 5, 2026; retitled Sept 6 from “A note from JC” so it doesn't open on the author): the author's voice at the top of the hub (`.notecard`) and on `note.html`, signed “— JC” at the end, closing with five dated opinions under “Consider this” in the Module 14 shape. Module 14 points back to it. The note is the why; Module 14 is the how. Keep the opinions list alive: date entries, and when one changes, keep the old line in `was` with what changed it.
- Playbooks (Sept 5, 2026): healthcare, financial services, manufacturing, public sector. US rules first with a one-line “beyond the US” per industry; every claim is listed with a source and a confidence flag in `docs/playbooks/`. Statistics are kept off the page; regulations and structures carry it. Each room lists the eight seats from Module 13. Verification pass Sept 7, 2026 (web search; notes appended to each source file): CMMC Phase 2 suspended July 2026, Colorado's AI Act rewritten as SB 26-189 (effective 2027), New York uses its own insurance circular rather than the NAIC bulletin, ONC source attributes cover vendor-built tools only. Re-check the dated items quarterly.
- Test yourself (Sept 7, 2026): a fourth Conversations tab with three ten-turn mock calls (CISO at a hospital system; Chief AI Officer at a bank; head of security operations at a manufacturer), `?tab=test` and `?test=<id>` deep links, Module 14's “Up next.” Every rep turn is tagged with its module; the ending names the modules behind the misses, with links. Best result per call stays in the browser (chip line + one line on the hub). Owner's decisions: a self-check for anyone to use as much as they like; no tracking, no gate, no pass mark, no certificate; Practice stays unscored. The calls are generated: edit `docs/scripts/test-yourself.py` and run it (it writes `site/assets/js/test.js`); don't hand-edit the JS.
- Module review applied (Sept 7, 2026; `docs/module-review-2026-09.md`, handoff “Module review”). Module 13 has eight seats (security operations added; the primer video still says seven, accepted). Module 10 has eight framework cards. Every statistic on the site names its source and year on the page; Module 7's are 57% (TELUS Digital, Feb 2025), 47% and 223/month (Netskope, Jan 2026), $670K (IBM, 2025), re-verified Sept 7, 2026 and due a quarterly revisit with the script notes and iceberg labels. The Playbooks are linked from Modules 2, 3, 4, 7, 10, 11, 13 and 14. Reference scripts in `docs/scripts/` match the pages; keep them in step.
- Module 12 is vendor-agnostic by the owner's decision (Sept 2026): no product names anywhere, ours included. Don't add any.
- Read is the default module tab; Watch holds a short primer with a "Read the module" button under it. Glossary tooltips mark first mentions on every module page (agent and training deliberately unmarked).
- Footer: `main.narrow` keeps its bottom padding and the footer is constrained to the content column on module pages. Don't use a padding shorthand on `.narrow`.

## Videos

Each module's Watch tab holds either the placeholder `<div class="video">…embeds here</div>` or a real player. To wire a module:

1. Drop the file in `site/assets/video/module-NN.mp4` (H.264/AAC, landscape 1920×1080). MP4s are git-ignored and reach the server by rsync only; they are not in this repository.
2. Make a poster from the video's own title card: `ffmpeg -y -ss 1.5 -i site/assets/video/module-NN.mp4 -frames:v 1 -vf "scale=1280:-2" -q:v 4 site/assets/video/module-NN.jpg` (posters are committed).
3. Replace the placeholder with `<video class="video" controls preload="metadata" playsinline poster="../assets/video/module-NN.jpg" src="../assets/video/module-NN.mp4">…fallback link…</video>` and set the caption to "A short primer, not the whole module — the Read tab has the full depth."
4. `npm test` — it link-checks every `video`/`source`/`track` src and poster, so a page wired to a missing file fails the suite (and blocks `deploy.sh`).

Check every file's title card before wiring: exports have arrived misnamed. All 14 modules are wired. If the 1.5 s frame catches a caption crossfade or a lone sentence fragment (Modules 2, 12 and 13 did), pick a clean frame nearby instead.

## Deploy

**Open site.** No access gate: anyone can read it, and search engines may index it. `site/robots.txt` allows all and points at `site/sitemap.xml`; only `404.html` is `noindex`. When you add a page, add it to the sitemap (`npm test` fails otherwise).

`scripts/deploy.sh` rsyncs `site/` to a server with `--delete`, so it refuses to run without `FG_HOST` and an `FG_DEST` that is the site's own folder (at least three path segments, trailing slash, e.g. `/var/www/field-guide/`); `FG_DRY=1` previews. Live at fieldguide.forkthis.ai.
