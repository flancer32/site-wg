# Architecture Overview

- Path: `ctx/docs/architecture/overview.md`
- Template Version: `20260702`
- Changed: `20261212`

Wired Geese is one multilingual, content-oriented TeqCMS SSR/publication site with a thin project-specific Node.js adapter. It represents Alex Gusev's personal practice, research, useful capabilities, evidence, and replaceable commercial entries. It supports exploring, learning, inspecting evidence and discussing cooperation without a compulsory funnel. Its development-time use of human-directed agents does not imply agents operating in the public runtime.

`product context -> architecture -> environment -> code -> authored templates, Markdown and assets -> TeqCMS and adapter -> HTML or raw Markdown`

[Product](../product/overview.md) owns identity and accepted meaning; [website](../product/website.md) owns visitor needs and Home attention, [projects](../product/projects.md) owns status, [Journal and evidence](../product/journal-and-evidence.md) sets claim limits and [economics](../product/economics.md) defines offers. Architecture refines these into reachable surfaces, behavior and state ownership. Code and existing templates cannot override context. Customer deployments, PDE and Desk runtimes, credentials, CRM, payments and provisioning remain outside this website. A new engine or runtime requires separate approval.

[Structure](structure.md) defines destinations and relationships, [behavior](behavior.md) visitor paths and preservation, [state](state.md) ownership, [integration](integration.md) external boundaries, [constraints](constraints.md) invariants, [decisions](decisions.md) rationale, and [supervision](supervision.md) drift control. GitHub Flows and Agent Orchestration PoC are retired; continuity routes do not restore their offers.
