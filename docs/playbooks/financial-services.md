# Financial services playbook — sources and confidence

Claims on the financial-services playbook (site/assets/js/playbooks.js → `financial-services`) with source and confidence. **High** = primary source, stable. **Medium** = primary source; re-check a date, threshold or adoption list before quoting. **Verify** = judgement or secondary; on-page wording kept qualitative. Drafted by Claude from knowledge through mid-2026; not legal advice.

## What they're usually building and where it runs

| Claim | Source | Confidence |
|---|---|---|
| Contact-center assistants, KYC/claims document review, fraud and AML triage, advisor/underwriter copilots, code assistants | Industry pattern; consistent with bank and insurer disclosures and regulator speeches, 2024–2026 | Medium |
| Tenant-hosted or self-hosted for the most sensitive data; vendor services after third-party risk review | Industry pattern | Verify (qualitative) |
| An LLM used for a decision is a “model” for model-risk purposes | SR 11-7 / OCC Bulletin 2011-12 definition of model (“a quantitative method, system, or approach that applies statistical, economic, financial, or mathematical theories, techniques, and assumptions to process input data into quantitative estimates”); supervisory statements applying MRM to AI | High for the definition; Medium for how examiners apply it to LLMs |

## Where it goes wrong here

| Claim | Source | Confidence |
|---|---|---|
| Record-keeping rules already cover chat/text channels (off-channel communications) | SEC and CFTC off-channel communications enforcement actions, 2022–2024 (Exchange Act Rule 17a-4; Advisers Act Rule 204-2) | High |
| Shared service accounts prevent attribution of agent actions | Follows from Module 9; NYDFS Part 500.7 access privileges and 500.14 monitoring | High |
| Adverse credit decisions need specific, accurate reasons even from complex models | CFPB Circulars 2022-03 and 2023-03 on adverse action notices and AI | High |
| Voice-cloning payment fraud is already routine | FBI IC3 public service announcements on AI-enabled BEC/vishing (2024); FinCEN alert on deepfake fraud schemes (Nov 2024) | Medium |

## What governs it

| Rule | Source | Confidence |
|---|---|---|
| Model risk management (SR 11-7) | Federal Reserve SR 11-7 / OCC Bulletin 2011-12 (Apr 2011); FDIC FIL-22-2017 | High |
| NYDFS Part 500 | 23 NYCRR Part 500, second amendment (Nov 2023): risk assessment §500.9, MFA §500.12, 72-hour incident notice §500.17(a), annual certification §500.17(b); NYDFS Industry Letter on AI-related cybersecurity risks (Oct 16, 2024) | High; Medium for the letter's date |
| GLBA Safeguards Rule | 16 CFR Part 314 (FTC), amended 2021, effective June 2023; Interagency Guidelines for banks (12 CFR Part 30 App. B and equivalents) | High |
| Fair lending (ECOA / Regulation B) | 15 U.S.C. §1691; 12 CFR Part 1002 §1002.9; CFPB Circulars 2022-03, 2023-03 | High |
| NAIC model bulletin | NAIC Model Bulletin on the Use of AI Systems by Insurers (Dec 2023); adopted by a majority of states including CT, NY (via Insurance Circular Letter No. 7, July 2024), and others in the Northeast | Medium (re-check the adoption list; NY used its own circular letter rather than the bulletin verbatim) |
| Colorado insurance AI rule | Colorado SB 21-169; Division of Insurance Regulation 10-1-1 (2023) on governance and testing for life insurers | High |
| EU AI Act | Annex III(5)(b) creditworthiness of natural persons; (5)(c) life and health insurance risk assessment and pricing | High |
| DORA | Regulation (EU) 2022/2554, applying from Jan 17, 2025; ICT third-party risk in Chapter V | High |
| Beyond the US | OSFI Guideline B-13 (technology and cyber risk, 2024) and E-23 (model risk, revised 2025, effective 2027); PIPEDA; Quebec Law 25; UK FCA/PRA (PRA SS1/23 model risk management) | Medium |

## Who's in the room, where they sit

Seats follow Module 13. The CISO's personal certification comes from Part 500.17(b). MRM as the gate is standard bank structure under SR 11-7's three lines of defense. Stage descriptions and the “Governed on paper” preset are judgement. Confidence: High for the roles, Verify for the stage preset.

## Exercise

Items are illustrative. The near-miss item's reporting analysis depends on facts; the page says “can be” a reportable event, which is accurate under §500.17(a)'s materiality standard.


## Verification pass (Sept 7, 2026)

Checked by web search on Sept 7, 2026. Page wording changed only where a fact moved.

- **NAIC model bulletin adoption:** as of mid-2026, 25 states and DC have adopted it; California, Colorado, New York and Texas run their own frameworks. New York's instrument is Insurance Circular Letter No. 7 (July 11, 2024), which does not follow the NAIC bulletin (it borrows one vendor-contract clause from it). The page said “adopted by most Northeast states”; it now says “about half the states, Connecticut among them (New York issued its own circular letter in 2024).” Confidence → High for New York; Medium for the state-by-state list, which keeps changing.
