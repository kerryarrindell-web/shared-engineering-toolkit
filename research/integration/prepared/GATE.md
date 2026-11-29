# Integration gate (revised 2026-11-29)

## Accepted operational policy

1. **Verified in-parent specialist routing is an accepted operational fallback** when native custom-specialist invocation is unavailable, unverified on Desktop, or fails.
2. **Independent custom specialist invocation remains optional** pending actual Desktop capability verification with invocation evidence (task card / subagent id / tool record).
3. **Do not claim independent agent execution** unless that evidence exists.
4. Before relying on routing in a workspace, verify that `.cursor/rules/shared-task-router.mdc` and the project overlay are present under `.cursor/rules/` with `alwaysApply: true`.

## Isolated remote branches (authorised for this completion)

Kerry authorised isolated toolkit integration branches for Yara (corrected), Sky’s Beauty, Kiki Baby Tracker, Kerry’s Rota & Pay, and My Day (`-my-day-app`), each from the latest **verified development baseline** (not automatic `main` when a newer verified tip exists).

Constraints still binding:

- Toolkit-only diffs (`.cursor/agents/*`, `shared-task-router.mdc`, project overlay).
- No application code, dependency, roadmap, or security-control loss.
- No merge to protected bases, no production deploy, no paid services, no secret exposure, no destructive Git.
- Historical Yara pilot `cursor/shared-toolkit-pilot-3c61` @ `1e13b98` remains for evidence; corrected branch is `cursor/shared-toolkit-integration-e9bd` from `0d64042`.

## Desktop acceptance

Desktop automatic routing verification (`docs/CURSOR-DESKTOP-ACCEPTANCE.md`) remains useful evidence for optional independent invocation. It is **not** a blocker for in-parent fallback operation or for creating the authorised isolated integration branches above.
