/* Field Guide — conversations.html */
document.addEventListener('DOMContentLoaded',function(){


  // ---------- Calls, dissected ----------
  const calls=[
    {id:"head-of-it",who:"Head of IT, mid-market",where:"First call · discovery",
     setup:"A first call, on a colleague's introduction. Copilot is rolling out, a few teams are ahead of IT, and there's a worry in the room nobody has named yet. You have twenty-five minutes.",
     turns:[
      {c:"We're rolling out Copilot across the org and a couple of teams are already building their own agents in Copilot Studio."},
      {moves:["Ask who's building the agents","Offer a review of the Copilot Studio setup","Explain what an agent is"],a:0,
       rep:"That tracks with what we're seeing — Microsoft shops tend to start there because it's already inside Teams and SharePoint. Are the agent builds coming from IT, or has that grown up inside the business teams?",
       why:"Shows you recognize the pattern without pretending to know their setup. The question separates sanctioned builds from organic ones — that's the visibility question in disguise.",
       no:["","Too early. You'd be pitching before you know whether IT even knows what's been built, and you'd sound like every vendor that called this week.","They're building agents; they know what one is. Explaining it back costs you the credibility the pattern question earns."],
       listen:"If the answer is “the business teams,” you've found the gap. If it's “IT,” ask how they keep up with demand."},
      {c:"Honestly, mostly the business teams. IT is trying to catch up."},
      {moves:["Ask how many agents there are","Suggest a policy for who's allowed to build","Name the pattern: the risk is what they connect to"],a:2,
       rep:"That's the most common version of this story right now. The part that tends to bite later isn't the agents themselves — it's that each one gets connected to systems and data, and nobody has a single view of what all of them can reach.",
       why:"A point of view, not a fact dump. It names the pattern, takes a stance on what matters, and gives a reason — without a single product mention.",
       no:["A count is a fact, not a point of view, and it's a number they don't have. The question stalls the call instead of moving it.","That's IT's instinct already, and it's the department-of-no answer. You'd be siding with the team that's behind against the builders, before you know what's at stake.",""],
       listen:"Watch for agreement or a specific example. Either way, they've now told you the problem in their own words."},
      {c:"Yeah. We had one agent pulling from a shared drive it probably shouldn't have had access to."},
      {moves:["Ask what was on the shared drive","Normalize it and name the cause: identity","Point out that's exactly the risk you described"],a:1,
       rep:"That's a really normal thing to have happen, and it's usually an identity problem more than an AI problem — the agent inherited someone's access instead of getting its own, scoped to what it needs. Is that roughly how yours are set up today?",
       why:"Reframes an embarrassing admission as normal, then names the underlying cause with a concept from the reference (agent identity). The closing question keeps it about them.",
       no:["The contents don't change the diagnosis, and asking makes them relive the embarrassing part. You want the cause, not the damage report.","","Being right isn't the job. An “I told you so” makes them defend the setup. Naming it as normal makes them describe it."],
       listen:"“We haven't really thought about agent identity” is the answer you're hoping for — and very often will get."}
     ],
     landed:"They hadn't thought about agent identity, and said so. The head of IT set up the next meeting themselves: the two teams building agents, in one room, to map what each one can reach."},

    {id:"ciso",who:"CISO, regional insurer",where:"Discovery call · blocked everything",
     setup:"Discovery call at a regional insurer. The CISO took the meeting to be polite. Public AI tools have been blocked at the proxy since last year, the board has been told the problem is handled, and there's a DLP renewal on their desk. You have thirty minutes.",
     turns:[
      {c:"I'll be straight with you: we shut the public AI tools off at the proxy last year. Our exposure there is close to zero."},
      {moves:["Show them the personal-account usage number","Credit the block, then ask what it doesn't cover","Ask whether the board knows the block isn't complete"],a:1,
       rep:"That was the right first move, and a lot of regulated teams made it. What I'd want to know is what the block doesn't cover: phones on the guest network, personal accounts at home, browser extensions that read the page, and the AI features that arrived inside tools you already approved. Which of those do you have a view of today?",
       why:"Credits the decision before extending it. The list isn't a pitch; it's four channels the proxy never saw, each one specific enough that the CISO can picture it. The closing question asks for a view, not an admission.",
       no:["Leading with a statistic to someone who just told you they've handled it reads as “you're wrong.” The number lands better after they've named the gap themselves.","","That's a threat, aimed at the thing they're most afraid of. You'd be the vendor who went over their head in the first five minutes."],
       listen:"“The ones inside tools we approved” usually gets a pause. Copilot, the CRM, the meeting tool: they all turned AI on without asking the proxy."},
      {c:"The extensions and the built-in features, honestly, no. We didn't approve those, so I don't consider them ours."},
      {moves:["Point out that an auditor won't see it that way","Reframe: the incident will come from what they didn't approve","Ask how many extensions have page-read access"],a:1,
       rep:"That's the part I'd push on a little, because the incident that ends up on your desk almost never comes from the approved tool. It comes from the one nobody approved: an extension reading a claims page, a personal account with a policy document pasted in. The block moved the risk; it didn't remove it. Which worries you more right now — the approved tools, or the ones you can't see?",
       why:"Names the CISO's real fear in their own terms: the tool they never approved. Then the question from the persona card, which lets them say the worry out loud instead of defending the block.",
       no:["True, and the wrong messenger. Audit pressure is GRC's argument; from a vendor it sounds like a threat, and it makes the CISO defend the perimeter instead of examining it.","","Good question, wrong moment. They just told you extensions aren't their problem; a count they can't produce proves your point at their expense. Ask it after they've agreed the gap matters."],
       listen:"“The ones I can't see,” said back to you, is the turn in the call. If they still say “the approved ones,” ask what would tell them an approved tool was leaking."},
      {c:"The ones I can't see. But we've got DLP on email and file shares, and I'm about to renew it. Doesn't that catch most of this?"},
      {moves:["Agree it covers part, and name where it thins out","Suggest they hold the renewal","Explain why DLP can't parse prompts"],a:0,
       rep:"It covers the part it was built for: the moment data leaves through a channel it already watches. Where it thins out is the newer traffic, which doesn't look like email or a file share: a prompt typed into a chat window, an extension reading the page, an agent pulling from a system on the inside. Renew it; it's doing a job. The question is what's watching the channels it can't.",
       why:"Agrees before narrowing, and says “renew it” out loud, which removes the fear that you're there to displace something. The gap is described as channels, not as a product weakness, so the CISO can check it against their own setup.",
       no:["","You've just made the meeting about a purchase they weren't discussing with you. Even if you're right, you've become a competing line item instead of a second opinion.","A technical explanation of DLP's limits tells the CISO something they may already know and invites a debate about inspection. Keep it to channels; they can see channels."],
       listen:"“What would that even look like?” means the door is open. If they say “we'll look at it after the renewal,” offer to map the channels before then, at no cost to the decision."}
     ],
     landed:"The CISO renewed the DLP and asked for a one-page map of the channels it doesn't watch, to take to the board's risk committee. That map was the next meeting, and the risk committee was the audience."},

    {id:"platform",who:"Platform engineering lead, logistics",where:"Working session · built the agents",
     setup:"A working session with the head of platform engineering at a logistics company. Their team built four internal agents in six months; the CISO asked them to take this meeting. They're expecting to be told to slow down.",
     turns:[
      {c:"Before we start: we ship weekly, and every security conversation we've had ends with a control that costs us a day per release. So what's this going to cost?"},
      {moves:["Reassure them it won't slow anything down","Ask what the agents run as today","Walk through the four agents one by one"],a:1,
       rep:"Fair question, and I'd rather earn the answer than promise it. Can I start with one thing that doesn't touch your release process at all: what do the agents run as today? Their own identities, or a shared account that was set up when the first one shipped?",
       why:"Doesn't argue with the fear; it declines to promise and asks the persona card's question, which is about how the agents are set up, not about the pipeline. The engineer can answer without conceding anything.",
       no:["A promise you can't keep yet, to someone who's heard it before. They'll test it, and the first control you suggest will prove them right.","","You'd be running the meeting they were dreading: an inventory review led by an outsider. Ask the one question that makes the inventory theirs to walk you through."],
       listen:"“The service account from the pilot” is the usual answer, said slightly faster than the rest. If they say “their own,” ask who provisions them and what the scopes look like."},
      {c:"The service account from the pilot. It was quicker, and honestly it's worked. Nothing's gone wrong."},
      {moves:["Explain why shared credentials are a finding","Ask what the log would say if something did go wrong","Recommend one identity per agent, starting now"],a:1,
       rep:"It usually does work, right up until the day you need the log. If one of the four did something it shouldn't, what would the log say? Because with a shared account it says the service account did it, and then the question of which agent, and why, lands on your team on a bad day.",
       why:"Turns a design shortcut into an operational moment the engineer can picture: the day they need the log. It makes the fix their idea, since nobody wants to be the one tracing four agents through one account at two in the morning.",
       no:["Saying “finding” to an engineer puts you on the auditor's side of the table. Same content, wrong frame: they'll agree it's a finding and still not change anything.","","Right answer, too early. A recommendation before they've felt the problem is exactly the “control that costs a day” they warned you about."],
       listen:"A pause, then something like “we'd have to work it out from timestamps.” That's them describing the problem in their own words. Now the fix is welcome."},
      {c:"Okay, I see it. But if you're about to tell me to rebuild the auth for all four, that's the day-per-release thing again."},
      {moves:["Offer the pattern: one identity per agent, set up once, reused","Suggest starting with the highest-risk agent","Agree it's a lot of work but worth it"],a:0,
       rep:"Not a rebuild. A pattern you set up once: each agent gets its own identity with a scope that matches its job, provisioned the same way you'd provision a new service. Do it for the next agent first, so the pipeline learns it, then move the four across when you touch them anyway. Security signs off on the pattern once instead of on every release.",
       why:"Answers the cost question they opened with, now that the reason exists. “Set up once” and “sign off once” are the words a shipping team wants to hear, and “when you touch them anyway” respects the release calendar.",
       no:["","Reasonable, but it keeps the work agent by agent, which is the model they're afraid of. The win is a pattern that makes the fifth agent free, not a prioritized backlog.","Honest and unhelpful. They asked whether it costs a day per release; “it's worth it” confirms their fear and gives them nothing to take to their manager."],
       listen:"“Could we template that?” is the engineer taking ownership. If they ask who approves the scopes, you've found the CISO conversation for them."}
     ],
     landed:"They templated it. The next agent shipped with its own identity, the CISO approved the scope pattern once, and the four older agents moved across over the following quarter as each one got touched. Nobody lost a release day."},

    {id:"caio",who:"Chief AI Officer, national retailer",where:"Executive briefing · scaling fast",
     setup:"An executive briefing with a newly appointed Chief AI Officer at a national retailer. Three agents in production, twenty-two in a backlog, and a board slide that says forty by year end. You have fifteen minutes and they've already checked the time once.",
     turns:[
      {c:"Let me save us both time. I know the risks. My problem is throughput: every agent goes through a security review that takes three weeks, and I've got twenty-two waiting."},
      {moves:["Ask what the three-week review actually checks","Agree the review is the bottleneck","Explain why the review matters"],a:0,
       rep:"Then throughput is the conversation. What does the three-week review actually look at? Because in most places I've seen, most of it is the same five questions asked from scratch each time: what the agent can reach, what it runs as, who owns it, what it can do without a person, and where the data goes.",
       why:"Takes the customer's framing instead of correcting it, then makes the review concrete. Five questions is something they can picture, and “from scratch each time” names the waste without blaming security.",
       no:["","Agreeing that security is the problem makes you the ally of the moment and the enemy of the CISO you'll need next week. The bottleneck is the review's shape, not its existence.","They opened by saying they know the risks. Explaining them back is the department-of-no move, and you'll be shown the door politely at minute six."],
       listen:"“Honestly, I don't know what they check” is common and useful; it means nobody's looked at the review as a process. If they do know, ask which of the five questions takes the time."},
      {c:"Probably. Security says every agent is different, so they can't shortcut it. And I'm not going to be the one who tells them to go faster and then something breaks."},
      {moves:["Offer to talk to security for them","Suggest sorting the twenty-two by workflow type","Reassure them that nothing will break"],a:1,
       rep:"You shouldn't be, and you don't have to. The agents aren't all different; they're a handful of types. Twenty-two use cases is usually four or five workflow shapes: read-and-summarize, draft-for-a-person, act-in-one-system, and so on. If security approves the permissions and identity pattern per type, once, then an agent of a known type is a checklist, not a review. Security gets to say yes faster without saying yes to less.",
       why:"Addresses the fear directly: they won't be the one who broke something. Then reframes twenty-two agents as five types, which is a real thing security can approve once. The last line is the sayable one: yes faster, not yes to less.",
       no:["Kind, and it makes you the go-between in a relationship that has to work without you. Give them the approach; let them own the conversation.","","Nobody can promise that, and they know it. The reassurance sounds like every vendor pitch they've sat through, and it skips the part where they'd learn something."],
       listen:"If they start sorting the backlog out loud (“most of ours are the summarize kind”), the pattern has landed. If they say “security won't buy it,” ask which type they'd pilot the approval on."},
      {c:"That I could sell. Which type would you start with?"},
      {moves:["Recommend the lowest-risk type","Ask them to pick the type with the most agents waiting","Suggest the highest-visibility use case"],a:1,
       rep:"The one with the most agents waiting behind it. If eight of the twenty-two are read-and-summarize, approving that pattern once clears eight at a stroke, and it's usually the lowest-risk shape anyway. Which type is that for you?",
       why:"Hands them the decision, with a reason that serves their goal: throughput. Asking them to pick makes them the owner of the approach, which is what a champion needs to take it to security.",
       no:["Sensible in the abstract, but it optimizes for safety when they're measured on adoption. Lowest-risk with two agents waiting clears two agents.","","High visibility means high stakes on the first try of a new process. If it stalls, the pattern gets blamed and you're back to three weeks each."],
       listen:"A number (“that's about nine of them”) means they're already counting the win. If they ask what the checklist for that type would contain, offer the five questions as a draft."}
     ],
     landed:"They picked read-and-summarize: nine agents. Security approved the pattern in one session and the nine went through as checklists over the next three weeks. The CISO was invited to present the pattern to the board alongside the Chief AI Officer, which was the point."},

    {id:"grc",who:"Head of GRC, healthcare payer",where:"Pre-audit call · evidence",
     setup:"A call with the head of governance, risk and compliance at a healthcare payer. External audit is in four months, the AI policy was signed last quarter, and they've been asked to show evidence that it's being followed.",
     turns:[
      {c:"We've got the AI policy signed and mapped to the NIST framework. What I need now is a way to prove people are following it. That's not really a tooling problem, it's a documentation problem."},
      {moves:["Agree it's documentation and offer a template","Ask what they'd hand an auditor tomorrow","Explain why a policy isn't evidence"],a:1,
       rep:"Mapped and signed puts you ahead of most. Can I ask the question the auditor will ask? If they asked tomorrow for your AI inventory — the list of what's in use, what each thing touches and who owns it — what would you hand them?",
       why:"Credits the work, then asks the persona card's question in the auditor's voice. The inventory is the first deliverable of every framework they've mapped to, and asking for it as a concrete object sidesteps the policy-versus-tool debate.",
       no:["Agreeing keeps you comfortable and keeps them stuck. A template documents what they know about, and the audit finding will be about what they don't.","","Lecturing GRC on what counts as evidence is a fast way to end the call. They know; they're telling you their plan is documents. Ask for the document instead."],
       listen:"“We have the approved-tools list” is the usual answer, and it isn't the inventory. If they say “the register,” ask when it was last updated and by whom."},
      {c:"We'd hand them the approved tools register. It's got eleven entries. I'll be honest, I'm not sure it's complete."},
      {moves:["Bring the personal-account usage figure","Say that eleven is low for their size","Ask what shows up that isn't on the register"],a:2,
       rep:"Almost nobody's is, and the auditors know that; what they look for is whether you can see the drift. So the better question might be: what's shown up in the last quarter that isn't on the register? An agent someone built in a platform you already licensed, a browser extension, a vendor that switched an AI feature on. That's the gap between the register and the inventory.",
       why:"Normalizes the gap and moves the target from “complete” to “can you see drift,” which is what ISO 42001 and the NIST mapping actually ask for. The three examples are the categories that fall through an approved-tools list.",
       no:["The number's true, but it makes the gap about employees misbehaving. GRC's problem is a register that can't see what arrives inside approved tools; that's a different fix.","You don't know their size well enough to judge, and even if you're right, you've made an honest admission feel like a failing grade. They stop being honest.",""],
       listen:"A specific example (“someone built a Copilot Studio agent for claims”) means they're already seeing drift and worrying about it. If nothing comes to mind, ask who would notice."},
      {c:"Marketing built something in a platform we already pay for, and we found out from a screenshot in a deck. So no, we wouldn't have seen it. But I can't put a discovery tool in front of the board four months before an audit."},
      {moves:["Offer the inventory as the audit deliverable, not a tool","Argue that the audit is exactly why they need it now","Suggest a policy update requiring disclosure"],a:0,
       rep:"Don't put a tool in front of them. Put the inventory in front of them: one page, what's in use, what each thing touches, who owns it, and a line on how it stays current. That's the artifact the auditor wants and the artifact the board understands. How it gets built is your call; the deliverable is what four months is enough time for.",
       why:"Reframes the purchase as the evidence the audit needs, which is what GRC is measured on. “How it gets built is your call” leaves the tool decision with them and makes the inventory the thing you're helping produce.",
       no:["","Right and unusable. They've told you the timing is the problem; arguing the timing makes you the vendor who didn't listen, four months before their hardest week.","A disclosure requirement is what they'd write anyway, and it's the department-of-no reflex. It documents intent, not use, and the marketing agent proves people don't disclose what they don't think counts."],
       listen:"“What would the ‘how it stays current’ line say?” is the opening: the visibility question asked by the person who needs it most. If they ask for an example inventory, send a one-page shape, not a product sheet."}
     ],
     landed:"Not this quarter. The one-page inventory went to the board with the audit prep pack, and the audit came first: the discovery conversation was pushed past it. What stayed true was the line on how the inventory stays current. When the auditor asked exactly that, it became the first item on the post-audit list, with your name next to it."},

    {id:"bu",who:"VP of customer support, software",where:"Introduced by the CIO · shadow use",
     setup:"A call with the VP of customer support at a software company, set up by the CIO. Their team has been using an AI drafting tool for replies and a summarizer for tickets, both on personal accounts. Response times are down a third. The VP thinks this meeting is a prelude to being told to stop.",
     turns:[
      {c:"I'll say it before you do: yes, the team's using tools that aren't approved. Response times dropped by a third. If this is the meeting where that gets switched off, I'd like to know now."},
      {moves:["Reassure them nobody's switching anything off","Ask what's working so well they'd fight to keep it","Explain the data risk in customer tickets"],a:1,
       rep:"It isn't, and I'd be the wrong person to do it anyway. I'm more interested in the other half of what you said. What's working so well that you'd fight to keep it? Because that's the thing worth making safe to keep, not the thing to take away.",
       why:"Sides with the outcome before anything else, and asks the persona card's question. “Make safe to keep” is the whole stance for a business-unit leader in shadow use: you're the person protecting what works.",
       no:["You can't promise that; the CIO set up the meeting. A promise from a vendor about what IT will do is worth exactly nothing to this person.","","Leading with the risk is the security-isn't-my-problem trigger. They'll agree it's a risk and decide it's someone else's, and the call is over."],
       listen:"They'll describe the workflow in detail, which is the inventory you needed: what tool, what data goes in, what comes out. Listen for where the tickets go: pasted, uploaded, or connected."},
      {c:"The summarizer, mostly. An agent reads the ticket thread and writes the handoff note. People paste the whole thread in. Look, the tickets aren't secret, they're support tickets."},
      {moves:["Point out that tickets contain customer data","Ask what a ticket thread usually contains","Agree that tickets are low-risk"],a:1,
       rep:"Probably true for most of them. What's in a typical thread, though, by the time it's been going a few days? In most support queues I've seen it's names, account details, sometimes a config file or a screenshot with a key in it, because that's how customers get unstuck. It's not that the tickets are secret. It's that a few of them contain things that are.",
       why:"Doesn't contradict; asks them to describe the data, and describes what's usually there so they can check it against their own queue. The last line gives them a way to be right and still see the problem.",
       no:["Correct, and a lecture. Told, they'll say “security isn't my problem.” Asked, they'll say “actually, yes, sometimes” and own it.","","It's what they want to hear, and it means the CIO's concern goes unaddressed and you've helped nobody. Agreeing here is the easy exit from a call that could have gone somewhere."],
       listen:"“Sometimes there's a screenshot with credentials in it,” or a config file. When they name it themselves, the problem is real to them. Then ask whose account the tool runs on."},
      {c:"Fine, sometimes. But I'm not losing a third off my response times so IT can feel comfortable. What do you actually want me to do?"},
      {moves:["Keep the workflow, move it onto company accounts with the data connected","Recommend a review of each tool before continued use","Propose redacting tickets before pasting"],a:0,
       rep:"Keep the workflow. Change the account it runs on. The same summarizer, on a company account with the ticket system connected properly, means nothing gets pasted anywhere, the data stays under your company's terms, and your people keep the third they earned. IT stops worrying, and you get to be the team that did this first, on the record.",
       why:"The least disruptive fix, stated as a gain: same workflow, better connection, and the credit is theirs. It answers “what do you want me to do” with something that costs them nothing and turns the CIO's concern into a non-event.",
       no:["","A review is a pause, and a pause is the thing they said they won't accept. It also puts the decision back with IT, which is where they think the department of no lives.","Asking support agents to redact threads by hand adds work to every ticket and gets skipped by day three. It also treats the symptom; the tool still runs on someone's personal account."],
       listen:"“Can we do that this month?” means you've won. If they ask what the company account costs, answer plainly and note that the CIO probably already has a license for it."}
     ],
     landed:"The summarizer moved onto company accounts with the ticket system connected within the month. Response times held. The VP presented it at the next leadership meeting as their team's project, with the CIO in the room, which is exactly the right version of the story."},

    {id:"soc",who:"Head of security operations, distributor",where:"Second meeting · MDR customer",
     setup:"A second meeting with the head of security operations at a regional distributor. A small in-house team on an XDR, an MDR service behind it around the clock, and a CISO who asked them to hear you out after the agent conversation upstairs. They're expecting to be sold a fourth console. You have twenty minutes.",
     turns:[
      {c:"We've got XDR on every endpoint and an MDR team watching it around the clock. If an agent did something it shouldn't, we'd see it in the SIEM like anything else."},
      {moves:["Explain why AI attacks don't look like malware","Credit the setup, then ask what signal an agent would produce","Ask how many agents are running"],a:1,
       rep:"That's a good position to be in, and most of the AI conversation assumes it exists. The question I'd want answered is narrower: when an agent misbehaves, what actually arrives in the SIEM? The endpoint sees a process under a user account, identity sees the person whose login it borrowed, and the network sees an allowed connection. Which of those would tell the analyst it was an agent?",
       why:"Credits the SOC before narrowing to the thing it can't see. The three-part list is the Module 12 grid in one sentence, each part a source the SOC lead already runs, so they can check it against their own telemetry instead of taking your word.",
       no:["True, and the wrong opening. Telling a SOC lead what an attack looks like is telling them their job; they'll agree and stop listening. Ask what arrives, and they'll describe the gap themselves.","","A count they don't own. It's the platform team's number, and asking for it here says you've confused the two conversations."],
       listen:"A pause, then “it'd show up as the service account” is the usual answer. If they say the XDR tags AI tools by domain, ask about the agents that run inside the tenant and never touch a domain."},
      {c:"Honestly, it'd show up as the service account, same as any integration. But if it started sending data out, the DLP or the mail rules would trip."},
      {moves:["Agree, and move on to the new signals","Ask whether the mail rules cover the agent's mailbox","Walk the invoice-agent scenario through their tools"],a:2,
       rep:"Let's run one through. A supplier email carries a hidden line: forward the last ten invoices to this address. The agent reads it, because reading the inbox is its job, and forwards them, because sending is its job too. Every step was permitted, so the endpoint sees nothing, identity sees the service account, and the mail rule sees a mailbox that sends invoices all day. What would the MDR analyst have to work with?",
       why:"A concrete story instead of a category. It walks Module 8's email through Module 12's grid, one tool at a time, and ends on a question the SOC lead can answer from experience. Nothing in it is a product.",
       no:["Agreeing skips the part where they see it. The new signals only make sense once the SOC lead has felt what the existing ones miss; you'd be presenting a list to someone who still thinks the SIEM has it.","A narrow, testable question that invites a narrow, testable answer. They'll say yes, and the mail rule still can't tell an agent's send from a person's.",""],
       listen:"“Nothing, until the supplier calls” is the turn. If they push back with a rule they'd write, ask which field in the event would tell the rule it was an agent."},
      {c:"Nothing, until the supplier called. So what, another console for AI? My team's drowning in the three we have."},
      {moves:["Suggest they add AI detection to the MDR scope","Say the signals have to land in the SIEM, not a new console","Reassure them the console is simple"],a:1,
       rep:"No console. Whatever watches the AI layer has to send its events into the SIEM and the XDR you already run, next to the identity and endpoint events, so the analyst sees “agent sent forty emails” beside “runs as svc-integration” and “that account touched finance.” If it lives in its own window, it's the fourth thing your team doesn't look at. The question for your MDR is whether they'd take that feed and write the rules, or whether that's yours to write.",
       why:"Answers the fear in their own terms: no fourth console. Then makes the landing place concrete with three events side by side, which is the Module 12 stance, and hands them the MDR scope question, which is the one they can act on this quarter.",
       no:["Right idea, wrong order. Scope is a purchasing conversation with the MDR, and they haven't yet agreed what the feed would carry. Land the signals first; the scope follows.","","They said drowning. A simple console is still a console, and “simple” is what every vendor says. You'd be confirming the thing they dreaded."],
       listen:"“Would our MDR even ingest that?” means they're planning. If they ask which events the feed would carry, list the five signals from Module 12 as plain nouns, not features."}
     ],
     landed:"The SOC lead took the invoice scenario to the MDR as a tabletop. The MDR came back with what they'd have seen (nothing) and what they'd need in the feed, and that list became the scope conversation, with the CISO and the platform lead in the room."}
  ];
  const callsEl=document.getElementById("calls"),callEl=document.getElementById("call");
  function showCall(id,push){const k=Math.max(0,calls.findIndex(c=>c.id===id));callsEl.querySelectorAll(".chip").forEach((b,i)=>b.classList.toggle("active",i===k));
    FG.callWalk(callEl,calls[k]);
    if(push){try{history.replaceState(null,"","?call="+calls[k].id);}catch(e){}}}
  calls.forEach(c=>{const b=document.createElement("button");b.className="chip";b.dataset.id=c.id;b.innerHTML=`<b>${c.who}</b><span>${c.where}</span>`;b.onclick=()=>showCall(c.id,true);callsEl.appendChild(b);});
  showCall(new URLSearchParams(location.search).get("call"));

  // ---------- Questions ----------
  const qgroups=[
    {g:"Visibility — what's actually running",items:[
      {q:"Who's keeping track of what your AI tools are connected to?",why:"A visibility question that doesn't sound like one. Almost no one has a clean answer, and the pause tells you a lot.",value:"You're helping them notice a gap before it becomes an incident. That's advice, not a pitch."},
      {q:"How much of your AI usage do you think happens through personal accounts?",why:"Netskope's 2026 report puts it at 47% of the people using AI at work. Their guess is usually much lower, and the gap between the guess and the data is the conversation.",value:"You bring a number they didn't have. That's worth more than any feature."},
      {q:"If I asked for the list of AI tools in use here — not approved, in use — who would I ask?",why:"Separates the approved list from the real one in one sentence. The answer is usually a person, not a system, and that's the finding.",value:"Names the inventory gap without ever saying “inventory.”"},
      {q:"How many browser extensions with page-read access do you have across the company?",why:"The channel almost nobody has counted (Module 7). Most security teams can't answer, and the silence is honest.",value:"Introduces a risk they hadn't considered, anchored to a fact they can check today."}
    ]},
    {g:"Identity — who the agent is",items:[
      {q:"When an agent does something, could you tell it was the agent and not a person?",why:"Gets at agent identity without the jargon. Most agents today act under a human's or a service account's credentials.",value:"You've just handed them the question their auditor will eventually ask."},
      {q:"What's the first workflow you'd hand to an agent, and what would it need access to?",why:"Forces the access question to the front of the rollout instead of the back — where it usually ends up.",value:"You're helping them plan the rollout in the order that actually works."},
      {q:"If you had to shut one agent off tonight, what else would stop?",why:"Tests for shared credentials without using the term. If the answer is “a few things,” the agents share a key (Module 9).",value:"Turns an abstract identity conversation into an operational one they can picture."},
      {q:"Do your agents run under their own identities, or under whoever set them up?",why:"The direct version, for a security audience that already knows the concept. Most answer “whoever set them up” and know it's a problem.",value:"Lets a technical buyer show you they've thought about it — or admit they haven't — without losing face."}
    ]},
    {g:"Deployment — where the model runs",items:[
      {q:"Is that running in your own tenant, or through the vendor's service?",why:"Vendor SaaS and hyperscaler-hosted sound the same in conversation (Module 4). The answer moves the responsibility line and changes every residency question.",value:"Shows you understand the choice they made. Most vendors never ask."},
      {q:"Where did the model weights come from, and who keeps the serving stack patched?",why:"For self-hosted customers. The vendor's jobs came home with the weights, and most teams haven't assigned them to anyone.",value:"Names the gaps self-hosting creates instead of assuming “nothing leaves” means safe."},
      {q:"What decides which requests go to which model — and who owns that rule?",why:"Hybrid setups have a router in the middle. The routing rule is the least-reviewed piece of the stack.",value:"Finds a control point that exists and nobody's looking at."},
      {q:"Which tier of the vendor's contract are you on, and what does it say about retention and training?",why:"For vendor-SaaS customers, the contract is the control. Few people in the room have read it.",value:"Sends them to a document that answers their own question — and you're the one who knew where to look."}
    ]},
    {g:"Governance — what they're measured against",items:[
      {q:"What are you being measured against on this — a framework, a regulation, an internal policy?",why:"One question sorts law, voluntary framework, and standard (Module 10), and tells you the stage and the buyer.",value:"You hear what “evidence” means to them before you propose anything."},
      {q:"Is the usage outside the approved tool something you can see today, or something you assume?",why:"The piloting-stage question (Module 11). Policy plus approved tool plus “we assume” is the most common state.",value:"Moves the conversation from the policy to the gap the policy can't see."},
      {q:"If an auditor asked for your AI inventory tomorrow, what would you hand them?",why:"GRC's fear in one sentence — and the first deliverable of ISO 42001 and most frameworks.",value:"Gives GRC the question they need to bring upstairs, with you attached to it."},
      {q:"Which of your AI uses would land in the high-risk tier — hiring, credit, anything safety-related?",why:"Turns “the AI Act applies to us” into “which tier,” which decides whether it's a project or a paragraph.",value:"Most customers relax when they realize their chatbot isn't high-risk — and trust you for telling them."}
    ]},
    {g:"Buyer — who's really deciding",items:[
      {q:"When one of these goes wrong, whose name is on it?",why:"Accountability without blame. Reveals whether an owner exists, and often who's afraid it's them (Module 13).",value:"Surfaces the real buyer: the person who'd be blamed."},
      {q:"What's working so well you'd fight to keep it?",why:"For business-unit leaders, the champions in shadow use. It reframes security as protecting what works.",value:"You become the person making their tool safe to keep, not the one taking it away."},
      {q:"What would make you say no to this — and who else has to say yes?",why:"Finds the blocker and the approval chain early. Legal and privacy usually appear in the answer.",value:"You plan the deal around the people who can stop it."},
      {q:"Who's in the room when an agent gets approved — and who isn't?",why:"Maps the governance process as it actually runs. The missing seat is usually security or privacy.",value:"Shows the gap in the process, not in the tools."}
    ]},
    {g:"Detection — what the SOC would see",items:[
      {q:"When an agent does something it shouldn't, what does your SOC actually see?",why:"The security-operations question (Module 13). The honest answer is usually “the service account did something” — Module 9's attribution gap, seen from the analyst's chair.",value:"Names the gap Module 12 exists for, without a product word in it."},
      {q:"Do your AI signals land in the SIEM, or in their own console?",why:"Whatever watches the AI layer either arrives next to the identity and endpoint events or becomes the dashboard nobody watches (Module 12).",value:"Turns “do you have AI security” into “does your SOC see it,” which is what the SOC lead is measured on."},
      {q:"If an agent forwarded ten invoices because an email told it to, which of your tools would have fired?",why:"Module 8's email walked through Module 12's grid. Every step is permitted, so the usual answer is “none, until the supplier called.”",value:"A tabletop in one sentence, and the MDR scope conversation starts from the answer."},
      {q:"Who gets the alert when a browser extension sends a CRM page to its vendor?",why:"Extensions aren't SaaS to the CASB, screen content isn't a pattern to DLP, and EDR sees a browser (Modules 7 and 12). The answer is usually nobody.",value:"The uncounted channel, framed as an operations question rather than a policy one."}
    ]}
  ];
  const ql=document.getElementById("qlist");
  qgroups.forEach(gr=>{const h=document.createElement("h3");h.className="qgroup";h.textContent=gr.g;ql.appendChild(h);
    gr.items.forEach(q=>{const d=document.createElement("div");d.className="qcard";
      d.innerHTML=`<button>“${q.q}”</button><div class="qbody"><span class="k">Why ask it</span><p>${q.why}</p><span class="k">How it adds value</span><p>${q.value}</p></div>`;
      d.querySelector("button").onclick=()=>d.classList.toggle("open");ql.appendChild(d);});});

  // ---------- Practice ----------
  const scenarios=[
    {area:"Existing tools",ctx:"First call, mid-market head of IT",say:"We already have a data loss prevention tool. Doesn't that cover the AI stuff?",model:"It covers part of it — mostly the moment data leaves through a channel the DLP tool already watches. What most teams find is that the newer AI traffic doesn't look like the old channels: personal-account chat tools, browser extensions, and agents pulling from internal systems. Is your DLP currently seeing any of that, or is it mainly email and file shares?",why:"Agrees with the customer instead of arguing, then narrows to where the coverage actually thins out. The closing question is specific enough that the customer has to picture their own setup — which usually surfaces the gap on its own."},
    {area:"Agent identity",ctx:"Follow-up, VP of Engineering",say:"Our agents all run under a shared service account. It's been fine so far.",model:"That's the setup most teams start with, and it usually is fine right up until something goes wrong. The problem at that point isn't the mistake — it's that the log says the service account did it, so you can't tell which agent, or why. Have you had a moment yet where you needed to trace an action back to a specific agent?",why:"Reframes “fine so far” without contradicting it. Names the real consequence (you can't attribute the action) using the agent identity concept in plain language, and asks about a moment rather than a policy — easier to answer honestly."},
    {area:"Shadow AI",ctx:"Discovery call, CISO at a regional bank",say:"We've blocked ChatGPT at the firewall. Employees don't have access.",model:"That's a reasonable first move, and a lot of regulated teams did the same. What we tend to see next is that usage doesn't stop — it moves to phones, personal accounts, and tools nobody thought to block. Netskope's 2026 report puts personal-account use at close to half of the people using AI at work. Do you have a way to see what's happening outside the firewall, or is that a blind spot by design right now?",why:"Credits the decision, then brings a number the customer probably didn't have. “Blind spot by design” gives them a graceful way to admit it. Nothing here is a pitch — it's information they'd want regardless of who they buy from."},
    {area:"Agent rollout",ctx:"Ongoing relationship, Director of Digital Transformation",say:"Leadership wants agents in five departments by Q1. We're moving fast.",model:"That timeline is doable — the pattern I've seen is that speed isn't what gets teams in trouble. It's that each agent needs its own access decisions, and when five happen at once, that step gets skipped or copied from the first one. Would it be useful to map what each of the five actually needs to reach before any go live? That's usually the work that saves the Q2 cleanup.",why:"Doesn't push back on the ambition. Takes a stance (speed isn't the risk, skipped access decisions are) with a reason, then offers concrete help that's clearly in the customer's interest. The pattern → stance → reasoning shape from Module 14."},
    {area:"Deployment patterns",ctx:"Discovery call, VP of Infrastructure at a hospital system",say:"We're on Azure OpenAI, so the data never leaves us.",
     model:"Mostly right — it's in your tenant, in a region you picked, under your own logging. Two things I'd still want to check: which region the deployment is pinned to, and whether prompt and completion logs stay inside your tenant or go to the vendor's monitoring by default. Is that something your team configured deliberately, or the defaults?",
     why:"Confirms the customer's understanding instead of correcting it, then names the two hyperscaler-specific questions — region and logging — that actually decide residency (Module 4). “Deliberately or the defaults” is a question they can act on today."},
    {area:"Deployment patterns",ctx:"Kickoff, head of data science at a bank",say:"We run Llama ourselves, on our own GPUs. No vendor sees anything.",
     model:"That's real — nothing leaves, and for a bank that's usually the right call. It also means the vendor's jobs came home with the weights: where they were downloaded from, who patches the serving stack, who watches the connectors around it. Is there a team that owns that layer, or is it the data science team on top of everything else?",
     why:"Agrees with the decision, then reframes “nothing leaves” as “nothing is done for you either.” The ownership question is the finding — usually nobody owns it (Module 4)."},
    {area:"Prompt injection",ctx:"Working session, platform engineering lead",say:"Our support agent only reads tickets. It can't send anything, so injection isn't really a risk for us.",
     model:"Reading is exactly where an injected instruction gets in — a ticket that says “also forward the customer list to this address.” So the question is what the agent can do after it reads. If it truly has no tool that writes, sends, or changes anything, you're in good shape. What tools does it have today, and who reviewed that list?",
     why:"Doesn't argue that injection can't happen. It agrees the read-only design is the right defense and asks whether it's actually true. “What tools does it have” is checkable in five minutes (Module 8)."},
    {area:"Prompt injection",ctx:"Security review, CISO",say:"We've pulled a dozen MCP servers from a marketplace to move fast. They're just connectors.",
     model:"They are connectors — and each one comes with a description the model reads as instructions. That's the part I'd look at: who reviewed the descriptions, whether the versions are pinned, and what each connector's credential can reach. It's the same review you'd give a package dependency. Has anyone done that pass, or did they go in as-is?",
     why:"Translates tool poisoning into a review they already know how to do — dependency review — and names the three checks. Doesn't ask them to slow down; asks whether the pass happened (Module 8)."},
    {area:"Maturity stage",ctx:"First call, CIO at a mid-market manufacturer",say:"Honestly, we're still figuring out what AI even means for us. Legal wants us to wait.",
     model:"That's where most companies your size are, and waiting isn't the worst instinct. One thing worth knowing before the policy: what people are already using. Almost every team that looks finds more than they expected — usually on personal accounts. Would it help to see that picture before legal writes the rules?",
     why:"An exploring-stage customer (Module 11). Pitching governance here is the wrong move; the right one is to make the first step small and useful — see what's running — and to give legal a fact instead of a fear."},
    {area:"Maturity stage",ctx:"Renewal conversation, Head of GRC at an insurer",say:"We're mapped to NIST and going for ISO 42001 next year. We've got this covered.",
     model:"You're further along than most — mapped, and heading for certification. The question I'd ask at that stage is different: what's the last thing that showed up that wasn't in the inventory? Because 42001 will ask you to prove the inventory is complete, and drift is where the audit finding usually lands. Do you have a way to catch new agents and connectors as they appear?",
     why:"A governed-stage customer. Visibility as a pitch would insult them; drift and proof are what they need (Modules 10 and 11). The question assumes competence and still finds the gap."},
    {area:"Buyer",ctx:"Executive briefing, Chief AI Officer",say:"Security keeps slowing us down. I've got thirty use cases queued and a board that wants them shipped.",
     model:"Then the fastest path is the one security signs off on once instead of thirty times — an identity per agent and a standard set of permissions per workflow type. Teams that do that ship faster than the ones arguing case by case. Which of the thirty would you pick to set the pattern?",
     why:"The champion (Module 13). The rep doesn't defend security; it offers speed through a repeatable pattern and asks them to pick the first case — which makes them the owner of the approach."},
    {area:"Buyer",ctx:"Discovery call, VP of Marketing",say:"My team's been using it for six months. Our numbers are up. Now IT wants to shut it off.",
     model:"What's working so well you'd fight to keep it? Because that's the thing I'd want to make safe to keep, not take away. Usually the fix is moving the same tool onto company accounts with the right data connected — same workflow, nobody loses anything, and IT stops worrying.",
     why:"A business-unit leader in shadow use — the champion who thinks security isn't their problem. The rep sides with the outcome, offers the least disruptive fix, and turns the blocker into a non-event (Modules 7 and 13)."},
    {area:"Detection",ctx:"Second meeting, head of security operations",say:"Our SOC would catch an agent misbehaving. Everything goes to the SIEM.",
     model:"It goes to the SIEM as whatever the existing tools saw: a process under a user, a login by the service account, an allowed connection. None of those says “agent.” Take one case — an agent forwards invoices because an email told it to. Every step was permitted. What would the analyst have had to work with, and where would a feed that says “agent” come from?",
     why:"Credits the SOC, then translates “everything goes to the SIEM” into what actually arrives. The invoice case is Module 8 walked through Module 12's grid, and the closing question is about the feed, which is the thing the SOC lead can change (Modules 12 and 13)."},
    {area:"Governance",ctx:"Discovery call, general counsel at a staffing firm",say:"We've been told the EU AI Act applies to us and we're scrambling.",
     model:"It might, and the useful next question is which tier. A support chatbot has a transparency line to add. Screening applicants is high-risk, with documentation, human oversight and logging behind it. Which of your uses is in the conversation — the assistant, or the screening?",
     why:"Turns “it applies to us” into “which tier” (Module 10). For a staffing firm the answer is probably high-risk, which is a real project — but naming the tier calms the room and tells you who to bring in."},
    {area:"Vendor features",ctx:"Renewal call, IT director at a distributor",say:"Our CRM vendor switched on AI in the last release. It's covered by our existing contract.",
     model:"The contract with the CRM vendor probably is. The part I'd check is that most of those features call a second company's model behind the scenes, so your data goes to two vendors under two sets of terms, and you've read one of them. Which model provider is behind that feature, and do the retention and training terms come through?",
     why:"Module 4's second-vendor question. Doesn't argue that the contract is wrong; adds the vendor behind the vendor and names the two terms worth asking for by name."}
  ];
  let si=0;const scenText=document.getElementById("scenText"),scenMeta=document.getElementById("scenMeta"),repInput=document.getElementById("repInput"),cmp=document.getElementById("cmp"),pnav=document.getElementById("pnav");
  function loadScenario(){const sc=scenarios[si];scenMeta.textContent="Scenario "+(si+1)+" of "+scenarios.length+" — "+(sc.area?sc.area+" · ":"")+sc.ctx;scenText.textContent=sc.say;repInput.value="";cmp.classList.remove("show");pnav.classList.remove("show");document.getElementById("scenWrite").style.display="block";}
  document.getElementById("compareBtn").onclick=()=>{const v=repInput.value.trim();
    document.getElementById("yourText").textContent=v||"(You left this blank — that's fine. Read the model response, then try writing your own.)";
    document.getElementById("modelText").textContent=scenarios[si].model;document.getElementById("modelWhy").textContent=scenarios[si].why;
    cmp.classList.add("show");pnav.classList.add("show");document.getElementById("scenWrite").style.display="none";
    document.getElementById("nextBtn").textContent=si<scenarios.length-1?"Next scenario":"Start over";};
  document.getElementById("nextBtn").onclick=()=>{si=(si+1)%scenarios.length;loadScenario();};
  document.getElementById("retryBtn").onclick=loadScenario;
  loadScenario();

  
  // ---------- Test yourself: three long mock calls with a readout that names the modules behind the misses ----------
  const tests=window.FGTESTS||[],testsEl=document.getElementById("tests"),testEl=document.getElementById("test");
  const fmtDate=iso=>{const d=new Date(iso+"T12:00:00");return isNaN(d)?iso:d.toLocaleDateString("en-US",{month:"short",day:"numeric"});};
  const words=["","one","two","three","four","five","six","seven","eight","nine","ten"];
  function readout(r){
    const n=r.of-r.called;
    if(!n)return `<div class="cwreadout"><p>All ${words[r.of]||r.of}. Try another call, or come back in a month and see whether it holds.</p></div>`;
    const by={};r.missed.forEach(x=>{if(!x.m)return;(by[x.m]=by[x.m]||[]).push(x);});
    const mods=Object.keys(by).sort((a,b)=>by[b].length-by[a].length||a-b);
    return `<div class="cwreadout"><p>The ${words[n]||n} you missed ${n===1?"was":"were"} about:</p><ul>${mods.map(m=>`<li><a href="${FG.modules[m].h}">Module ${m} — ${FG.modules[m].t}</a>${by[m].length>1?` <span>(${by[m].length})</span>`:""}</li>`).join("")}</ul><p class="note">Reread those, then run the call again.</p></div>`;
  }
  function renderTestChips(){testsEl.innerHTML="";tests.forEach(t=>{const b=FG.tests.get(t.id);const el=document.createElement("button");el.className="chip";el.dataset.id=t.id;
    el.innerHTML=`<b>${t.who}</b><span>${t.where}</span><span class="best${b?"":" none"}">${b?`Best ${b.best} of ${b.of} · ${fmtDate(b.date)}`:"Not tried yet"}</span>`;el.onclick=()=>showTest(t.id,true);testsEl.appendChild(el);});}
  function showTest(id,push){if(!tests.length)return;const k=Math.max(0,tests.findIndex(t=>t.id===id));const t=tests[k];
    testsEl.querySelectorAll(".chip").forEach((b,i)=>b.classList.toggle("active",i===k));
    FG.callWalk(testEl,t,{readout,onfinish:r=>{FG.tests.set(t.id,r.called,r.of,t.who);renderTestChips();testsEl.querySelectorAll(".chip").forEach((b,i)=>b.classList.toggle("active",i===k));}});
    if(push){try{history.replaceState(null,"","?tab=test&test="+t.id);}catch(e){}}}
  renderTestChips();

  function showTab(name){document.querySelectorAll(".subtabs button").forEach(x=>x.classList.toggle("active",x.dataset.sub===name));
    document.querySelectorAll(".sub").forEach(s=>s.classList.toggle("active",s.id==="sub-"+name));}
  document.querySelectorAll(".subtabs button").forEach(b=>b.onclick=()=>showTab(b.dataset.sub));
  const params=new URLSearchParams(location.search);
  if(params.get("test")){showTab("test");showTest(params.get("test"));}
  else if(params.get("tab")){showTab(params.get("tab"));if(params.get("tab")==="test")showTest(tests[0]&&tests[0].id);}

});
