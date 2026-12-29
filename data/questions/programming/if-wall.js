import { createProgrammingSet } from "./shared.js";

export default createProgrammingSet({
  id: "fb-if-wall",
  blockTypes: ["conditional"],
  conditionalEditor: {
    branchCommandIds: ["forward", "turnLeft", "turnRight"],
    maxBranchCommands: 4,
    requiredBranches: ["then"],
  },
  puzzles: [
    {
      id: "fb-if-wall-1",
      number: 1,
      title: "かべなら左へ",
      instructions: "もし前にかべがあったら左にまがるブロックを使おう。",
      start: { x: 0, y: 1, direction: 0 },
      goal: { x: 0, y: 0 },
      walls: [{ x: 0, y: 1, direction: "east", assetId: "map-wall-edge" }],
      conditionOptions: [
        {
          id: "front-wall",
          label: "前にかべがある？",
          condition: { type: "frontWall" },
        },
      ],
      constraints: {
        allowedCommandKinds: ["conditional", "moveForward", "turnLeft", "turnRight"],
        requiredCommandKinds: ["conditional"],
        maxTopLevelBlocks: 3,
        hint: "「もし前にかべがあったら」ブロックをつかおう。",
      },
    },
    {
      id: "fb-if-wall-2",
      number: 2,
      title: "かべなら右へ",
      instructions: "キャラクターは上むき。前がかべなら右へまがろう。",
      start: { x: 1, y: 2, direction: 3 },
      goal: { x: 2, y: 2 },
      walls: [{ x: 1, y: 2, direction: "north", assetId: "map-wall-edge" }],
      conditionOptions: [
        {
          id: "front-wall",
          label: "前にかべがある？",
          condition: { type: "frontWall" },
        },
      ],
      constraints: {
        allowedCommandKinds: ["conditional", "moveForward", "turnLeft", "turnRight"],
        requiredCommandKinds: ["conditional"],
        maxTopLevelBlocks: 3,
        hint: "「もし前にかべがあったら」ブロックをつかおう。",
      },
    },
    {
      id: "fb-if-wall-3",
      number: 3,
      title: "かべを見て道を変えよう",
      instructions: "前にかべがあったら右へ。それから、まがりながらゴールへ。",
      start: { x: 0, y: 0, direction: 0 },
      goal: { x: 2, y: 2 },
      walls: [{ x: 0, y: 0, direction: "east", assetId: "map-wall-edge" }],
      conditionOptions: [
        {
          id: "front-wall",
          label: "前にかべがある？",
          condition: { type: "frontWall" },
        },
      ],
      constraints: {
        allowedCommandKinds: ["conditional", "moveForward", "turnLeft", "turnRight"],
        requiredCommandKinds: ["conditional"],
        maxTopLevelBlocks: 6,
        hint: "「もし前にかべがあったら」ブロックをつかおう。",
      },
    },
  ],
});
