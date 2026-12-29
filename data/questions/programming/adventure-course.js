import { createProgrammingSet } from "./shared.js";

const courseCommands = [
  {
    id: "if-wall-turn-right",
    kind: "conditional",
    condition: { type: "frontWall" },
    branches: { then: ["turnRight"], else: [] },
    label: "もし前にかべがあったら右にまがる",
    icon: "❓",
  },
  {
    id: "call-bridge-route",
    kind: "call",
    blockId: "bridge-route",
    label: "Function Block「橋をわたる」",
    icon: "◆",
  },
];

export default createProgrammingSet({
  id: "fb-adventure-course",
  blockTypes: ["repeat"],
  commands: courseCommands,
  functionBlocks: [
    {
      id: "bridge-route",
      name: "橋をわたる",
      body: ["forward", "forward", "turnRight", "forward", "forward"],
    },
  ],
  puzzles: [
    {
      id: "fb-adventure-course-1",
      number: 1,
      title: "くり返しの一本道",
      instructions: "コースを少ないブロックで進むため、くり返しを作ってみよう。",
      start: { x: 0, y: 1, direction: 0 },
      goal: { x: 3, y: 1 },
      walls: [],
      constraints: {
        allowNestedRepeats: false,
        allowedCommandKinds: ["repeat", "moveForward"],
        requiredCommandKinds: ["repeat"],
        minRepeatCount: 2,
        maxTopLevelBlocks: 2,
        hint: "「くり返し」ブロックで、少ないブロックでゴールをめざそう。",
      },
    },
    {
      id: "fb-adventure-course-2",
      number: 2,
      title: "かべを見て道をえらぼう",
      instructions: "前に壁があったら曲がり、くり返しを使ってゴールへ行こう。",
      start: { x: 0, y: 0, direction: 0 },
      goal: { x: 2, y: 2 },
      walls: [{ x: 0, y: 0, direction: "east", assetId: "map-wall-edge" }],
      constraints: {
        allowNestedRepeats: false,
        allowedCommandKinds: ["conditional", "repeat", "moveForward", "turnLeft"],
        requiredCommandKinds: ["conditional", "repeat"],
        minRepeatCount: 2,
        maxTopLevelBlocks: 4,
        hint: "「もし前にかべがあったら」と「くり返し」を使おう。",
      },
    },
    {
      id: "fb-adventure-course-3",
      number: 3,
      title: "橋をわたる大ぼうけん",
      instructions: "自分だけのFunction Block「橋をわたる」をよんで、ゴールへ。",
      start: { x: 0, y: 0, direction: 0 },
      goal: { x: 2, y: 2 },
      walls: [],
      constraints: {
        requiredCommandKinds: ["call"],
        minCommandCounts: { call: 1 },
        requiredFunctionBlockIds: ["bridge-route"],
        hint: "「橋をわたる」Function Blockをよぼう。",
      },
    },
  ],
});
