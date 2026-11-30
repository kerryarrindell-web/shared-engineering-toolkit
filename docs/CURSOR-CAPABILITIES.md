# Cursor specialist capabilities (verified 2026-11-29)

## What is proven

### Local Cursor Desktop (Yara @ `644ecc8`)

- Version-controlled project agents in `.cursor/agents/*.md` with YAML `name` + `description` are **independently invocable** via the native Task tool using those names as `subagent_type`.
- Always-on routing in `.cursor/rules/*.mdc` with `alwaysApply: true` correctly selected financial-integrity + security + qa for a payment-replay ordinary prompt and skipped unnecessary specialists.
- Parallel independent delegation: three concurrent Task agents with distinct IDs (see `research/evidence/DESKTOP-ACCEPTANCE-RESULTS.md`).
- Custom agent definition usage: invoked types matched committed definition `name` fields.

### Toolkit / Cloud Agent research environment

- Version-controlled project agents and always-on rules are committed and reviewable.
- Cursor docs (`https://cursor.com/docs/subagents`) describe native subagents with automatic invocation based on `description` (including “use proactively” / “always use” phrasing).
- Cloud Agent Task tool can launch platform subagents (`explore`, `generalPurpose`, `computerUse`, …).

## Environment limitations (retain Cloud fallback)

| Environment | Custom `.cursor/agents` independent Task types | Required behaviour |
|-------------|-----------------------------------------------|--------------------|
| Local Cursor Desktop (verified) | **Available** — PASS with agent-ID evidence | Prefer independent specialists; record IDs |
| Cloud Agent / Task enum (observed) | **Not exposed** as custom `subagent_type` values in the researched Cloud run | Explicit fallback; in-parent specialist checklists; never invent independent execution |
| Cloud Agent VM | No Desktop binary; Desktop version not queryable | Treat Desktop claims as N/A unless Desktop evidence exists |

## Fallback (accepted operational path)

When native custom-specialist invocation is unavailable, unverified, or fails: parent follows `shared-task-router.mdc`, states that independent delegation is unavailable, and performs the classified specialist reviews in-parent. This fallback is **retained** after Desktop PASS — it covers Cloud and any future environment gap.
