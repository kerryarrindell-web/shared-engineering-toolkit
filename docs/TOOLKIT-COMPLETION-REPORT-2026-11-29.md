# Shared engineering toolkit — final correction and completion report

Date: 2026-11-29 (Europe/London)  
Toolkit source checkpoint reconciled: `d1b320a5144421ad6c4093631012dc00c84a4e4b`  
Toolkit completion tip: branch `cursor/shared-toolkit-completion-e9bd` (verify with `git rev-parse origin/cursor/shared-toolkit-completion-e9bd`)
Costs: **$0** (no paid services, no production deploy, no merges)

## 1. Corrected Yara baseline

| Item | Value |
|------|-------|
| Verified development tip | `feature/phase5-1-rev6-status-idle` @ `0d64042f0e6c89b5bbe89abd5a6429b442ffebe7` |
| Offline financial sprints | A `3100af8`, B `e21c23a`, C `8658328` — **all ancestors of `0d64042`** (already landed) |
| Wrong pilot (preserved) | `cursor/shared-toolkit-pilot-3c61` @ `1e13b98` (parent `main`) |
| Corrected integration | `cursor/shared-toolkit-integration-e9bd` @ `644ecc83e9f8700e606473d04e41af224f751e45` (parent `0d64042`) |
| Diff vs baseline | Only `.cursor/agents/*` (8), `shared-task-router.mdc`, `yara-project-overlay.mdc` |

Outstanding draft PRs largely base on `feature/phase5-1-rev6-status-idle` (#27 outbox/admin-gate, #25 CSRF forward-port, #26/#24/#21 docs, #22 a11y, #20 Money Sorter maths, etc.). Not merged by this task.

## 2. Other app integration branches (pushed, not merged)

| App | Verified baseline | Branch | Tip SHA | Parent SHA |
|-----|-------------------|--------|---------|------------|
| Sky’s Beauty | `development/b5-3b-d1-owner-dashboard` | `cursor/shared-toolkit-integration-e9bd` | `a9a55f7eeac41ae10a827649c1acb1e5a4075437` | `aa42eb84f9983f89477cda20426abd10212140c9` |
| Kiki Baby Tracker | `maintenance/v27.1-recent-activity-4` | `cursor/shared-toolkit-integration-e9bd` | `e4b24ae746a54a6de3fecee17a2f172d31ac1586` | `449cacc7e17745c3fefe17b227f3ddd576b6394b` |
| Kerry’s Rota & Pay | `main` (v2.3.1) | `cursor/shared-toolkit-integration-e9bd` | `3b21b5d7a56465a04ce31ae4551d4e55f8148381` | `4e3f612a1439d3e3bf0e50e566be0ab8fecd2715` |
| My Day (`-my-day-app`) | `main` (xmas-016 freeze) | `cursor/shared-toolkit-integration-e9bd` | `2bb6b30ed87a2d7f5eaf92fb1484c4e592463404` | `d0b29e3e746fcadac7b23bbf8450770c7eeeb576` |

Each commit is toolkit-only; no application/dependency/roadmap/security-control files changed.

## 3. Toolkit configuration verification

On every integration tip:

- 8 specialist files under `.cursor/agents/`
- `shared-task-router.mdc` with `alwaysApply: true` and revised fallback policy (in-parent accepted; no false independent claims)
- Project overlay with `alwaysApply: true`
- Router requires verifying rules are loaded in the relevant workspace before relying on routing

**Cloud Agent note:** Custom `.cursor/agents` / project rules for cloned app repos are not automatically loaded into *this* Cloud Agent session. File presence on disk was verified. Open each integration branch as the Cursor project root on Desktop to confirm rules load in that workspace.

## 4. Independent delegation vs fallback

| Claim | Status |
|-------|--------|
| Independent custom specialist invocation (Desktop) | **PASS** — see `research/evidence/DESKTOP-ACCEPTANCE-RESULTS.md` (Yara @ `644ecc8`; agent IDs recorded). Supersedes earlier “unverified” row for Desktop only. |
| In-parent specialist routing | **Accepted operational fallback** (retained for Cloud / unavailable Task types) |
| Cloud custom Task types | **Limited** — platform enum may reject project agent names; fallback required |
| Prior Cloud replay assessment environment | In-parent only at that time; Desktop later verified independent specialists |

## 5. CI and regression results

| Check | Result | Notes |
|-------|--------|-------|
| Toolkit-only diff gate (all 5 apps) | **PASS** | Diff vs parent = `.cursor/**` only |
| Secret-pattern scan of toolkit diff | **PASS** (false-positive WARN) | Matched advisory wording inside security specialist markdown (“hardcoded secrets”), not credentials |
| Yara `backend` `typecheck` | **PASS** (exit 0) | After local `npm ci --ignore-scripts` |
| Sky’s Beauty `eslint` lint | **PASS** (0 errors, 1 pre-existing unused-var warning) | |
| Sky’s Beauty `test:admin-auth` | FAIL (pre-existing) | `@/lib` package path resolution; same class of env issue, unrelated to `.cursor` |
| Kiki `npm test` | 149 pass / 1 fail / 10 skip | Failure `allowlist module exists locally and stays gitignored` — **identical on baseline `449cacc`** |
| Rota `node --test` (unit + intelligence) | 117 pass / 6 fail | All 6 failures are `*-browser.cjs` smoke tests — **identical on baseline `4e3f612`** |
| My Day `node --test tests/*.cjs` | 33 pass / 1 fail | `browser.spec.cjs` — **identical on baseline `d0b29e3`** |
| Financial product tests / fixes | **Not run as change surface; not modified** | Explicitly out of scope |

No production CI merges. Remote branches may trigger GitHub Actions on push; results are observational only.

## 6. Remaining security risks (not fixed here)

Consolidated in `research/outstanding/YARA-REPLAY-BOUNDARY-OUTSTANDING.md` (Pass A + B + C; no downgrades without evidence):

- **High:** F1/F2 lifecycle confirmation failures; YR-01 persistent unconfirmed intents; C1 hosted privilege cutover STOPPED; C2 SYSTEM null acting-owner outflow skip; C3 no journal RLS / global idempotency read
- **Medium:** F3 HB-5 guard gaps; F4 ACTIVE-before-DEFINER race; F5 pot CLOSED-wallet; F6 whole-GYD HTTP-only; YR-02/F7 rate limiting; YR-03 webhook boundary; C4 outbox uniqueness; C5 concurrent reversal contract; C6 replay AuthZ non-recheck
- **Low / residual / coverage:** F8 pot-create defense-in-depth; F9 R1 DEFINER residual; YR-04 client fingerprint majors; YR-05 device TXN/NET; C7/C8 kernel/HTTP retry coverage gaps

## 7. Outstanding blockers

1. Desktop independent-invocation — **PASS recorded** (`DESKTOP-ACCEPTANCE-RESULTS.md`); Cloud fallback still required in limited environments.
2. Financial integrity fixes explicitly deferred — must not ship from toolkit branches.
3. No merge/deploy of integration branches without separate approval (draft PRs + final report).
4. Yara beta still gated on roadmap completion + adversarial security testing.

See also `docs/TOOLKIT-FINAL-ACCEPTANCE-REPORT-2026-11-29.md`.

## 8. Constraints respected

No production deployments, merges, paid services, secret exposure, or destructive Git operations. Historical pilot branch preserved.
