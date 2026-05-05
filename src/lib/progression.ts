/**
 * Progression Logic: XP to Levels and Rank Gating
 * 
 * Leveling Formula:
 * XP required for level N = 100 * (N-1)^1.5
 */

export const getLevelFromXP = (xp: number): number => {
  if (xp <= 0) return 1;
  // Inverse formula: N = (xp/100)^(1/1.5) + 1
  return Math.floor(Math.pow(xp / 100, 1 / 1.5)) + 1;
};

export const getXPForLevel = (level: number): number => {
  if (level <= 1) return 0;
  return Math.floor(100 * Math.pow(level - 1, 1.5));
};

export interface RankGate {
  level: number;
  sessionsRequired: number;
}

// Every 5 levels requires a consistency gate
export const RANK_GATES: RankGate[] = [
  { level: 5, sessionsRequired: 5 },
  { level: 10, sessionsRequired: 15 },
  { level: 20, sessionsRequired: 50 },
];

export const checkRankGate = (xp: number, completedSessions: number) => {
  const targetLevel = getLevelFromXP(xp);
  
  // Find the highest gate that the user's level should have passed
  const activeGate = [...RANK_GATES].reverse().find(gate => targetLevel >= gate.level);
  
  if (activeGate && completedSessions < activeGate.sessionsRequired) {
    return {
      level: activeGate.level - 1,
      isGated: true,
      sessionsMissing: activeGate.sessionsRequired - completedSessions
    };
  }
  
  return {
    level: targetLevel,
    isGated: false,
    sessionsMissing: 0
  };
};
