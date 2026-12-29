import { createProgrammingSet } from "./shared.js";

const eventCommands = [
  {
    id: "on-start-move",
    kind: "eventHandler",
    eventType: "start",
    body: ["forward", "forward"],
    label: "はじめたとき：前へ2歩",
    icon: "▶",
  },
  {
    id: "on-star-turn",
    kind: "eventHandler",
    eventType: "collect",
    eventId: "star-1",
    body: ["turnRight"],
    label: "星をひろったとき：右へ",
    icon: "★",
  },
  {
    id: "on-switch-turn",
    kind: "eventHandler",
    eventType: "touch",
    eventId: "switch-1",
    body: ["turnRight"],
    label: "スイッチにふれたとき：右へ",
    icon: "☝",
  },
  { id: "collect-star", kind: "collect", label: "星をひろう", icon: "★" },
];

export default createProgrammingSet({
  id: "fb-event-triggers",
  commands: eventCommands,
  puzzles: [
    {
      id: "fb-event-triggers-1",
      number: 1,
      title: "スタートしたら動こう",
      instructions: "「はじめたとき」のイベントブロックで、キャラクターを動かそう。",
      start: { x: 0, y: 1, direction: 0 },
      goal: { x: 2, y: 1 },
      walls: [],
      constraints: {
        allowedCommandKinds: ["eventHandler"],
        requiredCommandKinds: ["eventHandler"],
        maxTopLevelBlocks: 1,
        hint: "イベントブロックをならべると、そのきっかけで動くよ。",
      },
    },
    {
      id: "fb-event-triggers-2",
      number: 2,
      title: "星をひろったら曲がろう",
      instructions: "星をひろったときに右へ曲がるイベントを作ろう。",
      start: { x: 0, y: 0, direction: 0 },
      goal: { x: 1, y: 2 },
      walls: [],
      variables: { stars: { label: "星", initialValue: 0, unit: "こ" } },
      collectibles: [
        { id: "star-1", type: "star", x: 1, y: 0, assetId: "map-collectible-star", variableId: "stars" },
      ],
      constraints: {
        allowedCommandKinds: ["eventHandler", "moveForward", "collect"],
        requiredCommandKinds: ["eventHandler", "collect"],
        minCommandCounts: { collect: 1 },
        maxTopLevelBlocks: 5,
        hint: "「星をひろったとき」のイベントで向きをかえよう。",
      },
    },
    {
      id: "fb-event-triggers-3",
      number: 3,
      title: "スイッチにふれたら動こう",
      instructions: "スイッチにふれたとき、右へ曲がるイベントを作ろう。",
      start: { x: 0, y: 0, direction: 0 },
      goal: { x: 1, y: 2 },
      walls: [],
      eventTriggers: [
        {
          id: "switch-1",
          type: "touch",
          x: 1,
          y: 0,
          assetId: "map-event-trigger",
        },
      ],
      constraints: {
        allowedCommandKinds: ["eventHandler", "moveForward"],
        requiredCommandKinds: ["eventHandler"],
        maxTopLevelBlocks: 4,
        hint: "イベントブロックを先にならべて、スイッチにふれよう。",
      },
    },
  ],
});
