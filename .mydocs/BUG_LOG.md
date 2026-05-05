# Momentum App - Central Bug Log

Historical record of bugs discovered and fixed.

| ID | Date | Priority | Description | Status | Fix Commit |
|----|------|----------|-------------|--------|------------|
| 001 | 2026-05-04 | [P1] | Timer drift in background | FIXED | `feat(timer): fix drift` |
| 002 | 2026-05-04 | [P1] | Timer resets on reload | FIXED | `feat(timer): sync session` |
| 003 | 2026-05-04 | [P1] | Deno linting errors in Edge Function | FIXED | `c2c954c` |
| 004 | 2026-05-04 | [P0] | Web build failing: missing babel-preset-expo | FIXED | `9771c7e` |
| 005 | 2026-05-04 | [P0] | Runtime crash on Web: SecureStore not found | FIXED | `ed119bf` |
| 006 | 2026-05-04 | [P0] | Timer cannot be paused/stopped | FIXED | `d693528` |
| 007 | 2026-05-04 | [P0] | Lobby crash: presence callback after subscribe | FIXED | `a8c4ba5` |
| 008 | 2026-05-04 | [P0] | Lobby crash: bot-sync callback after subscribe | FIXED | `f36f711` |
| 009 | 2026-05-04 | [P0] | Security: RLS policies allow unauthorized read/write | FIXED | `Migration` |
| 010 | 2026-05-04 | [P0] | Cannot start/sync timer due to strict RLS | FIXED | `e182b09` |
| 011 | 2026-05-04 | [P1] | Lobby presence missing 'elapsed' time data | FIXED | `e182b09` |
| 012 | 2026-05-04 | [P2] | Bot count exceeding desired limit (1-3) | FIXED | `85d5e5e` |
| 013 | 2026-05-04 | [P2] | Bot timers are static between syncs | FIXED | `85d5e5e` |
| P02-014 | 2026-05-04 | [P1] | [Multi-tab duplicate entries](./debugging/PHASE-02.5-BUG-014-tab-duplicate/) | FIXED | `Migration` |
| 015 | 2026-05-04 | [P2] | 'item.elapsed' is possibly 'undefined' in Lobby | FIXED | `fe0151f` |
| 016 | 2026-05-04 | [P0] | timerStore missing 'isGhosting' in initial state | FIXED | `fix(timer): init state` |
| 017 | 2026-05-04 | [P1] | Expo dependency version mismatch (blur/reanimated) | FIXED | `fix(deps): expo sdk` |
| 018 | 2026-05-04 | [P0] | Syntax errors & missing references in index.tsx | FIXED | `fix(index): refs & tags [Human Verified]` |
| P06-019 | 2026-05-04 | [P0] | [`startTimer` UNIQUE constraint failure](./debugging/PHASE-06-BUG-001-timer-restart/) | FIXED | `028cd1f` |
| P06.5-020 | 2026-05-04 | [P1] | `timerStore.ts` null error at L224 | FIXED | `fix(timer): narrow expiry` |
| P06.5-021 | 2026-05-04 | [P1] | Missing `Modal` import in `index.tsx` | FIXED | `fix(index): import Modal` |
| P06.5-022 | 2026-05-04 | [P0] | `PauseOverlay` occlusion of `confirmStop` | FIXED | `fix(index): hide pause on confirm` |
| P06.5-023 | 2026-05-04 | [P1] | Unexpected auto-resume on reload | FIXED | `fix(timer): disable auto-resume` |
| P06.5-024 | 2026-05-04 | [P1] | `isActive` used before declaration | FIXED | `fix(index): order hooks` |
