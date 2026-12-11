# Web Code Overview

- Path: `ctx/docs/code/web/overview.md`
- Template Version: `20260630`
- Changed: `20261211`

## Purpose

Provide the entry point for web-facing code documentation under `ctx/docs/code/`.

## Role

This branch isolates implementation-facing documentation for the site's web surface from other code-level concerns.

The current project uses a multilingual SSR site model built from authored composition templates and Markdown publications under `tmpl/`, with runtime adaptation under `src/`.

The current templates predate the public-presentation target. Implement the semantic destinations and paths in [SSR pages](ssr/pages.md), preserving useful routes, evidence and human contact. Labels and final visual composition remain open; retired offers remain historical.

## Current Scope

At present, the web code branch is intentionally narrow.

Its role is:

- to describe the SSR web application as delivered by the current project;
- to document route, rendering, layout, page, locale, and asset structure that is visible in the repository;
- to keep web-facing source rules out of generic code notes.

## Local Branches

The current web-facing code branch contains:

- `ssr/` — the implementation-facing SSR web-application model for this site.

## Repository Anchors

The current SSR web branch is anchored in these repository areas:

- `tmpl/web/` — authored locale-specific templates, canonical Journal and Library Markdown, shared partials, and page families;
- `src/Back/Web/Cms/Handler/` — custom SSR request enrichment and redirect handling;
- `tmpl/web/{locale}/contact.html` — current static new-product contact handoff; the campaign-specific email runtime is retired;
- `src/Back/Web/Handler/NotFound.js` — final localized HTML fallback for unresolved GET and HEAD requests;
- `src/Back/Di/Replace/Adapter.js` — project-specific render-data adaptation around the CMS renderer;
- `src/Back/Cli/Plugin.js` — application lifecycle plugin that registers project-specific web handlers before the standard web command starts;
- `bin/generate-sitemap.mjs` — deterministic multilingual sitemap generation from composition templates and Markdown article sources;
- `teqcms.config.mjs` — pre-DI host configuration selecting the project CMS adapter and template engine provider;
- `etc/redirect-map.json` — declarative redirect source used by SSR request normalization.
