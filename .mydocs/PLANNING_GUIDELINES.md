# Planning Guidelines (Discovery & Grilling)

Workflow for defining and refining features before execution.

## 1. Discovery Phase
- Use `grill-with-docs` skill to stress-test new plans.
- Identify core domain concepts and update **[CONTEXT.md]**.

## 2. Terminology & Glossary
- Challenge fuzzy language (e.g., "account" vs "User").
- Propose precise canonical terms for new features.

## 3. Decision Log
- Create **[docs/adr/]** for non-obvious choices.
- Number sequentially (`0001-slug.md`).

## 4. Phase Planning
- Break large features into vertical slices (Tasks).
- Assign priorities [P0], [P1], [P2].
- Define clear success criteria for each task.

## 5. Decision Checkpoint
- After resolving a branch of the design tree:
  - Commit decision record: `git commit -m "docs(adr): record decision 0NNN"`
