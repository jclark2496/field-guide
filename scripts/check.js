#!/usr/bin/env node
/* Field Guide test suite: syntax → render every page → exercise interactives → link check → CSP audit.
   Run with `npm test`. Exits non-zero on any failure. */
const { JSDOM, VirtualConsole } = require("jsdom");
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const SITE = path.join(__dirname, "..", "site");
let failures = 0;
const ok = (msg) => console.log("  ✓ " + msg);
const fail = (msg) => { failures++; console.log("  ✗ " + msg); };

// ---------- 1. JS syntax ----------
console.log("\nJS syntax");
const jsFiles = [path.join(SITE, "assets/site.js"), ...fs.readdirSync(path.join(SITE, "assets/js")).map(f => path.join(SITE, "assets/js", f))];
for (const f of jsFiles) {
  try { execFileSync("node", ["--check", f], { stdio: "pipe" }); ok(path.relative(SITE, f)); }
  catch (e) { fail(path.relative(SITE, f) + ": " + e.stderr.toString().split("\n")[0]); }
}

// ---------- helpers ----------
const ls = {};
const shim = { getItem: k => (k in ls ? ls[k] : null), setItem: (k, v) => { ls[k] = String(v); }, removeItem: k => { delete ls[k]; } };
async function load(rel, query) {
  const file = path.join(SITE, rel);
  // A quiet console: page console output is dropped, and jsdom errors reach only our listener. Absolute /assets/… links can't
  // resolve under file:// (jsdom says "Could not load"); the existence check in section 2 covers those on disk, so they're not failures here.
  const vc = new VirtualConsole();
  vc.on("jsdomError", e => { if (!/Could not load/.test(e.message)) fail(rel + ": " + e.message); });
  const dom = new JSDOM(fs.readFileSync(file, "utf8"), {
    runScripts: "dangerously", resources: "usable", pretendToBeVisual: true, url: "file://" + file + (query || ""), virtualConsole: vc,
    beforeParse(w) { Object.defineProperty(w, "localStorage", { value: shim }); w.scrollTo = () => {}; }
  });
  await new Promise(r => dom.window.addEventListener("load", r));
  await new Promise(r => setTimeout(r, 30));
  return dom.window.document;
}
const htmlPages = [];
(function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (e.name.endsWith(".html")) htmlPages.push(path.relative(SITE, p)); } })(SITE);

// The MP4s are not in the repository; they live on the server. With none present (a fresh clone), a missing video
// is reported once instead of failing. In a checkout that holds the videos, a missing one still fails (and blocks deploy.sh).
const HAVE_VIDEO = fs.existsSync(path.join(SITE, "assets/video")) && fs.readdirSync(path.join(SITE, "assets/video")).some(f => f.endsWith(".mp4"));
let noVideo = 0;

