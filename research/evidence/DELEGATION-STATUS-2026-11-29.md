# Automatic routing and delegation status

Recorded: 2026-11-29 (Europe/London).

## Results (authoritative)

| Capability | Result | Evidence |
|------------|--------|----------|
| **Local Desktop automatic specialist routing** | **PASS** | Ordinary payment-replay prompt on Yara @ `644ecc8` selected financial-integrity + security + qa; unnecessary specialists skipped. See `DESKTOP-ACCEPTANCE-RESULTS.md`. |
| **Independent parallel custom specialist delegation (Desktop)** | **PASS** | Native Task agents: FI `930d1ea6-f300-4721-83fb-3d96be9fb402`, Security `89ce20c6-5d57-4d15-addc-b8ac53ff737a`, QA `d46261b1-3751-43a6-966b-a5cf88c07b15`. No fallback required. |
| Custom `.cursor/agents/*` definition correlation | **PASS** | Invoked `subagent_type` values match YAML `name` in project agent files. |
| Cloud automatic routing via always-on router + in-parent specialist checklists (**fallback mode**) | **PASS (retained)** | Cloud run `bc-edd9bbfc-5794-47e1-9b3c-8ac1c1b83c61`: ordinary payment-replay classified correctly; review completed in-parent when custom types unavailable. |
| Built-in Explorer (`explore`) delegation | **OBSERVED** | Task agent `bc-99cd7a7a-4e0f-5265-84ab-9f67204c0d13` (Cloud). |
| Platform `generalPurpose` Task | **OBSERVED** | Task agent `bc-d17afc53-72ac-5dd5-8a9c-9e0490b503a4` (Cloud role matrix). |
| Independent custom project specialists in **Cloud Agent Task enum** | **LIMITED / environment-bound** | Earlier Cloud probe: `Task(subagent_type: "financial-integrity")` rejected (platform enum only). Desktop native Task **does** accept custom types. Do not claim Cloud parity with Desktop. |

## Interpretation

- **Desktop PASS** authorises claims of local automatic routing and independent parallel custom specialist delegation **with the recorded agent IDs**.
- **Cloud fallback PASS remains required policy** for environments that cannot load or invoke project `.cursor/agents` types.
- Built-in Explorer/generalPurpose are **not** substitutes for named project specialists when custom types are available.
- Do not re-run the Desktop acceptance suite unless the router/agents change materially.
