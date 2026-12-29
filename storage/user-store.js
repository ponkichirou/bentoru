const STORAGE_KEY = "sansuu-learning-app-v1";
const CURRENT_SCHEMA_VERSION = 7;
const DEBUG_PROFILE_ID = "profile-debug";
const PROFILE_AVATAR_STYLES = new Set([
  "profile-avatar-boy-cap",
  "profile-avatar-girl-ribbon",
  "profile-avatar-neutral",
]);

function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function createInitialData() {
  return {
    version: CURRENT_SCHEMA_VERSION,
    profiles: [],
    selectedProfileId: null,
    progress: {},
  };
}

function hasValidEnvelope(data) {
  if (
    !isRecord(data)
    || !Array.isArray(data.profiles)
    || !isRecord(data.progress)
  ) {
    return false;
  }

  if (data.profiles.length === 0) {
    return data.selectedProfileId === null
      && Object.keys(data.progress).length === 0;
  }
  if (typeof data.selectedProfileId !== "string") {
    return false;
  }

  const profileIds = new Set();
  for (const profile of data.profiles) {
    if (
      !isRecord(profile)
      || typeof profile.id !== "string"
      || profile.id.length === 0
      || typeof profile.name !== "string"
      || profile.name.trim().length === 0
      || (profile.soundEnabled !== undefined && typeof profile.soundEnabled !== "boolean")
      || (profile.avatarStyle !== undefined && !PROFILE_AVATAR_STYLES.has(profile.avatarStyle))
      || (profile.isDebug !== undefined && typeof profile.isDebug !== "boolean")
      || profileIds.has(profile.id)
    ) {
      return false;
    }

    profileIds.add(profile.id);
  }

  return profileIds.has(data.selectedProfileId);
}

function migrateV1ToV2(data) {
  return {
    ...data,
    version: 2,
    profiles: data.profiles.map((profile) => ({
      ...profile,
      soundEnabled: typeof profile.soundEnabled === "boolean" ? profile.soundEnabled : true,
    })),
    progress: data.progress,
  };
}

function normalizeProfiles(data) {
  let changed = false;
  const profiles = data.profiles.map((profile) => {
    if (typeof profile.soundEnabled === "boolean") {
      return profile;
    }

    changed = true;
    return { ...profile, soundEnabled: true };
  });

  return {
    data: changed ? { ...data, profiles } : data,
    changed,
  };
}

function getDefaultAvatarStyle() {
  return "profile-avatar-neutral";
}

function migrateV2ToV3(data) {
  const normalized = normalizeProfiles(data);
  return {
    ...(normalized.changed ? normalized.data : data),
    version: 3,
    progress: data.progress,
  };
}

function migrateV3ToV4(data) {
  const normalized = normalizeProfiles(data);
  const normalizedData = normalized.changed ? normalized.data : data;
  return {
    ...normalizedData,
    version: 4,
    profiles: normalizedData.profiles.map((profile) => ({
      ...profile,
      avatarStyle: PROFILE_AVATAR_STYLES.has(profile.avatarStyle)
        ? profile.avatarStyle
        : getDefaultAvatarStyle(),
    })),
    progress: data.progress,
  };
}

function normalizeProfileProgressV5(data) {
  let changed = false;
  const progress = { ...data.progress };
  data.profiles.forEach((profile) => {
    const existing = isRecord(progress[profile.id]) ? progress[profile.id] : {};
    const viewedConceptIntros = Array.isArray(existing.viewedConceptIntros)
      ? existing.viewedConceptIntros.filter((id) => typeof id === "string")
      : [];
    const milestones = isRecord(existing.milestones) ? existing.milestones : {};
    if (
      !isRecord(progress[profile.id])
      || !Array.isArray(existing.viewedConceptIntros)
      || viewedConceptIntros.length !== existing.viewedConceptIntros.length
      || !isRecord(existing.milestones)
    ) {
      changed = true;
    }
    progress[profile.id] = {
      ...existing,
      viewedConceptIntros,
      milestones,
    };
  });

  return {
    data: changed ? { ...data, progress } : data,
    changed,
  };
}

function migrateV4ToV5(data) {
  const normalized = normalizeProfileProgressV5(data);
  return {
    ...normalized.data,
    version: 5,
  };
}

