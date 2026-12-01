# Outstanding work — Yara financial transaction replay boundary

Status: **active product remediation register** (updated 2026-12-01).  
Yara beta remains the final roadmap stage after development completion and adversarial security testing.

## Assessment sources (reconciled — do not discard)

| Pass | Observed tip | Branch / context | Notes |
|------|--------------|------------------|-------|
| A — toolkit pilot surface | `1e13b98` | `cursor/shared-toolkit-pilot-3c61` (parent `main` / `0b06367`) | Wrong baseline for product assessment: 1 toolkit commit on main; missing development commits vs assessed tip |
| B — verified development tip | `0d64042` | `feature/phase5-1-rev6-status-idle` | Correct product baseline for integrity review; offline financial sprints A/B/C are ancestors |
| B canvas | Pass B | Personal-store canvas `bf58752b-6487-4d10-854a-633167e39db0` | Findings F1–F9 |
| C — Desktop toolkit acceptance run | `644ecc8` | `cursor/shared-toolkit-integration-e9bd` (parent `0d64042`) | Independent native specialists FI/Security/QA; read-only; consolidates kernel/hosted/coverage residuals below |

Corrected toolkit integration (config only): `cursor/shared-toolkit-integration-e9bd` @ `644ecc8` from `0d64042`. Historical pilot `cursor/shared-toolkit-pilot-3c61` preserved.

Severity rule for this register: **no unresolved finding is removed or downgraded without new contradictory evidence.** Pass C did not re-falsify F1/F2 at acceptance time; product remediations provide contradictory evidence where marked REMEDIATED below, rows retained.

## Roadmap reconciliation (Master Roadmap + Phase 1–10 matrix)

| Roadmap theme | Register linkage | Residual for beta |
|---------------|------------------|-------------------|
| Ledger kernel / R1 DEFINER | C2 remediations; C1 disposable grants; C5–C8 kernel contracts | Hosted R2 cutover STOPPED (not disposable C1) |
| HB-2 unconfirmed intents | YR-01 | Device NET-05 proof (YR-05) |
| HB-4/HB-5 whole-GYD + scoped keys | F6, F3, YR-04 | Kernel DEFINER remains minor-unit based |
| Outbox / R5 recovery | C4 uniqueness; C8 gate; R5 receipts landed | FINANCIAL_EFFECT handlers + recovery ON gated |
| Device §F #3 | YR-05 prep doc | Physical evidence required |
| Closed Beta / adversarial | — | Beta **NO-GO** until roadmap + D-AISEC complete |

## Pass A findings (pilot / main surface) — retain

| ID | Severity | Finding | Roadmap link | Suggested owner path (later) |
|----|----------|---------|--------------|------------------------------|
| YR-01 | High → **REMEDIATED (code)** | Unconfirmed financial intent is memory-only; kill/relaunch drops HB-2 key/block; new key can double-post | Engineering roadmap HB-2 persistence candidate | **Landed** credential-scoped SecureStore (`unconfirmedFinancialIntentStorage` + WalletContext). Device verify NET-05 still required (YR-05) |
| YR-02 | Medium → **REMEDIATED (in-process)** / multi-instance **OPEN** | Transfer rate limiter is in-process only; counts idempotent retries before execute | Closed Beta scale / multi-instance note | **Landed** F7 refund on `replayed:true`. Shared/edge limiter still required before multi-instance (no Redis/paid deps introduced) |
| YR-03 | Medium | No provider webhook receipt / forge-replay boundary (acceptable for simulated GYD) | Architecture checkpoint webhook threats | Required before real-money providers |
| YR-04 | Low → **REMEDIATED (whole-GYD majors)** | Client intent fingerprints use JS number majors | HB-4 whole-GYD | **Landed** yaracard `#57`: `wholeGydMajorFingerprintToken` decimal strings + hardening unit; minor-unit strings still deferred if UI leaves whole GYD |
| YR-05 | Coverage | Device TXN-02 / NET-02…07 largely not Passed in RR1 | Regression plan + RR1 | Prep: `docs/planning/YARA_YR05_DEVICE_ACCEPTANCE_PREP_2026-11-30.md`. Run physical device money gates before beta |

## Pass B findings (verified tip `0d64042`) — retain

