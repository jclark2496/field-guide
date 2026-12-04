# Manufacturing playbook — sources and confidence

Claims on the manufacturing playbook (site/assets/js/playbooks.js → `manufacturing`) with source and confidence. **High** = primary source, stable. **Medium** = primary source; re-check a date or scope before quoting. **Verify** = judgement or secondary; on-page wording kept qualitative. Drafted by Claude from knowledge through mid-2026; not legal advice.

## What they're usually building and where it runs

| Claim | Source | Confidence |
|---|---|---|
| Maintenance/knowledge assistants, vision inspection, supply-chain agents, engineering copilots, automation code assistants | Industry pattern; consistent with industrial-vendor product lines and manufacturing-association surveys, 2024–2026 | Medium |
| Hybrid deployment; open-weight on own hardware for IP; the IT/OT boundary is the structure that matters | Industry pattern; IEC 62443 zone model | Verify for prevalence, High for the boundary concept |

## Where it goes wrong here

| Claim | Source | Confidence |
|---|---|---|
| Uploading export-controlled technical data to a foreign-hosted service can be an export | ITAR 22 CFR 120.50–120.54 (export and deemed export definitions); EAR 15 CFR 734.13–734.15; BIS guidance on cloud storage and encryption carve-out (§734.18) | High (note: the EAR carve-out for end-to-end encrypted data may apply; the page says “can be”) |
| An assistant connected to the historian/MES is one permission from writing to it | Follows from Modules 8 and 9 (excessive agency) | High |
| Prompt injection via supplier email with a payment attached; payment fraud against manufacturers routine | FBI IC3 annual reports on BEC losses (manufacturing among top targeted sectors); Module 8 | Medium |
| Many manufacturers have no CISO | Industry surveys of mid-market manufacturers (e.g. NAM / cybersecurity vendor surveys) | Verify (qualitative wording used) |

## What governs it

| Rule | Source | Confidence |
|---|---|---|
| NIST CSF 2.0 and AI RMF | NIST CSF 2.0 (Feb 2024); NIST AI 100-1 (Jan 2023) | High |
| IEC 62443 | IEC 62443 series (esp. 62443-3-3 system requirements, 62443-2-1 asset-owner program); zones and conduits per 62443-3-2 | High |
| CMMC 2.0 and NIST SP 800-171 | 32 CFR Part 170 final rule (Oct 2024); 48 CFR DFARS rule (Sept 2025) beginning phased inclusion in contracts from Nov 2025; NIST SP 800-171 Rev. 2/3 | Medium (re-check phase dates) |
| Export controls (ITAR and EAR) | As above | High |
| SEC cyber disclosure | SEC final rule (July 2023): Form 8-K Item 1.05 within four business days of a materiality determination; Regulation S-K Item 106 annual disclosure | High |
| EU NIS2 | Directive (EU) 2022/2555; manufacturing sectors in Annex II as important entities; management accountability Art. 20; transposition deadline Oct 17, 2024 | High |
| EU AI Act (machinery) | Annex I referencing the Machinery Regulation (EU) 2023/1230 safety components | High |
| Beyond the US | Canada: provincial critical-infrastructure rules, PIPEDA; UK NIS Regulations 2018 and PSTI product-security regime | Medium |

## Who's in the room, where they sit

Seats follow Module 13. The “no CISO” framing and the Exploring preset are judgement (Verify). OT/controls engineering as the security conversation follows the Module 13 room exercise.

## Exercise

Items are illustrative. The overseas-hosted drawing item says “can be” an export because the EAR's encrypted-cloud carve-out may apply; export compliance decides.


## Verification pass (Sept 7, 2026)

Checked by web search on Sept 7, 2026. Page wording changed only where a fact moved.

- **CMMC phases:** the 48 CFR DFARS rule took effect Nov 10, 2025; Phase 1 (Level 1 and Level 2 self-assessments in new contracts) runs from that date. Phase 2 (third-party Level 2 certification, scheduled Nov 10, 2026) was suspended by DoD on July 13, 2026 pending a 60-day program review, with Phases 3–4 suspended alongside. The page now says self-assessments since November 2025 and the certification phase suspended for review in July 2026. Confidence → High as of the check date; re-check after the review reports.
