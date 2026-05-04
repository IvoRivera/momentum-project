<!-- 
  WHEN: Before starting a new task or phase. 
  USE CASE: Defining domain logic, resolving ambiguities, and making hard-to-reverse decisions. 
-->
# 01 - Planning Guidelines (Discovery & Grilling)

Workflow for defining and refining features before execution.

## 1. Discovery Phase
- Use `grill-with-docs` skill to stress-test new plans.
- Identify core domain concepts and update **[CONTEXT.md]**.

## 2. Terminology & Glossary
- Challenge fuzzy language (e.g., "account" vs "User").
- Propose precise canonical terms for new features.

## 3. Decision Log
- **Rule:** Create at least one ADR per major Task [P0/P1] to document architecture.
- Use **[.mydocs/adr/]**. Number sequentially (`0001-slug.md`).

## 4. Phase Planning
- Review **[roadmap.md#Backlog]** for relevant items to pull into the current phase.
- Break large features into vertical slices (Tasks).
- **Mandatory:** Create/update **[.mydocs/phases/<current-phase>/spec.md]** with technical requirements.
- Assign priorities [P0], [P1], [P2].
- **Rule:** Define 1 clear **Validation Metric** per Task (e.g., "Load time < 2s").
- Define clear success criteria for each task.

## 5. Decision Checkpoint
- After resolving a branch of the design tree:
  - Commit decision record: `git commit -m "docs(adr): record decision 0NNN"`