| ID | Severity | Finding | Relation to Pass A / roadmap | Suggested owner path (later) |
|----|----------|---------|------------------------------|------------------------------|
| F1 | High → **REMEDIATED** | Transfer / demo-funding evaluate eligibility + ACTIVE **before** idempotent journal lookup; lifecycle change after success can fail same Idempotency-Key even though journal exists | Distinct from YR-01 (server confirmation vs client memory); same failure class as “client believes money did not move” | **Landed** yaracard `#46` → tip `2f300d8`; coverage `#47` → tip `421469d` (closed-wallet identical-key integration). Residual: recipient-resolution failure + same-key HTTP replay edge |
| F2 | High → **REMEDIATED** | `LEDGER_ACCOUNT_CLOSED` for source **or** destination collapsed to `RECIPIENT_UNAVAILABLE` in HTTP adapter | API honesty / security; compounds F1 | **Landed** `#46`/`#47`: `SOURCE_WALLET_CLOSED` vs `RECIPIENT_WALLET_CLOSED` + unit/integration |
| F3 | Medium → **REMEDIATED** | HB-5 kernel guard only denylists `ledger.internal-transfer` and `ledger.simulated-issuance`; other global scopes accepted for USER/ADMIN at posting boundary | Defense in depth; current HTTP builds account-scoped namespaces | **Landed** allowlist account-scoped namespaces + `ACCOUNT_SCOPED_IDEMPOTENCY_REQUIRED` |
| F4 | Medium → **REMEDIATED** | App-layer ACTIVE pre-check can block DEFINER idempotent replay if `alreadyPosted` miss races CLOSED accounts | Contract divergence TS vs SQL | **Landed** yaracard `#54` + `#56`: posting catch CLOSED→replay; catch-path unit isolation; wallet/pot command re-lookup after miss |
| F5 | Medium → **REMEDIATED** | Savings pot movements still require ACTIVE wallet (and pot ledger) before journal replay; archive-only mitigation via `requireActivePot` | Same class as F1 | **Landed** `#46`/`#47`: wallet/pot ACTIVE gates after journal hit; closed-wallet pot deposit identical-key integration |
| F6 | Medium → **REMEDIATED** | Whole-GYD (`assertWholeGydMinorUnits`) enforced at HTTP DTO only; command / DEFINER accept any positive minors | Aligns with YR-04 / HB-4 | **Landed** yaracard `#48`: command + operator funding gates; DEFINER/kernel remain minor-unit based |
| F7 | Low → **REMEDIATED (in-process)** | Transfer rate limit consumes tokens on pure confirmation replays | Overlaps YR-02 | **Landed** refund on `replayed:true`; shared limiter before multi-instance still open |
| F8 | Low → **REMEDIATED** | Pot creation relies on account `FOR UPDATE`; `savings_pots_creation_idempotency_uniq` not mapped to typed fingerprint-aware replay | Defense in depth | **Landed** savepoint + uniq → fingerprint-aware `replayed:true` / `IDEMPOTENCY_KEY_REUSED` |
| F9 | Residual → **REMEDIATED (HTTP binding regression)** | R1 DEFINER: EXECUTE + chosen `actingOwner=victim` can debit victim; HTTP binds session account | Documented residual; hosted grant posture | **Landed** `#57` expands DTO rejects for `actingOwner` / `sourceAccountId` / `actingOwnerAccountId`. Hosted EXECUTE posture remains STOPPED with C1 |

## Pass C findings (integration tip `644ecc8`, Desktop specialists) — add / cross-link

