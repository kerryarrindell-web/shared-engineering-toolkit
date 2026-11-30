# Engineering standard v1.0.0 adoption record

30 November 2026. Canonical policy is [STANDARD.md](STANDARD.md); its adopted pin is `2564dd739b9391a47bd8ddedc35185fbf13c25cb`. Review SHA `5f06173` included the portfolio inventory, toolkit matrix and onboarding/discovery check. The policy bytes at the pin were carried by the reviewed branch. The technical review checked the master directive's portfolio baselines, specialist routing, reuse/cost and licensing, product intelligence and UI, data/security and financial gates, rollout/rollback, project priorities and evidence requirements. GitHub rejected formal self-approval (HTTP 422) for the connected author identity. The technical review is recorded as a comment; it is not an independent GitHub approval. The scoped merges were user-authorised and GitHub accepted them under existing controls.

| PR | Target | Pre-merge rollback reference | Merge |
| --- | --- | --- | --- |
| [shared-engineering-toolkit #10](https://github.com/kerryarrindell-web/shared-engineering-toolkit/pull/10) | `main` | `8c42a216e7eeb526959f2d34f4ff0d4d37898455` | `4535f19b3cc783261c3398538dfd4a442c2ca064` |
| [yaracard #51](https://github.com/kerryarrindell-web/yaracard/pull/51) | `feature/phase5-1-rev6-status-idle` | `4f88031ba5eba64fd236dd3a98cb57c2b7ebe02f` | `6e713468c5f9d2ffa0be2c67a52bc40d86a81107` |
| [kerrys-rota-pay #23](https://github.com/kerryarrindell-web/kerrys-rota-pay/pull/23) | `feature/amethyst-intelligence-v3` | `e8ea190da1e57666fbd677a603a4d98734efa696` | `a309f7369be84690cd93c8e40c1a72a6c935fcf6` |
| [kiki-baby-tracker #5](https://github.com/kerryarrindell-web/kiki-baby-tracker/pull/5) | `maintenance/v27.1-recent-activity-4` | `d9b2368c8d5d869bfb36a15be722ce3d375143a8` | `78891c27842cf0fed2c7d045820e7d557915189f` |
| [Skys-beauty-salon- #18](https://github.com/kerryarrindell-web/Skys-beauty-salon-/pull/18) | `development/b5-3b-d1-owner-dashboard` | `94f3a4fd73ac097abcc5804527dfab5a8bcb7466` | `2cee2596a18aee8127e428eb59a79259b3e5534e` |
| [-my-day-app #8](https://github.com/kerryarrindell-web/-my-day-app/pull/8) | `main` | `6bbe6088d5745944449f5fd11978e04eee426467` | Held open |

Each merged app diff contains only `AGENTS.md`. Verified the exact canonical pin, root discovery path, local always-on overlay and shared router fingerprint `ce78f917`. No runtime code, dependencies, deployment configuration or user records were changed. Bloom was held because deployed Pages history shows a previous router-only merge triggered the [dynamic production workflow](https://github.com/kerryarrindell-web/-my-day-app/actions/runs/46367161732). Keep #8 open while the no-production-deploy rule applies.

[Toolkit pre-merge](https://github.com/kerryarrindell-web/shared-engineering-toolkit/actions/runs/46467966789) and [post-merge](https://github.com/kerryarrindell-web/shared-engineering-toolkit/actions/runs/46471199697) checks. [Yara instruction CI](https://github.com/kerryarrindell-web/yaracard/actions/runs/46467719728), [Salon validation](https://github.com/kerryarrindell-web/Skys-beauty-salon-/actions/runs/46467736188), [Bloom draft checks](https://github.com/kerryarrindell-web/-my-day-app/actions/runs/46467705210), and [Amethyst non-deploy browser checks](https://github.com/kerryarrindell-web/kerrys-rota-pay/actions/runs/46471291365). Kiki has no Actions jobs for this instruction change. Static or normal CI does not establish phone acceptance.

## Representative read-only routing exercises

Six cases were checked against the actual router lines and definition names. These are structured fallback exercises, not new native invocation evidence.

| Exercise | Selected specialists | Resource selected |
| --- | --- | --- |
| Yara posted-transfer replay | financial-integrity, security, qa | Existing disposable Postgres fixtures; deterministic reconciliation, no ledger mutation. |
| Amethyst theme accessibility | ui-ux, qa | Existing paired captures and Playwright with reduced motion; no second UI library. |
| Kiki guarded release | release, qa, security | Existing Firebase/record privacy acceptance; no authenticated change or hosted evidence invented. |
| Salon private photo RLS | database-security, security | Existing Supabase private storage and synthetic negative-auth fixtures. |
| Bloom local planner AI boundary | ai-security, security, qa | Existing local rules; no hosted AI or journal transfer. |
| Toolkit onboarding and portable adapters | architect | Pinned pointer and router; no new runtime dependencies. |

No incidental specialist was added simply because a project has a high general risk. Desktop native evidence remains [the recorded Yara run](../../research/evidence/DESKTOP-ACCEPTANCE-RESULTS.md). Cursor Cloud custom invocation remains capability-dependent. In ChatGPT Work, explicitly fetch root and local instructions when using a connector. Actions checks repository files, not agent identity or live task injection. Do not claim native execution without task IDs or equivalent evidence from that environment.

## Onboarding and updates

1. Copy [the root pointer template](../../templates/project-AGENTS.md) into a new repository as `AGENTS.md`. Resolve the reviewed full SHA, version and project-rule placeholders. Copy the eight reviewed definitions and router; add exactly one always-on local overlay. Establish synthetic fixtures, a non-production target and an explicit release policy before the first runtime change.
2. Check the pointer resolves against the pinned toolkit revision and both local rule paths resolve from repo root. Verify the router and definitions align and run a read-only prompt appropriate to the app. Record native or fallback evidence and make the onboarding diff discoverable before merging into a release-bearing branch.
3. For revisions, use a reviewed toolkit PR and semantic version. Patch changes preserve instruction contracts; minor versions add backward-compatible requirements; major versions require explicit app compatibility review and migration notes. Reviewers record scope and reasons, CI and security/tooling impacts, rollout order and old/new pins. Publish an immutable reviewed SHA and update compatible apps with small instruction-only PRs. Leave incompatible projects pinned until their review is complete. Preserve stricter app overlays and do not activate services or scheduled jobs through a policy update.
4. If adoption needs rollback, review a revert of the exact merge against the current target rather than resetting the branch. Check merge-triggered deploys first, especially Pages. The preceding refs above are evidence for the instruction change, not runtime rollback targets. Application rollback still follows its own runbook, backups and approved target. Yara beta remains NO-GO; Amethyst physical/assistive-device acceptance and the everyday production hold remain in force.
