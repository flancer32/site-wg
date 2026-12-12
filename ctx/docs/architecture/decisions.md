# Architecture Decisions

- Path: `ctx/docs/architecture/decisions.md`
- Template Version: `20261118`
- Changed: `20261212`

## Purpose

Record current durable architecture decisions and relevant rationale, refining product authority. Git preserves superseded decisions.

## Decision 17: Author Main Page Copy In Markdown

- **Decision:** retain localized SSR templates for composition and controls. Use the [page sources](../code/web/ssr/page-composition.md) for prose and metadata. This extends the Markdown boundary in Decision 13 to the seven main destinations.
- **Reasoning:** agents can review and edit copy directly. Readers can compare the source with the page. Templates still handle layout, stable anchors and dynamic Journal lists without maintaining a second copy.

## Decision 13: Publish The Journal From Canonical Markdown

- **Decision:** use locale-specific Markdown as the canonical authored form for every dated Journal article. The existing TeqCMS SSR application derives all localized HTML presentations, and every locale's `.md` URL remains publicly retrievable. `/llms.txt` specially lists the complete English Journal corpus for agent discovery; localized Russian and Spanish Markdown URLs are not listed there.
- **Rejected alternatives:** an agent application, a database or parallel CMS, editable generated HTML, creation of agent-only translations without a demonstrated need, a migration of shared or structurally complex pages, or a sitemap dump as agent discovery.
- **Reasoning:** Markdown is efficient for agents and durable prose authoring across the Journal, while Nunjucks/HTML remains the appropriate authored form for shared layout, human-facing composition, navigation, CTAs, widgets, and structurally complex non-Journal pages. One curated English discovery list avoids duplicating the full multilingual corpus there without preventing direct access to localized Markdown.

## Decision 14: Publish Library Articles From Localized Markdown

- **Decision:** author every Library article in locale-specific Markdown. Render its established `.html` URL through the shared SSR layout and expose the matching raw `.md` route in English, Russian, and Spanish. Keep Library indexes and shared composition as Nunjucks templates; preserve specialized elements as raw HTML inside Markdown where needed, while keeping the publication understandable from the Markdown source without executing those elements.
- **Rejected alternatives:** duplicate authored HTML and Markdown, change established human URLs, convert collection indexes into Markdown, or publish only one locale's durable knowledge to agents.
- **Reasoning:** Library articles are durable explanatory material that benefits from agent-friendly editing and direct machine reading in each maintained language. Localized sources preserve the site's human-language parity while derived HTML retains the current public route and shared shell.

## Decision 16: Keep Telegram Digests In Their Source Channel

- **Decision:** publish Telegram Digests in the source channel and remove digest content, dated archives, and discovery links from wiredgeese.com. Keep a localized index-only notice that links to the source chat. Keep the PDE and Telegram Desk presentation on Current Work without a digest-demo link.
- **Rejected alternatives:** retain the public website archive, expose localized copies, or keep a website demo route.
- **Reasoning:** channel participants accept publication in their channel; the website archive exposed the same discussion in a separate public surface.

## Decision 1: Keep TeqCMS With A Thin Project Adapter

- **Decision:** use TeqCMS as the site engine and keep repository-specific runtime behavior in a small Node.js adapter under `src/`.
- **Rejected alternatives:** rebuild the engine for semantic repositioning; create separate applications for commercial, Journal, current-work, or history surfaces; move runtime behavior into templates.
- **Reasoning:** the product change requires different public meaning and relationships, not a new platform.

## Decision 2: Keep Context And Authored Sources Authoritative

- **Decision:** keep product and engineering truth in `ctx/`, implementation inputs in `tmpl/`, source-controlled assets, code, and configuration, and `web/` as downstream output.
- **Rejected alternatives:** treat generated pages, existing route structure, or current code behavior as authority when they conflict with accepted context.
- **Reasoning:** product meaning must flow through `product -> architecture -> environment -> code`; implementation inertia cannot reinstate a superseded model.

## Decision 3: Keep One Locale-Aware Publication System

- **Decision:** keep one multilingual SSR/publication architecture and resolve locale and canonical route information at the shared application boundary before page-specific enrichment.
- **Rejected alternatives:** duplicate locale rules across templates or semantic surfaces; create locale- or surface-specific applications.
- **Reasoning:** identity, maturity, evidence, and commercial semantics must remain consistent across maintained locales.

## Decision 4: Keep Promoted And Customer Runtimes Outside The Site

