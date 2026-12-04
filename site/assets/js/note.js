/* Field Guide — note.html. The author's current opinions, dated and revised in public.
   To change your mind: keep the old line by moving it into `was` (with what changed it), write the new stance, date it. */
document.addEventListener('DOMContentLoaded',function(){

  const OPINIONS=[
    {d:"Sept 2026",t:"The risk is in the plumbing, not the model.",w:"Customers worry about the model. The incidents come from what it's connected to."},
    {d:"Sept 2026",t:"Blocking AI moves the risk. It doesn't remove it.",w:"Usage goes to phones and personal accounts, where nobody can see it."},
    {d:"Sept 2026",t:"Most agents today run as someone else's login.",w:"When one goes wrong, the log can't say which one. Identity is the first fix, not the last."},
    {d:"Sept 2026",t:"A security vendor's lead in AI lasts a press release.",w:"Judge them by curiosity and candor, not by who shipped last week."},
    {d:"Sept 2026",t:"There are no experts yet.",w:"The people worth listening to are the ones who say what they think and change it in public."}
    // Changed your mind? Keep the old one:
    // {d:"Nov 2026",t:"The new stance.",w:"Why.",was:{d:"Sept 2026",t:"The old stance.",why:"What changed it."}}
  ];

  const ol=document.getElementById("ops");
  ol.innerHTML=OPINIONS.map(o=>`<li class="op">${o.was?`<div class="was"><span class="d">${o.was.d}</span><s>${o.was.t}</s>${o.was.why?`<span class="chg">What changed: ${o.was.why}</span>`:""}</div>`:""}<b>${o.t}</b><p>${o.w}</p><span class="d">${o.d}</span></li>`).join("");

});
