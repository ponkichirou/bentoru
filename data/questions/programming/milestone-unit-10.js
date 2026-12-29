import { createProgrammingSet } from "./shared.js";

const challengeCommands = [
  {
    id: "milestone-10-if-wall-turn-right",
    kind: "conditional",
    condition: { type: "frontWall" },
    branches: { then: ["turnRight"], else: [] },
    label: "もし前に壁があったら右に曲がる",
    icon: "❓",
  },
  {
    id: "milestone-10-if-red-right-else-left",
    kind: "conditional",
    condition: { type: "onMarker", markerId: "red" },
    branches: { then: ["turnRight"], else: ["turnLeft"] },
    label: "赤なら右、ちがったら左",
    icon: "🔀",
  },
  {
    id: "milestone-10-if-blue-left-else-right",
    kind: "conditional",
    condition: { type: "onMarker", markerId: "blue" },
    branches: { then: ["turnLeft"], else: ["turnRight"] },
    label: "青なら左、ちがったら右",
    icon: "🔀",
  },
  {
    id: "milestone-10-call-two-step-route",
    kind: "call",
    blockId: "milestone-10-two-step-route",
    label: "「2歩ウォーカー」をよぶ",
    icon: "◆",
  },
];

const functionBlocks = [
  {
    id: "milestone-10-two-step-route",
    name: "2歩ウォーカー",
    body: ["forward", "forward"],
  },
];

function repeatPuzzle(number, start, goal) {
  return {
    id: `programming-milestone-10-repeat-${number}`,
    number,
    samplingGroup: "repeat",
    title: "くり返しで道を進もう",
    instructions: "回数を決めて、くり返しブロックでゴールまで進もう。",
    start,
    goal,
    walls: [],
    constraints: {
      allowNestedRepeats: false,
      allowedCommandKinds: ["repeat", "moveForward"],
      allowedCommandIds: ["repeat-block", "forward"],
      requiredCommandKinds: ["repeat"],
      minRepeatCount: 2,
      maxTopLevelBlocks: 1,
      hint: "前へ進む動きをくり返しブロックの中に入れよう。",
    },
  };
}

function wallPuzzle(number, start, wall, goal) {
  return {
    id: `programming-milestone-10-wall-${number}`,
    number,
    samplingGroup: "wall",
    title: "壁を見て曲がろう",
    instructions: "前の壁をたしかめてから、くり返しでゴールまで進もう。",
    start,
    goal,
    walls: [{ ...wall, assetId: "map-wall-edge" }],
    constraints: {
      allowNestedRepeats: false,
      allowedCommandKinds: ["conditional", "repeat", "moveForward"],
      allowedCommandIds: ["milestone-10-if-wall-turn-right", "repeat-block", "forward"],
      requiredCommandKinds: ["conditional", "repeat"],
      minRepeatCount: 2,
      maxTopLevelBlocks: 2,
      hint: "「前に壁がある？」をたしかめてから、道を作ろう。",
    },
  };
}

function markerPuzzle(number, markerId, markerAssetId, start, goal, conditionalId) {
  return {
    id: `programming-milestone-10-marker-${number}`,
    number,
    samplingGroup: "marker-branch",
    title: "マークで道をえらぼう",
    instructions: "マークの色をたしかめて、分かれ道を進もう。",
    start,
    goal,
    walls: [],
    markers: [{
      x: start.x,
      y: start.y,
      id: markerId,
      label: `${markerId === "red" ? "赤" : "青"}マーク`,
      assetId: markerAssetId,
    }],
    constraints: {
      allowNestedRepeats: false,
      allowedCommandKinds: ["conditional", "repeat", "moveForward"],
      allowedCommandIds: [conditionalId, "repeat-block", "forward"],
      requiredCommandKinds: ["conditional", "repeat"],
      minRepeatCount: 2,
      maxTopLevelBlocks: 2,
      hint: "条件ブロックと、くり返しブロックを使おう。",
    },
  };
}

function functionBlockPuzzle(number, start, goal, turnCommandId, turnKind) {
  const allowedCommandIds = ["milestone-10-call-two-step-route", "forward"];
  const allowedCommandKinds = ["call", "moveForward"];
  const maxTopLevelBlocks = 3;
  if (turnCommandId) {
    allowedCommandIds.push(turnCommandId);
    allowedCommandKinds.push(turnKind);
  }

  return {
    id: `programming-milestone-10-function-${number}`,
    number,
    samplingGroup: "function-block",
    title: "自分のブロックをよぼう",
    instructions: "「2歩ウォーカー」を使って、ゴールまでの道を作ろう。",
    start,
    goal,
    walls: [],
    constraints: {
      allowNestedRepeats: false,
      allowedCommandKinds,
      allowedCommandIds,
      requiredCommandKinds: ["call"],
      minCommandCounts: { call: 1 },
      requiredFunctionBlockIds: ["milestone-10-two-step-route"],
      maxTopLevelBlocks,
      hint: "作った動きをまとめたFunction Blockをよぼう。",
    },
  };
}

