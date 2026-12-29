import { createProgrammingSet } from "./shared.js";

const goalCondition = {
  id: "at-goal",
  label: "ゴールについた？",
  condition: { type: "atGoal" },
};

const goalConstraints = {
  allowedCommandKinds: ["repeatUntil"],
  requiredCommandKinds: ["repeatUntil"],
  maxTopLevelBlocks: 1,
  hint: "ゴールにつくまで、くり返す中の動きを考えよう。",
};

export default createProgrammingSet({
  id: "fb-repeat-until",
  blockTypes: ["repeatUntil"],
  repeatUntilEditor: {
    bodyCommandIds: ["forward", "turnLeft", "turnRight"],
    maxBodyCommands: 4,
    maxIterations: 4,
  },
  puzzles: [
    {
      id: "fb-repeat-until-1",
      number: 1,
      title: "ゴールまでまっすぐ",
      instructions: "ゴールにつくまで前へ進む動きをくり返そう。",
      start: { x: 0, y: 1, direction: 0 },
      goal: { x: 3, y: 1 },
      walls: [],
      conditionOptions: [goalCondition],
      constraints: goalConstraints,
    },
    {
      id: "fb-repeat-until-2",
      number: 2,
      title: "下をむいてゴールまで",
      instructions: "下むきから、ゴールにつくまでくり返そう。",
      start: { x: 3, y: 0, direction: 1 },
      goal: { x: 3, y: 3 },
      walls: [],
      conditionOptions: [goalCondition],
      constraints: goalConstraints,
    },
    {
      id: "fb-repeat-until-3",
      number: 3,
      title: "池をよけてゴールまで",
      instructions: "池をよけたまっすぐな道を、ゴールまでくり返そう。",
      start: { x: 0, y: 3, direction: 0 },
      goal: { x: 3, y: 3 },
      walls: [],
      obstacles: [{ x: 1, y: 2, type: "pond", assetId: "map-obstacle-pond" }],
      conditionOptions: [goalCondition],
      constraints: goalConstraints,
    },
  ],
});
