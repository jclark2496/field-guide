/* Field Guide — track-2/module-6.html */
document.addEventListener('DOMContentLoaded',function(){

  FG.initModule(6);

  FG.stepThrough("#steps",[
    {t:"Observe",p:"A ticket arrives: “charged twice for one order.” The agent reads it, pulls the order number, and looks at the account."},
    {t:"Plan",p:"It decides the steps: confirm the duplicate charge, refund it, tell the customer. Reasonable. Also unverified — a bad plan looks exactly like a good one at this point."},
    {t:"Act",p:"It queries the order system and the payment system, issues the refund, and sends the reply. Three systems, three tools, no clicks."},
    {t:"Check",p:"Did the refund post? Does the balance match? This is the step teams skip, because when it works nobody notices — and the only place the loop can catch itself when it doesn't."},
    {t:"Repeat",p:"Next ticket. Then the next. The loop is what makes an agent useful — and what makes a wrong plan expensive. It runs again."}
  ],{fig:"#loop"});

  const states=document.querySelectorAll("#auto .state");
  FG.dial("#dial",[
    {n:"Copilot",s:"Sounds like: “It drafts the reply. We send it.”",
      can:"Suggest — a draft, a summary, a recommended next step. A person reads it and acts, or doesn't.",
      wrong:"A bad suggestion. Caught, usually, because a person reads every one before anything happens.",
      who:"The person who clicked. Clear, and slow — that's the trade."},
    {n:"Workflow agent",s:"Sounds like: “It handles refunds under $200 and escalates the rest.”",
      can:"Act, inside a path someone wrote down: these steps, these systems, these limits. Exceptions go to a person.",
      wrong:"The right steps on the wrong case — a situation the path didn't anticipate. Contained by the limits, if the limits were set.",
      who:"Whoever wrote the path and set the limits. Findable — if the agent has its own identity (Module 9)."},
    {n:"Autonomous agent",s:"Sounds like: “We gave it the goal and the tools and let it work out the steps.”",
      can:"Decide the path itself — which tools, in what order, when it's done. A person reviews afterwards, if anyone does.",
      wrong:"A plausible plan nobody reviewed, executed at machine speed. The mistake is the plan, and the plan looked fine.",
      who:"Unclear — and that's the finding. Ask who signs off on what it's allowed to touch."}
  ],[
    {k:"can",t:"What it can do"},
    {k:"wrong",t:"What it can get wrong"},
    {k:"who",t:"Who's accountable",q:true}
  ],{label:"Autonomy level",start:0,onchange:i=>states.forEach(s=>s.classList.toggle("active",+s.dataset.i===i))});

  FG.quiz(".quiz","Right. Count tells you nothing. Where the person sits, and what each agent can touch, tells you whether the rollout survives its first bad plan.","Not quite. The number of agents and the model behind them don't change the risk. Where the person sits in the loop, and what each agent can touch, do.");

});
