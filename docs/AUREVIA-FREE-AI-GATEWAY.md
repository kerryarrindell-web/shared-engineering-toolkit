# Aurevia AI Gateway — research only

Status: NO-GO for live inference or application integration. No provider credentials, paid usage, deployment or production data.

## Candidates
- Groq: https://console.groq.com/docs/rate-limits — verify actual account is free-only, model-specific limits and terms before any request.
- OpenRouter: https://openrouter.ai/pricing — documented free tier 50 requests/day; allow only explicitly zero-priced model routes, no paid fallback or BYOK fees. Recheck pricing and account controls.
- FreeLLM: https://github.com/shihabshahrier/freelm — MIT metadata verified; source, dependency and endpoint audit pending. Disable anonymous providers, racing and key rotation; no rate-limit circumvention.
- OpenCode: https://github.com/anomalyco/opencode — MIT metadata verified; evaluate in isolated synthetic repo with restricted tool permissions and no secrets.
- LiteLLM and Ollama: evaluate only after pinned source/dependency review.

## Mandatory gates
1. Pin commit and dependencies; scan supply chain, licences, network destinations and telemetry.
2. Default disabled. Allowlist exact endpoints and models; no redirects or provider discovery in runtime. Provider-side free-only enforcement is required; client estimates alone cannot guarantee zero spend. Do not upgrade plans or add payment details.
3. Synthetic inputs only; no real customer, health, financial, employee data, credentials or private application source. Never log keys or prompts. Treat model output as untrusted; no autonomous shell, deployment, financial actions or repository writes.
4. Bound requests, output size, timeout and concurrency. Stop on unknown pricing, quota exhaustion, missing verified account controls or billing ambiguity. No paid fallback, retries that circumvent quota, or multiple-account evasion.
5. Mock tests for denial paths, timeouts, quota exhaustion, secret redaction and disabled state before any live smoke. Benchmark coding accuracy, latency and hallucinations with synthetic fixtures. Live smoke only with separately verified free-only account and approved provider terms.
6. Keep Yara closed-beta gates and existing project restrictions unchanged. No production merge or rollout based solely on research. Review all findings before adoption.

## Evidence and limitations
Public repository descriptions and licence metadata checked 2026-12-08; no complete source audit, dependency scan, live API test or performance benchmark completed. No accounts or keys provisioned. Free allowances are changeable and do not extend Codex or Lovable quotas.