function normalizeProfilesV4(data) {
  const normalized = normalizeProfiles(data);
  const normalizedData = normalized.changed ? normalized.data : data;
  let changed = normalized.changed;
  const profiles = normalizedData.profiles.map((profile) => {
    if (PROFILE_AVATAR_STYLES.has(profile.avatarStyle)) {
      return profile;
    }

    changed = true;
    return { ...profile, avatarStyle: getDefaultAvatarStyle() };
  });

  return {
    data: changed ? { ...normalizedData, profiles } : data,
    changed,
  };
}

function normalizeProfilesV6(data) {
  const normalized = normalizeProfilesV4(data);
  const normalizedData = normalized.data;
  let changed = normalized.changed;
  const profiles = normalizedData.profiles.map((profile) => {
    const isDebug = profile.id === DEBUG_PROFILE_ID || profile.isDebug === true;
    if (profile.isDebug === isDebug) {
      return profile;
    }

    changed = true;
    return { ...profile, isDebug };
  });
  return {
    data: changed ? { ...normalizedData, profiles } : normalizedData,
    changed,
  };
}

function migrateV5ToV6(data) {
  const normalized = normalizeProfilesV6({ ...data, version: 6 });
  const normalizedProgress = normalizeProfileProgressV5(normalized.data);
  return {
    ...normalizedProgress.data,
    version: 6,
  };
}

function migrateV6ToV7(data) {
  const normalized = normalizeProfilesV6(data);
  const normalizedProgress = normalizeProfileProgressV5(normalized.data);
  return {
    ...normalizedProgress.data,
    version: 7,
  };
}

export function copyUserData(data) {
  return JSON.parse(JSON.stringify(data));
}

