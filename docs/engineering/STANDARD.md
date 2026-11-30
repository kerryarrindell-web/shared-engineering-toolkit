# Engineering operating standard

**Version 1.0.0 · candidate for review · 30 November 2026**

Canonical policy for Yara, Amethyst, Kiki Deep Blue, Sky’s Beauty, My Day and the toolkit. Product priorities, applicable permissions and stricter application release gates take precedence. Preparation, approval to merge and approval to deploy are separate decisions.

## Starting work

1. Read repository `AGENTS.md`, the project overlay, the canonical standard at the pinned revision and the current roadmap/evidence. Establish exact development SHA, release target, active PRs, environment and known blockers. Record which facts are verified, reported or untested. Do not repeat tests solely to reproduce already valid evidence.
2. Route by the actual risk using the shared router. Architecture reviews substantial design. UI/UX and QA review visual changes. Security and database security review trust boundaries, secrets, schemas or tenant isolation. Financial integrity reviews payroll, ledger, money arithmetic and replay. AI security reviews model, retrieval, prompt and tool changes. Release reviews target, evidence, approval and rollback. Select the smallest useful set.
3. Run independent specialists in parallel for independent review when the environment supports the configured identities. Keep reviewers read-only by default. Record engine, agent identity and evidence. If native delegation is unavailable, read the actual definitions and document separate in-parent reviews as fallback.
4. Check existing app capabilities and the resource register before any new dependency. Justify the smaller suitable solution, licence and provenance, lockfile, platform support, accessibility, performance, attack surface, maintenance, rollback and cost. Selective pinning only. No broad plugin bundles or paid activation without approval.

## Product and data rules

- Preserve the approved brand, information architecture and concept references. Provide keyboard and screen-reader semantics, reduced motion, clear empty/loading states and mobile layouts. Significant visual changes require paired reference and candidate captures, both themes where applicable, and device checks for platform-specific behaviour.
- Keep credentials, identity, storage, records, jobs, logs, retrieval indexes and quotas isolated by application and environment. Reuse source and fixtures, never private data. Default to synthetic tests, local extraction and deterministic computation. Minimise retained data and keep existing exports and backups readable.
- Model output is untrusted and advisory. Provider adapters enforce scoped identity, allowlisted capabilities, privacy classification, time and cost limits and explicit fallback. No external inference on private records without reviewed authorisation. AI does not authorise or post financial effects, invent records or make medical diagnoses. Owner decisions and deliberate human submission remain authoritative.
- Preserve deterministic calculations, minor-unit/approved decimal rules, replay semantics, historical snapshots, unknown versus zero and recovery boundaries. Verify migration and data compatibility with representative synthetic records. No credential or live-record exposure in logs, screenshots or artifacts.

## Ready for release

Pin commit, target and runtime artifact. Run relevant unit, integration, browser, security and upgrade tests. Report exact counts and links, failures and retries, and physical checks separately. Confirm guarded environment, Access or auth as appropriate, previous deploy version, matched data restore path and rollback evidence before changing the target. Recheck production approvals independently. Keep Yara beta as the final roadmap stage after development, integrations, financial and hosted security and adversarial AI acceptance.

## Versioning and portability

The toolkit owns this file, the eight definitions, routing rules and the portfolio register. Keep app root instructions short and pinned to a reviewed toolkit Git SHA. App overlays contain only local differences. Apply adopted policy changes through small draft PRs that show the previous pin, new pin and affected checks. Use versioned manifests and review SHA bumps explicitly. No cross-app runtime dependencies. New projects start from the pointer template and the eight reviewed definitions.

Cursor Desktop can load its local rules. Cursor Cloud must verify it opened the correct repo root and record supported routing mode. In ChatGPT Work or any read-only connector session, fetch the root pointer and named definitions explicitly if a worktree is unavailable. GitHub Actions executes reproducible checks and reads explicit workflow inputs. It is not a native specialist runtime.
