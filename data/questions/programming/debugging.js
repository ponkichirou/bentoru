import { createProgrammingSet } from "./shared.js";

export default createProgrammingSet({
  id: "fb-debugging",
  puzzles: [
    {
      id: "fb-debugging-1",
      number: 1,
      title: "まがるブロックをなおそう",
      instructions: "まがるブロックがまちがいみたい。いらないブロックをけしてみよう。",
      start: { x: 0, y: 1, direction: 0 },
      goal: { x: 2, y: 1 },
      walls: [],
      starterProgram: ["forward", "turnLeft", "forward"],
    },
    {
      id: "fb-debugging-2",
      number: 2,
      title: "右と左をなおそう",
      instructions: "かべの前で左にまがってしまうよ。まがる向きをなおそう。",
      start: { x: 0, y: 0, direction: 0 },
      goal: { x: 2, y: 2 },
      walls: [],
      obstacles: [{ x: 1, y: 1, type: "building", assetId: "map-obstacle-building" }],
      starterProgram: ["forward", "forward", "turnLeft", "forward", "forward"],
    },
    {
      id: "fb-debugging-3",
      number: 3,
      title: "さいごまでたどりつこう",
      instructions: "プログラムの後半にまちがいがあるよ。なおしてゴールへ行こう。",
      start: { x: 0, y: 2, direction: 0 },
      goal: { x: 2, y: 0 },
      walls: [],
      obstacles: [{ x: 1, y: 1, type: "pond", assetId: "map-obstacle-pond" }],
      starterProgram: ["forward", "forward", "turnRight", "forward", "forward"],
    },
  ],
});