export function createUserStore(storageProvider = () => window.localStorage) {
  let writesAllowed = true;
  let storageWarning = "";

  function getStorage() {
    try {
      return storageProvider();
    } catch (error) {
      writesAllowed = false;
      storageWarning = "このブラウザーでは保存機能を使えないため、今回の変更は保存されません。";
      return null;
    }
  }

  function read() {
    const storage = getStorage();
    if (!storage) {
      return {
        data: createInitialData(),
        needsInitialSave: false,
        warning: storageWarning,
      };
    }

    let serialized;
    try {
      serialized = storage.getItem(STORAGE_KEY);
    } catch (error) {
      writesAllowed = false;
      storageWarning = "このブラウザーでは保存機能を使えないため、今回の変更は保存されません。";
      return {
        data: createInitialData(),
        needsInitialSave: false,
        warning: storageWarning,
      };
    }

    if (serialized === null) {
      return {
        data: createInitialData(),
        needsInitialSave: true,
        warning: "",
      };
    }

    let savedData;
    try {
      savedData = JSON.parse(serialized);
    } catch (error) {
      writesAllowed = false;
      storageWarning = "保存したプロフィールを読みこめません。元のデータを守るため、今回は上書き保存しません。";
      return {
        data: createInitialData(),
        needsInitialSave: false,
        warning: storageWarning,
      };
    }

    if (!hasValidEnvelope(savedData)) {
      writesAllowed = false;
      storageWarning = "保存したプロフィールの形式を確認できません。元のデータを守るため、今回は上書き保存しません。";
      return {
        data: createInitialData(),
        needsInitialSave: false,
        warning: storageWarning,
      };
    }

    if (savedData.version === 1) {
      const migratedData = migrateV6ToV7(
        migrateV5ToV6(
          migrateV4ToV5(
            migrateV3ToV4(migrateV2ToV3(migrateV1ToV2(savedData))),
          ),
        ),
      );
      try {
        storage.setItem(STORAGE_KEY, JSON.stringify(migratedData));
        return { data: migratedData, needsInitialSave: false, warning: "" };
      } catch (error) {
        return {
          data: migratedData,
          needsInitialSave: false,
          warning: "プロフィールと学習記録は読みこみましたが、保存形式の更新に失敗しました。",
        };
      }
    }

    if (savedData.version === 2) {
      const migratedData = migrateV6ToV7(
        migrateV5ToV6(
          migrateV4ToV5(migrateV3ToV4(migrateV2ToV3(savedData))),
        ),
      );
      try {
        storage.setItem(STORAGE_KEY, JSON.stringify(migratedData));
        return { data: migratedData, needsInitialSave: false, warning: "" };
      } catch (error) {
        return {
          data: migratedData,
          needsInitialSave: false,
          warning: "プロフィールと学習記録は読みこみましたが、保存形式の更新に失敗しました。",
        };
      }
    }

    if (savedData.version === 3) {
      const migratedData = migrateV6ToV7(
        migrateV5ToV6(migrateV4ToV5(migrateV3ToV4(savedData))),
      );
      try {
        storage.setItem(STORAGE_KEY, JSON.stringify(migratedData));
        return { data: migratedData, needsInitialSave: false, warning: "" };
      } catch (error) {
        return {
          data: migratedData,
          needsInitialSave: false,
          warning: "プロフィールと学習記録は読みこみましたが、保存形式の更新に失敗しました。",
        };
      }
    }

    if (savedData.version === 4) {
      const migratedData = migrateV6ToV7(migrateV5ToV6(migrateV4ToV5(savedData)));
      try {
        storage.setItem(STORAGE_KEY, JSON.stringify(migratedData));
        return { data: migratedData, needsInitialSave: false, warning: "" };
      } catch (error) {
        return {
          data: migratedData,
          needsInitialSave: false,
          warning: "プロフィールと学習記録は読みこみましたが、保存形式の更新に失敗しました。",
        };
      }
    }

    if (savedData.version === 5) {
      const migratedData = migrateV6ToV7(migrateV5ToV6(savedData));
      try {
        storage.setItem(STORAGE_KEY, JSON.stringify(migratedData));
        return { data: migratedData, needsInitialSave: false, warning: "" };
      } catch (error) {
        return {
          data: migratedData,
          needsInitialSave: false,
          warning: "プロフィールと学習記録は読みこみましたが、保存形式の更新に失敗しました。",
        };
      }
    }

    if (savedData.version === 6) {
      const migratedData = migrateV6ToV7(savedData);
      try {
        storage.setItem(STORAGE_KEY, JSON.stringify(migratedData));
        return { data: migratedData, needsInitialSave: false, warning: "" };
      } catch (error) {
        return {
          data: migratedData,
          needsInitialSave: false,
          warning: "プロフィールと学習記録は読みこみましたが、保存形式の更新に失敗しました。",
        };
      }
    }

    if (savedData.version === CURRENT_SCHEMA_VERSION) {
      const normalized = normalizeProfilesV6(savedData);
      const normalizedProgress = normalizeProfileProgressV5(normalized.data);
      if (normalized.changed || normalizedProgress.changed) {
        try {
          storage.setItem(STORAGE_KEY, JSON.stringify(normalizedProgress.data));
          return { data: normalizedProgress.data, needsInitialSave: false, warning: "" };
        } catch (error) {
          return {
            data: normalizedProgress.data,
            needsInitialSave: false,
            warning: "プロフィールと学習記録は読みこみましたが、設定を保存できませんでした。",
          };
        }
      }

      return { data: normalizedProgress.data, needsInitialSave: false, warning: "" };
    }

    writesAllowed = false;
    storageWarning = "保存データのバージョンに対応していません。元のデータを守るため、今回は上書き保存しません。";
    return {
      data: createInitialData(),
      needsInitialSave: false,
      warning: storageWarning,
    };
  }

  function update(data) {
    if (!writesAllowed) {
      return { saved: false, warning: storageWarning };
    }
    if (!hasValidEnvelope(data) || data.version !== CURRENT_SCHEMA_VERSION) {
      return {
        saved: false,
        warning: "保存データの形式を確認できないため、変更を保存しませんでした。",
      };
    }

    const storage = getStorage();
    if (!storage) {
      return { saved: false, warning: storageWarning };
    }

    try {
      storage.setItem(STORAGE_KEY, JSON.stringify(data));
      return { saved: true, warning: "" };
    } catch (error) {
      return {
        saved: false,
        warning: "保存できませんでした。ブラウザーの空き容量や設定を確認してね。",
      };
    }
  }

  return { read, update };
}
