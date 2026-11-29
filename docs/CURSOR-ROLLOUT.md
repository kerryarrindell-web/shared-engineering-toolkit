# Cursor rollout

Native configuration is version-controlled in this toolkit (`.cursor/agents`, `.cursor/rules`). Cursor loads project agents/rules from the active project; it does not auto-import a separate GitHub toolkit repo.

## Specialists

Existing: architect, security, qa, financial-integrity, ai-security, release.  
Added for capability gaps: **database-security**, **ui-ux**.  
Always-on router: `shared-task-router.mdc` (anti-waste + fallback).

See `docs/CURSOR-CAPABILITIES.md` for Cloud vs Desktop limits.

## Pilot status

- **Yara** (`yaracard`): isolated branch `cursor/shared-toolkit-pilot-3c61` includes agents + router + Yara overlay. Application code unchanged.
- Salon, Kiki, Rota, My Day: inventory in `docs/APP-INVENTORY-2026-11-29.md`; use `research/integration/prepare-pilot.sh` after Yara Desktop acceptance.

## Acceptance

Use ordinary prompts without explicit agent names (payment replay, auth, payroll, minor visual, AI assistant, release). Inspect Desktop task cards for expected roles and absence of needless roles. Force a delegation failure to verify transparent fallback. Verify no production credentials or paid outbound calls. Cloud Agent evidence for classification: `research/evidence/DELEGATION-ACCEPTANCE-2026-11-29.md`. **No claim of full automatic routing until physical Cursor Desktop test passes.** Keep draft PR #1 unmerged pending verification.

References: https://cursor.com/docs/rules and https://cursor.com/docs/subagents
