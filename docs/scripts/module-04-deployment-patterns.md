# Module 4: Deployment patterns
**Track 2 — What customers are building · Core · ~7 minutes**

**After this, a rep can:** recognize the four deployment patterns from how a customer talks — vendor SaaS, hyperscaler-hosted, self-hosted open-weight, hybrid · explain why a customer picks each one, and what they gain and give up · ask the data-residency and shared-responsibility questions that follow from each

---

## Delivery notes
Write for the ear — short sentences, the avatar reads verbatim. [ON SCREEN] marks overlays. (…) marks a beat.

---

### [0:00–0:35] Cold open

Every customer running AI made one decision early, and most of them don't think of it as a security decision. Where does the model run?

That one choice sets more of their security posture than anything they buy afterwards. Whose building the data is in. Who patches the model. What the logs say, and who keeps them. What "our data never leaves" actually means.

Customers tell you which choice they made all the time — they just don't say it directly. "We turned on Copilot." "It's all inside our Azure tenant." "We run Llama ourselves." "Depends on the use case." (…) Four sentences, four patterns. This module is about hearing them.

[ON SCREEN: "Where does the model run? The choice that sets the posture."]

---

### [0:35–2:45] The four patterns

Same four-layer stack from Module 2 — application, orchestration, connectors, data. Same in every case. What changes is who runs the bottom of it, and where.

**Vendor SaaS.** The customer uses the AI company's own service: ChatGPT Enterprise, Microsoft 365 Copilot, Claude Enterprise, Gemini in Google Workspace. It sounds like a product name. "We use Copilot." The vendor runs the model, the infrastructure, and the app. The customer signs a contract and manages who logs in. They gain speed and zero operations. They give up the most control — their data goes to the vendor, and the rules about retention and training live in the contract, not in their hands. The terms to ask for by name: "no training on our data" and "zero data retention."

**Hyperscaler-hosted.** The customer runs a model through a cloud they already trust: Azure OpenAI, Amazon Bedrock, Google Vertex AI. It sounds like a cloud name. "It's in our AWS account." The model might be closed or open-weight — either way, the cloud serves it, inside the customer's own tenant, in a region they chose, under the identity, logging, and network controls they already have. They gain residency and familiar controls. They still don't own the model, and they still pay per token. And the cloud's default abuse monitoring logs prompts unless the tenant opts out — ask whether they have.

**Self-hosted, open-weight.** The customer downloads a model whose weights are public — Llama, Mistral, DeepSeek, Qwen — and runs it on hardware they control. It sounds like a model name plus the word "ourselves." "Our data science team stood up Llama on a GPU cluster." Nothing leaves. No per-token bill. They can fine-tune freely. And they now own everything: where those weights came from, patching them, the serving stack around them, access to it, and the logs. All of it.

**Hybrid.** Most enterprises land here in practice. Sensitive workloads on one pattern, everything else on another, and often a gateway or router in the middle deciding which request goes where. It sounds like "depends." "Regulated work stays on our own models; the rest goes to OpenAI." They gain fit per workload. They take on the policy that decides — and the job of knowing which pattern each thing is actually on.

[ON SCREEN: four tiles — Vendor SaaS · Hyperscaler-hosted · Self-hosted, open-weight · Hybrid — each with its "sounds like" line]

Two more hide inside the first pattern. AI inside software the customer already owns — the assistant in the CRM, the summaries in the ticketing tool — is vendor SaaS with a twist: the software vendor usually calls a second company's model behind the scenes. So the data goes to two vendors, under two sets of terms, and the customer has read one of them. The question: "which model provider is behind that feature, and under what terms?"

And on-device: the small pattern that sits outside every server-side control. Models developers run on their own laptops, AI built into the operating system and the browser, AI PCs. Nothing goes to a vendor — and nothing goes through any control the customer runs, either. It matters most to endpoint-minded customers, and it comes back in Module 5.

---

