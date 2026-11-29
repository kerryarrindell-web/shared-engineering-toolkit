# Consolidated follow-up report — evidence, CI, My Day, gated integrations

Date: 2026-11-29 (Europe/London). Toolkit branch: `research/ecc-ai-toolkit-20261129`. Draft PR #1 unmerged. No merges, deploys, paid services or production changes.

## 1. Routing / delegation evidence

See `research/evidence/DELEGATION-STATUS-2026-11-29.md`.

- Cloud automatic routing **PASS (fallback mode)**.
- Built-in Explorer **observed**.
- Independent custom specialists **unverified** (Task API rejects custom type names in this Cloud environment).

## 2. Yara replay findings → outstanding work

Saved in `research/outstanding/YARA-REPLAY-BOUNDARY-OUTSTANDING.md` (YR-01…YR-05). **Not implemented.**

## 3. Toolkit CI

`research/evidence/TOOLKIT-CI-RESULTS-2026-11-29.md` — HEAD `7b70e1e` push + PR runs **all jobs success** (Gitleaks, Semgrep, Promptfoo, AgentShield).

## 4. Custom specialists in Cloud

Probe failed: `financial-integrity` is not a valid Task `subagent_type`. Platform types only. Docs say project agents load in Cloud Agents, but independent invocation via this Task enum is not available here → remains **UNVERIFIED**.

## 5. Desktop acceptance

`docs/CURSOR-DESKTOP-ACCEPTANCE.md` — OS requirements + precise Yara pilot checklist. Desktop binary absent on this VM.

## 6. Canonical My Day

`docs/MY-DAY-CANONICAL.md` — **`kerryarrindell-web/-my-day-app`** via GitHub Pages + release `bloom-christmas-xmas-016`.

## 7. Remaining app integrations

Prepared **only inside toolkit**: `research/integration/prepared/{salon,kiki,rota,my-day}/` with agents, router, overlays. Bound by `GATE.md` — **no remote pushes** until Desktop gate + authorisation.

## 8. Security / portability / cost

`docs/SECURITY-PORTABILITY-COST-REVIEW-2026-11-29.md`. Fixture/tooling LLM cost **$0**; Cloud Agent uses plan usage only.

## Preserved

Existing branches (including Yara `cursor/shared-toolkit-pilot-3c61`), checkpoints, application product code and production environments untouched beyond toolkit evidence commits.
