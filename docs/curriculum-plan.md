# Field Guide — Curriculum Plan

**Purpose:** Make sellers credible, confident, and genuinely useful in conversations about AI risk and security — able to recognize what a customer is running, name what's likely going wrong, understand who they're talking to, and offer a point of view worth trusting.

**Shape:** 5 tracks, 14 modules, ~7 minutes each. Every module ships as an avatar video and a matching read-through page. A **core path** of 12 modules (~90 min) gets a rep conversant; the remaining 2 are **go deeper**.

**Three supporting sections** sit alongside the modules: a Concepts reference (~26 terms), a Conversations section (dissected calls, question bank, practice), and eventually industry playbooks.

---

## Reusable interactive components

Build these once, use them everywhere. Each is small, self-contained, and works without AI.

| Component | What it does | Best for |
|---|---|---|
| **Flip card** | Front: term or persona. Back: plain explanation + one line to say out loud. | Terms, frameworks, personas, deployment patterns |
| **Hotspot diagram** | A diagram with tappable points; each reveals what that part is and the security question that lives there. | The AI plumbing stack, the attack surface map |
| **Sort-it** | A short customer quote appears; rep taps which category it belongs to; instant feedback. | Deployment patterns, maturity stage, buyer persona |
| **Guess-then-reveal** | Rep guesses a number, then the real stat appears with the gap highlighted. | Shadow AI stats, adoption numbers |
| **Dial / slider** | Drag across a spectrum; content on screen changes at each stop. | Autonomy levels, maturity curve, control-vs-convenience |
| **Step-through** | One step of a sequence at a time, with a "next" button. | Anatomy of a prompt-injection attack, an agent loop |
| **Coverage grid** | Tools across the top, risks down the side; tap a cell to see covers / partial / gap. | Existing security tools vs. AI risks |
| **Build-a-POV** | Pick a pattern, a stance, and a reason from short menus (or write your own); see it assembled. | Forming a point of view |

Illustration style: simple, flat, one consistent line weight, using the site's color system. No stock photos, no vendor logos, no robots.

---

## Track 1 — How AI actually works

*Required first. Without this, everything downstream is nodding along.*

### Module 1 — Models, prompts, and inference · Core · 7 min

**After this, a rep can:**
- Explain what a large language model is in one sentence a customer would accept
- Distinguish training from inference, and say why inference is where the customer's data actually flows
- Explain why models hallucinate, without making it sound like a defect nobody can address
- Use "token" and "context window" correctly, and know why context size matters to security

