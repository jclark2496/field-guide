# Public sector playbook — sources and confidence

Claims on the public-sector playbook (site/assets/js/playbooks.js → `public-sector`) with source and confidence. **High** = primary source, stable. **Medium** = primary source; re-check names, dates or scope before quoting (federal AI policy changed in 2025 and may again). **Verify** = judgement or secondary. Drafted by Claude from knowledge through mid-2026; not legal advice.

## What they're usually building and where it runs

| Claim | Source | Confidence |
|---|---|---|
| Constituent-service assistants, records/FOIA processing, eligibility triage, knowledge assistants, translation | Federal AI use-case inventories (2023–2024), state AI inventories (e.g. NY, CT), NASCIO surveys | Medium |
| Authorization is the procurement gate; unauthorized free tools fill the gap | Follows from FedRAMP policy and state procurement rules; judgement | Verify (qualitative) |

## Where it goes wrong here

| Claim | Source | Confidence |
|---|---|---|
| Prompts and outputs on government systems can be public records subject to disclosure and retention | State public-records statutes (e.g. NY FOIL, Public Officers Law Art. 6; Massachusetts G.L. c. 66); federal FOIA 5 U.S.C. §552 and Federal Records Act; NARA guidance on electronic records | High for the principle; Medium for how each jurisdiction treats AI outputs |
| Automated government decisions raise due-process and non-discrimination questions | Constitutional due process; Title VI; state automated-decision laws (below) | High |
| Free tools bypass authorization and procurement | Follows from the authorization requirement | High |

## What governs it

| Rule | Source | Confidence |
|---|---|---|
| OMB memos | OMB M-24-10 (Mar 2024) rescinded and replaced by M-25-21 “Accelerating Federal Use of AI…” and M-25-22 “Driving Efficient Acquisition of AI…” (Apr 3, 2025): chief AI officers, use-case inventories, minimum practices for “high-impact” AI | Medium (re-check memo numbers and any 2026 revisions) |
| Executive orders | EO 14110 (Oct 2023) revoked by EO 14148 (Jan 2025); EO 14179 (Jan 23, 2025) on AI | Medium |
| FedRAMP | FedRAMP Authorization Act (Dec 2022, in FY23 NDAA); OMB M-24-15 (July 2024); FedRAMP 20x modernization (2025) | Medium |
| State equivalents | StateRAMP, renamed GovRAMP (2025); state-specific requirements vary | Medium |
| NY LOADinG Act | NY State Technology Law §103-e (signed Dec 2024): inventory and impact assessments of automated decision-making tools used by state agencies | Medium |
| Colorado AI Act | SB 24-205, effective date delayed to June 30, 2026 (SB 25B-004) | Medium (re-check for further amendment) |
| Public-records and retention laws | As above; state retention schedules | High |
| CJIS | FBI CJIS Security Policy (current version 5.9.x / 6.0) | High |
| IRS Publication 1075 | Tax Information Security Guidelines for Federal, State and Local Agencies | High |
| HIPAA for health agencies | 45 CFR Parts 160/164 | High |
| EU AI Act | Annex III(5) access to essential public services and benefits; (6) law enforcement; (7) migration; (8) justice; fundamental-rights impact assessment Art. 27 | High |
| Canada | Treasury Board Directive on Automated Decision-Making (2019, amended 2023), Algorithmic Impact Assessment | High |
| UK | Algorithmic Transparency Recording Standard (mandatory for central government from 2024) | Medium |

## Who's in the room, where they sit

Seats follow Module 13. “Chief AI officer the memos require” follows from M-25-21 (federal); many states have appointed equivalents. Stage preset (Piloting) is judgement (Verify).

## Exercise

Items are illustrative; the CJIS item follows the CJIS Security Policy's coverage of criminal-justice information wherever it is processed.


## Verification pass (Sept 7, 2026)

Checked by web search on Sept 7, 2026. Page wording changed only where a fact moved.

- **OMB memos:** M-25-21 and M-25-22 (April 3, 2025) confirmed; annual public AI use-case inventories from 2026; agencies must report minimum practices for high-impact AI by Sept 22, 2026, and stop non-compliant uses. Confidence → High. The page's wording stands.
- **Colorado:** SB 24-205 was enjoined by a federal court on April 27, 2026 (xAI v. Weiser, with DOJ intervening) and repealed and re-enacted by SB 26-189 (signed May 14, 2026, effective Jan 1, 2027) as an automated-decision-making disclosure law that drops the discrimination duty of care, the mandatory impact assessments and the risk-management program; the attorney general has said he won't enforce until rulemaking concludes. The page now says the law “was blocked in court and rewritten in 2026 as a disclosure law that takes effect in 2027.” Confidence → High as of the check date; re-check after rulemaking.
- **GovRAMP:** StateRAMP announced the rebrand on Feb 14, 2025 (legal name unchanged); the page's “state equivalents” wording stands. Confidence → High.
