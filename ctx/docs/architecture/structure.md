# Architecture Structure

- Path: `ctx/docs/architecture/structure.md`
- Template Version: `20260605`
- Changed: `20261212`

## Purpose

Describe the major architectural blocks, semantic surfaces, page-family relationships, and runtime boundaries required by the current product model.

## Architectural Blocks

- `ctx/` — normative cognitive context governing product meaning and engineering constraints.
- `tmpl/web/` — multilingual composition templates, canonical page, Journal, Library and PDE notice Markdown, and shared partials.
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

- **Home** links working examples to evidence, offers and contact in the [order set by the product](../product/website.md#first-impression).
- **Research** presents overlapping cognitive, action, engineering and economic questions; it links illustrative projects and evidence without reducing directions to a catalogue or roadmap.
- **Projects** connects [systems](../product/projects.md) to capabilities, maturity and evidence across research directions.
- **Journal** provides dated observations, experiments and results, with chronological discovery, current-state links and honest corrections.
- **Work with Me** presents replaceable current offers, their maturity and direct human handoff. **About** presents identity, professional path, worldview and motivation. Books, Library, Archive and Contact retain distinct roles and discoverability.

## Journal And Current-State Structure

Journal is an active evidence surface, structurally separate from the durable/history surface. Event pages and cumulative threads must be linkable to affected systems, offers, hypotheses, and status-bearing destinations.

[State](state.md#journal-chronology-and-current-state) separates event history from current facts. [Integration](integration.md) defines external links, human contact and agreed transfers. Adding an application, state owner, detailed page branch or runtime integration requires an upstream need and explicit approval of ownership, trust and lifecycle under the [approval rules](constraints.md#approval-cases).
