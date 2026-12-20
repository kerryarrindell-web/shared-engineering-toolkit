# Toolkit findings that predate version 1.1.0

Found by the external review of PR #16 on 20 December 2026. None was introduced by that PR, and version 1.1.0 does not close any of them. Closure follows IND-1 to IND-5 of the [standard](STANDARD.md). Sensitive detail is deliberately omitted.

| ID | Severity | Finding | Required remediation | State |
| --- | --- | --- | --- | --- |
| PRE-01 | Medium | Six of the eight files in `templates/agents/` lack the "Review only by default" safeguard and the identity header found in the active definitions: ai-security, architect, financial-integrity, qa, release, security | Align all eight with `.cursor/agents/`, or remove the copies and name one source. Add a check that fails on divergence. Independent review, because these files affect agent permissions | Open |
| PRE-02 | Medium | This public repository contains historical application security information, some of it about unresolved items | Owner decision on visibility. Move project security detail to a private project register, leaving a generic pointer. Assess any remaining exposure from the Git history. No history rewrite or visibility change without explicit approval | Open |
| PRE-03 | Low | The 1.0.0 pin was adopted while its text still said "candidate for review", and its adoption record is in unmerged draft PR #11 | Review and merge, or replace, PR #11 so the main branch states the adopted version, date, pin and approval. Do not edit the pinned revision | Open |
