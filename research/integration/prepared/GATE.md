# Integration gate (revised 2026-11-29)

## Accepted operational policy

1. **Local Desktop automatic routing and independent parallel custom specialist delegation: PASS** (Yara @ `644ecc8`; see `research/evidence/DESKTOP-ACCEPTANCE-RESULTS.md`).
2. **Verified in-parent specialist routing remains an accepted operational fallback** when native custom-specialist invocation is unavailable (including Cloud Agent Task enum limits), unverified in a workspace, or fails.
3. **Do not claim independent agent execution** unless invocation evidence exists (task card / subagent id / tool record).
4. Before relying on routing in a workspace, verify that `.cursor/rules/shared-task-router.mdc` and the project overlay are present under `.cursor/rules/` with `alwaysApply: true`.

## Isolated remote branches (authorised for this completion)

Kerry authorised isolated toolkit integration branches for Yara (corrected), Sky’s Beauty, Kiki Baby Tracker, Kerry’s Rota & Pay, and My Day (`-my-day-app`), each from the latest **verified development baseline** (not automatic `main` when a newer verified tip exists).

Constraints still binding:

- Toolkit-only diffs (`.cursor/agents/*`, `shared-task-router.mdc`, project overlay).
- No application code, dependency, roadmap, or security-control loss.
- No merge to protected bases, no production deploy, no paid services, no secret exposure, no destructive Git.
- Historical Yara pilot `cursor/shared-toolkit-pilot-3c61` @ `1e13b98` remains for evidence; corrected branch is `cursor/shared-toolkit-integration-e9bd` from `0d64042`.

## Desktop acceptance

Desktop automatic routing verification is **PASS** for the recorded Yara run (`research/evidence/DESKTOP-ACCEPTANCE-RESULTS.md`). In-parent Cloud fallback remains retained. Integration branch merges still require **separate human approval** — Desktop PASS does not authorise merge, deploy, or Yara beta.
