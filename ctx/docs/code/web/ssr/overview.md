# SSR Web Application Overview

- Path: `ctx/docs/code/web/ssr/overview.md`
- Template Version: `20260630`
- Changed: `20261211`

## Purpose

Describe the stable SSR implementation model and its boundary with the unimplemented commercial target.

## Delivery Model

The site is a multilingual SSR site built on `@flancer32/teq-cms`.

It:

- stores composition templates and canonical Journal and Library Markdown under `tmpl/web/{locale}/`;
- uses Nunjucks-style inheritance and includes;
- injects bounded project behavior through `src/Back/Di/Replace/Adapter.js`;
- serves browser output through the CMS runtime;
- treats light browser JavaScript as enhancement rather than the primary delivery mechanism.

## Stable SSR Chain

`HTTP request -> permanent legacy redirect or normalization -> Markdown publication handler for Journal and Library (.md raw source or .html rendered in the shared shell) -> ordinary TeqCMS/Nunjucks route otherwise -> localized 404`

Stable enrichments include locale metadata, route classification, journal-index assembly, and pipeline-level permanent redirects. A redirect map resolves locale-preserving legacy destinations before static or template rendering and responds with HTTP 301; it is never an internal rewrite.

## Public Families

The existing templates include locale roots, standalone pages, Journal, Library, project and book pages, and historical material. The target semantic families and provisional paths are in [pages](pages.md) and [routes](routes.md). Existing templates may lag this target. All families use the same SSR system and preserve meaningful historical discovery.

## Product Runtime Boundary

The SSR site may publish PDE and eligible Desk deployments as existing products as well as engineering evidence. It must not connect to external product services, provision product instances, or store customer product credentials unless a later approved architecture explicitly adds those responsibilities.

## Retired Campaign Boundary

The Agent Orchestration PoC route is removed and redirects to Work with Alex. No future agent should infer a landing page, form, route, state, or browser behavior from the retired campaign.

## CMS 0.10 Host Publication Policy

The host replaces the CMS publication policy with an empty families-mode policy so the project-owned Journal and Library handler and existing templates retain route ownership. The site does not register CMS publication families. Qualify this boundary through real CLI HTTP tests, including locale Journal index, HTML and Markdown articles, and a missing article.
