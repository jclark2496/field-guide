# Independent review — Sept 5, 2026

Reviewer: OpenAI Codex (codex-cli 0.148.0) via the codex:rescue plugin, read-only, fresh thread. Scanners run separately by Claude: Gitleaks (21 commits, no leaks), npm audit (0 vulnerabilities), Semgrep p/javascript + p/security-audit + p/secrets + p/xss (1 warning: js-open-redirect in site/assets/js/access.js:18, confirmed below as finding 1).

Head reviewed: 2394d68. Fixes landed in the commit that adds this file; see docs/handoff.md → Review.

---

# Independent Code, Bug & Security Review

No Critical or High findings were confirmed.

## Medium

1. **Backslash-based open redirect after authentication**  
   **File:** [site/assets/js/access.js:17](site/assets/js/access.js:17)  
   **Failure scenario:** `?next=/%5Cevil.example/path` is accepted, decoded to `/\evil.example/path`, and browsers resolve it to `https://evil.example/path` after the user enters the access code.  
   **Suggested fix:** Resolve `next` with `new URL(next, location.origin)` and require `url.origin === location.origin`; also reject backslashes and optionally allowlist expected paths.

2. **Build-a-POV free text is inserted as HTML**  
   **Files:** [site/assets/site.js:285](site/assets/site.js:285), [site/assets/site.js:286](site/assets/site.js:286), [site/assets/js/t5-m14.js:48](site/assets/js/t5-m14.js:48)  
   **Failure scenario:** Text such as `<img src="https://attacker.example/pixel">` entered into a Module 14 textarea becomes live markup in the preview.  
   **Suggested fix:** Construct the preview with DOM nodes and `textContent`, or HTML-escape every user-controlled value before interpolation. CSP reduces some script execution paths but does not make arbitrary markup insertion safe.

3. **Missing scripts and stylesheets can pass `npm test`**  
   **Files:** [scripts/check.js:31](scripts/check.js:31), [scripts/check.js:45](scripts/check.js:45)  
   **Failure scenario:** A page script or stylesheet is missing; jsdom emits “Could not load,” but the error is ignored and those resource types are absent from the existence check.  
   **Suggested fix:** Validate local `script[src]`, stylesheet `link[href]`, favicon and image targets, and count unexpected jsdom resource-load errors as failures. During this review, the 404 page produced resource-load errors while the suite still concluded “All checks passed.”

4. **CSP audit misses several production-blocked patterns**  
   **File:** [scripts/check.js:345](scripts/check.js:345)  
   **Failure scenario:** `<script type="module">…</script>` or a case variant such as `onClick="…"` passes the audit but is blocked by production CSP.  
   **Suggested fix:** Parse the HTML and reject every `script` without `src`; inspect attribute names case-insensitively for `on*`. Parse external URLs by hostname rather than regex—the current `www.w3.org` exception also accepts lookalike hostnames.

## Low

5. **Access code is visibly echoed during entry**  
   **File:** [site/access.html:22](site/access.html:22)  
   **Failure scenario:** Someone nearby can read the shared code from the screen while it is entered.  
   **Suggested fix:** Use `type="password"`, optionally with an explicit show/hide control. The actual configured code is not embedded in the page or JavaScript.

6. **`rsync --delete` target has no safety validation**  
   **Files:** [scripts/deploy.sh:5](scripts/deploy.sh:5), [scripts/deploy.sh:10](scripts/deploy.sh:10)  
   **Failure scenario:** An accidentally broad `FG_DEST`, such as `/var/www/`, deletes unrelated remote files that are absent from `site/`.  
   **Suggested fix:** Reject empty/root/broad destinations, require an expected suffix such as `/field-guide/`, and consider a dry-run or explicit confirmation before destructive deployments.

7. **Font-fetch helper ships in the public web root**  
   **Files:** [site/assets/fonts/fetch-fonts.sh:1](site/assets/fonts/fetch-fonts.sh:1), [scripts/deploy.sh:10](scripts/deploy.sh:10)  
   **Failure scenario:** Every deployment publishes an unnecessary operational shell script at `/assets/fonts/fetch-fonts.sh`.  
   **Suggested fix:** Move it under `scripts/` or exclude it from rsync. It contains no secret.

## Checked and clean

- No hardcoded access code or other confirmed secret was found under `site/`; Gitleaks returned no findings.
- Cookie creation uses encoded input, 90-day `Max-Age`, `Path=/`, `SameSite=Lax`, and `Secure` under HTTPS. A JavaScript-set cookie cannot be `HttpOnly`; server-side issuance would be required for that.
- The Conversations practice textarea stays on `textContent`.
- `?call=` only performs an exact lookup against authored call IDs; it never reaches HTML or an attribute.
- `location.hash` in `concepts.js` is used only with `getElementById`.
- Every other `innerHTML` assignment in `site.js` and `site/assets/js/*.js` receives repository-authored data.
- Quiz, flip cards, hotspots, sort-it, dial, step-through, multi-pick, call-walk, guess-reveal, coverage grid and glossary terms were checked for boundaries, reset behavior, keyboard operation and repeat activation; no additional confirmed defects or click races were found.
- `deploy.sh` runs tests before rsync and quotes the host/destination arguments. Referenced missing videos stop deployment.
- `.DS_Store` files are present locally but excluded from rsync.
- `npm audit --omit=dev` reported zero vulnerabilities.
- `npm test` completed successfully, subject to the resource-load blind spot above.
- Semgrep was unavailable because the read-only environment could not provide writable temporary storage.

Codex session ID: 01a07185-5eca-7e01-b120-38aa7c50f1de
Resume in Codex: codex resume 01a07185-5eca-7e01-b120-38aa7c50f1de
