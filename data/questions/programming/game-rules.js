import { createProgrammingSet } from "./shared.js";

const gameCommands = [
  { id: "collect-star", kind: "collect", label: "星をひろう", icon: "★" },
  {
    id: "open-game-door",
    kind: "openDoor",
    doorId: "game-door",
    label: "ドアを開ける",
    icon: "🔓",
  },
  {
    id: "if-two-stars-open-door",
    kind: "conditional",
    condition: { type: "variableAtLeast", variableId: "stars", value: 2 },
    branches: { then: ["open-game-door"], else: [] },
    label: "星が2こ以上ならドアを開ける",
    icon: "🔢",
  },
  {
    id: "if-one-star-open-door",
    kind: "conditional",
    condition: { type: "variableAtLeast", variableId: "stars", value: 1 },
    branches: { then: ["open-game-door"], else: [] },
    label: "星が1こ以上ならドアを開ける",
    icon: "🔢",
  },
];

function createGameRuleConstraints(minimumStars, maxTopLevelBlocks) {
  return {
    allowedCommandKinds: ["collect", "conditional", "repeat", "moveForward"],
    requiredCommandKinds: ["collect", "conditional"],
    minCommandCounts: { collect: minimumStars, openDoor: 1 },
    maxTopLevelBlocks,
    hint: `${minimumStars}この星を集めると、条件ブロックでドアを開けられるよ。`,
  };
}

function createDoor(y, x = 1) {
  return {
    id: "game-door",
    x,
    y,
    direction: "east",
    closedAssetId: "map-door-closed",
    openAssetId: "map-door-open",
  };
}

export default createProgrammingSet({
  id: "fb-game-rules",
  blockTypes: ["repeat"],
  commands: gameCommands,
  puzzles: [
    {
      id: "fb-game-rules-1",
      number: 1,
      title: "星2こでドアを開けよう",
      instructions: "星を2こ集めたら、条件ブロックでドアを開けよう。",
      start: { x: 0, y: 1, direction: 0 },
      goal: { x: 3, y: 1 },
      walls: [],
      doors: [createDoor(1, 2)],
      variables: { stars: { label: "得点", initialValue: 0, unit: "こ" } },
      collectibles: [
        { id: "star-1", type: "star", x: 1, y: 1, assetId: "map-collectible-star", variableId: "stars" },
        { id: "star-2", type: "star", x: 2, y: 1, assetId: "map-collectible-star", variableId: "stars" },
      ],
      constraints: createGameRuleConstraints(2, 6),
    },
    {
      id: "fb-game-rules-2",
      number: 2,
      title: "1こで開くドア",
      instructions: "今度は星を1こ集めれば、ドアが開くルールだよ。",
      start: { x: 0, y: 0, direction: 0 },
      goal: { x: 3, y: 0 },
      walls: [],
      doors: [createDoor(0)],
      variables: { stars: { label: "得点", initialValue: 0, unit: "こ" } },
      collectibles: [
        { id: "star-1", type: "star", x: 1, y: 0, assetId: "map-collectible-star", variableId: "stars" },
      ],
      constraints: {
        ...createGameRuleConstraints(1, 4),
        hint: "星を1こ集めると、条件ブロックでドアを開けられるよ。",
      },
    },
    {
      id: "fb-game-rules-3",
      number: 3,
      title: "ルールをテストしてなおそう",
      instructions: "ためしのプログラムはドアで止まるよ。星を集めてルールをなおそう。",
      start: { x: 0, y: 0, direction: 0 },
      goal: { x: 3, y: 0 },
      walls: [],
      doors: [createDoor(0, 2)],
      variables: { stars: { label: "得点", initialValue: 0, unit: "こ" } },
      collectibles: [
        { id: "star-1", type: "star", x: 1, y: 0, assetId: "map-collectible-star", variableId: "stars" },
        { id: "star-2", type: "star", x: 2, y: 0, assetId: "map-collectible-star", variableId: "stars" },
      ],
      starterProgram: ["forward", "forward", "forward"],
      constraints: createGameRuleConstraints(2, 6),
    },
  ],
});
