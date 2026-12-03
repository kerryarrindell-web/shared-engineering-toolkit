# Cross-project engineering baseline and roadmap

30 November 2026. Scope is assessment and review preparation. **V** means directly verified from a repository, workflow or signed-out hosted artifact. **R** means release evidence or owner report without current independent runtime verification. **U** means unverified. A Git tip is not a deployed version. Full PR links use the project repository's pull requests list.

## Inventory and release state

| Project | Development and production | Open work and integration | Verification and rollback |
| --- | --- | --- | --- |
| [YaraCard](https://github.com/kerryarrindell-web/yaracard) | V development `feature/phase5-1-rev6-status-idle@4f88031`; `main@0b06367` is not the latest development baseline. U no approved beta production build. | Open PRs #50, #27, #26, #25, #24, #23, #22, #21, #20, #18, #15, #14, #7, #6, #5, #3, #1. Expo/React Native, Fastify, PostgreSQL, Admin React/Vite; simulated GYD. Replay fixes F1/F2/F5, whole-GYD F6 and C2 acting-owner guard landed. See [register](../../research/outstanding/YARA-REPLAY-BOUNDARY-OUTSTANDING.md). | V [six CI jobs](https://github.com/kerryarrindell-web/yaracard/actions/runs/46374283357), including disposable PostgreSQL and identity/build isolation. Device TXN and NET evidence, hosted authority/tenant controls and live rollback are open. Beta remains **NO-GO**. |
| [Rota & Pay](https://github.com/kerryarrindell-web/kerrys-rota-pay) | V `feature/amethyst-intelligence-v3@e8ea190` is deployed only to protected test as `3.1.1-test`. `main@8423369` contains the separate `2.3.1` source candidate; current everyday binary U. | Drafts #22 and #21 stay separate. Also open #14, #12, #11, #10, #9, #8. Static PWA, local records, PDF.js/Tesseract.js, deterministic reconciliation, local assistant; employee-only BrightHR format remains gated. | V [test deploy](https://github.com/kerryarrindell-web/kerrys-rota-pay/actions/runs/46464067601), 123/0, 7 green checks, Worker `d845179b`, previous `11c2e332`, signed-out current probe HTTP 302. [22 visual captures](https://github.com/kerryarrindell-web/kerrys-rota-pay/actions/runs/46463645615/artifacts/15398718233). Physical Safari, installed PWA, Android and VoiceOver/TalkBack pending. Everyday remains on HOLD and needs separate backup and live rollback preflight. |
| [Kiki Deep Blue](https://github.com/kerryarrindell-web/kiki-baby-tracker) | V `maintenance/v27.1-recent-activity-4@d9b2368`, `main@a6c8ded`, QA `52ee465`. V public Firebase service-worker marker `kiki-shell-v27.1-recent-4`. Source-to-hosted release hash and deployed rules U. Empty `kiki-deep-blue` alias has no branch evidence supporting development. | Open #2 (preserved draft), #1 (isolated UI). Firebase Auth, Firestore, Hosting and offline shell; runtime privacy and sleep/growth tests in repo. R historical 167/167 and 14/14 v27 device evidence, not rerun. | Preserve previous Firebase Hosting version and rules separately. Verify supported rollback target with authenticated read-only access before a future release. Two-parent physical iPhone/Android sync, offline, accessibility and privacy on the exact new build. |
| [Sky’s Beauty](https://github.com/kerryarrindell-web/Skys-beauty-salon-) | V final staging candidate `4ffc578` **deployed to staging** 3 Dec (run 47058494071; Workers only, no migrations, gates unchanged); draft PR #19 under review. Production = untracked 8 Nov build on React 19.2.6, exposed to critical RSC advisory GHSA-xqc2-xf4c-x3h3 until release; NO-GO pending owner approval. | Owner approved checkbox wording (now tied to the published policy version) and V1–V5 minimal accessibility, mobile and image fixes. React 19.2.9 with a build-output assert. Security scans (Gitleaks, Semgrep, pnpm audit) are now mandatory checks. Gallery share pages and external links are covered by the gate. | V CI green on `4ffc578`: unit 179/180 (1 skip), acceptance (booking 13/13, login 13/13), health gate (0 defects, booking 12/12, gallery 17/17, a11y 100), Gitleaks 0, Semgrep 0 ERROR, prod audit 0. V specialists added: ui-ux V1–V5 GO-WITH-FIXES (fixed), security PASS-WITH-CONDITIONS (addressed). U physical-device acceptance (checklist D), owner config A–C, production approval (E) — expedite for RCE fix. |
| [My Day Bloom](https://github.com/kerryarrindell-web/-my-day-app) | V `main@6bbe608` is a router-only follow-up. V live Pages service worker cache 016 and release `bloom-christmas-xmas-016`. | Open #4 (older v1.3.1 line). Static local PWA, Bloom themes, prayer, shopping and backup. R iPhone and Samsung acceptance, 65/65 tests in release report. | V [Pages build/deploy](https://github.com/kerryarrindell-web/-my-day-app/actions/runs/46142355418) success and release report rollback marker `bloom-2.0-rc-prod-013`. Maintenance only, with any seasonal transition scoped to existing approved designs. Device backup and upgrade checks on a new candidate. |
| [Shared toolkit](https://github.com/kerryarrindell-web/shared-engineering-toolkit) | V `main@8c42a21`; research `d32bd55` on draft #9. No application runtime. | Eight agents and common router. ECC selective rules and security tools in isolated CI. Open #9 adds local benchmarks, app-scoped provider interface and synthetic tests. | V [11 synthetic fixtures](https://github.com/kerryarrindell-web/shared-engineering-toolkit/actions/runs/46432927326) CI. Use [integration rollback refs](../../research/evidence/INTEGRATION-ROLLBACK-REFS-2026-11-30.md) for config adoption, reverts through review for shared docs. |

Excluded: SignuDoc, AutoClip, discontinued apps, prototypes and duplicate preview repos. Historical investigations are indexed by the toolkit inventory, pins, integration report and Yara open-source register. Candidate data from public assets does not establish runtime policies or production credentials.

## Specialist operations

Exactly eight specialist files and identical router blob `ce78f917` were found at the assessed active development tips. Each app has an always-on local overlay. Kiki's older main lacks them and is not the active maintenance line. Before this proposal the toolkit had root `AGENTS.md`, while the five assessed app branches did not expose one. Draft app pointers close that discoverability gap, with no runtime edits.

| Environment | Evidence and next step |
| --- | --- |
| Cursor Desktop | [Recorded native PASS](../../research/evidence/DESKTOP-ACCEPTANCE-RESULTS.md) on Yara, independent Finance/Security/QA IDs recorded and irrelevant roles skipped. Recheck a small synthetic smoke on each app's actual workspace root when adopting the pointer. |
| Cursor Cloud | [Recorded fallback](../../research/evidence/DELEGATION-STATUS-2026-11-29.md). Custom types not consistently selectable. Verify correct checkout and report individual in-parent sections unless native evidence exists. |
| ChatGPT Work | This assessment read actual definitions/router and repo paths. No native Cursor specialist execution here. Structurally apply architecture, security, financial/database integrity, AI security, UI/UX, QA and release criteria where relevant. |
| GitHub Actions | Runs deterministic jobs, no claim of specialist delegation. Keep checks repository-local until a pinned reusable workflow is justified and permission compatibility proven. Include fixture, exact SHA and evidence fields in cross-environment handoffs. |

## Individual roadmaps

| App | Order and acceptance |
| --- | --- |
| Yara | **1** Durable credential-scoped unconfirmed intents YR-01 and NET-05 relaunch/timeout/replay. **2** C1/C3/F9 hosted execute/grants/RLS and tenant isolation in disposable/staging DB before any hosted change. **3** Complete roadmap gaps and controlled integrations, review #27 and residuals F3/F4/F7/F8/C4–C8, retain recovery gating. **4** Add offline educational explainers and deterministic budget/savings cues; fraud indicators advisory, with reasons and uncertainty. **5** Preserve charcoal/emerald and verify approved navigation, contrast and device performance with screenshot comparisons. **6** Device money-path and adversarial AI tests, then final simulated beta approval. No autonomous authorisation or ledger mutations. |
| Amethyst | **1** Physical 3.1.1 iPhone/installed/Android and VoiceOver/TalkBack on both themes, offline OCR/upgrade/backup. **2** Maintain five-tab architecture and screenshots. **3** Validate real payroll lines from user-supplied redacted samples, preserve deterministic forecasts and editable drafts, and verify actual BrightHR format before an employee-only importer. **4** Separate production backup, rollback version and approval. No employer-wide API credentials. |
| Kiki | **1** Confirm Firebase release mapping, deployed access rules and recoverable backup before release changes. **2** Verify feeding/sleep, age rollover, sync and private media on two test devices. **3** Improve deterministic feeding/sleep summaries, growth plots and appointments with incomplete-data labels; developmental guidance needs reviewed sources and age gating. **4** Keep Deep Blue, short capture flows and reduced motion; no diagnosis, baby-data inference egress or unsolicited automation. |
| Salon | **1** Reconcile staging ingress, backup and owner login/photo/booking on both phones; retain manual MMG and owner confirmations. **2** Test booking overlap, status retries, duplicate claims, private storage and rollback across matching worker versions. **3** Add deterministic revenue/availability insights from confirmed bookings; owner-reviewed draft replies stay separate from send. **4** Use existing dashboard tokens and chart stack with mobile capture; policy and owner checks precede any production sign-off. |
| My Day | **1** Maintenance, backup/restore and app shell health; avoid broad structural churn. **2** Use local ordering rules, contextual planning and shopping grouping; protect existing note data and prayer. **3** Validate Bloom themes, reduced motion, navigation and empty states on both phones before any seasonal change. No always-on chat or hosted journal transfer. |
| Toolkit | **1** Review standard and opt-in pointers. **2** Resolve draft #9 independently and verify policy boundaries with mocks; add portable fixture conventions and provenance records. **3** Publish version, manual sync and rollback notes, with drift checks in local CI. Reuse component patterns and tests before shared code packages. |

## Cross-project execution order

1. Review the report and pointers, keep release holds active, and close outstanding physical acceptance and recovery evidence on existing candidates. In parallel, schedule no work automatically and prioritise Yara's integrity issues and Salon's staged safety evidence.
2. Reuse synthetic fixture and screenshot conventions, backup validation and isolated release preflight. Keep each app's credentials, runtime, storage and policies independent. Validate schema migrations, quota and rollback with isolated environments.
3. Prioritise local, deterministic insights already useful to real workflows. Use native app components, existing chart systems, visual comparison and accessibility verification before adding packages. Keep monthly additional AI subscription budget £0.
4. Only consider a hosted inference experiment with synthetic data and a reviewed adapter, per-app identity/storage, least privilege, deadline, hard quotas, retention/DPA/residency validation and deterministic fallback. Set output bounds and run prompt injection and no-action fixtures. Existing Qwen 7/12 and SmolLM2 3/12 tests do not support automated decisions.
5. Approve each release separately, record exact artifact and rollback, and leave Yara beta last.

## Decisions and blockers

Required before releases: Amethyst phone and assistive-technology acceptance and eventual production approval, Kiki authenticated release/rules history when needed, Salon confirmed staging configuration/owner receipt and approval, Yara integrity and adversarial/security acceptance. BrightHR direct use needs redacted employee-only sample. Hands-on Cloud specialist parity is unverified. Independent deployment-level validation of provider isolation, hosted costs and retention is open. No credentials, expenditure or production approval is needed for this documentation review.

## Adoption review queue

Review toolkit [PR #10](https://github.com/kerryarrindell-web/shared-engineering-toolkit/pull/10) before adopting its version 1.0.0. Pointer-only drafts pin `2564dd739b9391a47bd8ddedc35185fbf13c25cb`; this evidence addendum does not change the pinned standard. Verify all five diffs again before merge, especially the My Day Pages trigger. Update app pointers together only after a reviewed policy revision.

- [yaracard documentation draft](https://github.com/kerryarrindell-web/yaracard/pull/51)
- [kerrys-rota-pay documentation draft](https://github.com/kerryarrindell-web/kerrys-rota-pay/pull/23)
- [kiki-baby-tracker documentation draft](https://github.com/kerryarrindell-web/kiki-baby-tracker/pull/5)
- [Skys-beauty-salon- documentation draft](https://github.com/kerryarrindell-web/Skys-beauty-salon-/pull/18)
- [-my-day-app documentation draft](https://github.com/kerryarrindell-web/-my-day-app/pull/8)

Initial [toolkit verification](https://github.com/kerryarrindell-web/shared-engineering-toolkit/actions/runs/46467648751) passed discovery, offline evaluation, AgentShield, Gitleaks and Semgrep. Platform discovery reference: [Cursor rules](https://cursor.com/docs/context/rules), [Codex instructions](https://developers.openai.com/codex/guides/agents-md), and [GitHub reusable workflows](https://docs.github.com/en/actions/sharing-automations/reusing-workflows). File discoverability is verified statically; native runtime parity is only documented for the recorded Desktop run.

### Sky's Beauty — CVE-2026-126187 security hotfix (3 Dec 2026)
- Isolated hotfix PR #21 (`hotfix/nov8-react-rsc`): candidate app tree `4b25045` (React/RSC 19.2.9 on the November production baseline); tooling at `b9ea44a`.
- Privacy-safe incident aggregates: no indicator of compromise (zero outbound subrequests from serving Workers, no unexpected D1 writes or reads); not excludable; secret rotation after patch recommended.
- Edge-only containment option; live-mirrored release workflow with auto-restore. Independent security + release review (toolkit `security.md`, `release.md`): 4 blockers, all fixed pre-run.
- Hosted staging rehearsal passed (upload → promote → contain → uncontain → roll back; staging restored). Production unchanged pending explicit owner approval.
- **Released to production 3 Dec 2026** (owner-approved): API `2a6fa15d`, Static `84ed90b5` (React 19.2.9, patched decoder `b295fc38…`), edge unchanged `b40ab47a`; promoted behind temporary edge containment. First attempt stopped safely on a propagation-timed check (lesson: retry public checks after Cloudflare version deploys; containment-first ordering held). Post-release: migrations (27), customer rows and booking/availability fingerprints unchanged; owner Server Function sign-in verified. Credential rotation procedure handed to owner.
- **Toolkit lessons:** Cloudflare `content/v2` returns the newest upload regardless of `?version=` — never verify rollback targets by content; tag versions on upload and judge by annotations. Release vulnerable-runtime fixes behind containment so failure/cancel paths can't re-expose.
- **Post-release closure (3 Dec 2026):**
  - **Production re-verified, unchanged:** security probe 47119694003, and functional fingerprints identical to the post-release baseline (47119699094).
  - **Supabase audit:** no indicator of compromise. Staging and production share one Supabase project, so the staging-held service-role key is the top rotation priority.
  - **Owner-required items:**
    - Rotate credentials; no automated access can do it.
    - Identify two accounts that are not on the allow-list (created 8 Nov).
  - **Guards against reintroducing the vulnerable runtime (PR #19):**
    - The rollback guard refuses vulnerable targets, using provenance anchored to the build-assert floor `4ffc578` and the hotfix base `4b25045`.
    - Provenance recognises hotfix stamps.
    - **Open risk:** the default branch still pins React 19.2.6. Restrict deployments to the production environment's branch and merge PR #19 when approved.
  - **Staging readiness restored:** PR #19 `b7fa2a9` deployed (run 47132399881), so the newest upload equals serving again.
- **Gallery upload fix (PR #19, owner report: "camera only"):**
  - Three pickers: Take photo, Photo library (multiple) and Files (multiple), with a preview queue.
  - The 5 MB limit on originals, applied before compression, is raised to 25 MB.
  - **Safari WebP bug fixed:** iPhone/PWA `toBlob('image/webp')` silently returns PNG, which the server's type check rejects; uploads now fall back to JPEG.
  - Specialist QA, UI/UX and security reviews: findings fixed.
  - Physical-device checklist covers iPhone Safari, the installed PWA and Samsung Chrome.
- **Toolkit lessons:**
  1. Gitleaks `git` scans `--all` refs under `fetch-depth: 0`, so findings can come from other branches. Make the report surface rule, file and line without author emails.
  2. `--redact` masks the matched value, which can be a UUID rather than the identifier it looks like.
  3. Never assume canvas WebP encoding on Safari.
  4. A `capture` file input removes the photo-library choice on iOS and Android.
