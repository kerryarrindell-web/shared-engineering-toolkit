# Upstream audit — AI engineering toolkit candidates

Date: 2026-11-29 (Europe/London). Scope: research sandbox only. No production credentials, no app repo modifications, no merges, no paid subscriptions.

## Inventory reconciled (this toolkit)

| Path | Role |
|------|------|
| `docs/AI-TOOLKIT-ADOPTION-2026-11-29.md` | Adoption gates (updated by verification report) |
| `templates/agents/{architect,security,qa,financial-integrity,ai-security,release}.md` | Six specialist instruction templates |
| `templates/cursor/engineering-safety.mdc` | Opt-in Cursor safety rules |
| `security/adoption-gate.md`, `testing/release-gate.md`, `projects/roadmap.md`, `AGENTS.md` | Existing gates; Yara beta remains last |
| Apps preserved (not touched) | Yara, Sky’s Beauty, Kiki Baby Tracker, Kerry’s Rota & Pay, My Day |

## Candidate matrix

| Candidate | License | Pin | Install / network | Permissions / hooks | Known issues | Verdict |
|-----------|---------|-----|-------------------|---------------------|--------------|---------|
| ECC (`affaan-m/ECC`, `ecc-universal`) | MIT | 2.2.3 | `install.sh` uses `npm install --ignore-scripts` then Node installer; guided `npx` path exists | Cursor dry-run plans **MCP `npx -y chrome-devtools-mcp`**; hooks optional but dangerous if enabled blindly | Capability-limited Cursor adapter; Pro upsell separate | **Selective rules only** — see `research/ecc-cursor-adapter/`. No hooks. No auto MCP. |
| AgentShield (`ecc-agentshield`) | MIT | 1.6.0 | Local CLI scan; optional `--opus` / online supply-chain / webhooks | Scans configs; sandbox executor can spawn for hook analysis | Transitive `zod`/`glob` audit findings; Anthropic SDK present for optional LLM mode | **Adopt for sandbox scanning**. Never use npm name `agentshield` (typosquat/different package). |
| Promptfoo | MIT | 0.126.0 | Heavy dependency tree; can call paid providers | File/JS providers allow offline eval | Enterprise/cloud share optional | **Adopt for synthetic offline evals**. No paid APIs in fixtures. |
| Gitleaks | MIT | 8.30.1 | Single static Go binary; checksummed release | Filesystem/git scan only | — | **Adopt for secret scanning** of authorized trees. |
| Semgrep | LGPL-2.1 | 1.187.0 | PyPI; may fetch rulesets if using registry configs | Local analysis; `--config` local rules used here | LGPL compliance if distributing binaries | **Adopt with local rules** first; avoid shipping proprietary code into LGPL-linked redistributions without legal review. |
| Playwright | Apache-2.0 | 1.65.1 | Downloads browser binaries from CDN | Browser automation | Overlaps app E2E already on roadmap | **Evaluate / optional shared smoke only** — do not duplicate Kiki/Rota app Playwright suites here. |
| Ollama | MIT | 0.40.19 | Official `install.sh` / large model downloads | Local HTTP server | Hardware: this sandbox CPU-only ~16 GB RAM, **no GPU** | **Do not auto-download models**. Assess host before install. |
| Vercel AI SDK (`ai`) | Apache-2.0 | 7.0.184 | npm library | App-side network via chosen provider | Provider costs external | **Preferred provider-independent TS layer** with `@ai-sdk/openai-compatible` / custom providers. |

## Install script notes

- **ECC `install.sh`**: delegates to `scripts/install-apply.js`; documents `--ignore-scripts` for dependency install. Still can write harness configs and MCP merges — review dry-run JSON before any real install.
- **Ollama `install.sh`**: network bootstrap; prefer checksummed release assets over `curl \| sh` if ever adopted.
- **No production app** received ECC/AgentShield/Promptfoo installs in this research pass.

## Permissions policy for adoption

1. Pin version + verify integrity/checksum.
2. Prefer `--ignore-scripts` / offline fixtures.
3. Never enable unrestricted agent hooks.
4. Never pass production secrets or customer data.
5. Keep Yara beta after roadmap completion + adversarial testing.
