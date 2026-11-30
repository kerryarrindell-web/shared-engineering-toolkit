# Rollback references — pre-merge bases (2026-11-30)

| Repo | Target branch | Pre-merge tip (rollback) | Integration head |
|------|---------------|--------------------------|------------------|
| shared-engineering-toolkit | main | aba564e8f4d1a9db66d495a74d0e680eb34641c4 | 3858335e2fa344cb51490f26b12a4e9d659182f2 |
| yaracard | feature/phase5-1-rev6-status-idle | 0d64042f0e6c89b5bbe89abd5a6429b442ffebe7 | 644ecc83e9f8700e606473d04e41af224f751e45 |
| Skys-beauty-salon- | development/b5-3b-d1-owner-dashboard | aa42eb84f9983f89477cda20426abd10212140c9 | a9a55f7eeac41ae10a827649c1acb1e5a4075437 |
| kiki-baby-tracker | maintenance/v27.1-recent-activity-4 | 449cacc7e17745c3fefe17b227f3ddd576b6394b | e4b24ae746a54a6de3fecee17a2f172d31ac1586 |
| kerrys-rota-pay | main | 4e3f612a1439d3e3bf0e50e566be0ab8fecd2715 | 3b21b5d7a56465a04ce31ae4551d4e55f8148381 |
| -my-day-app | main | d0b29e3e746fcadac7b23bbf8450770c7eeeb576 | 2bb6b30ed87a2d7f5eaf92fb1484c4e592463404 |

Revert method: `git revert -m 1 <merge_commit>` on the target branch, or reset only with explicit owner approval (not used here).
