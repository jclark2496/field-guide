/* Field Guide — track-3/module-9.html */
document.addEventListener('DOMContentLoaded',function(){

  FG.initModule(9);

  const states=document.querySelectorAll("#idfig .state");
  FG.dial("#toggle",[
    {n:"Shared service account",s:"Every automation uses svc-integration — plus three people who know the password.",
      log:"“svc-integration deleted 40 records.” The same name on two hundred other jobs. You can't tell which agent — or whether it was an agent at all.",
      reach:"Everything the account was ever granted, which is far more than this agent needs — because adding was easier than scoping.",
      comp:"Every system it touches is exposed at once. Rotating the credential breaks everything else that shares it, so nobody does."},
    {n:"Scoped agent identity",s:"Each agent has its own name, its own credential, and exactly the job's permissions.",
      log:"“invoice-agent, acting for J. Park, read 12 invoices.” Its own name, the person it worked for, and what it did.",
      reach:"The three things the job needs — read invoices, draft replies — and nothing else. No delete. No payments.",
      comp:"One agent's three permissions. Revoke that one credential; nothing else stops."}
  ],[
    {k:"log",t:"What the log says"},
    {k:"reach",t:"What it can reach"},
    {k:"comp",t:"If it's compromised"}
  ],{label:"Agent identity",start:0,onchange:i=>states.forEach(s=>s.classList.toggle("active",+s.dataset.i===i))});

  FG.flipCards("#cards",[
    {n:"Non-human identity",g:"badge",s:"NHI",b:"Any identity that isn't a person: service accounts, API keys, scripts — and now agents, the first kind that decides for itself. They outnumber people in most companies.",say:"“Agents are identities too — they just don't have one yet.”"},
    {n:"Least privilege",g:"key",s:"exactly what the job needs",b:"Each identity gets the permissions its task requires and nothing more. Customers already do this for people; they haven't extended it to agents, because the agents arrived faster than the process.",say:"“Same rule you use for people, applied to the agent.”"},
    {n:"Scoped credentials",g:"door",s:"one key per agent",b:"A credential that belongs to one agent, opens only its doors, and can be revoked without stopping anything else. The opposite of the shared service account.",say:"“If you had to shut one agent off tonight, what else would stop?”"},
    {n:"Audit trail",g:"list",s:"who did what, for whom",b:"A record that names the agent, the person it was acting for, and the action. Without it, the log blames whoever's badge the agent borrowed.",say:"“When an agent acts, what name shows up in the log?”"}
  ]);

  FG.quiz(".quiz","Right. “Fine for years” means nothing has gone wrong that they could see — and the log is why they couldn't see it.","Not quite. The problem isn't the platform or the password. It's that the log can't tell who acted, and the account can reach far more than any one agent needs.");

});
