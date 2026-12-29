function createVisualAsset(id, fileName, label, role, type, collisionCategory = null) {
  const asset = {
    id,
    src: new URL(`../assets/icons/${fileName}`, import.meta.url).href,
    label,
    role,
    type,
  };
  if (collisionCategory !== null) {
    asset.collisionCategory = collisionCategory;
  }
  return Object.freeze(asset);
}

export const VISUAL_ASSETS = Object.freeze({
  "map-character": createVisualAsset("map-character", "map-character.svg", "キャラクター", "map-entity", "character"),
  "map-goal": createVisualAsset("map-goal", "map-goal.svg", "ゴール", "map-entity", "goal"),
  "map-direction-arrow": createVisualAsset("map-direction-arrow", "map-direction-arrow.svg", "向き矢印", "map-indicator", "direction-arrow"),
  "map-wall-edge": createVisualAsset("map-wall-edge", "map-wall-edge.svg", "壁（マスの間）", "edge-wall", "wall", "solid"),
  "map-obstacle-pond": createVisualAsset("map-obstacle-pond", "map-obstacle-pond.svg", "池", "cell-obstacle", "pond", "water"),
  "map-obstacle-building": createVisualAsset("map-obstacle-building", "map-obstacle-building.svg", "建物", "cell-obstacle", "building", "solid"),
  "map-collectible-star": createVisualAsset("map-collectible-star", "map-collectible-star.svg", "星", "collectible", "star"),
  "map-door-closed": createVisualAsset("map-door-closed", "map-door-closed.svg", "閉じたドア", "edge-door", "closed", "solid"),
  "map-door-open": createVisualAsset("map-door-open", "map-door-open.svg", "開いたドア", "edge-door", "open", "solid"),
  "map-companion": createVisualAsset("map-companion", "map-companion.svg", "仲間", "map-entity", "companion"),
  "map-event-trigger": createVisualAsset("map-event-trigger", "map-event-trigger.svg", "スイッチ", "event-trigger", "switch"),
  "map-marker-red": createVisualAsset("map-marker-red", "map-marker-red.svg", "赤マーク", "condition-marker", "red"),
  "map-marker-blue": createVisualAsset("map-marker-blue", "map-marker-blue.svg", "青マーク", "condition-marker", "blue"),
  "map-marker-yellow": createVisualAsset("map-marker-yellow", "map-marker-yellow.svg", "黄マーク", "condition-marker", "yellow"),
  "profile-avatar-boy-cap": createVisualAsset("profile-avatar-boy-cap", "profile-avatar-boy-cap.svg", "キャップの男の子", "profile-avatar", "boy-cap"),
  "profile-avatar-girl-ribbon": createVisualAsset("profile-avatar-girl-ribbon", "profile-avatar-girl-ribbon.svg", "リボンの女の子", "profile-avatar", "girl-ribbon"),
  "profile-avatar-neutral": createVisualAsset("profile-avatar-neutral", "profile-avatar-neutral.svg", "プロフィール", "profile-avatar", "neutral"),
});

export function getVisualAsset(assetId) {
  return VISUAL_ASSETS[assetId] || null;
}