- **Decision:** allow wiredgeese.com to present and sell external capabilities without becoming a PDE runtime, Desk host, customer MCP server, Telegram credential holder, customer storage owner, product deployment, CRM, payment processor, or provisioning system.
- **Rejected alternatives:** add a runtime responsibility merely because the site promotes, documents, links to, or commercially qualifies it.
- **Reasoning:** those systems have distinct state, credentials, authority, deployment, failure, support, and revocation boundaries.

## Decision 5: Separate Active Journal From Durable History

- **Decision:** make Journal/Events a directly discoverable active evidence surface connected to current work, offers, hypotheses, and current status. Keep historical projects, older articles, books, technical material, and discontinued work intentionally reachable while current Projects remains a separate capability surface.
- **Rejected alternatives:** erase historical material; make Journal footer-only; treat Journal as an equivalent archive collection; let retained history dominate current meaning; require a generic cross-collection hub without a demonstrated visitor job.
- **Reasoning:** current evidence and chronology have a first-class architectural responsibility, while preservation still does not imply navigational dominance.

## Decision 6: Defer Commercial Automation

- **Decision:** use a direct, context-aware human handoff while qualification, scope, price, deployment, trust, and delivery boundaries are being learned.
- **Rejected alternatives:** infer a new form pipeline, analytics funnel, CRM, checkout, payment processor, provisioning service, or customer database from the existence of current offers.
- **Reasoning:** human-controlled commercial truth is sufficient at present and avoids premature state and authority owners.

## Decision 7: Expose The Accountable Maker And Agent Participation

- **Decision:** represent Alex Gusev as the accountable human maker and AI agents as hired, authorized working participants. Treat Alex's current own software estate, including wiredgeese.com, as working evidence of this development practice while keeping development-time agent participation separate from production-runtime capability. Show the model as Alex's evolving, practice-derived approach rather than a universal agent-development doctrine.
- **Rejected alternatives:** imply a larger organization; hide human accountability; describe agents as occasional external tools with no normal role in current development; describe them as employees, owners, autonomous developers, or independent commercial authorities; require agent execution for every task; infer autonomous agents inside the deployed site; present Alex as a guru teaching the one correct agent workflow.
- **Reasoning:** the model must be visible as a practice applied to real software rather than only a narrative. That internal evidence does not establish unlimited capacity, superior outcomes, external demand, commercial success, a universally correct methodology, or a production-agent architecture.

## Decision 8: Use Flexible Semantic Destinations

- **Decision:** expose Home, Research, Projects, Journal, Work with Me and About, and keep Books, Library, Archive and Contact intentionally reachable. Use provisional route choices in [routes](../code/web/ssr/routes.md); preserve valuable existing URLs and locale-aware redirects.
- **Reasoning:** visitors have different needs. Semantic reachability matters more than a fixed header count, label or layout.

## Decision 9: Separate Systems, Evidence And Replaceable Offers

- **Decision:** explain human capabilities before implementation names. Keep [project roles and maturity](../product/projects.md) independent of [replaceable offers](../product/economics.md) so either can change without altering site identity or runtime architecture.
- **Reasoning:** demonstrations, external deployment readiness and commercial hypotheses differ, and must not become a uniform catalogue or claim of customer success.

## Decision 10: Treat Product-Specific Context As An Optional Transfer Asset

- **Decision:** allow an agreed delivery to include bounded cognitive context and development guidance for another accountable human-and-agent team while keeping source, deployment, context, ownership, licensing, modification, operation, and support as separate grants.
- **Rejected alternatives:** include all internal context in every delivery; equate source access with development continuity; promise autonomous maintenance; make the site an automated context-transfer service.
- **Reasoning:** context can preserve development intent, but transfer creates confidentiality, rights, competence, authority, update, and support boundaries requiring explicit human control.

## Decision 11: Separate Event Chronology From Current Canonical State

- **Decision:** let Events preserve dated observations and changes while product authority and corresponding current-state surfaces own the latest accepted status. Link the two without allowing publication to change status automatically.
- **Rejected alternatives:** use Journal as the only product-state store; rewrite old Events whenever status changes; infer canonical truth or validation from posting activity.
- **Reasoning:** an inspectable chronology and an unambiguous current state have different lifecycle and correction semantics.

## Decision 12: Order Home From Concrete To General

- **Decision:** implement [Home priorities](../product/website.md#first-impression) through linked examples, with early access to offers and direct contact.
- **Reasoning:** visitors can inspect a result or discuss a need without first learning the theory. This leaves copy, layout and other exploration paths open.
