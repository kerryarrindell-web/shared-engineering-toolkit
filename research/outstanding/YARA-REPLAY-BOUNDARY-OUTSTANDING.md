# Outstanding work — Yara financial transaction replay boundary

Status: **recorded, not implemented**. No application code changes in this pass.  
Assessment branch observed: `yaracard` `cursor/shared-toolkit-pilot-3c61` @ `1e13b98` (toolkit overlay only; product code from then-current main).  
Linked roadmaps: `YARA_ENGINEERING_ROADMAP.md` (HB-2 memory-only gap ~143–145; PS-3.4 device gates), `YARA_REGRESSION_TEST_PLAN.md` (TXN-02, NET-02…07), `YARA_BACKEND_ARCHITECTURE_CHECKPOINT_1.md` (future webhooks), Decision Register Money Sorter deferral.

## Findings backlog (do not fix in this toolkit commit)

| ID | Severity | Finding | Roadmap link | Suggested owner path (later) |
|----|----------|---------|--------------|------------------------------|
| YR-01 | High | Unconfirmed financial intent is memory-only; kill/relaunch drops HB-2 key/block; new key can double-post | Engineering roadmap HB-2 persistence candidate | Persist credential-scoped unconfirmed intents (e.g. SecureStore); device verify NET-05 |
| YR-02 | Medium | Transfer rate limiter is in-process only; counts idempotent retries before execute | Closed Beta scale / multi-instance note in `accountTransferRateLimiter.ts` | Shared limiter before multi-instance; optionally exclude pure replays |
| YR-03 | Medium | No provider webhook receipt / forge-replay boundary (acceptable for simulated GYD) | Architecture checkpoint webhook threats | Required before real-money providers |
| YR-04 | Low | Client intent fingerprints use JS number majors | HB-4 whole-GYD | Prefer minor-unit string fingerprints if UI ever leaves whole GYD |
| YR-05 | Coverage | Device TXN-02 / NET-02…07 largely not Passed in RR1 | Regression plan + RR1 | Run physical device money gates before beta |

## Explicitly out of scope now

- No patches to `yaracard` product code.
- No merge of `cursor/shared-toolkit-pilot-3c61`.
- No production deploy; Yara beta remains final after roadmap + adversarial testing.
