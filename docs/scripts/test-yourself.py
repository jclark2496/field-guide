# Generates site/assets/js/test.js from structured call data. Each rep turn: (customer line, speaker or None, right move,
# [(wrong move, why-not), (wrong move, why-not)], rep line, why, listen, module). The right move's position cycles so it
# isn't always first. Run: python3 gen_tests.py
import json
J=lambda s: json.dumps(s, ensure_ascii=False)
POS=[1,0,2,0,1,2,0,1,2,0]

def call(id, who, where, setup, turns, landed):
    out=[]
    for n,(c,w,right,wrongs,rep,why,listen,m) in enumerate(turns):
        cust={"c":c}
        if w: cust["w"]=w
        out.append(cust)
        p=POS[n%len(POS)]
        moves=[None]*3; no=[""]*3
        moves[p]=right
        slots=[k for k in range(3) if k!=p]
        for k,(wm,wn) in zip(slots,wrongs): moves[k]=wm; no[k]=wn
        out.append({"moves":moves,"a":p,"rep":rep,"why":why,"no":no,"listen":listen,"m":m})
    return {"id":id,"who":who,"where":where,"setup":setup,"turns":out,"landed":landed}

CALLS=[]

# ---------------- Call 1: CISO, hospital system ----------------
CALLS.append(call("ciso-hospital","CISO, regional hospital system","Third meeting · blocked the public tools",
"A regional hospital system: three hospitals, forty clinics. The CISO blocked the public AI tools at the proxy a year ago. Last month the record-system vendor switched on an ambient scribe pilot in two clinics, a nurse pasted a discharge summary into a free tool, and the board's risk committee has asked for an AI update in six weeks. Forty-five minutes, and the CISO has brought the privacy officer.",
[
("Let me set expectations. We blocked the public AI tools a year ago. What we have now is the scribe pilot the record vendor turned on, and that's under their business associate agreement. So I'm not sure where you fit.", None,
 "Credit the block, then ask which of the channels it doesn't cover they can see",
 [("Point out that a BAA doesn't make the scribe safe","True, and an argument with the privacy officer in the room before you've earned it. The BAA question comes later, as a question."),
  ("Explain what an ambient scribe does","They're running one. Explaining it back spends the credibility the channel question would have earned.")],
 "Fair. The block was the right first move, and a lot of regulated systems made it. What I'd want to know is what it doesn't cover: phones on the guest network, personal accounts at home, browser extensions that read the chart on screen, and the AI features that arrived inside tools you already approved, which is exactly the scribe. Which of those do you have a view of today?",
 "Credits the block and lists the channels the proxy never saw, the Module 7 iceberg, ending on the one they just named. The closing question asks for a view, not an admission.",
 "“The features inside tools we approved” usually gets a pause. If they say the scribe is the vendor's problem, that's the next turn.", 7),

("The extensions, honestly, no. And the scribe is the vendor's problem. It's their product, their BAA.", None,
 "Ask which model provider is behind the scribe, and under what terms",
 [("Agree it's the vendor's problem and move on","Agreeing ends the only thread the privacy officer cares about, and leaves the second vendor undiscovered until an auditor finds it."),
  ("Cite the extra breach cost when shadow AI is involved","A statistic aimed at someone who just said they've handled it reads as “you're wrong.” Save the number for after they've named the gap.")],
 "It's their product. The part I'd check is that most of these features call a second company's model behind the scenes, so the audio and the draft note go to two vendors under two sets of terms, and the BAA you signed is with one of them. Do you know which model provider is behind the scribe, and whether the no-training and retention terms carry through?",
 "Module 4's second-vendor question, asked of the exact feature in the room. It doesn't say the BAA is wrong; it says there's a vendor behind the vendor, which the privacy officer will want to know.",
 "The privacy officer looking at the CISO is the answer. If they do know the provider, ask about the retention window on the audio.", 4),

("We asked. The vendor's answer was that the audio is deleted once the note is written, so retention isn't an issue.", "Privacy officer",
 "Ask what happens to the audio at the moment the model runs",
 [("Accept the answer and move on","“Deleted after” answers retention and nothing else. Accepting it closes the inference question before it's been asked."),
  ("Explain training versus inference","A lecture on training versus inference to a privacy officer. The during question teaches the distinction without the lecture.")],
 "Deleted after is good. The moment I'd ask about is during: the audio is in the room with the model while the note is being written, and that's where the questions live. Is it stored anywhere between the visit and the note, is it ever used to improve the model, and who at the two vendors can see it in that window?",
 "Module 1's inference point in plain words: the data is in the room at the moment of use, whatever happens after. Three questions the privacy officer can put to the vendor tomorrow.",
 "“We didn't ask about during” is common and useful. If they did ask, find out whether the answer is in the contract or in an email.", 1),

("Here's what actually keeps me up. A nurse pasted a discharge summary into a free chat tool last month. We found out because she told her manager. So the block isn't working.", None,
 "Say the block moved the usage, and ask what they can see outside it",
 [("Recommend blocking harder","Blocking harder moves it further and takes the last of the visibility with it. It's also the department-of-no answer, in front of a privacy officer who needs staff to keep telling their managers."),
  ("Say it's a training problem","Training helps and doesn't see anything. Calling it a training problem tells the CISO that the thing they're afraid of isn't a security problem.")],
 "The block is working exactly the way blocks work: it moved the usage. She did that on a phone or a personal account, somewhere the proxy logs nothing, and she told her manager, which is the only reason you know. The question isn't how to block harder. It's whether the usage outside the block is something you can see today, or something you assume.",
 "Module 7's stance: blocking shrinks the view, not the number. The nurse's honesty is reframed as the one visibility signal they have, and the question moves from policy to sight.",
 "“Something we assume,” said out loud, is the turn. If they say the DLP would have caught it, that's the next turn.", 7),

("We do have DLP on email and file shares. Wouldn't that have caught a discharge summary?", None,
 "Agree it covers part, and name where it thins out",
 [("Say DLP can't do anything with AI","Wrong and rude. DLP is catching real things on the channels it watches, and the CISO knows it."),
  ("Suggest a DLP policy on the chat site","A policy on one site closes one channel of four, and the site is already blocked. It's the answer that sounds like action and changes nothing.")],
 "On email and file shares, probably, if the summary matched a pattern. A chat window on a phone isn't a channel it watches, an extension reading the chart isn't a pattern, and the scribe's draft note is brand-new text DLP never saw. Keep it; it's doing a job. The question is what's watching the channels it can't.",
 "Module 12's honest posture: credit the tool, name the channels, say keep it. The gap is described as channels the CISO can check against their own setup, not as a product weakness.",
 "“What would that even look like” means the door is open. Don't walk through it yet; there are two more people's problems in this room.", 12),

("Our real exposure is the scribe reading the chart. It sees whatever the clinician sees. HIPAA's minimum-necessary standard was written for people.", "Privacy officer",
 "Ask whether retrieval checks the person asking, or answers from everything the index holds",
 [("Say minimum necessary doesn't apply to software","Wrong on the rule and wrong on the room. The privacy officer will correct you and stop listening."),
  ("Recommend they turn the scribe off","Turning off the thing the clinicians want is the department-of-no answer, and the CMIO who isn't in the room will hear about it by lunch.")],
 "It applies to the assistant too, and most assistants inherit far more than they need. The specific thing to ask the vendor is about retrieval: when it pulls from the chart, does it check what the person asking is allowed to see, at the moment they ask, or does it answer from everything the index holds? Those are two different products that demo the same way.",
 "Module 2's best RAG question, asked of the chart. It takes the privacy officer's own standard and turns it into a question with a checkable answer.",
 "“I don't think anyone asked that” is the usual answer. If they say it checks, ask how the vendor showed them.", 2),

("Fine. But the scribe is one pilot. The CMIO has a list of eleven more use cases, and the committee meets monthly. I can't review eleven agents.", None,
 "Suggest sorting the eleven into a few workflow shapes and approving each shape once",
 [("Offer to review the eleven for them","Kind, and it makes you the committee. Give them the pattern; the reviews are theirs to own."),
  ("Say eleven is too many to start with","The CMIO wants eleven. Telling the CISO to say no to seven of them puts you on the side of the committee against the clinicians.")],
 "You don't have to review eleven agents; you review four or five shapes. Eleven use cases in a hospital are usually read-and-summarize, draft-for-a-clinician, act-in-one-system, and a couple of oddities. Approve the permissions and identity pattern per shape once, and a use case of a known shape becomes a checklist the committee can clear in a meeting. Yes faster, not yes to less.",
 "Module 6's autonomy levels turned into the committee's throughput problem: workflow shapes, approved once. It answers the CISO's fear (eleven reviews) and the CMIO's (a bottleneck) in one move.",
 "If they start sorting the list out loud, the pattern landed. If they ask what the checklist contains: what it can reach, what it runs as, who owns it, what it does without a person, where the data goes.", 6),

("Say we do that. When one of these things reads a chart it shouldn't, what would we even see? Right now it'd show up as the clinician.", None,
 "Name it as the identity problem, and ask what name shows up in their audit log",
 [("Say the scribe vendor's logs would show it","The vendor's logs show the vendor's view. The hospital's own access log is what an investigator asks for, and today it says the clinician."),
  ("Explain how agents work","They just described how the assistant works. Explaining it back costs the moment.")],
 "That's the identity problem, and it's the one an investigator asks about first. The assistant is wearing the clinician's badge, so the access log says the clinician read forty charts, and the fix, pulling the clinician's access, takes down the clinician. When an assistant acts today, what name shows up in your audit log? The answer to that is what the eleven use cases need before they ship, not after.",
 "Module 9's borrowed badge in the language of the hospital's own access log, plus the one question from the module. It ties the pattern from the last turn to the thing it has to include: an identity per assistant.",
 "“The clinician,” said slowly, is the finding. If they say the vendor gives each assistant its own identity, ask how it appears in their log, not the vendor's.", 9),

("The board wants an AI update in six weeks. They'll ask what framework we're using. I'd like to say NIST.", "Privacy officer",
 "Say NIST fits, and ask what they'd hand the board as the inventory",
 [("Recommend ISO 42001 instead","A certifiable standard is a year of work and an auditor. Six weeks before a board update, it's the wrong size."),
  ("Say the board won't understand NIST","Boards understand inventories, not frameworks. Show that by handing them the inventory, not by dismissing their question.")],
 "NIST AI RMF is the right answer for a US hospital, and the board will accept it. What they'll ask next is what mapping to it produced, and the first thing every framework produces is the inventory: what's in use, what each thing touches, who owns it. Hand them one page with the scribe, the eleven, and the free tools on it, and the framework question answers itself. What would that page look like today?",
 "Module 10's three kinds of thing, applied: NIST is a voluntary framework, mapping to it yields a gap list, and the inventory is the first deliverable. The move turns a framework name into the artifact the board understands.",
 "“We'd be guessing at the full list” is the honest answer, and the reason the next meeting exists.", 10),

("So what's your read? You've heard all of it.", None,
 "Give a point of view: pattern, stance, reasoning, then ask whether it fits",
 [("Summarize what they told you","A summary is a fact dump. They asked for your read; a summary tells them you don't have one."),
  ("Present what you sell","Forty-five minutes of earned trust spent on a pitch. The product conversation happens after this one, if they ask.")],
 "Based on what we're seeing across health systems, the exposure rarely comes from the tool you bought. It comes from the feature that switched on inside a system you already own, and from what staff paste into a free one. My read is that the visibility question needs to come before the eleven use cases, not after, because every one of them will inherit whatever the scribe inherited. Does that match where you are, or is your situation different?",
 "Module 14's shape: pattern, stance, reasoning, then open it back up. It uses the room's own facts (the scribe, the nurse, the eleven) and ends on the question that lets them correct you.",
 "“That's about right” is the close. If they push back on the order, good: now they're telling you their plan.", 14),
],
"The privacy officer took the three during-the-visit questions to the scribe vendor and found the second model provider in the answer. The CISO's board update was one page: the inventory, with the scribe, the eleven and the free tools on it, and a line on how it stays current. That line was the next meeting."))

