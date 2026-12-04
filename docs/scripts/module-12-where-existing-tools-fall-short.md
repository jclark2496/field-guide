# Module 12: Where existing security tools fall short
**Track 4 — How customers govern it · Core · ~8 minutes**

**After this, a rep can:** say what DLP, CASB/SSE, IAM, EDR, and SIEM each already do for AI traffic — honestly, including the parts they do well · name exactly where each one thins out with AI · describe the category of AI-specific signal that fills the gap, and why it has to land in the SOC · answer "we already have DLP" without arguing

---

## Delivery notes
Write for the ear — short sentences, the avatar reads verbatim. [ON SCREEN] marks overlays. (…) marks a beat. **Vendor-agnostic throughout: no product names, ours or anyone's.**

---

### [0:00–0:35] Cold open

"We already have DLP." You will hear this in most calls, and the wrong answer is to argue with it. They do have DLP. It works. So does the CASB, the identity platform, the endpoint agent, and the SIEM. This module is about what each of those actually does for AI traffic — including the parts they do well — and exactly where each one thins out.

Because the honest version of this conversation is the one that lands. (…) "Keep all of it. Here's what it can't see."

[ON SCREEN: "Keep all of it. Here's what it can't see."]

---

### [0:35–2:45] What the existing tools do, honestly

**DLP** — data loss prevention. Pattern-matching on content leaving the company: card numbers, national IDs, keywords, on the channels it inspects. For AI, it catches a customer list pasted into a chat box, if the list matches a pattern and the channel is one it watches. Real value. Where it thins: prompts are semantic — "summarize this contract" carries no pattern — outputs are brand-new content, and half the usage runs through channels it doesn't inspect.

**CASB, or SSE** — the cloud access broker. Sees traffic to sanctioned SaaS, categorizes domains, can block a chat site. For AI, it tells you people are visiting known AI domains from the corporate network. Where it thins: personal accounts on phones, browser extensions that never touch the blocked domain, and — from Module 7 — blocking moves the usage rather than stopping it.

**IAM** — identity and access. Governs who can log in to what. For AI, it's the right tool for the agent-identity problem from Module 9 — once agents have their own identities. Where it thins: today most agents run under a human's login or a shared service account, so IAM sees a person, and personal AI accounts aren't in it at all.

**EDR** — endpoint detection. Sees processes, files, and commands on the device. For AI, it half-sees a coding agent running commands, and it may catch a malicious model loader executing. Where it thins: it sees a browser process, not which tab is an AI tool; and an agent doing exactly what it was told isn't malware.

**SIEM and XDR** — where the signals go, and where the SOC works. Correlates everything it's fed. For AI, it can catch the consequence — a burst of outbound mail — if the agent's actions are logged as the agent's. Where it thins: it can only correlate what arrives, and by default no AI signal arrives. (…) Hold that thought.

[ON SCREEN: five tools, each with "does well" and "thins out"]

Two more you'll hear. "The AI tool has its own controls." It does — the sanctioned assistant ships with audit logs, retention settings, and data policies of its own, and they're worth switching on. Where it thins: they cover that one tool and see nothing outside it, and Module 7 put roughly half the usage outside it. They're the vendor's view of the vendor's product. And "our cloud security covers AI." Cloud security platforms now sell AI posture features, and they're real: they find the models, datasets, and notebooks sitting in the cloud account, and who can reach them. Where it thins: posture is what exists. Runtime is what's happening — the prompts, the agents, the extensions, the person on a personal account. One isn't the other, and most of Track 3 is runtime.

---

### [2:45–4:15] The grid

Put the five tools across the top and the AI risks from Track 3 down the side. Shadow AI use, including browser extensions. Sensitive data in prompts and outputs. Prompt injection. Poisoned MCP tools and poisoned agent memory. Agents acting under borrowed identities. Untrusted models.

