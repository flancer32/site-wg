# Architecture Structure

- Path: `ctx/docs/architecture/structure.md`
- Template Version: `20260605`
- Changed: `20261211`

## Purpose

Describe the major architectural blocks, semantic surfaces, page-family relationships, and runtime boundaries required by the current product model.

## Architectural Blocks

- `ctx/` — normative cognitive context governing product meaning and engineering constraints.
- `tmpl/web/` — multilingual composition templates, canonical Journal, Library, and PDE notice Markdown, and shared partials.
- `src/` plus `teqcms.config.mjs` — thin application-extension block adapting TeqCMS to justified project behavior.
- `web/` — browser-delivered and generated publication artifacts.
- `bin/` and `etc/` — site operation and deployment support.
- external destinations and systems — public references, sellers, TeqFW material, PDE and Desk runtimes, MCP deliveries, Telegram connections, customer resources, and customer hosts outside the website runtime.

These blocks continue to form one multilingual SSR/publication system. Sell, Demonstrate, Document, and retained history are semantic responsibilities inside that system, not separate applications.

## Responsibility Boundaries

- Cognitive context defines accepted meaning; runtime behavior must not become the hidden source of product strategy.
- Product documentation owns identity, object kinds, maturity, evidence semantics, commercial direction, and page-level visitor jobs.
- Architecture owns structural reachability, page-family relationships, state separation, runtime boundaries, and durable downstream constraints.
- Templates express approved public composition and content; they do not originate product hierarchy or status.
- The project adapter owns only justified site-specific request, route, render, and publication behavior.
- Publication output remains derived and traceable to authored sources.
- External deployments own their credentials, private data, operation, authority, and lifecycle under their own agreements.

## Public Surface Topology

The shared shell and contextual links make Home, Research, Projects, Journal, Work with Me and About discoverable. Books, Library, Archive and Contact remain intentionally reachable. Grouping and labels are provisional: a destination need not occupy its own header link, nor require a separate application. Journal cannot be footer-only. Direct contact and current offers are easy to reach from Home and relevant contexts.

## Page-Family Relationships

- **Home** introduces Alex and his question, presents the three concrete capabilities before theory, the four research directions, cooperation, recent Journal activity, then deeper discovery in the product-authorized order. Quick access to offers and contact may coexist with that sequence.
- **Research** presents overlapping cognitive, action, engineering and economic questions; it links illustrative projects and evidence without reducing directions to a catalogue or roadmap.
- **Projects** associates TeqCMS, PDE, ADSM, Mindstream and TeqFW with human capabilities, honest maturity and claim-specific evidence. Alarisa remains a long-term experimental direction rather than a mandatory flagship. Projects can support several directions.
- **Journal** provides dated observations, experiments and results, with chronological discovery, current-state links and honest corrections.
- **Work with Me** presents replaceable current offers, their maturity and direct human handoff. **About** presents identity, professional path, worldview and motivation. Books, Library, Archive and Contact retain distinct roles and discoverability.

The TeqCMS example supports owner-directed website changes; PDE presents person-controlled representation and limited delegated authority, not mere connectivity; ADSM shows Alex's agent-directed engineering practice. Demonstration, owner experience, potential capability and proven external outcome remain distinct.

## Journal And Current-State Structure

Journal is an active evidence surface, structurally separate from the durable/history surface. Event pages and cumulative threads must be linkable to affected systems, offers, hypotheses, and status-bearing destinations.

An Event records chronology; a system or offer destination communicates current accepted public state. One may link to and explain the other, but the Journal must not silently become the canonical owner of current product status.

## Site And Product Boundary

The site can describe current offers and link evidence or human contact without becoming a product or customer runtime. PDE, Desks, credentials, customer storage, payment, CRM and provisioning remain outside it. A bounded transfer of source, deployment knowledge or context follows a separate agreement and conveys no automatic rights or support.

## Expansion Rule

No new runtime area, persistent state owner, offer-specific backend, event store, analytics system, or detailed page branch is justified solely by the current semantic model. Introduce such structure only after an upstream requirement and explicit architecture approval establish the owner, authority, trust, and lifecycle boundaries.
