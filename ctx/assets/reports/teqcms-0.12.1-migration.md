# TeqCMS 0.12.1 Migration: Audit Evidence

This report records migration evidence for external review. It is not an authoritative project declaration or a claim that external audit, production deployment, or owner UAT has occurred.

## Scope and baseline

- Baseline commit: `be48a1a2819e9b30685f3c992c5dc602b6068cf7`.
- Scope: GitHub issues [#41](https://github.com/flancer32/site-wg/issues/41)–[#46](https://github.com/flancer32/site-wg/issues/46): obsolete translation cleanup, target context and CMS integration, publication and enrichment, Journal and Library projections, discovery and URL continuity, and integrated delivery. The issues remain open for external acceptance.
- Target dependency: published `@flancer32/teq-cms@0.12.1`.
- Baseline corpus: 402 localized Markdown sources; 32 Library descriptions were added to satisfy source metadata requirements.

## Content changes for review

Fifteen historical articles received targeted editorial changes across English, Spanish, and Russian: five article identities in each locale. Changes remove descriptions of the obsolete CMS-managed translation mechanism while retaining unrelated history. The identities under `tmpl/web/{en,es,ru}/blog/2025/` are:

- `20250529-01-teq-cms-demo.md` — remove the obsolete automatic-translation capability claim.
- `20250603-01-site-on-teq-cms.md` — remove the obsolete built-in AI-translation claim.
- `20250627-01-nutrilog-on-teqcms.md` — remove the old translation API workflow and full-automation claim.
- `20250703-01-es-on-personal-site.md` — remove attribution to the obsolete CMS mechanism while retaining the translation event and recorded costs.
- `20250718-01-ai-agents-vs-api-translation.md` — remove attribution of the old API mechanism to TeqCMS while retaining the general comparison.

## Verification evidence

- Discovery and continuity comparison: all 441 sitemap URLs and 133 neutral Markdown URLs in `llms.txt` returned HTTP 200 with the appropriate representation. All 708 redirect checks reached HTTP 200 and preserved queries; 12 baseline 404s were corrected. Journal archive coverage: 83 articles in each of three locales. Standalone HTML inventory: 39 localized resources. These counts describe the migration comparison; they do not prove external search-engine indexing.
- The corpus comparison checked exact raw Markdown and HTML for 402 of 402 localized sources. DOM body comparison covered 381 bodies; the 15 authorized editorial exceptions are listed above.
- Eight screenshot comparisons were performed for representative presentation. They are sampled visual evidence, not exhaustive browser or viewport coverage.
- Repository test run: 35 of 35 tests passed. A temporary ordinary undated Markdown fixture covered English, Spanish, and Russian without application code, template, or route changes, then was removed from the production tree.
- The workflow build and archive were exercised locally with production origin `https://wiredgeese.com` and the configured locale and engine values. This is local build evidence; the production workflow was not dispatched.

## Reproduction

Use the supported Node.js environment and install the dependencies from the candidate revision. Run:

```bash
TEQ_CMS__BASE_URL=https://wiredgeese.com \
TEQFW_TMPL__ALLOWED_LOCALES=en,es,ru \
TEQFW_TMPL__DEFAULT_LOCALE=en \
TEQFW_TMPL__ENGINE=nunjucks \
  ./node_modules/.bin/teq cms:generate
npm test
```

Compare generated `web/sitemap.xml`, `web/llms.txt`, and `web/robots.txt` with the source inventory and HTTP responses; run the integration fixture and redirect checks included in the repository tests. The workflow build and packaging sequence is in `.github/workflows/publish.yml`. Screenshot comparisons and production behavior require their respective observation environments and are not established by these commands alone.

## Limits and outstanding acceptance

- The installed `adsm-ctx validate` CLI failed before validation with `Namespace rule is not found for Address 'TeqFw_Cli_Config'`; no successful CLI validation is claimed. Manual structural and local-link checks do not replace it.
- The rollback procedure is documented in `README.md`. The tracked service example's working directory differs from the workflow's switched `prod` directory; the installed production unit and its actual working directory are unverified. An authorized operator must verify that the active unit uses the switched directory before applying that procedure.
- Production deployment, production smoke tests, external audit, and real owner-directed GPT-chat UAT remain pending. A fixture proves a bounded technical contract and is not owner UAT. No production secrets were inspected for this report.
