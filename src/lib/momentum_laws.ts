/**
 * Momentum Laws: Core Math for Banking and Strikes
 */

export interface MomentumState {
  bankedPoints: number;
  totalPoints: number;
  sessionFails: number;
  shieldCharges: number;
}

export const STRIKE_PENALTIES = {
  STRIKE_I: 0.1, // 10%
  STRIKE_II: 0.3, // 30%
};

export const applyStrike = (state: MomentumState): { 
  newState: MomentumState; 
  terminal: boolean;
  penalty: number;
} => {
  const { bankedPoints, totalPoints, sessionFails, shieldCharges } = state;
  
  // 1. Shield check
  if (shieldCharges > 0) {
    return {
      newState: { ...state, shieldCharges: shieldCharges - 1 },
      terminal: false,
      penalty: 0
    };
  }

  // 2. Penalty calculation
  const newFails = sessionFails + 1;
  let penalty = 0;
  let terminal = false;

  if (newFails === 1) {
    // Strike I: 10% loss
    penalty = Math.max(10, Math.floor(bankedPoints * STRIKE_PENALTIES.STRIKE_I));
  } else {
    // Strike II: 30% loss + Terminal
    penalty = Math.floor(bankedPoints * STRIKE_PENALTIES.STRIKE_II);
    terminal = true;
  }

  return {
    newState: {
      ...state,
      sessionFails: newFails,
      bankedPoints: Math.max(0, bankedPoints - penalty),
      totalPoints: Math.max(0, totalPoints - penalty),
    },
    terminal,
    penalty
  };
};

export const calculateXP = (minutes: number, hasFails: boolean): number => {
  const multiplier = hasFails ? 0.5 : 1.0;
  return Math.floor(minutes * multiplier);
};
