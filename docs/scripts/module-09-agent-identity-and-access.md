# Module 9: Agent identity and access
**Track 3 — What goes wrong · Core · ~7 minutes**

**After this, a rep can:** explain non-human identity and why agents need their own, not a borrowed one · say what goes wrong with shared service accounts, using the audit-log example · describe least privilege for agents in plain terms · ask the one question that reveals whether a customer has thought about this

---

## Delivery notes
Write for the ear — short sentences, the avatar reads verbatim. [ON SCREEN] marks overlays. (…) marks a beat.

---

### [0:00–0:35] Cold open

Module 8 ended on a question: what can the agent do after it reads? That's not a model question. It's an identity question. Who is the agent, to the systems it touches? What is it allowed to do? And when it does something, whose name goes in the log?

Most companies haven't answered any of that. (…) Their agents run on a borrowed badge.

[ON SCREEN: "Who is the agent, to your systems?"]

---

### [0:35–1:45] Non-human identity

Every company already has identities that aren't people. Service accounts. API keys. Scripts that run overnight. Security calls them non-human identities, and in most companies they outnumber the humans many times over.

Agents are the newest kind, and the first kind that decides for itself. A script does the same thing every night. An agent reads the situation and picks an action. That changes what an identity has to be able to say about it: not just "this thing is allowed in," but "this thing did this, for this person, for this reason."

[ON SCREEN: "Non-human identity: service accounts, keys, scripts — and now agents, the first kind that decides"]

---

### [1:45–3:15] The borrowed badge

Here's how most agents get access today. Somebody on the team connects the agent using their own login, or a shared service account that already has broad permissions. It works immediately. Nobody has to file a ticket.

Picture a contractor wearing an employee's badge. They get through the doors. They get the work done. And the log at every door says the employee walked through. Coding agents are the clearest case: they run as the developer, with everything the developer can reach.

Now the audit-log example, because this is the one to tell customers. An agent is cleaning up a customer database. It misreads a rule and deletes forty records. The log says: J. Park, 09:41, deleted forty records. J. Park is in a meeting. J. Park gets the call.

Nobody can prove which agent did it. Nobody can prove it was an agent at all. And the fix — pull J. Park's access — takes down J. Park.

[ON SCREEN: badge illustration; log line "09:41 · J. Park · deleted 40 records"]

In SaaS the borrowed badge is a consent screen. A user clicks "allow access," and an agent, a connector, or a third-party app gets delegated permissions under that user — often broad, usually permanent — and the grants pile up in the tenant with nobody reviewing them. That's how platform agents, marketplace connectors, and the tools people install themselves get in. The question: "how many apps and agents have been granted access to your tenant, and when did anyone last look?"

---

### [3:15–4:30] Shared service accounts

The other common shortcut is the shared service account. One identity — call it svc-integration — that every automation uses, with permissions that grew for years because adding was easier than scoping.

Three things go wrong. The log says svc-integration, which is the same name on two hundred other jobs and three people who know the password. The account can reach everything it was ever granted, which is far more than any one agent needs. And if it's compromised, every system it touches is exposed at once — and you can't rotate the credential without breaking everything else that shares it. So nobody does.

[ON SCREEN: one account, many arrows in, many arrows out]

---

### [4:30–5:45] Least privilege, in plain terms

The answer isn't complicated to say. Each agent gets its own identity. That identity gets exactly the permissions the job needs — read invoices, draft replies, nothing else. And every action it takes is recorded with its own name and the person it was working for.

That's least privilege, applied to agents — plus a human in the loop for the consequential actions, which is why "no delete, no payments" is the rule. It's the same rule customers already use for people. They just haven't extended it yet, because the agents arrived faster than the process did. The identity platforms they already run are starting to issue identities for agents; the work is deciding to use them.

What it buys them: the log says invoice-agent, acting for J. Park. The blast radius of a mistake or a compromise is one agent's three permissions. Revoking it stops one thing, not everything.

[ON SCREEN: before/after — one broad account vs. three scoped identities]

---

### [5:45–6:45] The one question

You can find out whether a customer has thought about any of this with one question, and it doesn't sound like an audit.

*"When one of your agents takes an action, what name shows up in the log?"*

If they say "the agent's" — they've done the work, and it's worth asking how. If they say "the service account," or "whoever set it up" — they've just told you the log can't tell an agent's mistake from a person's. That's usually the first thing an auditor asks about.

[ON SCREEN: "When an agent takes an action, what name shows up in the log?"]

---

### [6:45–7:15] Recap

Agents are identities. Borrowed badges put the wrong name in the log. Shared accounts reach everything and can't be rotated. Least privilege for an agent means its own name, exactly the job's permissions, and a record of who it worked for. (…) Ask what the log says.

[ON SCREEN: "Recap: Own name. Exact permissions. A record of who it worked for. Ask what the log says."]

---

## Notes and sources

- "Non-human identities outnumber humans many times over" is stated without a figure on purpose. Vendor reports (CyberArk, Silverfort and others, 2024–2025) put the ratio anywhere from roughly 45:1 to 80:1 depending on what's counted. If a number is wanted, pick one source and cite it.
- The audit-log example is a composite, not a specific incident. Keep it framed that way in the video, or replace it with a sourced public case.
- The framing follows standard least-privilege and zero-trust guidance (NIST SP 800-207). No claims are specific to a vendor product.
