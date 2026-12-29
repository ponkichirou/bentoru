import { createProgrammingSet } from "./shared.js";

const challengeCommands = [
  { id: "collect-star", kind: "collect", label: "星をひろう", icon: "★" },
  {
    id: "milestone-20-if-two-stars-turn-right",
    kind: "conditional",
    condition: { type: "variableAtLeast", variableId: "stars", value: 2 },
    branches: { then: ["turnRight"], else: ["turnLeft"] },
    label: "星が2こ以上なら右、ちがったら左",
    icon: "🔢",
  },
  {
    id: "milestone-20-if-two-stars-turn-left",
    kind: "conditional",
    condition: { type: "variableAtLeast", variableId: "stars", value: 2 },
    branches: { then: ["turnLeft"], else: ["turnRight"] },
    label: "星が2こ以上なら左、ちがったら右",
    icon: "🔢",
  },
  {
    id: "milestone-20-if-three-stars-turn-right",
    kind: "conditional",
    condition: { type: "variableAtLeast", variableId: "stars", value: 3 },
    branches: { then: ["turnRight"], else: ["turnLeft"] },
    label: "星が3こ以上なら右、ちがったら左",
    icon: "🔢",
  },
  {
    id: "milestone-20-if-two-stars-open-door",
    kind: "conditional",
    condition: { type: "variableAtLeast", variableId: "stars", value: 2 },
    branches: { then: ["milestone-20-open-finish-door"], else: [] },
    label: "星が2こならドアを開ける",
    icon: "🔢",
  },
  {
    id: "milestone-20-if-three-stars-open-door",
    kind: "conditional",
    condition: { type: "variableAtLeast", variableId: "stars", value: 3 },
    branches: { then: ["milestone-20-open-finish-door"], else: [] },
    label: "星が3こならドアを開ける",
    icon: "🔢",
  },
  {
    id: "milestone-20-if-one-star-open-door",
    kind: "conditional",
    condition: { type: "variableAtLeast", variableId: "stars", value: 1 },
    branches: { then: ["milestone-20-open-finish-door"], else: [] },
    label: "星が1こならドアを開ける",
    icon: "🔢",
  },
  {
    id: "milestone-20-call-line-walker",
    kind: "call",
    blockId: "milestone-20-line-walker",
    parameterSpec: {
      id: "steps",
      label: "歩数",
      min: 1,
      max: 4,
      defaultValue: 3,
      unit: "歩",
      repeatBody: true,
    },
    label: "ラインウォーカーに歩数をわたす",
    icon: "◆",
  },
  {
    id: "milestone-20-send-open-finish",
    kind: "sendMessage",
    messageId: "milestone-open-finish",
    messageLabel: "ゴールのドアを開けて",
    label: "仲間にドアを開ける合図を送る",
    icon: "✉",
  },
  {
    id: "milestone-20-friend-open-finish",
    kind: "eventHandler",
    eventType: "message",
    eventId: "milestone-open-finish",
    actorId: "companion",
    body: ["forward", "milestone-20-open-finish-door"],
    label: "仲間が合図を受け取ったら",
    icon: "📨",
  },
  {
    id: "milestone-20-switch-send-finish",
    kind: "eventHandler",
    eventType: "touch",
    eventId: "milestone-finish-switch",
    body: ["milestone-20-send-open-finish"],
    label: "スイッチにふれたら仲間に合図",
    icon: "☝",
  },
  {
    id: "milestone-20-open-finish-door",
    kind: "openDoor",
    doorId: "finish-door",
    label: "ゴールのドアを開ける",
    icon: "🔓",
  },
  {
    id: "milestone-20-repeat-until-goal",
    kind: "repeatUntil",
    condition: { type: "atGoal" },
    body: ["forward"],
    maxIterations: 4,
    label: "ゴールまで前へくり返す",
    icon: "🔁",
  },
  {
    id: "milestone-20-wait",
    kind: "wait",
    durationMs: 400,
    label: "0.4秒まつ",
    icon: "⏱",
  },
];

const functionBlocks = [
  {
    id: "milestone-20-line-walker",
    name: "ラインウォーカー",
    body: ["forward"],
  },
];

