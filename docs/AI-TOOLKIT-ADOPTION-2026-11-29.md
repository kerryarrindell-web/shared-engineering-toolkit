# AI engineering toolkit adoption

Status: **research verification complete in isolated sandbox** (2026-11-29). Third-party tools were installed only under `/tmp/toolkit-sandbox`. **No production application** (Yara, Sky’s Beauty, Kiki, Rota & Pay, My Day) was modified. Draft PR remains open; nothing merged or deployed.

## Candidates (pinned)

| Tool | Pin | Sandbox verdict |
|------|-----|-----------------|
| ECC | `ecc-universal@2.2.3` | Selective Cursor rules only (`research/ecc-cursor-adapter`). **No hooks. No `npx -y` MCP.** |
| AgentShield | `ecc-agentshield@1.6.0` | Approved for synthetic config scanning. **Not** npm `agentshield`. |
| Promptfoo | `0.126.0` | Approved for offline/mock provider fixtures. |
| Gitleaks | `v8.30.1` | Approved; checksum-verified binary. |
| Semgrep | `1.187.0` | Approved with **local** rules; LGPL note applies. |
| Playwright | `1.65.1` | Optional shared smoke only — do not duplicate app E2E. |
| Ollama | `v0.40.19` | Hardware assessed; **no model download**. |
| Vercel AI SDK | `ai@7.0.184` | Preferred provider-independent TypeScript layer. |

Details: `research/pins/VERSION-PINS.md`, `docs/UPSTREAM-AUDIT-2026-11-29.md`, `docs/VERIFICATION-REPORT-2026-11-29.md`.

## Mandatory gates (unchanged)

1. Inventory manifests, existing rules, CI and prior toolkit registers.
2. Pin upstream commit and package integrity; review license, dependencies, scripts, hooks, network access and trust boundaries. No remote bootstrap scripts or global hooks.
3. Trial in disposable synthetic-data sandbox without production credentials. Compare baseline and post-adoption tests, token costs and task quality.
4. Adopt only useful reviewed components in a draft PR. Never grant external agents production access or bypass branch protections.
5. Keep Yara beta and deployment last, after roadmap completion and adversarial security testing. Preserve existing release gates for every app.

## AI product constraints

Yara: read-only insights and education initially; deterministic ledger remains authoritative. Rota: deterministic pay calculations authoritative. Kiki: non-diagnostic informational assistance, no sensitive records sent to unapproved providers. Salon: owner approval for bookings and actions. My Day: optional planning assistance, privacy by default.

No paid service, production deployment, unrestricted hooks or customer-data transfer is authorized by this document. Sandbox installs do not constitute production approval.
