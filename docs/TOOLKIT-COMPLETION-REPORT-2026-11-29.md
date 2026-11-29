# Shared engineering toolkit — final correction and completion report

Date: 2026-11-29 (Europe/London)  
Toolkit checkpoint reconciled: `d1b320a5144421ad6c4093631012dc00c84a4e4b`  
Costs: **$0** (no paid services, no production deploy, no merges)

## 1. Corrected Yara baseline

| Item | Value |
|------|-------|
| Verified development tip | `feature/phase5-1-rev6-status-idle` @ `0d64042f0e6c89b5bbe89abd5a6429b442ffebe7` |
| Offline financial sprints | A `3100af8`, B `e21c23a`, C `8658328` — **all ancestors of `0d64042`** (already landed) |
| Wrong pilot (preserved) | `cursor/shared-toolkit-pilot-3c61` @ `1e13b985b45f29e0ba4d4d02ed54ac9230602a2a` (parent `main`) |
| Corrected integration | `cursor/shared-toolkit-integration-e9bd` @ *(pushed tip; parent `0d64042`)* |
| Diff vs baseline | Only `.cursor/agents/*` (8), `shared-task-router.mdc`, `yara-project-overlay.mdc` |

Outstanding draft PRs largely base on `feature/phase5-1-rev6-status-idle` (#27 outbox/admin-gate, #25 CSRF forward-port, #26/#24/#21 docs, #22 a11y, #20 Money Sorter maths, etc.). Not merged by this task.

## 2. Other app integration branches

| App | Verified baseline | Integration branch | Parent SHA |
|-----|-------------------|--------------------|------------|
| Sky’s Beauty | `development/b5-3b-d1-owner-dashboard` | `cursor/shared-toolkit-integration-e9bd` | `aa42eb84f9983f89477cda20426abd10212140c9` |
| Kiki Baby Tracker | `maintenance/v27.1-recent-activity-4` | `cursor/shared-toolkit-integration-e9bd` | `449cacc7e17745c3fefe17b227f3ddd576b6394b` |
| Kerry’s Rota & Pay | `main` (v2.3.1 merge) | `cursor/shared-toolkit-integration-e9bd` | `4e3f612a1439d3e3bf0e50e566be0ab8fecd2715` |
| My Day | `main` (`-my-day-app` xmas-016 freeze) | `cursor/shared-toolkit-integration-e9bd` | `d0b29e3e746fcadac7b23bbf8450770c7eeeb576` |

Each commit is toolkit-only; no application/dependency/roadmap/security-control files changed.

## 3. Toolkit configuration verification

On every integration tip:

- 8 specialist files under `.cursor/agents/`
- `shared-task-router.mdc` with `alwaysApply: true` and revised fallback policy (in-parent accepted; no false independent claims)
- Project overlay with `alwaysApply: true`
- Router language requires verifying rules are loaded in the relevant workspace

**Cloud Agent note:** Custom `.cursor/agents` and project rules for cloned app repos are **not** automatically loaded into *this* Cloud Agent session unless the clone is registered and the workspace is that repo. File presence on disk was verified; Desktop/workspace load must be confirmed when opening each branch locally.

## 4. Independent delegation vs fallback

| Claim | Status |
|-------|--------|
| Independent custom specialist invocation | **Unverified** — no Desktop invocation evidence in this run; remains optional |
| In-parent specialist routing | **Accepted operational fallback** per revised policy |
| Prior replay assessment environment | In-parent only; eight agents / router were **not** loaded in that Cloud session |

## 5. CI and regression

See companion evidence section in the toolkit commit and local check log. No financial product tests were modified. Applicable lightweight checks: toolkit-only diff gates, `alwaysApply` presence, optional app script smoke where dependencies allow without paid services.

## 6. Remaining security risks (not fixed here)

See `research/outstanding/YARA-REPLAY-BOUNDARY-OUTSTANDING.md` — consolidated YR-01…05 + F1–F9 (lifecycle replay failures, persistent unconfirmed intents, authorization/R1 residual, rate limiting, device coverage, HB-5 guard gaps, whole-GYD boundary).

## 7. Outstanding blockers

1. Desktop independent-invocation PASS evidence still absent (optional; does not block in-parent fallback).
2. Financial integrity fixes explicitly deferred — must not ship from toolkit branches.
3. No merge/deploy of integration branches without separate approval.
4. Yara beta still gated on roadmap completion + adversarial security testing.
