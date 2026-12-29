import { getProgrammingIntroduction } from "./programming.js";

const introductionResolvers = Object.freeze({
  programming: getProgrammingIntroduction,
});

export function getConceptIntroduction(introductionId) {
  for (const resolveIntroduction of Object.values(introductionResolvers)) {
    const introduction = resolveIntroduction(introductionId);
    if (introduction) {
      return introduction;
    }
  }
  return null;
}
