import { createProgrammingSet } from "./shared.js";

const numericCommands = [
  { id: "collect-star", kind: "collect", label: "星をひろう", icon: "★" },
];

const variables = { stars: { label: "星", initialValue: 0, unit: "こ" } };
const constraints = {
  allowedCommandKinds: ["collect", "moveForward", "repeat", "conditional"],
  requiredCommandKinds: ["collect", "conditional"],
  minCommandCounts: { collect: 2 },
  maxTopLevelBlocks: 8,
  hint: "カウンターの数を見て、条件ブロックで道をえらぼう。",
};

export default createProgrammingSet({
  id: "fb-numeric-conditions",
  blockTypes: ["repeat", "conditional"],
  commands: numericCommands,
  conditionalEditor: {
    branchCommandIds: ["turnLeft", "turnRight"],
    maxBranchCommands: 2,
    requiredBranches: ["then", "else"],
  },
  puzzles: [
    {
      id: "fb-numeric-conditions-1",
      number: 1,
      title: "2こ集めたら下へ",
      instructions: "星を2こ集めてから、数の条件をたしかめよう。",
      start: { x: 0, y: 0, direction: 0 },
      goal: { x: 2, y: 2 },
      walls: [],
      variables,
      conditionOptions: [
        {
          id: "stars-at-least-two",
          label: "星が2こ以上？",
          condition: { type: "variableAtLeast", variableId: "stars", value: 2 },
        },
      ],
      collectibles: [
        { id: "star-1", type: "star", x: 1, y: 0, assetId: "map-collectible-star", variableId: "stars" },
        { id: "star-2", type: "star", x: 2, y: 0, assetId: "map-collectible-star", variableId: "stars" },
      ],
      constraints,
    },
    {
      id: "fb-numeric-conditions-2",
      number: 2,
      title: "3こ集めたら右へ",
      instructions: "星を3こ集めて、数が3以上かどうかで道をえらぼう。",
      start: { x: 0, y: 0, direction: 0 },
      goal: { x: 2, y: 2 },
      walls: [],
      variables,
      conditionOptions: [
        {
          id: "stars-at-least-three",
          label: "星が3こ以上？",
          condition: { type: "variableAtLeast", variableId: "stars", value: 3 },
        },
      ],
      collectibles: [
        { id: "star-1", type: "star", x: 1, y: 0, assetId: "map-collectible-star", variableId: "stars" },
        { id: "star-2", type: "star", x: 2, y: 0, assetId: "map-collectible-star", variableId: "stars" },
        { id: "star-3", type: "star", x: 3, y: 0, assetId: "map-collectible-star", variableId: "stars" },
      ],
      constraints: {
        ...constraints,
        minCommandCounts: { collect: 3 },
        hint: "カウンターが3こになったら、条件ブロックが右へまげるよ。",
      },
    },
    {
      id: "fb-numeric-conditions-3",
      number: 3,
      title: "少ないときは下へ",
      instructions: "道の途中で星を1こひろおう。星が2こ未満のときの道を進もう。",
      start: { x: 0, y: 0, direction: 0 },
      goal: { x: 2, y: 2 },
      walls: [],
      variables,
      conditionOptions: [
        {
          id: "stars-at-least-two",
          label: "星が2こ以上？",
          condition: { type: "variableAtLeast", variableId: "stars", value: 2 },
        },
      ],
      collectibles: [
        { id: "star-1", type: "star", x: 1, y: 0, assetId: "map-collectible-star", variableId: "stars" },
      ],
      constraints: {
        ...constraints,
        allowedCommandKinds: [...constraints.allowedCommandKinds, "turnLeft"],
        minCommandCounts: { collect: 1 },
        hint: "数をたしかめて、そうでなければの道をえらぼう。",
      },
    },
  ],
});
