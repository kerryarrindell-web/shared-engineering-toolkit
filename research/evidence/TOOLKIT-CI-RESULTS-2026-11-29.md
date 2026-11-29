# Toolkit GitHub CI — verified results

Workflow: `Toolkit verify` (`.github/workflows/toolkit-verify.yml`).  
Branch: `research/ecc-ai-toolkit-20261129`. Head: `7b70e1e3b8c3a90a7cd5503e1822e73a0917b149`.

Times below are UTC as returned by GitHub; Europe/London was UTC+0 on this date.

## Successful runs on HEAD

| Run ID | Event | Conclusion | URL | Window (UTC) |
|--------|-------|------------|-----|--------------|
| 46318664492 | `push` | **success** | https://github.com/kerryarrindell-web/shared-engineering-toolkit/actions/runs/46318664492 | 22:35:43–~22:36:39 |
| 46318669407 | `pull_request` (#1) | **success** | https://github.com/kerryarrindell-web/shared-engineering-toolkit/actions/runs/46318669407 | 22:35:46–22:36:55 |

Earlier runs on `27d9c66` were **cancelled** by concurrency when HEAD advanced (expected).

## Jobs on PR run 46318669407 (all success)

| Job | Conclusion | Notes |
|-----|------------|-------|
| Gitleaks | success | Checksum-verified binary; scan clean |
| Semgrep local rules | success | Positive fixture ≥2 findings; safe fixture clean |
| Promptfoo offline AI evals | success | Positive suite pass; negative control must fail (asserted) |
| AgentShield synthetic configs | success | Safe grade gate (no critical/high); unsafe worse |

Permissions: workflow `contents: read` only. Cost: GitHub Actions minutes only; no paid LLM APIs in jobs.
