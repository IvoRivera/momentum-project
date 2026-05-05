# Momentum App - Roadmap & MVP

## Features & MVP (Fase 1)
- Start button (< 3s friction)
- Continuous timer
- Subtle progress feedback
- Live presence indicator
- Simulated sessions (bots)

## Roadmap
### Fase 1: MVP Core (Semana 1) - DONE
- [x] React Native / Expo setup
- [x] Supabase project init
- [x] Local timer logic
- [x] Anonymous session creation

### Fase 2: Social & Web Validation (Semana 2) - DONE
- [x] Deploy Web (Vercel)
- [x] Real Presence integration
- [x] Global Lobby UI
- [x] Analytics / Telemetry basic

### Fase 2.5: UI/UX Polish & Stability - DONE
- [x] Reanimated transitions (Glow/Pulse)
- [x] Premium Lobby Cards (Glassmorphism)
- [x] Chaos Test (Multi-session deduplication)
- [x] Workflow Atomicity alignment

### Fase 3: Monetizacion & Crecimiento (Semana 3) - DONE
- [x] Auth upgrade (convert anon to real)
- [x] Paywall (7 days / 10 sessions logic)
- [x] Session History & Deep Focus stats
- [ ] Private rooms & invites (Moved to Backlog)

### Fase 4: Identidad & Engagement (Semana 4) - DONE
- [x] Anonymous Pseudonyms (Meme Animals)
- [x] Momentum Shield (Grace period/Pause)
- [x] Gamification (Points banking)
- [x] Mobile-First UX (Bottom-heavy + Gestures)

### Fase 5: Refinamiento & Escalamiento (Semana 5) - ACTIVE
- [x] Refined Timer UX (Gestures/Shortcuts)
- [x] Session Summary & Tagging
- [x] Points Sync: Local -> Supabase Profile
- [ ] Group Challenges (Moved to Backlog)
- [ ] Global Leaderboard (Moved to Backlog)
- [ ] Advanced Telemetry (Moved to Backlog)

### Fase 6: Las Leyes del Momentum (Semana 6) - DONE
- [x] **Phase 6: The Momentum Laws** ([Summary](./phases/6-MomentumLaws/SUMMARY.md))
- [x] Ley de Depósito (Banking every 25m)
- [x] Sistema de Strikes (10%/30% Penalties)
- [x] Límites de Pausa Dinámicos (1m/10m)
- [x] UI de Tensión (Puntos Pendientes 🔒)

### Fase 6.5: Validacion & Chaos Testing - DONE
- [x] **Phase 6.5: System Validation** ([Summary](./phases/6.5-Validation/SUMMARY.md))
- [x] Banking/Strike Edge Case Verification
- [x] Auth History Migration Check
- [x] RLS & DB Hardening (Phase 6.5)
- [x] Multi-tab Sync Stability (BroadcastChannel logic)

### Fase 7: Engagement Loop (Squads & XP) - DONE
- [x] **Phase 7: Squads & XP** ([Summary](./phases/7-EngagementLoop/SUMMARY.md))
- [x] **P0: Squad Infrastructure** (Rooms of 5, join/create logic)
- [x] **P1: XP & Rank Core** (Linear XP, Rank Gating by consistency)
- [x] **P1: Human-Bot v2** (Join delay, realist timers 3m-5h)
- [x] **P2: Economy Infra** (`user_assets` table, shard earning)

### Fase 8: Shop & Personalization - IDLE
- [ ] **Phase 8: The Animal Shop** (Lobby modal, buy logic)
- [ ] **Phase 8: Premium Gems** (Stripe/Store integration)
- [ ] **Phase 8: Functional Buffs** (Hats with shield/+time stats)
- [ ] **Phase 8: Squad Bonuses** (+10% XP focusing with friends)

## Backlog (Prioritized)
1. **[High]** Multi-tab Sync Stability (BroadcastChannel/Deduplication).
2. **[High]** Private Squads (Premium): Create & Share focus links.
3. **[Mid]** Achievement System: Medallas por banking y rachas.
4. **[Low]** Micro-transacciones opcionales para skins únicos.
5. **[Low]** Desafíos Grupales: Metas compartidas para squads.
- **[Phase 5]** Advanced Telemetry (Heatmaps/Dropoff analysis).
- **[General]** Private rooms & invites.
