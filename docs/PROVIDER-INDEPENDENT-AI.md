# Provider-independent AI infrastructure (research)

## Recommendation

Use the **Vercel AI SDK** (`ai@7.0.184`, Apache-2.0) as the application-facing TypeScript API:

- `generateText` / `streamText` / `tool` / `embed`
- `createProviderRegistry` / `customProvider` for multi-backend routing
- `@ai-sdk/openai-compatible` for OpenAI-compatible gateways (including a future local Ollama endpoint)

Keep **business-critical money and payroll math outside the model**. AI output is advisory for Yara/Rota; deterministic ledgers and calculators remain authoritative.

## Why not hard-wire one vendor

| Approach | Pros | Cons |
|----------|------|------|
| Direct OpenAI/Anthropic SDKs only | Simple | Lock-in; harder offline/test doubles |
| AI SDK + adapters | One app API; swap providers | Must still budget tokens and review egress |
| Ollama-only | Privacy / offline | Hardware limits; model quality variance |

## Sandbox observations

- Core `ai` package loads without credentials.
- No paid API calls were made in this research pass.
- Ollama on the evaluation host: CPU-only, ~16 GB RAM, no GPU → unsuitable for automatic large-model pulls.

## Adoption rules for apps (future PRs)

1. Add `ai` only when a concrete feature needs it; pin exact versions.
2. Inject provider via env (never commit keys); support a mock provider in tests (Promptfoo file provider pattern).
3. Deny network to model providers from CI unless explicitly opted in.
4. Run AgentShield on agent/MCP configs before enabling tools.
5. Do not send Kiki/Yara sensitive records to unapproved providers.
