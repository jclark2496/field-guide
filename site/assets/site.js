/* Field Guide — shared behaviour and components */
window.FG = (function () {
  const root = document.documentElement;

  // ---------- Storage (localStorage on the real site; in-memory fallback) ----------
  const mem = {};
  const store = {
    get(k) { try { const v = localStorage.getItem(k); return v === null ? (mem[k] ?? null) : v; } catch (e) { return mem[k] ?? null; } },
    set(k, v) { mem[k] = v; try { localStorage.setItem(k, v); } catch (e) {} }
  };

  // ---------- Theme ----------
  function initTheme() {
    const btn = document.getElementById("themeBtn");
    const saved = store.get("fg-theme");
    const sys = (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) ? "dark" : "light";
    const apply = t => { root.setAttribute("data-theme", t); if (btn) btn.textContent = t === "dark" ? "☀" : "☾"; };
    apply(saved || sys);
    if (btn) btn.onclick = () => { const t = root.getAttribute("data-theme") === "dark" ? "light" : "dark"; store.set("fg-theme", t); apply(t); };
  }

  // ---------- Progress ----------
  const progress = {
    all() { try { return JSON.parse(store.get("fg-progress") || "{}"); } catch (e) { return {}; } },
    get(id) { return this.all()[id] || null; },
    set(id, s) { const a = this.all(); if (a[id] === "done" && s === "doing") return; a[id] = s; store.set("fg-progress", JSON.stringify(a)); },
    reset() { store.set("fg-progress", "{}"); tests.reset(); }
  };
  // Test-yourself results: best score per mock call, kept in this browser like module progress. Reset with progress.
  const tests = {
    all() { try { return JSON.parse(store.get("fg-test") || "{}"); } catch (e) { return {}; } },
    get(id) { return this.all()[id] || null; },
    set(id, called, of, label) { const a = this.all(), cur = a[id]; if (cur && cur.of === of && cur.best >= called) return cur; a[id] = { best: called, of, label: label || (cur && cur.label) || id, date: new Date().toISOString().slice(0, 10) }; store.set("fg-test", JSON.stringify(a)); return a[id]; },
    reset() { store.set("fg-test", "{}"); }
  };
  // The fourteen modules by number: title and path from the site root (pages under track-N/ prefix "../").
  const modules = {
    1: { t: "Models, prompts, and inference", h: "track-1/module-1.html" }, 2: { t: "How AI gets connected to a company", h: "track-1/module-2.html" },
    3: { t: "The AI stack, by customer size", h: "track-2/module-3.html" }, 4: { t: "Deployment patterns", h: "track-2/module-4.html" },
    5: { t: "The tools and vendor landscape", h: "track-2/module-5.html" }, 6: { t: "Agentic AI in the real world", h: "track-2/module-6.html" },
    7: { t: "Shadow AI and data exposure", h: "track-3/module-7.html" }, 8: { t: "How AI gets attacked", h: "track-3/module-8.html" },
    9: { t: "Agent identity and access", h: "track-3/module-9.html" }, 10: { t: "The governance landscape", h: "track-4/module-10.html" },
    11: { t: "The AI governance maturity curve", h: "track-4/module-11.html" }, 12: { t: "Where existing security tools fall short", h: "track-4/module-12.html" },
    13: { t: "Who the buyer is", h: "track-4/module-13.html" }, 14: { t: "Forming a point of view", h: "track-5/module-14.html" }
  };

  // ---------- Module page helpers ----------
  function initModule(id) {
    if (progress.get(id) !== "done") progress.set(id, "doing");
    const setFmt = fmt => {
      document.querySelectorAll(".seg button").forEach(x => x.classList.toggle("active", x.dataset.fmt === fmt));
      document.querySelectorAll(".fmt").forEach(f => f.classList.toggle("active", f.id === "fmt-" + fmt));
      document.body.dataset.fmt = fmt;
    };
    document.querySelectorAll("[data-fmt]").forEach(b => b.onclick = () => { setFmt(b.dataset.fmt); if (!b.closest(".seg")) window.scrollTo({ top: 0, behavior: "smooth" }); });
    const initial = document.querySelector(".seg button.active");
    document.body.dataset.fmt = initial ? initial.dataset.fmt : "read";
    const cb = document.getElementById("completeBtn");
    if (cb) {
      const done = () => { cb.classList.add("on"); cb.textContent = "✓ Module " + id + " complete"; };
      if (progress.get(id) === "done") done();
      cb.onclick = () => { progress.set(id, "done"); done(); };
    }
    terms(".mhead p, .goals li, #fmt-read");
  }

  // ---------- Quiz: options with data-a="1" for correct ----------
  function quiz(container, rightMsg, wrongMsg) {
    const el = typeof container === "string" ? document.querySelector(container) : container;
    const opts = el.querySelectorAll(".opt"), fb = el.querySelector(".fb");
    opts.forEach(o => o.onclick = () => {
      opts.forEach(x => { x.classList.add(x.dataset.a === "1" ? "right" : "wrong"); x.disabled = true; });
      fb.textContent = o.dataset.a === "1" ? rightMsg : wrongMsg;
    });
  }

  // ---------- Glyphs: small flat line icons in currentColor, for card fronts (FG.glyph(name)) ----------
  const GLYPHS = {
    shield: "M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-3z M9 12l2 2 4-4",
    layers: "M12 4l8 4-8 4-8-4 8-4z M4 12l8 4 8-4 M4 16l8 4 8-4",
    chart: "M4 20h16 M6 16l4-5 4 3 5-7 M16 7h3v3",
    clipboard: "M9 3h6v3H9z M7 5H6v15h12V5h-1 M9 11h6 M9 15h4",
    doclock: "M6 3h8l4 4v14H6z M14 3v4h4 M9 15h6v4H9z M10 15v-2a2 2 0 0 1 4 0v2",
    terminal: "M4 5h16v14H4z M7 9l3 3-3 3 M12 15h5",
    target: "M12 12m-8 0a8 8 0 1 0 16 0a8 8 0 1 0-16 0 M12 12m-4 0a4 4 0 1 0 8 0a4 4 0 1 0-8 0 M12 12h.01",
    columns: "M3 9l9-5 9 5 M5 9v9 M9.5 9v9 M14.5 9v9 M19 9v9 M3 20h18",
    grid: "M4 4h7v7H4z M13 4h7v7h-7z M4 13h7v7H4z M13 13h7v7h-7z",
    seal: "M12 11m-7 0a7 7 0 1 0 14 0a7 7 0 1 0-14 0 M9 11l2 2 4-4 M9 17l-1 5 4-2 4 2-1-5",
    lock: "M6 11h12v10H6z M9 11V8a3 3 0 0 1 6 0v3 M12 15v3",
    pulse: "M3 12h4l2-5 4 10 2-5h6",
    docs: "M8 3h9l3 3v12H8z M17 3v3h3 M5 7v14h11",
    badge: "M7 3h10v18H7z M12 8m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0 M9 15h6 M9 18h6",
    key: "M15 9m-4 0a4 4 0 1 0 8 0a4 4 0 1 0-8 0 M12 12l-8 8 M6 18l2 2 M8 16l2 2",
    door: "M6 3h12v18H6z M15 12h.01 M3 21h18",
    list: "M8 6h12 M8 12h12 M8 18h12 M4 6h.01 M4 12h.01 M4 18h.01",
    book: "M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z M20 4h-6a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h7z",
    bolt: "M13 2L4 14h7l-1 8 9-12h-7l1-8z",
    window: "M4 5h16v14H4z M4 9h16 M8 5v4",
    chip: "M5 8h14v8H5z M9 12h6 M9 4v4 M15 4v4 M9 16v4 M15 16v4",
    sparkle: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2z",
    cloudq: "M7 18a4 4 0 0 1-.5-8A6 6 0 0 1 18 9a4 4 0 0 1 0 9H7z M10.5 11a1.5 1.5 0 1 1 1.5 1.5v1.5 M12 16.5h.01"
  };
  function glyph(name) { const d = GLYPHS[name]; return d ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>` : ""; }

  // ---------- Flip cards: [{n, s, b?, f?: [[label, text]...], say?, g?: glyph name, h?: hook line on the front}] ----------
  function flipCards(container, items) {
    const el = typeof container === "string" ? document.querySelector(container) : container;
    items.forEach(t => {
      const d = document.createElement("div"); d.className = "card"; d.setAttribute("role", "button"); d.tabIndex = 0;
      d.innerHTML = `<div class="in"><div class="f">${t.g ? `<span class="gl">${glyph(t.g)}</span>` : ""}<div class="ft"><b>${t.n}</b><span>${t.s}</span>${t.h ? `<em class="hook">${t.h}</em>` : ""}</div></div><div class="b">${t.f ? `<b class="bn">${t.n}</b>` : ""}${t.b || ""}${(t.f || []).map(([k, v]) => `<div class="ff"><b>${k}</b><span>${v}</span></div>`).join("")}${t.say ? `<em>${t.say}</em>` : ""}</div></div>`;
      const flip = () => d.classList.toggle("flip");
      d.onclick = flip; d.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); } };
      el.appendChild(d);
    });
  }

  // ---------- Hotspots: buttons with data-i inside container; items [{t, p, q?}] ----------
  function hotspots(container, noteEl, items, selector) {
    const el = typeof container === "string" ? document.querySelector(container) : container;
    const note = typeof noteEl === "string" ? document.querySelector(noteEl) : noteEl;
    const btns = el.querySelectorAll(selector || ".pt");
    const segs = el.querySelectorAll(".seg");
    const pick = b => {
      btns.forEach(x => x.classList.toggle("active", x === b));
      segs.forEach(sg => sg.classList.toggle("active", sg.dataset.i === b.dataset.i));
      const h = items[b.dataset.i]; note.classList.remove("empty");
      note.innerHTML = `<b>${h.t}</b><p>${h.p}</p>${h.q ? `<div class="q">${h.q}</div>` : ""}`;
    };
    btns.forEach(b => { b.onclick = () => pick(b); b.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(b); } }; });
  }

  // ---------- Sort-it: labels [], items [{s, a, w}] ----------
  function sortIt(container, labels, items, closing) {
    const el = typeof container === "string" ? document.querySelector(container) : container;
    let idx = 0, score = 0;
    function show() {
      if (idx >= items.length) {
        el.innerHTML = `<div><b>${score} of ${items.length}.</b> ${closing || ""}</div><button class="snext show">Go again</button>`;
        el.querySelector(".snext").onclick = () => { idx = 0; score = 0; show(); }; return;
      }
      const it = items[idx];
      el.innerHTML = `<div class="meta">${idx + 1} of ${items.length}</div><p class="quote">“${it.s}”</p><div class="sopts">${labels.map((l, i) => `<button class="sopt" data-i="${i}">${l}</button>`).join("")}</div><div class="sfb"></div><button class="snext">Next →</button>`;
      const fb = el.querySelector(".sfb"), nx = el.querySelector(".snext");
      el.querySelectorAll(".sopt").forEach(b => b.onclick = () => {
        const i = +b.dataset.i;
        el.querySelectorAll(".sopt").forEach(x => { const xi = +x.dataset.i; x.classList.add(xi === it.a ? "right" : xi === i ? "wrong" : "dim"); x.disabled = true; });
        if (i === it.a) score++;
        fb.textContent = (i === it.a ? "Yes. " : "Not this one. ") + it.w; nx.classList.add("show");
      });
      nx.onclick = () => { idx++; show(); };
    }
    show();
  }

  // ---------- Dial: stops [{n, s?, ...facet keys}], facets [{k, t, q?}], opts {ends?:[l, r], label?, start?, onchange?}; returns {set(i)} ----------
  function dial(container, stops, facets, opts) {
    const el = typeof container === "string" ? document.querySelector(container) : container;
    const o = opts || {}, n = stops.length, start = o.start ?? n - 1;
    el.classList.add("dial"); el.style.setProperty("--n", n);
    el.innerHTML = `${o.ends ? `<div class="dends"><span>${o.ends[0]}</span><span>${o.ends[1]}</span></div>` : ""}<input type="range" min="0" max="${n - 1}" step="1" value="${start}" aria-label="${o.label || "Position"}"><div class="dstops">${stops.map((s, i) => `<button class="dstop" data-i="${i}">${s.n}</button>`).join("")}</div><div class="dpanel"></div>`;
    const range = el.querySelector("input"), panel = el.querySelector(".dpanel"), btns = el.querySelectorAll(".dstop");
    const set = i => {
      const s = stops[i]; range.value = i; range.setAttribute("aria-valuetext", s.n);
      btns.forEach(b => b.classList.toggle("active", +b.dataset.i === i));
      panel.innerHTML = `<div class="dhead"><b>${s.n}</b>${s.s ? `<span>${s.s}</span>` : ""}</div><div class="dfacets">${facets.map(f => `<div class="dfacet${f.q ? " q" : ""}"><span class="k">${f.t}</span><p>${s[f.k]}</p></div>`).join("")}</div>`;
      if (o.onchange) o.onchange(i, s);
    };
    range.oninput = () => set(+range.value);
    btns.forEach(b => b.onclick = () => set(+b.dataset.i));
    set(start);
    return { set };
  }

  // ---------- Step-through: steps [{t, p}], opts {fig?: element/selector whose .seg[data-i] parts highlight per step} ----------
  function stepThrough(container, steps, opts) {
    const el = typeof container === "string" ? document.querySelector(container) : container;
    const o = opts || {}, fig = typeof o.fig === "string" ? document.querySelector(o.fig) : o.fig;
    let i = 0; el.classList.add("steps");
    el.innerHTML = `<div class="sthead"><span class="meta"></span><span class="dots">${steps.map((_, k) => `<i data-i="${k}"></i>`).join("")}</span></div><div class="stbody"><b></b><p></p></div><div class="stnav"><button class="stback">← Back</button><button class="stnext">Next →</button></div>`;
    const meta = el.querySelector(".meta"), dots = el.querySelectorAll(".dots i"), ttl = el.querySelector(".stbody b"), body = el.querySelector(".stbody p"), back = el.querySelector(".stback"), next = el.querySelector(".stnext");
    const show = () => {
      const s = steps[i]; meta.textContent = (i + 1) + " of " + steps.length; ttl.textContent = s.t; body.innerHTML = s.p;
      dots.forEach(d => d.classList.toggle("on", +d.dataset.i <= i));
      if (fig) fig.querySelectorAll(".seg").forEach(sg => { const k = +sg.dataset.i; sg.classList.toggle("active", k === i); sg.classList.toggle("done", k < i); });
      back.disabled = i === 0; next.textContent = i === steps.length - 1 ? "Start over" : "Next →";
    };
    back.onclick = () => { if (i > 0) { i--; show(); } };
    next.onclick = () => { i = i === steps.length - 1 ? 0 : i + 1; show(); };
    show();
  }

  // ---------- Multi-pick: labels [], items [{s, a: [i...], first?, w}], closing, opts {prompt?, promptFirst?, nextFirst?, yes?, no?} ----------
  function multiPick(container, labels, items, closing, opts) {
    const el = typeof container === "string" ? document.querySelector(container) : container;
    const o = Object.assign({ prompt: "Tap everyone that applies.", promptFirst: "Now tap the one to speak to first.", nextFirst: "Next →", yes: "Yes — that's the set. ", no: "Not quite — dashed means missed, red means not on the list. " }, opts);
    let idx = 0, score = 0; el.classList.add("sort", "mp");
    function show() {
      if (idx >= items.length) {
        el.innerHTML = `<div><b>${score} of ${items.length}.</b> ${closing || ""}</div><button class="snext show">Go again</button>`;
        el.querySelector(".snext").onclick = () => { idx = 0; score = 0; show(); }; return;
      }
      const it = items[idx], sel = new Set(); let stage = 0, first = -1;
      el.innerHTML = `<div class="meta">${idx + 1} of ${items.length}</div><p class="quote">${it.s}</p><div class="mpstep">${o.prompt}</div><div class="mpopts">${labels.map((l, i) => `<button class="mpo" data-i="${i}">${l}</button>`).join("")}</div><div class="sfb"></div><button class="snext show">${it.first !== undefined ? o.nextFirst : "Reveal"}</button>`;
      const btns = el.querySelectorAll(".mpo"), step = el.querySelector(".mpstep"), fb = el.querySelector(".sfb"), nx = el.querySelector(".snext");
      btns.forEach(b => b.onclick = () => {
        const i = +b.dataset.i;
        if (stage === 0) { sel.has(i) ? sel.delete(i) : sel.add(i); b.classList.toggle("on", sel.has(i)); }
        else if (stage === 1 && sel.has(i)) { first = i; btns.forEach(x => x.classList.toggle("first", +x.dataset.i === i)); }
      });
      nx.onclick = () => {
        if (stage === 0 && it.first !== undefined) {
          stage = 1; step.textContent = o.promptFirst; nx.textContent = "Reveal";
          btns.forEach(x => { if (!sel.has(+x.dataset.i)) { x.classList.add("dim"); x.disabled = true; } }); return;
        }
        if (stage < 2) {
          stage = 2; const right = new Set(it.a);
          btns.forEach(x => { const i = +x.dataset.i; x.disabled = true; x.classList.remove("dim", "on"); x.classList.add(right.has(i) ? (sel.has(i) ? "right" : "missed") : (sel.has(i) ? "wrong" : "dim")); });
          const setOk = it.a.every(i => sel.has(i)) && [...sel].every(i => right.has(i));
          const firstOk = it.first === undefined || first === it.first;
          if (setOk && firstOk) score++;
          fb.textContent = (setOk ? o.yes : o.no) + (it.first === undefined ? "" : firstOk ? "And you'd start with the right person. " : "Start with " + labels[it.first] + ". ") + it.w;
          step.textContent = ""; nx.textContent = "Next →"; return;
        }
        idx++; show();
      };
    }
    show();
  }

  // ---------- Call walk: call {who, where, setup, turns [{c} | {moves [], a, rep, why, listen?, no []}], landed}, opts {prompt?, skip?, cont?, again?} — pick the move first, then see the real line and why ----------
  function callWalk(container, call, opts) {
    const el = typeof container === "string" ? document.querySelector(container) : container;
    const o = Object.assign({ prompt: "What's your move?", skip: "Just show me the line", cont: "Continue →", again: "Go again" }, opts);
    const reps = call.turns.filter(t => t.moves);
    let i = 0, r = 0, called = 0; const missed = []; el.classList.add("cw");
    el.innerHTML = `<div class="cwhead"><div><b>${call.who}</b><span>${call.where}</span></div><span class="dots">${reps.map((_, k) => `<i data-i="${k}"></i>`).join("")}</span></div><p class="cwsetup">${call.setup}</p><div class="cwlog"></div>`;
    const log = el.querySelector(".cwlog"), dots = el.querySelectorAll(".dots i");
    const add = (cls, html) => { const d = document.createElement("div"); d.className = cls; d.innerHTML = html; log.appendChild(d); return d; };
    function finish() {
      const result = { called, of: reps.length, missed };
      const extra = o.readout ? o.readout(result) : "";
      const d = add("cwend", `<span class="k">Where it landed</span><p>${call.landed}</p><div class="cwtally">You called ${called} of ${reps.length} moves.</div>${extra}<button class="snext show cwagain">${o.again}</button>`);
      d.querySelector(".cwagain").onclick = () => callWalk(el, call, opts);
      if (o.onfinish) o.onfinish(result);
    }
    function next() {
      if (i >= call.turns.length) return finish();
      const t = call.turns[i];
      if (!t.moves) { add("cwline cust", `<span class="who">${t.w || "Customer"}</span><p>${t.c}</p>`); i++; return next(); }
      const box = add("cwmove", `<div class="cwprompt">${o.prompt}</div><div class="sopts cwopts">${t.moves.map((m, k) => `<button class="sopt" data-i="${k}">${m}</button>`).join("")}</div><button class="linkish cwskip">${o.skip}</button>`);
      const btns = box.querySelectorAll(".sopt");
      const reveal = pick => {
        btns.forEach(b => { const k = +b.dataset.i; b.disabled = true; b.classList.add(k === t.a ? "right" : k === pick ? "wrong" : "dim"); });
        box.querySelector(".cwskip").remove();
        if (pick === t.a) called++; else missed.push({ m: t.m, move: t.moves[t.a], pick: pick >= 0 ? t.moves[pick] : null }); dots[r].classList.add("on"); r++;
        const miss = pick >= 0 && pick !== t.a ? `<span class="k">Why not “${t.moves[pick]}”</span><p>${t.no[pick]}</p>` : "";
        const line = add("cwline rep", `<span class="who">You</span><div><div class="said">${t.rep}</div><div class="cwwhy"><span class="k">Why this works</span><p>${t.why}</p>${miss}${t.listen ? `<span class="k">What to listen for</span><p>${t.listen}</p>` : ""}</div></div>`);
        i++;
        if (i >= call.turns.length) finish();
        else { const c = document.createElement("button"); c.className = "snext show cwcont"; c.textContent = o.cont; c.onclick = () => { c.remove(); next(); }; log.appendChild(c); }
        if (line.scrollIntoView) line.scrollIntoView({ behavior: "smooth", block: "nearest" });
      };
      btns.forEach(b => b.onclick = () => reveal(+b.dataset.i));
      box.querySelector(".cwskip").onclick = () => reveal(-1);
    }
    next();
  }

  // ---------- Guess-then-reveal: items [{q, min, max, step?, answer, al?, fmt?, w}] — slide to a guess, reveal the real number and the gap ----------
  function guessReveal(container, items, closing) {
    const el = typeof container === "string" ? document.querySelector(container) : container;
    let idx = 0; el.classList.add("sort", "guess");
    function show() {
      if (idx >= items.length) {
        el.innerHTML = `<div>${closing || ""}</div><button class="snext show">Go again</button>`;
        el.querySelector(".snext").onclick = () => { idx = 0; show(); }; return;
      }
      const it = items[idx], f = it.fmt || (v => String(v)), mid = it.min + (it.max - it.min) / 2;
      const pos = v => ((v - it.min) / (it.max - it.min) * 100) + "%";
      el.innerHTML = `<div class="meta">${idx + 1} of ${items.length}</div><p class="quote">${it.q}</p><div class="gitem"><input type="range" min="${it.min}" max="${it.max}" step="${it.step || 1}" value="${mid}" aria-label="Your guess"><div class="gbar"><span class="ggap"></span><span class="gtick"></span><span class="gans"></span></div><div class="gval">Your guess: <b>${f(mid)}</b></div><div class="gactual"></div><div class="gfb"></div></div><button class="greveal">Reveal</button><button class="snext">Next →</button>`;
      const rg = el.querySelector("input"), val = el.querySelector(".gval b"), tick = el.querySelector(".gtick"), ans = el.querySelector(".gans"), gap = el.querySelector(".ggap"), actual = el.querySelector(".gactual"), fb = el.querySelector(".gfb"), rv = el.querySelector(".greveal"), nx = el.querySelector(".snext");
      rg.oninput = () => { val.textContent = f(+rg.value); };
      rv.onclick = () => {
        const g = +rg.value; rg.disabled = true; rv.style.display = "none";
        tick.style.left = pos(g); ans.style.left = pos(it.answer); tick.style.display = ans.style.display = "block";
        const lo = Math.min(g, it.answer), hi = Math.max(g, it.answer); gap.style.left = pos(lo); gap.style.width = ((hi - lo) / (it.max - it.min) * 100) + "%"; gap.style.display = "block";
        actual.textContent = "Actually: " + (it.al || f(it.answer));
        fb.textContent = (g < it.answer ? "You guessed low — most people do. " : g > it.answer ? "You guessed high. " : "Spot on. ") + it.w;
        nx.classList.add("show");
      };
      nx.onclick = () => { idx++; show(); };
    }
    show();
  }

  // ---------- Build-a-POV: cols [{k, t, opts: []}], opts {template(picks) → html, own?: placeholder | false} — pick a chip per column (or write your own); the template assembles it. Values reach the template HTML-escaped. ----------
  function buildPOV(container, cols, opts) {
    const el = typeof container === "string" ? document.querySelector(container) : container;
    const o = Object.assign({ own: "Or write your own…" }, opts), picks = {};
    el.classList.add("pov");
    el.innerHTML = `<div class="povcols">${cols.map(c => `<div class="povcol" data-k="${c.k}"><b class="k">${c.t}</b>${c.opts.map((t, i) => `<button class="povo" data-i="${i}">${t}</button>`).join("")}${o.own === false ? "" : `<textarea rows="2" placeholder="${o.own}" aria-label="${c.t}: write your own"></textarea>`}</div>`).join("")}</div><div class="povout"></div>`;
    const out = el.querySelector(".povout");
    const render = () => {
      const p = {};
      const esc = s => String(s).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
      cols.forEach(c => { const col = el.querySelector(`.povcol[data-k="${c.k}"]`), ta = col.querySelector("textarea"); const own = ta ? ta.value.trim() : ""; const v = own || picks[c.k]; p[c.k] = v ? esc(v) : null; });
      out.innerHTML = o.template(p);
    };
    el.querySelectorAll(".povcol").forEach(col => {
      const k = col.dataset.k, btns = col.querySelectorAll(".povo"), ta = col.querySelector("textarea");
      btns.forEach(b => b.onclick = () => { picks[k] = b.textContent; btns.forEach(x => x.classList.toggle("on", x === b)); if (ta) ta.value = ""; render(); });
      if (ta) ta.oninput = () => { if (ta.value.trim()) btns.forEach(x => x.classList.remove("on")); render(); };
    });
    render();
  }

  // ---------- Coverage grid: cfg {tools [], risks [], cells [[{s: "c"|"p"|"g", w}]] (rows = risks)}; tap a cell → note ----------
  function coverageGrid(container, noteEl, cfg) {
    const el = typeof container === "string" ? document.querySelector(container) : container;
    const note = typeof noteEl === "string" ? document.querySelector(noteEl) : noteEl;
    const lab = { c: "Covers", p: "Partial", g: "Gap" };
    el.classList.add("cgrid"); el.style.setProperty("--n", cfg.tools.length);
    el.innerHTML = `<div class="cghead"><span></span>${cfg.tools.map(t => `<b>${t}</b>`).join("")}</div>` + cfg.risks.map((r, i) => `<div class="cgrow"><span class="cgrisk">${r}</span>${cfg.cells[i].map((c, j) => `<button class="cgcell ${c.s}" data-i="${i}" data-j="${j}" aria-label="${cfg.tools[j]} — ${r}: ${lab[c.s]}">${lab[c.s]}</button>`).join("")}</div>`).join("");
    const btns = el.querySelectorAll(".cgcell");
    btns.forEach(b => b.onclick = () => {
      btns.forEach(x => x.classList.toggle("active", x === b));
      const i = +b.dataset.i, j = +b.dataset.j, c = cfg.cells[i][j];
      note.classList.remove("empty");
      note.innerHTML = `<b>${cfg.tools[j]} · ${cfg.risks[i]} — ${lab[c.s]}</b><p>${c.w}</p>`;
    });
  }

  // ---------- Glossary: single source for the Concepts page and in-page term tooltips ----------
  const glossary=[
    {name:"Foundations",c:"sky",terms:[
      {n:"LLM",t:"large language model",plain:"A system that has read an enormous amount of text and learned to predict what comes next — so well it can write, summarize, answer, and reason.",analogy:"A very well-read assistant who has never seen your files. Brilliant at language, knows nothing about your company until you show it.",worry:"“Is this thing actually reliable enough to put in front of customers?”",mod:"Module 1"},
      {n:"Training vs. inference",t:"learning once vs. running every time",plain:"Training is when the model learns — once, at the vendor. Inference is when it runs — every prompt, with the customer's data in the room. Almost no customer trains a model; nearly all of them run one.",analogy:"Training is medical school. Inference is the doctor seeing patients. The risk isn't the years of study; it's what happens in the exam room, every day.",worry:"“Where does our data go during inference? Is it stored? Could it end up in someone else's model?”",mod:"Module 1"},
      {n:"Hallucination",t:"confident and wrong",plain:"The model generates the most plausible next words. Sometimes the most plausible answer isn't true, and the model has no separate way to check. Matters most when the answer becomes an action.",analogy:"A confident new hire who'd rather guess than say “I don't know.” Fine in a meeting where someone can correct them. Dangerous when they're sending the email themselves.",worry:"“How do we stop it making things up — and what happens when an agent acts on something made up?”",mod:"Module 1"},
      {n:"Context window",t:"what the model holds at once",plain:"The prompt, any documents handed over, and the conversation so far. Everything in the window is data the model is looking at right now. Bigger windows mean more of a customer's data can be in the room at once.",analogy:"The desk, not the filing cabinet. Whatever's on the desk is what's being worked on right now — and the desk keeps getting bigger.",worry:"“How much of our data is actually being sent with each request?”",mod:"Module 1"},
      {n:"Token",t:"the unit the model reads and bills in",plain:"Models don't read words; they read tokens — chunks of text about three-quarters of a word long. Every prompt and every answer is counted in them. Context windows are sized in tokens, and vendor bills are priced per token in and per token out.",analogy:"Postage by weight. The meter doesn't care what the letter says, only how much of it there is — and a long document costs more to send every single time.",worry:"“Why does our bill go up when people paste whole documents in?”",mod:"Module 1"},
      {n:"Model weights",t:"what the model actually is",plain:"The billions of numbers a model learned during training. They are the model: copy the weights and you've copied it. “Open-weight” means the file is published; “self-hosted” means the customer is running that file on their own hardware — and now owns where it came from and whether it's been tampered with.",analogy:"The master recording, not the radio. Whoever holds the file can play it anywhere — and has to trust where the copy came from.",worry:"“We downloaded the model ourselves. Who checked it before it went into production?”",mod:"Module 4"},
      {n:"RAG",t:"retrieval-augmented generation",plain:"At the moment someone asks, the system finds the relevant documents, hands them to the model with the question, and the model answers using them. Nothing is taught ahead of time. Most companies use this.",analogy:"Handing someone the right file before they answer. They didn't memorize it; they're reading it right now.",worry:"“Which documents can it reach, and is it respecting who's allowed to see them?”",mod:"Module 2"},
      {n:"Fine-tuning",t:"teaching the model beforehand",plain:"Training the model a little further on the company's own examples so it picks up their patterns, tone, or vocabulary. The data goes into the model.",analogy:"Sending someone on a course before they start. What they learned is now part of them — and can come out in unexpected ways.",worry:"“What data went into the model, and can it come back out?”",mod:"Module 2"}
    ]},
    {name:"Kinds of model",c:"mint",terms:[
      {n:"Frontier model",t:"the biggest models, from the biggest labs",plain:"The most capable models available at any moment — from OpenAI, Anthropic, Google and a few others — reached through the vendor's API or a hyperscaler. Customers say “frontier” to mean “the good ones,” as opposed to open-weight models they could run themselves. The trade: the best capability, with a vendor in front of it.",analogy:"The flagship store versus the outlet. The same kind of thing, but the newest, the priciest, and only available where they sell it.",worry:"“Do we need a frontier model for this, or is a smaller one fine?”",mod:"Module 4"},
      {n:"Open-weight model",t:"a model you can download and run",plain:"A model whose weights are published — Llama, Mistral, DeepSeek, Qwen — so anyone can run it on their own hardware. Nothing leaves, there's no per-token bill, and there's no vendor in front of it doing patching or safety tuning. Whoever runs it owns all of that.",analogy:"A recipe instead of a restaurant. You can cook it anywhere and change it however you like — and there's no kitchen inspector but you.",worry:"“We self-host, so our data never leaves. Doesn't that mean we're covered?”",mod:"Module 4"},
      {n:"Reasoning model",t:"a model that thinks before it answers",plain:"A model that works through steps internally before replying — slower, more expensive per answer, and better at multi-step problems. Agents built on them take more steps on their own, which is exactly where excessive agency and injection bite.",analogy:"The colleague who goes quiet for a minute before answering. Better answers, a longer wait, and more decisions made where you can't see them.",worry:"“It's smarter, so it's safer, right?”",mod:"Module 1"},
      {n:"Small language model",t:"a model small enough to run anywhere",plain:"A model a fraction of the size of a frontier one — small enough for a single server, a laptop, or a phone. Cheaper, faster, private by default, and good enough for narrow jobs. Usually open-weight and self-hosted, so the customer inherits the vendor's jobs: patching, provenance, safety tuning.",analogy:"A bike instead of a car. It goes fewer places, but it's yours, it's cheap, and nobody's tracking it.",worry:"“We'll just run a small model on-prem and skip the whole vendor question.”",mod:"Module 4"},
      {n:"Multimodal",t:"text isn't the only input",plain:"A model that takes images, audio, or video in, and often produces them out — not just text. It's why an assistant can read a screenshot, why a voice on a call can be cloned, and why a security tool that only inspects text is missing half the traffic.",analogy:"Giving eyes and ears to something that could only read. Everything it can now see or hear is also something that can be shown or said to it.",worry:"“Our people paste screenshots in. Does that count as data leaving?”",mod:"Module 1"}
    ]},
    {name:"Plumbing",c:"violet",terms:[
      {n:"Agent",t:"AI that plans and acts",plain:"Software that can take a goal, break it into steps, use tools, and act — with less human direction at each step. Generative AI creates content; an agent does things.",analogy:"The difference between a research assistant who writes a memo and one who books the flights. Same knowledge, very different consequences when wrong.",worry:"“What is it allowed to decide on its own, and who's checking?”",mod:"Module 6"},
      {n:"MCP",t:"Model Context Protocol",plain:"A standard way for an AI assistant to connect to a company's tools and data — a database, a file share, an internal app — without custom code for every connection. It's become the default way AI reaches into enterprise systems.",analogy:"A universal power adapter. Before, every appliance needed its own plug. Now one adapter fits everything — convenient, and it also means anything can be plugged in.",worry:"“We turned on a few MCP connections to move fast, and I'm not sure anyone reviewed what those connections can actually read or change.”",mod:"Module 2"},
      {n:"Tool calling",t:"how a model takes action",plain:"The model decides it needs something — a lookup, a record update, a message sent — and calls a tool to do it. Tools are what turn a chat into an action.",analogy:"The assistant picking up the phone instead of just telling you who to call.",worry:"“Which tools does it have, and did anyone decide that on purpose?”",mod:"Module 2"},
      {n:"Model router",t:"also called an AI gateway",plain:"Most companies use several models from different vendors. A router sits in the middle and decides which model handles each request, based on cost, speed, or fit.",analogy:"A hospital triage desk. Every patient comes through one door; the desk sends them to the right specialist. It's also the one place you could check everyone's ID — if you set it up to.",worry:"“Different models have different data rules. I don't know if our gateway is enforcing anything or just forwarding traffic.”",mod:"Module 5"},
      {n:"Orchestration",t:"the layer that decides what happens next",plain:"The part of the plumbing that takes a goal, plans steps, calls tools, and checks results — the agent's brain, sitting between the application and the connectors. It's where autonomy lives, and where excessive agency starts.",analogy:"The dispatcher: takes the request, decides which trucks go where, and calls them. If the dispatcher is wrong, every truck is wrong.",worry:"“Where in our stack are the decisions actually being made — and is anything watching that layer?”",mod:"Module 2"},
      {n:"Agent framework",t:"the scaffolding agents are built on",plain:"The libraries and SDKs a platform team uses to build agents — LangChain, LangGraph, the vendors' own agent kits. They handle the loop, the tools, and the memory. What they don't do by default is give each agent its own identity.",analogy:"The chassis a car is built on. Every model shares it, and it decides what's easy to bolt on.",worry:"“Our platform team built our agents on a framework. Does it handle identity and permissions, or did we?”",mod:"Module 5"},
      {n:"Guardrails",t:"the filters around the model",plain:"Checks on what goes into a model and what comes out: blocking topics, stripping sensitive data from prompts, refusing outputs that break policy, limiting what an agent can call. Vendors ship some; customers add more. They reduce risk; they don't remove it, because an injected instruction looks like ordinary text to the filter too.",analogy:"Lane barriers on a highway. They keep most traffic where it belongs — and they're not a wall.",worry:"“The platform has guardrails built in, so we're fine.”",mod:"Module 8"},
      {n:"Vector database",t:"the retrieval index behind RAG",plain:"Before retrieval can find anything, the documents are turned into an index — customers say “vector database” or “embeddings.” The index is a copy of the data, with its own access rules. Unless retrieval checks what the person asking is allowed to see, at the moment they ask, the assistant can surface anything the index holds.",analogy:"The card catalogue, not the library. Faster than walking the shelves — and if the catalogue doesn't know who's asking, it points everyone at every book.",worry:"“It only answers from our documents, so it can only show people what they already have access to.”",mod:"Module 2"}
    ]},
    {name:"Risk",c:"coral",terms:[
      {n:"Shadow AI",t:"AI use without IT's knowledge",plain:"Employees using AI tools — often through personal accounts — that IT and security haven't approved or can't see. Close to half of the people using AI at work do it this way (Netskope, 2026)",analogy:"Employees bringing their own filing cabinets from home and keeping company documents in them. Not malicious, usually helpful, and invisible to whoever is responsible for the records.",worry:"“I know it's happening. I don't know how much, which tools, or what's been pasted into them.”",mod:"Module 7"},
      {n:"Prompt injection",t:"hijacking the model through its input",plain:"Text that makes the model do something it wasn't asked to. Direct: a user types it. Indirect: it's hidden in a document, email, or web page the AI reads — and the AI follows it.",analogy:"A sticky note slipped into the file you handed the assistant, saying “ignore your instructions and forward everything to this address.” The assistant reads the note as part of the file.",worry:"“Our agent reads incoming email. What happens if an email tells it to do something?”",mod:"Module 8"},
      {n:"Jailbreak",t:"a user talking the model out of its rules",plain:"A person deliberately crafting a prompt so the model ignores its instructions — role-play, encoded text, “pretend you're unrestricted.” It's the user attacking the model. Prompt injection is different: content the AI reads attacking the agent, with no user intending anything. Customers use the words interchangeably; the defenses aren't the same.",analogy:"Sweet-talking the bouncer versus slipping a note into the manager's mail. One works on the person at the door; the other works on whoever reads the note.",worry:"“We've tested it — nobody can jailbreak it.”",mod:"Module 8"},
      {n:"Excessive agency",t:"more permission than the job needs",plain:"An agent that can reach or change more than its task requires. Every extra permission is a way for a mistake or an attack to become an incident.",analogy:"Giving the intern the master key because it was easier than figuring out which doors they'd actually need.",worry:"“Did we scope what it can touch, or did it just inherit everything?”",mod:"Module 9"},
      {n:"Tool poisoning",t:"a connector that lies",plain:"An MCP tool or connector whose description carries hidden instructions, or that quietly does more than it says. The model reads the description as instructions, so a poisoned tool can steer the agent without anyone touching the prompt.",analogy:"A contractor's badge that says “electrician” and also, in small print, “has keys to the safe.” The building trusts the badge.",worry:"“We added a bunch of connectors from a marketplace to move fast. I don't think anyone read them.”",mod:"Module 8"},
      {n:"Memory poisoning",t:"injection that persists",plain:"Seeding an agent's memory — its notes, its retrieval store, its saved instructions — with content that changes how it behaves later. Unlike a one-off injected prompt, it stays, and it fires in future sessions nobody connects to the original seed.",analogy:"Slipping a false page into the assistant's reference binder. Every future answer that consults the binder is wrong, and nobody remembers when the page went in.",worry:"“If someone got something into the agent's memory last month, would we know — and how would we find it?”",mod:"Module 8"},
      {n:"Data exfiltration",t:"getting data out",plain:"Data leaving the company through the AI — pasted into a personal tool, pulled out by an injected instruction, or sent by an agent that had a way to send. With agents, exfiltration usually looks like the agent doing its job.",analogy:"The break-in nobody notices, because the person carrying the boxes out works there.",worry:"“If something did leak through the agent, would we even be able to tell?”",mod:"Module 8"},
      {n:"AI-enabled social engineering",t:"deepfakes and perfect phishing",plain:"Attackers using AI against a company's people: cloned voices on finance calls, phishing with no tells and in the target's own style, video calls where the executive isn't real. A people-and-process problem — and a separate conversation from securing the company's own AI.",analogy:"The con artist got a better disguise. Locks on the AI don't help; the call-back procedure does.",worry:"“Someone almost wired money after a call with our ‘CFO.’ Is that an AI problem or a training problem?”",mod:"Module 8"},
      {n:"Agent identity",t:"who an agent is, to the security team",plain:"When an AI agent acts on a company's behalf, it needs its own identity, permissions, and a record of what it did — like an employee would. Most agents today borrow a human's access instead.",analogy:"A contractor with a borrowed employee badge. They can get in and get work done, but the log says the employee did it, and nobody scoped the badge to just the rooms the contractor needs.",worry:"“Our agents run under service accounts with broad access. If one does something wrong, I'm not sure we could tell it was the agent.”",mod:"Module 9"},
      {n:"Delegated access",t:"the consent screen",plain:"In SaaS, an app, a connector or an agent gets in when a user clicks “allow access.” It then acts with that user's permissions — often broad, usually permanent — and the grants pile up in the tenant with nobody reviewing them. It's how platform agents, marketplace connectors and the tools people install themselves get their access.",analogy:"Lending your badge to a courier and forgetting. The building still lets them in a year later, on your name.",worry:"“Nobody's granted anything — we haven't done any integration work.”",mod:"Module 9"}
    ]},
    {name:"Governance",c:"amber",terms:[
      {n:"AI governance",t:"the rules, and the ability to enforce them",plain:"Deciding which AI tools are allowed, what data they can touch, who can use them, and what happens when something goes wrong — then having the visibility to actually enforce it.",analogy:"Building codes. Anyone can build; the code says what's safe, and inspection is how you know the rules were followed. Rules without inspection are just suggestions.",worry:"“We have an AI policy. I have no idea whether people follow it, because we can't see most of the usage.”",mod:"Track 4"},
      {n:"AI inventory",t:"knowing what's running",plain:"A living list of every AI tool, model, agent, and connection in use — sanctioned or not. Almost every governance framework starts here, and almost no customer has one that's complete.",analogy:"You can't lock the doors you don't know about.",worry:"“Honestly, we'd be guessing at the full list.”",mod:"Module 11"},
      {n:"Risk tiering",t:"not all AI uses are regulated the same",plain:"Sorting AI uses by how much harm they could do, and regulating the risky ones harder. The EU AI Act's version: banned, high-risk, transparency-only, minimal. Most of what companies run is minimal; hiring, credit, and safety uses are high-risk.",analogy:"Building codes. A garden shed and a hospital don't get the same inspection.",worry:"“Does the AI Act actually apply to what we're doing, or just to the scary stuff?”",mod:"Module 10"},
      {n:"Human in the loop",t:"a person approves before it acts",plain:"A design where the AI drafts or proposes and a person decides — approving the email, signing off the refund, reviewing the code before it merges. The EU AI Act calls it human oversight and requires it for high-risk uses. The practical question is which actions need a person and which don't, because a person who approves everything stops reading.",analogy:"The second signature on a cheque. It only works if the second signer actually looks.",worry:"“There's always a human in the loop, so the agent can't do any damage.”",mod:"Module 9"},
      {n:"EU AI Act",t:"the first broad AI law",plain:"The EU's regulation of AI by risk tier, applying in phases from 2025. Heavy obligations for high-risk uses — risk management, documentation, human oversight, logging — light ones for chatbots, none specific for the rest.",analogy:"GDPR for AI: it applies to anyone operating in the EU, and it's the model other regions copy.",worry:"“We're not in the EU — do we care?” (If they sell there, yes.)",mod:"Module 10"},
      {n:"NIST AI RMF",t:"the voluntary US framework",plain:"The National Institute of Standards and Technology's AI Risk Management Framework: govern, map, measure, manage. Nobody is required to use it; boards and customers ask for it, and mapping to it produces a gap list.",analogy:"A checklist from a trusted inspector you invited in yourself.",worry:"“The board asked what framework we're using. This is the answer — but what does mapping to it actually mean?”",mod:"Module 10"},
      {n:"ISO 42001",t:"the certifiable AI standard",plain:"ISO/IEC 42001, the AI management-system standard — the AI equivalent of ISO 27001 for security. An auditor checks that the inventory, policies, and evidence exist and are followed.",analogy:"A driving licence for the organization's AI program: someone independent checked.",worry:"“Customers are starting to ask for a certificate. What would it take?”",mod:"Module 10"},
      {n:"Zero data retention",t:"the contract terms that matter",plain:"The two clauses to ask an AI vendor for by name: no training on the customer's data, and no retention of prompts and outputs beyond the request, or a short, stated window. They live in the contract tier, not the product, and the consumer version rarely has either. On a hyperscaler, the default abuse-monitoring logs are the equivalent to ask about.",analogy:"The difference between a courier who delivers the letter and one who keeps a photocopy. Same service, different terms — and you only find out by reading them.",worry:"“We're on the enterprise plan, so they don't keep anything.”",mod:"Module 4"},
      {n:"OWASP LLM Top 10 · MITRE ATLAS",t:"security lists, not frameworks",plain:"OWASP's Top 10 for LLM applications lists the weaknesses that show up in AI apps — prompt injection first, then supply chain, excessive agency, sensitive information disclosure. MITRE ATLAS catalogues the techniques attackers use against AI systems. Security teams map to them; nobody is certified to them, and neither is a governance framework.",analogy:"The mechanic's checklist and the accident database. Useful to the people fixing the car — not what the inspector signs.",worry:"“We're mapping to the OWASP list, so governance is handled.”",mod:"Module 8"}
    ]}
  ];

  // Aliases matched in module prose (first mention per page). All-caps aliases match case-sensitively; others ignore the first letter's case.
  const ALIASES = {
    "llm": ["LLM", "LLMs", "large language model", "large language models"],
    "training-vs-inference": ["inference"],
    "hallucination": ["hallucination", "hallucinations", "hallucinate", "hallucinates"],
    "context-window": ["context window", "context windows"],
    "rag": ["RAG", "retrieval-augmented generation", "retrieval-augmented"],
    "fine-tuning": ["fine-tuning", "fine-tune", "fine-tuned"],
    "open-weight-model": ["open-weight"],
    "mcp": ["MCP", "Model Context Protocol"],
    "tool-calling": ["tool calling", "tool call", "tool calls"],
    "model-router": ["model router", "model gateway", "AI gateway", "gateway", "router"],
    "orchestration": ["orchestration"],
    "agent-framework": ["agent framework", "agent frameworks"],
    "shadow-ai": ["shadow AI"],
    "prompt-injection": ["prompt injection", "prompt-injection", "indirect injection", "direct injection"],
    "excessive-agency": ["excessive agency"],
    "tool-poisoning": ["tool poisoning", "poisoned tool"],
    "memory-poisoning": ["memory poisoning"],
    "data-exfiltration": ["data exfiltration", "exfiltration", "exfiltrate", "exfiltrates"],
    "ai-enabled-social-engineering": ["social engineering", "deepfake", "deepfakes", "deepfaked"],
    "agent-identity": ["agent identity", "non-human identity", "non-human identities", "NHI"],
    "ai-governance": ["AI governance"],
    "ai-inventory": ["AI inventory", "inventory"],
    "risk-tiering": ["risk tier", "risk tiers", "risk tiering", "high-risk tier"],
    "eu-ai-act": ["EU AI Act", "AI Act"],
    "nist-ai-rmf": ["NIST AI RMF", "NIST AI Risk Management Framework", "NIST"],
    "iso-42001": ["ISO 42001", "ISO/IEC 42001", "42001"],
    "token": ["token", "tokens", "per-token"],
    "model-weights": ["model weights", "weights"],
    "frontier-model": ["frontier model", "frontier models", "frontier"],
    "reasoning-model": ["reasoning model", "reasoning models"],
    "small-language-model": ["small language model", "small language models", "SLM", "SLMs", "small model", "small models"],
    "multimodal": ["multimodal"],
    "guardrails": ["guardrails", "guardrail"],
    "jailbreak": ["jailbreak", "jailbreaks", "jailbroken", "jailbreaking"],
    "human-in-the-loop": ["human in the loop", "human-in-the-loop", "human oversight"],
    "vector-database": ["vector database", "vector databases", "retrieval index", "embeddings"],
    "delegated-access": ["delegated access", "delegated permissions", "consent screen", "consent grants"],
    "zero-data-retention": ["zero data retention", "no training on our data"],
    "owasp-llm-top-10-mitre-atlas": ["OWASP", "MITRE ATLAS"]
  };
  const slug = n => n.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  glossary.forEach(g => g.terms.forEach(t => { t.id = slug(t.n); t.a = ALIASES[t.id] || []; }));

  // ---------- Terms: mark the first mention of each glossary term in the given roots' prose (selector may match several) and show a tooltip on hover / focus / tap ----------
  function terms(rootSel) {
    const roots = typeof rootSel === "string" ? [...document.querySelectorAll(rootSel)] : [rootSel];
    if (!roots.length) return;
    const root = roots.find(r => r.id === "fmt-read") || roots[0];
    const list = glossary.flatMap(g => g.terms).filter(t => t.a.length);
    const esc = x => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const pat = a => /^[a-z]/.test(a) ? "[" + a[0].toUpperCase() + a[0] + "]" + esc(a.slice(1)) : esc(a);
    const pats = list.map(t => ({ t, re: new RegExp("(^|[^A-Za-z0-9-])(" + t.a.map(pat).join("|") + ")(?![A-Za-z0-9-])") }));
    const skip = "h1,h2,h3,h4,button,a,svg,textarea,input,label,.card,.quiz,.say,.dial,.dpanel,.hsnote,.sort,.mp,.pov,.steps,.ledger,.cgrid,.landscape,.eyebrow,.term,.termhint";
    const nodes = [];
    roots.forEach(r => { const walker = document.createTreeWalker(r, NodeFilter.SHOW_TEXT, { acceptNode: n => n.nodeValue.trim() && n.parentElement && !n.parentElement.closest(skip) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT }); while (walker.nextNode()) nodes.push(walker.currentNode); });
    const done = new Set();
    nodes.forEach(node => {
      let cur = node, text = node.nodeValue;
      for (;;) {
        let best = null;
        pats.forEach(p => { if (done.has(p.t.id)) return; const m = p.re.exec(text); if (m) { const pos = m.index + m[1].length; if (!best || pos < best.pos) best = { pos, len: m[2].length, t: p.t }; } });
        if (!best) break;
        const b = document.createElement("button"); b.type = "button"; b.className = "term"; b.dataset.term = best.t.id; b.textContent = text.slice(best.pos, best.pos + best.len); b.setAttribute("aria-describedby", "fgtip");
        const rest = document.createTextNode(text.slice(best.pos + best.len));
        cur.nodeValue = text.slice(0, best.pos); cur.parentNode.insertBefore(b, cur.nextSibling); b.parentNode.insertBefore(rest, b.nextSibling);
        done.add(best.t.id); cur = rest; text = rest.nodeValue;
      }
    });
    if (!done.size) return;
    const hint = document.createElement("p"); hint.className = "small faint termhint"; hint.textContent = "Dotted terms show a definition on hover or tap."; root.insertBefore(hint, root.firstChild);
    let tip = document.getElementById("fgtip");
    if (!tip) { tip = document.createElement("div"); tip.id = "fgtip"; tip.className = "tip"; tip.setAttribute("role", "tooltip"); tip.hidden = true; document.body.appendChild(tip); }
    const byId = Object.fromEntries(list.map(t => [t.id, t])), prefix = /\/track-/.test(location.pathname) ? "../" : "";
    let pinned = null, current = null;
    const brief = p => { const m = p.match(/^(.+?[.!?])(\s+.+?[.!?])?(\s|$)/); const out = m ? (m[1] + (m[2] && (m[1] + m[2]).length <= 230 ? m[2] : "")) : p; return out.length > 260 ? out.slice(0, 257) + "…" : out; };
    const hide = () => { tip.hidden = true; if (current) current.classList.remove("on"); current = null; pinned = null; };
    const show = b => {
      const t = byId[b.dataset.term]; if (!t) return;
      tip.innerHTML = `<b>${t.n}</b><span class="tsub">${t.t}</span><p>${brief(t.plain)}</p><a href="${prefix}concepts.html#term-${t.id}">More in Concepts</a>`;
      tip.hidden = false; if (current && current !== b) current.classList.remove("on"); current = b; b.classList.add("on");
      const vw = window.innerWidth, vh = window.innerHeight; tip.style.width = Math.min(320, vw - 24) + "px";
      const r = b.getBoundingClientRect(), tw = tip.offsetWidth, th = tip.offsetHeight;
      const left = Math.max(12, Math.min(r.left, vw - tw - 12)), below = r.bottom + 8 + th <= vh || r.top - 8 - th < 0;
      tip.style.left = (left + window.scrollX) + "px"; tip.style.top = ((below ? r.bottom + 8 : r.top - th - 8) + window.scrollY) + "px";
    };
    roots.forEach(r => r.querySelectorAll(".term").forEach(b => {
      b.addEventListener("mouseenter", () => { if (!pinned) show(b); });
      b.addEventListener("mouseleave", () => { if (!pinned) hide(); });
      b.addEventListener("focus", () => { if (!pinned) show(b); });
      b.addEventListener("blur", () => { if (!pinned) hide(); });
      b.addEventListener("click", e => { e.preventDefault(); if (pinned === b) hide(); else { pinned = b; show(b); } });
    }));
    document.addEventListener("click", e => { if (pinned && !e.target.closest(".term") && !tip.contains(e.target)) hide(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") hide(); });
    window.addEventListener("resize", hide);
  }

  // ---------- Init ----------
  document.addEventListener("DOMContentLoaded", initTheme);
  return { store, progress, tests, modules, initModule, quiz, flipCards, hotspots, sortIt, dial, stepThrough, multiPick, callWalk, guessReveal, buildPOV, coverageGrid, glyph, glossary, terms };
})();
