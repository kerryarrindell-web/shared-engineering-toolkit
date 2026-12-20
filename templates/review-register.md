# Review register template

Copy this into the project's existing checkpoint record; do not create a second register. Follow the [standard](../docs/engineering/STANDARD.md). Never enter credentials, personal records or secret-bearing prompts. Use project-prefixed, stable IDs. Correct a row by adding a dated note, not by erasing it.

## Reviews

| Field | Entry |
| --- | --- |
| Review ID, project, date | |
| Target | Commit SHA, artifact or build, environment, scope |
| Trigger | Risk, material change or mandated gate |
| Reviewer and mode | Specialist or external reviewer; native independent, in-parent or external independent; invocation evidence |
| Independent gate | Not required, PASS, FAIL, BLOCKED or NOT RUN |
| Outcome | PASS, CONDITIONAL, FAIL, BLOCKED or NOT RUN, with limitations |
| Coverage and finding IDs | What was examined; "no findings" is valid |
| User acceptance | Build, device, tester, date and result; reason for each check not applicable |
| Resources | Agent runs, elapsed time, CI minutes, builds and cost with currency; each measured, zero, not applicable or unknown |
| Evidence | Run ID and a short result summary that will outlive expiring logs |

## Findings

| ID | Severity | Protected area | State | Credited reviewers | Evidence | Fix SHA and retest | Decided by |
| --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | |

"Decided by" must not be the implementer where IND-1 applies.

## Evidence reuse

| Original evidence ID | Original mode, limits and outcome | Old SHA | New SHA | Changed paths | Scope | Impact analysis | Accepted by |
| --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | |

## Checkpoint summary

Counts only: validated unique findings, open by severity, verified closures, escaped defects, duplicates, rejected, accepted risks, no-finding reviews and measured resources. List every open High or Critical finding by ID. This summary never decides acceptance.
