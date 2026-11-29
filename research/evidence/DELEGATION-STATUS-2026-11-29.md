# Automatic routing and delegation status

Recorded: 2026-11-29 (Europe/London). Cloud run: `bc-edd9bbfc-5794-47e1-9b3c-8ac1c1b83c61`.

## Results (authoritative)

| Capability | Result | Evidence |
|------------|--------|----------|
| Cloud automatic routing via always-on router + in-parent specialist checklists (**fallback mode**) | **PASS** | Ordinary payment-replay prompt classified to financial-integrity + security + qa; review completed in parent with explicit non-independent note. Router: `.cursor/rules/shared-task-router.mdc`. |
| Built-in Explorer (`explore`) delegation | **OBSERVED** | Task agent `bc-99cd7a7a-4e0f-5265-84ab-9f67204c0d13` returned Yara replay inventory. |
| Platform `generalPurpose` Task | **OBSERVED** | Task agent `bc-d17afc53-72ac-5dd5-8a9c-9e0490b503a4` returned ordinary-prompt role matrix. |
| Independent custom project specialists (`.cursor/agents/*`) | **UNVERIFIED** | Attempted `Task(subagent_type: "financial-integrity")` → rejected: expected only platform enum (`generalPurpose`, `explore`, `computerUse`, …). No Desktop task-card evidence in this Cloud VM. Docs claim project agents load in Cloud Agents, but this environment’s Task API does not expose custom names as independently invocable types. |

## Interpretation

- **Fallback PASS** means the router policy is followed and specialist checklists run transparently in-parent when independent custom agents cannot be launched.
- Do **not** claim Desktop automatic custom-specialist routing until `docs/CURSOR-DESKTOP-ACCEPTANCE.md` passes.
- Built-in Explorer/generalPurpose are **not** substitutes for named project specialists (`financial-integrity`, `security`, …).