### [2:45–4:00] The trade

Put the four on a line. At one end, convenience: the vendor does everything, and the customer controls the least. At the other end, control: the customer does everything, and nothing is convenient.

[ON SCREEN: the control-vs-convenience dial, four patterns placed along it]

Cost sits underneath. SaaS and hyperscaler charge per token; self-hosting charges in GPUs and people. At small volume, per-token wins. At high volume — or when finance finds the bill — self-hosting starts to look cheap, and people move toward control for reasons that have nothing to do with security.

Every step toward control, something that was the vendor's problem becomes the customer's. (…) That's the whole module in one sentence.

---

### [4:00–5:15] Shared responsibility

Customers already know this idea from cloud. Shared responsibility: the provider secures the platform; the customer secures what they put on it. The same line exists for AI. It just sits in a different place for each pattern.

Walk the stack. The model itself — its weights, its updates, its safety tuning. The infrastructure it runs on. Where the data sits. The prompts and logs, and how long they're kept. Who and what is allowed to call the model. The connectors and agents on top. And what people actually type in.

With vendor SaaS, the vendor owns the top of that list and the customer owns the bottom. With a hyperscaler, the customer picks up residency and logs. Self-hosted, the customer owns the whole list — including one nobody expects: where the weights came from, and whether anyone has checked them.

[ON SCREEN: the responsibility ledger — chips shifting from "vendor" to "you" as the dial moves toward control]

Notice what never moves. Connectors, agents, and what people put in are the customer's in every pattern. The plumbing questions from Module 2 don't go away when you self-host. They're joined by new ones.

---

### [5:15–6:15] Regulated industries — different gaps, not fewer

Banks, hospitals, and public-sector customers lean toward self-hosting, or a hyperscaler inside their own tenant. For a sensible reason: residency, auditors, and a rule that says the data stays in the building. The rules themselves, by industry, are in the Playbooks.

Here's the part to say out loud: that doesn't shrink the risk. It moves it. A self-hosted model has no vendor doing safety tuning or patching. The weights came from a public model hub — provenance is now their problem, and Module 8 shows why. The serving stack is a piece of infrastructure the security team has never run. And every question about connectors, agents, and what employees paste in is exactly the same as it was.

"Nothing leaves" is not the same as "nothing goes wrong." A customer who believes it is has stopped asking questions one layer too early.

[ON SCREEN: "Self-hosted moves the risk. It doesn't remove it."]

---

### [6:15–7:00] Bringing it into conversation

A customer says "we're on Azure OpenAI, so the data stays with us." You now know what to ask.

*"Is that running in your own tenant, or through the vendor's service? I ask because the responsibility line sits in a different place — and the questions I'd ask about residency and logging change with it."*

That question tells them you understand the decision they made. It also tells you where to look next.

[ON SCREEN: "Recap: Four patterns. Every step toward control moves responsibility to the customer. Self-hosted moves the risk; it doesn't remove it. Ask where the model runs."]

---

## Notes and sources

- **No statistics in this module, by design.** The claims are structural (who runs what), not numeric. "Most enterprises land on hybrid" is an observation from the field, not a figure — if a number is wanted, source one before adding it.
- **Product names to re-check before recording** (names and tiers change; the categories don't): ChatGPT Enterprise, Microsoft 365 Copilot, Claude Enterprise, Gemini in Google Workspace (vendor SaaS) · Azure OpenAI, Amazon Bedrock, Google Vertex AI (hyperscaler) · Llama, Mistral, DeepSeek, Qwen (open-weight).
- **Hyperscaler vs. self-hosted:** the tell is who serves the model, not whose building it's in. Bedrock serving Llama in the customer's account is hyperscaler-hosted. The customer running Llama on their own GPU instances in that same cloud is self-hosted. The sort-it on the page tests exactly this.
- The shared-responsibility framing deliberately borrows from the cloud providers' published models, because customers already recognize the shape.
