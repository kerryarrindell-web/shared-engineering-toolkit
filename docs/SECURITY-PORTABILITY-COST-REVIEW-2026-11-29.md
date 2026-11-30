# Remaining security risks, portability and AI costs

## Security (remaining)

| Risk | Status | Mitigation / next |
|------|--------|-------------------|
| Custom specialist independence on Desktop | **PASS** (2026-11-29 Desktop; evidence `DESKTOP-ACCEPTANCE-RESULTS.md`) | Retain Cloud fallback; sync router wording via optional PRs |
| Yara HB-2 memory-only unconfirmed intents | Outstanding (YR-01) | App backlog; not toolkit |
| AgentShield residual: no PreToolUse hooks | Accepted | Hooks remain forbidden |
| `ecc-agentshield` transitive vulns | Isolated CLI only | Never embed in app package.json |
| ECC full install / `npx -y` MCP | Rejected | Selective rules only |
| In-process transfer rate limits (Yara) | Outstanding (YR-02) | Before multi-instance |
| Real-money webhooks absent | Expected for simulated GYD | Before real money |
| Cloud Agent spend | Plan usage | Keep offline mocks; no paid model downloads |

## Configuration portability

| Artifact | Portable? | Notes |
|----------|-----------|-------|
| `.cursor/agents/*.md` | Yes | Copy via prepare script / prepared packages |
| `shared-task-router.mdc` | Yes | alwaysApply |
| Project overlays | Per-app | Prepared under `research/integration/prepared/*/rules/` |
| User `~/.cursor/agents` | Editor / self-hosted only | Hosted Cloud Agents do **not** read home-folder agents (docs) |
| Sandbox npm tools | Not portable into apps | Pins documented; CI reinstalls pinned versions |
| Promptfoo mock suites | Toolkit-only | Not proof of production model safety |

## Actual AI usage costs (this research stream)

| Item | Cost |
|------|------|
| Promptfoo offline evals (local + CI) | **$0** model spend |
| AgentShield / Gitleaks / Semgrep / Playwright smoke | **$0** LLM |
| Ollama models | **Not downloaded** |
| Paid Cursor Cloud / Desktop agent tokens | Billed to Cursor plan for this Cloud Agent conversation — **no separate paid API keys activated** |
| GitHub Actions | Standard Actions minutes for `Toolkit verify` |

Policy remains: stop before unapproved charges; no production credentials; mock providers for fixtures.
