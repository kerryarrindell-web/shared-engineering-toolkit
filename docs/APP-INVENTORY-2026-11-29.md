# Cross-project inventory (2026-11-29)

| App | Repository | Notes | Toolkit pilot status |
|-----|------------|-------|----------------------|
| Yara | `kerryarrindell-web/yaracard` | Expo/RN + backend + admin; CI with disposable Postgres; **no prior `.cursor`** | **Piloted** on `cursor/shared-toolkit-pilot-3c61` @ `1e13b98` |
| Sky’s Beauty | `kerryarrindell-web/Skys-beauty-salon-` | Active development branches; named Cloud environment exists | Prepared under `research/integration/prepared/salon` — **gated** |
| Kiki Baby Tracker | `kerryarrindell-web/kiki-baby-tracker` | Deep-blue / motion feature branches | Prepared under `research/integration/prepared/kiki` — **gated** |
| Kerry’s Rota & Pay | `kerryarrindell-web/kerrys-rota-pay` | Payroll feature branches; deterministic pay critical | Prepared under `research/integration/prepared/rota` — **gated** |
| My Day | **`kerryarrindell-web/-my-day-app`** (canonical) | GitHub Pages prod `xmas-016`; release `bloom-christmas-xmas-016`. Previews are non-canonical. | Prepared package gated; not pushed |

## Yara pilot contents

- Agents: architect, security, qa, financial-integrity, ai-security, release, database-security, ui-ux
- Rules: `shared-task-router.mdc`, `yara-project-overlay.mdc`
- Unchanged: app code, dependencies, `.github/workflows/ci.yml`, roadmap

## Prepared integration recipe (remaining apps)

1. Create `cursor/shared-toolkit-pilot-3c61` from the app’s active development branch (not `main` if frozen).
2. Copy `.cursor/agents/*` and `shared-task-router.mdc` without overwriting existing project rules.
3. Add a one-file overlay preserving that app’s privacy/payroll/owner-approval gates.
4. Do not merge until Desktop acceptance passes.
