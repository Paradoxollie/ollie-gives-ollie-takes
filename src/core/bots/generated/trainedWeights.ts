import type { TrainedBotWeights } from "@/core/types";

export interface TrainedBotProfile {
  name: string;
  trainedAt: string;
  iterations: number;
  matchesPerOpponent: number;
  searchDepth: number;
  beamWidth: number;
  weights: TrainedBotWeights;
}

export const TRAINED_BOT_PROFILE: TrainedBotProfile = {
  name: "trained-bot-20261128-234249",
  trainedAt: "2026-11-28T23:42:49.067Z",
  iterations: 3,
  matchesPerOpponent: 4,
  searchDepth: 3,
  beamWidth: 12,
  weights: {
    hpDiff: 44.1829,
    shieldDiff: 34.6088,
    drawBonusDiff: 32.5053,
    manaBonusDiff: 2.2803,
    poisonDiff: 79.29,
    controlDiff: 114.195,
    boardStrengthDiff: 15.1996,
    boardManaDiff: 12.9789,
    stackSynergyDiff: 105.9698,
    reserveStrengthDiff: 25.6563,
    handStrengthDiff: -4.4803,
    mobilityDiff: 22.3578,
    cornerControlDiff: 1.9665,
    occupiedBoardDiff: -20.2817,
    imminentRoundDamageDiff: 81.6228,
    activeTurnTempo: 28.6226,
    specialCardValue: 12.6418,
    deckTrimValue: 8.1202,
    eliteRouteBias: -3.653,
    restRouteBias: 4.3983,
    forgeRouteBias: 1.7676,
    treasureRouteBias: 1.4002,
    branchingRouteBias: 8.4509,
    riskTolerance: 4.7363,
    aggressionPlanBias: -10.8042,
    controlPlanBias: 6.5776,
    tempoPlanBias: 1.0734,
    fusionPlanBias: 5.3855,
    precisionPlanBias: -3.8002,
    uncommonCardBias: 2.3711,
    rareCardBias: 9.2909,
    charmSynergyBias: -2.4318,
    duplicateCardPenalty: 4.4035,
    enemyProfileRespect: 10,
  },
};
