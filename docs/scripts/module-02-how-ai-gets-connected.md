# Module 2: How AI gets connected to a company
**Track 1 — How AI actually works · Core · ~8 minutes**

**After this, a rep can:** explain RAG, fine-tuning, MCP, and agents plainly, and say which one a customer is describing · describe the plumbing between an AI app and company data · say why nearly every AI security question lives in that plumbing, not in the model

---

## Delivery notes
Write for the ear — short sentences, the avatar reads verbatim. [ON SCREEN] marks overlays. (…) marks a beat.

---

### [0:00–0:30] Cold open

Last module: a model predicts what comes next, and the customer's data enters at inference. Fine. But a model on its own knows nothing about the customer's company.

So how does it get connected? That's this module — and it's the most important seven minutes in this whole course, because the plumbing is where almost every security question actually lives.

[ON SCREEN: "The plumbing is where the security questions live"]

---

### [0:30–2:00] The four layers

Picture four layers, top to bottom.

At the top, the **application** — the thing a person uses. A chat window, a copilot inside their CRM, a button in an app.

Below that, **orchestration** — the logic that decides what to do with a request. Increasingly, this is an **agent**: software that can plan a few steps and take them.

Below that, **tools and connectors** — how the AI reaches out to other systems. This is where MCP lives.

At the bottom, **data and systems** — the company's documents, databases, email, internal apps. The stuff that actually matters.

[ON SCREEN: four stacked layers — Application → Orchestration / Agent → Tools & connectors (MCP) → Data & systems]

Every AI setup you'll ever hear about is some version of this stack. Keep the picture. We're going to come back to it in almost every module from here on.

Two things live in the orchestration layer and come up by name. An agent works in a loop — plan, call a tool, check the result, repeat. Module 6 walks one through. Guardrails are the checks on what goes into the model and what comes out. Useful, and not a wall, as Module 8 shows.

And most customers meet AI inside a product they already own — the copilot in the CRM, the assistant in the office suite. There, all four layers belong to the vendor. The questions don't change. You ask them of the vendor instead, and the data layer is the customer's own tenant. Module 7 and the Playbooks pick this up.

---

### [2:00–3:30] Giving the model your information: RAG and fine-tuning

The model needs to know things about the customer's company. The simplest way is the one people use all day: paste it into the prompt, where it sits in the context window for that one conversation. The other two ways are the ones customers mix up constantly.

**RAG** — retrieval-augmented generation — means: at the moment someone asks a question, the system goes and finds the relevant documents, hands them to the model along with the question, and the model answers using them. Nothing is taught ahead of time. It's like handing someone the right file before they answer.

**Fine-tuning** means teaching the model ahead of time — training it a little further on the company's examples so it picks up their patterns, tone, or specialized vocabulary. It's like sending someone to a course before they start the job.

[ON SCREEN: "RAG: hand it the file at answer time. Fine-tuning: send it on the course beforehand."]

Most companies use RAG. It's cheaper, it's faster to change, and it doesn't put their data inside the model. The security question is different for each: with RAG, it's "which documents can the system reach, and who's allowed to see them?" With fine-tuning, it's "what data went into the model, and can it come back out?"

One detail worth knowing about RAG. Before it can retrieve anything, the system builds an index of the documents — customers will say "vector database" or "embeddings" — and that index is a copy of the data, with its own access rules. Unless retrieval checks what the person asking is allowed to see, at the moment they ask, the assistant can surface anything the index holds. That's how most copilot oversharing incidents happen: files shared with everyone years ago, that nobody knew about, now one question away.

[ON SCREEN: "The best RAG question: does it check what the person asking is allowed to see — or just what the index contains?"]

---

### [3:30–5:00] Reaching into systems: tools and MCP

Answering questions is one thing. Taking action is another. For an AI to update a record, send a message, or check a system, it needs a connection to that system. These are called **tools**, and the model decides when to use them.

**MCP** — Model Context Protocol — is the standard that's emerged for making those connections. Instead of custom code for every system, a company runs an MCP server for each one — the file share, the database, the ticketing system — and any AI application can plug in.

[ON SCREEN: "MCP: a standard connector between AI and company systems. Convenient — and every connection is a new door."]

This is the layer to watch. Every MCP connection is a new path from the AI into a real system. Who set it up? What can it read? What can it change? Was anyone from security in the room? Those questions have real answers, and most customers can't give them yet.

---

### [5:00–6:15] Where each security question lives

Now put it together. Go back down the stack.

**Application layer:** who's using it, and are they using it through an account the company can see? (That's the shadow AI question.)

**Orchestration and agents:** what is it allowed to decide on its own, and who checks? (That's the agentic question.)

**Tools and MCP:** what can it reach, and what can it change? (That's the access question.)

**Data and systems:** what's the data, who's supposed to see it, and is that being enforced? (That's the governance question.)

[ON SCREEN: stack with a question next to each layer]

Notice what's not on the list: the model. Customers worry about the model. The risk is almost always in how it's connected.

---

### [6:15–7:30] Bringing it into conversation

A customer tells you their AI "knows all our policies." You now know that could be RAG — documents pulled at answer time — or fine-tuning, and the questions are different.

*"That's useful — is that because it pulls the policy documents in when someone asks, or was the model trained on them? I ask because the access question is pretty different in each case."*

That's a question a security architect would ask. You just asked it in plain English.

[ON SCREEN: "Recap: Four layers. RAG vs. fine-tuning. MCP is the door. The risk is in the plumbing, not the model."]
