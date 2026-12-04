# Module 6: Agentic AI in the real world
**Track 2 — What customers are building · Core · ~8 minutes**

**After this, a rep can:** define agentic AI in one sentence · describe the three levels of autonomy and why the risk changes at each · cite current adoption and failure data · say why weak risk controls are a top cause of cancelled agent projects

---

## Delivery notes
Write for the ear — short sentences, the avatar reads verbatim. [ON SCREEN] marks overlays. (…) marks a beat.

---

### [0:00–0:30] Cold open

"Agentic" is the most-used word in these conversations and the least defined. By the end of this module you'll have one sentence, one loop, and three levels — and you'll be able to tell which one a customer is actually running from how they describe it.

[ON SCREEN: "One sentence. One loop. Three levels."]

---

### [0:30–1:30] One sentence

Generative AI creates content when you ask it to. Agentic AI plans, decides, and takes multi-step action — with less human direction along the way.

A chatbot answers a question. An agent reads a support ticket, checks three systems, decides on a fix, and carries it out — without a person clicking approve at each step.

That's the shift customers are chasing. It's also why the stakes go up: the more autonomy a system has, the more it can do wrong before anyone notices.

[ON SCREEN: "Generative: creates when asked. Agentic: plans, decides, acts."]

---

### [1:30–3:00] The loop

Every agent runs the same loop. Observe. Plan. Act. Check. Repeat.

Take one ticket. **Observe:** a customer says they were charged twice. The agent reads the ticket and looks up the account. **Plan:** confirm the duplicate charge, refund it, tell the customer. Reasonable. (…) Also unverified — a bad plan looks exactly like a good one at this point. **Act:** it queries the order system and the payment system, issues the refund, sends the reply. Three systems, three tools, no clicks. **Check:** did the refund post? Does the balance match? **Repeat:** next ticket.

Two things to notice. The mistake, when there is one, is almost always in the plan — and the plan looked fine. And "check" is the step teams skip, because when it works nobody notices. It's also the only place the loop can catch itself.

[ON SCREEN: the agent loop, one node lit at a time]

---

### [3:00–4:45] Three levels of autonomy

Not every agent is the same agent. The difference is where the person sits in the loop.

**Copilot.** It suggests; a person acts. It drafts the reply and someone sends it. What it gets wrong: a bad suggestion — caught, usually, because a person reads every one. Who's accountable: the person who clicked. Clear, and slow. That's the trade.

**Workflow agent.** It acts inside a path someone wrote down — these steps, these systems, these limits — and exceptions go to a person. "It handles refunds under two hundred dollars and escalates the rest." What it gets wrong: the right steps on the wrong case, a situation the path didn't anticipate. Contained by the limits, if the limits were set. Who's accountable: whoever wrote the path.

**Autonomous agent.** It decides the path itself — which tools, in what order, when it's done — and a person reviews afterwards, if anyone does. "We gave it the goal and the tools and let it work out the steps." What it gets wrong: a plausible plan nobody reviewed, executed at machine speed. Who's accountable: (…) unclear. And that's the finding.

Here's the point. The risk doesn't change because the model gets worse. It changes because the person moves later in the loop — from before every action, to the exceptions, to after the fact.

[ON SCREEN: autonomy dial — copilot · workflow agent · autonomous agent — the person's badge moving later]

Two kinds of agent customers now meet move the person later still. Browser and computer-use agents operate a web app the way a person would, inside that person's own session, so every control sees the person. And agents that call other agents: the plan gets made two steps away from anyone who'd review it. Keeping a human in the loop for consequential actions is the control that survives both.

One more thing to ask about any agent: where it came from. A vendor template, a marketplace, or a team in-house — that decides who reviewed its permissions before it went live. Module 8 shows what a marketplace can carry with it.

---

### [4:45–6:00] How customers are deploying it

This is happening at scale and faster than most people expect. By the end of 2026, roughly forty percent of enterprise applications are expected to include task-specific agents — up from under five percent a year earlier. That's a Gartner forecast from August 2025, and it gets revised — say where it comes from.

Where first: IT operations and customer service, because the work is high-volume, repeatable, and measurable. Then the back office — accounts payable, HR requests, expense approvals — where an agent handles the routine cases and escalates the rest.

One nuance. Mid-market companies are adopting faster than large enterprises, because turnkey agent features from the vendors they already use — Salesforce, Microsoft — make it easy to start. Enterprises move slower because they're wiring agents into complex, older systems.

And one more: most of what's actually in production is workflow agents. The demos are autonomous. Listen for which one the customer is describing.

[ON SCREEN: "~40% of enterprise apps with task-specific agents by end of 2026, from under 5%"]

---

### [6:00–7:00] Where it breaks

Adoption is broad. Success is not automatic. Gartner estimated in June 2025 that more than forty percent of agentic projects will be cancelled by the end of 2027. The reasons aren't "the model was bad." They're escalating cost, unclear value — and inadequate risk controls.

The teams that scale agents start small: one measurable workflow, clear human checkpoints, reliable data, a known cost per task. That's a workflow agent with a person at the exceptions. The cancellations are mostly autonomy that outran the controls — nobody had decided what the agent could touch or who answered for it.

"Inadequate risk controls" isn't a hypothetical security concern. It's one of the leading reasons real deployments get shut down.

[ON SCREEN: "40%+ of agentic projects cancelled by 2027 — cost, unclear value, weak risk controls"]

---

### [7:00–7:45] Bringing it into conversation

A customer says they're rolling out agents across five departments. The sharp follow-up isn't "how many." It's where the person sits.

*"Where does a person sit in the loop today — approving each action, handling exceptions, or reviewing afterwards? I ask because that's usually what decides whether the rollout survives the first bad plan."*

[ON SCREEN: "Recap: One sentence. One loop — the mistake is in the plan; check is the step teams skip. Three levels — the person moves later. Ask where the person sits."]

---

## Notes and sources

Re-verify before recording:

- **~40% of enterprise applications with task-specific AI agents by end of 2026, up from under 5% in 2025** — Gartner, August 2025 forecast. Confirm the current figure; Gartner revises.
- **More than 40% of agentic AI projects cancelled by end of 2027; causes: escalating costs, unclear business value, inadequate risk controls** — Gartner, June 2025. Confirm the wording.
- **Mid-market adopting faster via turnkey vendor features; IT ops and customer service first** — 2025–2026 industry surveys. Confirm and cite one.
- **Revisit quarterly.** Both Gartner figures are forecasts and get revised. Check the current wording each quarter and update the tile, the paragraph, and this list together; if a figure is withdrawn, replace it with the pattern (“adoption broad, a large share of projects cancelled for cost, value and risk controls”) rather than a stale number.
- The three autonomy levels are this course's framing (copilot / workflow agent / autonomous agent). They map loosely to published autonomy scales but shouldn't be cited as a standard.
