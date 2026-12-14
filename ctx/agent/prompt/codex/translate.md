# Page Translation Prompt

- Path: `ctx/agent/prompt/codex/translate.md`
- Template Version: `20260629`
- Changed: `20261214`

## Purpose

This is an execution prompt for an agent that performs multilingual page translation in this repository.

Translate the requested authored content from its designated canonical source into the requested locales. English is the default canonical semantic source under project conventions.

## Pages

- Authored Markdown and HTML sources under `tmpl/web/{ru,en,es}/` are translated as requested.
- Preserve Markdown front matter, dates, relation identifiers, named block keys, links, anchors and template syntax.

## Task

Translate the requested pages from their canonical source.

Preserve the page structure, translate only user-facing text, and keep links, markup, and technical identifiers consistent with the source unless the task explicitly requires changing them.

## Default Translation Chain

The default source is English; translate it directly into Russian and Spanish. Follow any applicable explicit instruction establishing another source.

## Translation Requirements

- Preserve the original meaning and approximate text volume.
- Adapt the result for the stylistic expectations of the target-language reader.
- Remove literal calques, russisms in English, and anglicisms in Spanish.
- Prefer natural phrasing over word-for-word correspondence.

## Review Pass

After the initial translation, run a second editorial pass on each target language.

The second pass should:

- detect tone drift from normal English or Spanish usage;
- remove overly literal constructions;
- improve fluency without changing the meaning.

## Language-Specific Rules

Adapt each translation naturally for its target-language reader while preserving meaning.
