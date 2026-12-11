# Architecture Decisions

- Path: `ctx/docs/architecture/decisions.md`
- Template Version: `20260605`
- Changed: `20261211`

## Purpose

Record the active durable architecture decisions and make revision or supersession of earlier decisions explicit.

Only the current decision text in this document is normative, subject to the product authority and transition noted in [the downstream conflict registry](overview.md#product-translation-boundary): the earlier product assumptions in Decisions 9 and 12 do not govern acceptance of the reconstructed target. A `Revised` or `Supersedes` note identifies historical continuity; superseded wording is not an active alternative.

## Decision 13: Publish The Journal From Canonical Markdown

- **Status:** revised.
- **Decision:** use locale-specific Markdown as the canonical authored form for every dated Journal article. The existing TeqCMS SSR application derives all localized HTML presentations, and every locale's `.md` URL remains publicly retrievable. `/llms.txt` specially lists the complete English Journal corpus for agent discovery; localized Russian and Spanish Markdown URLs are not listed there.
- **Rejected alternatives:** an agent application, a database or parallel CMS, editable generated HTML, creation of agent-only translations without a demonstrated need, a migration of shared or structurally complex pages, or a sitemap dump as agent discovery.
- **Reasoning:** Markdown is efficient for agents and durable prose authoring across the Journal, while Nunjucks/HTML remains the appropriate authored form for shared layout, human-facing composition, navigation, CTAs, widgets, and structurally complex non-Journal pages. One curated English discovery list avoids duplicating the full multilingual corpus there without preventing direct access to localized Markdown.

## Decision 14: Publish Library Articles From Localized Markdown

- **Status:** added.
- **Decision:** author every Library article in locale-specific Markdown. Render its established `.html` URL through the shared SSR layout and expose the matching raw `.md` route in English, Russian, and Spanish. Keep Library indexes and shared composition as Nunjucks templates; preserve specialized elements as raw HTML inside Markdown where needed, while keeping the publication understandable from the Markdown source without executing those elements.
- **Rejected alternatives:** duplicate authored HTML and Markdown, change established human URLs, convert collection indexes into Markdown, or publish only one locale's durable knowledge to agents.
- **Reasoning:** Library articles are durable explanatory material that benefits from agent-friendly editing and direct machine reading in each maintained language. Localized sources preserve the site's human-language parity while derived HTML retains the current public route and shared shell.

## Decision 15: Bound Telegram Digest To The PDE Demonstration

- **Status:** superseded by Decision 16.
- **Decision:** publish a locale-specific Markdown index and dated digest artifacts under the PDE Telegram Digest subtree. Derive their HTML pages through the existing SSR publication mechanism. Reach the demonstration through Telegram Desk on Current Work; keep Telegram connection, credentials, session, and retrieval in the external PDE runtime.
- **Rejected alternatives:** a standalone digest product or service, Journal Events, Library articles, a separate renderer, and website-owned Telegram runtime state.
- **Reasoning:** the digests demonstrate an already working PDE/Telegram Desk capability, while the website only publishes its resulting artifacts. Their dates identify daily snapshots of channel discussion rather than the site's own development chronology.

## Decision 16: Keep Telegram Digests In Their Source Channel

- **Status:** added.
- **Decision:** publish Telegram Digests in the source channel and remove digest content, dated archives, and discovery links from wiredgeese.com. Keep a localized index-only notice that links to the source chat. Keep the PDE and Telegram Desk presentation on Current Work without a digest-demo link.
- **Rejected alternatives:** retain the public website archive, expose localized copies, or keep a website demo route.
- **Reasoning:** channel participants accept publication in their channel; the website archive exposed the same discussion in a separate public surface.

## Decision 1: Keep TeqCMS With A Thin Project Adapter

- **Status:** retained.
- **Decision:** use TeqCMS as the site engine and keep repository-specific runtime behavior in a small Node.js adapter under `src/`.
- **Rejected alternatives:** rebuild the engine for semantic repositioning; create separate applications for commercial, Journal, current-work, or history surfaces; move runtime behavior into templates.
- **Reasoning:** the product change requires different public meaning and relationships, not a new platform.

## Decision 2: Keep Context And Authored Sources Authoritative

- **Status:** retained and clarified.
- **Decision:** keep product and engineering truth in `ctx/`, implementation inputs in `tmpl/`, source-controlled assets, code, and configuration, and `web/` as downstream output.
- **Rejected alternatives:** treat generated pages, existing route structure, or current code behavior as authority when they conflict with accepted context.
- **Reasoning:** product meaning must flow through `product -> architecture -> environment -> code`; implementation inertia cannot reinstate a superseded model.

## Decision 3: Keep One Locale-Aware Publication System

- **Status:** retained.
- **Decision:** keep one multilingual SSR/publication architecture and resolve locale and canonical route information at the shared application boundary before page-specific enrichment.
- **Rejected alternatives:** duplicate locale rules across templates or semantic surfaces; create locale- or surface-specific applications.
- **Reasoning:** identity, maturity, evidence, and commercial semantics must remain consistent across maintained locales.

## Decision 4: Keep Promoted And Customer Runtimes Outside The Site

- **Status:** retained and broadened.
- **Decision:** allow wiredgeese.com to present and sell external capabilities without becoming a PDE runtime, Desk host, customer MCP server, Telegram credential holder, customer storage owner, product deployment, CRM, payment processor, or provisioning system.
- **Rejected alternatives:** add a runtime responsibility merely because the site promotes, documents, links to, or commercially qualifies it.
- **Reasoning:** those systems have distinct state, credentials, authority, deployment, failure, support, and revocation boundaries.

## Decision 5: Separate Active Journal From Durable History

- **Status:** revised; supersedes the prior decision that grouped Journal with Project Archive, Library, Books, and other secondary retained knowledge.
- **Decision:** make Journal/Events a directly discoverable active evidence surface connected to current work, offers, hypotheses, and current status. Keep projects, older articles, books, technical material, and discontinued work on an intentionally reachable durable/history surface.
- **Rejected alternatives:** erase historical material; make Journal footer-only; treat Journal as an equivalent archive collection; let retained history dominate current meaning; require a generic cross-collection hub without a demonstrated visitor job.
- **Reasoning:** current evidence and chronology have a first-class architectural responsibility, while preservation still does not imply navigational dominance.

## Decision 6: Defer Commercial Automation

- **Status:** retained and generalized.
- **Decision:** use a direct, context-aware human handoff while qualification, scope, price, deployment, trust, and delivery boundaries are being learned.
- **Rejected alternatives:** infer a new form pipeline, analytics funnel, CRM, checkout, payment processor, provisioning service, or customer database from the existence of current offers.
- **Reasoning:** human-controlled commercial truth is sufficient at present and avoids premature state and authority owners.

## Decision 7: Expose The Accountable Maker And Agent Participation

- **Status:** retained and clarified.
- **Decision:** represent Alex Gusev as the accountable human maker and AI agents as hired, authorized working participants. Treat Alex's current own software estate, including wiredgeese.com, as working evidence of this development practice while keeping development-time agent participation separate from production-runtime capability. Show the model as Alex's evolving, practice-derived approach rather than a universal agent-development doctrine.
- **Rejected alternatives:** imply a larger organization; hide human accountability; describe agents as occasional external tools with no normal role in current development; describe them as employees, owners, autonomous developers, or independent commercial authorities; require agent execution for every task; infer autonomous agents inside the deployed site; present Alex as a guru teaching the one correct agent workflow.
- **Reasoning:** the model must be visible as a practice applied to real software rather than only a narrative. That internal evidence does not establish unlimited capacity, superior outcomes, external demand, commercial success, a universally correct methodology, or a production-agent architecture.

## Decision 8: Use Flexible Semantic Destinations Instead Of Fixed Primary Labels

- **Status:** supersedes the prior decision fixing `Products / How it works / Alarisa` as permanent primary semantics.
- **Decision:** require direct discovery of Brand/Home, current commercial entry points, current work and systems, Journal/Events, how the work is made, and a distinct commercial action. Allow labels, paths, grouping, header-link count, and the prominence of particular offers or systems to evolve under product authority.
- **Rejected alternatives:** preserve legacy personal-site navigation; require a generic Products catalogue before an offer; keep Journal in secondary navigation; freeze MCP, Telegram, or Alarisa as permanent header identity; create separate applications for semantic surfaces.
- **Reasoning:** durable architecture should preserve visitor jobs and relationships, not provisional labels or a catalogue-centered snapshot.

## Decision 9: Separate Foundation, Proof, Systems, And Commercial Objects

- **Status:** revised; supersedes the prior decision that made Alarisa the principal vision and Telegram the singular current concrete offer.
- **Decision:** keep TeqFW as technical North Star, ADSM as complementary methodology, Alarisa as major ongoing proof and long-term product direction, PDE as an independently useful product within that direction, Desks as modules that may have separate early product value, books as separate knowledge products, and new-product construction as the primary strategic commercial capability.
- **Rejected alternatives:** treat these objects as equivalent catalogue items; make Alarisa the foundation or universal container; present it as market-ready; turn MCP into a generic-integration offer; make every current capability an offer without product authority; or replace product construction with a service catalogue.
- **Reasoning:** the objects have different architectural relationships and runtime boundaries. Current commercial priority may change without requiring a site-identity or platform redesign.

## Decision 10: Treat Product-Specific Context As An Optional Transfer Asset

- **Status:** retained.
- **Decision:** allow an agreed delivery to include bounded cognitive context and development guidance for another accountable human-and-agent team while keeping source, deployment, context, ownership, licensing, modification, operation, and support as separate grants.
- **Rejected alternatives:** include all internal context in every delivery; equate source access with development continuity; promise autonomous maintenance; make the site an automated context-transfer service.
- **Reasoning:** context can preserve development intent, but transfer creates confidentiality, rights, competence, authority, update, and support boundaries requiring explicit human control.

## Decision 11: Separate Event Chronology From Current Canonical State

- **Status:** added.
- **Decision:** let Events preserve dated observations and changes while product authority and corresponding current-state surfaces own the latest accepted status. Link the two without allowing publication to change status automatically.
- **Rejected alternatives:** use Journal as the only product-state store; rewrite old Events whenever status changes; infer canonical truth or validation from posting activity.
- **Reasoning:** an inspectable chronology and an unambiguous current state have different lifecycle and correction semantics.

## Decision 12: Preserve All Three Site Responsibilities Without Formal Symmetry

- **Status:** added.
- **Decision:** make Sell, Demonstrate, and Document structurally first-class, give aligned selling immediate operational priority, and avoid encoding equal visual or navigation weight as an architectural invariant.
- **Rejected alternatives:** reduce the site to a catalogue, portfolio, consultancy, archive, technical blog, or single-offer funnel; impose a three-column or equal-link structure merely to signal conceptual equality.
- **Reasoning:** the responsibilities reinforce one another, while the current funding stage and future evidence must be able to change attention without an architecture rewrite.
