# Code Overview

- Path: `ctx/docs/code/overview.md`
- Template Version: `20261205`
- Changed: `20261211`

## Purpose

Define implementation-facing boundaries that refine the accepted product, architecture, and environment model for the designed public presentation.

## Current Scope

The code documentation describes the existing multilingual SSR delivery model and durable repository boundaries. It does not define final target routes, Product Detail or How-it-works templates, forms, analytics, payment, provisioning, or product-runtime integrations.

## Repository Boundaries

- `src/` plus `teqcms.config.mjs` contain project-specific runtime adaptation.
- `tmpl/` contains authored composition templates, canonical Markdown publications, and shared partials.
- `web/` contains generated or published output rather than primary authored implementation.
- `etc/` and `bin/` contain environment-facing operational assets.
- `ctx/` contains normative meaning and implementation constraints, not runtime code.

## Target-State Rule

Implement the connected destinations, evidence and visitor paths in [architecture structure](../architecture/structure.md) and [website](../product/website.md). Existing SSR behavior and public pages may lag the target. Preserve useful routes and history deliberately, truthful project maturity, human accountability, direct contact and maintained locales. Product and customer runtimes, credentials, CRM, payments and provisioning remain outside this website. The retired GitHub Flows and Agent Orchestration PoC funnels remain historical.

## Package Policy Boundary

Code context owns implementation and development dependency selection, version strategy, manifest constraints, and meaningful resolution exceptions when these are established. Release, installation, deployment, and reproducibility requirements belong to the environment context. Apply the project instructions and ADSM dependency guidance without inferring a policy solely from a manifest or lockfile.
