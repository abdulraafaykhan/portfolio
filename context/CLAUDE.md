## Application Building Context

Read the following files in order before implementing
or making any architectural decision:

1. `context/project-overview.md` — product definition,
   goals, features, and scope
2. `context/architecture.md` — system structure,
   boundaries, storage model, and invariants
3. `context/ui-context.md` — theme, colors, typography,
   and component conventions
4. `context/code-standards.md` — implementation rules
   and conventions
5. `context/ai-workflow-rules.md` — development workflow,
   scoping rules, and delivery approach
6. `context/progress-tracker.md` — current phase,
   completed work, open questions, and next steps
7. If working on a specific feature, read the relevant
   file in `context/specs/` before implementing.

Update `context/progress-tracker.md` after each
meaningful implementation change.

If implementation changes the architecture, scope, or
standards documented in the context files, update the
relevant file before continuing.

## Scraper module

`scraper/` is a separately governed module. It has its own
`CLAUDE.md` and follows a different execution pattern
(deterministic tools + workflow SOPs, not free-form
implementation). Read `scraper/CLAUDE.md` before touching
anything inside that folder. See `architecture.md`
invariants for the boundary rule between this app and
the scraper.
