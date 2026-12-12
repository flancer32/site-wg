# SSR Routes

- Path: `ctx/docs/code/web/ssr/routes.md`
- Template Version: `20260630`
- Changed: `20261212`

## Purpose

Record current route facts and preservation constraints separately from unresolved target semantic destinations.

## Current Route Conventions

Public pages use `/{locale}/...` for `en`, `es`, and `ru`; locale resolution precedes rendering. Canonical metadata commonly uses trailing slashes for directory indexes; actual incoming and final request paths can differ, as the Books example below shows. Standalone/detail pages generally use `.html`. Current families include locale roots, About, Contact, Projects, Work With Me, Journal and dated articles, books, Library, project detail, localized 404, and Products. Retired commercial pages are redirect-only continuity routes, not authored page families.

The [composed pages](page-composition.md#markdown-page-sources) retain their HTML paths. Each exposes its exact localized text at `/{locale}/{name}.md`, with `/{locale}/index.md` for Home. Advertise the Markdown alternate in HTML. Keep only canonical HTML in the sitemap and include English page sources in `/llms.txt`.

Every dated Journal article has one locale-specific Markdown source at `tmpl/web/{locale}/blog/{year}/{slug}.md`. Every existing locale preserves its canonical URL at `/{locale}/blog/{year}/{slug}.html` and exposes the matching raw Markdown at `/{locale}/blog/{year}/{slug}.md`. `/llms.txt` specially lists the English Journal corpus for agent discovery; Russian and Spanish Markdown routes remain publicly retrievable directly.

Every Library article has one locale-specific Markdown source at `tmpl/web/{locale}/library/{path}/{slug}.md`. The existing `/{locale}/library/{path}/{slug}.html` URL remains the localized SSR presentation, and each locale also exposes its raw Markdown route. The Library indexes remain Nunjucks templates. The sitemap lists only canonical HTML URLs; root `/llms.txt` is the explicitly authored English page, Journal and Library Markdown discovery list, checked against the published source inventory by tests; it does not replace the sitemap.

The PDE Telegram Digest notice uses `tmpl/web/{locale}/products/pde/telegram-digest/index.md`. It has canonical HTML URL `/{locale}/products/pde/telegram-digest/` and raw source `/{locale}/products/pde/telegram-digest/index.md`; there is no `index.html` publication route. The site does not publish or archive the digest. The sitemap includes the canonical HTML URL, and the notice stays outside the article discovery lists. This route does not make Products a generic catalogue.

`etc/redirect-map.json` normalizes selected legacy paths with locale overlay; static assets are excluded. Redirects are continuity tools and cannot silently create a target hierarchy.

## Current Commercial Route Facts

Books use the authored `tmpl/web/{locale}/products/index.html` page. Its canonical metadata identifies `/{locale}/products/`, while the current redirect handler normalizes incoming `/{locale}/products/` and `/{locale}/products.html` to the final request path `/{locale}/products`; the redirect map and handler normalization together yield this result. The stale authored English `products.html` source is retired. Distinguish the SEO canonical declaration from the accepted incoming aliases and actual final path; these observations do not mandate a new redirect. `/{locale}/index.html` permanently redirects to the canonical locale-root directory URL. `/{locale}/products/chatgpt-telegram.html`, `/{locale}/land/agent-orchestration-poc/`, legacy GitHub Flows routes, and old MCP-integration routes permanently redirect to the closest current destination before static or template delivery. Existing `/{locale}/work-with-me.html`, `/{locale}/projects/alarisa.html`, `/{locale}/about.html`, and `/{locale}/contact.html` are localized, canonical, indexable, and sitemap inputs where authored. `/{locale}/contacts.html` permanently redirects to the canonical Contact route and has no authored template.

`/{locale}/projects.html` is also retained, canonical, indexable, and now publicly serves as Current Work with stable status anchors for its current systems; historical material is reachable through localized portfolio and development archive routes. These facts do not prove permanent labels, a generic Products catalogue, a permanent ChatGPT + Telegram product family, a top-level Alarisa route, or final commercial IA. They remain subject to later reviewed migration.

## Target Destinations And Preservation Rules

The provisional, locale-prefixed route design is:

| Destination | Candidate path | Treatment |
| --- | --- | --- |
| Home | `/{locale}/` | Retain canonical locale root. |
| Research | `/{locale}/research.html` | New semantic destination; no existing public route is assumed. |
| Projects | `/{locale}/projects.html` | Retain the established route, refocus on capabilities, status and evidence; preserve useful fragment targets according to the rules below. |
| Journal | `/{locale}/blog/` | Retain the canonical index and dated article HTML and raw Markdown URLs and chronology. `/{locale}/blog.html` is also a supported noncanonical index alias and must remain reachable or be deliberately redirected; `blog.html` is also the authored template name. |
| Work with Me | `/{locale}/work-with-me.html` | Retain route; replace current offer content locally as hypotheses change. |
| About | `/{locale}/about.html` | Retain route for personal identity, path and motivations. |
| Books | `/{locale}/products/` canonical metadata, current final request `/{locale}/products`, and existing book detail | Retain both incoming forms and legacy alias continuity as described above; retain discovery and purchase boundaries. The future label is not fixed. |
| Library | `/{locale}/library/` and existing article paths | Preserve index, HTML and raw Markdown. |
| Archive | `/{locale}/projects/archive.html` and portfolio | Retain historical access and chronology. |
| Contact | `/{locale}/contact.html` | Retain direct handoff; preserve `contacts.html` redirect. |

These are practical design candidates, not an invariant on exact wording or header membership. Any later change to a candidate requires the same continuity review. Before migration inventory affected locale URLs, anchors, internal links, search value, article chronology and existing redirect-map entries; retain, repurpose, or permanently redirect each valuable old path to the closest truthful equivalent in the same locale. Preserve retired campaign redirects without reviving their offers. Preserve separate historical continuity aliases, including `/posts.html` to About and article aliases with their mapped destinations in `etc/redirect-map.json`. Preserve canonical/alternate links, sitemap and raw Markdown access, and verify response targets and meaningful internal discovery. Where an equivalent does not exist, preserve the old material or obtain human review instead of redirecting to a misleading destination. HTTP redirects cannot inspect a URL fragment: for a whole-page move, preserve each valuable old fragment ID on the equivalent destination so the browser can resolve the inherited fragment. If an old page is split, retain a compatible landing page at the old URL containing the original anchor IDs and direct links to the corresponding new content, or use separately human-approved client-side fragment handling. Do not silently drop valuable fragments or history.
