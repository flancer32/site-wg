# SSR Page Composition

- Path: `ctx/docs/code/web/ssr/page-composition.md`
- Changed: `20261214`

Locale `inc/layout.html`, `inc/nav.html`, and `inc/footer.html` form a shared SSR shell. Home follows the [product-authorized attention order](../../../product/website.md) as refined by [Home](pages/home.md). A readily reachable offer or contact link can be present in the shell independently of that order.

Present capabilities in ordinary language before named technologies and progressively disclose technical or philosophical depth. Evidence-bearing screenshots, diagrams and demonstrations need accessible context and must not imply unsupported results. Work with Me keeps current offers locally replaceable and distinguishes their readiness; Contact is a direct human handoff. No page creates a product runtime, customer database, payment, provisioning or credentials path. Final copy and visual design remain open.

## Markdown Page Sources

Markdown owns page-specific authored information, including prose, meaningful images and alternative text, links, calls to action and contact or commercial facts. Keep locale-specific sources readable without template execution. HTML is derived from these sources; shared interface chrome and localized interface labels may remain in templates.

Prefer the shared publication template and common styles. Where needed, use semantic named blocks with individual CSS in the shared template. A dedicated Nunjucks template requires a demonstrated composition or functionality need; standalone HTML is exceptional when there is no useful Markdown equivalent. Use existing TeqCMS Blocks and dependency injection rather than introducing a page builder, metadata language or general layout engine. Preserve meaningful anchors, navigation, dynamic behavior, assets, accessibility and established URLs across locales.

Home and Projects render the complete HTML projection of their Markdown; WG does not use a fixed named-block inventory. Preserve meaningful fragment identifiers in Markdown where needed. Shared presentations may add controls and derived lists without duplicating authored content. An ordinary Markdown page must pass the complete publication build without changes to application code, templates or tests.

Markdown also owns the order and membership of page-specific authored sections. A presentation must not enumerate a fixed set of editable content keys, require an exact set of those keys, or omit otherwise valid authored sections. Preserve semantic heading hierarchy and source order. Use the complete rendered Markdown by default; opt into named blocks only where they materially support composition. Derived interface regions (for example Journal evidence) may be placed by a presentation independently of the authored section inventory. Adding, removing or reordering ordinary content sections on Home and Projects must not require changes to executable code, templates, CSS or tests. Prefer shared templates across locales where the existing resolver supports them without additional machinery.
