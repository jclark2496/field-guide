/* Field Guide — track-2/module-5.html */
document.addEventListener('DOMContentLoaded',function(){

  FG.initModule(5);

  FG.hotspots("#landscape","#hsnote",[
    {t:"Microsoft 365 Copilot",p:"The assistant inside Word, Excel, Outlook, and Teams. Sees whatever the person can see across the Microsoft estate.",q:"Governance question: what can the person see that they shouldn't — because now Copilot surfaces it?"},
    {t:"Gemini in Google Workspace",p:"Google's copilot in Docs, Gmail, and Sheets. Same shape: it reads what the user can reach.",q:"Governance question: which shared drives is it drawing from?"},
    {t:"Einstein in Salesforce",p:"Assistive AI inside Salesforce — summaries, drafts, recommendations on CRM records.",q:"Governance question: what customer data is in the prompts, and does the contract cover it?"},
    {t:"Agentforce",p:"Salesforce's platform agents: they act on CRM records and customer conversations, multi-step, without a click per step.",q:"Governance question: what is it allowed to change, and who reviewed that list?"},
    {t:"Copilot Studio agents",p:"Custom agents built on Microsoft 365 and Power Platform — often by business users — connected to whatever they have access to.",q:"Governance question: who's building these, and is anyone keeping a list?"},
    {t:"ServiceNow AI agents",p:"Agents on the IT service desk: resolve tickets, reset access, change records.",q:"Governance question: which of its actions touch identity or access — and are they logged as the agent?"},
    {t:"ChatGPT Enterprise",p:"OpenAI's company-wide assistant: drafting, research, and increasingly custom GPTs and agents built by staff.",q:"Governance question: enterprise accounts or personal ones — and what's connected to the enterprise one?"},
    {t:"Claude",p:"Anthropic's assistant, used company-wide and connected to tools through MCP.",q:"Governance question: which connectors are switched on, and who reviewed them?"},
    {t:"Perplexity",p:"An answer engine that browses the web — and, if connected, internal sources — for research.",q:"Governance question: is internal data connected, and is the account the company's?"},
    {t:"Cursor",p:"An AI code editor: reads the repository, edits across files, runs commands.",q:"Governance question: what can it run, and where does the code go?"},
    {t:"GitHub Copilot",p:"AI in the editor and on GitHub: completions, chat, and an agent that opens pull requests.",q:"Governance question: which repositories — and can the agent merge?"},
    {t:"Claude Code",p:"An agent in the terminal: reads the codebase, runs commands, calls tools, makes changes.",q:"Governance question: whose credentials is it running with, and what can they reach?"},
    {t:"Codex",p:"OpenAI's coding agent: works in the repository, in the cloud or the terminal, and proposes changes.",q:"Governance question: the same as the rest — what can it run, and with whose access?"},
    {t:"Model gateway",p:"A router in front of several models: decides which handles each request. The natural place to enforce policy — if it's configured to.",q:"Governance question: is the gateway enforcing anything, or just forwarding?"},
    {t:"MCP servers",p:"The connectors between agents and systems: file shares, databases, internal apps.",q:"Governance question: who reviewed each connector, and where did it come from?"},
    {t:"Vector database",p:"Where the company's documents live for retrieval — the store behind RAG.",q:"Governance question: does retrieval respect who's allowed to see each document?"},
    {t:"Agent framework",p:"The scaffolding the platform team builds agents on: LangChain, LangGraph, the vendors' agent kits.",q:"Governance question: who owns it, and does it give each agent its own identity?"},
    {t:"Meeting assistants",p:"Notetakers that join every call — the one built into the meeting tool, and standalone recorders people install themselves — and store transcripts and summaries with a third party. The fastest-growing data channel most security teams haven't made a decision about.",q:"Governance question: whose account do the transcripts sit in, and who decided that?"},
    {t:"Automation platforms with AI steps",p:"No-code workflow tools wired to email, forms, and the CRM, with an AI step in the middle. Built by business users, running under one person's login — a classic shadow channel.",q:"Governance question: which workflows have an AI step, and whose login are they running under?"},
    {t:"AI in the security stack",p:"The assistant inside the SIEM, the XDR, the ticket queue. The security team is an AI customer too, and you'll be asked about it directly. Same shape as every other copilot: it sees what the analyst can see, and it's starting to act on its own.",q:"Governance question: what can it act on without an analyst, and is that logged as the assistant?"}
  ],".ltile");

  const map={
    crm:{"Salesforce":"Agentforce and Einstein copilots in the CRM","HubSpot":"HubSpot's Breeze agents in the CRM","Microsoft Dynamics":"Copilot inside Dynamics"},
    suite:{"Microsoft 365":"Microsoft 365 Copilot — and Copilot Studio agents built by business users","Google Workspace":"Gemini in Workspace"},
    itsm:{"ServiceNow":"ServiceNow AI agents on the service desk","Jira Service Management":"Atlassian Rovo on the service desk"},
    cloud:{"Azure":"Azure OpenAI behind any custom apps","AWS":"Amazon Bedrock behind any custom apps","Google Cloud":"Vertex AI behind any custom apps","Mostly on-prem":"possibly a self-hosted open-weight model (Module 4)"},
    dev:{"In-house engineering team":"GitHub Copilot or Cursor — plus Claude Code or Codex that nobody approved"}
  };
  FG.buildPOV("#predict",[
    {k:"crm",t:"CRM",opts:["Salesforce","HubSpot","Microsoft Dynamics","No CRM to speak of"]},
    {k:"suite",t:"Productivity suite",opts:["Microsoft 365","Google Workspace"]},
    {k:"itsm",t:"IT service desk",opts:["ServiceNow","Jira Service Management","Email and a spreadsheet"]},
    {k:"cloud",t:"Cloud",opts:["Azure","AWS","Google Cloud","Mostly on-prem"]},
    {k:"dev",t:"Developers",opts:["In-house engineering team","No developers to speak of"]}
  ],{own:false,template:p=>{
    const lines=Object.keys(map).map(k=>p[k]&&map[k][p[k]]).filter(Boolean);
    const picked=Object.values(p).filter(Boolean).length;
    if(!picked)return `<span class="lab">Likely stack</span><p>Pick a system in each column.</p>`;
    const platforms=lines.length;
    return `<span class="lab">Likely stack</span><ul>${lines.map(l=>`<li>${l}</li>`).join("")}<li>a general-purpose assistant — ChatGPT or Claude — with about half the usage on personal accounts (Module 7)</li></ul><p>${platforms>1?`That's ${platforms} platforms side by side, plus the assistant. The question: who's watching the layer where they connect?`:`One platform so far, plus the assistant. Keep picking — the count is the point.`}</p>`;
  }});

  FG.quiz(".quiz","Right. Vendor follows infrastructure — and two core systems means two agent platforms side by side, which is where the connective-layer question starts.","Not quite. Vendor choice follows the systems already in place, so two core systems usually means a hybrid: Agentforce on the CRM, Copilot everywhere else.");

});
