# Module 10: The governance landscape
**Track 4 — How customers govern it · Go deeper · ~7 minutes**

**After this, a rep can:** recognize the EU AI Act, NIST AI RMF, ISO 42001, and the main sector rules, and say what each is in a sentence · explain the idea of risk tiers — some AI uses are regulated harder than others · ask what a customer is being measured against, and understand the answer

---

## Delivery notes
Write for the ear — short sentences, the avatar reads verbatim. [ON SCREEN] marks overlays. (…) marks a beat.

---

### [0:00–0:35] Cold open

At some point a customer will say "we're mapping to NIST," or "the AI Act applies to us," or "we're going for ISO 42001." You don't need to know the frameworks. You need to recognize the names, and hear what the customer means by them — because those three sentences describe three different situations.

[ON SCREEN: "Comply with. Map to. Certified to. Three different conversations."]

---

### [0:35–2:30] Three kinds of thing

Every framework a customer names is one of three kinds.

**A law.** You comply with it, or you don't. The **EU AI Act** is the big one: the first broad AI law, applying in phases from 2025, with the heaviest obligations landing on "high-risk" uses. **GDPR** already governs the personal data inside any AI system in Europe. **DORA** covers operational resilience for EU financial firms, including the AI they run. In the US there's no single AI law. There are sector rules — **HIPAA** for health data, the banks' **model-risk guidance** that now gets applied to models of every kind, the OMB memos for federal agencies — and a growing set of state laws: **Colorado's** AI Act, **New York's** cybersecurity rules for financial firms and its inventory law for automated decisions in state agencies, and state privacy laws in a dozen-plus states. A patchwork, and it's where most of your customers actually live. The specifics by industry are in the Playbooks.

**A voluntary framework.** Nobody makes you. You map to it because customers, boards, or auditors ask. The **NIST AI Risk Management Framework** is the one in the US: four functions — govern, map, measure, manage — and a profile for generative AI. "We're mapping to NIST" means "we have a structure and a gap list." Not the NIST Cybersecurity Framework most security teams already map to — CSF is security, AI RMF is AI risk, and a customer can be on one without the other.

**A certifiable standard.** An auditor checks. **ISO/IEC 42001** is the AI management-system standard, the way 27001 is for security. "We're going for 42001" means they're building an inventory, policies, and evidence — and paying someone to verify it.

Comply with, map to, certified to. (…) Say each one back in the customer's own words, and you'll sound like you've read it.

[ON SCREEN: the framework map — law · voluntary framework · certifiable standard, by region]

---

### [2:30–3:45] Risk tiers

The idea underneath the EU AI Act, and increasingly everything else: not all AI uses are regulated the same. The Act sorts uses into tiers.

At the top, **banned** — social scoring, some biometric surveillance. Below that, **high-risk** — AI used in hiring, credit, education, critical infrastructure, medical devices, law enforcement. That's where the obligations bite: risk management, data governance, documentation, human oversight, logging. Below that, **transparency-only** — chatbots and generated content have to say what they are. And at the bottom, **minimal** — most of what customers actually run.

Why it matters to you: when a customer says "the AI Act applies to us," the useful next question is *which tier* — because a company running a support chatbot and a company screening job applicants are in completely different places, and only one of them has a compliance project.

[ON SCREEN: the pyramid — banned · high-risk · transparency · minimal]

---

### [3:45–5:00] Reading the room by framework

A framework name tells you three things you already know how to use.

It tells you the **stage** from Module 11 — nobody mapping to ISO 42001 is exploring. It tells you the **buyer** from Module 13 — a framework name in the first ten minutes usually means GRC or legal is in the room. And it tells you what **evidence** means to them: for a law, proof of compliance; for a framework, a gap assessment; for a standard, an audit trail.

So the question to ask early, and it's a soft one: *"What are you being measured against on this — a framework, a regulation, an internal policy?"* Then listen for which of the three kinds they name.

One more thing customers measure against: the AI vendor questionnaire. They now send one to every AI vendor, and your own company gets them. It asks whether the vendor trains on customer data, how long prompts are kept, and which sub-processors sit behind the product — Module 4's second-vendor question, from the other side of the table. That's what evidence looks like when the customer is the one asking.

[ON SCREEN: "framework → stage · buyer · what evidence means"]

---

### [5:00–6:00] Which ones apply

You can predict most of it from industry and region.

A German bank: the AI Act, GDPR, and DORA — three laws, and probably ISO 42001 on the roadmap. A US hospital system: HIPAA for the data, and NIST AI RMF because their board asked. A UK insurer selling into Europe: the AI Act for the EU business, UK data-protection law, and DORA if they're in scope. A US retailer with a support chatbot: mostly state privacy laws and the transparency tier — and a security team mapping to the OWASP LLM top ten, which is a security list, not a governance framework — the same goes for MITRE ATLAS, the catalogue of attacks on AI systems.

Predict it, then ask. Being roughly right is enough to be useful.

[ON SCREEN: "which frameworks apply" — industry + region → likely list]

---

### [6:00–7:00] Bringing it into conversation

A GRC lead says: "We're mapping to ISO 42001 this year." You now know what that means. They're going for a certifiable standard, so they need an inventory, policies, and evidence — and the inventory is the part nobody has.

*"That usually starts with the inventory — what's running, who owns it, what it touches. Is that a list you have today, or the thing the project is going to have to produce?"*

[ON SCREEN: "Recap: Three kinds — comply with, map to, certified to. Tiers decide how hard. A framework name tells you stage, buyer, and evidence. Ask what they're measured against."]

---

## Notes and sources

Verify every scope and date claim before recording. Frameworks change, and the AI Act's phased dates in particular have moved in public discussion.

- **EU AI Act** (Regulation (EU) 2024/1689): in force August 2024; prohibited practices and AI-literacy obligations from February 2025; general-purpose AI obligations from August 2025; most high-risk obligations from August 2026, with some product-embedded categories in 2027. Confirm current dates — the Commission has discussed adjustments.
- **Risk tiers**: unacceptable (prohibited), high-risk (Annex III uses plus regulated products), limited/transparency (chatbots, deepfakes, generated content), minimal. Confirm the Annex III list before naming examples.
- **NIST AI RMF 1.0** (January 2023) and the **Generative AI Profile** (NIST AI 600-1, July 2024). Voluntary.
- **ISO/IEC 42001:2023** — AI management system standard; certifiable.
- **GDPR**, **DORA** (applies from January 2025), **HIPAA**, US banking model-risk guidance (**SR 11-7**), **Colorado**: SB 24-205 was enjoined (xAI v. Weiser, April 27, 2026) and repealed and re-enacted by SB 26-189 (signed May 14, 2026; effective January 1, 2027) as an automated-decision-making disclosure law, with the algorithmic-discrimination duty and mandatory impact assessments dropped; the attorney general has said enforcement waits for rulemaking. Re-check before quoting.
- **New York:** NYDFS Part 500 (cybersecurity regulation for financial services; the October 2024 industry letter says AI-related risks fall under it) and the LOADinG Act (December 2024; state agencies must inventory and disclose automated decision-making tools). **Federal:** OMB memoranda M-25-21 and M-25-22 (April 2025) on agency AI use and procurement. Confirm current status; the Playbooks carry the sourced detail.
- **MITRE ATLAS** is a security reference, like the OWASP list; neither is a governance framework.
- OWASP LLM Top 10 is mentioned as a security list, not a governance framework; see Module 8.
- Do not describe any of these as a fine or an approval requirement on the page or in the video. Keep the language to "applies," "maps to," "certified to."
