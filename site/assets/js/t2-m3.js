/* Field Guide — track-2/module-3.html */
document.addEventListener('DOMContentLoaded',function(){

  FG.initModule(3);

  FG.hotspots("#stacks","#hsnote",[
    {t:"Small business",p:"One or two AI features inside software they already pay for — the assistant in the CRM, a writing tool. The application layer plus a slice of data; nothing in between. Owned by whoever signed up — and security is nobody's job in particular; the person who turned the tool on owns it, and the outside IT provider, if there is one, hasn't been asked. Little running, little governed.",q:"The question: which of the tools you already pay for has AI switched on — and who turned it on?"},
    {t:"Mid-market",p:"Five to ten tools, roughly one per team, a few built-in agents, a connector to the shared drive. Three layers have something in them. IT knows about three of the tools; nobody owns the rest. Security is IT's job on the side, often one person — usually the person you're talking to. If there are developers, they adopted a coding assistant before anyone else adopted anything, and it reads the source code. This is where shadow AI shows up and the gap opens.",q:"The question: does anyone have the full list — or is that the thing that's hard to get?"},
    {t:"Enterprise",p:"A real platform: custom agents, several models behind a gateway, MCP servers, dedicated infrastructure. All four layers filled, plus coding agents across every repository. A CISO organization and a committee own security, and the same sprawl sits on top of them. Governance exists on paper; adoption outruns it. The widest gap in absolute terms, because the most is running.",q:"The question: of everything running, how much is in the inventory — and who owns what isn't?"}
  ]);

  FG.sortIt("#size",["Small-business stack","Mid-market stack","Enterprise stack"],[
    {s:"About 40 people. They run everything on HubSpot and Google Workspace. The founder mentioned the CRM ‘has AI now.’",a:0,w:"One or two features inside tools they already pay for, owned by whoever turned them on — the small-business stack. Ask who switched it on."},
    {s:"400 people, Salesforce and Google Workspace, an ops lead who ‘sort of’ owns AI, and support just turned on an agent.",a:1,w:"A tool per team, a built-in agent, an owner in quotation marks — mid-market. The gap is opening; ask for the full list."},
    {s:"12,000 people, a platform team, three models behind a gateway, and a governance committee that meets monthly.",a:2,w:"All four layers and a committee — enterprise. Governance on paper; ask what's in the inventory versus what's running."},
    {s:"About 900 people. Marketing has two AI tools, sales has one, and IT ‘found out about’ the third one last month.",a:1,w:"“Found out about” is the mid-market tell. Visibility gap, one tool per team."},
    {s:"A 25-person agency. One person uses ChatGPT for drafts, and the website chatbot came with the hosting plan.",a:0,w:"Two features, no owner, nothing underneath — small-business stack. Little to govern yet, and nobody governing it."},
    {s:"A regional bank, 6,000 staff, custom agents built by an internal team on models in their own cloud tenant, MCP servers connected to core systems.",a:2,w:"Custom agents, own infrastructure, MCP into core systems — enterprise. The question is who inventoried the connectors."}
  ],"Size predicts the stack often enough to sound like you've seen their environment before. Predict it, then ask a question that assumes it.");

  FG.quiz(".quiz","Right. A tool per team and IT finding out later is the mid-market pattern, and the gap it opens is visibility.","Not quite. Three teams, three tools is the mid-market pattern — and what it tells you is that nobody has the full list yet.");

});
