# Engineering operating standard

**Version 1.1.0 · candidate for review · 20 December 2026**

Not adopted until independently reviewed, approved by the owner and pinned. Projects stay on their current pin until then. The previous release, 1.0.0, is pinned at `2564dd739b9391a47bd8ddedc35185fbf13c25cb`.

Canonical policy for Yara, Amethyst, Kiki Deep Blue, Sky’s Beauty, My Day and the toolkit. Product priorities, applicable permissions and stricter application release gates take precedence. Preparation, approval to merge and approval to deploy are separate decisions.

## Starting work

1. Read repository `AGENTS.md`, the project overlay, the canonical standard at the pinned revision and the current roadmap/evidence. Establish exact development SHA, release target, active PRs, environment and known blockers. Record which facts are verified, reported or untested. Do not repeat tests solely to reproduce already valid evidence.
2. Route by the actual risk using the shared router. Architecture reviews substantial design. UI/UX and QA review visual changes. Security and database security review trust boundaries, secrets, schemas or tenant isolation. Financial integrity reviews payroll, ledger, money arithmetic and replay. AI security reviews model, retrieval, prompt and tool changes. Release reviews target, evidence, approval and rollback. Select the smallest useful set.
3. Run independent specialists in parallel for independent review when the environment supports the configured identities. Keep reviewers read-only by default. Record engine, agent identity and evidence. If native delegation is unavailable, read the actual definitions and document separate in-parent reviews as fallback.
4. Check existing app capabilities and the resource register before any new dependency. Justify the smaller suitable solution, licence and provenance, lockfile, platform support, accessibility, performance, attack surface, maintenance, rollback and cost. Selective pinning only. No broad plugin bundles or paid activation without approval.

## Product and data rules

- Preserve the approved brand, information architecture and concept references. Provide keyboard and screen-reader semantics, reduced motion, clear empty/loading states and mobile layouts. Significant visual changes require paired reference and candidate captures, both themes where applicable, and device checks for platform-specific behaviour.
- Keep credentials, identity, storage, records, jobs, logs, retrieval indexes and quotas isolated by application and environment. Reuse source and fixtures, never private data. Default to synthetic tests, local extraction and deterministic computation. Minimise retained data and keep existing exports and backups readable.
- Model output is untrusted and advisory. Provider adapters enforce scoped identity, allowlisted capabilities, privacy classification, time and cost limits and explicit fallback. No external inference on private records without reviewed authorisation. AI does not authorise or post financial effects, invent records or make medical diagnoses. Owner decisions and deliberate human submission remain authoritative.
- Preserve deterministic calculations, minor-unit/approved decimal rules, replay semantics, historical snapshots, unknown versus zero and recovery boundaries. Verify migration and data compatibility with representative synthetic records. No credential or live-record exposure in logs, screenshots or artifacts.

## Independent review

IDs such as IND-1 let registers cite a rule. Protected areas are financial integrity, authentication, tenant isolation, database migrations, sensitive permissions and release safety.

- **IND-1** Implementers may propose but must not approve rejection, duplication, severity reduction, risk acceptance or closure of any High or Critical finding, or of any finding in a protected area.
- **IND-2** A mandatory independent technical gate passes only with acceptance by a separate independent reviewer.
- **IND-3** In-parent specialist review satisfies routing but is never independent acceptance; record the independent gate as NOT RUN.
- **IND-4** Owner risk acceptance does not replace independent verification, turn a gate into a PASS or override a stricter project release requirement.
- **IND-5** No finding is removed or downgraded without new contradictory evidence, and its history is kept.
- **IND-6** The implementer is whoever wrote or directed the change, including the parent agent.
- **IND-7** An independent reviewer did neither, works from its own context, forms its findings before seeing the implementer's conclusions, and leaves invocation or reviewer evidence.
- **IND-8** An independent gate is mandatory when the project requires it or when the change materially affects a protected area; if no independent reviewer is available, it stays NOT RUN and dependent acceptance waits.
- **IND-9** Material changes to the operating standard, verifier, router, specialist definitions, templates or adoption instructions require independent semantic review of the changed text and its effect on the whole policy; a passing static check is not a substitute.

## Findings and measurement

| Severity | Meaning |
| --- | --- |
| Critical | Active or readily triggered loss of money, data, access control or safety |
| High | Credible path to such loss, or to a false PASS on a mandatory gate |
| Medium | Material defect or control gap with limited reach or a workable safeguard |
| Low | Minor defect, clarity or maintenance issue |

- **Validated:** the evidence was reproduced or directly inspected by someone entitled to decide under IND-1.
- **Material change:** any change that could alter behaviour, permissions, data, money, dependencies, configuration, environment or the meaning of a control. If unsure, treat it as material.
- **Finding states:** open; fixed, awaiting verification; verified closed; rejected with evidence; duplicate; accepted risk. Only verified closed is a closure. Accepted risks stay listed.
- **Verified closed:** the fix SHA is recorded and the original failure was retested, by an independent reviewer where IND-1 applies.
- **Escaped defect:** a validated defect found after the relevant gate reported PASS. Record the gate, not a blamed role.

