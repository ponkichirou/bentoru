import programmingMilestone10Pool from "../questions/programming/milestone-unit-10.js";
import programmingMilestone20Pool from "../questions/programming/milestone-unit-20.js";

const programmingUnitIds10 = [
  "function-block-character-movement",
  "programming-sequence-order",
  "programming-direction-and-turns",
  "programming-repeat-count",
  "programming-repeat-patterns",
  "programming-if-wall",
  "programming-if-else-markers",
  "programming-debugging",
  "programming-custom-blocks",
  "programming-adventure-course",
];

const programmingUnitIds20 = [
  "programming-nested-loops",
  "programming-parameterized-blocks",
  "programming-star-counter",
  "programming-numeric-conditions",
  "programming-event-triggers",
  "programming-message-coordination",
  "programming-repeat-until",
  "programming-timers",
  "programming-game-rules",
  "programming-adventure-game",
];

function createProgrammingMilestone({
  id,
  title,
  description,
  afterUnitNumber,
  requiredUnitIds,
  requiresMilestoneIds = [],
  unlockUnitIds = [],
  samplingGroups,
  puzzleSet,
}) {
  return Object.freeze({
    id,
    subjectId: "programming",
    activityType: "programming-milestone",
    title,
    description,
    afterUnitNumber,
    requiredUnitIds: Object.freeze(requiredUnitIds.slice()),
    requiresMilestoneIds: Object.freeze(requiresMilestoneIds.slice()),
    unlockUnitIds: Object.freeze(unlockUnitIds.slice()),
    questionCount: 10,
    questionPoolSize: 20,
    passScore: 100,
    samplingGroups: Object.freeze(samplingGroups.map((group) => Object.freeze({ ...group }))),
    puzzleSet,
    questionPool: puzzleSet.puzzles,
  });
}

export const PROGRAMMING_MILESTONE_CHALLENGES = Object.freeze([
  createProgrammingMilestone({
    id: "programming-milestone-unit-10",
    title: "プログラミング10単元チャレンジ",
    description: "Unit 1〜10で学んだ動きを組み合わせよう。",
    afterUnitNumber: 10,
    requiredUnitIds: programmingUnitIds10,
    unlockUnitIds: programmingUnitIds20,
    samplingGroups: [
      { id: "repeat", count: 2 },
      { id: "wall", count: 2 },
      { id: "marker-branch", count: 2 },
      { id: "function-block", count: 2 },
      { id: "mixed-route", count: 2 },
    ],
    puzzleSet: programmingMilestone10Pool,
  }),
  createProgrammingMilestone({
    id: "programming-milestone-unit-20",
    title: "プログラミング20単元チャレンジ",
    description: "Unit 1〜20で学んだブロックを組み合わせよう。",
    afterUnitNumber: 20,
    requiredUnitIds: programmingUnitIds20,
    requiresMilestoneIds: ["programming-milestone-unit-10"],
    samplingGroups: [
      { id: "nested-repeat", count: 2 },
      { id: "parameterized-block", count: 2 },
      { id: "counter-condition", count: 2 },
      { id: "events-messages", count: 2 },
      { id: "timed-game-rules", count: 2 },
    ],
    puzzleSet: programmingMilestone20Pool,
  }),
]);