Now fill in the cells: covers, partial, gap. What you see is a lot of partials in the top two rows — the existing tools help with people pasting things — and a lot of gaps below the fold. Nobody's DLP reads a tool description. Nobody's CASB sees an agent's memory. Nobody's EDR knows an instruction was hidden in a PDF.

Two things to say about that. First, the gaps aren't anyone's failure. These tools were built to watch browsers, email, and endpoints, and they still do. Email security and the firewall aren't on the grid because they behave like CASB here: they see the channel, not the instruction — an injected email is clean to a human and clean to the gateway. Second, the gaps cluster exactly where Track 3 said the risk lives: below the application layer, in the agents and connectors.

[ON SCREEN: the coverage grid]

---

### [4:15–5:45] The new signals

Five kinds of signal exist now that didn't need to before. Describe them as a category, not a product.

**AI-use detection.** Knowing a request is AI use — including inside a browser extension, including on a personal account — rather than "web traffic." **Prompt-injection detection.** Reading what goes into and comes out of a model for instructions that shouldn't be there. **AI-aware data protection.** Understanding a prompt semantically, not by regex, and treating an output as content that can leak. **Tool and memory integrity.** Knowing what an MCP tool actually does, and whether an agent's memory or retrieval store has been seeded — memory poisoning is injection that persists. **Agent identity and action attribution.** Which agent did what, for whom, with which tool.

None of those is a replacement for anything on the grid. They're the rows the grid can't fill.

[ON SCREEN: five signals, each mapped to the gap it fills]

---

### [5:45–6:45] Where the signals have to land

Here is the part most people miss, and it's the stance of this module.

The SOC — whether that's an in-house team on an XDR or an MDR service — is where context lives. It already has the identity events, the endpoint events, the network events. An AI-security signal that stays in its own console is one more dashboard nobody watches. It has to arrive in the SIEM and the XDR next to everything else, so that "an agent sent forty emails" sits beside "this agent runs under svc-integration" and "that account touched the payment system."

Turn it around and it's stronger. An XDR, MDR, or SOC that can't see AI traffic, AI signals, and AI threats is not partly effective against AI attacks. It's blind to them — the injection, the poisoned tool, the agent acting on a borrowed badge all look like normal, permitted activity. The SOC has to capture the AI layer to be effective at all against what's coming.

[ON SCREEN: new signals → SIEM / XDR → MDR / SOC, alongside DLP · CASB · IAM · EDR]

---

### [6:45–7:45] Bringing it into conversation

A CISO says: "We already have DLP, so prompts are covered." You now know the honest answer, and it isn't a fight.

*"Keep it — it's catching real things. Two questions I'd add. What's watching the prompts, the extensions, and the agents — the things DLP wasn't built to read? And when one of those does something, does that signal reach your SOC? Because an XDR that can't see AI traffic is blind to a class of attacks it was never built to see."*

[ON SCREEN: "Recap: Keep all of it. Know where each thins out. Five new signals. They have to land in the SOC, or the SOC is blind."]

---

## Notes and sources

- **Vendor-agnostic by design.** No product names anywhere in this module, ours included. The coverage grid names categories only. If a customer asks "so what do you sell," the answer is Module 14's shape: pattern, stance, reasoning — and then the product conversation happens outside the course.
- The grid's cells are judgments, not test results. Say "typically" and "in most deployments." A specific customer's DLP may inspect more channels than the grid assumes; ask.
- **Memory poisoning**: seeding an agent's persistent memory or retrieval store with content that changes its later behavior. Distinct from prompt injection in that it persists across sessions. Public research and vendor write-ups from 2025 onward; cite one before recording.
- The "blind, not partly effective" framing is deliberate and the owner's stance (Sept 2026). Keep it.
- The say line used to end on "the fastest-growing class of attacks." That's a statistic-shaped claim with no source, so it was softened (Sept 2026). If a sourced growth figure is wanted, cite it here first.
