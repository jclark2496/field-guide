# Module 5: The tools and vendor landscape
**Track 2 — What customers are building · Go deeper · ~8 minutes**

**After this, a rep can:** place any tool a customer names into a category — copilot, platform agent, general-purpose assistant, AI coding tool, or infrastructure · explain why developers are usually the heaviest and least-governed AI users in a company · predict a customer's likely tools from their core systems

---

## Delivery notes
Write for the ear — short sentences, the avatar reads verbatim. [ON SCREEN] marks overlays. (…) marks a beat.

---

### [0:00–0:30] Cold open

A customer says: "We're rolling out Agentforce alongside Copilot, and engineering is on Claude Code." If that sentence means nothing to you, this module fixes it. You don't need to be a product expert on any of them. You need to know which bucket each one goes in — because the bucket tells you the governance question.

[ON SCREEN: "Fluency, not expertise. Five buckets."]

---

### [0:30–2:45] Five categories

**Copilots.** AI built into tools people already use: Microsoft 365 Copilot in Word and Teams, Gemini in Google Workspace, the assistant inside Salesforce. Lowest friction, widest adoption — nothing new to log into. Governance question: what data can it see, because it sees whatever the person can. Two more sit in this bucket that security teams often haven't decided on. Meeting assistants — the notetaker built into the meeting tool, and the standalone recorders people install themselves — which store transcripts with a third party; ask whose account they sit in. And the AI inside the security stack itself — the assistant in the SIEM, the XDR, the ticket queue. The security team is an AI customer too, and you'll be asked about it directly; ask what it can act on without an analyst.

**Platform agents.** Agents built on a core system that take multi-step action: Agentforce on Salesforce, Copilot Studio agents on Microsoft 365, ServiceNow's AI agents on the service desk. Governance question: what is it allowed to do, and who reviewed that. Add the no-code automation platforms with an AI step in the middle — wired to email, forms, and the CRM, built by business users, running under one person's login. Ask which workflows have an AI step, and whose login they run under.

**General-purpose assistants.** Company-wide and tied to nothing: ChatGPT Enterprise, Claude, Gemini. Drafting, research, and increasingly people building their own agents inside them. Governance question: which accounts — the company's or the person's — because Module 7 says about half is the person's.

**AI coding tools.** Cursor, GitHub Copilot, Claude Code, Codex. These read entire codebases, run commands, open pull requests, and reach into whatever the developer can reach. Governance question: what can it run, and where does the code go.

**Infrastructure.** The things under the tools: model gateways that route requests across vendors, MCP servers that connect agents to systems, vector databases holding the company's documents, agent frameworks the platform team builds on. Nobody outside engineering names these. Governance question: who owns the layer, because it's where everything connects.

[ON SCREEN: the landscape grid — five columns, plain tiles, no logos]

---

### [2:45–4:00] Developers: heaviest, least governed

One category deserves its own minute. In most companies, developers are the heaviest AI users and the least governed ones, and both things are true for the same reason.

A coding tool doesn't sit in a chat window. It sits in the editor and the terminal. It reads the whole repository — including the config files with the secrets in them. It runs commands. It calls APIs. It opens pull requests. The security tooling the company already has was built to watch browsers and email, not an agent working inside a developer's shell.

And the developers picked the tools themselves, usually before anyone asked. Ask a security team which coding assistants are in use, and how many have permission to run commands. Most can't answer either half.

[ON SCREEN: "Coding tools read the repo, run commands, open PRs — outside the tooling built for browsers and email"]

---

### [4:00–5:00] Using AI vs. building AI

One question changes the whole conversation: is the customer *using* AI tools, or *building* AI products?

A company using tools has a usage problem — who's using what, on which account, connected to what. Everything in Track 3 applies. A company building products — an agent for their own customers, a model in their own app — has a plumbing problem, and they're now the vendor. Their customers will ask them the questions in this course. Same four layers, but they own every one.

Most mid-market customers are using. Most enterprises are doing both, and the building side is where the platform team lives.

[ON SCREEN: "Using AI: a usage problem. Building AI: a plumbing problem — and you're the vendor now."]

---

### [5:00–6:15] Vendor follows infrastructure

The shortcut that saves guesswork: companies pick the AI tool that matches the system they already run.

It also explains why the inventory misses things. AI arrives as an add-on to a contract the company already has, so procurement never sees a new vendor and nobody's list gets a new line. That's how Module 3's "found out about" happens.

Salesforce shop: Agentforce. Microsoft 365: Copilot, and Copilot Studio for the agents. Google Workspace: Gemini. ServiceNow for IT: ServiceNow's agents. Azure, AWS, or Google Cloud underneath: Azure OpenAI, Bedrock, or Vertex behind the custom apps. And developers: whatever the developers picked, which is usually two or three things.

Add them up and almost nobody has one platform. A mid-sized company with Salesforce and Microsoft 365 is already running two agent platforms side by side, plus a general-purpose assistant on personal accounts, plus coding tools. The more platforms, the more the connective layer matters — and the less likely anyone's looking at it as one thing.

[ON SCREEN: "vendor follows infrastructure" — core system → default tool]

---

### [6:15–7:00] Predict the stack

You can do this before AI ever comes up, from the systems a customer mentions in the first five minutes. On the page there's a builder: pick their CRM, their productivity suite, their service desk, their cloud, and whether they have developers, and read off the likely stack. Then ask the question that assumes it.

[ON SCREEN: predict the stack]

---

### [7:00–7:45] Bringing it into conversation

*"It sounds like you're running Agentforce for customer-facing work and Copilot everywhere else, with the engineers on their own tools. Is there one team keeping track of how all of that connects to your systems, or has it grown organically?"*

Works with almost any combination they name. It doesn't need product knowledge. It needs the bucket.

[ON SCREEN: "Recap: Five buckets, one governance question each. Developers: heaviest, least governed. Using vs. building. Vendor follows infrastructure. Predict, then ask."]

---

## Notes and sources

- Product names change fast. Re-check every name before recording: Microsoft 365 Copilot and Copilot Studio; Gemini in Google Workspace; Salesforce Agentforce; ServiceNow AI agents; ChatGPT Enterprise; Claude; Cursor, GitHub Copilot, Claude Code, Codex; Azure OpenAI, Amazon Bedrock, Google Vertex AI; Atlassian Rovo; HubSpot Breeze. The categories don't change.
- "Developers are the heaviest and least-governed users" is a field observation. If a figure is wanted, source one (2025–26 developer-survey data on AI coding tool adoption is plentiful; governance data is thinner).
- No vendor logos on the page, by design. Plain-text tiles only.
