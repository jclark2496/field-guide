# Module review — September 2026

A pass through all fourteen modules against the guide's purpose: cybersecurity sellers and account managers who need to understand what customers are doing with AI, the challenges, the tools they actually buy, and where security comes in, well enough to hold intelligent conversations and answer as a trusted advisor would. Reviewed one module at a time with the owner; changes are batched at the end. Each section: what works, the real gap, smaller gaps, what to leave alone, and the proposed edits.

## Module 1 — Models, prompts, and inference

**Works:** the training-vs-inference hinge with “the data is in the room”; the tap-through journey (device, app, model) with the three retention questions; hallucination framed as plausibility and escalated to agents; a quick check that tests the exact customer sentence; nothing that goes stale.

**Real gap:** never states that instructions and data reach the model through the same channel, so the model can't tell “summarize this” from a sentence inside the document telling it to do something else. That fact is the root of Module 8 (injection, tool poisoning, memory poisoning) and belongs in the foundations.

**Smaller gaps:**
- The journey stops at the model. Add a fourth tap point, “on the way back”: chat history, assistant “memory” features, admin visibility on enterprise accounts. Seeds memory poisoning.
- Where the model runs is only “the app's vendor.” One line: vendor cloud, the customer's own cloud tenant, or their own servers; pointer to Module 4.
- Consumer vs enterprise accounts is buried in a tap note. Promote to the body and the sayable line (“are your people on the free version or the company agreement?”).
- One clause each: models take screenshots and audio (a pasted screenshot is data in the room); reasoning models run internal steps (cost, and agents built on them act more on their own).
- “Grounding” is offered as the hallucination fix before RAG is defined. Bridge: “(that's RAG, next module).”

**Leave alone:** length, tone, the figure, the flip cards, the quick check.

**Proposed edits (≈120 words + one tap point):** a paragraph “Instructions and data travel together”; the fourth hotspot; the deployment line with a Module 4 pointer; consumer/enterprise into the body and the say line; the two clauses; the RAG bridge.

## Module 2 — How AI gets connected to a company

**Works:** the four-layer stack with “notice what isn't a layer: the model”; each tap points forward to the module that owns the question; RAG vs fine-tuning taught through the sentence customers say (“knows all our policies”) with a different security question under each; “every connection is a new door”; the sort-it trains reps to hear the layer.

**Real gap:** RAG is explained without its index. Retrieval first builds an index of the documents (customers say “vector database”, “embeddings”), and the index is a copy of the data with its own access rules. Unless retrieval checks the asker's permissions at query time, the assistant can surface anything the index holds, which is how copilot oversharing incidents happen (files shared with everyone that nobody knew about). Gives the rep the best RAG question: “does it check what the person asking is allowed to see, or what the index contains?”

**Smaller gaps:**
- Most customers meet AI inside a product they already own, where all four layers belong to the vendor. Say so: same questions, asked of the vendor; the data layer is the customer's tenant. Bridge to Module 7 and the playbooks.
- “Two ways to give the model your information” is three: pasting it into the prompt is the simplest and most common. One sentence.
- Agent is only a layer label here. One sentence on the loop (plan, call a tool, check, repeat) before Module 6.
- Guardrails (now a Concept under Plumbing) isn't mentioned. One clause in the orchestration layer.
- Sort-it item “it pulls in the right policy documents” is filed under Data; a rep could fairly say Tools. Consider rewording the item so it's unambiguous.

**Leave alone:** the figure, the forward pointers, the quick check, the say line, the length.

**Proposed edits (≈150 words):** a paragraph on the index and permission-aware retrieval under RAG (with the question); a paragraph “sometimes all four layers are the vendor's”; the prompt as the third way; the agent-loop sentence; the guardrails clause; reword one sort-it item.

## Module 3 — The AI stack, by customer size

**Works:** “predict the stack from size” is a real first-five-minutes trick; the sort-it trains it with call-like clues (the “found out about” tell); the gap line (running grows fast, governed grows slowly) is the sales conversation; the four challenges each map to a layer.

**Real gap:** size also predicts who owns security, and the module doesn't say so. Small: nobody, whoever signed up owns the tool. Mid-market: IT does security on the side, often one person. Enterprise: a CISO organization and a committee, plus the same sprawl on top. One line per size in the tap notes turns the heuristic into “who to talk to” and sets up Module 13.

**Smaller gaps:**
- Body stays generic about tools; if Module 5 carries product names, point to it explicitly (confirm at Module 5).
- Free and personal accounts dominate at small and mid sizes; one clause ties Module 1's consumer-vs-enterprise point to size before Module 7.
- Coding assistants are absent from the stacks; often the first AI tool developers adopt, with source-code access. One clause in the mid and enterprise notes.
- Second predictor, one sentence: regulated or not predicts where the model runs (Module 4) and which playbook applies.

**Leave alone:** the figure, the four challenges, the sort-it, the quick check, the say line.

**Proposed edits (≈90 words):** “who owns security at this size” line in each of the three tap notes; pointer to Module 5 for names; the accounts clause; the coding-assistant clause; the regulated-predictor sentence.

## Module 4 — Deployment patterns

**Works:** four patterns each with an audible tell; the ownership-ledger dial (and what never moves: connectors, agents, what people paste in); “nothing leaves is not nothing goes wrong”; a sort-it with a good trap (Mistral in a private VPC is still self-hosted); a quick check that tests the trade. Strongest module so far.

**Real gaps:**
- AI inside business software the customer already owns is folded into vendor SaaS but has its own twist: the SaaS vendor's AI feature usually calls a second company's model behind the scenes, so the data goes to two vendors under two sets of terms. Add a paragraph and the question: “which model provider is behind that feature, and under what terms?”
- On-device: local models developers run, AI in the OS and the browser, AI PCs. A small fifth pattern that sits outside every server-side control; most relevant to endpoint-minded customers. One paragraph.

**Smaller gaps:**
- Name the contract terms: “zero data retention”, “no training on our data”; the hyperscaler's default abuse-monitoring logs a tenant can opt out of.
- Weights come from public model hubs (noun for provenance; Module 8 picks it up).
- Regulated-industry paragraph should point to the Playbooks.

**Leave alone:** everything else.

**Proposed edits (≈160 words):** the two paragraphs (SaaS-with-a-second-vendor; on-device), the contract-term names in the vendor-SaaS and hyperscaler cards, the model-hub clause, the Playbooks pointer.

## Module 5 — The tools and vendor landscape

**Works:** five buckets with real product names as plain tiles, each with a governance question; the honest “names change, buckets don't”; the developers section (reads the repo including secrets, runs commands, outside every tool's view); using vs building; “vendor follows infrastructure” and the predict-the-stack tool.

