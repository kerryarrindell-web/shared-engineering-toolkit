#!/usr/bin/env bash
# Writes ephemeral synthetic secrets for local gitleaks verification only.
# Patterns are assembled at runtime so the repository never stores secret-shaped literals.
# Do not commit the output of this script.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
OUT="${1:-/tmp/toolkit-gitleaks-fixture}"
mkdir -p "$OUT"

prefix_sk="sk"
mid_live="live"
stripe="${prefix_sk}_${mid_live}_51Synthet1cF1xtureKeyForG1tleaksScanOnly0001"
prefix_xox="xox"
mid_b="b"
slack="${prefix_xox}${mid_b}-123456789012-1234567890123-Synthet1cSlackTokenFixture00"
begin="-----BEGIN RSA PRIVATE KEY-----"
end="-----END RSA PRIVATE KEY-----"
body="MIIEowIBAAKCAQEA0Z3VS5JJcds3xfn/ygWyF6PZGFwSynthet1cOnlyFixture"

{
  echo "# Ephemeral synthetic fixture — local only — DO NOT COMMIT"
  echo "STRIPE_API_KEY=${stripe}"
  echo "SLACK_TOKEN=${slack}"
  echo "PRIVATE_KEY=\"${begin}"
  echo "${body}"
  echo "${end}\""
} >"$OUT/leaky.env"

cp "$ROOT/research/fixtures/gitleaks/clean.txt" "$OUT/clean.txt"
echo "Wrote $OUT (do not commit)"
