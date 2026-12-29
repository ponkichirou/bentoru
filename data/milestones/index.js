import mathUnit10 from "./math-unit-10.js";
import { PROGRAMMING_MILESTONE_CHALLENGES } from "./programming.js";

export const MILESTONE_CHALLENGES = Object.freeze([
  mathUnit10,
  ...PROGRAMMING_MILESTONE_CHALLENGES,
]);

export function getMilestoneChallenges(subjectId) {
  return MILESTONE_CHALLENGES.filter((challenge) => challenge.subjectId === subjectId);
}

export function getMilestoneChallenge(challengeId) {
  return MILESTONE_CHALLENGES.find((challenge) => challenge.id === challengeId) || null;
}
