<!-- helvety-core-pointer:v1 -->

# Helvety Core is the source of truth

This repository contains **no Helvety agent rules**. All agent, Cursor, Claude, Copilot,
Gemini, Windsurf, and Cline guidance lives in the private `Helvety-by-Rubin/Core` repository.

**Repo key:** `helvety`

## Resolve Core (first match wins)

Run from the repository root:

1. Sibling checkout: `../Core`
2. Environment variable `HELVETY_CORE` pointing at a Core checkout
3. Authenticated GitHub CLI:

   ```bash
   gh repo clone Helvety-by-Rubin/Core "${TMPDIR:-/tmp}/helvety-core"
   ```

   or fetch a single file:

   ```bash
   gh api repos/Helvety-by-Rubin/Core/contents/AGENTS.md -H "Accept: application/vnd.github.raw"
   ```

4. If none works: stop and tell the user you cannot read Helvety Core. Do not invent Helvety
   rules.

## Then read, in order

1. `AGENTS.md`
2. `manifest.json`
3. `repos/helvety.md` (if it exists)
4. Every document `AGENTS.md` marks as required.

## Boundaries

This file is navigation only. Do not add rule content to this repository; durable rules belong
in Core. If Core is unreachable, stop and ask the user instead of guessing.

<!-- BEGIN:turborepo-agent-rules -->

# This is NOT the Turborepo you know

Turborepo configuration, task behavior, and CLI commands can vary between installed versions and may differ from your training data. Resolve the `turbo` package from this file's directory or relevant workspace; in monorepos, it may not be visible from the repository root. For example, run `node -p "require.resolve('turbo/package.json')"` from a workspace that depends on `turbo`.

Read `docs/README.md` inside that installed package first, then read the relevant pages from its `docs/` directory before changing Turborepo configuration or commands. Heed deprecation notices. These bundled docs match the installed package version and are available without network access.

This block is written and re-added by `turbo` before repository-scoped commands when an AI agent is detected. In the Turborepo source repository, its template is defined in `crates/turborepo-cli/src/cli/agent_guidance.rs`. Removing the managed block while updates are enabled means a later qualifying invocation will add it again. Set `"agentGuidance": false` in the root `turbo.json` or `turbo.jsonc` to opt out; this does not remove an existing block. Keep the block committed with your work to avoid an uncommitted change on the next agent invocation.
<!-- END:turborepo-agent-rules -->
