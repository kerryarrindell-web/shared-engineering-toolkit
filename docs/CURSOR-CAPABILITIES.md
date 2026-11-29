# Cursor specialist capabilities (verified 2026-11-29)

## What this environment can prove
- Version-controlled project agents live in `.cursor/agents/*.md` with YAML `name` + `description`.
- Always-on routing lives in `.cursor/rules/*.mdc` with `alwaysApply: true`.
- Cursor docs (`https://cursor.com/docs/subagents`) describe native subagents with automatic invocation based on `description` (including “use proactively” / “always use” phrasing).
- Cloud Agent Task tool can launch platform subagents (`explore`, `generalPurpose`, `computerUse`, …) — these are **not** the same as project-defined `.cursor/agents` specialists.

## Limitations observed in this Cloud Agent run
- Desktop Cursor build version is **not** queryable from this VM (`cursor` CLI absent).
- Automatic invocation of project `.cursor/agents/*` requires a Cursor client that loads the project; this Cloud Agent session does not emit Desktop “task cards” for those agents.
- Therefore: routing config is committed and reviewable; **physical Cursor Desktop acceptance** remains required before claiming end-user automatic delegation (see `docs/CURSOR-ROLLOUT.md` and Phase 5 evidence).

## Fallback
Parent agent follows `shared-task-router.mdc` and either delegates via available Task/platform subagents or performs the specialist checklist in-parent with an explicit “delegation unavailable” note.
