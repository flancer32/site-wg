# Product Visitor Paths

- Path: `ctx/docs/verification/product/visitor-paths.md`
- Changed: `20261212`

## P1 — Destinations, Home And Visitor Journeys

**Target:** [public projection](../../product/website.md), [structure](../../architecture/structure.md), [Home](../../code/web/ssr/pages/home.md) and [navigation](../../code/web/ssr/navigation.md).

**Approach:** When the target is implemented, render Home and navigate on desktop and a narrow viewport in en, ru and es. Review the [editorial criteria](../../product/website.md#editorial-review-criteria): the shared question of useful AI, Alex’s practical exploration and accountable role, inspectable results, and a clear connection to paid help or a concrete offer. Check direct access to current offers and human contact. Walk independent result-to-evidence/offer/contact, Research-to-project/observation, Journal-to-current-state, and About-to-cooperation paths. Confirm Research is questions, not a catalogue or fixed plan, and Projects relates capability to honest status. Find Books, Library, Archive and Contact without search-only reliance. Review meaning and prominence without prescribing exact slogans, layout counts or geometry. Check the Journal preview separately under [P3](../architecture/publication.md#p3--authored-sources-and-evidence-chronology).

**Expected observation:** The practical AI question, Alex’s practice, relevant results and a path to paid work are clear before specialist explanation; destinations and paths are meaningful, accessible and reachable; responsive and localized presentations retain the same meaning.

**Applicability and acquisition:** Authored sources and a reachable local or approved public build. Human review of rendered pages and link targets; semantic automated probes can support but not replace review.

**Reach and follow-up:** Sampling cannot prove every visitor behavior or translation nuance. Record locale, viewport, paths and gaps, mark unavailable observations unknown, and repeat affected paths after corrections.

## P2 — Routes And Historical Continuity

**Target:** [routes](../../code/web/ssr/routes.md), [Journal](../../product/journal-and-evidence.md) and [architecture preservation](../../architecture/behavior.md#preservation-flow).

**Approach:** Compare the pre-change route inventory and redirect map with authored and served routes in all three locales. Check each affected valuable path remains available or reaches its closest truthful equivalent by a locale-preserving permanent redirect; test mapped legacy campaign and article aliases. Verify `/{locale}/blog/` is the canonical Journal index, and `/{locale}/blog.html` remains a reachable noncanonical alias or redirects deliberately to the equivalent locale index. Check Books metadata separately from incoming and final paths: currently both `/{locale}/products/` and `/{locale}/products.html` redirect to `/{locale}/products`, while canonical metadata identifies `/{locale}/products/`; do not infer a new redirect from the canonical declaration. For every affected valuable deep link, open the original URL with its fragment in a browser, follow any redirect, and confirm the resulting fragment resolves to the actual corresponding visible target element. For a split page, confirm the old landing page retains each original ID and links directly to the correct new content, or separately approved client-side handling leads to the correct target. HTTP response checks alone cannot validate fragments. Confirm canonical/alternate links, sitemap and representative Journal and Library HTML/raw Markdown URLs; dated article chronology and historical status remain intelligible, with intentional internal discovery. If no equivalent is known, mark the mapping unresolved instead of accepting a misleading destination.

**Expected observation:** Valuable URLs, history and locale remain intact; retired offers do not become current by redirect. New Research and retained destinations resolve consistently.

**Applicability and acquisition:** Route inventory, redirect map and a renderable build, with authorized access to any required public history. Use targeted HTTP responses and source inspection; compare every affected route, sample representative unchanged publication routes.

**Reach and follow-up:** A successful response alone does not establish semantic equivalence, claim truth or complete historical inventory. Record scope and unavailable baseline as unknown; recheck changed routes and their links after correction.
