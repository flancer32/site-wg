# Architecture Behavior

- Path: `ctx/docs/architecture/behavior.md`
- Template Version: `20261105`
- Changed: `20261211`

## Purpose

Describe the stable site flows required to sell, demonstrate, and document the work while preserving publication, authority, and external-runtime boundaries.

## Authoring And Publication Flow

Product meaning is accepted in `ctx/docs/product/`, refined through architecture, environment, and code context, and only then expressed in templates and implementation.

`product context -> architecture -> environment -> code guidance -> authored sources -> TeqCMS rendering/publication -> derived web output`

Generated output does not feed meaning upstream. Template, canonical Markdown publication, asset, and configuration sources remain implementation inputs; browser-facing output under `web/` remains derived. Publication must preserve semantic parity across maintained locales.

## Development Participation Flow

wiredgeese.com evolves through the product-authorized human-directed agent model:

`Alex defines intent and authorizes work -> Alex and/or authorized AI agents perform development tasks -> results are verified -> Alex accepts consequential results -> observations update context, tools, architecture, or process -> approved sources are published`

AI agents are normal development participants and may support analysis, inspection, design, implementation, refactoring, testing, verification, documentation, deployment preparation, and explicitly authorized operations. Alex works mainly by directing them, while retaining intent, architecture, constraints, integration, verification, acceptance, and accountability. The flow does not require every task to be delegated, prevent Alex from writing or editing software, or transfer acceptance and accountability away from him.

This is Alex's evolving practice, not a site claim that it is the universally correct way to develop with agents. `../product/practice.md` is authoritative for that epistemic boundary.

This is a development-process relationship, not a request-time or production-runtime contract. Agent participation in building and maintaining wiredgeese.com does not imply autonomous agents, agent credentials, agent state, or agent authority inside the deployed public site. Any such runtime capability would require its own upstream purpose, owner, state, trust, and integration decisions.

## Request-Time Flow

An inbound request is normalized and checked for a permanent redirect. Journal and Library publication routes resolve to locale-specific Markdown: .md returns the raw source, while canonical HTML routes render the Markdown body in the shared SSR shell. The localized Telegram Digest index resolves to a notice in Markdown and canonical HTML. Other routes use ordinary locale-aware TeqCMS/Nunjucks rendering. Unresolved publication and HTML requests reach the localized not-found surface.

Work-with-Alex, current work, Journal, foundation explanation, history, and book pages use this shared site flow. A semantic destination does not gain its own application or backend merely because its content role is distinct.

## Visitor Journeys

The shell and contextual links support independent paths, with no compulsory sequence:

- A person seeking a capability follows Home or Projects to TeqCMS, PDE or another relevant example, checks maturity and evidence, then can reach current offers and direct human contact.
- A research visitor follows Home to Research, moves from a question to related systems and dated observations, and can return to the question; directions overlap and are not a development plan.
- An engineering visitor follows Projects or a working-model explanation to practice, repository evidence and Journal, without treating internal use as customer validation.
- A collaborator follows Home or About to Work with Me or Contact. A person seeking paid PDE assistance can distinguish individually agreed work from invitation-only experimental participation. No path implies registration, purchase, provisioning or credentials.
- A historical search entry retains its original value and dated status, with a truthful current relationship where available. Chronology is not rewritten into present-day endorsement.

## Home Behavior

Follow the ordered semantic contract in [website](../product/website.md). Responsive composition may group regions, but the introduction and capability examples precede theoretical explanation; current offers, human contact, Journal and deeper discovery remain reachable. No exact copy, layout or equal navigation weight is fixed.

## Evidence And Status Behavior

Publishing an Event records or communicates evidence; it does not create the underlying evidence. Visits, clicks, contact attempts, posts, commits, internal use, and agent activity must not be automatically interpreted as payment, delivery, customer outcome, repeatability, or validation.

When a meaningful Event changes a canonical public fact:

1. the Event preserves the dated observation or decision;
2. the authoritative product context is updated when its fact or status changes;
3. the corresponding current public system, offer, or status surface is updated;
4. links allow a visitor to move between chronology and current state.

No database, event store, CRM, analytics backend, or evidence application is implied by this behavior.

## Commercial Handoff Flow

`visitor context -> direct commercial action -> human qualification -> explicit agreement -> external delivery boundary`

The site supports understanding and contact. It does not collect sensitive product credentials, automate scoping authority, process payment, provision customer systems, execute customer workflows, or grant source/context rights by default.

## Product Continuation Flow

When an agreement includes continued development by a customer's team, the bounded flow is:

`agree rights and transfer scope -> select source, configuration, deployment knowledge, and relevant context -> remove unrelated or unauthorized material -> deliver the agreed boundary -> receiving humans accept authority and risk -> receiving human-and-agent team continues work`

The site may explain or initiate discussion of this capability. It does not perform the transfer, create continuous synchronization, or make source access, context access, ownership, modification, operation, and support equivalent grants.

## Preservation Flow

Before later implementation changes public routes or removes material:

1. inventory affected locale URLs, content, references, inbound value, and current status;
2. choose keep, repurpose, redirect, archive-access, or reviewed retirement;
3. preserve the original value and truthful status of retained history;
4. establish meaningful internal discovery and genuine current relationships;
5. implement locale-consistent routing, alternates, metadata, and redirects as applicable;
6. verify old and new paths, semantic parity, and internal reachability.

Preservation protects value without preserving obsolete commercial prominence.

## Failure Boundaries

- Unsupported claims narrow to what evidence proves.
- Missing commercial automation falls back to direct human contact.
- Route uncertainty falls toward preservation and review, not silent disappearance.
- Retained material falls toward meaningful historical/contextual discovery, not orphaning or primary dominance.
- Sensitive access falls toward explicit human agreement and narrower authority.
- Context transfer falls toward a bounded reviewed delivery, not exposure of internal or third-party knowledge.
- Agent-assisted work falls toward human review and narrower authorization, not autonomous authority claims.

The retired GitHub funnel, signed-token enrichment, dedicated offer form, and related mail flow are historical behavior and must not be rebuilt without a new approved requirement.
