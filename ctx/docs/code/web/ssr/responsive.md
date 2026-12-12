# SSR Responsive Behavior

- Path: `ctx/docs/code/web/ssr/responsive.md`
- Template Version: `20260909`
- Changed: `20261212`

## Purpose

Define viewport-dependent composition and attention constraints for the multilingual SSR surface.

## Shared Reflow

Wide layouts may use multiple columns; medium layouts reduce density; compact layouts use a keyboard-operable menu and readable single-column collections; all content remains usable at `320px` CSS width without horizontal page scrolling. Reflow may change emphasis and repetition but must not hide substantive content, maturity information, required actions, or destination identity.

## Home Attention

Preserve the [Home attention order](pages/home.md) on wide and compact screens; make offers and direct contact readily reachable without displacing the introduction and capability examples. Research, Projects and Journal remain discoverable. Layout does not prescribe card counts, a carousel or a hero arrangement. Preserve the [Journal preview selection](../../../product/journal-and-evidence.md#recent-entries-and-archive) across viewports. Collections grow with translated content and never clip meaning through fixed heights.

## Accessibility And Enhancement

Reading and focus order match visible order. Actions remain distinguishable without color alone. Touch targets, focus, reduced motion, semantic headings, and alternative text follow `layouts.md`. Browser JavaScript may enhance menu, locale, and link behavior; core content and navigation remain available in SSR output. Exact breakpoints and geometry remain design decisions.
