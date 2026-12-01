# Provider-independent AI and employment import validation

30 November 2026. Extends the [existing AI investigation](../../docs/AI-APPLICATION-INFRASTRUCTURE-INVESTIGATION-2026-11-30.md). Synthetic fixtures only.

## API and local inference selection

| Candidate | Cost and privacy boundary | Intended use |
| --- | --- | --- |
| [Gemini Developer API](https://ai.google.dev/gemini-api/docs/pricing) | Model-specific free/paid tiers. Google distinguishes product-improvement handling by tier and terms. | Synthetic structured-output evaluation |
| [GroqCloud](https://console.groq.com/docs/rate-limits) | Free limits are model- and organisation-specific. Review [retention exceptions and controls](https://console.groq.com/docs/your-data) before any live use. | Synthetic latency comparison |
| [Cloudflare Workers AI](https://developers.cloudflare.com/workers-ai/platform/pricing/) | 10,000 Neurons/day free, eligible model only. Paid overage $0.011 per 1,000 Neurons plus plan charges where applicable. At 20,000 Neurons/day for 30 days, inference overage alone is $3.30. | Synthetic Salon copy comparison |
| Local llama.cpp + [Qwen2.5-0.5B-Instruct Q4_K_M](https://huggingface.co/Qwen/Qwen2.5-0.5B-Instruct-GGUF) | Apache-2.0 for the cited weights. Record model notices and exact digest before redistribution. | CPU benchmark executed below. |

Use PDF.js and Tesseract.js for extraction and OCR, the existing payroll code for reconciliation, and app-owned policy for inference. The AI SDK is a candidate adapter implementation following the existing toolkit review. Keep SDK and provider code behind the adapter. Benchmark cold startup, time to first usable output, p50/p95 latency, peak RSS, accepted outputs, failure rates and cost per accepted output on the same synthetic corpus. Hosted budget estimate is input tokens × input price plus output tokens × output price in matching billing units, with retries and provider features counted explicitly. Start with bounded context and small models, use per-app quotas, and reserve budget before dispatch. Hosted speed, quality and billed cost were not measured. [gpt-oss-20b](https://help.openai.com/en/articles/11870455-openai-open-weight-models-gpt-oss) is an Apache-2.0 open-weight candidate subject to the published usage policy. Recheck each checkpoint and runtime's licence before adopting or redistributing it.

### CPU benchmark

Synthetic intent classification with Qwen2.5-0.5B-Instruct Q4_K_M, SHA-256 `74a4da8c9fdbcd15bd1f6d01d621410d31c6fc00986f5eb687824e7b93d7a9db`. Ran node-llama-cpp 3.22.4 on Node 24.22.3, CPU-only, four threads, 1,024-token context, eight-token response cap, 12 synthetic messages and zero paid API cost. See `benchmark.mjs` for the fixture and method. Run with the dependency installed in an isolated directory and the local GGUF path as the first argument. Add `--constrained` to run bounded grammar decoding with explicit category definitions.

| Configuration | Exact label acceptance | Init | p50 / p95 | p50 first text | Peak RSS |
| --- | ---: | ---: | ---: | ---: | ---: |
| Prompt only | 5/12 | 1,117 ms | 104 / 188 ms | 68 ms | 803 MiB |
| Label grammar and definitions | 7/12 | 1,327 ms | 88 / 234 ms | 63 ms | 805 MiB |

The constrained result is too inaccurate for automatic booking or payroll decisions. This sample supports retaining deterministic rules for simple classification and evaluating a stronger model on a larger held-out corpus for advisory tasks. Measurements are specific to this runner and corpus. The model and benchmark dependencies are outside application and CI dependencies.

## Deployment boundary and tests

Deploy one router instance per app and environment. Derive principal and classification in trusted server middleware. Separate service identities, provider projects/credentials, cache, storage, retrieval indices, queues, budgets, metrics sink and audit access. Use per-deployment egress allowlists. Keep private payroll, baby, diary, booking and financial data off hosted tiers under the prototype policy. Keep Yara output advisory and tool-free. An application with no approved adapter starts in mock mode. Production adapters require bounded deadlines, bounded output bytes, request and monetary quotas, an operations kill switch and retention review.

The executable prototype accepts an injected adapter, rejects cross-app principals and sends only permitted data to a route. It has no cache, persistence, network code, tool handling or fallback. The tests verify policy decisions with fake adapters, not deployment identity, network isolation, hosted behaviour or adversarial model acceptance. Run `node --test research/engineering-validation/*.test.mjs`.

## BrightHR and Blip

[BrightHR Payroll](https://help.brighthr.com/guides/all-you-need-to-know-about-pay-runs/) publishes individual payslips in employee Pay documents if the employer uses that payroll module. [Blip employee guidance](https://help.brighthr.com/guides/get-started-with-blip-employee/) covers personal work history. [BrightHR payroll transfer guidance](https://help.brighthr.com/guides/managing-your-hr-and-payroll-data-transfer/) describes employer export and payroll transfer. The employer's selected products, personal export permissions and file columns remain unverified. BrightPay is a separate possible payroll route. The [Customer API](https://www.brighthr.com/integrations/customer-api/) advertises employee, Blip clocking and absence data. Its [authentication guide](https://docs.bright.hr/gettingstarted) specifies OAuth2 client credentials, and the [reference](https://docs.bright.hr/api/customer-api-v1) describes the Blip query as organisation-wide. The documented reference lists no payslip endpoint or employee self-service OAuth flow. Rota & Pay uses employee-only files. Employer credentials and organisation-wide queries are out of scope.

The preview accepts one employee's explicitly normalised CSV with the header `employee_id,kind,start_at,end_at,unpaid_break_minutes`. Kind is scheduled, attendance or approved. Timestamps require explicit offsets. Rows remain unconfirmed, with overlap checked within each evidence category and whole-file rejection for mixed employee IDs. Import review must remain separate from payroll-paid hours. The preview never writes to an app. Validate the vendor adapter on a redacted, employee-only export before supporting direct BrightHR or Blip files. Company exports and employer credentials stay outside the importer.

## Yara reconciliation

Use the [governing Yara 2.0 roadmap](https://github.com/kerryarrindell-web/yaracard/blob/feature/phase5-1-rev6-status-idle/docs/product/YARA_2_0_UPDATED_MASTER_ROADMAP_2026-11-17.md) for Phases 1–10 and retain the original 16-workstream strategy. Phases 11–16 remain gated. Use the [replay register](../outstanding/YARA-REPLAY-BOUNDARY-OUTSTANDING.md) for finding-level history. The latest verified merge evidence is development commit `4f88031ba5eba64fd236dd3a98cb57c2b7ebe02f`.

| Finding | Development evidence |
| --- | --- |
| F1, F2, F5 | [#46](https://github.com/kerryarrindell-web/yaracard/pull/46) and [#47](https://github.com/kerryarrindell-web/yaracard/pull/47), close/replay fixes and regression evidence. F1 recipient-resolution HTTP edge remains. |
| F6 | [#48](https://github.com/kerryarrindell-web/yaracard/pull/48), whole-GYD command boundary. Kernel remains minor-unit based. |
| C2 | [#49](https://github.com/kerryarrindell-web/yaracard/pull/49), migration 015 and [green CI](https://github.com/kerryarrindell-web/yaracard/actions/runs/46374283357). Hosted privilege cutover is separate. |
| YR-01, YR-05 | High-priority durable unconfirmed intents plus physical money-path, timeout and relaunch checks. |
| C1, C3, F9 | Hosted least-privilege and tenant confidentiality, including direct database access boundaries. |
| Remaining | F3/F4/F7/F8, C4–C8, YR-02–04 and F1 residual. Keep recovery off pending required side-effect acceptance. External webhook controls precede real-money rails. |

Development and integrations, device acceptance, security evidence and adversarial AI acceptance precede the simulated-money beta as the final release stage. Development CI and these policy tests are insufficient for a beta decision.
