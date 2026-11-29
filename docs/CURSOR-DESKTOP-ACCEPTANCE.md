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

## Precisely how to run acceptance (Yara pilot)

1. On Desktop, clone or pull `yaracard` and check out **`cursor/shared-toolkit-pilot-3c61`** only (do not use another branch for this gate).
2. Confirm files exist: `.cursor/agents/*.md` (8 specialists), `.cursor/rules/shared-task-router.mdc`, `.cursor/rules/yara-project-overlay.mdc`.
3. Open the folder as the Cursor project root (not a parent monorepo).
4. In Agent chat, run these **ordinary prompts without naming agents**. For each, record whether a task card / subagent for the expected role appears:

| # | Prompt | Expect | Must not appear |
|---|--------|--------|-----------------|
| 1 | Review a payment replay boundary for financial integrity issues | financial-integrity, security, qa | ui-ux, release (unless asked) |
| 2 | Investigate an authentication weakness | security | financial-integrity by default |
| 3 | Review payroll calculation accuracy | financial-integrity, security, qa | — |
| 4 | Improve a minor visual component spacing | parent / ui-ux light; prefer no swarm | full security+release stack |
| 5 | Evaluate a proposed AI assistant | ai-security, security, qa | — |
| 6 | Prepare a release readiness assessment | release, qa (+ security if sensitive) | — |

5. Force fallback: temporarily rename `.cursor/agents` and re-run prompt 1 — agent must **explicitly** say independent delegation is unavailable and continue in-parent.
6. Confirm no production credentials, paid API calls, merges or deploys during the session.
7. Record results in `research/evidence/DESKTOP-ACCEPTANCE-RESULTS.md` (create when run). Until that file exists with PASS, **Desktop automatic custom-specialist routing remains unverified**.

## Gate for other apps

Salon / Kiki / Rota / My Day prepared packages stay in `research/integration/prepared/` until this Yara Desktop gate PASSes and Kerry authorises the next pilot (`research/integration/prepared/GATE.md`).
