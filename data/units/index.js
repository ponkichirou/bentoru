import { MATH_UNITS } from "./math.js";
import { JAPANESE_UNITS } from "./japanese.js";
import { PROGRAMMING_UNITS } from "./programming.js";

export const UNIT_CATALOGS = Object.freeze({
  math: {
    subjectId: "math",
    activityType: "staged-math",
    units: MATH_UNITS,
  },
  japanese: {
    subjectId: "japanese",
    activityType: "japanese-learning",
    units: JAPANESE_UNITS,
  },
  programming: {
    subjectId: "programming",
    activityType: "function-block",
    units: PROGRAMMING_UNITS,
  },
});

export function getUnitCatalog(subjectId) {
  return UNIT_CATALOGS[subjectId] || null;
}
