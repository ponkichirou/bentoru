import { createProgrammingSet } from "./shared.js";

const messageCommands = [
  {
    id: "send-open-bridge",
    kind: "sendMessage",
    messageId: "open-bridge",
    messageLabel: "橋を開けて",
    fromActorId: "player",
    toActorId: "companion",
    label: "主人公から仲間へ「橋を開けて」と送る",
    icon: "✉",
  },
  {
    id: "wait-for-bridge-reply",
    kind: "waitForMessage",
    messageId: "bridge-opened",
    messageLabel: "開いたよ",
    fromActorId: "companion",
    toActorId: "player",
    replyToMessageId: "open-bridge",
    requestMessageLabel: "橋を開けて",
    senderLabel: "仲間",
    label: "仲間から「開いたよ」を待つ",
    icon: "⌛",
  },
  {
    id: "send-bridge-opened",
    kind: "sendMessage",
    messageId: "bridge-opened",
    messageLabel: "開いたよ",
    fromActorId: "companion",
    toActorId: "player",
    replyToMessageId: "open-bridge",
    label: "仲間から主人公へ「開いたよ」と返す",
    icon: "↩",
  },
  {
    id: "open-bridge-door",
    kind: "openDoor",
    doorId: "bridge",
    label: "橋のドアを開ける",
    icon: "🔓",
  },
  {
    id: "on-switch-send-bridge",
    kind: "eventHandler",
    eventType: "touch",
    eventId: "bridge-switch",
    body: ["send-open-bridge"],
    label: "スイッチにふれたら仲間へ「橋を開けて」と送る",
    icon: "☝",
  },
];

const companionRules = [
  {
    id: "companion-open-bridge-on-message",
    eventType: "message",
    eventId: "open-bridge",
    triggerLabel: "主人公から「橋を開けて」を受け取ったら",
    body: ["open-bridge-door", "send-bridge-opened"],
  },
];

function bridgeDoor(x, y) {
  return {
    id: "bridge",
    x,
    y,
    direction: "east",
    closedAssetId: "map-door-closed",
    openAssetId: "map-door-open",
  };
}

function friendStartsAt(x, y) {
  return {
    id: "companion",
    label: "仲間",
    start: { x, y, direction: 3 },
    rules: companionRules,
  };
}

export default createProgrammingSet({
  id: "fb-message-coordination",
  blockTypes: ["repeat"],
  commands: messageCommands,
  puzzles: [
    {
      id: "fb-message-coordination-1",
      number: 1,
      title: "仲間からの返事を待とう",
      instructions: "主人公のブロックをならべよう。「橋を開けて」と送り、仲間から「開いたよ」と返事をもらってから進もう。仲間のルールは最初から用意されているよ。",
      start: { x: 0, y: 1, direction: 0 },
      goal: { x: 3, y: 1 },
      companion: friendStartsAt(3, 3),
      doors: [bridgeDoor(1, 1)],
      walls: [],
      constraints: {
        allowedCommandKinds: ["sendMessage", "waitForMessage", "moveForward"],
        allowedCommandIds: ["send-open-bridge", "wait-for-bridge-reply", "forward"],
        requiredCommandKinds: ["sendMessage", "waitForMessage"],
        minCommandCounts: { moveForward: 3 },
        maxTopLevelBlocks: 5,
        hint: "主人公から仲間へ「橋を開けて」と送り、仲間から「開いたよ」と返事が届いてから3歩進もう。",
      },
    },
    {
      id: "fb-message-coordination-2",
      number: 2,
      title: "返事を待ってくり返そう",
      instructions: "主人公から仲間へ「橋を開けて」と送り、「開いたよ」の返事を待ってから、前へ進む動きを3回くり返そう。",
      start: { x: 0, y: 0, direction: 0 },
      goal: { x: 3, y: 0 },
      companion: friendStartsAt(3, 3),
      doors: [bridgeDoor(1, 0)],
      walls: [],
      constraints: {
        allowedCommandKinds: ["sendMessage", "waitForMessage", "repeat", "moveForward"],
        allowedCommandIds: [
          "send-open-bridge",
          "wait-for-bridge-reply",
          "repeat-block",
          "forward",
        ],
        requiredCommandKinds: ["sendMessage", "waitForMessage", "repeat"],
        repeatCountRange: { min: 2, max: 4 },
        minRepeatCount: 3,
        maxTopLevelBlocks: 3,
        hint: "返事を待つブロックのあとに、前へ進む動きを3回くり返そう。",
      },
    },
    {
      id: "fb-message-coordination-3",
      number: 3,
      title: "スイッチから返事を待とう",
      instructions: "最初にスイッチのイベントを置こう。主人公が前へ進んでスイッチにふれたら仲間へ合図が届くよ。「開いたよ」と返事を待ってから、残りの道をくり返そう。",
      start: { x: 0, y: 1, direction: 0 },
      goal: { x: 3, y: 1 },
      companion: friendStartsAt(3, 3),
      doors: [bridgeDoor(1, 1)],
      walls: [],
      eventTriggers: [
        {
          id: "bridge-switch",
          type: "touch",
          x: 1,
          y: 1,
          assetId: "map-event-trigger",
        },
      ],
      constraints: {
        allowedCommandKinds: ["eventHandler", "waitForMessage", "repeat", "moveForward"],
        allowedCommandIds: [
          "on-switch-send-bridge",
          "wait-for-bridge-reply",
          "repeat-block",
          "forward",
        ],
        requiredCommandKinds: ["eventHandler", "sendMessage", "waitForMessage", "repeat"],
        repeatCountRange: { min: 2, max: 4 },
        minRepeatCount: 2,
        maxTopLevelBlocks: 4,
        hint: "スイッチにふれたとき主人公から仲間へ合図が送られるよ。仲間から「開いたよ」と返事をもらってから、2回くり返そう。",
      },
    },
  ],
});
