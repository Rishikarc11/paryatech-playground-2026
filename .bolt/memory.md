# Project memory

## Product intent & audience

- Imported from GitHub as-is; goal is to preserve existing source and dependencies, not rebuild.
- Current focus is environment/package-manager repair to get a working dev preview.

## Brand personality & voice

- Not yet established (blank preview; no app surface observed).

## Visual design & UX direction

- No visual/UX details observed yet (preview has not rendered).

## Decisions, constraints & rationale

- Project is Bun-based: ships `bun.lock` and `bunfig.toml`; do not migrate to npm.
- Stack: Vite 8.1.7 (rolldown-vite) with `rolldown` pinned to 1.2.1 via `package.json` overrides; vitest present.
- Root cause of `npm install` failure: npm cannot handle the Bun lockfile and crashes (`edgesOut` null) reconciling the rolldown override with Vite's requirement — a known npm overrides/peer-resolution issue.
- Resolution: installed Bun 1.4.5 and used `bun install` (521 packages, lockfile preserved); `package.json` restored unchanged.
- Sandbox blocks launching the dev server directly; verification was done via production build (passes) and test suite (passes).

## Open questions & assumptions

- Assume blank preview was solely due to missing `node_modules`; unconfirmed until user runs dev server and previews.
- Unverified whether HMR/dev-mode behaves correctly (only build + tests were verified).
- Any future dependency changes should go through Bun to keep `bun.lock` authoritative.