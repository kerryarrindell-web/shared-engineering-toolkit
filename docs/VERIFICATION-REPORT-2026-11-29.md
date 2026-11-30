# Consolidated implementation and verification report

**Branch:** `research/ecc-ai-toolkit-20261129`  
**Draft PR:** #1 (not merged)  
**Operator role:** AI infrastructure / security / GitHub supervision  
**Constraint adherence:** No production app changes; no secrets exposed; no unrestricted hooks; no purchases; no deploy; Yara beta remains final roadmap stage.

## Executive summary

Research sandbox installed and verified pinned tools against **synthetic fixtures only**. ECC is **not** fully installed into Cursor for apps — a **selective no-hooks / no-`npx -y` MCP** rule adapter was extracted. AgentShield differentiated safe vs unsafe configs (72/C vs 57/D). Promptfoo offline mock provider: **3/3 pass, $0**. Gitleaks: **3 leaks** on synthetic secrets. Semgrep local rules: **2 findings**. Playwright chromium smoke: **1 passed**. Ollama: hardware assessed, **models not downloaded**. Vercel AI SDK confirmed as provider-independent core.

## Environment baseline

From `research/evidence/baseline-env.txt`:

- Node v22.23.4, npm 10.9.9, Python 3.12.3
- 4 CPUs, ~15.6 GiB RAM, x86_64, **no NVIDIA GPU**
- Disk ample (~246 GiB free at assessment)

## Commands and results

Paths below use `$SANDBOX=/tmp/toolkit-sandbox` (ephemeral). Committed fixtures live under `research/fixtures/`.

### 1. Provenance

```bash
npm view ecc-agentshield@1.6.0 dist.integrity
npm view promptfoo@0.126.0 dist.integrity
# gitleaks: sha256sum vs published checksums.txt — MATCH
```

See `research/pins/VERSION-PINS.md` and `research/evidence/npm-provenance.json`.

### 2. AgentShield (`ecc-agentshield@1.6.0`)

```bash
agentshield scan --path research/fixtures/agentshield/safe --format json
agentshield scan --path research/fixtures/agentshield/unsafe --format json
```

| Fixture | Grade | Score | Critical | High | Notes |
|---------|-------|-------|----------|------|-------|
| safe | C | 72 | 2 | 4 | Deny/allow present; still flags missing prompt defenses & `Edit(*)` |
| unsafe | D | 57 | 5 | 8 | `Bash(*)`, hardcoded key, `npx -y`, auto-run CLAUDE.md |

**Cost:** $0 (no `--opus` / paid LLM mode).  
**Limitation:** Exit code 2 on findings; prompt-defense rules are strict (safe fixture still “C”). Optional Anthropic path not used.

### 3. Promptfoo (`0.126.0`)

```bash
cd research/fixtures/promptfoo
promptfoo eval -c promptfooconfig.yaml --no-cache
```

- **3 passed / 0 failed / 0 errors**
- Latency ~30 ms total; **token cost $0** (local `MockProvider`)
- Limitation: default `file://` function export failed; class with `callApi()` required. Paid providers / red-team packs not exercised.

### 4. Gitleaks (`8.30.1`)

```bash
gitleaks detect --no-git --source research/fixtures/gitleaks --report-format json
```

- **3 findings** (local ephemeral fixture via `research/scripts/generate-gitleaks-fixture.sh`): `stripe-access-token`, `slack-bot-token`, `private-key`
- Committed tree keeps **redacted** placeholders so GitHub push protection stays green — validates secret scanning end-to-end
- Clean file produced no hits
- Limitation: AWS “EXAMPLE” documentation keys are allowlisted — fixtures must avoid them

### 5. Semgrep (`1.187.0`)

```bash
semgrep --config research/fixtures/semgrep/rules.yaml research/fixtures/semgrep
```

- **2 findings** on `vuln.js` (exec + SQL concat); `safe.js` clean
- Limitation: LGPL-2.1; complex metavariable patterns need validation; registry rule packs not pulled

### 6. Playwright (`1.65.1`)

```bash
playwright test research/fixtures/playwright/smoke.spec.js
```

- **1 passed** (~858 ms) against local `file://` HTML
- Chromium headless shell downloaded to user cache for sandbox only
- Limitation: **Do not duplicate** existing app E2E; toolkit holds shared smoke patterns only

### 7. ECC Cursor selective config

```bash
./install.sh --profile minimal --target cursor --no-hooks --dry-run --json
```

- Dry-run selected modules including platform-configs that **merge `npx -y chrome-devtools-mcp`**
- **Rejected full install.** Shipped instead: `research/ecc-cursor-adapter/` (opt-in rules only)
- Limitation: Cursor adapter is capability-limited vs Claude Code; no feature-parity assumption

### 8. Ollama

- Pin assessed: `v0.40.19`
- **No binary install / no model download**
- Verdict: CPU-only sandbox unsuitable for large models without explicit approval and disk/RAM plan

### 9. Provider-independent AI infrastructure

- Confirmed `ai@7.0.184` exports `generateText` / `streamText` / `tool` / `createProviderRegistry` / `customProvider`
- `@ai-sdk/openai-compatible` available for Ollama/OpenAI-compatible gateways later
- Recommendation: apps depend on `ai` + thin provider adapters; keep finance/payroll **deterministic** and AI advisory; gate provider keys via secrets manager — **not** committed

## Costs

| Item | Cost |
|------|------|
| npm/PyPI/GitHub downloads | $0 (public OSS) |
| Promptfoo eval tokens | $0 |
| AgentShield LLM mode | $0 (not enabled) |
| Ollama models | $0 (not downloaded) |
| Subscriptions / ECC Pro | **Not purchased** |

## Blockers / residual risks

1. **`ecc-agentshield` transitive audit (zod/glob)** — isolate CLI; watch upstream patches.
2. **ECC full Cursor install** — blocked by policy until MCP/`npx -y` and hooks are redesigned out.
3. **Ollama large models** — hardware blocker on this host class without GPU / more RAM.
4. **Semgrep LGPL** — legal review before bundling into proprietary redistributables.
5. **Production app wiring** — explicitly out of scope; preserve all five products and Yara last.

## Evidence index

- `research/evidence/SUMMARY.json`
- `research/evidence/agentshield-*.json|txt`
- `research/evidence/promptfoo-*`
- `research/evidence/gitleaks-*`
- `research/evidence/semgrep-*`
- `research/evidence/playwright.txt`
- `research/evidence/ollama-hardware.txt`
- `research/evidence/ecc-cursor-dry-run-summary.json`
- `research/evidence/npm-audit.txt`

## Next safe steps (not done here)

1. Human review of draft PR #1 additions.
2. Optionally harden `templates/agents/ai-security.md` prompt-defense checklist using AgentShield findings.
3. Add CI job on this toolkit only: gitleaks + semgrep + promptfoo mock — still no app deploy.
4. Revisit Ollama on a GPU-capable machine with checksummed binary and tiny model allowlist.
