<!-- 
  WHEN: After a task or horizontal slice is finished, but before syncing global state. 
  USE CASE: Evaluating if implemented goals meet the UX/Product standard and adjusting subsequent targets. 
-->
# 03 - Review & Refinement Guidelines (Reflection)

Process for discussing advances and re-targeting phase objectives.

## 1. Outcome Assessment
- Compare implementation vs **PRD** principles.
- **Perf Check:** Verify start time < 3s (Web/Android). No feature bloat.
- Ask: "Friction reduced?" or "Presence organic?"

## 2. Objective Re-targeting
- Based on implementation findings, adjust remaining tasks in **plan.md**.
- Promote/Demote priorities [P0] <-> [P1] if technical roadblocks emerge.

## 3. Stakeholder Discussion (User-Agent Loop)
- Present "Advances vs Expectations".
- **Review Commit:** `git commit -m "review(scope): validation pass [reason]"`
- Propose refinements for the next vertical slice.

## 4. Debt Review
- Review accumulated **Technical Debt**.
- Decide if debt must be paid now (P0) or moved to a later phase.
