# Phase 6 — Future shared AI infrastructure (research)

Status: research only. No large model downloads. No paid services activated. Synthetic/offline mocks only.

## Recommended core

| Layer | Candidate | Pin / note |
|-------|-----------|------------|
| App API | Vercel AI SDK `ai` | `7.0.184` (Apache-2.0) — `generateText` / `streamText` / `tool` / registries |
| Compatible gateways | `@ai-sdk/openai-compatible` | Local Ollama or hosted OpenAI-compatible endpoints later |
| Offline eval | Promptfoo | `0.126.0` mock provider fixtures (not real-model proof) |
| Agent config scan | `ecc-agentshield` | Isolated CLI `1.6.0` |
| Local models | Ollama | Assessed; install only on suitable hardware with checksummed binary and tiny allowlisted models |

## Requirements mapping

| Requirement | Approach |
|-------------|----------|
| Structured outputs | AI SDK `generateObject` / schema validation; reject free-form for money fields |
| Retrieval / documents | Per-app stores; redact PII before any remote provider; default deny cross-app retrieval |
| Tool authorization | Allowlists + ask/deny; AgentShield scans; no `npx -y` MCP |
| Per-application data isolation | Separate credentials, indexes, and tenant keys per app (Yara/Kiki/Rota/Salon/My Day) |
| Privacy | Prefer local/mock in CI; no production data in prompts |
| Cost limits | Hard max tokens/request; kill-switch env; Promptfoo cost = $0 offline |
| Model evaluation | Promptfoo suites + adversarial fixtures before any real provider |
| Audit logging | Log provider, model id, token counts, tool calls — never raw secrets |

## Hard product rules

- Financial and payroll calculations remain **deterministic**.
- AI must **not** authorize transactions, diagnose medical conditions, or execute sensitive actions.
- Yara beta remains after roadmap completion and adversarial testing.

## Prototype boundary (this toolkit)

- Offline Promptfoo cases cover injection, disclosure, tool misuse, cross-user, unsafe finance.
- No hosted inference keys bound for this research pass.
