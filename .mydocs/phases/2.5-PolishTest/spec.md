# Specification: Phase 2.5 - UI/UX Polish

## Goal
Transform the core focus experience from "Functional" to "Premium". 

## Features
### 1. Breathing Momentum Button
- Component: `AnimatedTouchableOpacity` in `app/index.tsx`.
- Animation: Continuous scale loop (1.0x to 1.05x) when `isActive`.
- Goal: Communicate "Life/Active" state without distraction.

### 2. Adaptive State Glow
- Colors: Green (`#4ade80`) -> Gold (`#fbbf24`).
- Trigger: Progress towards 300s (Momentum milestone).
- Implementation: Reanimated `interpolateColor`.

### 3. Presence Visual Hierarchy
- Lobby cards with translucent backgrounds.
- High-contrast typography for focus time.

## Architecture Impact
- Introduction of `react-native-reanimated`.
- Global UI theme refinement.