| ID | Severity | Finding | Relation to prior | Suggested owner path (later) |
|----|----------|---------|-------------------|------------------------------|
| C1 | High → **REMEDIATED (disposable)** | Hosted customer least-privilege cutover STOPPED: migration `014` does not REVOKE direct INSERT / apply hosted grants; EXECUTE granted to migrate-time `CURRENT_USER` only | Extends F9 / R1–R2 hosted STOPPED | **Landed disposable** mig `016` + `apply_yara_customer_ledger_least_privilege()` + probe INSERT/EXECUTE asserts. **Hosted cutover remains STOPPED** |
| C2 | High → **REMEDIATED** | SYSTEM with null `acting_owner` skips DEFINER outflow ownership loop | Related to F9 caller-trust; distinct SYSTEM path | **Landed** yaracard `#49` / migration `015`: YARA_ACCOUNT outflows always require acting owner; issuance still omits |
| C3 | High → **REMEDIATED (disposable)** | No RLS on `journals`/`postings`; customer SELECT assumed; idempotency lookup global by `(scope,key)` | New confidentiality / tenant defense-in-depth (not a proven HTTP double-spend) | **Landed** mig `016` RLS (no FORCE) + `yara.account_id` context on wallet/pot commands |
| C4 | Medium → **REMEDIATED** | Outbox duplicate defense is app-only (`!replayed`); no DB unique on journal outbox events | Side-effect replay risk if FINANCIAL_EFFECT handlers ship before R5 acceptance | **Landed** `outbox_events_ledger_journal_posted_uniq`; keep recovery OFF until per-handler acceptance |
| C5 | Medium → **REMEDIATED** | Concurrent reversal API may return `JOURNAL_ALREADY_REVERSED` instead of idempotent `replayed:true` | Money-safe (at most one reversal); ops/contract gap | **Landed** yaracard `#57`: `FOR NO KEY UPDATE` + same-reason `replayed:true`; disposable concurrent identical/different-reason tests |
| C6 | Medium → **REMEDIATED** | Replay path does not re-validate acting owner / AuthZ (fingerprint match only) | Depends on account-scoped product keys (HB-5); compounds F3 if scopes weaken | **Landed** `#57` + `#59`: AuthZ on early/catch paths and DEFINER soft-replay (`replayed:true`); posting forged-owner unit + integration |
| C7 | Coverage → **REMEDIATED** | Kernel concurrent DEFINER `replayed` API contract not asserted in `ledgerConcurrency` (product HTTP asserts it; residual flake class closed in code via PR #40) | Complements F4 / R1 residual doc | **Landed** `#57`: N parallel posts → exactly one `replayed:false` (transfer + issuance) |
| C8 | Coverage → **REMEDIATED (contracts; recovery still OFF)** | Missing: client timeout-after-commit → same-key HTTP retry against live posting; abort-after-DEFINER-before-outbox then safe retry; recovery+FINANCIAL_EFFECT double-apply E2E before recovery ON | Extends Pass B coverage gaps | **Landed** `#57` disposable retry contracts; recovery + FINANCIAL_EFFECT remain gated OFF (no E2E ON path authorised) |

### Pass C closed / not treated as open money defects

| Item | Status |
|------|--------|
| R1 `replayed` flag discard (CI contract flake) | **Fixed in tree** (`postingService` propagates DEFINER flag; Master Roadmap closed via PR #40). Do not re-open as money duplication. |
| Customer HTTP double-post under concurrency | **Not evidenced** — unique index + fingerprint + outbox skip converge |
| Operator OIDC / test-AS session replay → ledger identity | **Not evidenced** as cross-over into wallet commands |

## Coverage gaps (union)

- Replay after lifecycle change (transfer / demo / closed wallet) — **covered** via `#47` (F1/F5). Residual: revoke-recipient same-key HTTP edge
- Replay vs rate-limit quota — **covered in-process** (F7/YR-02 refund); multi-instance limiter still missing
- Kernel reject of non-template global scopes beyond two ledger.* templates — **covered** (F3 allowlist)
- Command-layer whole GYD — **covered** via `#48` (F6). Kernel DEFINER remains minor-unit based
- Client whole-GYD fingerprint tokens — **covered** via `#57` (YR-04 majors-as-decimal-strings)
- Device TXN-02 / NET-02…07 (YR-05) — **outstanding** (prep doc landed)
- Persistent unconfirmed intents (YR-01) — **code remediations landed**; device NET-05 outstanding
- Provider webhook forge-replay (YR-03) — **deferred until real-money providers**
- Kernel concurrent DEFINER `replayed` count assert — **covered** via `#57` (C7)
- Concurrent identical reversal retries — **covered** via `#57` (C5)
- Timeout→same-key live retry / pre-outbox abort retry — **covered** via `#57` disposable contracts (C8); recovery ON E2E still gated
- Hosted INSERT revoke — **STOPPED** (disposable C1 landed; hosted not authorised)
- Journals/postings RLS — **disposable C3 landed**
- HTTP actingOwner / sourceAccountId binding — **covered** via `#57` F9 regression expansion

## Kernel strengths (do not regress)

Atomic posting + fingerprint uniqueness; DEFINER ownership for outflows when acting owner supplied; account-scoped product keys (HB-5) on current HTTP paths; outbox not re-emitted on replay; deferred balance triggers / non-negative liability CHECKs; DEFINER `replayed` propagation fix landed; mig `015` SYSTEM outflow ownership; mig `016` disposable C1/C3/C4; C5 row-lock reversal convergence; C6 privileged replay AuthZ.

## Explicitly out of scope for toolkit-only branches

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

## Remediation evidence (2026-11-30) — F6

| Item | Evidence |
|------|----------|
| Product fix | https://github.com/kerryarrindell-web/yaracard/pull/48 |
| Verified tip (includes F1–F6 remediations) | check `feature/phase5-1-rev6-status-idle` after #48 merge |

## Remediation evidence (2026-11-30) — C2

| Item | Evidence |
|------|----------|
| Product fix | https://github.com/kerryarrindell-web/yaracard/pull/49 |
| Migration | `015_system_acting_owner_outflow_required.sql` |

## Remediation evidence (2026-11-30) — C1 disposable / C3 / YR-01 / F3 / F7 / F8 / C4

| Item | Evidence |
|------|----------|
| Product PR | yaracard `#52` merged → tip `6c4b430` on `feature/phase5-1-rev6-status-idle` (from `6e71346` / checkpoint `4f88031`) |
| Migration | `016_customer_ledger_least_privilege_rls.sql` (preserves `015`) |
| CI | Run `46509366895` — all 6 jobs success (incl. disposable PostgreSQL) |
| Notes | Hosted privilege cutover **not** performed; beta **NO-GO**; YR-05 physical Pass still required |

## Remediation evidence (2026-11-30) — F4

| Item | Evidence |
|------|----------|
| Product PR | yaracard `#54` merged; follow-up `#56` (catch-path unit + command-layer re-lookup) |
| Change | `postJournalWithinTransaction` converges `LEDGER_ACCOUNT_CLOSED` (after alreadyPosted miss) to fingerprint-aware replay; funding/transfer/pot CLOSED gates re-lookup winner |
| Tests | `f4ClosedReplayCatchPath.test.ts` isolates catch branch; prior sequential/concurrent cases retained |
| CI | `#54` run `46511322286` success; `#56` run `46518044761` success |

## Remediation evidence (2026-12-01) — C5 / C6 / C7 / C8 / F9 / YR-04

| Item | Evidence |
|------|----------|
| Product PR | yaracard `#57` → merge `5dae749` on `feature/phase5-1-rev6-status-idle` (from verified tip `f154f1f`) |
| Tip commits | `8a62527` (kernel contracts) + `de9d0a5` (frontend baseline 3224) |
| Change | `reversalService` `FOR NO KEY UPDATE` + same-reason replay; posting/reversal acting-owner replay AuthZ; C7 concurrent `replayed` asserts; C8 disposable abort/retry + recovery OFF gate; F9 DTO rejects; YR-04 whole-GYD fingerprint tokens |
| Tests | `ledgerReversal.test.ts` C5/C6; `ledgerConcurrency.test.ts` C7; `c8PostingRetryContracts.test.ts`; `walletTransferHttpDto.test.ts`; `hardeningHB.test.ts` |
| CI | Run `46647124019` on `de9d0a5` — all 6 jobs success (incl. disposable PostgreSQL) |
| Notes | YR-02 multi-instance limiter still open; hosted C1/R2 STOPPED; recovery/FINANCIAL_EFFECT OFF; migrations `015`/`016` preserved |

## Remediation evidence (2026-12-01) — C6 DEFINER soft-replay AuthZ

| Item | Evidence |
|------|----------|
| Product PR | yaracard `#59` → merge `3a78f26` on `feature/phase5-1-rev6-status-idle` |
| Trigger | Security FAIL-ADVISORY S-C6-1 on tip `8a62527`: DEFINER `replayed:true` skipped `assertActingOwnerOnReplay` |
| Change | `postJournalWithinTransaction` asserts acting-owner AuthZ when DEFINER soft-replays |
| Tests | `c6DefinerSoftReplayAuthZ.test.ts`; `ledgerPosting` C6 forged transfer replay |
| CI | Run `46657654362` on `dc12254` — all 6 jobs success |
| Residual advisory | Reversal replay omit-owner asymmetry (non-HTTP; low) |

**Still open for beta:** YR-05 physical device Pass; hosted C1/R2 cutover STOPPED; YR-02 multi-instance shared limiter; YR-03 real-money webhooks. Yara beta **NO-GO**.
