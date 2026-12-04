/* Field Guide — index.html */
document.addEventListener('DOMContentLoaded',function(){

  const tracks=[
    {n:1,name:"How AI actually works",note:"Start here",mods:[
      {id:1,t:"Models, prompts, and inference",d:"What an LLM is, training vs. inference, why hallucination happens, and the two words you'll hear most.",m:7,core:true,href:"track-1/module-1.html"},
      {id:2,t:"How AI gets connected to a company",d:"RAG, fine-tuning, MCP, agents — and the four-layer picture where every security question lives.",m:8,core:true,href:"track-1/module-2.html"}]},
    {n:2,name:"What customers are building",mods:[
      {id:3,href:"track-2/module-3.html",t:"The AI stack, by customer size",d:"What's running at small, mid-size, and enterprise companies — and the gap that widens as it grows.",m:7,core:true},
      {id:4,href:"track-2/module-4.html",t:"Deployment patterns",d:"Vendor SaaS, hyperscaler-hosted, self-hosted, hybrid — the choice that sets a customer's whole security posture.",m:7,core:true},
      {id:5,href:"track-2/module-5.html",t:"The tools and vendor landscape",d:"Copilots, platform agents, assistants, and coding tools — enough fluency to follow along.",m:8},
      {id:6,href:"track-2/module-6.html",t:"Agentic AI in the real world",d:"What “agentic” means, three levels of autonomy, and where it breaks.",m:8,core:true}]},
    {n:3,name:"What goes wrong",mods:[
      {id:7,href:"track-3/module-7.html",t:"Shadow AI and data exposure",d:"The numbers, why blocking doesn't work, and the channel most customers haven't considered.",m:7,core:true},
      {id:8,href:"track-3/module-8.html",t:"How AI gets attacked",d:"Prompt injection, tool poisoning, untrusted models, excessive agency — and attackers using AI too.",m:8,core:true},
      {id:9,href:"track-3/module-9.html",t:"Agent identity and access",d:"Why agents need their own identity, what goes wrong with borrowed ones, least privilege in plain terms.",m:7,core:true}]},
    {n:4,name:"How customers govern it",mods:[
      {id:10,href:"track-4/module-10.html",t:"The governance landscape",d:"EU AI Act, NIST AI RMF, ISO 42001, sector rules — recognize what a customer is measured against.",m:7},
      {id:11,href:"track-4/module-11.html",t:"The AI governance maturity curve",d:"Place a customer on a four-stage curve in the first ten minutes, and adapt the conversation.",m:7,core:true},
      {id:12,href:"track-4/module-12.html",t:"Where existing security tools fall short",d:"What DLP, CASB, IAM, and SIEM already do for AI — and exactly where each thins out.",m:8,core:true},
      {id:13,href:"track-4/module-13.html",t:"Who the buyer is",d:"CISO, CIO, Chief AI Officer, GRC, privacy, platform teams — what each cares about, who champions, who blocks.",m:7,core:true}]},
    {n:5,name:"Having the conversation",mods:[
      {id:14,href:"track-5/module-14.html",t:"Forming a point of view",d:"Turning what you know into an opinion a customer actually trusts.",m:7,core:true}]}
  ];
  const all=tracks.flatMap(t=>t.mods.map(m=>({...m,track:t.n})));
  const host=document.getElementById("tracks");
  tracks.forEach(t=>{
    const sec=document.createElement("section");sec.className="track";sec.setAttribute("data-track",t.n);
    const total=t.mods.reduce((a,m)=>a+m.m,0);
    sec.innerHTML=`<div class="track-head"><span class="tn">Track ${t.n}</span><h2>${t.name}</h2><span class="tm">${t.mods.length} module${t.mods.length>1?"s":""} · ${total} min</span></div><div class="tiles"></div>`;
    const tiles=sec.querySelector(".tiles");
    t.mods.forEach(m=>{
      const a=document.createElement(m.href?"a":"div");a.className="tile"+(m.core?" core":"")+(m.draft?" draft-tile":"")+(m.href?"":" soon");a.id="tile"+m.id;if(m.href)a.href=m.href;
      a.innerHTML=`<span class="badge">✓</span><span class="n">${m.id}</span><h3>${m.t}</h3><p>${m.d}</p><span class="meta">${m.href?m.m+" min":"Coming soon"}</span>`;
      tiles.appendChild(a);});
    host.appendChild(sec);
  });
  function render(){
    const p=FG.progress.all();let done=0,next=null;
    all.forEach(m=>{const el=document.getElementById("tile"+m.id);el.classList.remove("done","doing");
      if(p[m.id]==="done"){el.classList.add("done");done++;}else if(p[m.id]==="doing")el.classList.add("doing");
      if(next===null&&m.href&&p[m.id]!=="done")next=m;});
    document.getElementById("ringNum").textContent=done+"/"+all.length;
    document.getElementById("ringFill").style.strokeDashoffset=276.5*(1-done/all.length);
    const k=document.getElementById("resumeK"),t=document.getElementById("resumeT"),b=document.getElementById("resumeBtn");
    if(!next){k.textContent="You're caught up";t.textContent="That's all fourteen. The Concepts and Conversations sections are yours to keep coming back to.";b.textContent="Browse concepts";b.href="concepts.html";}
    else{k.textContent=done===0?"Start here":p[next.id]==="doing"?"Pick up where you left off":"Up next";t.textContent=next.t;b.textContent=(p[next.id]==="doing"?"Continue":"Start")+" module "+next.id;b.href=next.href;}
  }
  function renderTests(){const el=document.getElementById("testLine"),r=FG.tests.all(),ids=Object.keys(r);if(!el)return;
    if(!ids.length){el.hidden=true;el.textContent="";return;}
    const fmt=iso=>{const d=new Date(iso+"T12:00:00");return isNaN(d)?iso:d.toLocaleDateString("en-US",{month:"short",day:"numeric"});};
    el.innerHTML=`<a href="conversations.html?tab=test">Test yourself</a>: `+ids.map(id=>`${r[id].label}, best ${r[id].best} of ${r[id].of} (${fmt(r[id].date)})`).join(" · ");el.hidden=false;}
  document.getElementById("resetBtn").onclick=()=>{FG.progress.reset();render();renderTests();};
  renderTests();
  render();

});
