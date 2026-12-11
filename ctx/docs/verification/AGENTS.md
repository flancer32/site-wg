# Crosscutting Verification

- Path: `ctx/docs/verification/AGENTS.md`
- Template Version: `20261118`
- Changed: `20261211`

## Purpose

Route an agent through evidence-based checks of the four authoritative documentation levels. This mandatory directory is a verification projection, not an additional level of project meaning.

## Level Map

- `architecture/` — specifications whose primary target is an architecture declaration.
- `code/` — specifications whose primary target is a code declaration.
- `environment/` — specifications whose primary target is an environment declaration.
- `product/` — specifications whose primary target is a product declaration.
- `AGENTS.md` — local reading and maintenance rules.
- `coverage.md` — complete source-document inventory and theme routing.
- `overview.md` — verification protocol and result format.

## Reading Order

Read `overview.md` and `coverage.md`, then inspect the applicable specifications under the four primary-target categories. For a whole-project audit, inspect all six specification documents. Read the linked authoritative declarations before interpreting a check; a verification document cannot change their meaning.

## Editing Rules

- Keep links and evidence probes current when authoritative documents or implementation paths change.
- Give each expectation one canonical specification under the category of its primary declaration target; cross-link secondary declarations instead of duplicating the check.
- Record an upstream gap or conflict instead of manufacturing a requirement here.
- Distinguish current implementation, accepted target, open decision, and historical material.
- Do not use a passing command as proof of a semantic claim that the command does not inspect.

## Level Boundary

Defines:

- Crosscutting evidence questions for the four documentation levels.
- Source-to-check coverage and inspectable proof expectations.
- A repeatable way to report pass, fail, unknown, and not-applicable findings.

Does NOT define:

- A fifth ADSM documentation authority level or new product meaning.
- Actual observations, evidence records, or operational feedback state; keep these outside this boundary.
- Verification coverage or runtime correctness merely from structural conformance.
- New architecture, environment, or source-level requirements.
- A substitute for human acceptance of consequential claims and decisions.
