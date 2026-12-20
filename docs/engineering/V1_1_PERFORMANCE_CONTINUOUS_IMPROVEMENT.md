# Engineering operating standard — v1.1 candidate addendum
Date: 2026-12-20. Status: PROPOSED; not adopted until reviewed and pinned.
Parent: existing v1.0.0 standard. All existing stricter project gates remain authoritative. Eight existing specialists retained; no new agent framework, runtime dependency, subscription or deployment.

## 1. Outcome-led routing and evidence
At start identify user-visible outcome, target SHA, environment, risk, existing valid evidence and owner gates. Parent owns implementation; choose minimum relevant specialists from existing router. Reviewers are read-only by instruction, not a permission sandbox. Native independent invocation requires task/tool evidence and separate reviewer identity; otherwise label in-parent fallback. No inflated independence, test counts or unsupported savings. Mandatory risk gates cannot be skipped for efficiency.

## 2. Lightweight review and performance register
Use one project-local engineering checkpoint table or machine-readable equivalent; do not duplicate canonical project registers. One row per review, findings linked by stable IDs (deduplicate across reviewers). Keep raw private records, credentials, customer financial/health data and prompts containing secrets out of shared toolkit. Collect only necessary metadata.

| Field | Required value |
| --- | --- |
| Review ID/date/project | Stable unique ID; UTC or offset date |
| Target | Commit SHA, artifact/runtime, environment, scope |
| Role/mode | Existing specialist; native independent / in-parent / external independent; actual invocation evidence or explicit unavailable |
| Trigger | Risk, material change, or mandated gate |
| Outcome | PASS / CONDITIONAL / FAIL / BLOCKED / NOT RUN; exact scope |
| Findings | Stable finding IDs, severity, evidence pointer, status |
| Closure | Fix SHA, verification result, independent acceptance if required |
| User outcome | Physical/operational test result or untested |
| Resources | Agent invocations, measured elapsed time, CI jobs/minutes, build count, actual incremental cost and currency when available; unknown otherwise |
| Reuse | Prior evidence pointer, applicability rationale; duplicate/false-positive disposition with reviewer evidence |

Summarise at existing milestones, not via new recurring jobs. Track per-role reviews by mode, validated unique findings, remediated findings, unresolved findings, rejected findings (with rationale), duplicate findings, and escaped defects. Report denominators and unknowns. Closure rate = verified closed findings / validated findings in stated cohort; do not mix periods or count duplicates. False positive rate only among adjudicated findings; unresolved is not false positive. Record attributable actual time/cost only when measured; no counterfactual savings unless measured comparison and limitations are supplied. No numerical ranking until sufficient comparable evidence; no incentives to manufacture findings or rush closure.

## 3. User experience acceptance gate
Before recommending delivery, document intended user journey and environmental prerequisites; test cold launch, first/returning login, session persistence, connectivity loss, graceful recovery, representative seeded test data where appropriate, both themes, accessibility and rollback, as applicable. Verify exact physical target separately from CI. For standalone usage expectations test owner laptop off, no developer tooling, and required remote service availability. For test financial accounts distinguish zero, unavailable and simulated seeded data; synthetic funding only with existing approved ledger mechanisms and explicit applicable approval. Do not automatically use demo data or bypass auth on connection loss. Mark offline cache stale and prohibit unverified offline financial effects. Compare exact approved interactive reference before replacing design; screenshots are not equivalent to motion/source. State intentional limitations before delivery; distinguish engineering-only, demo, beta, and production. If promised journey fails, block that acceptance, not unrelated scoped engineering evidence. Never waive project-specific gates.

## 4. Evidence reuse and cost discipline
Reuse earlier PASS only when exact scope, target, dependency/config/environment assumptions and required independence remain valid. Record evidence ID, target difference and rationale. Re-review changed risk surfaces, new findings, failed gates, material dependency/config changes and mandated independent/physical gates. A documentation-only diff does not automatically require full test repetition; verify impact. Batch compatible changes and reviews; keep reviewers scoped and avoid parallel duplicate tasks. No new paid service, CI expansion, native build, OTA or release without applicable approval. Record measured resources or unknown, including retries. Never reduce coverage solely to improve metrics. No automated spending or unapproved recurring scans.

## 5. Cross-project adoption
Maintain adoption matrix by actual repo/branch: pinned standard, router/overlay/agent files, workspace runtime evidence, workflow evidence, gaps, rollback reference and owner. Static configuration is not proof native delegation ran. Pilot Yara on next approved checkpoint; verify existing Amethyst and Kiki pins and actual workspaces; reconcile migrated salon Lovable constraints (no edits to managed resources); locate current My Day repo before claiming adoption. Nexus is planning-only; no implementation. Separate draft adoption PR per project only after toolkit review/approval; no automatic sync or changes to product runtime. Preserve deployment holds and data isolation.

## 6. Lessons learned register (initial entries; reported evidence, not fresh testing)
| ID | Lesson | Preventive gate | Evidence |
| --- | --- | --- | --- |
| LL-001 | A successful native install did not guarantee backend configuration or usable authentication | Physical cold launch + authenticated journey; explicit dependencies and rollback before acceptance | Yara canonical register and Dec 19 owner report |
| LL-002 | Laptop-dependent engineering was mistaken for everyday availability | Test laptop-off scenario where independence is promised; label local engineering limitations | Dec 20 owner report |
| LL-003 | Zero synthetic balance prevented representative feature testing | Document fixture readiness; approved isolated ledger funding only | Dec 20 owner report |
| LL-004 | Generated promotional image differed from approved interactive reference | Preserve exact reference source, both themes and motion; obtain visual acceptance | Royal Gold owner feedback |
| LL-005 | Database guard missed negative probes | Negative fixtures with exact expected rejection reason; independent review after material guard changes | Yara register final R1 acceptance at 1f25321: 139 rejected; prior guard accepted 49 |

At each checkpoint add only actionable validated lessons with scope, evidence, preventive test and status. Keep unresolved items in project canonical register, not a competing source of truth.

## 7. Candidate acceptance and rollout
Review against pinned v1.0.0, check no weakened approval, independence, privacy or financial controls; exercise synthetic examples of valid evidence reuse, changed-risk re-review, duplicate finding, unknown cost, unavailable native agent, and failed laptop-off test. Verify template usability and no credential collection. Independent review must be performed by a separate reviewer and recorded; this draft does not claim it. No CI dispatch, product edits or adoption before approval. After approval update canonical standard/version and router minimally, then pin reviewed SHA through separate scoped adoption PRs. Rollback by reverting individual pointer/config changes, preserving project histories and evidence. Yara Stage 9/10 remain separately gated; no production deployment or financial activation.