function getCellAhead(start) {
  const directions = [
    { x: 1, y: 0 },
    { x: 0, y: 1 },
    { x: -1, y: 0 },
    { x: 0, y: -1 },
  ];
  const vector = directions[start.direction];
  if (!vector) {
    throw new Error("Milestone puzzle has an invalid starting direction.");
  }
  return { x: start.x + vector.x, y: start.y + vector.y };
}

function nestedRepeatPuzzle(number, start, goal, turnCommand, walls = [], obstacles = []) {
  const allowedCommandIds = ["collect-star", "repeat-block", "forward", turnCommand];
  const firstStep = getCellAhead(start);
  return {
    id: `programming-milestone-20-nested-${number}`,
    number,
    samplingGroup: "nested-repeat",
    title: "入れ子のくり返しコース",
    instructions: "くり返しの中にもうひとつくり返しを入れ、道を作ろう。",
    start,
    goal,
    walls,
    obstacles,
    variables: { stars: { label: "星", initialValue: 0, unit: "こ" } },
    collectibles: [
      { id: "star-1", type: "star", ...firstStep, assetId: "map-collectible-star", variableId: "stars" },
    ],
    constraints: {
      allowNestedRepeats: true,
      allowedCommandKinds: ["collect", "repeat", "moveForward", "turnRight", "turnLeft"],
      allowedCommandIds,
      requiredCommandKinds: ["collect", "repeat"],
      minCommandCounts: { collect: 1, repeat: 3 },
      minRepeatCount: 2,
      maxTopLevelBlocks: 2,
      hint: "星をひろって、くり返しの中にくり返しを入れよう。",
    },
  };
}

function parameterizedRoutePuzzle(number, start, goal, steps) {
  const firstStep = getCellAhead(start);
  return {
    id: `programming-milestone-20-parameter-${number}`,
    number,
    samplingGroup: "parameterized-block",
    title: "歩数をわたして進もう",
    instructions: `星まで1歩をわたしてひろったら、のこり${steps - 1}歩をわたそう。`,
    start,
    goal,
    walls: [],
    variables: { stars: { label: "星", initialValue: 0, unit: "こ" } },
    collectibles: [
      { id: "star-1", type: "star", ...firstStep, assetId: "map-collectible-star", variableId: "stars" },
    ],
    constraints: {
      allowNestedRepeats: false,
      allowedCommandKinds: ["collect", "call"],
      allowedCommandIds: ["collect-star", "milestone-20-call-line-walker"],
      requiredCommandKinds: ["collect", "call"],
      minCommandCounts: { collect: 1, call: 1 },
      requiredFunctionBlockIds: ["milestone-20-line-walker"],
      maxTopLevelBlocks: 3,
      hint: "星まで1歩をわたしてひろい、のこりの歩数もFunction Blockにわたそう。",
    },
  };
}

function counterRoutePuzzle(number, start, goal, collectibles, conditionalId, minimumStars, maxTopLevelBlocks) {
  return {
    id: `programming-milestone-20-counter-${number}`,
    number,
    samplingGroup: "counter-condition",
    title: "星の数で道をえらぼう",
    instructions: `星を${minimumStars}こ集めて、数の条件をたしかめよう。`,
    start,
    goal,
    walls: [],
    obstacles: number === 9 ? [{ x: 1, y: 1, type: "pond", assetId: "map-obstacle-pond" }] : [],
    variables: { stars: { label: "星", initialValue: 0, unit: "こ" } },
    collectibles: collectibles.map((item, index) => ({
      id: `star-${index + 1}`,
      type: "star",
      ...item,
      assetId: "map-collectible-star",
      variableId: "stars",
    })),
    constraints: {
      allowNestedRepeats: false,
      allowedCommandKinds: ["collect", "moveForward", "turnLeft", "turnRight", "conditional", "repeat"],
      allowedCommandIds: [
        "collect-star",
        "forward",
        "turnLeft",
        "repeat-block",
        conditionalId,
      ],
      requiredCommandKinds: ["collect", "conditional", "repeat"],
      minCommandCounts: { collect: minimumStars },
      minRepeatCount: 2,
      maxTopLevelBlocks,
      hint: "カウンターの数を見て、条件の道を進もう。",
    },
  };
}

