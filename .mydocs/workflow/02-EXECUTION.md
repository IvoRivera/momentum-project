<!-- 
  WHEN: During the actual implementation of a vertical slice. 
  USE CASE: Re-executable cycle for surgical edits and task tracking. 
-->
# 02 - Execution Loop (Atomic)

The core re-executable loop for implementing features.

## 1. Loop Initialization
- Read **spec.md** and **status.md** for the current phase.
- Identify the next `[ ]` task in **status.md**.

## 2. The Atomic Cycle (Repeat per task)
1. **Investigate**: Use `cavecrew-investigator` to find code sites.
2. **Build**: Use `cavecrew-builder` (Max 2 files).
3. **Commit**: Use `caveman-commit` immediately after edit.
4. **Verify**: Run code/logs. Record proof.
5. **Log**: Mark task as `[x]` in **status.md** and update the Task Log.
6. **Roadmap Sync**: Update the corresponding `[ ]` in **roadmap.md** immediately to prevent drift.

## 3. Context Protection
- Use `caveman` mode for communications.
- Delegate sub-investigations to `05-DELEGATION.md`.
- **Rule:** If the task requires > 2 files or complex architecture, step out of the loop and use the main thread.

## 4. Continuity
- Do not move to Task N+1 until Step 5 & 6 (Log & Roadmap Sync) are completed.
- For phase-level maintenance (Summaries, Debt Sync), proceed to **03-SYNC.md**.
