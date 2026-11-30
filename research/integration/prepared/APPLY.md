# Apply procedure (after gate)

Only after `GATE.md` conditions are met:

```bash
# Example for one app already cloned locally:
./research/integration/prepare-pilot.sh /path/to/app-repo
# Then copy the matching project-overlay.mdc from prepared/<app>/rules/
# Commit on branch cursor/shared-toolkit-pilot-3c61 only. Do not merge.
```

Suggested base branches (confirm before apply):
- Salon: active development branch (not archive freezes)
- Kiki: active feature/development branch
- Rota: active pay feature branch
- My Day: maintenance branch off `main` of `-my-day-app` only
