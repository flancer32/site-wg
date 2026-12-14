# SSR Rendering

- Path: `ctx/docs/code/web/ssr/rendering.md`
- Template Version: `20260630`
- Changed: `20261214`

## Purpose

Describe stable request-to-render behavior and historical-route boundaries without creating offer-specific enrichment contracts.

## Publication And Request Sequence

TeqCMS 0.12.1 owns publication routing, source parsing, named blocks, catalog and discovery in site mode. Continuity redirects run before publication, standalone templates and static assets. Public Markdown is resolved by CMS without per-route registration; ordinary undated pages need only an authored Markdown source. CMS serves raw Markdown, negotiates extensionless requests and renders HTML through the appropriate presentation. Invalid or missing sources must not fall through to template execution.

The host replaces the CMS publication enricher and projects composed-page blocks with the CMS blocks service. It validates required keys and their cross-language stability, and uses the resolved publication identity, locale, metadata, Markdown and HTML without rereading sources. CMS-owned render fields remain intact. The ordinary adapter supplies only standalone HTML data. CMS handles errors; localized 404 templates consume its error and status data and omit canonical and Source metadata.

## Site Enrichment

The host supplies localized Home social previews and recent Journal, Projects evidence, Contact topic, Journal relations and date labels. Journal and Library collection projections consume the CMS catalog and routing; Journal requires real ISO dates and valid relations, retains full chronology and uses an inclusive one-year recent cutoff with editorial exclusions. Home selects the first three eligible entries; relations use the full chronology. Library remains independent of Journal chronology and CTA.

Footer MD points to the exact localized raw source using CMS routing. Source maps the validated source identity to its tracked public file on the repository main branch, including neutral sources without a locale directory. Neutral Markdown alternate metadata has its own representation and does not replace exact-language footer links. Do not expose private paths, request queries or presentation templates. Request hosts and forwarding headers do not define the public metadata origin.

CMS generates robots.txt, sitemap.xml and llms.txt. A minimal host discovery policy declares actual public standalone HTML resources, canonical paths and available locales; CMS owns Markdown inventory. Sitemap contains canonical HTML and valid localized alternatives. llms.txt advertises neutral Markdown identities; localized raw sources remain accessible. Telegram Digest notices remain in the sitemap but are excluded from llms.txt.

## Historical-Route Enrichment

The legacy locale `index.html`, archived `land/agent-orchestration-poc` and GitHub Flows routes, former MCP-integration and ChatGPT + Telegram pages, and `contacts.html` need no render enrichment. The redirect handler returns a locale-preserving permanent response before static or template delivery, so no canonical or alternate metadata is rendered for these legacy routes. Locale `index.html` lands directly on the canonical locale-root directory URL; no signed campaign token is issued.

Any future repurposing still requires a separate route-preservation review.

## Future Enrichment Gate

New route-specific render data requires an approved page role, an explicit state owner, bounded data, and a demonstrated need that shared rendering cannot satisfy.
