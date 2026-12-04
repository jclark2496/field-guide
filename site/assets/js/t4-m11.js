/* Field Guide — track-4/module-11.html */
document.addEventListener('DOMContentLoaded',function(){

  FG.initModule(11);

  const pts=document.querySelectorAll("#curve .pt");
  const dial=FG.dial("#stage",[
    {n:"Exploring",s:"Sounds like: “We're figuring out what this means for us.”",
      looks:"A few people trying tools on their own. No policy, or a one-line “be careful.” Leadership curious and nervous in equal measure.",
      worry:"Doing something embarrassing — a leak, a headline — before they understand the tools.",
      need:"A picture of what's already happening, and a first policy that doesn't block everything.",
      q:"“Before the policy — do you know what people are already using? Most teams are surprised.”"},
    {n:"Piloting",s:"Sounds like: “We've rolled out Copilot to a pilot group.”",
      looks:"One sanctioned tool, a policy on paper, a champion who owns it. Everything else is invisible.",
      worry:"Whether the pilot proves anything — and what's happening outside it.",
      need:"Visibility into the usage the pilot doesn't cover. Usually about half of it.",
      q:"“Outside the pilot group — is that something you can see today, or something you assume?”"},
    {n:"Scaling",s:"Sounds like: “We've got a dozen use cases in flight and I'm not sure who owns what.”",
      looks:"Several teams building. Agents and connectors multiplying. The platform team is behind, and knows it.",
      worry:"An incident before the controls exist. This is the widest point of the gap.",
      need:"An inventory, identities for the agents, and a way to say yes faster than the shadow route.",
      q:"“If one of those agents did something wrong tomorrow, could you tell which one — and who set it up?”"},
    {n:"Governed",s:"Sounds like: “We're mapped to the framework; now we're optimizing.”",
      looks:"Inventory, identities, controls, audit. GRC is in the room. Things have names.",
      worry:"What they still can't see, and drift from the controls they wrote down.",
      need:"Proof — evidence the controls hold, and a signal when they stop holding.",
      q:"“What's the last thing that showed up that wasn't in the inventory?”"}
  ],[
    {k:"looks",t:"What it looks like"},
    {k:"worry",t:"What they worry about"},
    {k:"need",t:"What they need"},
    {k:"q",t:"A good question here",q:true}
  ],{label:"Maturity stage",start:0,onchange:i=>pts.forEach(p=>p.classList.toggle("active",+p.dataset.i===i))});
  pts.forEach(p=>{const go=()=>dial.set(+p.dataset.i);p.onclick=go;p.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();go();}};});

  FG.sortIt("#sort",["Exploring","Piloting","Scaling","Governed"],[
    {s:"A couple of the engineers have been trying Cursor. We should probably have a policy.",a:0,w:"“Trying” and “should probably have a policy” — exploring. Ask what's already in use before the policy."},
    {s:"Copilot's live for the finance pilot, and the policy went out last month.",a:1,w:"One sanctioned tool, a policy, a pilot group — piloting. The question is what's outside the group."},
    {s:"Every team has an agent project and my platform team can't keep up with the requests.",a:2,w:"“Every team,” “can't keep up” — scaling, and the widest gap. Inventory and identities first."},
    {s:"We've mapped our controls to ISO 42001 and the auditors were happy.",a:3,w:"Framework, controls, evidence — governed. Talk about drift and proof, not visibility."},
    {s:"Legal told us not to touch it until they've reviewed. So nobody's touching it. Officially.",a:0,w:"No policy beyond “don't,” and usage nobody's looking at — exploring. “Officially” is the tell."},
    {s:"We have an approved tool and a policy, but honestly I couldn't tell you how much happens outside it.",a:1,w:"Approved tool, policy, “couldn't tell you” — piloting. Ask whether outside is something they can see or something they assume."}
  ],"You'll place most customers in the first ten minutes from the verbs alone. The stage tells you which question comes next — and which pitch to leave in the bag.");

  FG.quiz(".quiz","Right. Policy plus approved tool is the piloting tell, and “no idea” is the gap — so the next question is about seeing versus assuming.","Not quite. A policy and an approved tool put them at piloting. The useful question is whether the usage outside it is something they can see or something they assume.");

});
