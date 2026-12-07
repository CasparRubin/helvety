<!-- helvety-core-pointer:v2 -->

# Helvety Core is the source of truth

No Helvety agent rules live in this repository. All guidance for AI coding agents
(Antigravity, Claude Code, OpenCode, Cursor/GrokBuild, GitHub Copilot, etc.) lives in the
private `Helvety-by-Rubin/Core` repository.

**Repo key:** `helvety`

## Resolve Core (first match wins)

1. Sibling checkout: `../Core`
2. Environment variable: `HELVETY_CORE`
3. Authenticated GitHub CLI: `gh api repos/Helvety-by-Rubin/Core/contents/<path> -H "Accept: application/vnd.github.raw"`
4. If unreachable: stop and tell the user. Do not invent Helvety rules.

## Read (lazy — load only what the task needs)

1. `AGENTS.md` (rules + on-demand routing table)
2. `repos/helvety.md` (stack, commands, gates, constraints)
3. Other Core documents only when relevant to the task.

Navigation only: never add durable rules here; record them in Core.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
