import { createProgrammingSet } from "./shared.js";

export default createProgrammingSet({
  id: "fb-if-else-markers",
  blockTypes: ["conditional"],
  conditionalEditor: {
    branchCommandIds: ["forward", "turnLeft", "turnRight"],
    maxBranchCommands: 4,
    requiredBranches: ["then", "else"],
  },
  puzzles: [
    {
      id: "fb-if-else-markers-1",
      number: 1,
      title: "赤マークを見つけたら",
      instructions: "赤マークの上にいるよ。赤なら右にまがって進もう。",
      start: { x: 0, y: 1, direction: 0 },
      goal: { x: 0, y: 3 },
      walls: [],
      markers: [{ x: 0, y: 1, id: "red", label: "赤マーク", assetId: "map-marker-red" }],
      conditionOptions: [
        {
          id: "on-red",
          label: "赤マークの上にいる？",
          condition: { type: "onMarker", markerId: "red" },
        },
      ],
      constraints: {
        allowedCommandKinds: ["conditional", "moveForward", "turnLeft", "turnRight"],
        requiredCommandKinds: ["conditional"],
        maxTopLevelBlocks: 3,
        hint: "「もし〜なら、そうでなければ」ブロックで、両方の動きを決めよう。",
      },
    },
    {
      id: "fb-if-else-markers-2",
      number: 2,
      title: "青マークなら上へ",
      instructions: "青マークなら左、ちがったら右。どちらの道に行くか考えよう。",
      start: { x: 0, y: 3, direction: 0 },
      goal: { x: 0, y: 1 },
      walls: [],
      markers: [{ x: 0, y: 3, id: "blue", label: "青マーク", assetId: "map-marker-blue" }],
      conditionOptions: [
        {
          id: "on-blue",
          label: "青マークの上にいる？",
          condition: { type: "onMarker", markerId: "blue" },
        },
      ],
      constraints: {
        allowedCommandKinds: ["conditional", "moveForward", "turnLeft", "turnRight"],
        requiredCommandKinds: ["conditional"],
        maxTopLevelBlocks: 3,
        hint: "「もし〜なら、そうでなければ」ブロックで、両方の動きを決めよう。",
      },
    },
    {
      id: "fb-if-else-markers-3",
      number: 3,
      title: "マークがないときは？",
      instructions: "スタートに黄マークはないよ。そうでなければ右にまがろう。",
      start: { x: 0, y: 0, direction: 0 },
      goal: { x: 2, y: 2 },
      walls: [],
      markers: [{ x: 1, y: 0, id: "yellow", label: "黄マーク", assetId: "map-marker-yellow" }],
      conditionOptions: [
        {
          id: "on-yellow",
          label: "黄マークの上にいる？",
          condition: { type: "onMarker", markerId: "yellow" },
        },
      ],
      constraints: {
        allowedCommandKinds: ["conditional", "moveForward", "turnLeft", "turnRight"],
        requiredCommandKinds: ["conditional"],
        maxTopLevelBlocks: 6,
        hint: "数をたしかめて、そうでなければの道をえらぼう。",
      },
    },
  ],
});
