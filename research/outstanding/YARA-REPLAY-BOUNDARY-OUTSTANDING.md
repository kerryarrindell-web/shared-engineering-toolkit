# Outstanding work — Yara financial transaction replay boundary

Status: **recorded, not implemented**. No financial product fixes in the toolkit completion pass.  
Yara beta remains the final roadmap stage after development completion and adversarial security testing.

## Assessment sources (reconciled)

| Pass | Observed tip | Branch / context | Notes |
|------|--------------|------------------|-------|
| A — toolkit pilot surface | `1e13b98` | `cursor/shared-toolkit-pilot-3c61` (parent `main` / `0b06367`) | Wrong baseline for product assessment: 1 toolkit commit on main; missing 132 development commits vs assessed tip |
| B — verified development tip | `0d64042` | detached / `feature/phase5-1-rev6-status-idle` | Correct product baseline for integrity review; offline financial sprints A/B/C (`3100af8` / `e21c23a` / `8658328`) are ancestors of this tip |
| Canvas | Pass B | [Yara replay boundary review](https://cursor.com/canvas/store-7ed724e0-8669-4ac2-843d-3f2c3d01b0f8/bf58752b-6487-4d10-854a-633167e39db0) | Findings F1–F9 |

Corrected toolkit integration (config only): `cursor/shared-toolkit-integration-e9bd` from `0d64042`. Historical pilot `cursor/shared-toolkit-pilot-3c61` @ `1e13b98` preserved.

Linked roadmaps: `YARA_ENGINEERING_ROADMAP.md` (HB-2 memory-only gap; PS-3.4 device gates), `YARA_REGRESSION_TEST_PLAN.md` (TXN-02, NET-02…07), `YARA_BACKEND_ARCHITECTURE_CHECKPOINT_1.md` (future webhooks), Decision Register Money Sorter deferral.

## Pass A findings (pilot / main surface) — retain

| ID | Severity | Finding | Roadmap link | Suggested owner path (later) |
|----|----------|---------|--------------|------------------------------|
| YR-01 | High | Unconfirmed financial intent is memory-only; kill/relaunch drops HB-2 key/block; new key can double-post | Engineering roadmap HB-2 persistence candidate | Persist credential-scoped unconfirmed intents (e.g. SecureStore); device verify NET-05 |
| YR-02 | Medium | Transfer rate limiter is in-process only; counts idempotent retries before execute | Closed Beta scale / multi-instance note in `accountTransferRateLimiter.ts` | Shared limiter before multi-instance; optionally exclude pure replays |
| YR-03 | Medium | No provider webhook receipt / forge-replay boundary (acceptable for simulated GYD) | Architecture checkpoint webhook threats | Required before real-money providers |
| YR-04 | Low | Client intent fingerprints use JS number majors | HB-4 whole-GYD | Prefer minor-unit string fingerprints if UI ever leaves whole GYD |
| YR-05 | Coverage | Device TXN-02 / NET-02…07 largely not Passed in RR1 | Regression plan + RR1 | Run physical device money gates before beta |

## Pass B findings (verified tip `0d64042`) — primary backlog

| ID | Severity | Finding | Relation to Pass A / roadmap | Suggested owner path (later) |
|----|----------|---------|------------------------------|------------------------------|
| F1 | High | Transfer / demo-funding evaluate eligibility + ACTIVE **before** idempotent journal lookup; lifecycle change after success can fail same Idempotency-Key even though journal exists | Distinct from YR-01 (server confirmation vs client memory); same failure class as “client believes money did not move” | Mirror `requireActivePot` pattern: allow replay when journal hit; add revoke-recipient / closed-wallet identical-key tests |
| F2 | High | `LEDGER_ACCOUNT_CLOSED` for source **or** destination collapsed to `RECIPIENT_UNAVAILABLE` in HTTP adapter | API honesty / security; compounds F1 | Split sender vs recipient closed mapping; test sender-closed identical-key path |
| F3 | Medium | HB-5 kernel guard only denylists `ledger.internal-transfer` and `ledger.simulated-issuance`; other global scopes (e.g. `wallet.simulated-funding`) accepted for USER/ADMIN at posting boundary | Defense in depth; current HTTP builds account-scoped namespaces | Allowlist account-scoped namespaces; reject USER + global funding scope |
| F4 | Medium | App-layer ACTIVE pre-check can block DEFINER idempotent replay if `alreadyPosted` miss races CLOSED accounts | Contract divergence TS vs SQL (`014_post_ledger_journal_definer.sql` replays before CLOSED) | Race/regression: concurrent loser observes CLOSED after winner commit → must converge replay |
| F5 | Medium | Savings pot movements still require ACTIVE wallet (and pot ledger) before journal replay; archive-only mitigation via `requireActivePot` | Same class as F1 | CLOSED-wallet pot deposit/withdraw identical-key replay tests + ordering fix |
| F6 | Medium | Whole-GYD (`assertWholeGydMinorUnits`) enforced at HTTP DTO only; command / DEFINER accept any positive minors | Aligns with YR-04 / HB-4 | Enforce at command layer; refuse non-multiples of 100 outside HTTP |
| F7 | Low | Transfer rate limit consumes tokens on pure confirmation replays | Overlaps YR-02 (in-process limiter + replay counting) | Exclude `replayed:true` from quota; shared limiter before multi-instance |
| F8 | Low | Pot creation relies on account `FOR UPDATE`; `savings_pots_creation_idempotency_uniq` not mapped to typed fingerprint-aware replay | Defense in depth | Typed replay on creation idempotency uniq without lock |
| F9 | Residual | R1 DEFINER: EXECUTE + chosen `actingOwner=victim` can debit victim; HTTP binds session account | Documented residual; hosted grant posture | Permanent regression: DTOs reject client-supplied actingOwner / sourceAccountId |

## Coverage gaps (do not implement in toolkit pass)

- Replay after lifecycle change (transfer / demo / closed wallet / revoked recipient) — **missing**
- Replay vs rate-limit quota — **missing**
- Kernel reject of non-template global scopes beyond two ledger.* templates — **missing**
- Command-layer whole GYD — **missing**
- Device TXN-02 / NET-02…07 (YR-05) — **outstanding**
- Persistent unconfirmed intents (YR-01) — **outstanding**
- Provider webhook forge-replay (YR-03) — **deferred until real-money providers**

## Kernel strengths (do not regress)

Atomic posting + fingerprint uniqueness; DEFINER ownership for outflows; account-scoped product keys (HB-5) on current HTTP paths; outbox not re-emitted on replay; deferred balance triggers / non-negative liability CHECKs.

## Explicitly out of scope for toolkit completion

- No patches to `yaracard` product / financial code.
- No merge of `cursor/shared-toolkit-pilot-3c61` or `cursor/shared-toolkit-integration-e9bd`.
- No production deploy; no paid services; no secret exposure.
- Outstanding draft PRs on `feature/phase5-1-rev6-status-idle` remain separate workstreams (CSRF forward-port, outbox cap, docs, accessibility, Money Sorter maths, etc.).
