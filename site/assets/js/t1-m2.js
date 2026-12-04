/* Field Guide — track-1/module-2.html */
document.addEventListener('DOMContentLoaded',function(){

  FG.initModule(2);
  FG.hotspots("#layers","#hsnote",[
    {t:"Application",p:"Where people meet the AI. The main question is whether they're using it through an account the company can see and has a contract for — or a personal one.",q:"This is the shadow AI question. → Module 7"},
    {t:"Orchestration / agent",p:"The logic that turns a request into steps. When this is an agent, it can decide and act on its own. The question is what it's allowed to decide, and who checks.",q:"This is the agentic question. → Module 6"},
    {t:"Tools & connectors (MCP)",p:"Each connection is a door from the AI into a real system. What can it read? What can it change? Who set it up?",q:"This is the access question. → Module 9"},
    {t:"Data & systems",p:"The company's actual information. Who's supposed to see it, and is that being enforced when an AI is the one asking?",q:"This is the governance question. → Track 4"}
  ],".layer");
  FG.sortIt("#sort",["Application","Orchestration / agent","Tools & connectors","Data & systems"],[
    {s:"Half our people are using it on their phones with personal logins.",a:0,w:"That's about who's using it and through what account — the application layer."},
    {s:"We hooked the assistant up to Jira and the file share last month.",a:2,w:"New connections into real systems — that's tools and MCP. Ask what each one can read and change."},
    {s:"The agent figures out which tickets to escalate and does it on its own.",a:1,w:"Deciding and acting without a person — that's the orchestration and agent layer."},
    {s:"Our concern is whether it can see HR records it shouldn't.",a:3,w:"Who's supposed to see what — that's the data layer, and it's a governance question."},
    {s:"It answers from our policy library — the question is whether it can see the confidential ones.",a:3,w:"That's RAG reaching into documents — a data layer question about what it can retrieve, and whether it checks who's asking."},
    {s:"Somebody in marketing set up the connection to the CRM themselves.",a:2,w:"A connection nobody from security reviewed — tools and connectors."}
  ],"The point isn't the score — it's that you can now hear which layer a customer is talking about, and that tells you which question to ask.");
  FG.quiz(".quiz","Right. Same sentence from the customer, two different security questions underneath it.","Not quite. The mechanism changes the question — access (RAG) versus what went into the model (fine-tuning).");

});
