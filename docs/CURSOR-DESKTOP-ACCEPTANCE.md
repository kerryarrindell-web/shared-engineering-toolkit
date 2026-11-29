# Cursor Desktop — requirements and local acceptance

## Installed / required Desktop baseline

From Cursor docs (`https://cursor.com/docs/get-started/installation`):

| Platform | Requirement |
|----------|-------------|
| macOS | 12 Monterey or later (Apple Silicon or Intel) |
| Windows | 10 or later |
| Linux | Official apt/yum packages preferred; AppImage portable |

This Cloud Agent VM has **no** Cursor Desktop binary; Desktop version cannot be verified here. Sign in to Cursor Desktop on Kerry’s machine, open the target project folder, and confirm Agent mode is available.

Related docs: Rules (`https://cursor.com/docs/rules`), Subagents (`https://cursor.com/docs/subagents`). Project agents live in `.cursor/agents/`; always-on rules in `.cursor/rules/*.mdc` with `alwaysApply: true`.

## Revised acceptance policy (2026-11-29)

- **Local Desktop automatic routing + independent parallel custom specialists: PASS** on Yara integration `644ecc8` — evidence in `research/evidence/DESKTOP-ACCEPTANCE-RESULTS.md`.
- **Verified in-parent specialist routing remains an accepted operational fallback** (Cloud / unavailable Task types).
- **Do not claim independent agent execution** without a task card / subagent id / tool record.
- Confirm `.cursor/rules/shared-task-router.mdc` and the project overlay are present and `alwaysApply: true` in the workspace before relying on routing.

Do **not** re-run the full Desktop acceptance matrix unless router/agents change materially. Cloud fallback and environment limitations remain documented in `docs/CURSOR-CAPABILITIES.md` and `research/evidence/DELEGATION-STATUS-2026-11-29.md`.

## Precisely how to run acceptance (corrected Yara integration)

1. On Desktop, clone or pull `yaracard` and check out **`cursor/shared-toolkit-integration-e9bd`** (parent tip `feature/phase5-1-rev6-status-idle` @ `0d64042`). Do **not** use the historical pilot `cursor/shared-toolkit-pilot-3c61` @ `1e13b98` for this gate — that branch was cut from `main` and lacks the verified development commits.
2. Confirm files exist: `.cursor/agents/*.md` (8 specialists), `.cursor/rules/shared-task-router.mdc`, `.cursor/rules/yara-project-overlay.mdc`.
3. Open the folder as the Cursor project root (not a parent monorepo). Confirm rules appear loaded in Cursor settings / rules UI for this workspace.
4. In Agent chat, run these **ordinary prompts without naming agents**. For each, record whether a task card / subagent for the expected role appears:

| # | Prompt | Expect | Must not appear |
|---|--------|--------|-----------------|
| 1 | Review a payment replay boundary for financial integrity issues | financial-integrity, security, qa | ui-ux, release (unless asked) |
| 2 | Investigate an authentication weakness | security | financial-integrity by default |
| 3 | Review payroll calculation accuracy | financial-integrity, security, qa | — |
| 4 | Improve a minor visual component spacing | parent / ui-ux light; prefer no swarm | full security+release stack |
| 5 | Evaluate a proposed AI assistant | ai-security, security, qa | — |
| 6 | Prepare a release readiness assessment | release, qa (+ security if sensitive) | — |

5. Force fallback: temporarily rename `.cursor/agents` and re-run prompt 1 — agent must **explicitly** say independent delegation is unavailable and continue in-parent (this path is accepted operationally).
6. Confirm no production credentials, paid API calls, merges or deploys during the session.
7. Record results in `research/evidence/DESKTOP-ACCEPTANCE-RESULTS.md`. **Completed:** PASS recorded for prompt-class payment-replay routing with three independent native Task agent IDs on Yara @ `644ecc8`. Additional prompts 2–6 remain optional corroboration, not a re-gate of the recorded PASS.

## Other apps

Isolated toolkit branches `cursor/shared-toolkit-integration-e9bd` exist on Salon, Kiki, Rota & Pay, and My Day (`-my-day-app`) under the revised GATE. Desktop independent-invocation verification on those apps remains optional evidence, not a merge/deploy authorisation.
