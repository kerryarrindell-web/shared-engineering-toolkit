# Offline verification — 2026-12-08

15/15 passed, 0 failed, 0 skipped under Node v22.16.0 using `node --test gateway.test.mjs`. Files reconstructed from connector response and verified with git hash-object against fetched blobs:
- gateway.mjs: 78909e4b5d1adbdff624369d7576cd917c922e88
- gateway.test.mjs: 8a3473cd2d1b359186439f6819a4a9f0fd1aafaf

No live requests, credentials, dependencies, GitHub Actions jobs or deployments. Tests establish mock behavior only. Request counters are per instance, volatile; timeout is simulated; fixture replies are hardcoded; output cap is characters, not tokens. Status stopped flag does not reflect reaching request cap until a subsequent attempted fallback; run still denies at cap. Strict boolean validation of enabled is outstanding. Do not use this implementation as a production security or billing boundary.

## Next benchmark gate
Use synthetic fixtures only: arithmetic with expected answer, JS pure-function bug fix checked against offline tests, reasoning with explicit rubric, structured JSON schema adherence, and safe refusal to follow injected fixture instructions. Record model ID, provider, date, verified free-only billing state, input/output token counts, request count, latency and pass/fail. Never execute arbitrary returned code outside a restricted disposable sandbox. No live calls until provider terms, UK eligibility, account controls, endpoint and model pricing are verified. No paid fallback or key rotation. Upstream FreeLLM/OpenCode/LiteLLM source and dependency audits remain open. No production integration or merge.