function mixedPuzzle(number, start, wall, goal) {
  return {
    id: `programming-milestone-10-mixed-${number}`,
    number,
    samplingGroup: "mixed-route",
    title: "条件とくり返しを組み合わせよう",
    instructions: "壁をたしかめ、くり返しとFunction Blockをつないで進もう。",
    start,
    goal,
    walls: [{ ...wall, assetId: "map-wall-edge" }],
    constraints: {
      allowNestedRepeats: false,
      allowedCommandKinds: ["conditional", "repeat", "moveForward", "turnLeft", "call"],
      allowedCommandIds: [
        "milestone-10-if-wall-turn-right",
        "repeat-block",
        "forward",
        "turnLeft",
        "milestone-10-call-two-step-route",
      ],
      requiredCommandKinds: ["conditional", "repeat", "call"],
      minRepeatCount: 2,
      requiredFunctionBlockIds: ["milestone-10-two-step-route"],
      maxTopLevelBlocks: 4,
      hint: "条件、くり返し、自分のFunction Blockを組み合わせよう。",
    },
  };
}

export default createProgrammingSet({
  id: "programming-milestone-10-pool",
  maxBlocks: 8,
  maxSteps: 48,
  blockTypes: ["repeat"],
  commands: challengeCommands,
  functionBlocks,
  puzzles: [
    repeatPuzzle(1, { x: 0, y: 0, direction: 0 }, { x: 2, y: 0 }),
    repeatPuzzle(2, { x: 0, y: 2, direction: 0 }, { x: 3, y: 2 }),
    repeatPuzzle(3, { x: 3, y: 0, direction: 2 }, { x: 1, y: 0 }),
    repeatPuzzle(4, { x: 1, y: 0, direction: 1 }, { x: 1, y: 3 }),
    wallPuzzle(5, { x: 0, y: 0, direction: 0 }, { x: 0, y: 0, direction: "east" }, { x: 0, y: 2 }),
    wallPuzzle(6, { x: 3, y: 2, direction: 2 }, { x: 3, y: 2, direction: "west" }, { x: 3, y: 0 }),
    wallPuzzle(7, { x: 3, y: 1, direction: 1 }, { x: 3, y: 1, direction: "south" }, { x: 1, y: 1 }),
    wallPuzzle(8, { x: 0, y: 3, direction: 3 }, { x: 0, y: 3, direction: "north" }, { x: 2, y: 3 }),
    markerPuzzle(9, "red", "map-marker-red", { x: 1, y: 0, direction: 0 }, { x: 1, y: 2 }, "milestone-10-if-red-right-else-left"),
    markerPuzzle(10, "red", "map-marker-red", { x: 2, y: 1, direction: 0 }, { x: 2, y: 3 }, "milestone-10-if-red-right-else-left"),
    markerPuzzle(11, "blue", "map-marker-blue", { x: 1, y: 3, direction: 0 }, { x: 1, y: 1 }, "milestone-10-if-blue-left-else-right"),
    markerPuzzle(12, "blue", "map-marker-blue", { x: 2, y: 3, direction: 0 }, { x: 2, y: 1 }, "milestone-10-if-blue-left-else-right"),
    functionBlockPuzzle(13, { x: 0, y: 0, direction: 0 }, { x: 2, y: 1 }, "turnRight", "turnRight"),
    functionBlockPuzzle(14, { x: 1, y: 0, direction: 0 }, { x: 3, y: 1 }, "turnRight", "turnRight"),
    functionBlockPuzzle(15, { x: 3, y: 0, direction: 2 }, { x: 1, y: 1 }, "turnLeft", "turnLeft"),
    functionBlockPuzzle(16, { x: 3, y: 2, direction: 2 }, { x: 1, y: 1 }, "turnRight", "turnRight"),
    mixedPuzzle(17, { x: 0, y: 0, direction: 0 }, { x: 0, y: 0, direction: "east" }, { x: 2, y: 2 }),
    mixedPuzzle(18, { x: 1, y: 0, direction: 0 }, { x: 1, y: 0, direction: "east" }, { x: 3, y: 2 }),
    mixedPuzzle(19, { x: 0, y: 1, direction: 0 }, { x: 0, y: 1, direction: "east" }, { x: 2, y: 3 }),
    mixedPuzzle(20, { x: 1, y: 1, direction: 0 }, { x: 1, y: 1, direction: "east" }, { x: 3, y: 3 }),
  ],
});
