# SSR Web Application Overview

- Path: `ctx/docs/code/web/ssr/overview.md`
- Template Version: `20260630`
- Changed: `20261214`

## Purpose

Describe the stable SSR implementation model and its boundary with the unimplemented commercial target.

## Delivery Model

The site is a multilingual SSR site built on `@flancer32/teq-cms`.

It:

- stores composition templates and canonical page and article Markdown under `tmpl/web/{locale}/`;
- uses Nunjucks-style inheritance and includes;
- injects bounded project behavior through `src/Back/Di/Replace/Adapter.js`;
- serves browser output through the CMS runtime;
- treats light browser JavaScript as enhancement rather than the primary delivery mechanism.

## Stable SSR Chain

`HTTP request -> continuity redirect -> CMS publication, standalone template or static resource -> CMS localized 404`

Stable enrichments include locale metadata, route classification, journal-index assembly, and pipeline-level permanent redirects. A redirect map resolves locale-preserving legacy destinations before static or template rendering and responds with HTTP 301; it is never an internal rewrite.

## Public Families

The existing templates include locale roots, standalone pages, Journal, Library, project and book pages, and historical material. The target semantic families and provisional paths are in [pages](pages.md) and [routes](routes.md). Existing templates may lag this target. All families use the same SSR system and preserve meaningful historical discovery.

## Product Runtime Boundary

The SSR site may publish PDE and eligible Desk deployments as existing products as well as engineering evidence. It must not connect to external product services, provision product instances, or store customer product credentials unless a later approved architecture explicitly adds those responsibilities.

## Retired Campaign Boundary

The Agent Orchestration PoC route is removed and redirects to Work with Alex. No future agent should infer a landing page, form, route, state, or browser behavior from the retired campaign.

## CMS Publication Policy

TeqCMS 0.12.1 site mode owns Markdown publication and discovery. The host supplies named-block enrichment, Journal and Library domain projections and an explicit inventory of public standalone HTML resources. Real CLI and HTTP checks verify the complete publication and URL contract.