function createFinishDoor(y) {
  return {
    id: "finish-door",
    x: 2,
    y,
    direction: "east",
    closedAssetId: "map-door-closed",
    openAssetId: "map-door-open",
  };
}

function messageDoorPuzzle(number, y, companionStart, touchSwitch = false) {
  const switchId = "milestone-finish-switch";
  const commandIds = [
    "milestone-20-friend-open-finish",
    "milestone-20-send-open-finish",
    "repeat-block",
    "forward",
  ];
  const requiredKinds = ["eventHandler", "sendMessage", "repeat"];
  const eventTriggers = [];
  let maxTopLevelBlocks = 3;
  if (touchSwitch) {
    commandIds.splice(1, 1, "milestone-20-switch-send-finish");
    eventTriggers.push({
      id: switchId,
      type: "touch",
      x: 1,
      y,
      assetId: "map-event-trigger",
    });
    maxTopLevelBlocks = 3;
  }

  return {
    id: `programming-milestone-20-message-${number}`,
    number,
    samplingGroup: "events-messages",
    title: touchSwitch ? "スイッチから合図を送ろう" : "仲間にドアを開けてもらおう",
    instructions: touchSwitch
      ? "スイッチにふれたら、仲間にドアを開けてもらおう。"
      : "仲間に合図を送り、くり返しでゴールまで進もう。",
    start: { x: 0, y, direction: 0 },
    goal: { x: 3, y },
    companion: { id: "companion", start: companionStart },
    doors: [createFinishDoor(y)],
    walls: [],
    eventTriggers,
    constraints: {
      allowNestedRepeats: false,
      allowedCommandKinds: ["eventHandler", "sendMessage", "repeat", "moveForward"],
      allowedCommandIds: commandIds,
      requiredCommandKinds: requiredKinds,
      minCommandCounts: { sendMessage: 1, openDoor: 1 },
      minRepeatCount: 3,
      maxTopLevelBlocks,
      hint: "イベントやメッセージで仲間と協力しよう。",
    },
  };
}

function timedGameRulePuzzle(number, y, starCount, useMessage = false) {
  const hasStars = starCount > 0;
  const collectibles = Array.from({ length: starCount }, (_, index) => ({
    id: `star-${index + 1}`,
    type: "star",
    x: index + 1,
    y,
    assetId: "map-collectible-star",
    variableId: "stars",
  }));
  const commandIds = [
    "milestone-20-wait",
    "milestone-20-repeat-until-goal",
    "forward",
  ];
  const requiredCommandKinds = ["wait", "repeatUntil"];
  const minCommandCounts = {};
  const commands = [];
  let doors = [];
  let companion = null;
  if (useMessage) {
    commandIds.push("milestone-20-friend-open-finish", "milestone-20-send-open-finish");
    requiredCommandKinds.push("eventHandler", "sendMessage");
    minCommandCounts.openDoor = 1;
    doors = [createFinishDoor(y)];
    companion = { id: "companion", start: { x: 3, y: 3, direction: 3 } };
  } else if (hasStars) {
    commandIds.push("collect-star", "milestone-20-if-two-stars-open-door");
    requiredCommandKinds.push("collect", "conditional");
    minCommandCounts.collect = starCount;
    minCommandCounts.openDoor = 1;
    doors = [createFinishDoor(y)];
  }

  return {
    id: `programming-milestone-20-timed-${number}`,
    number,
    samplingGroup: "timed-game-rules",
    title: useMessage ? "仲間を待ってゴールへ" : hasStars ? "星とドアのルールをためそう" : "タイマーのあとに進もう",
    instructions: useMessage
      ? "仲間に合図を送り、少しまってからゴールまでくり返そう。"
      : hasStars
        ? "星でドアを開け、待つ時間を入れてゴールまで進もう。"
        : "待つブロックのあと、ゴールまで動きをくり返そう。",
    start: { x: 0, y, direction: 0 },
    goal: { x: 3, y },
    companion,
    doors,
    walls: [],
    variables: hasStars ? { stars: { label: "星", initialValue: 0, unit: "こ" } } : undefined,
    collectibles,
    constraints: {
      allowNestedRepeats: false,
      allowedCommandKinds: ["collect", "conditional", "wait", "repeatUntil", "eventHandler", "sendMessage", "openDoor", "moveForward"],
      allowedCommandIds: commandIds,
      requiredCommandKinds: requiredCommandKinds.concat(hasStars || useMessage ? ["repeatUntil"] : []),
      minCommandCounts,
      maxTopLevelBlocks: useMessage ? 4 : hasStars ? 7 : 2,
      hint: "ゲームのルールをためして、正しい順番を見つけよう。",
    },
  };
}

