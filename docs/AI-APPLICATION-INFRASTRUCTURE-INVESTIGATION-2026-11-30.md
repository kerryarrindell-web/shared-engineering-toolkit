# AI application & infrastructure investigation (post-integration)

Date: 2026-11-30 (Europe/London)  
Scope: Kerry’s five integrated apps (Yara, Sky’s Beauty, Kiki, Rota & Pay, My Day). **Excludes SignuDoc and AutoClip.**  
Baseline: shared-engineering-toolkit `main` @ `28a591b` (after docs PR #3). Prior research (29 Nov) retained; this pass **extends** it — does not re-run toolkit acceptance or Desktop routing tests.  
Costs this pass: **$0** paid model APIs (web research + docs only).

## Goals

Prioritize free resources, commercial licensing clarity, security, privacy, maintainability, and genuine product benefit. Financial/payroll math stays **deterministic**; AI stays advisory.

---

## 1. Free and affordable AI APIs

| Provider | Free / cheap posture (checked ~Oct–Nov 2026 sources) | Fit for our apps | Privacy / licensing notes | Recommendation |
|----------|------------------------------------------------------|------------------|---------------------------|----------------|
| **Google Gemini API** | Free allowance on eligible Flash models; tools (Search grounding, code exec) may be excluded from free | Salon content helpers; My Day planning; **not** Yara money | Free-tier data may be used for product improvement; paid tier often marked not used for improvement | Prototype only with synthetic data; never send Kiki/Yara PII on free tier |
| **Groq** | Org-wide free request/token caps; fast open-model hosting; OpenAI-compatible base URL | Latency-sensitive chat prototypes | Ordinary inference not retained by default (review current policy); usage metadata retained | Good speed sandbox; shared org limits → one key per environment |
| **OpenRouter `:free`** | ~20 RPM; 50 req/day until ≥$10 lifetime credits, then 1000/day | Model comparison without multi-SDK glue | Prompt may route to third parties; Free plan lacks data-policy routing controls | Use only `:free` fallbacks; treat as untrusted egress |
| **Cloudflare Workers AI** | 10 000 Neurons/day free; then ~$0.011 / 1 000 Neurons on Workers Paid | **Strong fit for Salon** (already Cloudflare) | Inference on CF; some frontier models require Paid/credits | Prefer for Salon when AI is authorised; bind via Worker, not browser keys |
| **Ollama local** | $0 on own hardware; optional Ollama Cloud is paid | Dev/CI mocks; offline privacy | Local API often unauthenticated — bind localhost only | Default for CI + Kerry laptop experiments |
| **LM Studio** | $0 local; optional cloud | Same as Ollama with GUI | Same localhost exposure caution | Optional for Kerry desktop eval |

**Do not activate** paid keys or Workers Paid upgrades without explicit approval. Stop before unapproved charges.

### Affordable paid (only if later approved)

- Gemini Flash-class paid rates are low relative to frontier models (example Flash-lite class ~$0.25/M in / $1.50/M out — verify current SKU).
- Groq GPT-OSS class paid rates are competitive for hosted open weights.
- OpenRouter adds platform fees (documented ~5.5–8%) on top of provider prices — avoid as long-term primary path for production.

---

## 2. Open-source and local models

| Family / tool | License posture (verify at pin time) | Practical use | Hardware |
|---------------|--------------------------------------|---------------|----------|
| **Ollama** + small instruct models | Tool MIT; **model licenses vary** | Local OpenAI-compatible `:11434/v1` | Prior host: ~16 GB RAM, CPU-only → tiny models only; no auto large pulls |
| **gpt-oss** (via Groq / HF / Ollama ecosystem) | Often Apache-2.0 + usage policy — confirm per artifact | Hosted or local open-weight experiments | Prefer hosted Groq for quality/speed without GPU |
| **Llama / Gemma / Qwen instruct** (via Ollama/HF) | Community / restricted licenses differ | Education copy, non-sensitive summarisation | Check commercial terms before Salon marketing copy |
| **llama.cpp / GGUF** | Mostly MIT tooling; model-dependent | Edge experiments | Same hardware limits |

**Rule:** A download button ≠ commercial permission. Record SPDX/license + usage policy in any future pin file before app adoption.

---

## 3. Shared AI infrastructure across apps

Retain prior recommendation; add deployment topology:

```
App feature code
  → Vercel AI SDK (`ai` + `@ai-sdk/openai-compatible` or CF `createAI`)
    → Provider registry (env-selected): mock | ollama | workers-ai | groq | gemini
      → Per-app credentials, budgets, allowlisted models
        → Audit log (provider, model, tokens, tool names) — never secrets/PII dumps
```

| Layer | Shared? | Isolation |
|-------|---------|-----------|
| AI SDK API shape | Yes (TypeScript apps) | Version pin per app when adopted |
| Promptfoo offline suites | Toolkit CI + optional copy | Synthetic fixtures only |
| AgentShield / Gitleaks / Semgrep | Toolkit CI | Do not embed `ecc-agentshield` in app `package.json` |
| Retrieval indexes | **No** | Per-app; default deny cross-app retrieval |
| Tool / MCP allowlists | Pattern shared; lists per-app | No `npx -y` MCP; AgentShield before enable |
| Cloudflare AI binding | Salon (and any future CF app) | Separate CF accounts/envs from Yara |

### Per-app AI product posture (unchanged intent)

| App | Allowed AI role | Forbidden |
|-----|-----------------|-----------|
| **Yara** | Education/insights; read-only suggestions | Authorising money, mutating ledger, sending financial records to unapproved providers |
| **Rota** | Scheduling explanations | Changing pay maths; AI as payroll authority |
| **Kiki** | Non-diagnostic tips | Medical diagnosis; sensitive records to free/unapproved APIs |
| **Salon** | Copy assist, FAQ drafts; owner-approved actions | Silent booking/payment confirmation |
| **My Day** | Optional planning assist | Uploading personal journals to free-tier training policies |

---

## 4. Useful GitHub repositories and libraries

### Adopt / keep (already pinned in toolkit research)

| Repo / package | Why | Pin reference |
|----------------|-----|---------------|
| `vercel/ai` | Provider-independent TS API | `ai@7.0.184` |
| `@ai-sdk/openai-compatible` | Ollama / Groq / CF OpenAI paths | With AI SDK |
| `promptfoo/promptfoo` | Offline eval + red-team config | `0.126.0` (re-pin before new adopt) |
| `affaan-m/agentshield` via `ecc-agentshield` | Agent/MCP config scanning | `1.6.0` — **not** npm `agentshield` |
| `gitleaks/gitleaks`, Semgrep local rules | Secrets / SAST in toolkit CI | See `research/pins/VERSION-PINS.md` |

### Evaluate next (research only — no install this pass)

| Repo | Why | Caution |
|------|-----|---------|
| `NVIDIA/garak` | LLM vulnerability scanner; Ollama/LiteLLM generators | Heavy; run in disposable sandbox |
| `promptfoo` red-team docs / `owasp:llm` presets | Adversarial suites aligned to OWASP LLM Top 10 | Some strategies need remote inference — keep offline plugins first |
| `OWASP/Agent-Security-Regression-Harness` | CI regression for agent/MCP changes | Adopt when any app enables tools |
| `OWASP/Agentic-Threat-Auditor` | Dynamic agent tool-calling audit | Later; after tool-using features exist |
| `BerriAI/litellm` | Multi-provider proxy | Extra hop/ops cost — prefer AI SDK registry first |
| Cloudflare `workers-ai` + AI Gateway docs | Salon path | Binding secrets via Wrangler/CI only |

### Reject / avoid

| Item | Reason |
|------|--------|
| npm `agentshield` (wrong package) | Different product (`tomsun28`) |
| ECC full hooks / `npx -y` MCP | Prior rejection; supply-chain risk |
| Unpinned “latest” model pulls in CI | Non-determinism + surprise cost |

---

## 5. AI cost optimization

1. **Default mock/local** in unit tests and toolkit CI (already $0 Promptfoo).  
2. **Hard caps:** max tokens/request, daily budget env, kill-switch.  
3. **Cache** long system prompts / docs (Gemini implicit cache only on paid paths — don’t rely on free).  
4. **Prefer small models** for classification/routing; escalate only on low confidence.  
5. **Batch** offline evals; never red-team against paid APIs without approval.  
6. **Single egress gateway per app env** with allowlisted model IDs (blocks accidental frontier calls).  
7. **OpenRouter** only for comparison spikes — platform fees make it a poor default production path.  
8. **Workers AI Neurons** — monitor dashboard; fail closed when free allocation exhausted rather than auto-upgrade.

---

## 6. Advanced AI security and adversarial testing

### Already in place (toolkit)

- Promptfoo offline positive + negative fixtures  
- AgentShield synthetic safe/unsafe configs  
- Gitleaks + Semgrep in `Toolkit verify`  
- Product rule: AI cannot authorise money / medical diagnosis / silent bookings  

### Next adversarial programme (before any production AI feature)

| Stage | Action | Gate |
|-------|--------|------|
| A | Expand Promptfoo suites: injection, PII exfil, tool misuse, cross-user, unsafe finance (Yara/Rota) | Offline mocks only |
| B | Optional `garak` scan against **local Ollama** tiny model or mock HTTP | Disposable sandbox; no prod data |
| C | Map findings to OWASP LLM Top 10 + MITRE ATLAS labels in a register | Docs in toolkit |
| D | If tools/MCP enabled: OWASP Agent Security Regression Harness in CI | Fail merge on regression |
| E | Runtime rails (input/output allowlists; NeMo-style dialogue rails only if needed) | Design review + ai-security specialist |

Desktop automatic specialist routing for `ai-security` + `security` + `qa` is **PASS** — use it for any AI feature PR. Do not re-run toolkit acceptance.

---

## 7. Application benefit matrix (honest)

| Idea | Benefit | Earliest safe home | Blocker |
|------|---------|--------------------|---------|
| Salon FAQ / service copy draft | Owner time saved | Salon + Workers AI or local | Owner approval UX; no auto-publish |
| My Day gentle planning hints | Engagement | Local/Ollama or mock | Privacy; free-tier training policy |
| Yara Learn explanations | Education | On-device or approved provider | Must not touch balances; D-AISEC / RoE |
| Rota shift explanation | Clarity | Local mock first | Must not alter pay |
| Kiki tips | Supportive UX | On-device only initially | Non-diagnostic; no health records egress |

---

## 8. Decisions for later authorisation (stop points)

1. Create Cloudflare AI binding + AI Gateway on Salon staging (secrets, Paid plan?).  
2. Download any Ollama model larger than tiny allowlist on Kerry’s machine.  
3. Enable any paid Gemini/Groq/OpenRouter key in app environments.  
4. Merge AI SDK into an application `package.json`.  
5. Run garak/Promptfoo red-team against non-mock providers.

Until those are approved: **research + offline CI only.**

---

## 9. Relation to prior docs

| Prior doc | Status |
|-----------|--------|
| `PROVIDER-INDEPENDENT-AI.md` | Still authoritative for AI SDK choice |
| `SHARED-AI-INFRASTRUCTURE-RESEARCH.md` | Extended by this file’s topology |
| `AI-TOOLKIT-ADOPTION-2026-11-29.md` | Pins/gates unchanged |
| `SECURITY-PORTABILITY-COST-REVIEW-2026-11-29.md` | Desktop specialist independence now **PASS**; other risks remain |
| `research/outstanding/YARA-REPLAY-BOUNDARY-OUTSTANDING.md` | **Preserved** — financial AI must not bypass this register |

SignuDoc and AutoClip remain out of scope.
