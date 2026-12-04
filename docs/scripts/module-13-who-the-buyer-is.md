# Module 13: Who the buyer is
**Track 4 — How customers govern it · Core · ~7 minutes**

**After this, a rep can:** name the roles that show up in AI security conversations — CISO, CIO, Chief AI/Data Officer, GRC, privacy/legal, platform engineering, business-unit leaders · say what each one is measured on, what they're afraid of, and what a good question sounds like for them · recognize who tends to champion and who tends to block, and why

---

## Delivery notes
Write for the ear — short sentences, the avatar reads verbatim. [ON SCREEN] marks overlays. (…) marks a beat.

---

### [0:00–0:35] Cold open

The same sentence lands differently depending on who's across the table. "Your agents are running on a shared service account" is a gift to a CISO, a threat to the platform lead who set it up, and noise to the VP who just wants the pilot to keep working.

Eight roles show up in these conversations. You don't need to sell to all of them. You need to know which one you're talking to, and what they're afraid of. (…) That's this module.

[ON SCREEN: eight role tiles]

---

### [0:35–3:30] The eight

Each one: what they're measured on, what they're afraid of, one question that works, and what they'll say if you get it wrong.

**The CISO.** Measured on risk they can defend to the board. Afraid of an incident from a tool they never approved. Ask: "Which AI use worries you more — the approved tools, or the ones you can't see?" Get it wrong and you'll hear: "We already have DLP for that."

**Security operations.** The SOC lead, or the head of detection. Measured on detections and time to respond. Afraid of an incident they had no telemetry for — and hearing about it from someone else. Ask: "When an agent does something it shouldn't, what does your SOC actually see?" Wrong: "We'd catch that in the SIEM." This is the seat Module 12 is addressed to, and the MDR buyer. The identity team, where there is one, sits beside them on agent identity.

**The CIO.** Measured on the platform: standardization, cost, contracts. Afraid of sprawl — twelve tools, twelve contracts, no owner. Ask: "How many AI tools are you paying for that you didn't choose?" Wrong: "That's a security question. Talk to the CISO."

**The Chief AI or Chief Data Officer.** Measured on adoption — use cases shipped, value shown. Afraid of being the one who slowed it down, or the one who broke something. Ask: "What's the fastest path here from an idea to an approved agent?" Wrong: "You're the department of no."

**GRC — governance, risk, and compliance.** Measured on evidence: frameworks mapped, audits passed. Afraid of an auditor asking for an AI inventory they don't have. Ask: "If an auditor asked for your AI inventory tomorrow, what would you hand them?" Wrong: "We don't need a tool. We need a policy."

**Privacy and legal.** Measured on regulatory exposure: data rights, retention, contracts. Afraid of personal data in a prompt that nobody can retract. Ask: "Where do prompts and outputs go, and for how long?" Wrong: "We've handled that in the vendor contract."

**Platform engineering.** Measured on shipping. Afraid of being told to add controls after the agents are already live — and being blamed either way. Ask: "What do your agents run as today — their own identity, or a shared one?" Wrong: "This will slow every deploy down."

**Business-unit leaders.** Measured on results this quarter. Afraid of losing the tool that's working. Ask: "What's working so well you'd fight to keep it?" Wrong: "Security isn't my problem."

[ON SCREEN: persona cards — cares about · afraid of · ask them · if you're wrong]

---

### [3:30–4:45] Champions and blockers

A pattern, not a rule.

The Chief AI Officer and the business-unit leaders **champion** — they want the yes, and they'll back whatever gets them one faster than the shadow route. Platform engineering champions too, if you make their life easier instead of harder.

The CISO and privacy/legal **block** — until their fear is named. Name it for them and they become the strongest champions in the building, because now the yes is safe.

GRC champions when you bring evidence, and stalls when you bring slides. The CIO swings, and usually follows whichever of the others is loudest that quarter. Security operations champions the moment a signal lands in their console, and ignores anything that doesn't.

The trick isn't picking the champion. It's naming the blocker's fear before they have to.

[ON SCREEN: champions · blockers · swing]

---

### [4:45–5:45] Who's in the room

Real meetings have three or four of these at once. Two habits.

First, work out who's actually there. Titles lie: "Enterprise Risk" is GRC; "Head of Data Platforms" is platform engineering; "chief of staff to the CFO" is nobody on this list — a note-taker, not a buyer.

Second, decide who to speak to first. The heuristic: speak first to the person whose problem the meeting is about — usually whoever called it — and get the likely blocker's concern on the table early, not last. A blocker who's heard their fear named in the first ten minutes stops waiting to say no.

[ON SCREEN: "Who's actually there? Whose problem is this meeting? Name the blocker's fear early."]

---

### [5:45–6:45] Bringing it into conversation

Someone says: "Security keeps saying no. My team's been using it for six months anyway, and our numbers are up." That's a business-unit leader — the champion, already in shadow use, and the person who doesn't think security is their problem. You don't argue. You ask:

*"What's working so well you'd fight to keep it? Because that's the thing I'd want to make safe to keep — not take away."*

[ON SCREEN: "Recap: Eight roles. Each has a fear. Name the blocker's fear early. Speak first to whoever's problem the meeting is."]

---

## Notes and sources

- The eight roles and the champion/blocker pattern are drawn from field experience, not a survey. Security operations (the SOC lead / head of detection) was added in September 2026 as the seat Module 12's “where the signals land” is addressed to, and the MDR buyer; the primer video still says seven.
- Vendor risk / third-party risk sits with GRC or procurement here; they send the AI vendor questionnaire (Module 10). In mid-market the CISO, CIO and GRC seats are often one person; name the fears in order. Say "usually" and "tends to," never "always."
- Titles vary by company: Chief AI Officer, Chief Data Officer, Head of AI, VP of Data Science all sit in the same seat here. Use whichever the customer uses.
- No statistics in this module by design.