export default createProgrammingSet({
  id: "programming-milestone-20-pool",
  maxBlocks: 8,
  maxSteps: 48,
  blockTypes: ["repeat"],
  commands: challengeCommands,
  functionBlocks,
  puzzles: [
    nestedRepeatPuzzle(1, { x: 0, y: 0, direction: 0 }, { x: 2, y: 2 }, "turnRight"),
    nestedRepeatPuzzle(
      2,
      { x: 0, y: 1, direction: 0 },
      { x: 2, y: 3 },
      "turnRight",
      [],
      [{ x: 1, y: 2, type: "pond", assetId: "map-obstacle-pond" }],
    ),
    nestedRepeatPuzzle(
      3,
      { x: 0, y: 0, direction: 0 },
      { x: 2, y: 2 },
      "turnRight",
      [{ x: 0, y: 0, direction: "south", assetId: "map-wall-edge" }],
      [{ x: 1, y: 1, type: "building", assetId: "map-obstacle-building" }],
    ),
    nestedRepeatPuzzle(4, { x: 3, y: 0, direction: 2 }, { x: 1, y: 2 }, "turnLeft"),
    parameterizedRoutePuzzle(5, { x: 0, y: 0, direction: 0 }, { x: 3, y: 0 }, 3),
    parameterizedRoutePuzzle(6, { x: 1, y: 0, direction: 1 }, { x: 1, y: 3 }, 3),
    parameterizedRoutePuzzle(7, { x: 3, y: 3, direction: 2 }, { x: 0, y: 3 }, 3),
    parameterizedRoutePuzzle(8, { x: 2, y: 3, direction: 3 }, { x: 2, y: 0 }, 3),
    counterRoutePuzzle(
      9,
      { x: 0, y: 0, direction: 0 },
      { x: 2, y: 2 },
      [{ x: 1, y: 0 }, { x: 2, y: 0 }],
      "milestone-20-if-two-stars-turn-right",
      2,
      6,
    ),
    counterRoutePuzzle(
      10,
      { x: 0, y: 0, direction: 0 },
      { x: 2, y: 2 },
      [{ x: 1, y: 0 }, { x: 2, y: 0 }, { x: 3, y: 0 }],
      "milestone-20-if-three-stars-turn-right",
      3,
      7,
    ),
    counterRoutePuzzle(
      11,
      { x: 0, y: 0, direction: 0 },
      { x: 2, y: 2 },
      [{ x: 1, y: 0 }],
      "milestone-20-if-two-stars-turn-left",
      1,
      6,
    ),
    counterRoutePuzzle(
      12,
      { x: 0, y: 2, direction: 0 },
      { x: 2, y: 0 },
      [{ x: 1, y: 2 }, { x: 2, y: 2 }],
      "milestone-20-if-two-stars-turn-left",
      2,
      6,
    ),
    messageDoorPuzzle(13, 0, { x: 3, y: 3, direction: 3 }),
    messageDoorPuzzle(14, 1, { x: 3, y: 3, direction: 3 }),
    messageDoorPuzzle(15, 2, { x: 3, y: 3, direction: 3 }),
    messageDoorPuzzle(16, 3, { x: 3, y: 2, direction: 3 }, true),
    timedGameRulePuzzle(17, 0, 0),
    timedGameRulePuzzle(18, 1, 0),
    timedGameRulePuzzle(19, 2, 2),
    timedGameRulePuzzle(20, 3, 0, true),
  ],
});
