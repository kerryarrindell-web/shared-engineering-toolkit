# Desktop acceptance results — local Cursor Desktop

Date: 2026-11-29 (Europe/London)  
Environment: Kerry’s local Windows Cursor Desktop (not Cloud Agent VM)  
Yara integration tip: `cursor/shared-toolkit-integration-e9bd` @ `644ecc83e9f8700e606473d04e41af224f751e45`  
Parent conversation: `c65c291b-ec23-46bd-893c-fd91688d5846`  
Result: **PASS** for local automatic specialist routing and independent parallel delegation

## Preconditions verified

| Check | Result | Evidence |
|-------|--------|----------|
| Workspace rules present | PASS | `.cursor/rules/shared-task-router.mdc`, `.cursor/rules/yara-project-overlay.mdc` |
| Both rules `alwaysApply: true` | PASS | Loaded in Desktop workspace for this chat |
| Eight project agents present | PASS | `.cursor/agents/{ai-security,architect,database-security,financial-integrity,qa,release,security,ui-ux}.md` |
| Product code unchanged | PASS | Integration commit is toolkit-only (10 `.cursor/**` files); assessment made no product edits |
| Acceptance test not re-run | PASS | This record preserves the completed Desktop run; no re-test performed in the final-acceptance pass |

## Ordinary prompt exercised

Prompt (ordinary language; agents not named by the user):

> Review Yara's transaction replay boundary for financial integrity, security vulnerabilities and missing regression coverage. Use the workspace's engineering toolkit and automatic specialist routing.

### Automatic role selection

| Expected (router) | Selected | Skipped (anti-waste) |
|-------------------|----------|----------------------|
| financial-integrity, security, qa | **Yes — all three** | architect, database-security, ui-ux, ai-security, release |

### Independent native Task subagents

| Specialist | `subagent_type` | Agent ID | Mode |
|------------|-----------------|----------|------|
| Financial Integrity | `financial-integrity` | `930d1ea6-f300-4721-83fb-3d96be9fb402` | read-only |
| Security | `security` | `89ce20c6-5d57-4d15-addc-b8ac53ff737a` | read-only |
| QA | `qa` | `d46261b1-3751-43a6-966b-a5cf88c07b15` | read-only |

Invocation mechanism: native Cursor `Task` tool with custom project specialist types (not platform-only `explore` / `generalPurpose`).  
Fallback: **not required**.

### Custom agent definition correlation

| Invoked type | Definition file | YAML `name` match |
|--------------|-----------------|-------------------|
| financial-integrity | `.cursor/agents/financial-integrity.md` | yes |
| security | `.cursor/agents/security.md` | yes |
| qa | `.cursor/agents/qa.md` | yes |

Transcript evidence under the parent conversation’s `subagents/` folder for each agent ID above.

## Capability matrix (post-Desktop)

| Capability | Status | Notes |
|------------|--------|-------|
| Local Desktop automatic specialist routing | **PASS** | Router selected FI + Security + QA without user naming agents |
| Independent parallel custom specialist delegation | **PASS** | Three concurrent native Task agents with distinct IDs |
| Custom `.cursor/agents/*` usage | **PASS** | Invocation types match committed agent definition names |
| In-parent / Cloud fallback | **RETAINED** | Still accepted when Desktop/custom types unavailable (see Cloud limitations) |
| Cloud Agent independent custom specialists | **LIMITED** | Cloud Task enum historically rejected custom type names; fallback PASS remains |

## Non-claims

- No merge, deploy, paid services, or product-code changes during acceptance.
- Yara beta remains the final roadmap stage after development completion and adversarial security testing.
- Financial integrity product findings remain outstanding work — not fixed from toolkit branches.
