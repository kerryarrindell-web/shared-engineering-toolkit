# Outstanding work — Yara financial transaction replay boundary

Status: **recorded, not implemented**. No financial product fixes in the toolkit completion / final-acceptance pass.  
Yara beta remains the final roadmap stage after development completion and adversarial security testing.

## Assessment sources (reconciled — do not discard)

| Pass | Observed tip | Branch / context | Notes |
|------|--------------|------------------|-------|
| A — toolkit pilot surface | `1e13b98` | `cursor/shared-toolkit-pilot-3c61` (parent `main` / `0b06367`) | Wrong baseline for product assessment: 1 toolkit commit on main; missing development commits vs assessed tip |
| B — verified development tip | `0d64042` | `feature/phase5-1-rev6-status-idle` | Correct product baseline for integrity review; offline financial sprints A/B/C are ancestors |
| B canvas | Pass B | Personal-store canvas `bf58752b-6487-4d10-854a-633167e39db0` | Findings F1–F9 |
| C — Desktop toolkit acceptance run | `644ecc8` | `cursor/shared-toolkit-integration-e9bd` (parent `0d64042`) | Independent native specialists FI/Security/QA; read-only; consolidates kernel/hosted/coverage residuals below |

Corrected toolkit integration (config only): `cursor/shared-toolkit-integration-e9bd` @ `644ecc8` from `0d64042`. Historical pilot `cursor/shared-toolkit-pilot-3c61` preserved.

Severity rule for this register: **no unresolved finding is removed or downgraded without new contradictory evidence.** Pass C did not re-falsify F1/F2 at acceptance time; product remediations `#46`/`#47` (2026-11-30) provide contradictory evidence for F1/F2/F5 only — marked REMEDIATED below, rows retained.

## Pass A findings (pilot / main surface) — retain

| ID | Severity | Finding | Roadmap link | Suggested owner path (later) |
|----|----------|---------|--------------|------------------------------|
| YR-01 | High | Unconfirmed financial intent is memory-only; kill/relaunch drops HB-2 key/block; new key can double-post | Engineering roadmap HB-2 persistence candidate | Persist credential-scoped unconfirmed intents (e.g. SecureStore); device verify NET-05 |
| YR-02 | Medium | Transfer rate limiter is in-process only; counts idempotent retries before execute | Closed Beta scale / multi-instance note in `accountTransferRateLimiter.ts` | Shared limiter before multi-instance; optionally exclude pure replays |
| YR-03 | Medium | No provider webhook receipt / forge-replay boundary (acceptable for simulated GYD) | Architecture checkpoint webhook threats | Required before real-money providers |
| YR-04 | Low | Client intent fingerprints use JS number majors | HB-4 whole-GYD | Prefer minor-unit string fingerprints if UI ever leaves whole GYD |
| YR-05 | Coverage | Device TXN-02 / NET-02…07 largely not Passed in RR1 | Regression plan + RR1 | Run physical device money gates before beta |

## Pass B findings (verified tip `0d64042`) — retain

