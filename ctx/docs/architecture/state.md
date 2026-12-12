# Architecture State

- Path: `ctx/docs/architecture/state.md`
- Template Version: `20260605`
- Changed: `20261212`

## State Domains

| State domain | Authoritative owner | Architectural meaning |
| --- | --- | --- |
| Product and engineering truth | Applicable declarations under `ctx/docs/` | Normative identity, status, evidence meaning, boundaries, and downstream guidance. |
| Authored public content | Composition templates and locale-specific canonical Markdown publications in `tmpl/`, plus source-controlled assets or configuration | Approved implementation inputs for the public site; subordinate to context. |
| Derived publication output | `web/` | Regenerable browser-delivered artifacts, never an authored source of truth. |
| Ephemeral website operation | Request, route, locale, render, and publication process state | Bounded runtime data needed to serve or publish the site. |
| Journal chronology | Authored Event and thread content | Dated public record of meaningful observations, decisions, and changes; not the sole owner of current status. |
| Current public status | Product authority and corresponding authored current-state surfaces | Present accepted state of a system, offer, or hypothesis. |
| Commercial truth | Human-controlled agreements and confirmed customer, payment, delivery, and outcome records | Evidence requiring explicit interpretation; not inferred from publication or traffic. |
| Product and customer operation | The applicable external deployment and agreement | Credentials, grants, private data, operation, support, revocation, and lifecycle outside the website. |
| Transferred development context | The explicitly agreed receiving boundary | A snapshot or separate repository owned according to the transfer agreement, not an automatic live mirror of Wired Geese context. |

## Authority And Derivation

For each [composed Markdown page](../code/web/ssr/page-composition.md), dated Journal publication and Library article, its locale-specific Markdown file is the single authored content and metadata state for that locale. Its HTML SSR page is derived, not an editable copy. Markdown routes for all these localized sources are publicly retrievable. `/llms.txt` specially lists the complete English corpora for agent discovery; omitting localized URLs there does not restrict direct access. This adds neither a database nor a new authority boundary.

Trace derived output to reproducible authored inputs under the approved publication process. Implementation cannot override accepted requirements.

## Journal Chronology And Current State

Keep dated events intact when facts change. Update the current public projection from product authority and link it to the observation under the [correction rules](../product/journal-and-evidence.md#editorial-honesty-rules).

## Evidence And Commercial Truth

Traffic, enquiries, commits, publication, internal use and unpaid trials cannot establish commercial validation. Payment, delivery, repeated use, reuse, customer outcomes and recurring revenue each require human-confirmed records interpreted under the [evidence table](../product/journal-and-evidence.md#evidence-is-claim-specific). Replacing human confirmation requires a separately approved trusted system with explicit ownership and semantics.

## Operational And External Ownership

The [runtime exclusions](constraints.md#runtime-and-trust-constraints) place customer files, grants, private logs, operational configuration and delivery records with external owners. No generalized commercial database belongs to the site.

Credential ownership, administrative access, configuration storage, updates, revocation, retention, support, and failure responsibility belong to the relevant external deployment and explicit agreement.

Source access, deployment access, cognitive-context access, ownership, licensing, modification rights, operational authority, maintenance, and support remain separate grants. Possession of one does not imply another.

## Change Discipline

A new persistent site state owner, customer/private state, identity system, analytics authority, CRM, payment system, provisioning mechanism, synchronized context service, or evidence store requires an upstream product need and explicit architecture approval before environment or code documentation may define it.

State formerly associated with the discontinued GitHub funnel is retired and has no target website owner.
