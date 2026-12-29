import { createProgrammingSet } from "./shared.js";

const waitCommands = [
  {
    id: "wait-400",
    kind: "wait",
    durationMs: 400,
    label: "0.4秒まつ",
    icon: "⏱",
  },
  {
    id: "wait-800",
    kind: "wait",
    durationMs: 800,
    label: "0.8秒まつ",
    icon: "⏱",
  },
];

export default createProgrammingSet({
  id: "fb-timers",
  commands: waitCommands,
  puzzles: [
    {
      id: "fb-timers-1",
      number: 1,
      title: "まってから進もう",
      instructions: "タイマーブロックで少しまってから、ゴールへ行こう。",
      start: { x: 0, y: 1, direction: 0 },
      goal: { x: 1, y: 1 },
      walls: [],
      constraints: {
        allowedCommandKinds: ["wait", "moveForward"],
        requiredCommandKinds: ["wait"],
        maxTopLevelBlocks: 2,
        hint: "「0.4秒まつ」ブロックを入れてみよう。",
      },
    },
    {
      id: "fb-timers-2",
      number: 2,
      title: "途中でひと休み",
      instructions: "2歩すすむ途中でタイマーを使おう。",
      start: { x: 0, y: 0, direction: 0 },
      goal: { x: 2, y: 0 },
      walls: [],
      constraints: {
        allowedCommandKinds: ["wait", "moveForward"],
        requiredCommandKinds: ["wait"],
        minCommandCounts: { wait: 1 },
        maxTopLevelBlocks: 4,
        hint: "動きの間にタイマーをはさもう。",
      },
    },
    {
      id: "fb-timers-3",
      number: 3,
      title: "まってから曲がろう",
      instructions: "タイマーを2回つかって、曲がり道を進もう。",
      start: { x: 0, y: 0, direction: 0 },
      goal: { x: 2, y: 1 },
      walls: [],
      constraints: {
        allowedCommandKinds: ["wait", "moveForward", "turnRight"],
        requiredCommandKinds: ["wait"],
        minCommandCounts: { wait: 2 },
        maxTopLevelBlocks: 6,
        hint: "すすむ前と、曲がる前にまってみよう。",
      },
    },
  ],
});