(async () => {
  // ---------- 2. Render + links ----------
  console.log("\nPages and links");
  for (const p of htmlPages) {
    const d = await load(p);
    if (!d.querySelector(".site-header") && p !== "404.html") fail(p + ": no header");
    if (d.querySelector(".site-header nav") && !d.querySelector('.site-header nav a[href$="playbooks.html"]')) fail(p + ": nav is missing Playbooks");
    const links = [...d.querySelectorAll("a[href], link[href], script[src], img[src], video[src], source[src], track[src], video[poster]")].flatMap(el => [el.getAttribute("href"), el.getAttribute("src"), el.getAttribute("poster")].filter(Boolean)).filter(h => !/^(https?:|mailto:|data:|#)/.test(h)).map(h => h.split(/[?#]/)[0]);
    let broken = 0;
    for (const h of links) { const t = h.startsWith("/") ? path.join(SITE, h) : path.join(SITE, path.dirname(p), h); if (!fs.existsSync(t)) { if (/\.mp4$/.test(h) && !HAVE_VIDEO) { noVideo++; continue; } fail(p + " → " + h + " (missing)"); broken++; } }
    if (!broken) ok(p + " (" + links.length + " links" + (d.querySelector("video") ? ", video wired" : "") + ")");
  }

  // ---------- 3. Interactives ----------
  console.log("\nInteractives");
  ls["fg-progress"] = "{}";
  let d = await load("index.html");
  const tiles = d.querySelectorAll(".tile").length, live = d.querySelectorAll("a.tile").length;
  tiles === 14 ? ok("hub: 14 tiles, " + live + " live") : fail("hub: expected 14 tiles, got " + tiles);
  d.getElementById("resumeBtn").getAttribute("href") ? ok("hub: resume card links somewhere") : fail("hub: resume card has no link");

  d = await load("track-1/module-1.html");
  d.querySelectorAll(".card").length === 6 ? ok("M1: 6 flip cards") : fail("M1: flip cards missing");
  d.querySelectorAll("#journey .pt")[1].dispatchEvent(new d.defaultView.MouseEvent("click", { bubbles: true }));
  d.getElementById("hsnote").textContent.length > 20 ? ok("M1: hotspot note fills") : fail("M1: hotspot note empty");
  d.getElementById("completeBtn").click();

  d = await load("index.html");
  d.getElementById("ringNum").textContent === "1/14" ? ok("progress persists across pages (1/14)") : fail("progress: expected 1/14, got " + d.getElementById("ringNum").textContent);

  d = await load("track-1/module-2.html");
  {
    const segActive = d.querySelector(".seg button.active");
    segActive && segActive.dataset.fmt === "read" && d.getElementById("fmt-read").classList.contains("active") && !d.getElementById("fmt-video").classList.contains("active") && d.body.dataset.fmt === "read" ? ok("M2: Read tab is the default") : fail("M2: default tab is not Read");
    const readBtn = d.querySelector("#fmt-video [data-fmt='read']");
    readBtn ? ok("M2: Watch tab offers a Read-the-module button") : fail("M2: no Read-the-module button under the video");
    d.querySelector(".seg button[data-fmt='video']").click();
    d.body.dataset.fmt === "video" && d.getElementById("fmt-video").classList.contains("active") ? ok("M2: Watch tab opens and body carries data-fmt=video (quiz hidden by CSS)") : fail("M2: Watch tab did not open");
    if (readBtn) { readBtn.click(); d.body.dataset.fmt === "read" && d.getElementById("fmt-read").classList.contains("active") ? ok("M2: Read-the-module button switches back") : fail("M2: Read-the-module button failed"); }
    const terms = [...d.querySelectorAll(".term")], keys = terms.map(t => t.dataset.term);
    keys.includes("mcp") && keys.includes("rag") ? ok("M2: glossary terms marked (" + keys.join(", ") + ")") : fail("M2: glossary terms not marked: " + keys.join(", "));
    new Set(keys).size === keys.length ? ok("M2: each term marked once") : fail("M2: a term is marked more than once");
    !keys.includes("agent") && !keys.includes("training-vs-inference") || !terms.some(t => /^training$/i.test(t.textContent)) ? ok("M2: agent and training left plain") : fail("M2: agent/training underlined");
    !d.querySelector("h2 .term, h3 .term, button:not(.term) .term, .quiz .term, .say .term") ? ok("M2: no terms inside headings, buttons, quiz or say block") : fail("M2: term marked in a forbidden spot");
    if (terms.length) {
      terms[0].click();
      const tip = d.getElementById("fgtip");
      tip && !tip.hidden && tip.textContent.length > 40 && tip.querySelector("a[href*='concepts.html#term-']") ? ok("M2: tapping a term opens the tooltip with a Concepts link") : fail("M2: tooltip did not open");
      d.dispatchEvent(new d.defaultView.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
      tip.hidden ? ok("M2: Escape closes the tooltip") : fail("M2: Escape did not close the tooltip");
    }
  }
  d.querySelectorAll("#layers .layer")[2].click();
  d.getElementById("hsnote").textContent.includes("Tools") ? ok("M2: layer hotspot") : fail("M2: layer hotspot");
  d.querySelectorAll(".sopt")[0].click(); d.querySelector(".snext").click();
  d.querySelector(".sort .meta").textContent.startsWith("2 of") ? ok("M2: sort-it advances") : fail("M2: sort-it");

  const m4 = "track-2/module-4.html";
  if (!fs.existsSync(path.join(SITE, m4))) fail("M4: page missing");
  else {
    d = await load(m4);
    d.querySelectorAll("#dial .dstop").length === 4 ? ok("M4: dial has 4 stops") : fail("M4: dial stops missing");
    d.querySelector("#dial .dpanel").textContent.includes("Vendor SaaS") ? ok("M4: dial starts at Vendor SaaS") : fail("M4: dial panel empty");
    d.querySelectorAll("#ledger .own.y").length === 2 ? ok("M4: ledger shows 2 customer-owned rows at Vendor SaaS") : fail("M4: ledger at Vendor SaaS: expected 2 'you' chips, got " + d.querySelectorAll("#ledger .own.y").length);
    const rg = d.querySelector("#dial input[type=range]"); rg.value = "0"; rg.dispatchEvent(new d.defaultView.Event("input", { bubbles: true }));
    d.querySelector("#dial .dpanel").textContent.includes("Self-hosted") ? ok("M4: dragging the dial updates the panel") : fail("M4: dial input does not update panel");
    d.querySelectorAll("#ledger .own.y").length === 7 ? ok("M4: ledger shifts everything to the customer at Self-hosted") : fail("M4: ledger at Self-hosted: expected 7 'you' chips, got " + d.querySelectorAll("#ledger .own.y").length);
    d.querySelectorAll("#dial .dstop")[2].click();
    d.querySelector("#dial .dstop.active").textContent === "Hyperscaler-hosted" && rg.value === "2" ? ok("M4: clicking a stop label moves the dial") : fail("M4: stop label click");
    d.querySelectorAll(".sopt")[0].click(); d.querySelector(".snext").click();
    d.querySelector(".sort .meta").textContent.startsWith("2 of") ? ok("M4: sort-it advances") : fail("M4: sort-it");
  }

  const m8 = "track-3/module-8.html";
  if (!fs.existsSync(path.join(SITE, m8))) fail("M8: page missing");
  else {
    d = await load(m8);
    d.querySelectorAll("#attack .layer").length === 5 ? ok("M8: attack map has 5 markers") : fail("M8: attack map: expected 5 markers, got " + d.querySelectorAll("#attack .layer").length);
    d.querySelectorAll("#attack .layer")[2].click();
    d.getElementById("hsnote").textContent.includes("Tool poisoning") ? ok("M8: attack map note fills") : fail("M8: attack map note does not fill");
    d.querySelector("#steps .meta").textContent === "1 of 5" ? ok("M8: step-through starts at 1 of 5") : fail("M8: step-through start: " + (d.querySelector("#steps .meta") || {}).textContent);
    d.querySelector("#steps .stnext").click();
    d.querySelector("#steps .meta").textContent === "2 of 5" && d.querySelector("#scene .seg.active").dataset.i === "1" ? ok("M8: step-through advances and highlights the scene") : fail("M8: step-through advance");
    d.querySelector("#steps .stback").click();
    d.querySelector("#steps .meta").textContent === "1 of 5" ? ok("M8: step-through goes back") : fail("M8: step-through back");
  }

  const m9 = "track-3/module-9.html";
  if (!fs.existsSync(path.join(SITE, m9))) fail("M9: page missing");
  else {
    d = await load(m9);
    d.querySelectorAll("#toggle .dstop").length === 2 ? ok("M9: identity dial has 2 stops") : fail("M9: identity dial stops");
    d.querySelector("#toggle .dpanel").textContent.includes("svc-integration") && d.querySelector("#idfig .state.active").dataset.i === "0" ? ok("M9: starts on the shared service account") : fail("M9: initial state");
    const rg9 = d.querySelector("#toggle input[type=range]"); rg9.value = "1"; rg9.dispatchEvent(new d.defaultView.Event("input", { bubbles: true }));
    d.querySelector("#toggle .dpanel").textContent.includes("invoice-agent") && d.querySelector("#idfig .state.active").dataset.i === "1" ? ok("M9: dragging to scoped identity swaps panel and figure") : fail("M9: dial to scoped identity");
    d.querySelectorAll("#cards .card").length === 4 ? ok("M9: 4 flip cards") : fail("M9: expected 4 flip cards, got " + d.querySelectorAll("#cards .card").length);
    d.querySelector("#cards .card").click();
    d.querySelector("#cards .card").classList.contains("flip") ? ok("M9: card flips") : fail("M9: card does not flip");
  }

  const m11 = "track-4/module-11.html";
  if (!fs.existsSync(path.join(SITE, m11))) fail("M11: page missing");
  else {
    d = await load(m11);
    d.querySelectorAll("#stage .dstop").length === 4 ? ok("M11: maturity dial has 4 stops") : fail("M11: maturity dial stops");
    d.querySelector("#stage .dpanel").textContent.includes("Exploring") && d.querySelector("#curve .pt.active").dataset.i === "0" ? ok("M11: starts at Exploring with curve marker 0") : fail("M11: initial state");
    const rg11 = d.querySelector("#stage input[type=range]"); rg11.value = "2"; rg11.dispatchEvent(new d.defaultView.Event("input", { bubbles: true }));
    d.querySelector("#stage .dpanel").textContent.includes("Scaling") && d.querySelector("#curve .pt.active").dataset.i === "2" ? ok("M11: dragging to Scaling moves the curve marker") : fail("M11: dial to Scaling");
    d.querySelectorAll("#curve .pt")[3].dispatchEvent(new d.defaultView.MouseEvent("click", { bubbles: true }));
    rg11.value === "3" && d.querySelector("#stage .dpanel").textContent.includes("Governed") ? ok("M11: clicking a curve marker moves the dial") : fail("M11: curve marker click");
    d.querySelectorAll(".sopt")[0].click(); d.querySelector(".snext").click();
    d.querySelector(".sort .meta").textContent.startsWith("2 of") ? ok("M11: sort-it advances") : fail("M11: sort-it");
  }

  const m13 = "track-4/module-13.html";
  if (!fs.existsSync(path.join(SITE, m13))) fail("M13: page missing");
  else {
    d = await load(m13);
    d.querySelectorAll("#personas .card").length === 8 ? ok("M13: 8 persona cards") : fail("M13: expected 8 persona cards, got " + d.querySelectorAll("#personas .card").length);
    d.querySelectorAll("#personas .card .gl svg").length === 8 && d.querySelectorAll("#personas .card .hook").length === 8 ? ok("M13: every card has a glyph and a hook on the front") : fail("M13: card glyphs/hooks");
    d.querySelector("#personas .card .b").textContent.includes("Ask them") ? ok("M13: persona card back has facets") : fail("M13: persona card back missing facets");
    d.querySelectorAll("#room .mpo").length === 8 ? ok("M13: who's-in-the-room offers 8 roles") : fail("M13: room options: " + d.querySelectorAll("#room .mpo").length);
    const mpo = () => d.querySelectorAll("#room .mpo");
    mpo()[0].click(); mpo()[3].click(); mpo()[5].click(); d.querySelector("#room .snext").click();
    d.querySelector("#room .mpstep").textContent.includes("first") ? ok("M13: room moves to the who-first step") : fail("M13: room step 2");
    mpo()[0].click(); d.querySelector("#room .snext").click();
    d.querySelector("#room .sfb").textContent.length > 20 && d.querySelectorAll("#room .mpo.right,#room .mpo.missed,#room .mpo.wrong").length > 0 ? ok("M13: room reveals the answer") : fail("M13: room reveal");
    d.querySelector("#room .snext").click();
    d.querySelector("#room .meta").textContent.startsWith("2 of") ? ok("M13: room advances to the next meeting") : fail("M13: room advance");
  }

  d = await load("track-3/module-7.html");
  if (!d.querySelector("#guess .gitem")) fail("M7: guess-then-reveal missing");
  else {
    d.querySelector("#guess .meta").textContent.startsWith("1 of 4") ? ok("M7: guess-then-reveal has 4 numbers") : fail("M7: guess count: " + d.querySelector("#guess .meta").textContent);
    const gr = d.querySelector("#guess input[type=range]"); gr.value = "10"; gr.dispatchEvent(new d.defaultView.Event("input", { bubbles: true }));
    d.querySelector("#guess .gval").textContent.includes("10") ? ok("M7: guess slider shows the guess") : fail("M7: guess value");
    d.querySelector("#guess .greveal").click();
    d.querySelector("#guess .gactual").textContent.includes("57") && d.querySelector("#guess .gfb").textContent.length > 20 ? ok("M7: reveal shows the real number and the gap") : fail("M7: reveal");
    /2025|2026/.test(d.querySelector("#guess .gfb").textContent) ? ok("M7: reveal names its source and year") : fail("M7: reveal source");
    d.querySelector("#guess .snext").click();
    d.querySelector("#guess .meta").textContent.startsWith("2 of 4") ? ok("M7: guess-then-reveal advances") : fail("M7: guess advance");
  }
  if (!d.querySelector("#iceberg .pt")) fail("M7: iceberg missing");
  else {
    d.querySelectorAll("#iceberg .pt")[2].dispatchEvent(new d.defaultView.MouseEvent("click", { bubbles: true }));
    d.getElementById("hsnote").textContent.includes("xtension") ? ok("M7: iceberg marker fills the note") : fail("M7: iceberg note");
    [...d.querySelectorAll("#iceberg .pt .lbl")].every(t => +t.getAttribute("x") >= 560) ? ok("M7: iceberg labels sit in the legend, off the ice") : fail("M7: iceberg labels on the ice");
  }

  d = await load("track-2/module-6.html");
  if (!d.querySelector("#dial .dstop")) fail("M6: autonomy dial missing");
  else {
    d.querySelectorAll("#dial .dstop").length === 3 ? ok("M6: autonomy dial has 3 stops") : fail("M6: autonomy dial stops");
    d.querySelector("#dial .dpanel").textContent.includes("Copilot") && d.querySelector("#auto .state.active").dataset.i === "0" ? ok("M6: starts at Copilot with the person before every act") : fail("M6: initial state");
    const rg6 = d.querySelector("#dial input[type=range]"); rg6.value = "2"; rg6.dispatchEvent(new d.defaultView.Event("input", { bubbles: true }));
    d.querySelector("#dial .dpanel").textContent.includes("Autonomous") && d.querySelector("#auto .state.active").dataset.i === "2" ? ok("M6: dragging to Autonomous moves the person later") : fail("M6: dial to Autonomous");
  }
  if (!d.querySelector("#steps .stnext")) fail("M6: loop step-through missing");
  else {
    d.querySelector("#steps .meta").textContent === "1 of 5" ? ok("M6: loop step-through starts at Observe") : fail("M6: loop start");
    d.querySelectorAll("#loop .seg circle.node").length === 5 && d.querySelectorAll("#loop .seg text.nl").length === 5 ? ok("M6: loop has 5 labelled nodes") : fail("M6: loop nodes");
    d.querySelector("#steps .stnext").click();
    d.querySelector("#steps .meta").textContent === "2 of 5" && d.querySelector("#loop .seg.active").dataset.i === "1" ? ok("M6: loop advances to Plan and lights that node") : fail("M6: loop advance");
  }

  d = await load("track-2/module-3.html");
  if (!d.querySelector("#stacks .pt")) fail("M3: size stacks missing");
  else {
    d.querySelectorAll("#stacks .pt").length === 3 ? ok("M3: three stack markers") : fail("M3: stack markers: " + d.querySelectorAll("#stacks .pt").length);
    d.querySelectorAll("#stacks .pt")[1].dispatchEvent(new d.defaultView.MouseEvent("click", { bubbles: true }));
    /mid-market/i.test(d.getElementById("hsnote").textContent) ? ok("M3: stack marker fills the note") : fail("M3: stack note");
  }
  if (!d.querySelector("#size .sopt")) fail("M3: size-it-up missing");
  else {
    d.querySelectorAll("#size .sopt").length === 3 ? ok("M3: size-it-up offers three stacks") : fail("M3: size options");
    d.querySelectorAll("#size .sopt")[0].click(); d.querySelector("#size .snext").click();
    d.querySelector("#size .meta").textContent.startsWith("2 of") ? ok("M3: size-it-up advances") : fail("M3: size advance");
  }

  d = await load("track-5/module-14.html");
  if (!d.querySelector("#tracks .dstop")) fail("M14: track dial missing");
  else {
    d.querySelectorAll("#tracks .dstop").length === 4 && d.querySelector("#tracks .dpanel").textContent.includes("Pattern") ? ok("M14: one worked POV per track, with a Pattern facet") : fail("M14: track dial");
  }
  if (!d.querySelector("#pov .povcol")) fail("M14: build-a-POV missing");
  else {
    d.querySelectorAll("#pov .povcol").length === 3 ? ok("M14: build-a-POV has three menus") : fail("M14: POV columns: " + d.querySelectorAll("#pov .povcol").length);
    const cols = d.querySelectorAll("#pov .povcol"); const picks = [];
    cols.forEach(c => { const b = c.querySelectorAll(".povo")[1]; b.click(); picks.push(b.textContent); });
    const out = d.querySelector("#pov .povout").textContent;
    picks.every(t => out.includes(t)) ? ok("M14: picking a chip per column assembles the POV") : fail("M14: POV output missing picks");
    const ta = cols[1].querySelector("textarea"); ta.value = "the pilot is the start of the conversation, not the end"; ta.dispatchEvent(new d.defaultView.Event("input", { bubbles: true }));
    d.querySelector("#pov .povout").textContent.includes("start of the conversation") && !d.querySelector("#pov .povout").textContent.includes(picks[1]) ? ok("M14: writing your own overrides the chip") : fail("M14: custom text");
  }

  const m10 = "track-4/module-10.html";
  if (!fs.existsSync(path.join(SITE, m10))) fail("M10: page missing");
  else {
    d = await load(m10);
    d.querySelectorAll("#tiers .pt").length === 4 ? ok("M10: risk pyramid has 4 tiers") : fail("M10: pyramid markers: " + d.querySelectorAll("#tiers .pt").length);
    d.querySelectorAll("#tiers .pt")[1].dispatchEvent(new d.defaultView.MouseEvent("click", { bubbles: true }));
    /high-risk/i.test(d.getElementById("hsnote").textContent) ? ok("M10: pyramid marker fills the note") : fail("M10: pyramid note");
    d.querySelectorAll("#frameworks .card").length === 8 && d.querySelector("#frameworks .card .b").textContent.includes("Say this") ? ok("M10: 8 framework cards with facets") : fail("M10: framework cards");
    d.querySelectorAll("#frameworks .card .gl svg").length === 8 && d.querySelectorAll("#frameworks .card .hook").length === 8 ? ok("M10: every framework card has a glyph and a hook") : fail("M10: card glyphs/hooks");
    d.querySelectorAll("#apply .mpo").length === 6 ? ok("M10: which-applies offers 6 frameworks") : fail("M10: apply options: " + d.querySelectorAll("#apply .mpo").length);
    d.querySelectorAll("#apply .mpo")[0].click(); d.querySelector("#apply .snext").click();
    d.querySelector("#apply .sfb").textContent.length > 20 && d.querySelectorAll("#apply .mpo.right,#apply .mpo.missed,#apply .mpo.wrong").length > 0 ? ok("M10: which-applies reveals without a who-first step") : fail("M10: apply reveal");
  }

  d = await load("track-2/module-5.html");
  if (!d.querySelector("#landscape .ltile")) fail("M5: landscape grid missing");
  else {
    d.querySelectorAll("#landscape .ltile").length >= 15 ? ok("M5: landscape has " + d.querySelectorAll("#landscape .ltile").length + " tiles") : fail("M5: too few tiles");
    const cursor = [...d.querySelectorAll("#landscape .ltile")].find(t => /Cursor/.test(t.textContent)); cursor.click();
    /question/i.test(d.getElementById("hsnote").textContent) && cursor.classList.contains("active") ? ok("M5: tapping a tile fills the note with its governance question") : fail("M5: tile note");
  }
  if (!d.querySelector("#predict .povcol")) fail("M5: predict-the-stack missing");
  else {
    d.querySelectorAll("#predict .povcol").length === 5 && !d.querySelector("#predict textarea") ? ok("M5: predict-the-stack has 5 columns and no write-your-own") : fail("M5: predict columns/textarea");
    const sf = [...d.querySelectorAll("#predict .povo")].find(b => /Salesforce/.test(b.textContent)); sf.click();
    /Agentforce/.test(d.querySelector("#predict .povout").textContent) ? ok("M5: picking Salesforce predicts Agentforce") : fail("M5: prediction output");
  }

  const m12 = "track-4/module-12.html";
  if (!fs.existsSync(path.join(SITE, m12))) fail("M12: page missing");
  else {
    d = await load(m12);
    d.querySelectorAll("#grid .cgcell").length === 35 && d.querySelectorAll("#grid .cghead b").length === 5 ? ok("M12: coverage grid is 5 tools × 7 risks") : fail("M12: grid cells: " + d.querySelectorAll("#grid .cgcell").length);
    const covers = d.querySelectorAll("#grid .cgcell.c").length, gaps = d.querySelectorAll("#grid .cgcell.g").length, partials = d.querySelectorAll("#grid .cgcell.p").length;
    covers >= 3 && gaps > 10 && partials > 5 ? ok("M12: grid has " + covers + " covers, " + partials + " partials, " + gaps + " gaps") : fail("M12: grid states look wrong (" + covers + "/" + partials + "/" + gaps + ")");
    const cell = d.querySelector("#grid .cgcell[data-i=\"3\"][data-j=\"0\"]"); cell.click();
    /Prompt injection/.test(d.getElementById("hsnote").textContent) && cell.classList.contains("active") ? ok("M12: tapping a cell fills the note") : fail("M12: grid note");
    d.querySelectorAll("#land .mpo").length === 5 ? ok("M12: where-does-this-land offers the 5 tools") : fail("M12: land options: " + d.querySelectorAll("#land .mpo").length);
    d.querySelector("#land .snext").click();
    d.querySelector("#land .sfb").textContent.length > 20 ? ok("M12: revealing with nothing picked still explains") : fail("M12: land reveal");
  }

  // ---------- Open to everyone and to search ----------
  if (noVideo) console.log("  · the MP4s aren't in this checkout (" + noVideo + " video links skipped); they play on the live site");
  !fs.existsSync(path.join(SITE, "access.html")) && !fs.existsSync(path.join(SITE, "assets/js/access.js")) ? ok("open: no access gate") : fail("open: the access gate is back");
  { const noindex = htmlPages.filter(p => /name="robots" content="noindex"/.test(fs.readFileSync(path.join(SITE, p), "utf8")));
    noindex.join() === "404.html" ? ok("open: only 404.html is noindex") : fail("open: noindex on " + noindex.join(", ")); }
  { const robots = fs.readFileSync(path.join(SITE, "robots.txt"), "utf8"), sitemap = fs.readFileSync(path.join(SITE, "sitemap.xml"), "utf8");
    const listed = [...sitemap.matchAll(/<loc>https:\/\/fieldguide\.forkthis\.ai\/([^<]*)<\/loc>/g)].map(m => m[1] || "index.html").sort();
    const want = htmlPages.filter(p => p !== "404.html").map(p => p.split(path.sep).join("/")).sort();
    /Allow: \//.test(robots) && !/Disallow: \//.test(robots) && /Sitemap:/.test(robots) && listed.join() === want.join() ? ok("open: robots.txt allows crawling and sitemap.xml lists every page") : fail("open: robots or sitemap out of date"); }
  htmlPages.every(p => !/Internal —|Jason/.test(fs.readFileSync(path.join(SITE, p), "utf8"))) ? ok("open: no Internal label or full name on any page") : fail("open: Internal label or full name on a page");

  d = await load("concepts.html");
  d.querySelectorAll(".chip").length >= 40 && d.querySelectorAll(".group").length === 5 ? ok("concepts: " + d.querySelectorAll(".chip").length + " terms in " + d.querySelectorAll(".group").length + " groups") : fail("concepts: expected 36+ terms in 5 groups, got " + d.querySelectorAll(".chip").length + " in " + d.querySelectorAll(".group").length);
  d.querySelectorAll(".chip[id^=\"term-\"]").length >= 40 ? ok("concepts: every chip has a deep-link id") : fail("concepts: chips missing ids");
  d.querySelector("#cpanel .link a[href*='/module-']") ? ok("concepts: the panel links to the module it goes deeper in") : fail("concepts: no module link in the panel");
  const ids = [...d.querySelectorAll(".chip")].map(c => c.id); new Set(ids).size === ids.length ? ok("concepts: term ids are unique") : fail("concepts: duplicate term id");
  d = await load("conversations.html");
  // Calls, dissected: walk every call, always picking the first move, so both the right and the wrong path get exercised
  const chips = d.querySelectorAll("#calls .chip"), custLines = [];
  chips.length >= 1 ? ok("conversations: " + chips.length + " dissected call" + (chips.length === 1 ? "" : "s")) : fail("conversations: no call chips");
  const walk = () => {
    const cw = d.querySelector("#call.cw"); if (!cw) return null;
    const open = cw.querySelectorAll(".cwline.cust").length === 1 && cw.querySelectorAll(".cwopts .sopt").length === 3 && cw.querySelector(".cwhead b").textContent.length > 2;
    let guard = 0, wrong = 0;
    while (guard++ < 12) { const b = cw.querySelector(".sopt:not([disabled])"); if (!b) break; b.click(); if (b.classList.contains("wrong")) wrong++; const c = cw.querySelector(".cwcont"); if (c) c.click(); }
    const whys = [...cw.querySelectorAll(".cwwhy")];
    custLines.push(...[...cw.querySelectorAll(".cwline.cust p")].map(p => p.textContent.trim()));
    return { open, reps: cw.querySelectorAll(".cwline.rep").length, right: cw.querySelectorAll(".sopt.right").length, wrong, misses: whys.filter(w => w.textContent.includes("Why not")).length, whys: whys.length, end: !!cw.querySelector(".cwend"), tally: (cw.querySelector(".cwtally") || {}).textContent || "" };
  };
  chips.forEach((chip, n) => {
    chip.click(); const w = walk(), name = chip.querySelector("b").textContent;
    if (!w) { fail("conversations: call " + name + " did not render"); return; }
    if (!w.open) fail("conversations: call " + name + " should open on one customer line with three moves");
    w.reps >= 3 && w.right === w.reps && w.whys === w.reps && w.end ? ok("conversations: " + name + " runs to where it landed (" + w.reps + " rep turns, one real move each)") : fail("conversations: " + name + ": reps=" + w.reps + " right=" + w.right + " whys=" + w.whys + " end=" + w.end);
    if (w.misses !== w.wrong) fail("conversations: " + name + ": " + w.wrong + " wrong picks but " + w.misses + " why-not notes");
    if (!/You called \d+ of \d+ moves/.test(w.tally)) fail("conversations: " + name + ": tally missing");
  });
  if (chips.length > 1) {
    const last = chips[chips.length - 1], d2 = await load("conversations.html", "?call=" + last.dataset.id);
    d2.querySelector("#calls .chip.active") === d2.querySelector("#calls .chip:last-child") && d2.querySelector("#call .cwhead b").textContent === last.querySelector("b").textContent ? ok("conversations: ?call= deep link selects the call") : fail("conversations: deep link did not select " + last.dataset.id);
  }
  // Test yourself: three long calls, a readout naming the modules behind the misses, a best result that the hub shows
  {
    const dt = await load("conversations.html", "?tab=test");
    dt.querySelector(".subtabs button.active")?.dataset.sub === "test" && dt.querySelector("#sub-test.active") ? ok("conversations: ?tab=test opens Test yourself") : fail("conversations: ?tab=test did not open the tab");
    const tchips = dt.querySelectorAll("#tests .chip");
    tchips.length === 3 ? ok("conversations: 3 mock calls") : fail("conversations: expected 3 mock calls, got " + tchips.length);
    const cw = dt.querySelector("#test.cw");
    if (!cw) fail("conversations: the first mock call did not render");
    else {
      let guard = 0, wrong = 0; const skip = () => cw.querySelector(".cwskip");
      while (guard++ < 40) { const b = cw.querySelector(".sopt:not([disabled])"); if (!b) break; b.click(); if (b.classList.contains("wrong")) wrong++; const c = cw.querySelector(".cwcont"); if (c) c.click(); }
      const reps = cw.querySelectorAll(".cwline.rep").length, tagged = (dt.defaultView.FGTESTS || [])[0].turns.filter(t => t.moves && t.m).length;
      reps === 10 && tagged === 10 ? ok("conversations: the first mock call has ten tagged turns") : fail("conversations: mock call turns=" + reps + " tagged=" + tagged);
      const ro = cw.querySelector(".cwreadout");
      ro && (wrong === 0 || ro.querySelectorAll("a[href*='/module-']").length > 0) ? ok("conversations: the readout names the modules behind the misses (" + wrong + " missed)") : fail("conversations: readout missing or without module links");
      const best = dt.defaultView.FG.tests.get(tchips[0].dataset.id);
      best && best.of === 10 && /Best \d+ of 10/.test(dt.querySelector("#tests .chip").textContent) ? ok("conversations: best result saved and shown on the chip") : fail("conversations: best result not saved");
    }
    const d3 = await load("conversations.html", "?test=" + tchips[tchips.length - 1].dataset.id);
    d3.querySelector("#tests .chip.active") === d3.querySelector("#tests .chip:last-child") && d3.querySelector("#test .cwhead b") ? ok("conversations: ?test= deep link selects the mock call") : fail("conversations: ?test= deep link failed");
    const dh = await load("index.html");
    const tl = dh.getElementById("testLine");
    tl && !tl.hidden && /best \d+ of 10/.test(tl.textContent) && tl.querySelector("a[href*='tab=test']") ? ok("hub: shows the best mock-call result") : fail("hub: test line missing (" + (tl ? tl.textContent : "no element") + ")");
    dh.getElementById("resetBtn").click();
    dh.getElementById("testLine").hidden ? ok("hub: reset clears mock-call results") : fail("hub: reset left the test line");
  }
  d.getElementById("scenText").textContent.length > 10 ? ok("conversations: practice scenario loads") : fail("conversations: practice empty");
  d.querySelectorAll("#qlist .qcard").length >= 24 && d.querySelectorAll("#qlist .qgroup").length >= 6 ? ok("conversations: question bank has " + d.querySelectorAll("#qlist .qcard").length + " questions in " + d.querySelectorAll("#qlist .qgroup").length + " groups") : fail("conversations: question bank too small or ungrouped (" + d.querySelectorAll("#qlist .qcard").length + " questions, " + d.querySelectorAll("#qlist .qgroup").length + " groups)");
  d.getElementById("scenMeta").textContent.startsWith("Scenario 1 of 15") ? ok("conversations: 15 practice scenarios") : fail("conversations: scenario count: " + d.getElementById("scenMeta").textContent);
  const says = [d.getElementById("scenText").textContent.trim()];
  for (let i = 0; i < 14; i++) { d.getElementById("nextBtn").click(); says.push(d.getElementById("scenText").textContent.trim()); }
  d.getElementById("scenMeta").textContent.startsWith("Scenario 15 of 15") && d.getElementById("scenText").textContent.length > 10 ? ok("conversations: every scenario loads") : fail("conversations: scenario cycling");
  const dup = custLines.filter(l => says.includes(l));
  dup.length ? fail("conversations: dissected customer line repeats a practice scenario: " + dup[0].slice(0, 60)) : ok("conversations: no dissected customer line repeats a practice scenario");

  // ---------- The note from the author ----------
  d = await load("note.html");
  d.querySelector(".note h1") && /read this first/i.test(d.querySelector(".note h1").textContent) ? ok("note: page renders") : fail("note: heading missing");
  const opsList = d.querySelectorAll("#ops .op");
  opsList.length >= 5 && [...opsList].every(o => o.querySelector("b") && o.querySelector("p") && o.querySelector(".d")) ? ok("note: " + opsList.length + " opinions, each with a stance, a reason and a date") : fail("note: opinions incomplete (" + opsList.length + ")");
  /There aren't any\./.test(d.querySelector(".note").textContent) && /There are some good ones out there\./.test(d.querySelector(".note").textContent) && /JC, September/.test(d.querySelector(".sig").textContent) ? ok("note: the no-experts line, the vendor close and the JC sign-off are present") : fail("note: text changed");
  d.querySelectorAll('main a[href="index.html"]').length >= 2 ? ok("note: back links at the top and the bottom") : fail("note: back link missing");
  d = await load("index.html");
  d.querySelector('.notecard a[href="note.html"]') && /There aren't any/.test(d.querySelector(".notecard").textContent) ? ok("hub: the note card links to the note") : fail("hub: note card missing");
  d = await load("track-5/module-14.html");
  d.querySelector('a[href="../note.html"]') ? ok("M14: points back to the note") : fail("M14: no link to the note");

  // ---------- Playbooks: every industry renders the full skeleton, links only to real concepts, and its exercise walks ----------
  d = await load("playbooks.html");
  const conceptIds = new Set([...(await load("concepts.html")).querySelectorAll(".chip[id]")].map(c => c.id));
  const inds = d.querySelectorAll("#inds .chip");
  inds.length === 4 ? ok("playbooks: 4 industries") : fail("playbooks: expected 4 industry chips, got " + inds.length);
  inds.forEach(chip => {
    chip.click(); const name = chip.querySelector("b").textContent, pb = d.getElementById("pb");
    const c = { sections: pb.querySelectorAll("section.pb").length, rules: pb.querySelectorAll(".rule").length, rows: pb.querySelectorAll(".room tbody tr").length, stops: pb.querySelectorAll(".dstop").length, questions: pb.querySelectorAll(".pbq li").length, lines: pb.querySelectorAll(".say p").length, wrong: pb.querySelectorAll(".pbcard").length };
    c.sections === 7 && c.rules >= 4 && c.rows === 8 && c.stops === 4 && c.questions === 3 && c.lines === 2 && c.wrong === 4 ? ok("playbooks: " + name + " renders all 7 sections (" + c.rules + " rules)") : fail("playbooks: " + name + " " + JSON.stringify(c));
    if (!d.querySelector("#inds .chip.active") || d.querySelector("#inds .chip.active") !== chip) fail("playbooks: " + name + " chip not active after click");
    const badLinks = [...pb.querySelectorAll('.rule a[href^="concepts.html#term-"]')].map(a => a.getAttribute("href").split("#")[1]).filter(id => !conceptIds.has(id));
    if (badLinks.length) fail("playbooks: " + name + " links to a missing concept: " + badLinks[0]);
    const sort = pb.querySelector("#pbsort"); let rounds = 0;
    while (rounds < 4 && sort.querySelector(".sopt:not([disabled])")) { const opts = [...sort.querySelectorAll(".sopt:not([disabled])")]; if (opts[0]) opts[0].click(); if (sort.querySelectorAll(".sopt.right").length !== 1) fail("playbooks: " + name + " exercise round " + (rounds + 1) + " has " + sort.querySelectorAll(".sopt.right").length + " right answers"); sort.querySelector(".snext").click(); rounds++; }
    rounds === 4 && /of 4\./.test(sort.textContent) ? ok("playbooks: " + name + " exercise walks 4 rounds to the closing") : fail("playbooks: " + name + " exercise: " + rounds + " rounds");
    const dp = pb.querySelector("#pbstage .dpanel"); if (!dp || !dp.querySelector(".dfacet.q")) fail("playbooks: " + name + " dial panel missing the ask facet");
  });
  if (inds.length > 1) {
    const last = inds[inds.length - 1], d2 = await load("playbooks.html", "?industry=" + last.dataset.id);
    d2.querySelector("#inds .chip.active") === d2.querySelector("#inds .chip:last-child") && d2.querySelector("#pb .pbhead h2").textContent === last.querySelector("b").textContent ? ok("playbooks: ?industry= deep link selects the industry") : fail("playbooks: deep link did not select " + last.dataset.id);
  }

  let termTotal = 0, termPages = 0;
  for (const p of htmlPages.filter(x => /track-/.test(x))) {
    d = await load(p); const opts = d.querySelectorAll(".opt");
    const tc = d.querySelectorAll(".term").length; termTotal += tc; if (tc) termPages++;
    if (!(d.querySelector(".seg button.active") || {}).dataset || d.querySelector(".seg button.active").dataset.fmt !== "read" || !d.getElementById("fmt-read").classList.contains("active")) fail(p + ": Read is not the default tab");
    if (!opts.length) { fail(p + ": no quick check"); continue; }
    // Tab containers must hold all the content: a stray </div> once closed #fmt-read early on Module 1 and leaked Read sections under the video
    const raw = fs.readFileSync(path.join(SITE, p), "utf8"), opens = (raw.match(/<div\b/g) || []).length, closes = (raw.match(/<\/div>/g) || []).length;
    if (opens !== closes) fail(p + ": " + opens + " <div> but " + closes + " </div>");
    const leaked = d.querySelectorAll("main > h2, main > p, main > .key, main > .fig, main > .two, main > .say, main > ul, main > ol");
    if (leaked.length) fail(p + ": " + leaked.length + " content block(s) outside the Read/Watch containers (first: " + leaked[0].tagName.toLowerCase() + " “" + leaked[0].textContent.trim().slice(0, 40) + "”)");
    const rights = [...opts].filter(o => o.dataset.a === "1"); if (rights.length !== 1) { fail(p + ": expected exactly 1 correct answer, found " + rights.length); continue; }
    const right = rights[0];
    right.click(); d.querySelector(".fb").textContent.length > 5 ? ok(p + ": quick check") : fail(p + ": quick check gives no feedback");
  }

  termTotal >= 30 && termPages >= 10 ? ok("glossary: " + termTotal + " terms marked across " + termPages + " module pages") : fail("glossary: only " + termTotal + " terms on " + termPages + " pages");

  // ---------- 4. CSP audit ----------
  console.log("\nCSP audit (script-src 'self', font-src 'self')");
  let cspBad = 0;
  const URL_ATTRS = new Set(["src", "href", "poster", "action", "data", "srcset", "xlink:href", "formaction"]);
  for (const p of htmlPages) {
    // Parse rather than regex, so <script type="module">, <SCRIPT>, onClick= and lookalike hosts can't slip through
    const doc = new JSDOM(fs.readFileSync(path.join(SITE, p), "utf8")).window.document;
    for (const s of doc.querySelectorAll("script")) if (!s.getAttribute("src")) { fail(p + ": inline <script> block"); cspBad++; }
    for (const el of doc.querySelectorAll("*")) for (const a of el.attributes) {
      const name = a.name.toLowerCase(), v = a.value.trim();
      if (/^on[a-z]+$/.test(name)) { fail(p + ": inline event handler " + name + " on <" + el.tagName.toLowerCase() + ">"); cspBad++; }
      if (name === "xmlns" || name.startsWith("xmlns:")) continue;
      // A plain link to this project's own repository is navigation, not a third-party resource.
      if (name === "href" && el.tagName === "A" && /^https:\/\/github\.com\/jclark2496\/field-guide(\/|$)/.test(v)) continue;
      if (URL_ATTRS.has(name) && /^(https?:)?\/\//i.test(v)) { fail(p + ": external host in " + name + ": " + v.slice(0, 60)); cspBad++; }
      if (name === "href" && /^javascript:/i.test(v)) { fail(p + ": javascript: URL"); cspBad++; }
      if (name === "style" && /url\(/i.test(v)) { fail(p + ": url() in inline style"); cspBad++; }
    }
    for (const st of doc.querySelectorAll("style")) if (/https?:\/\//i.test(st.textContent)) { fail(p + ": external host in <style>"); cspBad++; }
  }
  if (/https?:\/\//.test(fs.readFileSync(path.join(SITE, "assets/site.css"), "utf8"))) { fail("site.css: external host"); cspBad++; }
  if (!cspBad) ok("no inline scripts, no inline handlers, no external hosts");
  for (const f of ["BricolageGrotesque.woff2", "DMSans.woff2"]) fs.existsSync(path.join(SITE, "assets/fonts", f)) ? ok("font present: " + f) : fail("font missing: " + f + " (run scripts/fetch-fonts.sh)");

  console.log(failures ? "\n" + failures + " failure(s)\n" : "\nAll checks passed\n");
  process.exit(failures ? 1 : 0);
})().catch(e => { console.error("Test runner crashed:", e); process.exit(1); });
