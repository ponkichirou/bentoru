import { createProgrammingSet } from "./shared.js";

const nestedConstraints = {
  allowNestedRepeats: true,
  repeatCountRange: { min: 1, max: 5 },
  allowedCommandKinds: ["repeat", "moveForward", "turnRight"],
  requiredCommandKinds: ["repeat"],
  minCommandCounts: { repeat: 3 },
  minRepeatCount: 2,
  maxTopLevelBlocks: 1,
  hint: "くり返しの中にも、くり返しブロックを入れてみよう。",
};

export default createProgrammingSet({
  id: "fb-nested-loops",
  blockTypes: ["repeat"],
  puzzles: [
    {
      id: "fb-nested-loops-1",
      number: 1,
      title: "2歩ずつ、2列すすもう",
      instructions: "くり返しブロックの中に、もう1つくり返しブロックを入れてみよう。",
      start: { x: 0, y: 0, direction: 0 },
      goal: { x: 2, y: 2 },
      walls: [],
      constraints: nestedConstraints,
    },
    {
      id: "fb-nested-loops-2",
      number: 2,
      title: "池をよけて2列すすもう",
      instructions: "入れ子のくり返しで、池をさけて2列すすもう。",
      start: { x: 0, y: 1, direction: 0 },
      goal: { x: 2, y: 3 },
      walls: [],
      obstacles: [{ x: 1, y: 2, type: "pond", assetId: "map-obstacle-pond" }],
      constraints: {
        ...nestedConstraints,
        allowedCommandKinds: ["repeat", "moveForward", "turnRight"],
        maxTopLevelBlocks: 1,
      },
    },
    {
      id: "fb-nested-loops-3",
      number: 3,
      title: "壁をよけて道をつくろう",
      instructions: "スタートの下に壁があるよ。入れ子のくり返しで道をつくろう。",
      start: { x: 0, y: 0, direction: 0 },
      goal: { x: 2, y: 2 },
      walls: [{ x: 0, y: 0, direction: "south", assetId: "map-wall-edge" }],
      obstacles: [{ x: 1, y: 1, type: "building", assetId: "map-obstacle-building" }],
      constraints: nestedConstraints,
    },
  ],
});
