import { createProgrammingSet } from "./shared.js";

const callConstraints = {
  allowedCommandKinds: ["call"],
  requiredCommandKinds: ["call"],
  requiredFunctionBlockIds: ["player-steps-block"],
  hint: "Function Blockの中で選んだ歩数の決め方を使おう。",
};

function constraintsForFixedFunctionBlock(value) {
  return {
    ...callConstraints,
    minCommandCounts: { call: 1 },
    maxTopLevelBlocks: 1,
    requiredFunctionBlockParameters: {
      "player-steps-block": [
        { parameterId: "steps", mode: "fixed", fixedValue: value },
      ],
    },
  };
}

function constraintsForCallParameterFunctionBlock() {
  return {
    ...callConstraints,
    minCommandCounts: { call: 2 },
    maxTopLevelBlocks: 2,
    requiredFunctionBlockParameters: {
      "player-steps-block": [
        { parameterId: "steps", mode: "callParameter" },
      ],
    },
    requiredCallArgumentSequences: {
      "player-steps-block": {
        steps: [2, 1],
      },
    },
  };
}

export default createProgrammingSet({
  id: "fb-parameterized-blocks",
  commands: [
    {
      id: "forward-by-steps",
      kind: "parameterizedAction",
      parameterRef: "steps",
      operationKind: "moveForward",
      labelTemplate: "［{label}］だけ{actionLabel}",
      fixedTemplate: "{value}{unit}だけ{actionLabel}",
      callParameterTemplate: "もらった{label}だけ{actionLabel}",
      argumentModes: [
        {
          id: "fixed",
          label: "ここで決める",
          hint: "このFunction Blockの中で数を決めるよ。",
        },
        {
          id: "callParameter",
          label: "よぶときに決める",
          hint: "よぶときにもらった数を使うよ。",
        },
      ],
      actionLabel: "前へ進む",
      icon: "↑",
    },
  ],
  customBlockEditor: {
    blockId: "player-steps-block",
    callCommandId: "call-player-steps-block",
    maxBodyCommands: 1,
    hint: "「［歩数］だけ前へ進む」を選んでね。別の動きが入っているときは、×で消してからえらんでね。",
    commandIds: ["forward", "forward-by-steps"],
    parameter: {
      id: "steps",
      label: "歩数",
      type: "integer",
      min: 1,
      max: 5,
      step: 1,
      unit: "歩",
    },
  },
  puzzles: [
    {
      id: "fb-parameterized-blocks-1",
      number: 1,
      title: "歩数だけ前へ進もう",
      instructions: "「歩数だけ前へ進む」ブロックを置いて、歩数を2にえらぼう。",
      start: { x: 0, y: 1, direction: 0 },
      goal: { x: 2, y: 1 },
      walls: [],
      constraints: {
        allowFunctionBlockEditor: false,
        allowedCommandKinds: ["parameterizedAction"],
        allowedCommandIds: ["forward-by-steps"],
        requiredCommandKinds: ["parameterizedAction"],
        maxTopLevelBlocks: 1,
        requiredParameterizedActionValues: {
          "forward-by-steps": { parameterId: "steps", value: 2 },
        },
        hint: "タイルの歩数が、実際に進む数になるよ。",
      },
    },
    {
      id: "fb-parameterized-blocks-2",
      number: 2,
      title: "中で決めた歩数を使おう",
      instructions: "Function Blockの中で「ここで決める」をえらび、歩数を3にしてよぼう。",
      start: { x: 0, y: 0, direction: 0 },
      goal: { x: 3, y: 0 },
      walls: [],
      constraints: constraintsForFixedFunctionBlock(3),
    },
    {
      id: "fb-parameterized-blocks-3",
      number: 3,
      title: "よぶたびに歩数をかえよう",
      instructions: "Function Blockの中で「よぶときに決める」をえらび、同じブロックを2回よぼう。1回目は2歩、2回目は1歩にして3歩進もう。",
      start: { x: 0, y: 3, direction: 0 },
      goal: { x: 3, y: 3 },
      walls: [],
      obstacles: [{ x: 1, y: 2, type: "pond", assetId: "map-obstacle-pond" }],
      constraints: constraintsForCallParameterFunctionBlock(),
    },
  ],
});
