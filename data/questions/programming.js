import adventureCourse from "./programming/adventure-course.js";
import characterMovement from "./programming/character-movement.js";
import customBlocks from "./programming/custom-blocks.js";
import debugging from "./programming/debugging.js";
import eventTriggers from "./programming/event-triggers.js";
import gameRules from "./programming/game-rules.js";
import ifElseMarkers from "./programming/if-else-markers.js";
import ifWall from "./programming/if-wall.js";
import messageCoordination from "./programming/message-coordination.js";
import nestedLoops from "./programming/nested-loops.js";
import numericConditions from "./programming/numeric-conditions.js";
import orientationTurns from "./programming/orientation-turns.js";
import parameterizedBlocks from "./programming/parameterized-blocks.js";
import repeatCount from "./programming/repeat-count.js";
import repeatPatterns from "./programming/repeat-patterns.js";
import repeatUntil from "./programming/repeat-until.js";
import sequenceOrder from "./programming/sequence-order.js";
import starCounter from "./programming/star-counter.js";
import timers from "./programming/timers.js";
import adventureGame from "./programming/adventure-game.js";

const puzzleSets = [
  characterMovement,
  sequenceOrder,
  orientationTurns,
  repeatCount,
  repeatPatterns,
  ifWall,
  ifElseMarkers,
  debugging,
  customBlocks,
  adventureCourse,
  nestedLoops,
  parameterizedBlocks,
  starCounter,
  numericConditions,
  eventTriggers,
  messageCoordination,
  repeatUntil,
  timers,
  gameRules,
  adventureGame,
];

export const PROGRAMMING_PUZZLE_SETS = Object.freeze(
  puzzleSets.reduce((registry, puzzleSet) => {
    if (registry[puzzleSet.id]) {
      throw new Error(`Duplicate programming content ID: ${puzzleSet.id}`);
    }

    registry[puzzleSet.id] = puzzleSet;
    return registry;
  }, Object.create(null)),
);

export function getProgrammingPuzzleSet(contentId) {
  return PROGRAMMING_PUZZLE_SETS[contentId] || null;
}