**Real gap:** three kinds of tool a security seller hears about in month one are missing from the grid:
- Meeting assistants (notetakers that join every call and store transcripts with a third party; Zoom companion, Teams recap, standalone recorders). Fastest-growing data channel most security teams haven't decided on. Copilots bucket.
- The security team's own AI (SOC assistants, copilots inside security tools). Sellers get asked directly; the guide never acknowledges the security team is an AI customer. One tile, no vendor names (Module 12 rule).
- Automation platforms with AI steps (no-code workflow tools wired to email, forms, CRM, running under one person's login). Platform-agents bucket; a classic shadow channel.

**Smaller gaps:**
- One line on procurement: AI arrives as an add-on to an existing contract, so procurement never sees a new vendor and the inventory misses it (why Module 3's “found out about” happens).
- Module 3 should point here for product names (logged under Module 3).

**Leave alone:** buckets, developers, using vs building, the predict tool, the quick check.

**Proposed edits (≈120 words + 3 tiles):** three tiles with descriptions and governance questions; the procurement line in the “vendor follows infrastructure” section.

## Module 6 — Agentic AI in the real world

**Works:** the one-sentence definition; the loop walked with a refund ticket (“the mistake is in the plan, and the plan looked fine”); the autonomy dial with accountability per stop (“unclear, and that's the finding”); demos are autonomous, production is workflow agents; the say line and quick check on where the person sits.

**Real gap (upkeep):** the only module built on dated statistics (≈40% of enterprise apps with agents by end 2026; >40% of agentic projects cancelled by end 2027), shown without source or year, and one goal says “cite current adoption and failure data.” Put source and year on the two tiles, reframe the goal as “describe the adoption and failure pattern and say where the numbers come from,” add a quarterly revisit note in the script file.

**Smaller gaps:**
- Name two agent types customers now meet: browser/computer-use agents that operate a web app with the person's session; agents calling other agents (one clause; owner declined multi-agent as a Concept). Both move the accountable person further from the loop.
- Where an agent came from (vendor template, marketplace, built in-house) sets who reviewed its permissions. One clause; seeds Module 8's tool poisoning.
- Say “human in the loop” once so the Concepts tooltip fires.

**Leave alone:** the loop, the dial, the quick check, the say line, the length.

**Proposed edits (≈100 words):** source + year on the two stat tiles and a softened goal; the two agent-type lines; the provenance clause; the phrase “human in the loop.”

## Module 7 — Shadow AI and data exposure

**Works:** guess-then-reveal (the gap is the lesson); “blocking shrinks the view, not the number”; browser extensions as the uncounted channel; the quick check on the exact “we blocked it” sentence; a short, correct obligation paragraph.

**Real gap (upkeep, same as Module 6 but more so):** four numbers “to know cold” with no source or year on the page. Reps will be asked “says who.” Put source + year at the end of each reveal (from the script file's notes), and add the quarterly revisit note.

**Smaller gaps:**
- The iceberg's four markers are all chat-shaped. Add a marker for AI inside the tools the company already approved (vendor switched it on, nobody reviewed it); mention meeting notetakers and coding assistants in the same paragraph.
- One sentence on what actually leaks: customer records, financials, source code, screenshots with credentials (assistants read images now).
- One sentence of the advisor's stance: people use these because they work; the goal is to see it and move it onto company accounts, not to stop it (the Module 13 business-unit stance; avoids “department of no”).
- All problem, no path: one line pointing to Module 11 (the curve) and Module 12 (visibility).

**Leave alone:** the guess-reveal, the iceberg, the quick check, the say line.

**Proposed edits (≈110 words + one marker):** sources on the four reveals; the fifth iceberg marker; the “what leaks” sentence; the stance sentence; the pointer line.

## Module 8 — How AI gets attacked

**Works:** “nobody attacks the AI, they attack a connection”; the attack map on the Module 2 plumbing; direct vs indirect injection explained correctly, with the 2025 Copilot email example; the step-through ending on “nothing broke, every step was permitted”; excessive agency as the thing that turns every attack into an incident; OWASP in one paragraph; attackers-use-AI-too kept separate. Close to done.

**Real gap:** memory poisoning is a Concept but absent here. Add a sixth door, injection that persists: an instruction planted in the agent's memory, saved notes, or the retrieval index, firing on every run. The attack version of Module 2's index point.

**Smaller gaps:**
- The developer angle: an instruction hidden in a repo file, an issue, or a README makes a coding agent run a command. One line under indirect injection.
- How data gets out: a tool that sends, or a link the model is tricked into rendering. One clause.
- Say “jailbreak” once at the direct door (Concepts separates it; customers conflate).
- Guardrails clause in the defenses: reduce, don't remove, because injected text looks like ordinary text to the filter too.

**Leave alone:** the map, the example, the step-through, OWASP, the quick check, the say line.

**Proposed edits (≈120 words):** the memory-poisoning door (with its question: “what does it remember, and who can write to that?”); the coding-agent line; the exit clause; the jailbreak word; the guardrails clause.

## Module 9 — Agent identity and access

**Works:** the borrowed badge and the J. Park story (the fix takes down the person); the shared-vs-scoped dial on three axes; four terms decoded with a line each; “what name shows up in your audit log” is the best question in the guide. Nothing goes stale.

**Real gap:** in SaaS the borrowed badge is a consent screen. A user clicks “allow access” and an agent or connector gets delegated permissions under that user, often broad and permanent; the grants pile up in the tenant unreviewed. That's how Copilot Studio agents, marketplace connectors and third-party tools get in. One paragraph plus the question: “how many apps and agents have been granted access to your tenant, and when did anyone last look?”

**Smaller gaps:**
- Identity platforms customers already run now issue agent identities. One sentence, no vendor names.
- Say the principle behind “no delete, no payments”: consequential actions get a person in the loop (wires the human-in-the-loop Concept).
- Coding agents run as the developer, with everything the developer can reach. One clause linking to Module 5.

**Leave alone:** the story, the dial, the cards, the one question, the quick check.

**Proposed edits (≈110 words):** the consent-screen paragraph and question; the identity-platform sentence; the human-in-the-loop clause; the coding-agent clause.

## Module 10 — The governance landscape

**Works:** the three kinds of thing (comply with / map to / certified to) and “say it back in their words”; the risk-tier taps ending on chatbot-vs-hiring-screener; “reading the room by framework” ties the name to stage, buyer and evidence; the multi-pick trap that OWASP is a security list, not a framework.

**Real gap:** written before the Playbooks existed. For Northeast US reps the specifics they'll hear (NYDFS Part 500, New York's automated-decision inventory law, state privacy laws) live in the Playbooks now, and “Sector rules” is one card for HIPAA, banking model-risk guidance and state laws. Split into “US federal and sector” and “US state laws,” and add a plain pointer to the Playbooks for rules by industry with owners.

**Smaller gaps:**
- One clause separating NIST CSF (security) from NIST AI RMF (AI risk); reps will assume CSF.
- MITRE ATLAS alongside OWASP: a catalogue of AI attack techniques, not a governance framework.
- One line on AI vendor questionnaires (training on customer data, retention, sub-processors): what evidence looks like from the other side of the table; reps' own company gets them.

**Leave alone:** the three kinds, the tiers, the cards, the multi-pick, the quick check, the say line.

**Proposed edits (≈120 words + one card split):** the two sector cards; the Playbooks pointer in the map section; the CSF/AI RMF clause; the ATLAS clause; the questionnaire line.

## Module 11 — The AI governance maturity curve

**Works:** the dashed line ahead of the solid one makes Module 3's gap a picture; “the most dangerous stage is scaling”; the same-pitch-four-times table (best teaching device in the guide); verb tells with a buyer per stage; the sort-it's “Officially” snippet.

**Real gap:** places “the customer” at one stage. Big accounts are at several at once (governed for Copilot, scaling agents in one division, exploring in another). One paragraph after “Hearing the stage”: place the initiative in front of you, not the logo; expect a different stage down the hall.

**Smaller gaps:**
- The curve reads one-way. Regulated customers often govern before they scale (framework, approved tool, little running): same curve, lines swapped. One line under “The gap,” tying to Module 10's evidence stage.
- Stage is a snapshot: re-place on every call. One line.
- Pointer from the dial section to the Playbooks, which walk this curve per industry.
- “Drift and proof” half a line more concrete: the inventory is stale the week after it's made, and someone will ask for evidence.

**Leave alone:** the curve, the four-pitch table, the verbs, the sort-it, the say line, the quick check.

**Proposed edits (≈110 words):** the per-initiative paragraph; the governed-before-scaling line; the re-place line; the Playbooks pointer; the drift half-line.

## Module 12 — Where existing security tools fall short

**Works:** “keep it, it's catching real things”; every card gives the tool its due; the grid shows gaps clustering below the application layer; the five signals as a category, not a product; the SOC/MDR argument; three of six scenarios landing nowhere.

**Real gap:** two objections heard more often than “we have DLP” aren't on the grid: (1) “the AI tool has its own controls” (the assistant's built-in audit logs and data policies): cover that tool well, see nothing outside it, where Module 7 put half the usage; (2) “our cloud security covers AI” (posture features): posture is what exists (models, datasets, notebooks in the cloud account), runtime is what's happening (prompts, agents, extensions). One short section after the cards, “Two more you'll hear,” rather than a seven-column grid.

**Smaller gaps:**
- Email security is missing and the invoice-agent scenario is an email attack: a secure email gateway looks for malware and phishing, and the injected email is clean to a human. One clause in the grid caption, with the firewall (behaves like CASB).
- Cleanup-agent scenario: what gets the forty records back is backup. Recovery isn't detection. Half a line.
- “Fastest-growing class of attacks” in the say line is a stat-shaped claim with no source: cite in script notes or soften to “a class of attacks it wasn't built to see.”

**Leave alone:** the cards, the grid, the five signals, the SOC section, the key, the scenarios, the quick check.

**Proposed edits (≈150 words):** the “Two more you'll hear” section; the email/firewall clause; the backup half-line; the say-line claim.

## Module 13 — Who the buyer is

**Works:** “the same sentence, three ways”; cards carry measured-on / afraid-of / ask / if-you're-wrong and nothing else; “name the blocker's fear before they have to”; four rooms including one with no security person; “titles lie.”

**Real gap:** for security sellers the missing seat is security operations (SOC lead / head of detection): measured on detections and time to respond, afraid of an incident with no telemetry, the person Module 12's “where the signals land” is addressed to, and the MDR buyer. Eighth card: ask “when an agent does something it shouldn't, what does your SOC actually see?”; wrong-answer quote “we'd catch that in the SIEM.” Identity team gets a clause there or on platform engineering.

**Smaller gaps:**
- Mid-market puts CISO, CIO and GRC in one chair; the fears stack, name them in order. One line under “Who's in the room.”
- Cross-reference to Module 11: the verbs tell you the stage, the stage tells you the seat. One line.
- Pointer to the Playbooks' by-industry seats.
- Vendor-risk / third-party risk sits in GRC or procurement and sends the AI questionnaire (Module 10). One clause on the GRC card.

**Leave alone:** the opener, the seven cards as written, champions and blockers, the four rooms, the say line, the quick check.

**Proposed edits (≈130 words + one card):** the security-operations card (and its label in the room exercise); the mid-market line; the Module 11 line; the Playbooks pointer; the GRC clause.

## Module 14 — Forming a point of view

**Works:** fact vs opinion in two cards; the three-part shape; the shape held across four tracks; “notice what's missing: hedging”; confidence without overreach (state it, then open it back up); Build-a-POV; practice with no score.

**Real gap (two parts):**
- The “fact” example is a Gartner forecast (“40% of enterprise apps will include AI agents by end of 2026”). In a fact-vs-opinion module, calling a forecast “what's true” hands a CISO a correction. Swap for something checkable, or label as a forecast with its source. Same line is the fact option in the quick check; move both.
- The shape opens with “what you've seen across many conversations”; a new rep has seen none, and Build-a-POV starts “based on what I've seen.” One paragraph on where patterns come from while yours are thin (the guide, the team's calls, the research behind the script notes): say “what we're seeing” until “what I've seen” is true.

**Smaller gaps:**
- “Honest read” appears in the shape, the say line and the build template; keep it once.
- One line making the note the model: date your opinions, expect some to change.
- Pointer to the Playbooks' questions and lines per industry.

**Leave alone:** the shape, the dial, the overreach section, Build-a-POV, the quick check's structure.

**Proposed edits (≈120 words):** the fact example and quick-check option; the “where patterns come from” paragraph; the “honest” trim; the dated-opinions line; the Playbooks pointer.

## The batch

All fourteen reviewed. About 1,700 words of new copy in total, plus seven structural additions. Nothing is removed and no module changes shape. Grouped by what the edits do:

**A. The thread the guide was missing (foundations).** M1: instructions and data share a channel (paragraph + fourth tap point). M2: the retrieval index and permission-aware retrieval. M8: the sixth door, memory poisoning. These three make Track 3 follow from Track 1 instead of arriving on its own.

**B. Fit for security sellers.** M3: who owns security at each size. M5: three tiles (AI-native security, browser/extension controls, the AI vendor's own admin controls). M9: the consent screen as the borrowed badge. M12: “Two more you'll hear” (the AI tool's own controls; cloud posture vs runtime), email/firewall clause, backup half-line. M13: the security-operations card and the mid-market line.

**C. Numbers with sources.** M6 and M7: source + year on every statistic, goals softened to “say where the numbers come from,” a quarterly revisit note. M12: the say line's “fastest-growing” claim sourced or softened. M14: the “fact” example becomes a checkable fact or a labelled forecast, in the card and the quick check.

**D. Cross-links.** Playbooks pointers in M4, M7, M10, M11, M13, M14 (one line each, same wording). M3 → M5 for names. M10's sector card split into US federal/sector and US state laws. M11 → M13 (stage tells you the seat) and M13 → M11.

**E. Concept wiring.** Use the glossary words in body copy so the tooltips mark them: guardrails (M2, M8), jailbreak (M8), human in the loop (M6, M9), so the nine added Concepts are reachable from a module, not only from the Concepts page.

**F. Copy.** M14: “honest” once. M4: contract-term names on two cards. M11: the per-initiative paragraph, governed-before-scaling, re-place every call. M14: where patterns come from when yours are thin; date your opinions.

**How it will be done:** page copy in `site/track-N/module-N.html` and the component data in `site/assets/js/tN-mN.js`; the reference scripts in `docs/scripts/` get the same paragraphs and the source notes; video scripts and the videos stay as they are. One commit per module, `npm test` after each, a visual check of every changed interactive, then a deploy.

## Applied (Sept 7, 2026)

Owner's go on Sept 7 with three calls: swap Module 14's fact example; three tiles in Module 5; the eighth card in Module 13 with a SOC lead added to the bank room. Commits `c30b6ba` (Module 1) through `4ced0fe` (polish), one per module, on `main`. Deviations from the plan above:

- Module 7: the “27%” figure could not be sourced as stated (it traced to a BlackFog question about employee salary/performance data only), so the question was re-pointed to a verified survey: 57% (TELUS Digital, Feb 2025). “~50%” became 47% (Netskope, Jan 2026, share of *users* on personal accounts). 200+/month and $670K held with their sources. The reveal renders plain text, so sources are a “Source: …” sentence, not a styled span.
- Module 10: the sector card split into three, not two: US federal and sector rules, US state laws, and an OWASP · MITRE ATLAS card (security lists, not frameworks), which keeps the grid at four rows.
- Module 12: the email/firewall clause lives in the grid caption; the say line's “fastest-growing” claim was softened rather than sourced.
- Module 13: the four rooms keep their answers; the bank kickoff gained a SOC lead. The primer video still says seven roles; accepted.
- Card backs: two Module 10 backs and the Module 13 back overflowed the fixed card height; copy trimmed and the phone-width tall-card height raised to 420px.
- Tests updated for eight framework cards, eight seats, and the 57% reveal with a year in its text.

# Part two — Conversations, Concepts, Playbooks (Sept 7, 2026)

Same method: one section at a time with the owner, edits batched for a go.

## Conversations

**Works:** every rep line in the six calls is the Module 14 shape (pattern, stance, question) and the “why not” on each wrong move teaches more than the right one; the calls already track the revised modules (CISO call lists AI inside approved tools; platform call is Module 9 in practice; GRC call is the inventory); the question bank's why/value pairs; the no-score compare.

**Real gap:** the security-operations seat (new in Module 13) has no call, no questions and no scenario, and Module 12's “signals must land in the SOC” is the most direct sales conversation for security sellers. Add: a seventh call (head of security operations at an MDR customer, opening on “our XDR would catch an agent misbehaving”); a sixth question group, “Detection — what the SOC would see,” four questions; a practice scenario on the same objection.

**Smaller gaps:**
- Practice scenario 4's why says the pattern → stance → reasoning shape is “from Module 5.” It's Module 14. Bug.
- Page intro says “Real exchanges taken apart.” They're composites; say “Composite calls, built from real ones.”
- The personal-accounts question and the shadow-AI scenario say “industry data puts this near half”: make it “47% (Netskope, 2026)” per the sources convention.
- Two more scenarios: the AI Act panic (“it applies to us” → which tier) and the vendor feature (“our CRM vendor turned AI on, it's in the contract” → Module 4's second-vendor question). Practice goes to fifteen.
- Every call lands; one “landed” that ends in “not this quarter” would make the set more believable. Optional.
- A pointer at the top of Calls to the Playbooks (questions and lines by industry).

**Leave alone:** the call-walk format, the six calls, the five groups, the compare mechanic.

**Proposed edits:** the seventh call (three turns, in the same shape); the Detection question group; three practice scenarios; the Module 14 fix; the intro line; the two source citations; the Playbooks pointer.

## Concepts

**Works:** three facets per term (plain / analogy / the customer's own sentence); grouped by the plumbing; deep links from the module tooltips.

**Real gap:** the modules now teach three things with no Concept, so the tooltip can't reach them: the retrieval index / vector database (Module 2's RAG question), delegated access through a consent screen (Module 9's SaaS borrowed badge), and the contract terms “zero data retention” / “no training on our data” (Module 4). Three terms in Plumbing, Risk and Governance, with aliases. Also “Goes deeper in Module N” is plain text; make it a link to the module.

**Smaller gaps:**
- Stale pointers after the batch: memory poisoning → Module 8 (was 12); reasoning model → Module 1 (was 6); multimodal → Module 1 (was 8).
- Shadow AI: “roughly half” → close to half of the people using AI at work (Netskope, 2026).
- Optional: “OWASP LLM Top 10 · MITRE ATLAS” as security lists, not frameworks (Modules 8 and 10 mention both; lean yes); “posture vs runtime” (Module 12; lean no).

**Leave alone:** the 36 definitions, the five groups, the page.

**Proposed edits:** three new terms + aliases (36 → 39, or 40 with OWASP/ATLAS); the module link; the three pointer fixes; the Shadow AI source; tests for the count.

## Playbooks

**Works:** the seven-section skeleton holds across all four; “what governs it” carries what / who owns it / a line to say; the exercise makes the rep pick the owner; stage dial opens on the industry's usual stage; statistics stay off the page; source files with High / Medium / Verify flags.

**Real gap:** the room says “the seven seats from Module 13” and lists seven; Module 13 now has eight. Add security operations to each industry (an MDR provider at a hospital or a plant; an in-house SOC with the 72-hour clock at a bank; a state SOC or shared service in government), with title, measured-on and ask. Label becomes “eight.”

**Smaller gaps:**
- One verification pass, by web search, on the Medium items a customer could correct: ONC HTI-1 compliance date; Section 1557 §92.210 status after 2025; NY Insurance Circular Letter 7 vs the NAIC bulletin; CMMC phase dates; OMB M-25-21/22 numbers; Colorado SB 24-205 effective date and public-deployer reach; GovRAMP rename. Change page wording only where a fact moved; update the source files with the check date.
- “Module 11” and “Module 13” in the skeleton text are plain words; link them.
- Optional: a fifth playbook, technology and software companies (the customer is the vendor). Hold until the assessment is decided.

**Leave alone:** the skeleton, the rules, the exercises, the stage presets, the source files' structure.

**Proposed edits:** the security-operations row × 4 and the label; the verification pass with source-file updates; the two module links.

## The batch, part two

**Conversations:** a seventh call (head of security operations at an MDR customer, three turns, same shape); a sixth question group, “Detection — what the SOC would see” (four questions); three practice scenarios (the SOC objection, the AI Act tier, the vendor feature); fix “Module 5” → Module 14 in scenario 4; intro “Composite calls, built from real ones”; “47% (Netskope, 2026)” on the personal-accounts question and the shadow-AI scenario; a Playbooks pointer at the top of Calls. Optional: one “landed” that ends in “not this quarter.”

**Concepts:** three new terms with aliases — retrieval index / vector database (Plumbing), delegated access / consent grants (Risk), zero data retention and no-training terms (Governance) — and, if wanted, OWASP LLM Top 10 · MITRE ATLAS (Governance); “Goes deeper in Module N” becomes a link; pointer fixes (memory poisoning → 8, reasoning model → 1, multimodal → 1); Shadow AI's “roughly half” cites Netskope 2026; tests for the new count.

**Playbooks:** the security-operations row in all four rooms and the “eight seats” label; the verification pass on seven Medium items with source-file updates; “Module 11” / “Module 13” linked.

**How:** one commit per section, `npm test` after each (with pipefail), a Playwright check of the new call, the question group and the room tables, reference notes updated (`docs/playbooks/*.md`, CLAUDE.md status), then a deploy.

## Applied, part two (Sept 7, 2026)

Owner's go with the three calls as recommended: OWASP · ATLAS added as the fortieth term; the GRC call's landing changed to “not this quarter”; the fifth playbook held. Commits: Conversations, Concepts (`ef7f1c2`), Playbooks (`7f77a49`). Deviations and findings:

- The verification pass found one fact that had moved a long way: Colorado's SB 24-205 was enjoined (April 27, 2026) and repealed and re-enacted as SB 26-189 (signed May 14, 2026; effective Jan 1, 2027), a disclosure law with the discrimination duty dropped. The public-sector playbook and Module 10's state-laws card now say so. CMMC's Phase 2 certification was suspended on July 13, 2026; the manufacturing playbook now says so. New York's insurance guidance is its own circular letter, not the NAIC bulletin; the financial-services playbook now says “about half the states, Connecticut among them.” ONC's source attributes cover only the certified vendor's own decision-support tools; the healthcare playbook now says so. The other three held.
- The seventh call varies which move is right (second, third, second) so the correct answer isn't always the first option.
- The Concepts chip for OWASP · ATLAS shows “OW” as its dot, like every other chip's first two letters; acceptable.
