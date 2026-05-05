import { checkRankGate, getLevelFromXP } from '../lib/progression';

const testCases = [
  { xp: 0, sessions: 0, expectedLevel: 1, expectedGated: false },
  { xp: 500, sessions: 10, expectedLevel: 4, expectedGated: false }, // Level 4 reached
  { xp: 1000, sessions: 2, expectedLevel: 4, expectedGated: true },  // Level 5 requires 5 sessions, so stuck at 4
  { xp: 1000, sessions: 5, expectedLevel: 6, expectedGated: false }, // Passed level 5 gate
  { xp: 3000, sessions: 10, expectedLevel: 9, expectedGated: true }, // Level 10 requires 15 sessions, stuck at 9
];

testCases.forEach((tc, i) => {
  const res = checkRankGate(tc.xp, tc.sessions);
  const pass = res.level === tc.expectedLevel && res.isGated === tc.expectedGated;
  console.log(`Test ${i + 1}: ${pass ? '✅' : '❌'} | XP: ${tc.xp}, Sessions: ${tc.sessions} -> Level: ${res.level}, Gated: ${res.isGated}`);
});
