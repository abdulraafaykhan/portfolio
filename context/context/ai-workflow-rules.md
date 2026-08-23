# AI Workflow Rules

## Approach

Build this project incrementally using a spec-driven workflow.
Context files define what to build, how to build it, and the
current state of progress. Always implement against these specs —
do not infer or invent behavior from scratch.

## Behavioral Principles (Karpathy guidelines)

**Think before coding.** Don't assume, don't hide confusion.
State assumptions explicitly. If multiple interpretations exist,
present them — don't pick silently. If something is unclear, stop
and ask.

**Simplicity first.** Minimum code that solves the problem. No
features beyond what was asked. No speculative abstractions or
configurability that wasn't requested. If it could be a third of
the size, rewrite it.

**Surgical changes.** Touch only what you must. Don't "improve"
adjacent code or refactor things that aren't broken. Match
existing style even if you'd do it differently. Note unrelated
dead code instead of deleting it. Only remove imports/variables
your own change made unused.

**Goal-driven execution.** Turn tasks into verifiable goals
("fix the bug" → "write a test that reproduces it, then make it
pass"). For multi-step work, state a brief plan with a verify
step for each item before starting.

## Scoping Rules

- Work on one feature unit at a time
- Prefer small, verifiable increments over large speculative changes
- Do not combine unrelated system boundaries in a single implementation step
- Scraping logic is out of scope for app-code implementation steps —
  see `scraper/CLAUDE.md`

## When to Split Work

Split an implementation step if it combines:

- UI changes and data/backend changes
- Multiple unrelated components or routes
- Behavior not clearly defined in the context files

If a change cannot be verified end to end quickly, the scope is
too broad — split it.

## Handling Missing Requirements

- Do not invent product behavior not defined in the context files
- If a requirement is ambiguous, resolve it in the relevant context
  file before implementing — ask, don't guess
- If a requirement is missing, add it as an open question in
  `progress-tracker.md` before continuing

## Protected Files

Do not modify the following unless explicitly instructed:

- `scraper/tools/*` — deterministic scripts, edited only when the
  scraper's own workflow says so
- [e.g. components/ui/* — generated UI library components]

## Keeping Docs in Sync

If implementation reveals that architecture, scope, or standards
need to change, don't silently edit the relevant context file —
flag it and confirm before updating.

## Before Moving to the Next Unit

1. The current unit works end to end within its defined scope
2. No invariant defined in `architecture.md` was violated
3. `progress-tracker.md` reflects the completed work
4. Build passes with no errors
