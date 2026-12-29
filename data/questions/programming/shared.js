import { getVisualAsset } from "../../assets.js";

export const BASIC_MOVEMENT_COMMANDS = [
  { id: "forward", kind: "moveForward", label: "前へ進む", icon: "↑" },
  { id: "turnLeft", kind: "turnLeft", label: "左に曲がる", icon: "↶" },
  { id: "turnRight", kind: "turnRight", label: "右に曲がる", icon: "↷" },
];

export const REPEAT_BLOCK_TEMPLATE = Object.freeze({
  id: "repeat-block",
  kind: "repeat",
  isRepeatTemplate: true,
  body: [],
  label: "くり返しブロック",
  icon: "↻",
});

export const CONDITIONAL_BLOCK_TEMPLATE = Object.freeze({
  id: "conditional-block",
  kind: "conditional",
  isConditionalTemplate: true,
  label: "もし〜なら、そうでなければ",
  icon: "🔀",
});

export const REPEAT_UNTIL_BLOCK_TEMPLATE = Object.freeze({
  id: "repeat-until-block",
  kind: "repeatUntil",
  isRepeatUntilTemplate: true,
  label: "条件までくり返す",
  icon: "🔁",
});

export const MAP_VISUAL_ASSETS = Object.freeze({
  character: "map-character",
  directionArrow: "map-direction-arrow",
  goal: "map-goal",
  wall: "map-wall-edge",
  obstacles: Object.freeze({
    pond: "map-obstacle-pond",
    building: "map-obstacle-building",
  }),
  collectibles: Object.freeze({
    star: "map-collectible-star",
  }),
  doors: Object.freeze({
    closed: "map-door-closed",
    open: "map-door-open",
  }),
  companion: "map-companion",
  eventTrigger: "map-event-trigger",
});

const COLLISION_CATEGORIES = new Set(["solid", "water"]);

function attachCollisionCategory(object, assetId, setId, puzzleId) {
  const asset = getVisualAsset(assetId);
  const collisionCategory = object.collisionCategory || asset?.collisionCategory;
  if (!COLLISION_CATEGORIES.has(collisionCategory)) {
    throw new Error(
      `Invalid collision category for ${setId}/${puzzleId}: ${assetId}`,
    );
  }
  return object.collisionCategory === collisionCategory
    ? object
    : { ...object, collisionCategory };
}

function addPuzzleCollisionCategories(puzzleSetId, puzzles) {
  return puzzles.map((puzzle) => ({
    ...puzzle,
    walls: Array.isArray(puzzle.walls)
      ? puzzle.walls.map((wall) => (
        attachCollisionCategory(wall, wall.assetId, puzzleSetId, puzzle.id)
      ))
      : puzzle.walls,
    doors: Array.isArray(puzzle.doors)
      ? puzzle.doors.map((door) => (
        attachCollisionCategory(door, door.closedAssetId, puzzleSetId, puzzle.id)
      ))
      : puzzle.doors,
    obstacles: Array.isArray(puzzle.obstacles)
      ? puzzle.obstacles.map((obstacle) => (
        attachCollisionCategory(obstacle, obstacle.assetId, puzzleSetId, puzzle.id)
      ))
      : puzzle.obstacles,
  }));
}

function validateStarPlacement(setId, puzzles) {
  puzzles.forEach((puzzle) => {
    (puzzle.collectibles || []).forEach((collectible) => {
      if (collectible.type !== "star") {
        return;
      }
      if (!puzzle.start || !puzzle.goal) {
        throw new Error(`Star placement requires start and goal cells in ${puzzle.id}.`);
      }
      const overlaps = (point) => (
        point.x === collectible.x && point.y === collectible.y
      );
      if (overlaps(puzzle.start) || overlaps(puzzle.goal)) {
        throw new Error(
          `Star ${collectible.id} must not share the start or goal cell in ${setId}/${puzzle.id}.`,
        );
      }
    });
  });
}

function validateProgrammingPuzzleIdentifiers(setId, puzzles) {
  if (puzzles.length === 0) {
    throw new Error(`Programming puzzle set must not be empty: ${setId}`);
  }

  const puzzleIds = new Set();
  const puzzleNumbers = new Set();
  puzzles.forEach((puzzle) => {
    if (
      puzzle === null
      || typeof puzzle !== "object"
      || Array.isArray(puzzle)
      || typeof puzzle.id !== "string"
      || puzzle.id.trim().length === 0
      || !Number.isInteger(puzzle.number)
      || puzzle.number < 1
      || puzzleIds.has(puzzle.id)
      || puzzleNumbers.has(puzzle.number)
    ) {
      throw new Error(`Invalid programming puzzle ID/number in set: ${setId}`);
    }

    puzzleIds.add(puzzle.id);
    puzzleNumbers.add(puzzle.number);
  });
}

export function createProgrammingSet({
  id,
  puzzles,
  commands = [],
  gridSize = 4,
  maxBlocks = 8,
  maxSteps = 32,
  blockTypes = [],
  visualAssets = {},
  ...options
}) {
  if (!Array.isArray(blockTypes) || blockTypes.some((type) => typeof type !== "string")) {
    throw new Error(`Invalid programming block types for: ${id}`);
  }
  if (!Array.isArray(puzzles)) {
    throw new Error(`Invalid programming puzzles for: ${id}`);
  }
  if (typeof id !== "string" || id.trim().length === 0) {
    throw new Error("Programming puzzle set ID is required.");
  }
  validateProgrammingPuzzleIdentifiers(id, puzzles);
  validateStarPlacement(id, puzzles);
  const puzzlesWithCollisionCategories = addPuzzleCollisionCategories(id, puzzles);

  return {
    id,
    gridSize,
    maxBlocks,
    maxSteps,
    blockTypes: [...blockTypes],
    commands: [
      ...BASIC_MOVEMENT_COMMANDS,
      ...commands,
      ...(blockTypes.includes("repeat") ? [REPEAT_BLOCK_TEMPLATE] : []),
      ...(blockTypes.includes("conditional") ? [CONDITIONAL_BLOCK_TEMPLATE] : []),
      ...(blockTypes.includes("repeatUntil") ? [REPEAT_UNTIL_BLOCK_TEMPLATE] : []),
    ],
    visualAssets: {
      ...MAP_VISUAL_ASSETS,
      ...visualAssets,
      obstacles: {
        ...MAP_VISUAL_ASSETS.obstacles,
        ...(visualAssets.obstacles || {}),
      },
      collectibles: {
        ...MAP_VISUAL_ASSETS.collectibles,
        ...(visualAssets.collectibles || {}),
      },
      doors: {
        ...MAP_VISUAL_ASSETS.doors,
        ...(visualAssets.doors || {}),
      },
    },
    puzzles: puzzlesWithCollisionCategories,
    ...options,
  };
}
