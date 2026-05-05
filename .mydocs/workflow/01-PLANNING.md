<!-- 
  WHEN: Before starting a new task or phase. 
  USE CASE: Defining domain logic, resolving ambiguities, and making hard-to-reverse decisions. 
-->
# 01 - Planning Guidelines (Discovery & Grilling)

Workflow for defining and refining features before execution.

## 1. Discovery & Grilling
- **Mandatory:** Use `grill-me` skill to stress-test new plans.
- Identify core domain concepts and update **[CONTEXT.md]**.
- **Delegation Check:** Identify which parts of the plan can be handled by `cavecrew` subagents.

## 2. Terminology & Glossary
- Challenge fuzzy language (e.g., "account" vs "User").
- Propose precise canonical terms for new features.

## 3. Decision Log (ADRs)
- **Rule:** Create at least one ADR per major Task [P0/P1] to document architecture.
- Use **[.mydocs/adr/]**. Number sequentially (`0001-slug.md`).

## 4. Phase Planning
- Review **[roadmap.md#Backlog]** for relevant items.
- Break large features into **Vertical Slices** (Tasks).
- **Spec Creation:** Update **[.mydocs/phases/<current-phase>/spec.md]** with technical requirements and **Validation Metrics**.

## 5. Execution Strategy
- Decide if the task is:
  - **Inline:** Complex architecture, 3+ files (Main Thread).
  - **Delegated:** Surgical edits, investigation, or review (`cavecrew`).
