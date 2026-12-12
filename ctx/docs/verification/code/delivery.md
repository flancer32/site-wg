# Localized Delivery

- Path: `ctx/docs/verification/code/delivery.md`
- Template Version: `20260923`
- Changed: `20261212`

## P4 — Locale, Metadata, Accessibility, And Failure Paths

Read [multilingual architecture constraints](../../architecture/constraints.md), [localization](../../code/web/ssr/localization.md), [rendering](../../code/web/ssr/rendering.md), [assets](../../code/web/ssr/assets.md), [responsive](../../code/web/ssr/responsive.md), [UI states](../../code/web/ssr/ui-states.md), and applicable component documents. For `en`, `ru`, and `es`, compare equivalent page structure, claims, link intent, canonical/alternate metadata, article routes, and discovery links. Inspect visible headings, image alt/captions, keyboard and narrow-viewport behavior, empty or missing content, 404/redirect behavior, and `HEAD` handling where relevant. Confirm the public origin comes from validated configuration, not request-controlled host headers. Use source inspection, focused tests, and rendered output together; a locale file count alone cannot prove semantic parity.

For the shared footer, inspect Home in all locales, a composed secondary page, Journal and nested Library articles, and the digest notice. Confirm MD responses are raw Markdown in the page locale and Source targets the corresponding tracked public authored file on `main`; check queries do not leak. Inspect an HTML-only index, localized 404 and missing or invalid publication for absent controls. Check the preserved destinations, Books anchor, locale channel, attribution, accessible names, keyboard focus and hover. Compare rendered desktop footer height with a same-viewport and zoom baseline where available, and inspect intermediate and narrow widths in all locales for wrapping, clipping and overflow. Sample public GitHub targets without making tests or runtime depend on GitHub. Record unavailable baseline or checks as unknown; a height reduction is a design objective rather than a rigid requirement.

For [Home social previews](../../product/website.md#shared-home-preview), inspect all three actual images at native and reduced social-feed scale for consistent composition, recognizable portrait, idiomatic message, contrast, safe margins and legibility. Compare each rendered head against its localized title, description, canonical URL and image, checking Open Graph and Twitter fields, dimensions, type and alt text for completeness and duplicates. Request images without authentication using representative crawler GET and HEAD requests and verify their HTTP status, MIME and actual dimensions. Inspect unrelated pages and a localized 404 for absence of the Home card. Check the configured origin is independent of request host and query. Repeat against production after deployment and verify public image URLs use HTTPS; third-party platform rendering and cache behavior remain unverified without direct evidence.

**Applicability:** A maintained locale, representative page, and relevant failure state can be rendered.

**Expected observation:** Localized structure, metadata, accessibility affordances, and failure responses match code declarations.

**Reach and blind spot:** Sampled render and keyboard checks cannot prove all pages or assistive-technology combinations.

**Follow-up:** Record provenance and the observed state. If the expectation fails, localize the failing declaration before proposing a cause; after an authorized correction, repeat this check against the same expectation.
