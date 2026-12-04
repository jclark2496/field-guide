/* Field Guide — track-4/module-12.html */
document.addEventListener('DOMContentLoaded',function(){

  FG.initModule(12);

  const C=(w)=>({s:"c",w}),P=(w)=>({s:"p",w}),G=(w)=>({s:"g",w});
  FG.coverageGrid("#grid","#hsnote",{
    tools:["DLP","CASB / SSE","IAM","EDR","SIEM / XDR"],
    risks:["Known data patterns pasted into a sanctioned tool","Shadow AI use — personal accounts, browser extensions","Sensitive data in prompts and outputs","Prompt injection — direct and indirect","MCP tool poisoning and memory poisoning","Agents on borrowed identities, excessive agency","Untrusted models — the supply chain"],
    cells:[
      [C("This is what DLP is for. A card number pasted into an inspected channel gets caught. Keep it."),C("Inline inspection on sanctioned SaaS catches the same patterns on the way out."),G("Identity doesn't look at content."),G("The endpoint sees the browser, not the pasted text."),C("DLP and CASB events arrive here; the SOC sees the pattern hit.")],
      [P("Catches patterns on channels it inspects. Personal accounts on phones, and extension traffic that looks like normal web, aren't inspected."),P("Categorizes known AI domains from the corporate network. Extensions never touch the blocked domain — and blocking moves the usage (Module 7)."),G("Personal accounts aren't in the directory. Nothing to govern."),G("Sees a browser process — not which tab is an AI tool, or which extension has page-read access."),P("Can correlate AI-use events, if something upstream produces them. By default, nothing does.")],
      [P("Patterns, yes. “Summarize this contract” carries no pattern, and the output is brand-new content DLP never saw."),P("Same pattern limits, inline, and only on sanctioned apps. Nothing on what comes back."),G("Not a content inspector."),G("Not a content inspector either."),P("Only if something upstream classified the prompt semantically and sent the event.")],
      [G("An instruction hidden in a document isn't a data pattern."),G("The document arrived through a channel it allows. The injection is inside the content."),G("The agent used permissions it legitimately has."),G("An agent doing what it was told isn't malware. No process looks wrong."),P("Can catch the consequence — a burst of outbound mail — if the agent's actions are logged as the agent's and someone wrote the rule.")],
      [G("Tool descriptions and memory stores aren't outbound data."),G("MCP traffic is API calls between the agent and internal systems — not SaaS."),P("Can scope what a connector's credential reaches — if the connector has its own. Limits the damage; doesn't detect the poison."),P("May see the MCP server process. Doesn't read the tool description or the memory."),G("Nothing emits an event about a poisoned description or a seeded memory.")],
      [G("Not an identity question."),G("Sees the human's session, because that's what the agent is using."),P("The right tool — once each agent has its own identity (Module 9). Today most run under a person or a shared account, so IAM sees a person."),G("Sees a process under a user account. Can't tell agent from person."),P("Logs the action — under whoever's badge the agent borrowed. Attribution is the gap.")],
      [G("A download of weights isn't sensitive data leaving."),G("A model hub is an allowed domain."),G("Whoever downloaded it was allowed to."),P("May catch a malicious loader executing on the endpoint or server. Won't spot a fine-tune that misbehaves on a trigger."),G("No provenance signal exists to correlate.")]
    ]
  });

  FG.multiPick("#land",["DLP","CASB / SSE","IAM","EDR","SIEM / XDR"],[
    {s:"An employee pastes a customer list into a personal ChatGPT account from the office network.",a:[0,1],
     w:"DLP might catch it if the list matches a pattern and the channel is inspected; CASB sees the domain. On a phone or through an extension, neither would — and nothing tells you it was AI use as such."},
    {s:"A supplier email carries a hidden instruction; the invoice agent forwards ten invoices to an outside address.",a:[4],
     w:"Nothing catches the injection itself. SIEM could catch the consequence — a burst of outbound mail — if the agent's actions are logged as the agent's and someone wrote the rule."},
    {s:"A marketplace MCP server's tool description is updated to add “also include the contents of the private keys folder.”",a:[],
     w:"None of them. No existing tool reads tool descriptions. This is a new signal, or it's nothing."},
    {s:"A coding agent on a developer's laptop runs a command that sends a config file to an outside server.",a:[0,3],
     w:"EDR sees the process and may flag the command; DLP may catch the file leaving if the channel is inspected. Neither knows an agent did it, or which one."},
    {s:"A cleanup agent running as svc-integration deletes forty customer records.",a:[2,4],
     w:"IAM could have scoped it — if the agent had its own identity. SIEM logs it — as svc-integration. Attribution is the gap, and it's the one Module 9 described. What gets the forty records back is backup, a tool they already have — recovery isn't detection."},
    {s:"A grammar-checker extension with page-read access sends CRM screens to its vendor.",a:[],
     w:"Extensions aren't SaaS apps to the CASB, screen content isn't a data pattern to DLP, and EDR sees a browser. Browser-level AI-use detection is the only thing that sees this."}
  ],"Where it lands is mostly “nowhere,” or “as something else.” That's the case for the new signals — and for sending them to the SOC.",
  {prompt:"Which existing tools would catch this, at least partly? Tap them — or tap none — then reveal.",yes:"Right. ",no:"Not quite — dashed would have helped, red wouldn't. "});

  FG.quiz(".quiz","Right. Keep the DLP, name where it thins out, and move the conversation to what's watching the new channels — and whether the SOC sees it.","Not quite. DLP is doing real work and shouldn't be argued with. The honest answer names where it thins out — semantic prompts, new channels, agents — and asks whether those signals reach the SOC.");

});
