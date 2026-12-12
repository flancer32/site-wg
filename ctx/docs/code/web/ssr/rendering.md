# SSR Rendering

- Path: `ctx/docs/code/web/ssr/rendering.md`
- Template Version: `20260630`
- Changed: `20261212`

## Purpose

Describe stable request-to-render behavior and historical-route boundaries without creating offer-specific enrichment contracts.

## Project Wiring

The project declares its `App_` namespace and CLI lifecycle plugin in `package.json`, replaces the CMS adapter through the declarative CLI container policy in `teqcms.config.mjs`, and applies project behavior through `src/Back/Di/Replace/Adapter.js`. The policy names a DI-produced preprocessor under `src/Bootstrap/Di/`; it is resolved before runtime entries and replaces current DI identity addresses rather than importing CMS internals.

## Request Sequence

1. normalize the request and apply a permanent redirect for mapped legacy paths;
2. resolve an explicitly published locale-specific page source, Journal or Library article, or PDE Telegram Digest notice when the route matches;
3. return raw source for `.md`, or render its HTML body through the shared article template and locale layout for canonical HTML routes;
4. for a [composed page](page-composition.md#markdown-page-sources), the adapter reads the matching localized source and supplies keyed blocks and metadata to the ordinary CMS template. Missing or invalid sources must never be rendered as Nunjucks templates. Other pages use their ordinary locale templates;
5. return the localized not-found response when no publication or template resolves.

## Stable Enrichment

The stable target includes:

- canonical and alternate URLs derived by one shared metadata component from a validated public origin;
- locale and route classification used by the shared shell;
- localized not-found handling;
- journal-index collection from Markdown front matter;
- the [recent list, Home preview and full archive](../../../product/journal-and-evidence.md#recent-entries-and-archive) from one localized index. The adapter passes the complete index to the archive and filters the recent list by inclusive cutoff and editorial exclusions. Blog.js computes the cutoff by subtracting one UTC calendar year and identifies excluded entries by slug. Home uses the first three eligible items. Relations use the complete index independently of the filter.
- optional `relations` front matter on Journal Markdown, used only for a bounded Current Work evidence projection and Event-to-current-state links;
- redirect behavior supporting canonical routes and intentional legacy-path preservation.
- a Markdown publication handler that resolves locale-scoped Journal, Library, and the bounded PDE Telegram Digest sources and renders HTML projections through the shared article template and locale layout; it returns raw Markdown without template execution for every locale. The digest notice projects to the canonical directory URL; no dated digest artifacts are published. `/llms.txt` separately curates English URLs for agent discovery.

The relation identifier states that a dated Event materially concerns an object. It does not change status, prove validation, or create an Event store. The status-bearing Current Work destination remains authoritative.

Footer publication controls derive from the same validated, resolved public Markdown identity used by composed pages and the Markdown publication handler. MD addresses the published locale-specific raw representation; Source maps that identity to the tracked public authored file under `tmpl/web` on `https://github.com/flancer32/site-wg/blob/main/`. Do not derive links by blindly replacing request extensions or consult GitHub at runtime. Suppress each unavailable resource rather than inventing a link; do not expose local filesystem paths, request queries, arbitrary request-controlled URLs, private context or shared Nunjucks templates. Preserve Markdown alternate metadata, public routes and the raw response content type.

Request host and forwarding headers do not define the public metadata origin.

## Historical-Route Enrichment

The legacy locale `index.html`, archived `land/agent-orchestration-poc` and GitHub Flows routes, former MCP-integration and ChatGPT + Telegram pages, and `contacts.html` need no render enrichment. The redirect handler returns a locale-preserving permanent response before static or template delivery, so no canonical or alternate metadata is rendered for these legacy routes. Locale `index.html` lands directly on the canonical locale-root directory URL; no signed campaign token is issued.

Any future repurposing still requires a separate route-preservation review.

## Future Enrichment Gate

New route-specific render data requires an approved page role, an explicit state owner, bounded data, and a demonstrated need that shared rendering cannot satisfy.
