import { applyStrike, calculateXP } from '../lib/momentum_laws';

const testStrikes = () => {
  console.log('--- Automated Test: Momentum Laws (Strikes & XP) ---');

  // Test 1: Shield Absorption
  const state1 = { bankedPoints: 100, totalPoints: 100, sessionFails: 0, shieldCharges: 1 };
  const res1 = applyStrike(state1);
  console.log(res1.newState.shieldCharges === 0 ? '✅ Shield Absorbed' : '❌ Shield Fail');
  console.log(res1.penalty === 0 ? '✅ No Penalty' : '❌ Penalty on Shield');

  // Test 2: Strike I (10% Loss)
  const state2 = { bankedPoints: 1000, totalPoints: 1000, sessionFails: 0, shieldCharges: 0 };
  const res2 = applyStrike(state2);
  console.log(res2.newState.sessionFails === 1 ? '✅ Strike I Logged' : '❌ Strike I Fail');
  console.log(res2.newState.bankedPoints === 900 ? '✅ 10% Penalty Applied' : '❌ Wrong Penalty');

  // Test 3: Strike II (30% Loss + Terminal)
  const state3 = { bankedPoints: 1000, totalPoints: 1000, sessionFails: 1, shieldCharges: 0 };
  const res3 = applyStrike(state3);
  console.log(res3.terminal === true ? '✅ Terminal Triggered' : '❌ Terminal Fail');
  console.log(res3.newState.bankedPoints === 700 ? '✅ 30% Penalty Applied' : '❌ Wrong Penalty');

  // Test 4: XP Calculation
  console.log(calculateXP(60, false) === 60 ? '✅ Clean XP Correct' : '❌ Clean XP Fail');
  console.log(calculateXP(60, true) === 30 ? '✅ Failed XP Correct' : '❌ Failed XP Fail');
};

testStrikes();
