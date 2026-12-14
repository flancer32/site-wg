# Publication Architecture

- Path: `ctx/docs/verification/architecture/publication.md`
- Template Version: `20260923`
- Changed: `20261214`

## P3 — Authored Sources And Evidence Chronology

Compare the complete pre-migration public Markdown and URL inventory against CMS source validation, catalog, HTTP routes and generated discovery in every locale. Diagnose missing translations separately from invalid sources or templates; preserve dates, keys, relations, content and valuable legacy URLs. Validate required Journal dates and relations. Compare full archive and recent and related selections at fixed dates, including all exclusions and equal-date ordering. Verify all advertised sitemap and llms URLs, locale alternatives, canonical consistency, historical redirect queries, static assets and localized errors.

In a temporary fixture, add top-level and nested ordinary Markdown pages in all three locales, including a discovery opt-out and a valid non-English-only page, without code, route, template or test changes. Generate discovery with production origin and run the complete build test and typecheck sequence with the fixture present. Verify rendered HTML, raw source, footer links and discovery, including absence of a false Markdown alternate, then remove the fixture. Verify named-block pages, neutral and exact-language Markdown, extension negotiation, nested indexes, HEAD, social previews and Contact topics using the real CLI and HTTP runtime. Generate discovery before packaging with production origin and locale policy; do not dispatch production deployment before human acceptance.


Read [Journal and evidence](../../product/journal-and-evidence.md), [architecture state](../../architecture/state.md), [publication decisions](../../architecture/decisions.md), and [rendering](../../code/web/ssr/rendering.md). Trace a current Journal and Library article from locale Markdown in `tmpl/web/` through publication handling to HTML and raw Markdown responses. Verify titles and publication metadata, chronology, article relationships, current-state links, and discoverability. Compare the [selection rules](../../product/journal-and-evidence.md#recent-entries-and-archive) against the full index in each maintained locale. Include an eligible item exactly on the cutoff, one a day older and a recent excluded item. Check that the recent list includes only the first of these, Home shows the first three eligible items when available and all three remain in the archive and eligible for relevant relationships. Use fixed-date cases to verify selection and inspect rendered discovery separately. Check original article links under [P2](../product/visitor-paths.md#p2--routes-and-historical-continuity).

For [composed pages](../../code/web/ssr/page-composition.md#markdown-page-sources), compare each locale’s raw Markdown response to the authored file. Check metadata, authored fragment identifiers where present, rendered content, dynamic lists and the alternate source link on the established HTML route. Do not prescribe a fixed inventory of editorial sections, links, claims, prices or wording in executable checks. Missing or malformed sources must not fall through to a different language or template execution.

Verify editable page structure with temporary Markdown-only changes: add a previously unknown project section, remove an existing project and reorder two projects in each maintained locale. Confirm rendered membership and order, raw source, surviving anchors and successful normal build/tests/typecheck without changes to code, styles, templates or tests. Insert, remove and reorder an ordinary Home content section and verify visible membership/order, HTTP 200, metadata and retained dynamic Journal. Restore fixtures afterward. For composition-only evolution use these targeted checks and representative route checks; reuse unchanged migration evidence rather than repeating the full historical inventory audit.

Check that generated `web/` content, indexes, sitemap, and `/llms.txt` match authored sources without becoming their authority. Run `npm test`, `npm run typecheck` and CMS discovery generation where the publication scope changes; inspect the resulting routes and sitemap rather than relying on command exit alone. A historical event may remain accurate while its current status has changed.

**Applicability:** Page, Journal or Library Markdown is authored for a maintained locale.

**Expected observation:** Canonical Markdown drives HTML/raw routes and discovery. Filtering never removes an article from the full chronology or severs its current-state relationships.

**Reach and blind spot:** Passing tests and generated indexes cannot establish the truth of article claims or external events.

**Follow-up:** Record provenance and the observed state. If the expectation fails, localize the failing declaration before proposing a cause; after an authorized correction, repeat this check against the same expectation.
