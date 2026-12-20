# Shared engineering lessons

Generic lessons only, under PRI-1 and PRI-2 of the [standard](STANDARD.md). Project evidence stays in the project's own register. "Owner-reported" means the toolkit has not independently verified the event. Add a lesson only at an existing checkpoint, when it leads to a preventive test.

| ID | Lesson | Scope | Preventive test | Evidence status |
| --- | --- | --- | --- | --- |
| LL-001 | A successful install does not prove that the service is configured or that login works | Installed apps | Cold launch and authenticated journey on the exact build | Owner-reported; preventive test not yet evidenced |
| LL-002 | An engineering setup that depends on a laptop is not everyday availability | Apps promised as standalone | UX-2 | Owner-reported; preventive test not yet evidenced |
| LL-003 | An unfunded test account cannot prove a positive financial path | Simulated financial apps | UX-4 | Owner-reported; preventive test not yet evidenced |
| LL-004 | A promotional image is not the approved interactive design | Visual work | Compare with the exact interactive reference, both themes and motion | Owner-reported; preventive test not yet evidenced |
| LL-005 | A guard that passes valid cases may still accept invalid ones | Validation and access guards | Negative fixtures that assert the exact rejection reason, then independent review | Project-reported; not verified by the toolkit |
