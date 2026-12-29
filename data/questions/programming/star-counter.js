import { createProgrammingSet } from "./shared.js";

const starCommands = [
  { id: "collect-star", kind: "collect", label: "星をひろう", icon: "★" },
];

function starCountConstraints(count, maxTopLevelBlocks) {
  return {
    allowedCommandKinds: ["collect", "repeat", "moveForward", "turnLeft", "turnRight"],
    requiredCommandKinds: ["collect"],
    minCommandCounts: { collect: count },
    maxTopLevelBlocks,
    hint: `${count}この星をひろって、カウンターをふやそう。`,
  };
}

export default createProgrammingSet({
  id: "fb-star-counter",
  blockTypes: ["repeat"],
  commands: starCommands,
  puzzles: [
    {
      id: "fb-star-counter-1",
      number: 1,
      title: "星を2こ数えよう",
      instructions: "道の途中にある星を2こひろってから、ゴールへ行こう。",
      start: { x: 0, y: 1, direction: 0 },
      goal: { x: 3, y: 1 },
      walls: [],
      variables: { stars: { label: "星", initialValue: 0, unit: "こ" } },
      collectibles: [
        { id: "star-1", type: "star", x: 1, y: 1, assetId: "map-collectible-star", variableId: "stars" },
        { id: "star-2", type: "star", x: 2, y: 1, assetId: "map-collectible-star", variableId: "stars" },
      ],
      constraints: starCountConstraints(2, 5),
    },
    {
      id: "fb-star-counter-2",
      number: 2,
      title: "星を3こ集めよう",
      instructions: "道にある星をひろって、数をたしかめよう。",
      start: { x: 0, y: 0, direction: 0 },
      goal: { x: 2, y: 2 },
      walls: [],
      obstacles: [{ x: 1, y: 1, type: "building", assetId: "map-obstacle-building" }],
      variables: { stars: { label: "星", initialValue: 0, unit: "こ" } },
      collectibles: [
        { id: "star-1", type: "star", x: 1, y: 0, assetId: "map-collectible-star", variableId: "stars" },
        { id: "star-2", type: "star", x: 2, y: 0, assetId: "map-collectible-star", variableId: "stars" },
        { id: "star-3", type: "star", x: 2, y: 1, assetId: "map-collectible-star", variableId: "stars" },
      ],
      constraints: starCountConstraints(3, 7),
    },
    {
      id: "fb-star-counter-3",
      number: 3,
      title: "星を全部ひろってゴール",
      instructions: "道にある2この星をひろって、ゴールへ行こう。",
      start: { x: 0, y: 3, direction: 0 },
      goal: { x: 3, y: 1 },
      walls: [],
      obstacles: [{ x: 1, y: 2, type: "pond", assetId: "map-obstacle-pond" }],
      variables: { stars: { label: "星", initialValue: 0, unit: "こ" } },
      collectibles: [
        { id: "star-1", type: "star", x: 1, y: 3, assetId: "map-collectible-star", variableId: "stars" },
        { id: "star-2", type: "star", x: 2, y: 3, assetId: "map-collectible-star", variableId: "stars" },
      ],
      constraints: starCountConstraints(2, 7),
    },
  ],
});
