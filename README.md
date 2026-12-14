# Field Guide

A free field guide for sellers and sales engineers on AI risk and security: what customers are building with AI, where it goes wrong, how they govern it, who is in the room, and how to hold the conversation. It is vendor-neutral and names no product of its own.

**Use it:** https://fieldguide.forkthis.ai

## What's in it

- **Fourteen modules in five tracks.** How AI actually works, what customers are building, what goes wrong, how customers govern it, and having the conversation. Each module opens on a full Read version and has a short video primer, a line you can say on a call, and a quick check. The twelve core modules take about 88 minutes.
- **Concepts.** 40 terms in plain language, each with an analogy and what the customer is usually thinking.
- **Conversations.** Seven real calls you play through (pick your move, then see what the rep said and why), 24 questions worth asking, 15 practice scenarios, and three mock calls to test yourself.
- **Playbooks.** Healthcare, financial services, manufacturing and public sector: what they're building, what governs it, who's in the room, and questions to open with. Every claim is listed with its source and a confidence flag in `docs/playbooks/`.

Nothing is tracked. Progress is saved in your own browser and nowhere else.

The rules and statistics are summarized for conversation, not compliance advice, and they date quickly. Each source note says when it was last checked.

## Run it yourself

It's a static site: HTML, CSS and JavaScript with no build step and no third-party hosts. Copy `site/` to any web root, or open `site/index.html` in a browser.

```sh
npm install        # once: installs jsdom for the test suite
npm run serve      # local preview at http://localhost:8080
npm test           # syntax, render, interactives, links, CSP audit
```

The module videos are not in this repository. They play on the live site. A copy of `site/` without them still has the full Read version of every module; only the Watch tab's video is missing.

To build your own training site from it, keep `site/assets/site.js`. It holds the reusable pieces: quizzes, flip cards, hotspot diagrams, sort-it exercises, sliders, step-throughs, coverage grids and the play-through calls. Then replace the modules. `CLAUDE.md` documents every component and the steps to add a module, and `docs/handoff.md` explains what was tried and why.

## Repository

| Path | What |
|---|---|
| `site/` | The site. Copy this folder to a web root and it works. |
| `docs/curriculum-plan.md` | The 14-module plan: learning goals, visuals, interactives. |
| `docs/scripts/` | The reference script and the short video script for each module. |
| `docs/playbooks/` | Sources and confidence for every playbook claim. |
| `docs/handoff.md` | Decisions, rejected directions and known pitfalls. |
| `docs/datasheet/` | A one-page PDF about the guide, and the HTML it's printed from. |
| `scripts/` | Test suite, local server, deploy, data sheet. |
| `CLAUDE.md` | Conventions for working on it, including **no inline JavaScript** (the site runs under `script-src 'self'`). |

## License

The code is MIT. The course content (module text, diagrams, scripts, playbooks and the data sheet) is [CC0](https://creativecommons.org/publicdomain/zero/1.0/), public domain: use it, adapt it and share it, no credit needed. The fonts carry their own open licenses. See `LICENSE`.

Feedback and corrections are welcome as GitHub issues.
