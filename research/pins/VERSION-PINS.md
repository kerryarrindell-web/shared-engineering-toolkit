# Version pins and provenance (research sandbox)

Pinned on 2026-11-29 (Europe/London). Integrity values verified via `npm view` before install. Installations used `--ignore-scripts` where practical; tools were then executed only against synthetic fixtures in `/tmp/toolkit-sandbox` (not production apps).

| Tool | Pin | License | Provenance | Integrity / checksum |
|------|-----|---------|------------|----------------------|
| ECC / `ecc-universal` | **2.2.3** (git tag `v2.2.3`) | MIT | npm `ecc-universal` ↔ `affaan-m/ECC` | `sha512-2xDcL0lCJ9O7GTGm5fNqEZuuWsJOkvIi68/QWTho3DbKFta02EoycXFQh7TCrp4M4YFur0vKQOlOon4jgmJ55A==` |
| AgentShield | **`ecc-agentshield@1.6.0`** | MIT | npm `ecc-agentshield` ↔ `affaan-m/agentshield` | `sha512-lpeHG96DtEn7ofq7Iiyvq29piQOwParaiZOdDB206i4ZeCL4yjwT6xN5BSGI4yhCEAN0eO0f9F9hxHLBuRqf/g==` |
| Promptfoo | **0.126.0** | MIT | npm ↔ `promptfoo/promptfoo` release `0.126.0` | `sha512-GllbvPz5KCur5KhOSXrgKCJ+6ofXNpeLowRxuyRaKRZL/gAB5pdxukwj4t8V9+rS3nclq9Qx1LbT3YEm8sxEXg==` |
| Gitleaks | **v8.30.1** linux_x64 | MIT | GitHub release asset | SHA-256 `551f6fc83ea457d62a0d98237cbad105af8d557003051f41f3e7ca7b3f2470eb` (matches `gitleaks_8.30.1_checksums.txt`) |
| Semgrep | **1.187.0** | LGPL-2.1 | PyPI | Installed via `pip install --user semgrep==1.187.0` |
| Playwright | **`@playwright/test@1.65.1`** | Apache-2.0 | npm ↔ `microsoft/playwright` | `sha512-y+NCIRm2LvY4slUVWvGh1nujJ8RF/hEisIsq2mtUPgdQC4L701bq5hZGMhrpeXjACvwvO9tj5dJqhvM6TP9lbw==` |
| Ollama | **v0.40.19** assessed only | MIT | GitHub release | Binary/models **not** installed; hardware assessment only |
| Vercel AI SDK | **`ai@7.0.184`** | Apache-2.0 | npm ↔ `vercel/ai` | `sha512-IiRPrPtvbc6xhkDCsj3xsTXrCvQWYZdHs+KXKQmvAMcQ/x62qFVD2lQE9EkZkUPxhWTzf1n70B2SUPS9qHR6lA==` |
| OpenAI-compatible adapter | **`@ai-sdk/openai-compatible`** (resolved with sandbox install) | Apache-2.0 | npm | Used for provider-independence investigation |

## Critical naming trap

- npm package **`agentshield@0.1.0`** resolves to **`tomsun28/agentshield`** (Apache-2.0) — **different product**. Do **not** install it.
- Correct package for Affaan’s scanner: **`ecc-agentshield`**.

## npm audit (sandbox tree, informational)

Sandbox `npm audit` reported vulnerable transitive packages including `minimatch`/`glob` and `zod` under `ecc-agentshield` (high: GHSA-mrhx-c7xc-m3w5, no fix at pin time). Treat as adoption risk: isolate CLI use; do not embed into production app dependency trees until upstream patches.
