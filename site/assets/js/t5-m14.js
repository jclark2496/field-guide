/* Field Guide — track-5/module-14.html */
document.addEventListener('DOMContentLoaded',function(){

  FG.initModule(14);

  FG.dial("#tracks",[
    {n:"How AI works",s:"Track 1",
      pattern:"Customers worry about the model — is it accurate, is it safe, whose is it.",
      stance:"The risk is in the plumbing, not the model.",
      reasoning:"Every security question so far has lived in how it's connected — the application, the agent, the connectors, the data — not in what the model is."},
    {n:"What they build",s:"Track 2",
      pattern:"Most agents actually in production are workflow agents. The demos are autonomous.",
      stance:"Where the person sits in the loop matters more than how many agents there are.",
      reasoning:"The risk changes when the person moves later — from approving every action to reviewing after the fact — not when the model changes."},
    {n:"What goes wrong",s:"Track 3",
      pattern:"Most agents today run on a shared service account or a borrowed login.",
      stance:"The first control to add is an identity per agent, before anything else.",
      reasoning:"When an agent does something wrong, the log has to be able to say which one — and with a borrowed badge it names the wrong person."},
    {n:"How they govern",s:"Track 4",
      pattern:"A policy plus an approved tool, and no idea what happens outside it, is the piloting stage.",
      stance:"The useful question is about what they can't see, not about the policy.",
      reasoning:"About half of workplace AI use is outside the approved tool, and that changes what the policy needs to say."}
  ],[
    {k:"pattern",t:"Pattern"},
    {k:"stance",t:"Stance"},
    {k:"reasoning",t:"Reasoning",q:true}
  ],{label:"Track",start:0});

  FG.buildPOV("#pov",[
    {k:"pattern",t:"Pattern — what we're seeing",opts:[
      "most companies your size have a tool per team and IT finding out later",
      "most agent rollouts that scaled started with one narrow workflow",
      "about half of workplace AI use happens on personal accounts, even with an approved tool",
      "most agents today run on a shared service account or a borrowed login",
      "self-hosting moves the risk rather than removing it"]},
    {k:"stance",t:"Stance — your read",opts:[
      "the visibility question needs to come before the rollout, not after",
      "five departments at once is a bigger risk than the technology itself",
      "an approved tool is the start of the conversation, not the end of it",
      "the first control to add is an identity per agent",
      "the shared-responsibility line is worth mapping before the next workload goes live"]},
    {k:"reason",t:"Reasoning — why, briefly",opts:[
      "the risk-control work takes real time per workflow, and it's the thing that gets skipped when the rollout moves fast",
      "blocking moves usage instead of stopping it, and takes the company's visibility with it",
      "when an agent does something wrong, the log has to be able to say which one",
      "the obligation applies whether or not the tool was approved",
      "every step toward control moves something that was the vendor's problem to the customer"]}
  ],{template:p=>{const blank=k=>`<span class="blank">${k}</span>`;return `<span class="lab">Your point of view — read it out loud</span><p>Based on what we're seeing, ${p.pattern||blank("pattern")}. My read is that ${p.stance||blank("stance")} — because ${p.reason||blank("reason")}. Does that match what's going on here, or is your situation different?</p>`;}});

  FG.quiz(".quiz","Right. That one takes a position a customer can agree with or push back on — the others just describe.","Not quite. Look for the one that takes a stance, not the one that states what's true.");

});
