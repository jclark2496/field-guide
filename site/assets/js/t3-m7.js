/* Field Guide — track-3/module-7.html */
document.addEventListener('DOMContentLoaded',function(){

  FG.initModule(7);

  const pct=v=>v+"%";
  FG.guessReveal("#guess",[
    {q:"What share of enterprise employees say they've entered confidential company data into a public AI assistant?",min:0,max:100,answer:57,fmt:pct,
     w:"More than half. Personal data, product details, customer records, financials — pasted in to “clean up the wording.” Source: TELUS Digital survey of 1,000 US employees at companies of 5,000+, February 2025."},
    {q:"What share of people using AI at work go through a personal account, rather than a company-managed one?",min:0,max:100,answer:47,fmt:pct,
     w:"Close to half — and it was 78% a year earlier, so approved accounts are winning, slowly. A company with an approved tool still has roughly half its users outside anything it can see. This is the number to sit with. Source: Netskope Cloud and Threat Report, January 2026."},
    {q:"How many AI-related data policy violations does the average organization see in a month?",min:0,max:500,step:10,answer:200,al:"200+",
     w:"More than two hundred — 223 at the average organization, over two thousand in the top quarter. Not a handful of incidents; routine behavior at volume. Source: Netskope Cloud and Threat Report, January 2026."},
    {q:"How much more does a breach cost when shadow AI is involved, compared with one that isn't?",min:0,max:1000000,step:10000,answer:670000,fmt:v=>"$"+Math.round(v/1000)+"K",al:"~$670K",
     w:"About $670K on top of the base cost — mostly because nobody can tell which tools were used or where the data went, so the investigation runs longer. Source: IBM Cost of a Data Breach Report, 2025."}
  ],"Four numbers, four low guesses. The gap between what people assume and what's happening is the conversation. Say the source and the year when you use one; they get revised.");

  FG.hotspots("#iceberg","#hsnote",[
    {t:"The approved tool",p:"The tip. The sanctioned tool, the policy, the pilot group — what the company can see, and what they'll describe to you first.",q:"The question: which tool is approved — and what share of the usage do you think it covers?"},
    {t:"Personal accounts",p:"Close to half of workplace AI use. Same employees, same tasks, a personal login on the work laptop or the phone. Logged nowhere the company looks.",q:"The question: is the usage on personal accounts something you can see, or something you assume?"},
    {t:"Browser extensions",p:"Grammar checkers, note-takers, summarizers — each with permission to read every page. They read the CRM, the inbox, the dashboard in real time, and never show up as AI usage because they aren't chat sites.",q:"The question: how many extensions with page-read access are there across the company?"},
    {t:"Pasted confidential data",p:"More than half of enterprise employees say they've done it — personal data, product details, customer records, financials — usually to tidy the wording. It adds up to 200+ policy violations a month at the average organization.",q:"The question: when someone pastes a customer record into a chat box, does anything notice?"},
    {t:"AI inside the approved tools",p:"The vendor switched it on: the assistant in the CRM, the summaries in the ticket queue, the notetaker in the meeting tool, the coding assistant on every developer's laptop. Approved software, unreviewed AI. It isn't on anyone's shadow list because nobody thinks of it as a new tool.",q:"The question: which of the tools you already pay for has AI switched on — and did anyone review what it can see?"}
  ]);

  FG.quiz(".quiz","Right. A block moves the usage and removes the view. The useful question is what they can see outside it.","Not quite. Blocking doesn't shrink the usage — it moves it to phones, personal accounts, and extensions, and takes the company's visibility with it.");

});
