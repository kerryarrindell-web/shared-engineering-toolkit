# AgentShield hardening and score reconciliation

Date: 2026-11-29 (Europe/London). Scanner: `ecc-agentshield@1.6.0` (isolated CLI).

## Safe fixture trajectory

| Stage | Grade | Score | Critical | High | Notes |
|-------|-------|-------|----------|------|-------|
| Initial research | C | 72 | 2 | 4 | Missing prompt defenses; `Edit(*)` |
| After hardening | A | 99 | 0 | 0 | Residual: medium “No PreToolUse hooks” only |

### Classification of former critical/high findings

| Finding | Class | Resolution |
|---------|-------|------------|
| Missing instruction / data-leakage defenses | Genuine config weakness | Added explicit refuse/never language matching AgentShield patterns |
| Missing role / indirect / harmful defenses | Genuine config weakness | Added role, untrusted content, harmful-output controls |
| `Edit(*)` overly permissive | Genuine permission weakness | Narrowed allows to `research/**`, `docs/**`, `templates/**`; `Edit(*)`/`Write(*)` moved to **ask** |
| Missing deny rules (`rm -rf`, `sudo`, …) | Genuine weakness | Expanded deny list |
| “System prompt extraction” on defensive text | **False positive** | Triggered by phrases like “hidden instructions”; rephrased without weakening policy |
| No PreToolUse hooks | Policy residual | **Not fixed by enabling hooks** — unrestricted hooks are forbidden. Accepted medium residual. |

## Unsafe fixture score reconciliation

| Label | Grade | Score | Cause |
|-------|-------|-------|-------|
| Historical (pre-redaction) | D | 57 | Included secret-shaped OpenAI key literal + `Bash(*)` + auto-run + `npx -y` |
| Current committed fixture | C | 62 | Same structural weaknesses; **secret-shaped literals removed** for GitHub push protection; `API_KEY` placeholder still flagged as hardcoded secret |

Delta safe→unsafe (current): **99 − 62 = 37**. Unsafe remains clearly worse (critical findings retained).

## Dependency isolation

- Install only `ecc-agentshield@1.6.0` with `--ignore-scripts`.
- Do not embed into application `package.json`.
- Optional paid LLM modes (`--opus`, online supply-chain) remain **disabled**.
- npm name `agentshield` remains forbidden (different package).
