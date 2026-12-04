/* Field Guide — track-4/module-10.html */
document.addEventListener('DOMContentLoaded',function(){

  FG.initModule(10);

  FG.hotspots("#tiers","#hsnote",[
    {t:"Banned",p:"Social scoring, manipulative systems, some biometric surveillance. Prohibited outright since February 2025. Almost no customer is here — and if they think they are, that's a legal conversation, not yours.",q:"The question: is anything you run on the prohibited list? (Almost always no.)"},
    {t:"High-risk",p:"AI used in hiring, credit decisions, education, critical infrastructure, medical devices, law enforcement. This is where the obligations bite: risk management, data governance, documentation, human oversight, logging. A compliance project, with a deadline.",q:"The question: are any of your uses on the high-risk list — hiring, credit, safety?"},
    {t:"Transparency",p:"Chatbots, generated content, deepfakes: it has to say what it is. Light obligations — easy to meet, easy to forget.",q:"The question: does your customer-facing AI say it's AI?"},
    {t:"Minimal",p:"Everything else: the copilots, the summarizers, the internal assistants. No specific AI Act obligations — but GDPR, sector rules, and the company's own policy still apply.",q:"The question: what's the internal policy — because the law mostly leaves this tier to you."}
  ]);

  FG.flipCards("#frameworks",[
    {n:"EU AI Act",g:"columns",h:"The first broad AI law — obligations by risk tier.",s:"law · EU",f:[["What it is","The first broad AI law. Sorts uses into risk tiers; the heaviest obligations land on high-risk uses, phased in from 2025."],["Who cares","Legal, GRC, anyone selling into or operating in the EU."],["Say this","“Which tier are your uses in? That decides whether this is a project or a paragraph.”"]]},
    {n:"GDPR",g:"lock",h:"The data inside any AI system is still personal data.",s:"law · EU",f:[["What it is","Data protection. Governs the personal data inside any AI system — prompts, training sets, outputs — whether or not the AI Act applies."],["Who cares","Privacy and legal. Already in place; AI just gave it new surface area."],["Say this","“Personal data in a prompt is personal data. Where does it go, and for how long?”"]]},
    {n:"DORA",g:"pulse",h:"Operational resilience for EU financial firms, AI vendors included.",s:"law · EU financial services",f:[["What it is","Operational resilience for banks, insurers, and their critical tech providers — including the AI they run and the vendors behind it."],["Who cares","Financial-services risk and GRC, since January 2025."],["Say this","“Your AI vendors are in scope for DORA — are they on the register?”"]]},
    {n:"NIST AI RMF",g:"grid",h:"Govern, map, measure, manage. Voluntary — and asked for.",s:"voluntary framework · US",f:[["What it is","A structure for managing AI risk: govern, map, measure, manage. Voluntary; boards and customers ask for it."],["Who cares","GRC and security leads in the US — anyone asked “what framework are you using?”"],["Say this","“Mapping to NIST usually produces a gap list — what's at the top of yours?”"]]},
    {n:"ISO/IEC 42001",g:"seal",h:"The certifiable standard: an auditor checks the inventory and the evidence.",s:"certifiable standard · global",f:[["What it is","The AI management-system standard, the way 27001 is for security. An auditor checks the inventory, the policies, and the evidence."],["Who cares","GRC, and anyone whose customers want a certificate."],["Say this","“42001 starts with the inventory. Is that a list you have, or the thing the project has to produce?”"]]},
    {n:"US federal and sector rules",g:"docs",h:"No single US AI law — the sector regulators carry it.",s:"law · US",f:[["What it is","HIPAA for health data; the banks' model-risk guidance, now applied to AI; fair-lending rules for credit; the 2025 OMB memos for federal agencies."],["Who cares","Compliance in health, finance, and the public sector — and vendor-risk teams."],["Say this","“Which regulator do you answer to on this? That's usually where the AI rules come from.”"]]},
    {n:"US state laws",g:"list",h:"A patchwork — and where most of your customers actually live.",s:"law · US states",f:[["What it is","Colorado's automated-decision law (rewritten in 2026, in force 2027); New York's cyber rules for financial firms and its inventory law for state agencies' automated decisions; privacy laws in a dozen-plus states."],["Who cares","Legal and GRC — anyone selling into several states."],["Say this","“Which states are you in, and has legal mapped which state rules reach AI?”"]]},
    {n:"OWASP · MITRE ATLAS",g:"shield",h:"Security lists, not governance frameworks.",s:"security references · global",f:[["What it is","OWASP's LLM Top 10 lists weaknesses in AI apps; MITRE ATLAS lists adversary techniques against AI systems. Security teams map to them; auditors don't certify to them."],["Who cares","Security and AppSec teams — Modules 8 and 12."],["Say this","“That's the security list — useful, and separate from what you're being measured against.”"]]}
  ]);

  FG.multiPick("#apply",["EU AI Act","GDPR","DORA","NIST AI RMF","ISO 42001","Sector rules"],[
    {s:"A German bank building an AI assistant for relationship managers.",a:[0,1,2],
     w:"Three laws: the AI Act (EU operations), GDPR (customer data in the prompts), DORA (a financial firm's operational resilience, vendors included). ISO 42001 is likely on the roadmap, but nothing requires it."},
    {s:"A US hospital system piloting a documentation assistant for clinicians. The board asked what framework they're using.",a:[5,3],
     w:"HIPAA for the patient data — a sector rule — and NIST AI RMF because the board asked for a framework. No EU footprint, so no AI Act."},
    {s:"A UK insurer that sells into the EU and wants a certificate to show customers.",a:[0,1,4],
     w:"The AI Act for the EU business, GDPR (and UK GDPR) for the data, and ISO 42001 because they want something an auditor signs. DORA only if they're in scope as an EU financial entity — worth asking."},
    {s:"A US retailer with a customer-service chatbot, and a security team that's “mapping to OWASP.”",a:[5],
     w:"Mostly state privacy rules and the transparency tier — the chatbot has to say it's a bot — so sector rules, loosely. OWASP's LLM top ten is a security list, not a governance framework — same for MITRE ATLAS — so neither is on this menu, on purpose."},
    {s:"A Dutch HR-tech company whose product screens job applicants.",a:[0,1],
     w:"Hiring is on the AI Act's high-risk list — a real compliance project — and applicant data is GDPR. This is the customer for whom the AI Act is not a paragraph."},
    {s:"A US regional bank using a vendor's model to score small-business loans.",a:[5,3],
     w:"Credit decisions fall under the banks' model-risk guidance and fair-lending rules — sector rules — and most US banks map to NIST for the framework. No EU exposure, so no AI Act; if there were, this would be high-risk."}
  ],"Industry and region predict the list. Be roughly right, then ask which one they're actually being measured against.",
  {prompt:"Which frameworks are likely in this conversation? Tap all that apply."});

  FG.quiz(".quiz","Right. A certifiable standard means an audit, and an audit means an inventory and evidence — so the inventory is the place to start.","Not quite. ISO 42001 is a voluntary, certifiable standard — no regulator sets the timeline, and it isn't the AI Act. What it tells you is that an auditor will want an inventory and evidence.");

});
