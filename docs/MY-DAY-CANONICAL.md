# Canonical My Day repository

## Decision

**Canonical production / maintenance source:** `kerryarrindell-web/-my-day-app`

## Deployment and release evidence

| Evidence | Detail |
|----------|--------|
| README production freeze | Christmas Edition `xmas-016` on GitHub Pages; maintenance-only |
| GitHub Pages URL | https://kerryarrindell-web.github.io/-my-day-app/ |
| Latest release | `bloom-christmas-xmas-016` — “Christmas Edition xmas-016” (published 2026-11-28 UTC) |
| Release body | Build xmas-016; SW 016; storage `myday-v1`; rollback tag `bloom-2.0-rc-prod-013` / `085acfe`; owner-accepted iPhone + Samsung PWAs; regression 65/65 |
| CI | `.github/workflows/bloom-checks.yml` |
| `has_pages` | true on `-my-day-app` |
| Latest push | 2026-11-28 (matches release) |

## Non-canonical / do not pilot as production

| Repo | Why |
|------|-----|
| `kerryarrindell-web/my-day-preview` | Explicit “Development/testing only”; smaller; older push |
| `kerryarrindell-web/my-day-v11-preview` | Empty-ish preview shell (size 0 language null) |
| Origin `kerry-arrindell/my-day-bloom` | Separate Origin private clone; not the GitHub Pages production release source |

Toolkit prepared integration for My Day targets **`-my-day-app` only**, gated behind Desktop acceptance.
