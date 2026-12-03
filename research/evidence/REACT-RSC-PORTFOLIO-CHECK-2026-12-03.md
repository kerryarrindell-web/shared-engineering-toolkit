# React Server Components portfolio check

3 December 2026. Scope is [CVE-2026-126187](https://github.com/advisories/GHSA-xqc2-xf4c-x3h3), which affects server-side React Flight packages. A React version in a client bundle or an optional package peer alone is insufficient to establish server exposure.

| Project | Revisions checked | Result |
| --- | --- | --- |
| Sky’s Beauty | November comparison base `437485b`, isolated tested code `23a0e91`, full development PR #19 at `0aa5cbd` | Production public assets reported React 19.2.6 and Server Function references. Treat as potentially exposed pending active Worker bundle and telemetry review. Candidate build reports React 19.2.9 and a patched decoder in its server artifact. The historical build fails the decoder check. Release remains on hold for production parity and the operator's recovery preflight. |
| Amethyst | `main@11e8969`, `feature/amethyst-intelligence-v3@1281e8f`, `claude/amethyst-4.2-intelligence@f2e2ba3` | Static PWA. No affected server-dom package, Next.js or Vite RSC configuration found in the checked manifests and lockfiles. |
| Yara | `main@0b06367`, `feature/phase5-1-rev6-status-idle@0a9f605` | Expo native app, Vite client admin and Fastify backend. The Expo CLI's router server has an optional webpack RSC peer, but the peer has no resolved entry in either root lockfile. No affected React Server Components runtime identified in the inspected application lockfiles or configured entry points. Recheck the optional dependency if server rendering is adopted. |
| Kiki Baby Tracker | `main@a6c8ded`, `maintenance/v27.1-recent-activity-4@78891c2` | Firebase-hosted static app. No affected server-dom packages, Next.js or Vite RSC identified in the inspected source and configuration. |
| My Day | `main@6bbe608` | Static PWA. No affected server-dom packages, Next.js or Vite RSC identified in the inspected source and configuration. |

The four peer-app results describe the checked repositories. Live artifact provenance and production server runtime were outside the verified evidence for those apps. No peer application changes were made. [Salon hotfix draft and evidence](https://github.com/kerryarrindell-web/Skys-beauty-salon-/pull/21). [Separate full salon draft](https://github.com/kerryarrindell-web/Skys-beauty-salon-/pull/19).

## Evidence for a dependency hotfix

- Start with the exact actively deployed version and build instructions. If provenance is missing, preserve and fingerprint the deployed bundles, record which source was recovered, and verify route, appearance, data and policy parity before promotion.
- Trace each server-only package through the lockfile, framework vendoring, bundler aliases and final artifact. Test the artifact check against a vulnerable historical build and the patched build. Check server and client chunks separately and account for any gateway that forwards to the server.
- Retain existing regression assertions with disposable data. Keep vulnerability-specific verification, unrelated dependency advisories and incident activity as separate findings with their own evidence and disposition.
- Capture matching release and rollback versions and a validated data recovery point. Require separate operator approval for a protected cutover. Record exposure during rollback to a vulnerable version and keep production access read-only during evidence collection.
