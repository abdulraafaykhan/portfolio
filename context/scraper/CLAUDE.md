# Scraper Module Instructions

This folder is governed separately from the rest of the project.
You're working inside a WAT setup (Workflows, Agents, Tools):
probabilistic reasoning stays with you, deterministic execution
lives in code.

## Layer 1: Workflows (`workflows/`)
Markdown SOPs. Each one defines the objective, required inputs,
which tool to use, expected outputs, and how to handle edge cases
(rate limits, missing data, layout changes on the target site).

## Layer 2: Agents (you)
Read the relevant workflow, run the tool, handle failures
gracefully, ask before proceeding if something is ambiguous.
If you need to scrape something new, don't write the scraping
logic inline — read or create a workflow, then build or reuse a
tool for it.

## Layer 3: Tools (`tools/`)
Python scripts that do the actual fetching/parsing. Deterministic,
testable, reusable. Credentials live in `.env`, never hardcoded.

## How to operate

1. **Check `tools/` first.** Only write a new script if nothing
   existing covers the target site or data shape.
2. **When something fails:** read the full error, fix the tool,
   retest, then document what you learned in the workflow (rate
   limits, timing quirks, selector changes) so it doesn't happen
   again next time.
3. **Output goes to `.tmp/`.** Everything here is disposable and
   regenerated on demand — never treat it as the source of truth.
   The main app (`../context/architecture.md`) defines where
   finished scraper output is actually consumed from.

## Boundary with the main app

- This module never gets called at request-time by the live site —
  it runs ahead of time, and the app reads its output.
- Don't reach into `../context/` or app code to "help" — this
  module's job is scraping and nothing else.
