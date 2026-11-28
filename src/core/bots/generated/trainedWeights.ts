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
  name: "trained-bot-20261128-162522",
  trainedAt: "2026-11-28T16:25:22.864Z",
  iterations: 3,
  matchesPerOpponent: 4,
  searchDepth: 3,
  beamWidth: 12,
  weights: {
    hpDiff: 51.9674,
    shieldDiff: 36.6302,
    drawBonusDiff: 31.1894,
    manaBonusDiff: 4.1231,
    poisonDiff: 79.0001,
    controlDiff: 116.143,
    boardStrengthDiff: 17.186,
    boardManaDiff: 12.7324,
    stackSynergyDiff: 106.1859,
    reserveStrengthDiff: 27.3324,
    handStrengthDiff: -5.9448,
    mobilityDiff: 19.5479,
    cornerControlDiff: 1.9147,
    occupiedBoardDiff: -28.1273,
    imminentRoundDamageDiff: 81.0279,
    activeTurnTempo: 24.5605,
    specialCardValue: 14.8292,
    deckTrimValue: 5.8043,
    eliteRouteBias: -2.7528,
    restRouteBias: 2.3807,
    forgeRouteBias: 2.5611,
    treasureRouteBias: 2.667,
    branchingRouteBias: 7.6859,
    riskTolerance: 5.4555,
    aggressionPlanBias: -12,
    controlPlanBias: 4.3242,
    tempoPlanBias: 0.3232,
    fusionPlanBias: 7.1197,
    precisionPlanBias: -6.1023,
    uncommonCardBias: -1.1122,
    rareCardBias: 6.3061,
    charmSynergyBias: -0.5361,
    duplicateCardPenalty: 3.639,
    enemyProfileRespect: 10,
  },
};
