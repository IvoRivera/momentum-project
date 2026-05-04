# ADR 0001: Animation Engine Selection

## Status
Accepted

## Context
Momentum requires high-end visual feedback (breathing effects, glow) to communicate state changes without cognitive load. Standard React Native `Animated` API is too limited for complex, performant interaction.

## Decision
Use `react-native-reanimated` (v3).

## Rationale
- Native-driven animations (no bridge traffic).
- Complex shared value interpolation (Momentum glow).
- Broad support for layouts and transitions.

## Consequences
- Requires Babel plugin.
- Increases bundle size slightly.
- Requires Metro cache reset on installation.
