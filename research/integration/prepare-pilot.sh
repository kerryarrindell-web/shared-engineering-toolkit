#!/usr/bin/env bash
# Copy reviewed toolkit Cursor config into an already-cloned app repo.
# Usage: ./prepare-pilot.sh /path/to/app-repo
# Does not push or merge.
set -euo pipefail
APP="${1:?app repo path}"
TOOLKIT="$(cd "$(dirname "$0")/../.." && pwd)"
test -d "$APP/.git"
mkdir -p "$APP/.cursor/agents" "$APP/.cursor/rules"
cp "$TOOLKIT"/.cursor/agents/*.md "$APP/.cursor/agents/"
cp "$TOOLKIT"/.cursor/rules/shared-task-router.mdc "$APP/.cursor/rules/"
echo "Copied agents + router into $APP — add a project overlay before committing."