**Content outline:** What an LLM is (a very good next-word predictor, and why that's more useful than it sounds) · Training vs. inference · Where data goes during inference, and the questions customers ask about it · Hallucination: why it happens, why it matters more in agents than in chat · Tokens and context windows, briefly

**Visual:** Two-stage illustration — "training" (a model reading a library, once) vs. "inference" (the same model answering questions, all day, with the customer's data in the room). A second, simpler one: a prompt travelling from a user through the model and back, with a marker at each point data could be retained.

**Interactive:** Flip cards for six foundational terms (LLM, token, context window, hallucination, training, inference). A hotspot version of the prompt-journey diagram: tap each point to see what happens to the data there.

**Quick check:** "A customer says 'we don't send data to the model, we just use it.' What's the useful thing to recognize?"

---

### Module 2 — How AI gets connected to a company · Core · 8 min

**After this, a rep can:**
- Explain RAG, fine-tuning, MCP, and agents plainly, and say which one a customer is describing
- Draw (or describe) the plumbing between an AI app and company data
- Say why nearly every AI security question lives in that plumbing, not in the model

**Content outline:** The layers: application → orchestration/agent → tools and connectors (MCP) → data and systems · RAG: giving a model your documents at answer time · Fine-tuning: teaching it your patterns ahead of time · MCP: the standard connector · Agents: the layer that can act · Where each security question sits

**Visual:** The **AI plumbing diagram** — a layered stack that becomes the site's recurring reference image. Modules 4, 8, 9, and 12 all reuse it with different parts highlighted, so reps build one mental model instead of four.

**Interactive:** Hotspot version of the plumbing diagram — tap any layer for "what it is" and "the question to ask." Sort-it: six short customer statements; tap which layer each is describing.

**Quick check:** "A customer says their AI 'knows all our policies.' Which two mechanisms could that be, and why does the difference matter?"

---

## Track 2 — What customers are building

### Module 3 — The AI stack, by customer size · Core · 7 min

*Existing Module 1, lightly revised to reference the plumbing diagram.*

**After this, a rep can:** Predict roughly what's running from company size alone · Name the four recurring challenges (visibility, data exposure, ungoverned access, inconsistent policy) · Recognize the governance gap widening with complexity

**Visual:** Three plumbing diagrams side by side — small, mid-market, enterprise — each with more layers filled in and the "governed" outline lagging further behind.

**Interactive:** "Size it up" — a few clues about a company appear (headcount, systems, who owns AI); rep predicts the stack; the likely answer reveals.

---

### Module 4 — Deployment patterns · Core · 7 min

*New. This single choice determines most of a customer's security posture, and reps currently can't recognize it.*

**After this, a rep can:**
- Recognize the four patterns from how a customer talks: vendor SaaS, hyperscaler-hosted (Azure OpenAI, AWS Bedrock, Google Vertex), self-hosted open-weight (Llama, Mistral, DeepSeek), and hybrid
- Explain why a customer picks each one, and what they gain and give up
- Ask the data-residency and shared-responsibility questions that follow from each

**Content outline:** The four patterns and what each sounds like in conversation · The trade: control vs. convenience vs. cost · Shared responsibility — what the vendor secures, what the customer still owns · Why regulated industries lean self-hosted, and why that creates different gaps, not fewer

**Visual:** A **control-vs-convenience spectrum** with the four patterns placed along it. A shared-responsibility diagram showing what shifts to the customer as they move left.

**Interactive:** Dial across the spectrum — at each stop, "what you control," "what you're responsible for," and "the question to ask" update. Sort-it: customer quotes → which pattern.

**Quick check:** "A bank says they're running Llama on their own infrastructure. What did they gain, and what did they just take on?"

---

### Module 5 — The tools and vendor landscape · Go deeper · 8 min

*Existing Module 3, expanded.*

**After this, a rep can:**
- Place any tool a customer names into a category: copilot, platform agent, general-purpose assistant, **AI coding tool**, or infrastructure
- Explain why developers are usually the heaviest and least-governed AI users in a company
- Predict a customer's likely tools from their core systems

**What's added:** AI coding tools (Cursor, GitHub Copilot, Claude Code, Codex) as their own category — they read entire codebases, run commands, and sit outside most security tooling. Also: the difference between a company *using* AI tools and *building* AI products, which changes the whole conversation.

**Visual:** A **landscape grid** — categories across the top, with representative tools as plain text tiles (no logos). A second diagram: "vendor follows infrastructure" — three core systems each with an arrow to their default AI tool.

**Interactive:** Tap any tile for a two-line description and the governance question that applies. "Predict the stack" — pick a customer's core systems, see the likely AI tools appear.

---

### Module 6 — Agentic AI in the real world · Core · 8 min

*Existing Module 2, with an autonomy model added.*

**After this, a rep can:** Define agentic AI in one sentence · Describe the three levels of autonomy and why the risk changes at each · Cite current adoption and failure data · Say why weak risk controls are a top cause of cancelled agent projects

**Visual:** The **agent loop** — observe → plan → act → check → repeat — drawn simply. The generative-vs-agentic comparison from the existing course page.

**Interactive:** **Autonomy dial** with three stops — copilot (suggests), workflow agent (acts within a defined path), autonomous agent (decides the path). At each stop: what it can do, what it can get wrong, and who's accountable.

---

## Track 3 — What goes wrong

### Module 7 — Shadow AI and data exposure · Core · 7 min

*Existing Module 4, focused on the human side; the attack side moves to Module 8.*

**After this, a rep can:** State the shadow AI numbers with confidence · Explain why blocking doesn't work and where usage goes instead · Name browser extensions as a channel most customers haven't considered · Connect exposure to compliance obligations that apply regardless of approval

**Visual:** An **iceberg** — sanctioned AI use above the waterline, the far larger shadow use below, labelled with the stats.

**Interactive:** **Guess-then-reveal** for four numbers (share of employees who've pasted confidential data, share of usage on personal accounts, policy violations per month, added breach cost). Reps almost always guess low; the gap is the lesson.

---

### Module 8 — How AI gets attacked · Core · 8 min

*New. The current curriculum never covers the attack side.*

**After this, a rep can:**
- Explain prompt injection — direct and indirect — in plain language, with one real-world example
- Describe tool poisoning through MCP, supply-chain risk from untrusted models, and excessive agent permissions
- Say that OWASP publishes a Top 10 for LLM applications, and name two or three entries
- Recognize that attackers now use AI *against* customers (deepfake and AI-written social engineering), and that this is a separate conversation

**Content outline:** The attack surface is the plumbing diagram from Module 2 · Direct vs. indirect prompt injection, with the "email that hijacks the agent" example · MCP tool poisoning · Untrusted models and where they come from · Excessive agency · AI-enabled attacks on people, briefly · What "AI security" means as a category, in one sentence

**Visual:** The **attack surface map** — the plumbing diagram with red markers at each point an attack lands. A **step-through illustration** of an indirect prompt injection: a document arrives → agent reads it → hidden instruction fires → agent takes an action nobody asked for.

**Interactive:** Hotspot attack map — tap each marker for the attack, a one-line example, and what defends against it. Step-through of the injection sequence, one frame at a time.

**Quick check:** "A customer says their agent only reads emails, it can't send them. Why is that not the whole story?"

---

### Module 9 — Agent identity and access · Core · 7 min

*Was "coming later." Should be core — it's where most agentic risk actually lives.*

**After this, a rep can:**
- Explain non-human identity and why agents need their own, not a borrowed one
- Say what goes wrong with shared service accounts, using the audit-log example
- Describe least privilege for agents in plain terms
- Ask the one question that reveals whether a customer has thought about this

**Visual:** The **borrowed badge** illustration — a contractor wearing an employee's badge, and the log that records the wrong name. A before/after diagram: one broad service account vs. several narrowly scoped agent identities.

**Interactive:** Toggle between "shared service account" and "scoped agent identity" and watch what the audit log reads, what the agent can reach, and what happens when one is compromised. Flip cards: NHI, least privilege, scoped credentials, audit trail.

---

## Track 4 — How customers govern it

*New track, and the largest gap in the current curriculum.*

### Module 10 — The governance landscape · Go deeper · 7 min

**After this, a rep can:**
- Recognize EU AI Act, NIST AI RMF, ISO 42001, and the main sector rules, and say what each is in a sentence
- Explain the idea of risk tiers — some AI uses are regulated harder than others
- Ask what a customer is being measured against, and understand the answer

**Visual:** A **framework map** — laid out by "law vs. voluntary framework vs. certifiable standard" and by region. A **risk-tier pyramid** for the EU AI Act.

**Interactive:** Flip cards per framework: front is the name; back is what it is, who cares, and one line a rep can say. Sort-it: a customer's industry and region → which frameworks probably apply.

---

### Module 11 — The AI governance maturity curve · Core · 7 min

*The module reps will use most in the first ten minutes of every call.*

**After this, a rep can:**
- Place a customer on a four-stage curve — exploring, piloting, scaling, governed — from how they talk
- Say what each stage worries about, what it needs, and what a good question sounds like there
- Recognize that the same product conversation is wrong at three of the four stages

**Visual:** The **maturity curve** — four stages along a rising line, each with a short label for "what it looks like," "what they worry about," "what they need."

**Interactive:** Dial along the curve — content updates at each stage. Sort-it: six short customer snippets → which stage; feedback explains the tell.

**Quick check:** "A customer has an AI policy, an approved tool, and no idea how much usage happens outside it. Which stage, and what's the useful next question?"

---

### Module 12 — Where existing security tools fall short · Core · 8 min

*The "we already have DLP" conversation, taught properly rather than handled as an objection. Needs input on how our own solution is positioned.*

**After this, a rep can:**
- Say what DLP, CASB/SSE, IAM, EDR, and SIEM each already do for AI traffic — honestly, including the parts they do well
- Name exactly where each one thins out with AI (new channels, agents acting under human identities, prompts that look like normal traffic)
- Describe where our category sits alongside those tools rather than instead of them

**Visual:** The **coverage grid** — existing tools across the top, AI risks down the side; each cell is covers / partial / gap.

**Interactive:** Tap any cell for the explanation. "Where does this land?" — a scenario appears; rep picks which existing tool would catch it, then sees what actually happens.

---

### Module 13 — Who the buyer is · Core · 7 min

**After this, a rep can:**
- Name the roles that show up in AI security conversations: CISO, CIO, Chief AI/Data Officer, GRC, privacy/legal, platform engineering, business-unit leaders
- Say what each one is measured on, what they're afraid of, and what a good question sounds like for them
- Recognize who tends to champion and who tends to block, and why

**Visual:** **Persona cards** — one per role, consistent illustration style, no faces (a desk, a badge, a set of objects that says the job).

**Interactive:** Flip each card: front is the role; back is "cares about / afraid of / ask them this / what they'll say if you're wrong." "Who's in the room" — a meeting description; rep identifies which personas are present and who to speak to first.

---

## Track 5 — Having the conversation

### Module 14 — Forming a point of view · Core · 7 min

*Existing Module 5, now at the end with everything to draw on.*

**After this, a rep can:** Distinguish a fact from an opinion · Use pattern → stance → reasoning · State a view plainly and stay curious whether it fits

**Visual:** The **pattern → stance → reasoning** diagram from the existing course page, with an example filled in for each of the four tracks above.

**Interactive:** **Build-a-POV** — pick a pattern, a stance, and a reason from short menus (or write your own) and see it assembled into something sayable. Then the practice scenarios in the Conversations section.

---

## Core path vs. go deeper

**Core path (12 modules, ~88 min):** 1 · 2 · 3 · 4 · 6 · 7 · 8 · 9 · 11 · 12 · 13 · 14 — *if you need it shorter, drop 8 and 12 for a first pass, and require them within 30 days.*

**Go deeper:** 5 · 10 — plus industry playbooks later.

Honest recommendation: make the full 14 the expectation and the core path the minimum for anyone customer-facing next week.

---

## Concepts reference — proposed terms (~26)

Each entry: plain explanation · analogy · what the customer is usually thinking · which module goes deeper. Grouped, not alphabetical, so the reference teaches structure even when browsed.

**Foundations:** LLM · token · context window · hallucination · training vs. inference · fine-tuning · RAG · vector database · open-weight model

**Plumbing:** MCP · agent · agent framework · tool calling · model router / gateway · orchestration

**Risk:** shadow AI · prompt injection · tool poisoning · excessive agency · data exfiltration · non-human identity · deepfake / AI-enabled social engineering

**Governance:** AI governance · AI inventory · risk tiering · EU AI Act · NIST AI RMF · ISO 42001

---

## Conversations section — expanded

**Dissected conversations (6):** one per major persona and stage — a first call with a mid-market head of IT (exists) · a CISO at a regulated company who's blocked everything · a platform engineer who built the agents · a Chief AI Officer scaling fast · a GRC lead preparing for an audit · a business-unit leader who doesn't think security is their problem.

**Question bank (~20):** grouped by what the question is for — visibility, identity, deployment, governance, buyer — each with "why ask it" and "how it adds value." Reps browse by intent, not by module.

**Practice scenarios (12):** four exist; add eight covering deployment patterns, prompt injection, maturity stages, and each persona. Each still ends with a model response and reasoning, no scoring.

---

## Build sequence

**Phase 1 — Core path.** Draft Modules 1, 2, 4, 8, 9, 11, 12, 13 (new) and revise 3, 6, 7, 14 (existing). Build the flip-card, hotspot, sort-it, guess-reveal, and dial components. Expand Concepts to the full list. Ship.

**Phase 2 — Go deeper.** Modules 5, 10. Coverage grid and build-a-POV components. Six dissected conversations, full question bank, twelve practice scenarios.

**Phase 3 — Playbooks.** Short industry variants (financial services, healthcare, public sector, manufacturing) that reuse the maturity curve and persona cards with industry-specific concerns and frameworks.

**Open input needed from you:** Module 12 depends on how our own solution is positioned against existing tools. The rest can be drafted without it.