| ID | Severity | Finding | Relation to Pass A / roadmap | Suggested owner path (later) |
|----|----------|---------|------------------------------|------------------------------|
| F1 | High → **REMEDIATED** | Transfer / demo-funding evaluate eligibility + ACTIVE **before** idempotent journal lookup; lifecycle change after success can fail same Idempotency-Key even though journal exists | Distinct from YR-01 (server confirmation vs client memory); same failure class as “client believes money did not move” | **Landed** yaracard `#46` → tip `2f300d8`; coverage `#47` → tip `421469d` (closed-wallet identical-key integration). Residual: recipient-resolution failure + same-key HTTP replay edge |
| F2 | High → **REMEDIATED** | `LEDGER_ACCOUNT_CLOSED` for source **or** destination collapsed to `RECIPIENT_UNAVAILABLE` in HTTP adapter | API honesty / security; compounds F1 | **Landed** `#46`/`#47`: `SOURCE_WALLET_CLOSED` vs `RECIPIENT_WALLET_CLOSED` + unit/integration |
| F3 | Medium | HB-5 kernel guard only denylists `ledger.internal-transfer` and `ledger.simulated-issuance`; other global scopes accepted for USER/ADMIN at posting boundary | Defense in depth; current HTTP builds account-scoped namespaces | Allowlist account-scoped namespaces; reject USER + global funding scope |
| F4 | Medium | App-layer ACTIVE pre-check can block DEFINER idempotent replay if `alreadyPosted` miss races CLOSED accounts | Contract divergence TS vs SQL | Race/regression: concurrent loser observes CLOSED after winner commit → must converge replay |
| F5 | Medium → **REMEDIATED** | Savings pot movements still require ACTIVE wallet (and pot ledger) before journal replay; archive-only mitigation via `requireActivePot` | Same class as F1 | **Landed** `#46`/`#47`: wallet/pot ACTIVE gates after journal hit; closed-wallet pot deposit identical-key integration |
| F6 | Medium → **REMEDIATED** | Whole-GYD (`assertWholeGydMinorUnits`) enforced at HTTP DTO only; command / DEFINER accept any positive minors | Aligns with YR-04 / HB-4 | **Landed** yaracard `#48`: command + operator funding gates; DEFINER/kernel remain minor-unit based |
| F7 | Low | Transfer rate limit consumes tokens on pure confirmation replays | Overlaps YR-02 | Exclude `replayed:true` from quota; shared limiter before multi-instance |
| F8 | Low | Pot creation relies on account `FOR UPDATE`; `savings_pots_creation_idempotency_uniq` not mapped to typed fingerprint-aware replay | Defense in depth | Typed replay on creation idempotency uniq without lock |
| F9 | Residual | R1 DEFINER: EXECUTE + chosen `actingOwner=victim` can debit victim; HTTP binds session account | Documented residual; hosted grant posture | Permanent regression: DTOs reject client-supplied actingOwner / sourceAccountId |

## Pass C findings (integration tip `644ecc8`, Desktop specialists) — add / cross-link

Specialists: FI `930d1ea6-…`, Security `89ce20c6-…`, QA `d46261b1-…` (read-only). Parent chat `c65c291b-…`.

