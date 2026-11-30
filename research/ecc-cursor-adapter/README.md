# Selective ECC Cursor adapter (research)

Source: `affaan-m/ECC` tag `v2.2.3` / npm `ecc-universal@2.2.3` (MIT).

## Adopted
- Opt-in `.mdc` rules copied from ECC Cursor common rules (coding style, workflow, git, agents).
- `alwaysApply: false` — must be enabled intentionally per project.
- Complements (does not replace) `templates/cursor/engineering-safety.mdc`.

## Explicitly rejected for this adapter
- **Hooks / hook runtime** — policy forbids unrestricted hooks.
- **`chrome-devtools` MCP via `npx -y`** — ECC minimal Cursor dry-run plans this; AgentShield flags `npx -y` as supply-chain risk.
- **Full profile / agents-core / skills catalog dump** — too large; review skills individually before adoption.
- **Global `~/.cursor` installs** — project-local research only; never into production app repos in this phase.
- **Paid ECC Pro / GitHub App** — not authorized.

## How to trial in an isolated project
1. Copy desired `.mdc` files into that project's `.cursor/rules/`.
2. Keep `engineering-safety.mdc` from this toolkit.
3. Do **not** run `./install.sh --enable-hooks` or accept MCP auto-install prompts.
4. Re-scan with `ecc-agentshield` before enabling anything new.
