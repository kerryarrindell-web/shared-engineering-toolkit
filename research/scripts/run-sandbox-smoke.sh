#!/usr/bin/env bash
# Re-run synthetic fixture checks. Expects tools on PATH or $SANDBOX layout.
# Does not touch production apps or download Ollama models.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
FIX="$ROOT/research/fixtures"
OUT="${SMOKE_OUT:-/tmp/toolkit-smoke-out}"
mkdir -p "$OUT"

need() { command -v "$1" >/dev/null || { echo "missing: $1"; exit 1; }; }

need agentshield
need promptfoo
need gitleaks
need semgrep
need playwright

echo "== AgentShield =="
agentshield scan --path "$FIX/agentshield/safe" --format json >"$OUT/safe.json" || true
agentshield scan --path "$FIX/agentshield/unsafe" --format json >"$OUT/unsafe.json" || true

echo "== Promptfoo =="
(cd "$FIX/promptfoo" && promptfoo eval -c promptfooconfig.yaml --no-cache --output "$OUT/promptfoo.json")

echo "== Gitleaks =="
gitleaks detect --no-git --source "$FIX/gitleaks" --report-path "$OUT/gitleaks.json" --report-format json || true

echo "== Semgrep =="
semgrep --config "$FIX/semgrep/rules.yaml" "$FIX/semgrep" --json -o "$OUT/semgrep.json"

echo "== Playwright =="
(cd "$FIX/playwright" && playwright test smoke.spec.js --reporter=line)

echo "Smoke outputs in $OUT"
