# Code Overview

- Path: `ctx/docs/code/overview.md`
- Template Version: `20261205`
- Changed: `20261211`

## Purpose

Define implementation-facing boundaries that refine the accepted product, architecture, and environment model without prematurely specifying the commercial redesign.

## Current Scope

The code documentation describes the existing multilingual SSR delivery model and durable repository boundaries. It does not define final target routes, Product Detail or How-it-works templates, forms, analytics, payment, provisioning, or product-runtime integrations.

## Repository Boundaries

- `src/` plus `teqcms.config.mjs` contain project-specific runtime adaptation.
- `tmpl/` contains authored composition templates, canonical Markdown publications, and shared partials.
- `web/` contains generated or published output rather than primary authored implementation.
- `etc/` and `bin/` contain environment-facing operational assets.
- `ctx/` contains normative meaning and implementation constraints, not runtime code.

## Target-State Rule

Future implementation realizes the current architecture's connected responsibilities:

`SELL + DEMONSTRATE + DOCUMENT`

Aligned selling has immediate operational priority, without hiding current work or the active Journal evidence stream. Implementation must be able to expose current commercial entry points, current work and systems, meaningful Journal/Events, the human-plus-agent working model, TeqFW and ADSM as foundations, Alarisa as a major ongoing proof, accountable-maker evidence, durable/history discovery, and a direct human commercial handoff.

Product, offer, capability, system, evidence, and historical status remain distinct as defined upstream. Alex remains accountable; AI agents are normal authorized development participants, not public-runtime owners or autonomous site actors. TeqFW remains the technical North Star, ADSM the complementary methodology, and wiredgeese.com itself is evidence of their human-directed practice. PDE, Telegram, MCP deliveries, customer systems, and credentials remain external to the website runtime.

The target does not mandate a generic Products catalogue, an Alarisa top-level route, one header link per responsibility, permanent English labels, or a particular route tree. Valuable existing routes and material require deliberate preservation or migration treatment; their existence is not target IA authority.

## Legacy Drift

The GitHub Flows and Agent Orchestration PoC route is retired. Its former offer-specific form fields, signed token enrichment, mail handler, repository validation, and event concepts have been removed; its old URL is redirect-only.

Future agents must not rebuild, extend, port, or reuse the retired campaign as a commercial offer without a separately approved product decision.

The current implementation expresses two commercial paths and an evidence surface: a new product built with Alex, and an existing PDE or eligible Desk deployment. Shared navigation exposes Work with Alex, Journal, working-model explanation, Current Work, books, and a direct Contact action. Home leads with Alex's accountable human-plus-agent practice and engineering system, then makes PDE discoverable. `/projects.html` is the current-work and early-PDE-product surface while its archive remains historical responsibility evidence. Public repository links are representative inspectable evidence; the complete inventory and its claim limits live in `../product/software-estate.md`. These are observable implementation facts, not authority to freeze labels or future prominence.

## Implementation Design Gate

Product-side visitor needs and public projection are governed by `../product/website.md`; existing navigation and page roles need review against it. New implementation must preserve the current route continuity, contact behavior, and authored SSR model; final labels, visual composition, later route cleanup, telemetry, payment, provisioning, and customer-data handling remain open or require approval.

## Package Policy Boundary

Code context owns implementation and development dependency selection, version strategy, manifest constraints, and meaningful resolution exceptions when these are established. Release, installation, deployment, and reproducibility requirements belong to the environment context. Apply the project instructions and ADSM dependency guidance without inferring a policy solely from a manifest or lockfile.
