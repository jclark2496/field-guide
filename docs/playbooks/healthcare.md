# Healthcare playbook — sources and confidence

Every claim on the healthcare playbook (site/assets/js/playbooks.js → `healthcare`) is listed here with its source and a confidence flag. **High** = primary source, stable. **Medium** = primary source but a date, threshold or name should be re-checked before a rep quotes it. **Verify** = secondary or statistical; keep the on-page wording qualitative until checked. Drafted by Claude from knowledge through mid-2026; nothing here is legal advice.

## What they're usually building

| Claim | Source | Confidence |
|---|---|---|
| Ambient documentation, message drafting, chart and prior-auth summarization, coding assistants and contact-center agents are the common first uses | Industry pattern; consistent with AMA and HIMSS surveys of clinician AI use, 2024–2025, and the major EHR vendors' product announcements | Medium |
| Deployment leans hyperscaler-in-tenant or vendor SaaS under a BAA; self-hosting rarer than in banking | Industry pattern, not a measured figure | Verify (qualitative wording used) |
| A vendor that handles PHI is a business associate and needs a BAA | 45 CFR 160.103 (definition of business associate); 45 CFR 164.502(e), 164.504(e) | High |

## Where it goes wrong here

| Claim | Source | Confidence |
|---|---|---|
| Pasting PHI into a personal AI tool is a disclosure outside any BAA | Follows from 45 CFR 164.502(a) (uses and disclosures) and 164.504(e) | High |
| Ambient scribes raise consent, retention and replay questions | Product design of ambient-documentation tools; state two-party consent laws (e.g. Massachusetts, M.G.L. c. 272 §99) | Medium |
| An assistant that reads whatever its user can read cuts against minimum necessary | 45 CFR 164.502(b), 164.514(d) | High |
| Health systems are among the most attacked organizations; help-desk resets are a common entry | HHS OCR breach portal (healthcare consistently the most-breached sector by reported incidents); HHS/CISA advisories on social-engineering of IT help desks (2024); IBM Cost of a Data Breach reports place healthcare as the costliest sector | Verify (on-page wording kept qualitative) |

## What governs it

| Rule | What the page says | Source | Confidence |
|---|---|---|---|
| HIPAA | Privacy and Security Rules, minimum necessary, risk analysis, breach notification, BAAs; OCR enforces | 45 CFR Parts 160 and 164 (Subparts A, C, D, E); Security Rule risk analysis 164.308(a)(1)(ii)(A); breach notification 164.400–414 | High |
| FDA device rules | CDS that informs a clinician who can independently review the basis is carved out; otherwise it can be a device | 21st Century Cures Act §3060, FD&C Act §520(o)(1)(E); FDA guidance “Clinical Decision Support Software” (Sept 2022) | High |
| ONC transparency rule | Certified EHRs must publish “source attributes” for predictive decision-support interventions | ONC HTI-1 final rule (Dec 2023), 45 CFR 170.315(b)(11) “decision support interventions”; compliance from Jan 1, 2025 | Medium (re-check the effective date and any HTI-2/later amendments) |
| Section 1557 | Reasonable efforts to identify and mitigate discrimination risk in patient care decision support tools | HHS OCR final rule (May 2024), 45 CFR 92.210; compliance date May 1, 2025 | Medium (re-check whether the 2025 administration altered enforcement) |
| State privacy and breach laws | NY SHIELD Act and Massachusetts 201 CMR 17.00 reach any holder of residents' data | NY Gen. Bus. Law §899-aa/bb (SHIELD Act, 2019); 201 CMR 17.00 | High |
| EU AI Act and GDPR | Medical-device AI and eligibility/insurance-pricing AI are high-risk; health data is a special category needing a legal basis and an impact assessment | AI Act Annex I (via MDR/IVDR) and Annex III(5); GDPR Art. 9 and Art. 35 | High |
| Beyond the US | PIPEDA and provincial health acts (e.g. Ontario PHIPA); NHS DSPT and clinical-safety standards DCB0129/0160 | Statutes and NHS England guidance | Medium |

## Who's in the room

Seats follow Module 13. Industry titles (CMIO, HIPAA privacy officer, clinical informatics, revenue cycle) are standard health-system roles; the privacy officer is required by 45 CFR 164.530(a). Confidence: High for the roles, Medium for “measured on” lines, which are judgement.

## Where they usually sit

Stage descriptions are judgement, informed by the same surveys as above. The preset (Piloting) reflects that most large systems in 2025–2026 have a governance committee and one or two sanctioned pilots. Confidence: Verify before claiming it as a fact; on the page it is framed as “most of them.”

## Exercise

Each item maps a customer line to the rule above; reasoning follows the sources in the “What governs it” table. The sepsis-model item is illustrative and does not describe any specific product.


## Verification pass (Sept 7, 2026)

Checked by web search on Sept 7, 2026. Page wording changed only where a fact moved.

- **ONC HTI-1 / DSI criterion:** confirmed. Developers had to update certified health IT by Dec 31, 2024; the predictive-DSI criterion and source attributes apply from Jan 1, 2025. Scope is DSIs supplied by the certified developer, not third-party tools; the page now says “the tools the vendor built into them (third-party tools aren't covered).” Confidence → High. HTI-2 was split into separate final rules (late 2024); no change to the DSI criterion found.
- **Section 1557 §92.210:** confirmed in effect with the May 1, 2025 compliance date; no rescission of the decision-support provision found (a related executive order was rescinded in January 2025, not the rule). Confidence → High; re-check enforcement posture yearly.
