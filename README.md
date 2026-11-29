# shared-engineering-toolkit

Shared AI skills, security, testing, premium motion and engineering standards for Kerry Arrindell applications (Yara, Sky’s Beauty, Kiki Baby Tracker, Kerry’s Rota & Pay, My Day).

## Research branch (current)

`research/ecc-ai-toolkit-20261129` — controlled evaluation of ECC, AgentShield, Promptfoo, Gitleaks, Semgrep, Playwright, Ollama and the Vercel AI SDK.

- Adoption gates: `docs/AI-TOOLKIT-ADOPTION-2026-11-29.md`
- Upstream audit: `docs/UPSTREAM-AUDIT-2026-11-29.md`
- Verification report: `docs/VERIFICATION-REPORT-2026-11-29.md`
- Pins: `research/pins/VERSION-PINS.md`
- Synthetic fixtures: `research/fixtures/`
- Selective ECC Cursor rules (no hooks): `research/ecc-cursor-adapter/`
- Specialist templates: `templates/agents/`
- Safety rule: `templates/cursor/engineering-safety.mdc`

## Local smoke (optional)

Install pinned CLIs in an isolated directory (never into production apps), then:

```bash
chmod +x research/scripts/run-sandbox-smoke.sh
./research/scripts/run-sandbox-smoke.sh
```

## Policy

No production deploy or merge from research alone. Yara beta remains the final roadmap stage after development completion and adversarial security testing.
