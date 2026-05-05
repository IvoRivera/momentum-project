<!-- 
  WHEN: You need to perform repeatable, surgical, or investigative tasks. 
  USE CASE: Keeping the main thread focused on high-level strategy and planning. 
-->
# 04 - Delegation Guidelines (Subagents)

How to use the `cavecrew` skill to offload work and save context tokens.

## 1. The Core Principle
Main context is expensive. Subagent context is cheap. 
**Delegate** the "doing" and "searching" to subagents; **Keep** the "thinking" and "deciding" in the main thread.

## 2. When to Delegate
| Task | Subagent | Why? |
|---|---|---|
| Finding where a function is defined | `cavecrew-investigator` | Returns compressed results (~60% smaller). |
| Applying a 1-file fix | `cavecrew-builder` | Atomic, verified, and keeps the main thread clean. |
| Reviewing a specific diff | `cavecrew-reviewer` | Focuses on bugs/logic without conversational fluff. |

## 3. The "Surgical" Workflow
1. **Identify Site:** Ask `cavecrew-investigator` to find the exact line.
2. **Execute Fix:** Ask `cavecrew-builder` to apply the change using the exact path:line.
3. **Verify:** Ask `cavecrew-reviewer` to audit the result.
4. **Report:** Briefly summarize the subagent's work in the main thread.

## 4. Context Protection Rules
- **Don't** repeat subagent output word-for-word in the main thread.
- **Don't** use subagents for architecture decisions (Main thread only).
- **Do** use `caveman` mode for subagent communication to further reduce tokens.

## 5. Delegation Protocol
- Clearly state the **Task** and **Scope** when spawning a subagent.
- Provide the subagent with the **Context** it needs (e.g., file paths, specific line numbers).
- If a subagent fails twice, abort delegation and solve the issue in the main thread.
