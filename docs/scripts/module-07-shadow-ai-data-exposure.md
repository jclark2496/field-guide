# Module 7: Shadow AI and data exposure
**Track 3 — What goes wrong · Core · ~7 minutes**

**After this, a rep can:** state the shadow AI numbers with confidence · explain why blocking doesn't work and where usage goes instead · name browser extensions as a channel most customers haven't considered · connect exposure to compliance obligations that apply regardless of approval

---

## Delivery notes
Write for the ear — short sentences, the avatar reads verbatim. [ON SCREEN] marks overlays. (…) marks a beat.

---

### [0:00–0:35] Cold open

Tracks 1 and 2 were about what customers are running. This track is about what goes wrong. It starts with the part nobody plans: the employees.

Shadow AI is people using AI tools that IT and security never approved and can't see. It sounds like a hypothetical. (…) It's most of the usage.

[ON SCREEN: "Shadow AI: the usage nobody approved — and nobody can see"]

---

### [0:35–2:15] The numbers

Four numbers to know cold. Before each one, guess. You'll guess low. Everyone does. Each one carries its source and year, because you'll be asked "says who," and because they move.

**Fifty-seven percent** of enterprise employees say they've entered confidential company data — personal data, product details, customer records, financials — into a public AI assistant. That's a TELUS Digital survey of a thousand US employees at large companies, February 2025.

**Forty-seven percent** of people using AI at work go through a personal account, not a company-managed one — close to half, and down from 78 percent a year earlier, so approved accounts are winning, slowly. Sit with that one. It means a company with an approved, sanctioned tool still has roughly half its users outside anything it can see. Netskope's Cloud and Threat Report, January 2026.

The average organization sees more than **two hundred** AI-related data policy violations a month — 223, and over two thousand in the top quarter. Not a handful of incidents. Routine behavior at volume. Same Netskope report.

And when a breach involves shadow AI, it costs about **six hundred and seventy thousand dollars more** than one that doesn't — mostly because nobody can tell which tools were used or where the data went, so the investigation takes longer. IBM's Cost of a Data Breach Report, 2025.

[ON SCREEN: guess-then-reveal — four numbers, the gap between guess and actual]

---

### [2:15–3:30] The iceberg

Picture an iceberg. Above the waterline: the approved tool, the policy, the pilot group. That's what the company can see, and it's what they'll describe to you.

Below the waterline: the personal ChatGPT account on the work laptop. The one on the phone. The browser extension. The document pasted in to "just clean up the wording." And the AI the vendor switched on inside the tools the company already approved — the assistant in the CRM, the notetaker in the meeting tool, the coding assistant on every developer's laptop — which nobody thinks of as a new tool. Bigger than everything above it, and invisible from the deck.

What goes below isn't exotic: customer records, financials, source code, and screenshots — with credentials in them, because assistants read images now.

When a customer says "we have Copilot," they're describing the tip. The conversation is about the rest.

[ON SCREEN: the iceberg — sanctioned above, shadow below, labelled with the numbers]

---

### [3:30–4:45] Why blocking doesn't work

The first instinct is to block. Put the chat sites on the firewall list. Done.

Here's what actually happens. The number doesn't shrink. The view does. Usage moves to personal phones on cellular, to personal accounts on the home laptop, to a browser extension that never touches the blocked domain. Every one of those is a place the company logs nothing.

So the most-blocked companies are often the blindest. They've traded a problem they could measure for one they can't. (…) The customer who says "we blocked it" has usually told you the least about what's happening — not the most.

The stance that works: people use these because they work. The goal is to see the usage and move it onto company accounts, not to stop it. That's the difference between a security team and the department of no — Module 13.

[ON SCREEN: "Blocking doesn't shrink the number. It shrinks the view."]

---

### [4:45–5:45] The channel nobody's counted: browser extensions

Chat tools are the visible part. The channel most customers haven't considered is the browser extension.

A grammar checker. A note-taker. A "summarize this page" button. Each asks for permission to read every page, and people click yes. From that moment it reads the CRM, the inbox, the finance dashboard — in real time, whatever's on screen — and sends it wherever it sends it. Nobody remembers granting it. It doesn't show up as AI usage in any log, because it isn't a chat site. It's an extension.

Ask a security team how many browser extensions have page-read access across the company. Most can't answer. That's the point.

[ON SCREEN: "Extensions with page access read whatever's on screen — CRM, inbox, dashboards"]

---

### [5:45–6:30] It applies whether they approved it or not

One more thing, and it's the one compliance people already know. The obligation doesn't care about approval.

Under the EU AI Act, employers are responsible for making sure staff use AI competently — approved tool or not. Data protection rules apply to personal data pasted into a chat box exactly as they apply to it anywhere else. "We didn't know employees were using it" is not a defense. It's a description of the problem.

Ungoverned agents are the same story with the ability to act — that's Module 9. Where this goes next: Module 11 places the customer on the curve, Module 12 is about what can actually see this usage, and the Playbooks say what leaks in a hospital or a bank.

[ON SCREEN: "“We didn't know” isn't a defense. It's the problem."]

---

### [6:30–7:15] Bringing it into conversation

A customer says: "We blocked ChatGPT at the firewall, so we're covered." You now know what to ask.

*"That usually moves it rather than stops it — phones, personal accounts, extensions. Is the usage outside the block something you can see today, or something you assume isn't there?"*

Not a scare tactic. A specific question, grounded in what's actually happening. Customers respect specificity far more than warnings.

[ON SCREEN: "Recap: Four numbers. Half the usage is below the waterline. Blocking shrinks the view, not the number. Extensions read the screen. The obligation doesn't care about approval."]

---

## Notes and sources

Verified September 7, 2026. **Revisit quarterly:** each of these reports has an annual edition, and the page, this script, and the iceberg labels change together.

- **57% of enterprise employees have entered confidential company data into a public AI assistant** — TELUS Digital survey (Pollfish, January 2025; published February 26, 2025) of 1,000 US-based employees at companies with 5,000+ staff. Breakdown: personal data 31%, product/project details 29%, customer information 21%, company financials 11%. Replaced the earlier “27%” figure, which traced to a narrower BlackFog question (employee salary/performance data only).
- **47% of genAI users go through personal, unmanaged accounts; down from 78% a year earlier; company-approved accounts up from 25% to 62%** — Netskope Threat Labs, Cloud and Threat Report 2026 (published January 2026, covering 2025). The definition is share of *users*, not share of traffic; the page says “people using AI at work.”
- **223 genAI data policy violations per month at the average organization; 2,100 among the top 25%; more than doubled year over year** — same Netskope report.
- **~$670K added breach cost with high levels of shadow AI; 20% of breaches studied involved shadow AI** — IBM Cost of a Data Breach Report 2025 (July 2025). Check the 2026 edition.
- **EU AI Act employer obligation** — Article 4 (AI literacy), in force since February 2025. Confirm scope and wording; do not describe it as a fine or an approval requirement.
