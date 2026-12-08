# Offline regression verification — 2026-12-08

Tested commit: 6de29496fa6e6b76dc451fd7b666ec1d44e264e9.
Node v22.16.0; `node --test *.test.mjs`: 33 passed, 0 failed, 0 skipped, 0 cancelled; 191.145287 ms. Retrieved via GitHub connector, reconstructed locally, and verified all seven Git blob hashes with git hash-object before execution. Direct clone unavailable because container DNS cannot resolve github.com.

| File | Verified blob |
|---|---|
| gateway.mjs | 103635956f65ba9c77256e3046fd654fec4aa423 |
| gateway.test.mjs | d346cd8ddd2e37e69898720fbd6c8519d7d2bb12 |
| budget.mjs | b50545dcb0f5c5adf08a5e95f19c6b946ff8768c |
| benchmark.mjs | 82326e708f1208bc622a2506b6cc4e2d6bdb32a8 |
| controls.test.mjs | d22d15d83449d8f29aaf6c3e43b132217c540f59 |
| groq-plan.mjs | 3bf08b4575cbf4d3e46d043b2ab2993a9646af3b |
| groq-plan.test.mjs | 38e2d3a84e25e40661661114f085d8a572b38a0f |

17 gateway, 10 controls, 6 planner tests passed. No external API requests, secrets, dependency installation, paid services, Actions jobs or deployments. These are offline tests, not provider performance or billing evidence.

## Live gate: NO-GO
Provider account free-only status, current model availability, terms and quotas remain unverified. Transport absent. Planner timeout and redirect flags are declarative, not enforced by a network client. Ledger assumes trusted pre-provisioned directory and fixed limit; no distributed/crash durability or tamper resistance established. Planner permits duplicate fixture reservations; add one-per-fixture enforcement before benchmark. JSON scorer accepts duplicate JSON keys through JSON.parse; tighten if strict schema required. No production merge. Owner should verify free account plan in console without adding payment details; never send API keys in chat or commit them. Live transport must be reviewed and separately verified before use.