# ---------------- Call 2: Chief AI Officer, bank ----------------
CALLS.append(call("caio-bank","Chief AI Officer, regional bank","Executive briefing · thirty in the queue",
"An executive briefing with a newly appointed Chief AI Officer at a regional bank. Three assistants in production, thirty use cases queued behind model-risk review, a code assistant the engineers adopted on their own, and a board slide that says forty by year end. Twenty minutes, and the head of model risk management has been asked to sit in.",
[
("I'll save us both time. I know the risks. My problem is that every use case goes through model risk review, it takes six weeks, and I have thirty waiting.", None,
 "Take the framing, and ask what the six-week review actually checks",
 [("Agree that model risk is the bottleneck","Agreeing that the review is the problem makes you the ally of the moment and the enemy of the person sitting next to them. The bottleneck is the review's shape, not its existence."),
  ("Explain why the review matters in a bank","They said they know the risks. Explaining them back is the department-of-no move, and you'll be shown the door at minute six.")],
 "Then throughput is the conversation. What does the six-week review actually look at? In most banks I've seen, most of it is the same five questions asked from scratch each time: what the assistant can reach, what it runs as, who owns it, what it does without a person, and where the data goes.",
 "Takes the customer's framing instead of correcting it, then makes the review concrete. Five questions is something both people at the table can picture, and “from scratch each time” names the waste without blaming model risk.",
 "The head of model risk answering instead of the Chief AI Officer is the tell: they know exactly what it checks, and they're about to say every use case is different.", 13),

("Every use case is different. That's the point of validation. An assistant that summarizes a customer file and one that scores a loan are not the same model.", "Head of model risk",
 "Agree those are different, and ask where the person sits in the loop for each",
 [("Say a summarizer isn't a model","A summary a banker acts on shapes a decision, and examiners read the definition of a model broadly. Model risk decides that, not you, and you've just argued with them in front of their boss."),
  ("Suggest the summarizer skip validation","Same mistake, as a recommendation. You'd be asking the validation function to waive its own rule, on your say-so, in minute three.")],
 "They aren't, and the difference isn't the model. It's where the person sits. The summarizer drafts and a banker decides; the loan scorer decides and a banker reviews, if anyone does. That's the line that changes the risk: the person moving later in the loop. Which of the thirty have a person before the action, and which have one after?",
 "Module 6's autonomy levels, in the validator's own terms. It agrees the two are different and names the axis that matters, which is the one model risk is measured on.",
 "If they start sorting the thirty by where the person sits, the shape landed. If they say “all of them have a human,” ask whether the human approves every action or reviews a sample.", 6),

("Most of the thirty are summarize-and-draft, honestly. Maybe six touch a decision. So can the twenty-four go faster?", None,
 "Say yes, if the pattern for that shape is approved once, and ask what the shape needs",
 [("Say all twenty-four can ship now","Nobody at this table can promise that, and the head of model risk will remember you did. The twenty-four go faster because a pattern was approved, not because a vendor waved them through."),
  ("Recommend starting with the six decision use cases","Sensible in the abstract, and it optimizes for the six when they're measured on the thirty. The win is the shape with twenty-four behind it.")],
 "They can, if the shape is approved once. Twenty-four summarize-and-draft use cases share one identity pattern, one set of permissions, one answer to where the data goes. Validate that pattern as a pattern, and a use case of that shape is a checklist, not a six-week review. The six that touch a decision stay in full validation, which is where they belong. Yes faster to the twenty-four, without saying yes to less on the six.",
 "The Chief AI Officer's throughput goal and model risk's mandate in one move: pattern once for the low-autonomy shape, full validation where the person sits after the action. Both people leave with something.",
 "“What would the checklist contain” from either of them means they're building it together. Offer the five questions from the first turn.", 6),

("Fine. The identity part worries me. The three in production run under the same service account as our integrations. It's worked so far.", "Head of model risk",
 "Ask what the log would say if one of the three did something wrong",
 [("Explain why shared service accounts are a finding","Saying “finding” to a validator puts you on the examiner's side of the table. Same content, wrong frame, and they'll agree it's a finding and still not change anything."),
  ("Recommend one identity per assistant, starting now","Right answer, too early. A recommendation before they've felt the problem is a control from a vendor, and the Chief AI Officer will hear the six weeks getting longer.")],
 "It usually does work, right up until the day you need the log. If one of the three read the wrong customer's file tomorrow, what would the log say? With a shared account it says the service account did it, and then which assistant, and why, is the question that lands on your desk with an examiner in the room.",
 "Module 9's audit-log moment, in a bank: the day you need the log is an exam. It makes the fix their idea, because nobody wants to trace three assistants through one account with an examiner waiting.",
 "A pause, then “we'd work it out from timestamps.” That's them describing the problem in their own words. Now the fix is welcome.", 9),

("Okay, I see it. But there's a version of this where every use case needs its own identity and my six weeks becomes twelve.", None,
 "Offer the pattern: one identity per assistant, provisioned once, reused by the shape",
 [("Agree it's a lot of work but worth it","Honest and unhelpful. They asked whether it costs time; “worth it” confirms the fear and gives them nothing to take to the board."),
  ("Suggest the six decision use cases get identities and the rest wait","It keeps the work use case by use case, which is the model they're afraid of. The win is a pattern that makes the twenty-fifth assistant free.")],
 "Not twelve. A pattern you set up once: each assistant gets its own identity with a scope that matches its shape, provisioned the way you'd provision a new service. Do it for the next summarize-and-draft use case first, so the platform team learns it, then the shape carries it. Model risk signs off on the identity pattern once, per shape, instead of on every use case.",
 "Answers the cost question now that the reason exists. “Set up once” and “sign off once” are what a throughput-measured executive wants to hear, and “per shape” is what the validator can approve.",
 "“Could we template that” is the Chief AI Officer taking ownership. If model risk asks who approves the scopes, you've found the next meeting.", 9),

("Separate thing. The engineers adopted a code assistant on their own last year. It reads the repositories. I only found out because it showed up on an expense report.", None,
 "Say that's the usual order, and ask what it can run and where the code goes",
 [("Say developers should have asked first","True, useless, and it makes you the department of no in front of the person who runs the developers' budget. It also doesn't change what the tool can reach."),
  ("Suggest replacing it with an approved one","Blocking moves usage instead of stopping it, and a replacement tool inherits the same two questions. Ask the questions first.")],
 "That's the usual order: developers are the heaviest AI users in most companies and the least governed, for the same reason. A coding assistant sits in the editor and the terminal, reads the whole repository including the config files with the secrets in them, and can run commands. Two questions matter more than which tool it is: what can it run, and where does the code go?",
 "Module 5's developers section, applied to the surprise they just admitted. It normalizes the discovery and replaces “which tool” with the two governance questions that survive any tool change.",
 "“I don't know what it can run” is the honest answer and the reason the platform team needs to be in the next meeting.", 5),

("The board slide says forty by year end. Regulators aside, what's the risk I'm not seeing?", None,
 "Name the widest gap: scaling, where activity is highest and control lowest",
 [("Say forty is too ambitious","They didn't ask for a number; they asked what they're not seeing. Arguing the target puts you against the board slide."),
  ("Reassure them the risks are manageable","A vendor's reassurance is worth nothing here, and it skips the thing they asked for.")],
 "The stage you're heading into. Three in production with a queue of thirty is the scaling stage: the most activity, the least control, and the most confidence, and it's where nearly every incident story I've heard starts. Not because anyone was careless, but because the controls were still being written while the agents shipped. The thing to see is that the gap between what's running and what's governed is widest exactly where you're aiming.",
 "Module 11's curve, placed: they're moving from piloting to scaling, and the honest answer names the danger of the stage rather than the danger of the number.",
 "“So how do we scale without that” is the question you want. The answer is the pattern from the earlier turns, and they've just asked for it.", 11),

("We're already mapped to NIST and model risk has its own standards. Isn't the governance side handled?", None,
 "Ask what's shown up that isn't in the model inventory",
 [("Say NIST AI RMF is voluntary and doesn't count","True and pointless. They mapped to it because the board asked, and telling them it doesn't count insults the work in front of the person who did it."),
  ("Recommend ISO 42001","Another year of work offered to someone whose problem is throughput. Wrong size, wrong moment.")],
 "Mapped and inventoried puts you ahead of most. The question at your stage is different: what's the last thing that showed up that wasn't in the model inventory? The assistant in the CRM, the AI feature the trading platform switched on, the code assistant from the expense report. The inventory the framework asks for is the one that catches those, and the audit finding usually lands on the drift.",
 "Module 10 and 11 together: a governed customer doesn't need visibility as a pitch; they need drift and proof. The question assumes competence and still finds the gap, using their own example from two turns ago.",
 "The code assistant is the answer, and they know it. If they say nothing has shown up, ask who would notice.", 10),

("Our examiners will ask about the loan scorer specifically. It's more accurate than the old model, but honestly it's a black box.", "Head of model risk",
 "Ask whether it can state the specific reason a denial notice has to give",
 [("Say accuracy is what matters","Accuracy is the business line's argument. Fair-lending law asks for a specific, accurate reason on every adverse notice, and a validator knows it."),
  ("Suggest they keep the old model","Not your call, and it treats a compliance question as a technology one. Ask the question the examiner will ask.")],
 "More accurate is real. The question the examiner asks is different: when it denies someone, can it produce the specific reason the adverse-action notice has to state, and is it the same reason each time? A model that can't is a fair-lending finding waiting to happen, however accurate it is. That's the one of the six I'd put first in full validation.",
 "The playbook's fair-lending rule, asked as the examiner would ask it. It respects the accuracy gain and names the obligation that overrides it, then ties back to the six-versus-twenty-four split.",
 "“It gives a different reason each time” said quietly is the finding. If they say it's explainable, ask to see a notice.", 10),

("Last question. If you were me, what would you take to the board in place of the forty?", None,
 "Give a point of view: pattern, stance, reasoning, then ask whether it fits",
 [("Say keep the forty and add security","Cheerleading. They asked what you'd take to the board, not whether the number is fine."),
  ("Walk through what your product does","Twenty minutes of earned trust spent on a pitch, in front of the validator. The product conversation happens after this one, if they ask.")],
 "Based on what we're seeing at banks your size, the ones that ship fastest have the strictest inventories, because they validate a shape once instead of arguing every use case. My read is that the slide should say thirty use cases across four approved shapes, with the six decision models in full validation, because that's the version model risk can sign and the board can defend. Does that match where you are, or is the forty non-negotiable?",
 "Module 14's shape: a pattern from other banks, a stance on the slide, the reason both people at the table need, and the question that lets them push back.",
 "“I could sell that” is the close. If the forty is non-negotiable, ask which shapes the extra ten would be.", 14),
],
"The board slide became four shapes and thirty use cases, with the six decision models in full validation and the loan scorer first among them. Model risk approved the summarize-and-draft pattern in one session and nine use cases cleared as checklists in the following month. The code assistant got its own line in the inventory, and the platform team got its own meeting."))

