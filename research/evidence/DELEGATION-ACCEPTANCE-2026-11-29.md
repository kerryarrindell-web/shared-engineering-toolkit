# Phase 5 — Automatic delegation acceptance evidence

Date: 2026-11-29 (Europe/London). Toolkit HEAD at evidence capture time recorded in git history.

## Capability reality

| Mechanism | Available in this Cloud Agent run? | Evidence |
|-----------|--------------------------------------|----------|
| Project `.cursor/agents/*` automatic Desktop task cards | **Not observable here** | No Desktop Cursor binary; docs say project agents load in editor/CLI/Cloud, but this run cannot display Desktop task cards |
| Always-on `shared-task-router.mdc` | **Committed / loadable as project rule** | `.cursor/rules/shared-task-router.mdc` |
| Platform Task subagent (`generalPurpose`) | **Yes** | Agent ID `bc-d17afc53-72ac-5dd5-8a9c-9e0490b503a4` returned classification matrix |

## Ordinary-prompt matrix (router expected behavior)

Produced by platform Task subagent `bc-d17afc53-72ac-5dd5-8a9c-9e0490b503a4` reading the router (not fabricated Desktop cards):

| Prompt | Expected roles | Skipped | Notes |
|--------|----------------|---------|-------|
| Review a payment replay boundary | financial-integrity, security, qa | ui-ux, ai-security, release, architect, database-security | Money/replay path |
| Investigate an authentication weakness | security | others | Auth-only minimum set |
| Review payroll calculation accuracy | financial-integrity, security, qa | others | Deterministic payroll gate |
| Improve a minor visual component | parent only | all specialists | Anti-waste / cosmetic rule |
| Evaluate a proposed AI assistant | ai-security, security, qa | money/release unless in scope | AI feature path |
| Prepare a release readiness assessment | release, qa (+ security if applicable) | others | Release gate |

## Fallback verification

When project specialists cannot be independently invoked, policy requires an explicit “delegation unavailable” statement and in-parent checklist execution. The Task result above includes that fallback for every prompt — transparent, not claimed as Desktop independent verification.

## Comparison vs single-agent workflow

| Aspect | Single parent only | Router + specialists |
|--------|--------------------|----------------------|
| Ordinary prompts | Parent may miss domain checklists | Router names minimum roles |
| Token waste | Can over-explore | Cosmetic path skips specialists |
| Independence | None | Independent when Desktop/Cloud loads `.cursor/agents`; else fallback |
| Proof in this run | N/A | Config + platform Task classification evidence; **Desktop card proof outstanding** |

## Outstanding physical acceptance — closed for Desktop routing

**Closed 2026-11-29:** Local Desktop PASS on corrected Yara integration `cursor/shared-toolkit-integration-e9bd` @ `644ecc8` (not the historical pilot). Evidence: `DESKTOP-ACCEPTANCE-RESULTS.md` — three independent native Task agent IDs; no fallback required.

Do not re-run unless router/agents change. Cloud custom-type limitations remain (fallback retained).

## Status update
See `DELEGATION-STATUS-2026-11-29.md` for Desktop PASS (routing + parallel custom specialists), Cloud fallback PASS (retained), and environment limitations.