Record these as counts, using the [review register template](../../templates/review-register.md): validated unique findings, open findings by severity, verified closures, escaped defects, duplicates, rejected findings, accepted risks, measured resources, and reviews with no findings and documented coverage. List every open High or Critical finding by ID beside any total.

- **MET-1** Metrics never determine engineering acceptance.
- **MET-2** Do not rank or score specialists, or publish an aggregate closure percentage.
- **MET-3** A review with no findings and documented coverage is a complete result.
- **MET-4** A consolidated duplicate keeps the highest applicable severity and credits every contributing reviewer.
- **MET-5** Record each resource as measured, zero, not applicable or unknown; never treat unknown as zero or claim savings without a measured comparison.

## Evidence reuse

- **REU-1** Reuse evidence only from its original run; never chain reuse from another reuse.
- **REU-2** Record the original evidence ID, old and new target SHAs, changed paths, scope and impact analysis.
- **REU-3** Reused evidence keeps its original verification mode, limitations and outcome.
- **REU-4** Agent definitions, AGENTS.md, routing rules, workflows and engineering policies are potentially behaviour-changing files, not ordinary documentation.
- **REU-5** Material changes to security, authentication, financial logic, migrations, dependencies, configuration or execution environment require fresh scoped review.
- **REU-6** For a mandatory independent gate, an independent reviewer must accept the reuse.
- **REU-7** Failed gates and new findings always need fresh evidence.

Reuse may cover a different SHA only when the impact analysis shows the changed paths cannot affect the evidenced result. Otherwise re-review the affected scope, not everything.

## User experience acceptance

Apply this when a deliverable reaches a user, in proportion to the change. Choose from: cold launch, first and returning login, session persistence, connectivity loss and recovery, representative synthetic data, both themes, accessibility, approved interactive reference and rollback. State the exact build, device, tester, date and known limitations, and whether it is engineering-only, demo, beta or production.

- **UX-1** Record a reason for every check marked not applicable.
- **UX-2** Where laptop-independent operation is promised, test the standalone application after a cold launch, on mobile data, with the engineering laptop powered off.
- **UX-3** No financial effect may be created, confirmed or represented as completed while offline; existing unconfirmed-intent and recovery rules still apply.
- **UX-4** Insufficient synthetic funding is BLOCKED for positive financial-path acceptance, never a PASS; a correct rejection proves only the rejection.
- **UX-5** Give every relevant promised user journey an explicit PASS, FAIL, BLOCKED or NOT RUN disposition, and record the reason for excluding any material journey; only PASS supports acceptance of that journey.

Fund test accounts only through the project's approved ledger mechanism and approval. Label stale and simulated data. Never bypass authentication or substitute demo data on connection loss. A failed promised journey blocks that acceptance without erasing unrelated engineering evidence.

## Privacy of shared records

- **PRI-1** Privacy protection covers every personal record, including family, child, health, employment, co-worker, customer and financial data.
- **PRI-2** Keep shared records generic: no credentials, personal records, application-specific vulnerability details or exploitable unresolved security information.

Project findings belong in that project's own register. Generic lessons are in [LESSONS.md](LESSONS.md).

## Ready for release

Pin commit, target and runtime artifact. Run relevant unit, integration, browser, security and upgrade tests. Report exact counts and links, failures and retries, and physical checks separately. Confirm guarded environment, Access or auth as appropriate, previous deploy version, matched data restore path and rollback evidence before changing the target. Recheck production approvals independently. Keep Yara beta as the final roadmap stage after development, integrations, financial and hosted security and adversarial AI acceptance.

- **REL-1** Stricter project gates, deployment holds and approvals always take precedence; nothing in this standard authorises a merge, deployment, spending or financial activation.
- **REL-2** Before proposing a merge to any project, check and record whether documentation or configuration merges trigger a deployment.
- **REL-3** Additional CI consumption, recurring automation, paid resources, native builds and OTA releases each require explicit owner approval first; existing automatic checks on an approved change are not additional.

## Versioning and portability

The toolkit owns this file, the eight definitions, routing rules and the portfolio register. Keep app root instructions short and pinned to a reviewed toolkit Git SHA. App overlays contain only local differences. Apply adopted policy changes through small draft PRs that show the previous pin, new pin and affected checks. Use versioned manifests and review SHA bumps explicitly. No cross-app runtime dependencies. New projects start from the pointer template and the eight reviewed definitions.

Cursor Desktop can load its local rules. Cursor Cloud must verify it opened the correct repo root and record supported routing mode. In ChatGPT Work or any read-only connector session, fetch the root pointer and named definitions explicitly if a worktree is unavailable. GitHub Actions executes reproducible checks and reads explicit workflow inputs. It is not a native specialist runtime.
