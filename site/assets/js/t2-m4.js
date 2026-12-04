/* Field Guide — track-2/module-4.html */
document.addEventListener('DOMContentLoaded',function(){

  FG.initModule(4);

  // Who owns each ledger row at each stop: v = vendor, s = shared, y = you.
  // Rows: model · infrastructure · residency · prompts/logs · access · connectors/agents · usage
  const owns=[
    ["y","y","y","y","y","y","y"],  // Self-hosted
    ["s","s","y","y","y","y","y"],  // Hybrid
    ["v","v","y","y","y","y","y"],  // Hyperscaler-hosted
    ["v","v","v","s","s","y","y"]   // Vendor SaaS
  ];
  const chips=document.querySelectorAll("#ledger .own"),names={v:"Vendor",s:"Shared",y:"You"};

  FG.dial("#dial",[
    {n:"Self-hosted",s:"Sounds like: “Our data science team stood up Llama on a GPU cluster.”",
      control:"Everything. The weights, the hardware, the region, the logs, who can reach it, and whether it's ever updated. Nothing leaves unless you send it.",
      own:"Also everything — including where the weights came from, patching them, the serving stack around them, and a team that can run it. There's no vendor safety layer in front of you.",
      q:"“Where did the weights come from, and who's keeping the serving stack patched?”"},
    {n:"Hybrid",s:"Sounds like: “Regulated work stays on our own models; the rest goes to OpenAI.”",
      control:"Per workload. Sensitive requests go one way, everything else another — you're at two positions on this dial at once.",
      own:"Each workload's pattern, plus the thing that's new: the rule in the router that decides which requests go where, and whether anyone has checked it lately.",
      q:"“What decides which requests go to which model — and who owns that rule?”"},
    {n:"Hyperscaler-hosted",s:"Sounds like: “It's in our Azure tenant.”",
      control:"The account, the region, the network, identity, and the logs — the same controls you already run for everything else in that cloud.",
      own:"Configuring all of that correctly. The cloud runs the model; you run the tenant. Residency and logging are yours to set — and yours if they're wrong.",
      q:"“Which region is it in, and are the prompts and logs staying inside your tenant?”"},
    {n:"Vendor SaaS",s:"Sounds like: “We use Copilot.”",
      control:"Who logs in, what they're allowed to connect, and what the contract says. Not much else.",
      own:"Usage — who's using it, on which account, connected to what. The vendor runs the model and keeps the logs; your retention and training rules live in the contract tier you bought.",
      q:"“Which tier are you on, and what does it say about retention and training?”"}
  ],[
    {k:"control",t:"What you control"},
    {k:"own",t:"What you're responsible for"},
    {k:"q",t:"The question to ask",q:true}
  ],{ends:["More control","More convenience"],label:"Deployment pattern",
    onchange:i=>owns[i].forEach((st,r)=>{chips[r].className="own "+st;chips[r].textContent=names[st];})});

  FG.sortIt("#sort",["Vendor SaaS","Hyperscaler-hosted","Self-hosted","Hybrid"],[
    {s:"We just turned on Copilot in Microsoft 365 for everyone.",a:0,w:"A product name, run by the vendor — vendor SaaS. The questions are about tier, contract, and who's connected what."},
    {s:"It all runs through Bedrock in our AWS account — nothing goes outside.",a:1,w:"The cloud serves the model inside their tenant — hyperscaler-hosted. Ask about region and where the logs land."},
    {s:"Our data science team stood up Llama on a GPU cluster in the data center.",a:2,w:"Open weights on their own hardware — self-hosted. They own provenance, patching, and the serving stack now."},
    {s:"The regulated workloads stay on our own models; everything else goes to OpenAI.",a:3,w:"Two patterns at once with something deciding between them — hybrid. Ask who owns that rule."},
    {s:"We have an enterprise agreement with OpenAI, so it's all covered.",a:0,w:"A contract with the vendor is still vendor SaaS. “Covered” means whatever the tier says — worth reading."},
    {s:"We deployed Mistral in a private VPC so we stop paying per token.",a:2,w:"It's in a cloud building, but they run the model themselves — self-hosted. The tell is who serves the model, not whose data center it is. No per-token bill gives it away."}
  ],"You'll hear one of these four in almost every call. Naming it tells you where the responsibility line sits — and which question comes next.");

  FG.quiz(".quiz","Right. Self-hosting moves the risk; it doesn't remove it. And the connector and agent questions didn't go anywhere.","Not quite. Nothing leaving the building is real — but the vendor's jobs came with it: provenance, patching, serving, access. Different gaps, not fewer.");

});
