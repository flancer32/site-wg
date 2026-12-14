# SSR Layouts

- Path: `ctx/docs/code/web/ssr/layouts.md`
- Template Version: `20260630`
- Changed: `20261214`

## Purpose

Describe the shared SSR shell, its stable regions, and its accessibility baseline.

## Shared Shell

Each locale defines the structural layout under `tmpl/web/{locale}/inc/layout.html`. It owns localized document metadata, canonical and alternate links supplied by CMS publication, shared assets, a skip link, header, one focusable main region, optional publication-discussion CTA, and footer. The footer keeps the main `@wiredgeese` contact and the Alex Gusev Lab Telegram destination matching the current locale permanently discoverable. Markdown owns page-specific metadata and authored content; presentation templates supply shared interface and narrowly justified composition and assets.

The shell supports brand, navigation, commercial action where required, locale switching, main content, and secondary discovery. Its eventual semantic grouping derives from Product and Architecture, not a Products/Knowledge split. The header remains subject to the navigation model in `navigation.md`.

## Footer

Keep the existing palette and identity in a compact, secondary footer. At wide desktop widths arrange four aligned groups: identity (Wired Geese, Alex Gusev, development and research), Work (Work with me, Contact, How I work), Materials (Research, Projects, Journal, Books, Library, Archive), and Connection (About me, @wiredgeese, the locale-specific Alex Gusev Lab channel). Localize labels naturally in English, Russian, and Spanish. Preserve existing meaningful destinations, including the Books anchor. Remove repeated brand and author taglines and avoid a separate Telegram row.

Use smaller regular-weight navigation with tight but readable spacing, clear hierarchy, adequate contrast and usable targets. Links need visible hover and keyboard-focus treatment; persistent underlines are unnecessary in identified footer navigation. Beneath a subtle divider, place copyright and author on the left and linked [Powered by TeqCMS](https://cms.teqfw.com/) attribution and conditional MD and Source controls on the right. Wrap the row and reflow or stack groups without overflow, clipping or lost links at intermediate and narrow widths. Copyright and attribution remain visible without publication controls.

MD and Source are ordinary, discreet links with decorative document and GitHub icons, accessible names and localized destination hints. MD opens the current locale's published raw Markdown without download semantics. Source opens the corresponding public authored Markdown file on the repository `main` branch; it is not release provenance. Show each control only when its resource is available. HTML-only pages, redirects and not-found pages have no Markdown-specific controls.

## Stable Presentation And Accessibility

The shared styles provide tokens, centered reading surfaces with aligned authored and derived regions, consistent heading and spacing rhythm, restrained cards, visible commercial links and shared controls. Use a comfortable reading measure where practical and preserve responsive reflow. The visual register remains calm, specific, technically credible, and candid about maturity. Page-specific CSS may refine presentation without depending on the membership or order of authored sections.

- A skip link reaches the focusable main region.
- Keyboard focus is visible; current navigation uses `aria-current`.
- Compact-menu state uses `aria-expanded` and `aria-controls`; `Escape` closes it.
- Decorative icons have empty alternative text when adjacent text names the link.
- Reduced-motion preference suppresses non-essential transitions.
- Print removes navigation, footer, and discussion CTA while preserving the document.

Responsive reflow may change emphasis and grouping but must not hide substantive content or change destination identity.
