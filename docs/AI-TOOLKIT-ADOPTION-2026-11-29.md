# AI engineering toolkit adoption

Status: research only; no third-party software installed or approved.

## Candidates
- ECC (https://github.com/affaan-m/ECC): MIT; selective Cursor rules and agents; beta adapter, no assumed feature parity. AgentShield: review source and pin verified release before executing.
- Playwright, Semgrep, Gitleaks, OWASP ZAP, Promptfoo: inventory existing coverage before adding dependencies; scan only authorized isolated targets.
- Ollama, Vercel AI SDK, LangGraph: evaluate local hardware, licensing, provider costs, privacy and need before adopting. No autonomous financial transactions or health advice.
- SignuDoc and AutoClip: separate business utility research, no runtime integration.

## Mandatory gates
1. Inventory manifests, existing rules, CI and prior toolkit registers.
2. Pin upstream commit and package integrity; review license, dependencies, scripts, hooks, network access and trust boundaries. No remote bootstrap scripts or global hooks.
3. Trial in disposable synthetic-data sandbox without production credentials. Compare baseline and post-adoption tests, token costs and task quality.
4. Adopt only useful reviewed components in a draft PR. Never grant external agents production access or bypass branch protections.
5. Keep Yara beta and deployment last, after roadmap completion and adversarial security testing. Preserve existing release gates for every app.

## AI product constraints
Yara: read-only insights and education initially; deterministic ledger remains authoritative. Rota: deterministic pay calculations authoritative. Kiki: non-diagnostic informational assistance, no sensitive records sent to unapproved providers. Salon: owner approval for bookings and actions. My Day: optional planning assistance, privacy by default.

No paid service, installation, production deployment or data transfer authorized by this document.
