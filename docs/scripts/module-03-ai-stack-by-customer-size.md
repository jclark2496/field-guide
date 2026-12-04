# Module 3: The AI stack, by customer size
**Track 2 — What customers are building · Core · ~7 minutes**

**After this, a rep can:** predict roughly what's running from company size alone · name the four recurring challenges — visibility, data exposure, ungoverned access, inconsistent policy — and say which layer each lives in · recognize the governance gap widening as the stack grows

---

## Delivery notes
Write for the ear — short sentences, the avatar reads verbatim. [ON SCREEN] marks overlays. (…) marks a beat.

---

### [0:00–0:35] Cold open

Every customer already has an AI stack, whether they've named it or not. You can predict most of it from one fact: how big they are.

Module 2 gave you the four layers — application, orchestration, connectors, data. This module is about which of those layers are filled in at a small company, a mid-market one, and an enterprise. (…) And which ones anybody's actually watching.

[ON SCREEN: the four-layer stack, three times, empty]

---

### [0:35–2:30] Three sizes

**Small business.** One or two AI features bolted onto software they already pay for — the assistant inside their CRM, a writing tool, maybe a chatbot on the website. In plumbing terms: the application layer, and a slice of their data behind it. Nothing in between. Who owns it: whoever signed up. Security is nobody's job in particular — the person who turned the tool on owns it, and the outside IT provider, if there is one, hasn't been asked. Not much running, not much governed. The gap is small because there's little to govern.

**Mid-market.** Five to ten tools, roughly one per team. Sales picked one, support picked another, marketing has two. A few built-in agents have been switched on, and somebody connected a tool to the shared drive. Three layers have something in them now. Who owns it: IT knows about three of the tools. Nobody owns the rest. Security is IT's job on the side, often one person — usually the person you're talking to. If there are developers, they adopted a coding assistant before anyone else adopted anything, and it reads the source code. This is where shadow AI shows up, and this is where the gap opens.

**Enterprise.** A real platform. Custom agents, several models from different vendors behind a gateway, MCP servers, dedicated infrastructure. All four layers filled, plus coding agents across every repository. Who owns it: a platform team, a CISO organization, a governance committee — and a policy that says the right things. The same sprawl sits on top of them. Governance exists on paper. Adoption outruns it. The gap is widest here in absolute terms, because the most is running.

[ON SCREEN: three stacks side by side — more layers filled at each size, the "governed" outline lagging further behind]

---

### [2:30–3:45] The gap

Look at the three pictures together. What's running grows with size. What's governed grows too — slower. The distance between them is the gap, and it widens as the stack gets more complex.

That gap is where your conversation lives. Not "do you have AI" — everyone does. "How much of what's running does anyone actually see?"

One more thing from the picture: the gap doesn't open at the top. The application layer is what companies see — it's what they bought. It opens underneath, in the agents and connectors nobody inventoried.

At small and mid sizes there's a second gap on top: most of what's running is on free or personal accounts — Module 1's consumer-versus-enterprise question, at scale. Module 7 has the numbers.

[ON SCREEN: "What's running grows fast. What's governed grows slowly. The gap is the conversation."]

---

### [3:45–5:15] The four challenges

Regardless of size, four problems come up again and again. Each one lives in a layer.

**Visibility.** Nobody has the full list of tools and agents. Lives at the application layer — and gets worse with every team that picks its own.

**Data exposure.** Sensitive data pasted into tools, or reached by a connector, with no way to pull it back. Lives at the data layer.

**Ungoverned access.** Agents and connectors granted more than they need, because nobody reviewed what they could touch. Lives in the orchestration and connector layers — the ones companies see least.

**Inconsistent policy.** Rules made tool by tool instead of one policy across the stack. Lives everywhere, which is the problem.

You don't need to diagnose which one a customer has. You need to recognize the shape when they describe it.

[ON SCREEN: four challenges, each pinned to a layer]

---

### [5:15–6:15] Sizing it up

You can do this in the first five minutes of a call, from clues you'd hear anyway. Headcount. Which core systems they run — Salesforce, Microsoft, Google, ServiceNow. Who owns AI, if anyone. Whether the word "agent" has come up.

Four hundred people, Salesforce and Google Workspace, and the ops lead "sort of" owns AI? Mid-market stack — several tools, a couple of built-in agents, a visibility gap. Twelve thousand people, a platform team, and a gateway in front of three models? Enterprise — all four layers, and the question is what's inventoried.

Module 5 has the product names behind each stack. And a second predictor: regulated or not. That tells you where the model runs — Module 4 — and which Playbook applies.

Predict the stack, then ask a question that assumes it. You'll be right often enough to sound like you've seen their environment before. (…) Because you have — a hundred like it.

[ON SCREEN: "size it up" — clues → predicted stack]

---

### [6:15–7:00] Bringing it into conversation

A mid-market customer says three teams each picked their own AI tool. You now know what to say.

*"That's the pattern we see most at your size — a tool per team, and IT finding out later. Does anyone have the full list yet, or is that the thing that's hard to get?"*

[ON SCREEN: "Recap: Size predicts the stack. The gap opens underneath the app layer. Four challenges, each in a layer. Predict, then ask."]

---

## Notes and sources

- The size profiles are patterns from the field, not survey data. Say "typically" and "the pattern we see," not percentages.
- Keep the layer names identical to Module 2's (application → orchestration/agent → tools and connectors (MCP) → data and systems). Reps should hear the same four words in every module.
- The shadow AI figures live in Module 7; don't duplicate them here.
