import { createProgrammingSet } from "./shared.js";

export default createProgrammingSet({
  id: "fb-custom-blocks",
  customBlockEditor: {
    blockId: "player-defined-block",
    callCommandId: "call-player-block",
    maxBodyCommands: 4,
    commandIds: ["forward", "turnLeft", "turnRight"],
  },
  puzzles: [
    {
      id: "fb-custom-blocks-1",
      number: 1,
      title: "じぶんのブロックを作ろう",
      instructions: "「前へ進む」を2つ入れたブロックを作って、1回よんでみよう。",
      start: { x: 0, y: 1, direction: 0 },
      goal: { x: 2, y: 1 },
      walls: [],
      constraints: {
        requiredCommandKinds: ["call"],
        minCommandCounts: { call: 1 },
        requiredFunctionBlockIds: ["player-defined-block"],
        maxTopLevelBlocks: 2,
        hint: "自分で作ったFunction Blockを1回以上よぼう。",
      },
    },
    {
      id: "fb-custom-blocks-2",
      number: 2,
      title: "作ったブロックをまた使おう",
      instructions: "前へ2つ進むブロックをよび、右にまがって、もう一度よぼう。",
      start: { x: 0, y: 0, direction: 0 },
      goal: { x: 2, y: 2 },
      walls: [],
      obstacles: [{ x: 1, y: 1, type: "pond", assetId: "map-obstacle-pond" }],
      constraints: {
        requiredCommandKinds: ["call"],
        minCommandCounts: { call: 2 },
        requiredFunctionBlockIds: ["player-defined-block"],
        maxTopLevelBlocks: 4,
        hint: "作ったFunction Blockを2回以上よんで、もう一度使ってみよう。",
      },
    },
    {
      id: "fb-custom-blocks-3",
      number: 3,
      title: "まがるブロックを作ろう",
      instructions: "前へ2つ進んで左にまがるブロックを作り、ゴールまで使おう。",
      start: { x: 0, y: 2, direction: 0 },
      goal: { x: 2, y: 0 },
      walls: [],
      obstacles: [{ x: 1, y: 1, type: "building", assetId: "map-obstacle-building" }],
      constraints: {
        requiredCommandKinds: ["call"],
        minCommandCounts: { call: 1 },
        requiredFunctionBlockIds: ["player-defined-block"],
        maxTopLevelBlocks: 4,
        hint: "作ったFunction Blockをよんで、動きをまとめよう。",
      },
    },
  ],
});