| ID | Severity | Finding | Relation to prior | Suggested owner path (later) |
|----|----------|---------|-------------------|------------------------------|
| C1 | High | Hosted customer least-privilege cutover STOPPED: migration `014` does not REVOKE direct INSERT / apply hosted grants; EXECUTE granted to migrate-time `CURRENT_USER` only | Extends F9 / R1–R2 hosted STOPPED | Complete G2H-style hosted REVOKE INSERT + GRANT EXECUTE; negative SQLSTATE suite |
| C2 | High → **REMEDIATED** | SYSTEM with null `acting_owner` skips DEFINER outflow ownership loop | Related to F9 caller-trust; distinct SYSTEM path | **Landed** yaracard `#49` / migration ``015``: YARA_ACCOUNT outflows always require acting owner; issuance still omits |
| C3 | High | No RLS on `journals`/`postings`; customer SELECT assumed; idempotency lookup global by `(scope,key)` | New confidentiality / tenant defense-in-depth (not a proven HTTP double-spend) | RLS or remove broad SELECT; never accept client-supplied scope |
| C4 | Medium | Outbox duplicate defense is app-only (`!replayed`); no DB unique on journal outbox events | Side-effect replay risk if FINANCIAL_EFFECT handlers ship before R5 acceptance | Unique constraint or equivalent; keep recovery OFF until per-handler acceptance |
| C5 | Medium | Concurrent reversal API may return `JOURNAL_ALREADY_REVERSED` instead of idempotent `replayed:true` | Money-safe (at most one reversal); ops/contract gap | Concurrent identical reversal test + preferred replay contract |
| C6 | Medium | Replay path does not re-validate acting owner / AuthZ (fingerprint match only) | Depends on account-scoped product keys (HB-5); compounds F3 if scopes weaken | Keep scopes server-owned; consider AuthZ re-check on replay for privileged callers |
| C7 | Coverage | Kernel concurrent DEFINER `replayed` API contract not asserted in `ledgerConcurrency` (product HTTP asserts it; residual flake class closed in code via PR #40) | Complements F4 / R1 residual doc | N parallel posts → exactly one `replayed:false` |
| C8 | Coverage | Missing: client timeout-after-commit → same-key HTTP retry against live posting; abort-after-DEFINER-before-outbox then safe retry; recovery+FINANCIAL_EFFECT double-apply E2E before recovery ON | Extends Pass B coverage gaps | Add before enabling recovery / real-money side effects |

### Pass C closed / not treated as open money defects

| Item | Status |
|------|--------|
| R1 `replayed` flag discard (CI contract flake) | **Fixed in tree** (`postingService` propagates DEFINER flag; Master Roadmap closed via PR #40). Do not re-open as money duplication. |
| Customer HTTP double-post under concurrency | **Not evidenced** — unique index + fingerprint + outbox skip converge |
| Operator OIDC / test-AS session replay → ledger identity | **Not evidenced** as cross-over into wallet commands |

## Coverage gaps (union — do not implement in toolkit pass)

- Replay after lifecycle change (transfer / demo / closed wallet) — **covered** via `#47` (F1/F5). Residual: revoke-recipient same-key HTTP edge
- Replay vs rate-limit quota — **missing** (F7/YR-02)
- Kernel reject of non-template global scopes beyond two ledger.* templates — **missing** (F3)
- Command-layer whole GYD — **covered** via `#48` (F6). Kernel DEFINER remains minor-unit based
- Device TXN-02 / NET-02…07 (YR-05) — **outstanding**
- Persistent unconfirmed intents (YR-01) — **outstanding**
- Provider webhook forge-replay (YR-03) — **deferred until real-money providers**
- Kernel concurrent DEFINER `replayed` count assert — **missing** (C7)
- Concurrent identical reversal retries — **missing** (C5)
- Timeout→same-key live HTTP retry / pre-outbox abort retry — **missing** (C8)
- Hosted INSERT revoke + RLS — **outstanding** (C1/C3)

## Kernel strengths (do not regress)

Atomic posting + fingerprint uniqueness; DEFINER ownership for outflows when acting owner supplied; account-scoped product keys (HB-5) on current HTTP paths; outbox not re-emitted on replay; deferred balance triggers / non-negative liability CHECKs; DEFINER `replayed` propagation fix landed.

## Explicitly out of scope for toolkit final acceptance

- No patches to `yaracard` product / financial code from toolkit-only branches.
- No merge of integration branches without separate approval.
- No production deploy; no paid services; no secret exposure.
- Outstanding draft product PRs on development remain separate workstreams.

## Remediation evidence (2026-11-30) — F1 / F2 / F5

| Item | Evidence |
|------|----------|
| Product fix | https://github.com/kerryarrindell-web/yaracard/pull/46 → merge `2f300d8` on `feature/phase5-1-rev6-status-idle` |
| Integration coverage | https://github.com/kerryarrindell-web/yaracard/pull/47 → merge `421469d` |
| Verified tip | `421469d` (includes `#46` + `#47`) |
| Specialist review | In-parent FI/Security/QA on `#46` (custom Task enum unavailable that turn; Desktop PASS fallback) |
| CI | Disposable PostgreSQL suite green on both PRs |

**Still open (do not treat as closed):** YR-01…YR-05, F3/F4/F6/F7/F8/F9, C1–C8, device gates, Yara beta **NO-GO**.

## Remediation evidence (2026-11-30) — F6

| Item | Evidence |
|------|----------|
| Product fix | https://github.com/kerryarrindell-web/yaracard/pull/48 |
| Verified tip (includes F1–F6 remediations) | check `feature/phase5-1-rev6-status-idle` after #48 merge |
| CI | Disposable PostgreSQL suite green on #48 |

**Still open:** YR-01…YR-05, F3/F4/F7/F8/F9, C1–C8, device gates. Yara beta **NO-GO**.

## Remediation evidence (2026-11-30) — C2

| Item | Evidence |
|------|----------|
| Product fix | https://github.com/kerryarrindell-web/yaracard/pull/49 |
| Migration | `015_system_acting_owner_outflow_required.sql` |
| Verified tip | post-#49 on `feature/phase5-1-rev6-status-idle` |

**Still open High:** YR-01, C1, C3 (+ device YR-05 coverage). Yara beta **NO-GO**.