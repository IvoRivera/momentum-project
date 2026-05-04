# Momentum Workflow Engine

Guidelines for systematic development, documentation, and handover.

## 🛠 Workflow Map
| File | When to use | Core Goal |
| :--- | :--- | :--- |
| **01-PLANNING** | Before coding | Define domain & record ADRs. |
| **02-EXECUTION** | While coding | Atomic commits (max 2 files) + spec check. |
| **03-REVIEW** | After task | UX pass + Sync Roadmap & Status. |
| **04-FRESH-BUGS** | Instant fix | Fix in-turn with high context. |
| **05-COMPLEX-BUGS** | Deep debugging | Multi-turn RCA + debugging folders. |
| **06-PAUSE** | Ending session | Create `CHECKPOINT.md`. |
| **07-RESUME** | Starting session | Load context & rules. |

---

## 📖 Practical Example: "Add Dark Mode Toggle"

1. **PLAN (01):** Create `ADR-0007`. Define colors. Update `CONTEXT.md`.
2. **EXECUTE (02):** 
   - Commit 1: `feat(ui): add theme switcher logic`.
   - Commit 2: `feat(ui): update styles for dark theme`.
3. **REVIEW (03):** Test contrast vs PRD. Update `roadmap.md`.
4. **PAUSE (06):** Generate `CHECKPOINT.md`: "Toggle works, but needs persistent storage in next turn."
5. **RESUME (07):** New agent reads `CHECKPOINT.md` -> Implements `AsyncStorage` persistence.