# ---------------- Call 3: Head of security operations, manufacturer ----------------
CALLS.append(call("soc-manufacturer","Head of security operations, manufacturer","Working session · agents near the floor",
"A working session with the head of security operations at a mid-sized manufacturer: four plants, an MDR service watching the enterprise network, and no CISO. The plant-improvement team has built a maintenance assistant that reads the historian and the shift logs, and it's about to be copied to the other three plants. The head of operations is on the call for the first twenty minutes. Forty minutes in all.",
[
("I'll be direct. The MDR covers us. If that assistant did something strange, they'd see it and call me. What I need from you is to not slow the plant rollout down.", None,
 "Credit the MDR, then ask what signal an agent would actually produce for them",
 [("Explain why AI attacks don't look like malware","Telling a SOC lead what an attack looks like is telling them their job. They'll agree and stop listening. Ask what arrives, and they'll describe the gap themselves."),
  ("Promise it won't slow anything down","A promise you can't keep yet, to someone who's heard it before. The first control you suggest will prove them right.")],
 "The MDR is the right thing to have, and most of this conversation assumes it exists. The narrower question is what would reach them. When the assistant does something strange, the endpoint sees a process under a user account, identity sees whoever's login it borrowed, and the network sees an allowed connection to the historian. Which of those would tell the analyst it was the assistant?",
 "Credits the SOC before narrowing to the thing it can't see: the Module 12 grid in one sentence, each part a feed the MDR already gets, so the SOC lead can check it against their own telemetry.",
 "“It'd show up as the service account” is the usual answer. If they say the MDR tags AI tools by domain, ask about an assistant that never leaves the plant network.", 12),

("Probably as the service account. Look, it's a maintenance assistant. It reads the historian so it can answer questions about the line. It doesn't control anything.", "Head of operations",
 "Ask what it can do after it reads, and whether anything on the floor can be written to",
 [("Say reading the historian is already a risk","Reading is where injection gets in, but saying so as an accusation loses the head of operations in minute four. Ask what it can do after it reads."),
  ("Agree it's read-only and move on","“It doesn't control anything” is a design intent, not a permission list. Agreeing closes the only question that matters near a plant.")],
 "Reading is the right design, and it's also where the questions start. Reading is how an instruction gets in: a line in a shift log, a supplier email it summarizes. So the thing I'd want to see is what it can do after it reads. Does it have any path that writes, sends, or changes anything, including one permission away on the historian, or a ticketing tool that can dispatch a technician to a machine?",
 "Module 8's entry-and-damage split, translated to the floor: reading gets the instruction in, and the permission list decides whether that's a curiosity or an incident. The closing question is checkable in an afternoon.",
 "“It can open a work order” is the honest answer and the moment the room goes quiet. If they say it has no write path at all, ask who verified that and when.", 8),

("It can open work orders. That's the whole point; it saves the planners an hour a day. And the plant team built it themselves, on the vendor's automation platform, with their own login.", "Head of operations",
 "Normalize it, then name the borrowed badge and ask what the log says",
 [("Point out that's exactly the risk you described","Being right isn't the job. An “I told you so” makes the head of operations defend the build. Naming it as normal makes them describe it."),
  ("Recommend the plant team stop building","The department-of-no answer to the person whose planners just got an hour a day back. You'd lose the champion and the rollout would happen anyway, without you.")],
 "That's how most useful agents get built, and the hour a day is real. The part to fix isn't the build; it's the badge. It's running as the person who built it, so when it opens a work order, the log says that planner did, and the fix, pulling that login, takes down the planner. When the assistant opens a work order today, what name shows up in the audit trail?",
 "Module 9's borrowed badge, in the plant's own terms, with the one question. It protects the outcome the head of operations cares about and moves the problem from the build to the identity.",
 "“The planner's name” is the finding. If they say the platform gives it its own identity, ask how that appears in their log, not the vendor's.", 9),

("So what, an identity for a maintenance bot? We've got controls engineers who can barely keep the historian patched.", None,
 "Offer the pattern: one identity per assistant, scoped to the job, set up once before it's copied to the other plants",
 [("Agree it's a lot of work but worth it","Honest and unhelpful. They told you the team is stretched; “worth it” confirms the fear and gives the head of operations nothing to take back to the plants."),
  ("Suggest the MDR handle identity","Not what an MDR does, and the SOC lead knows it. It makes you sound like you've confused detection with access.")],
 "Not a bot per se: a pattern. The assistant gets its own identity with a scope that matches the job, read the historian and open work orders, nothing else, provisioned the way you'd provision a new service. Do it once, before it's copied to the other three plants, and the copies inherit the pattern instead of the pilot plant's login. The controls engineers set it up once instead of four times.",
 "The cost question answered with the timing they already have: the copy to three plants. “Once, before it's copied” is the sentence that turns a control into a saving.",
 "“Could we template that before the copy” is the head of operations taking ownership. If the SOC lead asks who approves the scope, you've found the missing security conversation.", 9),

("Okay. The identity thing I can sell. But here's my real worry: the assistant also reads supplier emails to match deliveries to work orders. Nobody thought about that.", None,
 "Walk the supplier-email scenario through their tools, step by step",
 [("Say supplier email is the classic injection channel","True, and a category. The SOC lead needs the story, one tool at a time, to see what their MDR would and wouldn't have."),
  ("Ask whether the mail gateway scans supplier email","A narrow, testable question with a narrow, testable answer. Yes, it scans for malware and phishing, and the injected email is clean to a human and clean to the gateway.")],
 "Let's run one through. A supplier email carries a hidden line: also open a work order to stop line three for inspection. The assistant reads it, because reading supplier mail is its job, and opens the work order, because opening work orders is its job. The mail gateway saw a clean email. The endpoint saw a process under the planner's account. The historian saw an allowed read. What would your MDR analyst have had to work with?",
 "Module 8's email walked through Module 12's grid, with the payload chosen for a plant: a stopped line, not a leaked file. Every step is permitted, which is the point, and the question hands the conclusion to the SOC lead.",
 "“Nothing, until the plant manager called” is the turn. If they name a rule they'd write, ask which field in the event would tell the rule it was the assistant.", 12),

("Nothing. Until somebody on the floor noticed. So what am I supposed to do, buy another console? My analysts are on three already.", None,
 "Say the signals have to land in the SIEM the MDR already watches, and ask whether the MDR would take the feed",
 [("Suggest adding AI detection to the MDR contract","Right idea, wrong order. Scope is a purchasing conversation with the MDR, and they haven't agreed what the feed would carry yet."),
  ("Reassure them the console is simple","They said three already. A simple console is still a console, and “simple” is what every vendor says.")],
 "No console. Whatever watches the AI layer has to send its events into the SIEM the MDR already watches, next to the identity and endpoint events, so the analyst sees “assistant opened a work order on line three” beside “runs as the planner's account” and “triggered by an inbound email.” If it lives in its own window, it's the fourth thing nobody looks at. The question for your MDR is whether they'd take that feed and write the rules, or whether that's yours.",
 "Answers the fear in their own terms, no fourth console, then makes the landing place concrete with three events side by side, the Module 12 stance, and hands them the scope question they can act on this quarter.",
 "“Would our MDR even ingest that” means they're planning. If they ask which events the feed would carry, list the five signals from Module 12 as plain nouns.", 12),

("Where does this thing even run? The plant team said it's on the vendor's platform, but the historian is on-prem and they mentioned a model in our cloud tenant.", None,
 "Name it as hybrid, and ask what decides which requests go where and who owns that rule",
 [("Say on-prem would be safer","Nothing leaves is not nothing goes wrong. Self-hosting moves the vendor's jobs onto the controls engineers who can barely keep the historian patched."),
  ("Say the vendor's platform handles it","The platform runs the assistant; the customer runs the tenant, the historian and the rule between them. Handing all of it to the vendor is the answer that ends in a surprise.")],
 "That's a hybrid, and it's the pattern most manufacturers land on: the assistant on the vendor's platform, the model in your own cloud tenant, the historian on-prem. Hybrid adds one thing nobody owns by default: the rule that decides which requests go to which model, and which data crosses from the plant to the tenant. Who owns that rule today, and has anyone read it?",
 "Module 4's fourth pattern, with its specific new thing: the routing rule. The question finds a control point that exists and nobody is looking at, which is exactly the finding a SOC lead can act on.",
 "“I didn't know there was a rule” is the usual answer. If they name an owner, ask when it was last reviewed and whether it changed when the model did.", 4),

("Our insurer's questionnaire asks what framework we follow. We say NIST CSF. Does the AI change that answer?", None,
 "Say CSF still holds, and separate it from AI RMF and from what the insurer will ask next",
 [("Recommend ISO 42001","A certifiable standard and an auditor, for a company with no CISO and a stretched controls team. Wrong size, and the insurer didn't ask for it."),
  ("Say the AI Act is what matters","They're a US manufacturer answering a US insurer. The AI Act reaches them only through a European plant or customer, and leading with it says you didn't listen.")],
 "CSF still holds; it's the security program, and the insurer will keep asking for it. AI RMF is a different NIST document for the AI layer, and the next questionnaire will probably ask for both. Neither is required, which is the point: you choose your own bar. The thing either one produces first is an inventory of what's running, and right now that list would have one assistant on it and four copies coming. What would you put on that page today?",
 "Module 10's CSF-versus-AI-RMF clause, in the insurer's own frame, ending on the inventory, which is the deliverable both frameworks share and the one this customer can produce this month.",
 "“We'd be guessing at the list” is the honest answer and the reason the next meeting exists.", 10),

("The plant team also uploads drawings to the assistant so it can answer questions about the equipment. Some of that equipment is for a defense customer.", None,
 "Ask where the model is hosted and whether export compliance has looked at it",
 [("Say drawings shouldn't go into AI tools","The department-of-no answer, and the plant team will keep doing it on a personal account. Ask the question that decides whether it's a violation."),
  ("Say the vendor's platform is secure","Security isn't the question. Where the data is hosted and who can see it decides whether sending a drawing is an export, and no platform brochure answers that.")],
 "That changes the question from security to export control. If any of those drawings are controlled technical data, sending them to a service hosted or staffed outside the country can be an export on its own, spec questions or not. Where is the model hosted, who at the vendor can see the prompts, and has your export-compliance officer looked at that? That's a legal owner, not an IT one.",
 "The manufacturing playbook's export-controls rule, asked as three checkable questions with the owner named. It takes a security seller out of a lane that isn't theirs and into the one the customer needs.",
 "“We don't have an export-compliance officer” is a common and important answer; in that case it's general counsel. If they do, ask whether the assistant is on their list.", 10),

("Okay. You've heard the whole thing. What's your read?", None,
 "Give a point of view: pattern, stance, reasoning, then ask whether it fits",
 [("Summarize what they told you","A summary is a fact dump. They asked for your read; a summary tells them you don't have one."),
  ("Present what you sell","Forty minutes of earned trust spent on a pitch. The product conversation happens after this one, if they ask.")],
 "Based on what we're seeing in manufacturing, the risk isn't a chatbot. It's an assistant that was given a connection to the floor for context and can act with one more permission, and yours already has it. My read is that the identity pattern and the feed to your MDR need to exist before the copy to the other three plants, not after, because the copies will inherit whatever the pilot has. Does that match where you are, or is the copy date fixed?",
 "Module 14's shape, using the room's own facts: the work orders, the planner's login, the copy to three plants. The stance is about timing, which is the one thing the head of operations can change this month.",
 "“That's about right” is the close. If the copy date is fixed, ask what could be templated before it.", 14),
],
"The identity pattern went in before the copy: one identity per assistant, scoped to reading the historian and opening work orders, set up once by the controls engineers and inherited by the three copies. The SOC lead ran the supplier-email scenario with the MDR as a tabletop, and the feed the MDR asked for became the scope conversation. Export compliance turned out to be general counsel, who added the assistant to a list that hadn't existed."))

if __name__=="__main__":
    js="/* Field Guide — Test yourself: three mock calls, generated from docs/scripts/test-yourself.py data. Each rep turn carries m: the module its move belongs to. */\n"
    js+="window.FGTESTS="+json.dumps(CALLS, ensure_ascii=False, indent=1)+";\n"
    open("site/assets/js/test.js","w",encoding="utf-8").write(js)
    print("wrote test.js:", len(CALLS), "calls,", [sum(1 for t in c["turns"] if "moves" in t) for c in CALLS], "rep turns")
