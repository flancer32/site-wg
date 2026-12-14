# Sitemap And Publication Finalization Prompt

- Path: `ctx/agent/prompt/codex/sitemap.md`
- Template Version: `20260629`
- Changed: `20261214`

## Purpose

Reusable prompt asset for final repository cleanup after site-content changes that affect public URLs.

## Task Shape

Use this prompt when content or routing changes require publication-oriented finalization.

The routine is:

- generate CMS discovery output under `web/` with the correct public origin and locale policy;
- when validating a local SSR page, start the server on an explicit free port other than the default port when it may be occupied, then request the exact changed route;
- review the current repository diff before any VCS action;
- commit only the intended changes for the current task;
- push the current branch when the human explicitly asks for publication-oriented delivery;
- optionally trigger the publication workflow after a successful push when the human explicitly includes that step.

## Boundary Rules

- Do not commit unrelated third-party or human work implicitly.
- Do not assume that every sitemap refresh must be followed by push or production publication.
- Treat workflow triggering as a separate explicit action, not as a default side effect.
