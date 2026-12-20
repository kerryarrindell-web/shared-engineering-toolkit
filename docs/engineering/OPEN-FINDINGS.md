# Open toolkit findings

Found by the external review of PR #16 on 20 December 2026. PRE findings predate that PR; VER findings are limits of its verifier. Version 1.1.0 does not close any of them. Closure follows IND-1 to IND-5 of the [standard](STANDARD.md). Sensitive detail is deliberately omitted.

| ID | Severity | Finding | Required remediation | State |
| --- | --- | --- | --- | --- |
| PRE-01 | Medium | Six of the eight files in `templates/agents/` lack the "Review only by default" safeguard and the identity header found in the active definitions: ai-security, architect, financial-integrity, qa, release, security | Align all eight with `.cursor/agents/`, or remove the copies and name one source. Add a check that fails on divergence. Independent review, because these files affect agent permissions | Fixed, awaiting independent verification: all eight now match the active definitions byte for byte, and the verifier checks parity |
| PRE-02 | Medium | This public repository contains historical application security information, some of it about unresolved items | Owner decision on visibility. Move project security detail to a private project register, leaving a generic pointer. Assess any remaining exposure from the Git history. No history rewrite or visibility change without explicit approval | Open |
| PRE-03 | Low | The 1.0.0 pin was adopted while its text still said "candidate for review", and its adoption record is in unmerged draft PR #11 | Review and merge, or replace, PR #11 so the main branch states the adopted version, date, pin and approval. Do not edit the pinned revision. The history is summarised in [PORTFOLIO.md](PORTFOLIO.md) | Open |
| VER-01 | Medium | The verifier can miss reworded text that lets an implementer approve its own protected findings | Independent semantic review under IND-9. The reported example is now a regression fixture; the general limit remains | Open |
| VER-02 | Medium | The verifier can miss reworded text that makes a mandatory independent review optional | Independent semantic review under IND-9. The reported example is now a regression fixture; the general limit remains | Open |
