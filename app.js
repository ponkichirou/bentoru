import { SUBJECTS } from "./data/subjects.js";
import { getVisualAsset } from "./data/assets.js";
import { getUnitCatalog } from "./data/units/index.js";
import { getConceptIntroduction } from "./data/introductions/index.js";
import { getMilestoneChallenge, getMilestoneChallenges } from "./data/milestones/index.js";
import { getMilestoneQuestionPool, selectMilestoneQuestions } from "./data/milestones/sampling.js";
import {
  getMathQuestionSet,
  createMathQuestionSet,
} from "./data/questions/math.js";
import { getJapaneseQuestionSet } from "./data/questions/japanese.js";
import { getProgrammingPuzzleSet } from "./data/questions/programming.js";
import { copyUserData, createUserStore } from "./storage/user-store.js";

(() => {
  const userStore = createUserStore();

  const elements = {
    dashboardScreen: document.getElementById("dashboard-screen"),
    settingsScreen: document.getElementById("settings-screen"),
    unitScreen: document.getElementById("unit-screen"),
    japaneseUnitsView: document.getElementById("japanese-units-view"),
    japaneseUnitList: document.getElementById("japanese-unit-list"),
    japanesePracticeScreen: document.getElementById("japanese-practice-screen"),
    japaneseBackToUnitsButton: document.getElementById("japanese-back-to-units-button"),
    japaneseProfileLabel: document.getElementById("japanese-profile-label"),
    japaneseTitle: document.getElementById("japanese-title"),
    japaneseDescription: document.getElementById("japanese-description"),
    japaneseUnitProgressCopy: document.getElementById("japanese-unit-progress-copy"),
    japaneseUnitProgress: document.getElementById("japanese-unit-progress"),
    japaneseUnitProgressFill: document.getElementById("japanese-unit-progress-fill"),
    japaneseSetCount: document.getElementById("japanese-set-count"),
    japaneseSetTitle: document.getElementById("japanese-set-title"),
    japaneseQuestionCount: document.getElementById("japanese-question-count"),
    japaneseQuestionTitle: document.getElementById("japanese-question-title"),
    japaneseQuestionPrompt: document.getElementById("japanese-question-prompt"),
    japaneseGoToMaterialButton: document.getElementById("japanese-go-to-material-button"),
    japaneseGoToQuestionButton: document.getElementById("japanese-go-to-question-button"),
    japanesePracticeLayout: document.getElementById("japanese-practice-layout"),
    japaneseReadingNavigation: document.getElementById("japanese-reading-navigation"),
    japaneseMaterialPanel: document.getElementById("japanese-material-panel"),
    japaneseMaterialTitle: document.getElementById("japanese-material-title"),
    japaneseMaterialContent: document.getElementById("japanese-material-content"),
    japaneseQuestionPanel: document.getElementById("japanese-question-panel"),
    japaneseResponseParts: document.getElementById("japanese-response-parts"),
    japaneseSubmitButton: document.getElementById("japanese-submit-button"),
    japaneseHintToggle: document.getElementById("japanese-hint-toggle"),
    japaneseHintPanel: document.getElementById("japanese-hint-panel"),
    japaneseHintText: document.getElementById("japanese-hint-text"),
    japaneseFeedback: document.getElementById("japanese-feedback"),
    japaneseNextButton: document.getElementById("japanese-next-button"),
    japanesePracticeStatus: document.getElementById("japanese-practice-status"),
    japaneseResultScreen: document.getElementById("japanese-result-screen"),
    japaneseResultTitle: document.getElementById("japanese-result-title"),
    japaneseResultSummary: document.getElementById("japanese-result-summary"),
    japaneseResultSetsCleared: document.getElementById("japanese-result-sets-cleared"),
    japaneseResultSetsTotal: document.getElementById("japanese-result-sets-total"),
    japaneseResultBadge: document.getElementById("japanese-result-badge"),
    japaneseResultActions: document.getElementById("japanese-result-actions"),
    japaneseNextItemButton: document.getElementById("japanese-next-item-button"),
    japaneseNextItemGuidance: document.getElementById("japanese-next-item-guidance"),
    japaneseResultReturnButton: document.getElementById("japanese-result-return-button"),
    programmingScreen: document.getElementById("programming-screen"),
    programmingResultScreen: document.getElementById("programming-result-screen"),
    stageScreen: document.getElementById("stage-screen"),
    quizScreen: document.getElementById("quiz-screen"),
    resultScreen: document.getElementById("result-screen"),
    conceptIntroScreen: document.getElementById("concept-intro-screen"),
    milestoneResultScreen: document.getElementById("milestone-result-screen"),
    storageNotice: document.getElementById("storage-notice"),
    dashboardTitle: document.getElementById("dashboard-title"),
    dashboardEyebrowText: document.getElementById("dashboard-eyebrow-text"),
    dashboardControls: document.getElementById("dashboard-controls"),
    dashboardGreeting: document.getElementById("dashboard-greeting"),
    firstProfileRegistration: document.getElementById("first-profile-registration"),
    dashboardSectionTitleRow: document.getElementById("dashboard-section-title-row"),
    dashboardHelperCopy: document.getElementById("dashboard-helper-copy"),
    profileSelect: document.getElementById("profile-select"),
    profileSelectAvatar: document.getElementById("profile-select-avatar"),
    activeProfileName: document.getElementById("active-profile-name"),
    showProfileFormButton: document.getElementById("show-profile-form-button"),
    profileForm: document.getElementById("profile-form"),
    profileNameLabel: document.getElementById("profile-name-label"),
    profileName: document.getElementById("profile-name"),
    profileFormSubmitButton: document.getElementById("profile-form-submit-button"),
    profileFormMessage: document.getElementById("profile-form-message"),
    cancelProfileFormButton: document.getElementById("cancel-profile-form-button"),
    openSettingsButton: document.getElementById("open-settings-button"),
    backToDashboardFromSettingsButton: document.getElementById("back-to-dashboard-from-settings-button"),
    settingsProfileLabel: document.getElementById("settings-profile-label"),
    settingsTitle: document.getElementById("settings-title"),
    settingsSoundToggle: document.getElementById("settings-sound-toggle"),
    subjectGrid: document.getElementById("subject-grid"),
    backToDashboardButton: document.getElementById("back-to-dashboard-button"),
    unitProfileLabel: document.getElementById("unit-profile-label"),
    unitSubjectLabel: document.getElementById("unit-subject-label"),
    unitTitle: document.getElementById("unit-title"),
    unitDescription: document.getElementById("unit-description"),
    mathUnitsView: document.getElementById("math-units-view"),
    mathUnitList: document.getElementById("math-unit-list"),
    programmingUnitsView: document.getElementById("programming-units-view"),
    programmingUnitList: document.getElementById("programming-unit-list"),
    subjectPreparingView: document.getElementById("subject-preparing-view"),
    preparingMessage: document.getElementById("preparing-message"),
    backToMathUnitsButton: document.getElementById("back-to-math-units-button"),
    backToProgrammingUnitsButton: document.getElementById("back-to-programming-units-button"),
    programmingProfileLabel: document.getElementById("programming-profile-label"),
    programmingTitle: document.getElementById("programming-title"),
    programmingDescription: document.getElementById("programming-description"),
    programmingCompletionBadge: document.getElementById("programming-completion-badge"),
    programmingConceptIntroButton: document.getElementById("programming-concept-intro-button"),
    programmingSkipQuestionButton: document.getElementById("programming-skip-question-button"),
    programmingLevelNav: document.getElementById("programming-level-nav"),
    programmingLevelCount: document.getElementById("programming-level-count"),
    programmingLevelTitle: document.getElementById("programming-level-title"),
    programmingInstructions: document.getElementById("programming-instructions"),
    programmingGuidanceToggle: document.getElementById("programming-guidance-toggle"),
    programmingGuidanceHint: document.getElementById("programming-guidance-hint"),
    programmingGuidanceText: document.getElementById("programming-guidance-text"),
    programmingBoard: document.getElementById("programming-board"),
    programmingBoardLegend: document.getElementById("programming-board-legend"),
    programmingCompanionRules: document.getElementById("programming-companion-rules"),
    programmingCompanionRulesList: document.getElementById("programming-companion-rules-list"),
    programmingVariableDisplay: document.getElementById("programming-variable-display"),
    programmingSequence: document.getElementById("programming-sequence"),
    programmingSequenceScopeLabel: document.getElementById("programming-sequence-scope-label"),
    programmingSequenceBreadcrumbs: document.getElementById("programming-sequence-breadcrumbs"),
    programmingSequenceScopeUpButton: document.getElementById("programming-sequence-scope-up"),
    programmingInsertionPoint: document.getElementById("programming-insertion-point"),
    programmingSequenceDescription: document.getElementById("programming-sequence-description"),
    programmingBlockPicker: document.getElementById("programming-block-picker"),
    functionBlockInspector: document.getElementById("function-block-inspector"),
    functionBlockInspectorTitle: document.getElementById("function-block-inspector-title"),
    functionBlockInspectorContents: document.getElementById("function-block-inspector-contents"),
    functionBlockInspectorCloseButton: document.getElementById("function-block-inspector-close"),
    customBlockEditor: document.getElementById("custom-block-editor"),
    customBlockName: document.getElementById("custom-block-name"),
    customBlockHint: document.getElementById("custom-block-hint"),
    customBlockInsertionPoint: document.getElementById("custom-block-insertion-point"),
    customBlockSequence: document.getElementById("custom-block-sequence"),
    customBlockPicker: document.getElementById("custom-block-picker"),
    saveCustomBlockButton: document.getElementById("save-custom-block-button"),
    clearCustomBlockButton: document.getElementById("clear-custom-block-button"),
    customBlockStatus: document.getElementById("custom-block-status"),
    programmingRunButton: document.getElementById("programming-run-button"),
    programmingResetButton: document.getElementById("programming-reset-button"),
    programmingStatus: document.getElementById("programming-status"),
    programmingResultTitle: document.getElementById("programming-result-title"),
    programmingResultSummary: document.getElementById("programming-result-summary"),
    programmingResultScore: document.getElementById("programming-result-score"),
    programmingResultTotal: document.getElementById("programming-result-total"),
    programmingResultBadge: document.getElementById("programming-result-badge"),
    programmingResultActions: document.getElementById("programming-result-actions"),
    programmingNextItemButton: document.getElementById("programming-next-item-button"),
    programmingNextItemGuidance: document.getElementById("programming-next-item-guidance"),
    programmingResultReturnButton: document.getElementById("programming-result-return-button"),
    stageProfileLabel: document.getElementById("stage-profile-label"),
    stageTitle: document.getElementById("stage-title"),
    stageDescription: document.getElementById("stage-description"),
    stageProgressLabel: document.getElementById("stage-progress-label"),
    unitStageProgress: document.getElementById("unit-stage-progress"),
    unitStageProgressFill: document.getElementById("unit-stage-progress-fill"),
    unitCompletionBadge: document.getElementById("unit-completion-badge"),
    stageHelperCopy: document.getElementById("stage-helper-copy"),
    stageGrid: document.getElementById("stage-grid"),
    backToStagesButton: document.getElementById("back-to-stages-button"),
    quizStageName: document.getElementById("quiz-stage-name"),
    soundStatus: document.getElementById("sound-status"),
    restartButton: document.getElementById("restart-button"),
    nextButton: document.getElementById("next-button"),
    questionCount: document.getElementById("question-count"),
    questionNumber: document.getElementById("question-number"),
    scoreCount: document.getElementById("score-count"),
    progressBar: document.getElementById("progress-bar"),
    progressFill: document.getElementById("progress-fill"),
    equation: document.getElementById("equation"),
    firstNumber: document.getElementById("first-number"),
    operator: document.getElementById("operator"),
    secondNumber: document.getElementById("second-number"),
    chainOperator: document.getElementById("chain-operator"),
    thirdNumber: document.getElementById("third-number"),
    answerPart: document.getElementById("answer-part"),
    wordProblem: document.getElementById("word-problem"),
    correctAnimation: document.getElementById("correct-animation"),
    answerPrompt: document.getElementById("answer-prompt"),
    feedback: document.getElementById("feedback"),
    resultTitle: document.getElementById("result-title"),
    resultStageName: document.getElementById("result-stage-name"),
    resultScore: document.getElementById("result-score"),
    resultTotalQuestions: document.getElementById("result-total-questions"),
    resultScoreDisplay: document.getElementById("result-score-display"),
    resultUnitBadge: document.getElementById("result-unit-badge"),
    resultMessage: document.getElementById("result-message"),
    mathResultActions: document.getElementById("math-result-actions"),
    mathNextItemButton: document.getElementById("math-next-item-button"),
    mathNextItemGuidance: document.getElementById("math-next-item-guidance"),
    returnToUnitListButton: document.getElementById("return-to-unit-list-button"),
    answerButtons: Array.from(document.querySelectorAll(".answer-button")),
    conceptIntroTitle: document.getElementById("concept-intro-title"),
    conceptIntroLead: document.getElementById("concept-intro-lead"),
    conceptIntroExplanation: document.getElementById("concept-intro-explanation"),
    conceptIntroHelpsWhen: document.getElementById("concept-intro-helps-when"),
    conceptIntroExampleLabel: document.getElementById("concept-intro-example-label"),
    conceptIntroExample: document.getElementById("concept-intro-example"),
    conceptIntroBackButton: document.getElementById("concept-intro-back-button"),
    conceptIntroStartButton: document.getElementById("concept-intro-start-button"),
    milestoneResultSubject: document.getElementById("milestone-result-subject"),
    milestoneResultSymbol: document.getElementById("milestone-result-symbol"),
    milestoneResultTitle: document.getElementById("milestone-result-title"),
    milestoneResultSummary: document.getElementById("milestone-result-summary"),
    milestoneResultScore: document.getElementById("milestone-result-score"),
    milestoneResultTotal: document.getElementById("milestone-result-total"),
    milestoneResultBadge: document.getElementById("milestone-result-badge"),
    milestoneResultCelebration: document.getElementById("milestone-result-celebration"),
    milestoneResultReturnButton: document.getElementById("milestone-result-return-button"),
    milestoneResultHelper: document.getElementById("milestone-result-helper"),
  };

  let appData;
  let activeSubjectId = "math";
  let correctSoundEnabled = true;
  let audioContext = null;
  let functionBlockInspectorTrigger = null;
  let conceptIntroSession = null;
  let milestoneResultSubjectId = null;
  let programmingBlockLimitFeedbackTimer = null;
  let programmingBlockLimitFeedbackToken = 0;
  let programmingRejectedFeedbackTimer = null;
  let programmingRejectedFeedbackToken = 0;

  const quizState = {
    questions: [],
    questionIndex: 0,
    score: 0,
    hasAnswered: false,
    activeProfileId: null,
    activeUnitId: null,
    stageNumber: null,
    questionCount: 0,
    resultRecorded: false,
    feedbackToken: 0,
    activeMilestoneId: null,
    milestoneQuestionIds: [],
  };

  const japaneseState = {
    profileId: null,
    unitId: null,
    contentId: null,
    setIndex: 0,
    questionIndex: 0,
    answers: {},
    hintExpanded: false,
    isCorrect: false,
    feedbackType: "neutral",
    renderedMaterialKey: null,
    replayingCompletedUnit: false,
    reorderDrag: null,
  };

  const programmingState = {
    activeProfileId: null,
    activeUnitId: null,
    conceptIntroId: null,
    activeMilestoneId: null,
    milestoneRun: null,
    isUnitReplay: false,
    replayCompletedLevels: [],
    levelNumber: 1,
    program: [],
    activeProgramPath: [],
    activeProgramInsertionIndex: null,
    nextProgramNodeId: 1,
    programPointerDrag: null,
    suppressProgramClick: false,
    pointerFrontmostProgramEntryPath: null,
    customBlockInsertionIndex: null,
    customBlock: null,
    customBlockDraft: [],
    promotedProgramEntryPath: null,
    expandedProgramCommandLabel: null,
    hoveredProgramCommandLabel: null,
    focusedProgramCommandLabel: null,
    guidanceHintExpanded: false,
    inspectedFunctionBlockId: null,
    trail: [],
    position: null,
    direction: 0,
    variables: {},
    collectedItemIds: new Set(),
    openDoorIds: new Set(),
    companion: null,
    activeCharacterId: "player",
    isRunning: false,
    runToken: 0,
  };

  function isRecord(value) {
    return value !== null && typeof value === "object" && !Array.isArray(value);
  }

  function getProgrammingParameterId(reference) {
    if (typeof reference === "string" && reference.length > 0) {
      return reference;
    }
    if (!isRecord(reference)) {
      return null;
    }
    if (typeof reference.id === "string" && reference.id.length > 0) {
      return reference.id;
    }
    return typeof reference.parameterId === "string" && reference.parameterId.length > 0
      ? reference.parameterId
      : null;
  }

  function getProgrammingIntegerValue(value) {
    if (Number.isInteger(value)) {
      return value;
    }
    return isRecord(value) && Number.isInteger(value.value)
      ? value.value
      : null;
  }

  function getProgrammingParameterLabel(reference, fallback = "") {
    if (isRecord(reference) && typeof reference.label === "string" && reference.label.trim()) {
      return reference.label;
    }
    return typeof reference === "string" && reference.trim()
      ? reference
      : fallback;
  }

  function normalizeProgrammingParameter(parameter, fallbackId) {
    if (!isRecord(parameter)) {
      return null;
    }
    const id = getProgrammingParameterId(parameter.id) || fallbackId;
    if (typeof id !== "string" || !id) {
      return null;
    }
    return {
      ...parameter,
      id,
      label: getProgrammingParameterLabel(parameter.label, id),
      unit: typeof parameter.unit === "string" ? parameter.unit : "",
    };
  }

  function setStorageNotice(message) {
    elements.storageNotice.textContent = message;
    elements.storageNotice.hidden = message.length === 0;
  }

  function persistAppData(nextData) {
    appData = nextData;
    const result = userStore.update(appData);
    if (!result.saved) {
      setStorageNotice(result.warning);
      return false;
    }

    setStorageNotice("");
    return true;
  }

  function copyAppData() {
    return copyUserData(appData);
  }

  function createElement(tagName, className, text) {
    const element = document.createElement(tagName);
    if (className) {
      element.className = className;
    }
    if (text !== undefined) {
      element.textContent = text;
    }
    return element;
  }

  function setProgrammingStatus(message, type = "neutral", options = {}) {
    const status = elements.programmingStatus;
    status.classList.remove(
      "is-error",
      "is-warning",
      "is-hint",
      "is-feedback-animated",
    );
    status.dataset.feedbackType = type;
    status.dataset.feedbackCode = options.code || "";
    status.replaceChildren();

    if (type === "neutral") {
      status.textContent = message;
      return;
    }

    const presentation = {
      error: { icon: "×", label: options.label || "追加できない" },
      warning: { icon: "⚠", label: options.label || "たしかめよう" },
      hint: { icon: "💡", label: "ヒント" },
    }[type];
    if (!presentation) {
      throw new Error(`Unknown programming feedback type: ${type}`);
    }

    const marker = createElement("span", "programming-feedback-marker", presentation.icon);
    marker.setAttribute("aria-hidden", "true");
    const label = createElement("span", "programming-feedback-label", presentation.label);
    const copy = createElement("span", "programming-feedback-copy", message);
    status.append(marker, label, copy);
    status.classList.add(`is-${type}`);

    if (options.animate) {
      void status.offsetWidth;
      status.classList.add("is-feedback-animated");
    }
  }

  function announceProgrammingInputChange(message) {
    const retainedFeedbackCodes = [
      "block-limit",
      "constraint-capacity",
      "rejected-add",
      "rejected-drop",
    ];
    if (retainedFeedbackCodes.includes(elements.programmingStatus.dataset.feedbackCode)) {
      return;
    }
    setProgrammingStatus(message);
  }

  function animateProgrammingGuidanceHint() {
    if (elements.programmingGuidanceHint.hidden) {
      return;
    }
    elements.programmingGuidanceHint.classList.remove("is-attention");
    void elements.programmingGuidanceHint.offsetWidth;
    elements.programmingGuidanceHint.classList.add("is-attention");
  }

  function setProgrammingGuidanceHintExpanded(expanded) {
    programmingState.guidanceHintExpanded = expanded;
    elements.programmingGuidanceToggle.setAttribute("aria-expanded", String(expanded));
    elements.programmingGuidanceHint.hidden = !expanded;
    if (expanded) {
      animateProgrammingGuidanceHint();
    } else {
      elements.programmingGuidanceHint.classList.remove("is-attention");
    }
  }

  function showProgrammingRejectedFeedback(message, code = "rejected-add") {
    window.clearTimeout(programmingRejectedFeedbackTimer);
    const feedbackToken = programmingRejectedFeedbackToken + 1;
    programmingRejectedFeedbackToken = feedbackToken;
    elements.programmingSequence.classList.remove("is-rejected");
    void elements.programmingSequence.offsetWidth;
    elements.programmingSequence.classList.add("is-rejected");
    setProgrammingStatus(message, "error", { animate: true, code });
    programmingRejectedFeedbackTimer = window.setTimeout(() => {
      if (programmingRejectedFeedbackToken !== feedbackToken) {
        return;
      }
      elements.programmingSequence.classList.remove("is-rejected");
      if (elements.programmingStatus.dataset.feedbackCode === code) {
        setProgrammingStatus("");
      }
      programmingRejectedFeedbackTimer = null;
    }, 1400);
  }

  function requireVisualAsset(assetId, role, type) {
    const asset = getVisualAsset(assetId);
    if (!asset || asset.role !== role || (type && asset.type !== type)) {
      throw new Error(`Unknown or mismatched visual asset: ${assetId}`);
    }

    return asset;
  }

  function createVisualAssetImage(assetId, className, role, type) {
    const asset = requireVisualAsset(assetId, role, type);
    const image = createElement("img", className);
    image.src = asset.src;
    image.alt = "";
    image.setAttribute("aria-hidden", "true");
    return image;
  }

  function createVisualLegendItem(assetId, label, role, type) {
    const item = createElement("span", "board-legend-item");
    item.append(
      createVisualAssetImage(assetId, "board-legend-icon", role, type),
      createElement("span", "", label),
    );
    return item;
  }

  function getSelectedProfile() {
    return appData.profiles.find((profile) => profile.id === appData.selectedProfileId);
  }

  function isDebugProfile(profileId) {
    const profile = appData.profiles.find((item) => item.id === profileId);
    return Boolean(profile && profile.isDebug === true);
  }

  function getProfileAvatarAsset(profile) {
    const assetId = profile.avatarStyle || "profile-avatar-neutral";
    return requireVisualAsset(assetId, "profile-avatar");
  }

  function renderProfileName(element, profile, suffix) {
    const avatar = getProfileAvatarAsset(profile);
    element.classList.add("profile-avatar-label");
    element.replaceChildren(
      createVisualAssetImage(avatar.id, "profile-avatar", "profile-avatar", avatar.type),
      createElement("span", "profile-label-name", `${profile.name}${suffix}`),
    );
  }

  function getProfileSoundEnabled(profile) {
    return typeof profile.soundEnabled === "boolean" ? profile.soundEnabled : true;
  }

  function getUnitProgress(profileId, subjectId, unitId) {
    const progress = getStoredUnitProgress(profileId, subjectId, unitId);
    if (
      !progress
      || !Number.isInteger(progress.attempts)
      || progress.attempts < 1
      || !Number.isInteger(progress.bestScore)
      || !Number.isInteger(progress.latestScore)
    ) {
      return null;
    }

    return progress;
  }

  function getStoredUnitProgress(profileId, subjectId, unitId, data = appData) {
    const profileProgress = data.progress[profileId];
    if (!isRecord(profileProgress)) {
      return null;
    }

    const subjectProgress = profileProgress[subjectId];
    if (!isRecord(subjectProgress)) {
      return null;
    }

    const progress = subjectProgress[unitId];
    return isRecord(progress) ? progress : null;
  }

  function requireMathQuestionSet(unit) {
    const questionSet = getMathQuestionSet(unit.contentId);
    if (!questionSet) {
      throw new Error(`Unknown math question set for unit: ${unit.id}`);
    }

    return questionSet;
  }

  function requireJapaneseQuestionSet(unit) {
    const questionSet = getJapaneseQuestionSet(unit.contentId);
    if (!questionSet || questionSet.unitId !== unit.id) {
      throw new Error(`Unknown Japanese question set for unit: ${unit.id}`);
    }

    return questionSet;
  }

  function getJapaneseUnitProgress(profileId, unitId, data = appData) {
    return getStoredUnitProgress(profileId, "japanese", unitId, data);
  }

  function getCompletedJapaneseSets(unitProgress, questionSet) {
    if (!isRecord(unitProgress) || !Array.isArray(unitProgress.completedSets)) {
      return [];
    }

    return questionSet.sets
      .filter((set) => unitProgress.completedSets.includes(set.id))
      .map((set) => set.id);
  }

  function isJapaneseUnitComplete(unitProgress, questionSet) {
    const completedSets = getCompletedJapaneseSets(unitProgress, questionSet);
    return questionSet.sets.length > 0
      && completedSets.length === questionSet.sets.length;
  }

  function requireProgrammingPuzzleSet(unit) {
    const puzzleSet = getProgrammingPuzzleSet(unit.contentId);
    if (!puzzleSet) {
      throw new Error(`Unknown programming puzzle set for unit: ${unit.id}`);
    }

    return puzzleSet;
  }

  function getProgrammingUnit(unitId) {
    const catalog = getUnitCatalog("programming");
    return catalog ? catalog.units.find((unit) => unit.id === unitId) || null : null;
  }

  function getProgrammingProgress(profileId, unitId = programmingState.activeUnitId) {
    return unitId ? getUnitProgress(profileId, "programming", unitId) : null;
  }

  function clearSavedCustomBlock(profileId, unitId) {
    const nextData = copyAppData();
    const unitProgress = getStoredUnitProgress(profileId, "programming", unitId, nextData);
    if (!unitProgress || !Object.prototype.hasOwnProperty.call(unitProgress, "customBlock")) {
      return false;
    }

    delete unitProgress.customBlock;
    return persistAppData(nextData);
  }

  function getSavedCustomBlock(profileId, unit, editor) {
    const unitProgress = getStoredUnitProgress(profileId, "programming", unit.id);
    if (!unitProgress || unitProgress.customBlock === undefined || unitProgress.customBlock === null) {
      return null;
    }

    const savedBlock = unitProgress.customBlock;
    const puzzleSet = requireProgrammingPuzzleSet(unit);
    function isValidBodyCommand(commandReference) {
      const commandId = isRecord(commandReference) ? commandReference.id : commandReference;
      if (typeof commandId !== "string" || !editor.commandIds.includes(commandId)) {
        return false;
      }
      const command = puzzleSet.commands.find((item) => item.id === commandId);
      if (!command || command.kind !== "parameterizedAction" || !isRecord(commandReference)) {
        return true;
      }
      const commandParameterRef = getProgrammingParameterId(command.parameterRef);
      const parameterDefinition = command.parameterSpec
        || (
          getProgrammingParameterId(editor.parameter?.id) === commandParameterRef
            ? editor.parameter
            : null
        );
      const parameter = normalizeProgrammingParameter(parameterDefinition, commandParameterRef);
      if (!parameter) {
        return false;
      }
      const parameterRef = getProgrammingParameterId(
        commandReference.parameterRef === undefined
          ? command.parameterRef
          : commandReference.parameterRef,
      );
      if (parameterRef !== parameter.id) {
        return false;
      }
      if (commandReference.mode === undefined || commandReference.mode === null) {
        return true;
      }
      if (!["fixed", "callParameter"].includes(commandReference.mode)) {
        return false;
      }
      if (
        commandReference.mode === "fixed"
        && commandReference.fixedValue !== undefined
        && commandReference.fixedValue !== null
        && (
          !Number.isInteger(getProgrammingIntegerValue(commandReference.fixedValue))
          || getProgrammingIntegerValue(commandReference.fixedValue) < parameter.min
          || getProgrammingIntegerValue(commandReference.fixedValue) > parameter.max
        )
      ) {
        return false;
      }
      return true;
    }

    const isValid = isRecord(savedBlock)
      && savedBlock.id === editor.blockId
      && typeof savedBlock.name === "string"
      && savedBlock.name.trim().length > 0
      && Array.isArray(savedBlock.body)
      && savedBlock.body.length > 0
      && savedBlock.body.length <= editor.maxBodyCommands
      && savedBlock.body.every(isValidBodyCommand);
    if (!isValid) {
      setStorageNotice("保存したFunction Blockを読みこめません。元の記録は変更していません。");
      return null;
    }

    return {
      id: savedBlock.id,
      name: savedBlock.name,
      body: savedBlock.body.map((commandReference) => {
        if (!isRecord(commandReference)) {
          return commandReference;
        }
        const command = puzzleSet.commands.find((item) => item.id === commandReference.id);
        if (command?.kind !== "parameterizedAction") {
          return commandReference;
        }
        return {
          ...commandReference,
          parameterRef: getProgrammingParameterId(
            commandReference.parameterRef === undefined
              ? command.parameterRef
              : commandReference.parameterRef,
          ),
          ...(commandReference.fixedValue === undefined
            ? {}
            : { fixedValue: getProgrammingIntegerValue(commandReference.fixedValue) }),
        };
      }),
    };
  }

  function getCompletedProgrammingLevels(progress, puzzleSet) {
    if (!isRecord(progress) || !Array.isArray(progress.completedLevels)) {
      return [];
    }

    return puzzleSet.puzzles
      .filter((level) => progress.completedLevels.includes(level.number))
      .map((level) => level.number);
  }

  function getNextUnlockedProgrammingLevel(
    progress,
    puzzleSet,
    profileId,
    completedLevels = getCompletedProgrammingLevels(progress, puzzleSet),
  ) {
    return puzzleSet.puzzles.find((level) => (
      !completedLevels.includes(level.number)
      && isProgrammingLevelUnlocked(progress, level.number, puzzleSet, profileId)
    )) || null;
  }

  function isProgrammingLevelUnlocked(
    progress,
    levelNumber,
    puzzleSet,
    profileId = programmingState.activeProfileId,
  ) {
    const levelIndex = puzzleSet.puzzles.findIndex((level) => level.number === levelNumber);
    if (levelIndex === -1) {
      return false;
    }
    if (isDebugProfile(profileId)) {
      return true;
    }

    if (levelIndex === 0) {
      return true;
    }

    const previousLevel = puzzleSet.puzzles[levelIndex - 1];
    return getCompletedProgrammingLevels(progress, puzzleSet).includes(previousLevel.number);
  }

  function getStageProgress(unitProgress, stageNumber) {
    if (!isRecord(unitProgress)) {
      return null;
    }

    const stageRecords = isRecord(unitProgress.stages) ? unitProgress.stages : null;
    const stageRecord = stageRecords ? stageRecords[String(stageNumber)] : null;
    if (isRecord(stageRecord) && stageRecord.completed === true) {
      return stageRecord;
    }

    if (
      stageNumber === 1
      && !stageRecords
      && Number.isInteger(unitProgress.attempts)
      && unitProgress.attempts > 0
    ) {
      return {
        completed: true,
        attempts: unitProgress.attempts,
        bestScore: Number.isInteger(unitProgress.bestScore) ? unitProgress.bestScore : 0,
        latestScore: Number.isInteger(unitProgress.latestScore) ? unitProgress.latestScore : 0,
        lastPlayedAt: unitProgress.lastPlayedAt || null,
      };
    }

    return null;
  }

  function isStageUnlocked(unitProgress, stageNumber, stages, profileId = appData.selectedProfileId) {
    const stageIndex = stages.findIndex((stage) => stage.number === stageNumber);
    if (stageIndex === -1) {
      return false;
    }
    if (isDebugProfile(profileId)) {
      return true;
    }

    if (stageIndex === 0) {
      return true;
    }

    return getStageProgress(unitProgress, stages[stageIndex - 1].number) !== null;
  }

  function getCompletedStageCount(unitProgress, stages) {
    return stages.filter((stage) => getStageProgress(unitProgress, stage.number) !== null).length;
  }

  function isMathUnitComplete(unit, unitProgress) {
    const stages = requireMathQuestionSet(unit).stages;
    return stages.length > 0 && getCompletedStageCount(unitProgress, stages) === stages.length;
  }

  function isProgrammingUnitComplete(unitProgress, puzzleSet) {
    return isRecord(unitProgress)
      && Array.isArray(unitProgress.completedLevels)
      && puzzleSet.puzzles.length > 0
      && puzzleSet.puzzles.every((level) => unitProgress.completedLevels.includes(level.number));
  }

  function isSubjectUnitComplete(profileId, subjectId, unitId) {
    const catalog = getUnitCatalog(subjectId);
    const unit = catalog && catalog.units.find((item) => item.id === unitId);
    if (!unit || !unit.available) {
      return false;
    }

    const progress = getUnitProgress(profileId, subjectId, unitId);
    if (unit.activityType === "staged-math") {
      return isMathUnitComplete(unit, progress);
    }
    if (unit.activityType === "japanese-learning") {
      return isJapaneseUnitComplete(
        getJapaneseUnitProgress(profileId, unitId),
        requireJapaneseQuestionSet(unit),
      );
    }
    if (unit.activityType === "function-block") {
      return isProgrammingUnitComplete(progress, requireProgrammingPuzzleSet(unit));
    }
    return false;
  }

  function getProfileLearningProgress(profileId) {
    const progress = appData.progress[profileId];
    return isRecord(progress) ? progress : {};
  }

  function getViewedConceptIntroductionIds(profileId) {
    const ids = getProfileLearningProgress(profileId).viewedConceptIntros;
    return Array.isArray(ids) ? ids : [];
  }

  function getMilestoneProgress(profileId, milestoneId) {
    const milestones = getProfileLearningProgress(profileId).milestones;
    const progress = isRecord(milestones) ? milestones[milestoneId] : null;
    return isRecord(progress) ? progress : null;
  }

  function hasEarnedMilestoneTrophy(profileId, milestoneId) {
    const progress = getMilestoneProgress(profileId, milestoneId);
    return Boolean(progress && progress.trophyAwarded === true && progress.passed === true);
  }

  function isMilestoneQuestionPoolReady(challenge) {
    return Number.isInteger(challenge.questionPoolSize)
      && getMilestoneQuestionPool(challenge).length === challenge.questionPoolSize;
  }

  function areMilestonePrerequisitesComplete(profileId, challenge) {
    const catalog = getUnitCatalog(challenge.subjectId);
    if (!catalog || !Array.isArray(challenge.requiredUnitIds)) {
      return false;
    }

    for (const unitId of challenge.requiredUnitIds) {
      const unit = catalog.units.find((item) => item.id === unitId);
      if (!unit || !unit.available || !isSubjectUnitComplete(profileId, challenge.subjectId, unitId)) {
        return false;
      }
    }
    for (const milestoneId of challenge.requiresMilestoneIds || []) {
      if (!hasEarnedMilestoneTrophy(profileId, milestoneId)) {
        return false;
      }
    }
    return true;
  }

  function getMilestoneAvailability(profileId, challenge) {
    const progress = getMilestoneProgress(profileId, challenge.id);
    const poolReady = isMilestoneQuestionPoolReady(challenge);
    const requirementsComplete = areMilestonePrerequisitesComplete(profileId, challenge);
    const passed = Boolean(progress && progress.passed === true && progress.trophyAwarded === true);
    return {
      progress,
      passed,
      poolReady,
      requirementsComplete,
      canAttempt: poolReady && (isDebugProfile(profileId) || requirementsComplete || passed),
    };
  }

  function recordMilestoneAttemptStart(profileId, challenge, questionIds) {
    const nextData = copyAppData();
    if (!isRecord(nextData.progress[profileId])) {
      nextData.progress[profileId] = {};
    }
    const profileProgress = nextData.progress[profileId];
    const milestones = isRecord(profileProgress.milestones)
      ? { ...profileProgress.milestones }
      : {};
    const existing = isRecord(milestones[challenge.id]) ? milestones[challenge.id] : {};
    milestones[challenge.id] = {
      ...existing,
      attempts: (Number.isInteger(existing.attempts) ? existing.attempts : 0) + 1,
      lastQuestionSetIds: questionIds.slice(),
      lastAttemptAt: new Date().toISOString(),
    };
    profileProgress.milestones = milestones;
    persistAppData(nextData);
  }

  function recordMilestoneAttemptResult(profileId, challenge, questionIds, score) {
    const nextData = copyAppData();
    if (!isRecord(nextData.progress[profileId])) {
      nextData.progress[profileId] = {};
    }
    const profileProgress = nextData.progress[profileId];
    const milestones = isRecord(profileProgress.milestones)
      ? { ...profileProgress.milestones }
      : {};
    const existing = isRecord(milestones[challenge.id]) ? milestones[challenge.id] : {};
    const scorePercent = Math.round((score / challenge.questionCount) * 100);
    const attemptPassed = scorePercent >= challenge.passScore;
    const trophyAwarded = existing.trophyAwarded === true || attemptPassed;
    milestones[challenge.id] = {
      ...existing,
      attempts: Number.isInteger(existing.attempts) ? existing.attempts : 1,
      latestScore: score,
      latestScorePercent: scorePercent,
      bestScore: Math.max(Number.isInteger(existing.bestScore) ? existing.bestScore : 0, score),
      latestPassed: attemptPassed,
      passed: trophyAwarded,
      trophyAwarded,
      lastQuestionSetIds: questionIds.slice(),
      lastCompletedAt: new Date().toISOString(),
    };
    profileProgress.milestones = milestones;
    persistAppData(nextData);
    return {
      ...milestones[challenge.id],
      newTrophyAwarded: attemptPassed && existing.trophyAwarded !== true,
    };
  }

  function isSubjectUnitUnlocked(profileId, subjectId, unit) {
    if (!unit || !unit.available) {
      return false;
    }
    if (isDebugProfile(profileId)) {
      return true;
    }
    const catalog = getUnitCatalog(subjectId);
    if (catalog?.activityType === "japanese-learning") {
      const unitIndex = catalog.units.findIndex((item) => item.id === unit.id);
      if (unitIndex < 0) {
        return false;
      }
      if (unitIndex > 0) {
        const previousUnit = catalog.units[unitIndex - 1];
        if (
          !previousUnit.available
          || !isJapaneseUnitComplete(
            getJapaneseUnitProgress(profileId, previousUnit.id),
            requireJapaneseQuestionSet(previousUnit),
          )
        ) {
          return false;
        }
      }
    }
    return !unit.unlockAfterMilestoneId
      || hasEarnedMilestoneTrophy(profileId, unit.unlockAfterMilestoneId);
  }

  function getSubjectProgress(profileId, subjectId) {
    const profileProgress = appData.progress[profileId];
    const subjectProgress = isRecord(profileProgress) ? profileProgress[subjectId] : null;
    const catalog = getUnitCatalog(subjectId);
    const allUnits = catalog ? catalog.units : [];
    const milestoneChallenges = getMilestoneChallenges(subjectId);
    const passedMilestones = milestoneChallenges
      .filter((challenge) => hasEarnedMilestoneTrophy(profileId, challenge.id))
      .sort((first, second) => first.afterUnitNumber - second.afterUnitNumber);
    const previousCheckpoint = passedMilestones[passedMilestones.length - 1] || null;
    const nextCheckpoint = milestoneChallenges
      .filter((challenge) => !hasEarnedMilestoneTrophy(profileId, challenge.id))
      .sort((first, second) => first.afterUnitNumber - second.afterUnitNumber)[0] || null;
    const rangeStart = previousCheckpoint ? previousCheckpoint.afterUnitNumber + 1 : 1;
    const rangeEnd = milestoneChallenges.length === 0
      ? allUnits.length
      : nextCheckpoint
        ? nextCheckpoint.afterUnitNumber
        : rangeStart + 9;
    const rangeUnits = allUnits.filter((unit, index) => (
      index + 1 >= rangeStart && index + 1 <= rangeEnd
    ));
    const availableUnits = rangeUnits.filter((unit) => (
      unit.available && isSubjectUnitUnlocked(profileId, subjectId, unit)
    ));
    const completionUnits = catalog?.activityType === "japanese-learning"
      ? rangeUnits.filter((unit) => unit.available)
      : availableUnits;
    const summary = {
      attempts: 0,
      unitsPlayed: 0,
      unitsCompleted: completionUnits.filter((unit) => (
        isSubjectUnitComplete(profileId, subjectId, unit.id)
      )).length,
      unitsAvailable: completionUnits.length,
      completionTarget: completionUnits.length
        || (milestoneChallenges.length > 0 && rangeStart > 1 ? 10 : 0),
      bestScore: null,
      puzzlesCompleted: 0,
      puzzlesAvailable: 0,
      trophyCount: passedMilestones.length,
      trophyTotal: milestoneChallenges.length,
      rangeStart,
      rangeEnd,
      rangeLabel: milestoneChallenges.length > 0 && rangeEnd >= rangeStart
        ? `${rangeStart}〜${rangeEnd}単元`
        : "",
    };

    if (catalog && catalog.activityType === "function-block") {
      availableUnits.forEach((unit) => {
        const puzzleSet = requireProgrammingPuzzleSet(unit);
        const progress = getUnitProgress(profileId, subjectId, unit.id);
        summary.puzzlesAvailable += puzzleSet.puzzles.length;
        summary.puzzlesCompleted += getCompletedProgrammingLevels(progress, puzzleSet).length;
      });
    }

    if (!isRecord(subjectProgress)) {
      return summary;
    }

    Object.values(subjectProgress).forEach((progress) => {
      if (
        !isRecord(progress)
        || !Number.isInteger(progress.attempts)
        || progress.attempts < 1
        || !Number.isInteger(progress.bestScore)
      ) {
        return;
      }

      summary.attempts += progress.attempts;
      summary.unitsPlayed += 1;
      summary.bestScore = summary.bestScore === null
        ? progress.bestScore
        : Math.max(summary.bestScore, progress.bestScore);
    });

    milestoneChallenges.forEach((challenge) => {
      const progress = getMilestoneProgress(profileId, challenge.id);
      if (!progress) {
        return;
      }
      if (Number.isInteger(progress.attempts) && progress.attempts > 0) {
        summary.attempts += progress.attempts;
      }
      if (Number.isInteger(progress.bestScore)) {
        summary.bestScore = summary.bestScore === null
          ? progress.bestScore
          : Math.max(summary.bestScore, progress.bestScore);
      }
    });

    return summary;
  }

  function createSubjectCard(subject, profileId) {
    const card = createElement("button", "subject-card");
    card.type = "button";
    card.dataset.subjectId = subject.id;

    const heading = createElement("span", "subject-card-heading");
    const icon = createElement("span", `subject-icon subject-icon-${subject.id}`, subject.icon);
    icon.setAttribute("aria-hidden", "true");
    const title = createElement("span", "subject-name", subject.name);
    heading.append(icon, title);

    const description = createElement("span", "subject-description", subject.description);
    const status = createElement(
      "span",
      `subject-status ${subject.available ? "is-available" : "is-preparing"}`,
      subject.available ? "学習できるよ" : "準備中",
    );

    const progress = getSubjectProgress(profileId, subject.id);
    const summary = createElement("span", "subject-summary");
    const catalog = getUnitCatalog(subject.id);
    const activity = subject.available
      ? subject.activityLabel || `チャレンジ ${progress.attempts}回`
      : "単元をじゅんび中";
    let bestText;
    if (catalog && catalog.activityType === "japanese-learning") {
      bestText = `${catalog.units.filter((unit) => unit.available).length}単元を順番に練習`;
    } else if (catalog && catalog.activityType === "function-block") {
      bestText = progress.puzzlesAvailable === 0
        ? "つぎのパズルをじゅんび中"
        : `ゴールしたパズル ${progress.puzzlesCompleted} / ${progress.puzzlesAvailable}`;
    } else {
      const maximumScore = catalog && catalog.activityType === "staged-math"
        ? Math.max(0, ...catalog.units
          .filter((unit) => unit.available)
          .map((unit) => requireMathQuestionSet(unit).questionsPerStage))
        : 10;
      bestText = progress.bestScore === null
        ? "ベストスコア —"
        : `ベストスコア ${progress.bestScore} / ${maximumScore}`;
    }
    summary.append(
      createElement("span", "subject-activity", activity),
      createElement("span", "subject-best-score", bestText),
    );
    if (progress.trophyTotal > 0) {
      summary.append(
        createElement(
          "span",
          "subject-trophy-count",
          `🏆 トロフィー ${progress.trophyCount} / ${progress.trophyTotal}`,
        ),
      );
    }
    if (subject.available) {
      const completion = createElement("span", "subject-unit-completion");
      const completionLabel = createElement("span", "subject-unit-completion-label");
      completionLabel.append(
        createElement("span", "", progress.rangeLabel ? `${progress.rangeLabel}のクリア` : "クリアした単元"),
        createElement("strong", "", `${progress.unitsCompleted} / ${progress.completionTarget}`),
      );
      const track = createElement("span", "subject-unit-track");
      track.setAttribute("aria-hidden", "true");
      const fill = createElement("span", "subject-unit-fill");
      const percentage = progress.completionTarget === 0
        ? 0
        : (progress.unitsCompleted / progress.completionTarget) * 100;
      fill.style.width = `${percentage}%`;
      track.append(fill);
      completion.append(completionLabel, track);
      summary.append(completion);
    }

    const footer = createElement("span", "subject-card-footer");
    footer.append(status, createElement("span", "subject-arrow", "→"));
    card.append(heading, description, summary, footer);
    return card;
  }

  function renderDashboard() {
    const profile = getSelectedProfile();
    correctSoundEnabled = profile ? getProfileSoundEnabled(profile) : true;
    updateSoundControl();
    setSoundStatus("");
    elements.profileSelect.replaceChildren();

    if (!profile) {
      elements.dashboardEyebrowText.textContent = "はじめての利用";
      elements.dashboardTitle.textContent = "プロフィールをつくろう";
      elements.dashboardControls.hidden = true;
      elements.dashboardGreeting.hidden = true;
      elements.firstProfileRegistration.hidden = false;
      elements.profileForm.hidden = false;
      elements.profileForm.setAttribute("aria-label", "はじめてのプロフィール登録");
      elements.profileNameLabel.textContent = "プロフィールのなまえ";
      elements.profileFormSubmitButton.textContent = "登録してはじめる";
      elements.cancelProfileFormButton.hidden = true;
      elements.dashboardSectionTitleRow.hidden = true;
      elements.subjectGrid.hidden = true;
      elements.subjectGrid.replaceChildren();
      elements.dashboardHelperCopy.hidden = true;
      return;
    }

    elements.dashboardEyebrowText.textContent = "きょうのべんきょう";
    elements.dashboardTitle.textContent = "きょうはどれをする？";
    elements.dashboardControls.hidden = false;
    elements.dashboardGreeting.hidden = false;
    elements.firstProfileRegistration.hidden = true;
    elements.profileForm.setAttribute("aria-label", "プロフィールのついか");
    elements.profileNameLabel.textContent = "あたらしいなまえ";
    elements.profileFormSubmitButton.textContent = "ついか";
    elements.cancelProfileFormButton.hidden = false;
    elements.dashboardSectionTitleRow.hidden = false;
    elements.subjectGrid.hidden = false;
    elements.dashboardHelperCopy.hidden = false;

    appData.profiles.forEach((item) => {
      const option = document.createElement("option");
      option.value = item.id;
      option.textContent = item.name;
      elements.profileSelect.append(option);
    });

    elements.profileSelect.value = profile.id;
    const profileAvatar = getProfileAvatarAsset(profile);
    elements.profileSelectAvatar.src = profileAvatar.src;
    elements.profileSelectAvatar.alt = "";
    renderProfileName(elements.activeProfileName, profile, "");
    elements.subjectGrid.replaceChildren();
    SUBJECTS.forEach((subject) => {
      elements.subjectGrid.append(createSubjectCard(subject, profile.id));
    });
  }

  function getUnitCompletionInfo(unit, subjectId, profileId) {
    if (!unit.available) {
      return { complete: false, completedCount: 0, totalCount: 0 };
    }

    const progress = getUnitProgress(profileId, subjectId, unit.id);
    if (unit.activityType === "staged-math") {
      const stages = requireMathQuestionSet(unit).stages;
      return {
        complete: isMathUnitComplete(unit, progress),
        completedCount: getCompletedStageCount(progress, stages),
        totalCount: stages.length,
      };
    }
    if (unit.activityType === "function-block") {
      const puzzleSet = requireProgrammingPuzzleSet(unit);
      return {
        complete: isProgrammingUnitComplete(progress, puzzleSet),
        completedCount: getCompletedProgrammingLevels(progress, puzzleSet).length,
        totalCount: puzzleSet.puzzles.length,
      };
    }
    if (unit.activityType === "japanese-learning") {
      const questionSet = requireJapaneseQuestionSet(unit);
      const completedSets = getCompletedJapaneseSets(
        getJapaneseUnitProgress(profileId, unit.id),
        questionSet,
      );
      return {
        complete: completedSets.length === questionSet.sets.length,
        completedCount: completedSets.length,
        totalCount: questionSet.sets.length,
      };
    }

    return { complete: false, completedCount: 0, totalCount: 0 };
  }

  function createUnitCard(unit, profileId, subjectId) {
    const completion = getUnitCompletionInfo(unit, subjectId, profileId);
    const unitComplete = completion.complete;
    const unlocked = isSubjectUnitUnlocked(profileId, subjectId, unit);
    const cardClass = unitComplete
      ? "is-complete"
      : !unit.available
        ? "is-preparing"
        : unlocked
          ? "is-available"
          : "is-locked";
    const card = createElement("button", `unit-card ${cardClass}`);
    card.type = "button";
    card.dataset.unitId = unit.id;
    card.disabled = !unit.available || !unlocked;
    const header = createElement("span", "unit-card-header");
    const gradeLabel = unit.grade ? `${unit.grade}年` : unit.gradeLabel || "はじめて";
    const gradeMark = createElement("span", "unit-grade-mark", gradeLabel);
    const statusClass = cardClass;
    const statusText = unitComplete
      ? "★ 単元クリア"
      : !unit.available
        ? "準備中"
        : unlocked
          ? "あそべるよ"
          : "ロック中";
    const status = createElement("span", `unit-status ${statusClass}`, statusText);
    header.append(gradeMark, status);

    const title = createElement("span", "unit-name", unit.name);
    const description = createElement("span", "unit-description", unit.description);
    const category = unit.categoryLabel
      ? createElement("span", "unit-category-label", unit.categoryLabel)
      : null;
    let progressText = !unit.available
      ? "この単元は準備中だよ"
      : !unlocked
        ? `${getUnitUnlockHint(unit)}`
        : "";
    if (unit.available && unlocked && unit.activityType === "staged-math") {
      progressText = `${completion.completedCount} / ${completion.totalCount}ステージクリア`;
    } else if (unit.available && unlocked && unit.activityType === "function-block") {
      progressText = `${completion.completedCount} / ${completion.totalCount} パズルクリア`;
    } else if (unit.available && unlocked && unit.activityType === "japanese-learning") {
      progressText = `${completion.completedCount} / ${completion.totalCount} セットクリア`;
    }

    card.append(header);
    if (category) {
      card.append(category);
    }
    card.append(title, description, createElement("span", "unit-progress", progressText));
    return card;
  }

  function getUnitUnlockHint(unit) {
    const challenge = unit.unlockAfterMilestoneId
      ? getMilestoneChallenge(unit.unlockAfterMilestoneId)
      : null;
    return challenge
      ? `${challenge.afterUnitNumber}単元チャレンジをクリアするとあそべるよ`
      : "チャレンジをクリアするとあそべるよ";
  }

  function getMilestoneUnlockGuidance(profileId, challenge) {
    const state = getMilestoneAvailability(profileId, challenge);
    if (!state.poolReady) {
      return `${challenge.title}の問題はまだ準備中だよ。`;
    }

    const catalog = getUnitCatalog(challenge.subjectId);
    const missingUnits = challenge.requiredUnitIds
      .map((unitId) => catalog && catalog.units.find((unit) => unit.id === unitId))
      .filter((unit) => (
        !unit
        || !unit.available
        || !isSubjectUnitComplete(profileId, challenge.subjectId, unit.id)
      ));
    if (missingUnits.some((unit) => !unit || !unit.available)) {
      return `${challenge.title}は、必要な単元が遊べるようになるまで準備中だよ。`;
    }
    if (missingUnits.length > 0) {
      const requiredNumbers = challenge.requiredUnitIds
        .map((unitId) => catalog.units.findIndex((unit) => unit.id === unitId) + 1)
        .filter((unitNumber) => unitNumber > 0);
      const firstUnit = requiredNumbers.length > 0 ? Math.min(...requiredNumbers) : null;
      const lastUnit = requiredNumbers.length > 0 ? Math.max(...requiredNumbers) : null;
      const rangeLabel = firstUnit === null
        ? "必要な単元"
        : firstUnit === lastUnit
          ? `${firstUnit}単元`
          : `${firstUnit}〜${lastUnit}単元`;
      return `${rangeLabel}をすべてクリアすると、${challenge.title}に進めるよ。`;
    }

    const requiredMilestoneId = (challenge.requiresMilestoneIds || []).find((milestoneId) => (
      !hasEarnedMilestoneTrophy(profileId, milestoneId)
    ));
    if (requiredMilestoneId) {
      const requiredMilestone = getMilestoneChallenge(requiredMilestoneId);
      return requiredMilestone
        ? `${requiredMilestone.title}をクリアすると、${challenge.title}に進めるよ。`
        : `${challenge.title}に進むには、先のチャレンジをクリアしよう。`;
    }

    return `${challenge.title}に進む準備中だよ。`;
  }

  function getNextSubjectItem(profileId, subjectId, completedUnitId) {
    const catalog = getUnitCatalog(subjectId);
    if (!catalog) {
      return null;
    }
    const completedIndex = catalog.units.findIndex((unit) => unit.id === completedUnitId);
    const completedUnit = catalog.units[completedIndex];
    if (
      completedIndex < 0
      || !completedUnit
      || !isSubjectUnitComplete(profileId, subjectId, completedUnitId)
    ) {
      return null;
    }

    const completedUnitNumber = completedIndex + 1;
    const nextMilestone = getMilestoneChallenges(subjectId).find((challenge) => (
      challenge.afterUnitNumber === completedUnitNumber
      && !hasEarnedMilestoneTrophy(profileId, challenge.id)
    ));
    if (nextMilestone) {
      const availability = getMilestoneAvailability(profileId, nextMilestone);
      return availability.canAttempt
        ? { type: "milestone", challenge: nextMilestone }
        : {
          type: "locked",
          message: getMilestoneUnlockGuidance(profileId, nextMilestone),
        };
    }

    const nextUnit = catalog.units[completedIndex + 1];
    if (!nextUnit) {
      return null;
    }
    if (!nextUnit.available) {
      return {
        type: "locked",
        message: `${nextUnit.name}は準備中だよ。単元一覧から遊べる単元をえらんでね。`,
      };
    }
    if (!isSubjectUnitUnlocked(profileId, subjectId, nextUnit)) {
      return {
        type: "locked",
        message: getUnitUnlockHint(nextUnit),
      };
    }

    return { type: "unit", unit: nextUnit };
  }

  function renderUnitResultNextAction({
    profileId,
    subjectId,
    unitId,
    unitComplete,
    container,
    nextButton,
    returnButton,
    guidance,
  }) {
    const nextItem = unitComplete
      ? getNextSubjectItem(profileId, subjectId, unitId)
      : null;
    const canContinue = Boolean(
      nextItem && (nextItem.type === "unit" || nextItem.type === "milestone"),
    );
    nextButton.hidden = !canContinue;
    nextButton.dataset.nextItemType = canContinue ? nextItem.type : "";
    nextButton.textContent = canContinue
      ? nextItem.type === "milestone"
        ? "チャレンジテストへ"
        : "次の単元へ"
      : "";
    guidance.hidden = !nextItem || nextItem.type !== "locked";
    guidance.textContent = guidance.hidden ? "" : nextItem.message;
    container.classList.toggle("has-next-item", canContinue);

    returnButton.classList.toggle("button", !canContinue);
    returnButton.classList.toggle("primary-button", !canContinue);
    returnButton.classList.toggle("small-secondary-button", canContinue);
  }

  function navigateToNextSubjectItem(subjectId, unitId) {
    const nextItem = getNextSubjectItem(appData.selectedProfileId, subjectId, unitId);
    if (!nextItem || nextItem.type === "locked") {
      openUnitScreen(subjectId);
      return;
    }
    activeSubjectId = subjectId;
    if (nextItem.type === "milestone") {
      if (subjectId === "math") {
        startMathMilestoneChallenge(nextItem.challenge.id);
      } else if (subjectId === "programming") {
        startProgrammingMilestoneChallenge(nextItem.challenge.id);
      } else {
        openUnitScreen(subjectId);
      }
      return;
    }

    const catalog = getUnitCatalog(subjectId);
    if (catalog && catalog.activityType === "staged-math") {
      openStageScreen(nextItem.unit.id);
    } else if (catalog && catalog.activityType === "japanese-learning") {
      openJapaneseUnit(nextItem.unit.id);
    } else if (catalog && catalog.activityType === "function-block") {
      openProgrammingScreen(nextItem.unit.id);
    } else {
      openUnitScreen(subjectId);
    }
  }

  function createMilestoneCard(profileId, challenge) {
    const state = getMilestoneAvailability(profileId, challenge);
    const statusClass = state.passed
      ? "is-complete"
      : !state.poolReady
        ? "is-preparing"
        : state.canAttempt
          ? "is-ready"
          : "is-locked";
    const card = createElement("button", `unit-card milestone-card ${statusClass}`);
    card.type = "button";
    card.dataset.milestoneId = challenge.id;
    card.disabled = !state.canAttempt;

    const header = createElement("span", "unit-card-header");
    const statusText = state.passed
      ? "🏆 トロフィー"
      : !state.poolReady
        ? "準備中"
        : state.canAttempt
          ? "チャレンジ"
          : "ロック中";
    header.append(
      createElement("span", "unit-grade-mark", `${challenge.afterUnitNumber}単元`),
      createElement("span", `unit-status ${statusClass}`, statusText),
    );
    const progressText = !state.poolReady
      ? "チャレンジ問題を準備中だよ"
      : state.progress && Number.isInteger(state.progress.attempts) && state.progress.attempts > 0
        ? `チャレンジ ${state.progress.attempts}回・前回 ${state.progress.latestScore || 0} / ${challenge.questionCount}`
        : state.canAttempt
          ? `${challenge.questionCount}もんにチャレンジ`
          : `${challenge.afterUnitNumber}単元をクリアすると挑戦できるよ`;
    card.append(
      header,
      createElement("span", "milestone-kind-label", "🏆 まとめチャレンジ"),
      createElement("span", "unit-name", challenge.title),
      createElement("span", "unit-description", challenge.description),
      createElement("span", "unit-progress", progressText),
    );
    return card;
  }

  function getArchivedUnitRanges(profileId, subjectId, units) {
    const archivedUnitIds = new Set();
    const archivedMilestoneIds = new Set();
    const rangesById = new Map();
    const challenges = getMilestoneChallenges(subjectId)
      .slice()
      .sort((first, second) => first.afterUnitNumber - second.afterUnitNumber);

    challenges.forEach((challenge) => {
      if (!hasEarnedMilestoneTrophy(profileId, challenge.id)) {
        return;
      }

      const rangeStart = Math.floor((challenge.afterUnitNumber - 1) / 10) * 10 + 1;
      const rangeEnd = rangeStart + 9;
      const clearedUnits = units.filter((unit, index) => {
        const unitNumber = index + 1;
        return unitNumber >= rangeStart
          && unitNumber <= Math.min(rangeEnd, challenge.afterUnitNumber)
          && isSubjectUnitComplete(profileId, subjectId, unit.id);
      });
      if (clearedUnits.length === 0) {
        return;
      }

      const rangeId = `${rangeStart}-${rangeEnd}`;
      if (!rangesById.has(rangeId)) {
        rangesById.set(rangeId, {
          id: rangeId,
          start: rangeStart,
          end: rangeEnd,
          units: [],
          milestoneIds: [],
        });
      }
      const range = rangesById.get(rangeId);
      clearedUnits.forEach((unit) => {
        if (!range.units.some((existing) => existing.id === unit.id)) {
          range.units.push(unit);
          archivedUnitIds.add(unit.id);
        }
      });
      range.milestoneIds.push(challenge.id);
      archivedMilestoneIds.add(challenge.id);
    });

    return {
      archivedUnitIds,
      archivedMilestoneIds,
      ranges: Array.from(rangesById.values())
        .map((range) => ({
          ...range,
          units: range.units.sort((first, second) => units.indexOf(first) - units.indexOf(second)),
          milestones: range.milestoneIds
            .map((milestoneId) => getMilestoneChallenge(milestoneId))
            .filter(Boolean),
        }))
        .sort((first, second) => second.start - first.start),
    };
  }

  function getUnitGroupLabel(unit, subjectId) {
    if (Number.isInteger(unit.grade)) {
      return `${unit.grade}年生`;
    }
    return unit.groupLabel || (subjectId === "programming" ? "プログラミング" : "単元");
  }

  function renderUnitGroups(container, profileId, subjectId, units, allUnits, milestones, createCard) {
    const groups = new Map();
    const renderedMilestoneIds = new Set();
    units.forEach((unit) => {
      const label = getUnitGroupLabel(unit, subjectId);
      if (!groups.has(label)) {
        groups.set(label, []);
      }
      groups.get(label).push(unit);
    });

    groups.forEach((groupUnits, label) => {
      const group = createElement("section", "unit-group");
      const heading = createElement("h2", "grade-heading", label);
      const grid = createElement("div", "unit-grid");

      groupUnits.forEach((unit) => {
        grid.append(createCard(unit, profileId, subjectId));
        const unitNumber = allUnits.indexOf(unit) + 1;
        milestones
          .filter((challenge) => challenge.afterUnitNumber === unitNumber)
          .forEach((challenge) => {
            grid.append(createMilestoneCard(profileId, challenge));
            renderedMilestoneIds.add(challenge.id);
          });
      });

      group.append(heading, grid);
      container.append(group);
    });

    const unplacedMilestones = milestones.filter((challenge) => (
      !renderedMilestoneIds.has(challenge.id)
    ));
    if (unplacedMilestones.length > 0) {
      const group = createElement("section", "unit-group");
      const grid = createElement("div", "unit-grid");
      unplacedMilestones.forEach((challenge) => {
        grid.append(createMilestoneCard(profileId, challenge));
      });
      group.append(createElement("h2", "grade-heading", "チャレンジ"), grid);
      container.append(group);
    }
  }

  function renderSubjectUnitList(container, profileId, subjectId, units, createCard) {
    container.replaceChildren();
    const challenges = getMilestoneChallenges(subjectId);
    const backlog = getArchivedUnitRanges(profileId, subjectId, units);
    const activeUnits = units.filter((unit) => !backlog.archivedUnitIds.has(unit.id));
    const activeMilestones = challenges.filter((challenge) => (
      !backlog.archivedMilestoneIds.has(challenge.id)
    ));

    const activeSection = createElement("section", "active-unit-section");
    activeSection.setAttribute("aria-label", "現在の単元");
    if (activeUnits.length > 0) {
      renderUnitGroups(
        activeSection,
        profileId,
        subjectId,
        activeUnits,
        units,
        activeMilestones,
        createCard,
      );
    } else {
      activeSection.append(
        createElement("p", "unit-list-empty-state", "つぎの単元をじゅんび中だよ。"),
      );
    }
    container.append(activeSection);

    if (backlog.ranges.length === 0) {
      return;
    }

    const backlogSection = createElement("section", "unit-backlog");
    backlogSection.setAttribute("aria-labelledby", `${subjectId}-unit-backlog-title`);
    backlogSection.append(
      createElement("h2", "grade-heading unit-backlog-heading", "これまでの単元"),
    );
    backlogSection.querySelector(".grade-heading").id = `${subjectId}-unit-backlog-title`;

    backlog.ranges.forEach((range) => {
      const details = createElement("details", "unit-backlog-range");
      details.dataset.unitRange = range.id;
      const summary = createElement("summary", "unit-backlog-range-summary");
      const rangeTitle = createElement("span", "unit-backlog-range-title", `${range.start}〜${range.end}単元`);
      const completionText = `${range.units.length}単元クリア`;
      const trophyText = `🏆 トロフィー ${range.milestones.length}こ`;
      const icon = createElement("span", "unit-backlog-range-icon", "🗂");
      icon.setAttribute("aria-hidden", "true");
      summary.append(
        icon,
        rangeTitle,
        createElement(
          "span",
          "unit-backlog-range-progress",
          `${completionText}・${trophyText}`,
        ),
      );
      details.append(summary);
      renderUnitGroups(
        details,
        profileId,
        subjectId,
        range.units,
        units,
        range.milestones,
        createCard,
      );
      backlogSection.append(details);
    });
    container.append(backlogSection);
  }

  function renderMathUnits(profileId, units) {
    renderSubjectUnitList(
      elements.mathUnitList,
      profileId,
      "math",
      units,
      createUnitCard,
    );
  }

  function createProgrammingUnitCard(unit, profileId) {
    return createUnitCard(unit, profileId, "programming");
  }

  function renderProgrammingUnits(profileId, units) {
    renderSubjectUnitList(
      elements.programmingUnitList,
      profileId,
      "programming",
      units,
      createProgrammingUnitCard,
    );
  }

  function renderJapaneseUnits(profileId, units) {
    renderSubjectUnitList(
      elements.japaneseUnitList,
      profileId,
      "japanese",
      units,
      createUnitCard,
    );
  }

  function getCurrentJapaneseUnit() {
    const catalog = getUnitCatalog("japanese");
    const unit = catalog && catalog.units.find((item) => item.id === japaneseState.unitId);
    if (!unit || unit.activityType !== "japanese-learning") {
      throw new Error(`Unknown active Japanese unit: ${japaneseState.unitId}`);
    }
    return unit;
  }

  function getCurrentJapaneseQuestionSet() {
    return requireJapaneseQuestionSet(getCurrentJapaneseUnit());
  }

  function getCurrentJapaneseSet() {
    const questionSet = getCurrentJapaneseQuestionSet();
    const set = questionSet.sets[japaneseState.setIndex];
    if (!set) {
      throw new Error(`Unknown Japanese set index: ${japaneseState.setIndex}`);
    }
    return set;
  }

  function getCurrentJapaneseQuestion() {
    const set = getCurrentJapaneseSet();
    const question = set.questions[japaneseState.questionIndex];
    if (!question) {
      throw new Error(`Unknown Japanese question index: ${japaneseState.questionIndex}`);
    }
    return question;
  }

  function appendJapaneseContent(parent, content) {
    const appendSegment = (segment) => {
      if (typeof segment === "string") {
        parent.append(document.createTextNode(segment));
        return;
      }
      if (isRecord(segment) && typeof segment.text === "string") {
        parent.append(document.createTextNode(segment.text));
        return;
      }
      if (
        isRecord(segment)
        && typeof segment.base === "string"
        && typeof segment.reading === "string"
      ) {
        const rubyText = document.createElement("ruby");
        rubyText.append(document.createTextNode(segment.base));
        const reading = createElement("rt", "", segment.reading);
        rubyText.append(reading);
        parent.append(rubyText);
        return;
      }
      throw new Error("Unsupported Japanese rich-text segment.");
    };

    if (typeof content === "string") {
      parent.append(document.createTextNode(content));
      return;
    }
    if (!Array.isArray(content)) {
      throw new Error("Unsupported Japanese content text.");
    }
    content.forEach(appendSegment);
  }

  function getJapaneseMaterial(set, question) {
    if (!question.materialId) {
      return null;
    }
    const material = (set.materials || []).find((item) => item.id === question.materialId);
    if (!material) {
      throw new Error(`Unknown Japanese material: ${question.materialId}`);
    }
    return material;
  }

  function getJapaneseEvidencePartForTarget(question, targetId) {
    return question.responseParts.find((part) => (
      part.type === "text-evidence-choice"
      && part.options.some((option) => option.targetId === targetId)
    )) || null;
  }

  function isJapaneseEvidenceTargetSelected(question, targetId) {
    return question.responseParts.some((part) => (
      part.type === "text-evidence-choice"
      && part.options.some((option) => (
        option.targetId === targetId
        && japaneseState.answers[part.id] === option.id
      ))
    ));
  }

  function updateJapaneseEvidenceTargetStates(question) {
    elements.japaneseMaterialContent
      .querySelectorAll("[data-japanese-evidence-target]")
      .forEach((button) => {
        const targetId = button.dataset.japaneseEvidenceTarget;
        const available = Boolean(getJapaneseEvidencePartForTarget(question, targetId));
        button.disabled = !available || japaneseState.isCorrect;
        button.setAttribute(
          "aria-pressed",
          String(available && isJapaneseEvidenceTargetSelected(question, targetId)),
        );
        button.classList.toggle(
          "is-selected",
          available && isJapaneseEvidenceTargetSelected(question, targetId),
        );
      });
  }

  function renderJapaneseMaterial(set, question) {
    const material = getJapaneseMaterial(set, question);
    elements.japanesePracticeLayout.classList.toggle("has-material", Boolean(material));
    elements.japaneseMaterialPanel.hidden = !material;
    elements.japaneseReadingNavigation.hidden = !material;
    if (!material) {
      elements.japaneseMaterialContent.replaceChildren();
      elements.japaneseMaterialTitle.textContent = "";
      japaneseState.renderedMaterialKey = null;
      return;
    }

    const evidenceMode = question.responseParts.some(
      (part) => part.type === "text-evidence-choice",
    );
    const renderKey = `${set.id}:${material.id}:${evidenceMode}`;
    if (japaneseState.renderedMaterialKey !== renderKey) {
      const previousMaterialId = japaneseState.renderedMaterialKey
        ? japaneseState.renderedMaterialKey.split(":")[1]
        : null;
      const previousScrollTop = previousMaterialId === material.id
        ? elements.japaneseMaterialContent.scrollTop
        : 0;
      elements.japaneseMaterialTitle.textContent = material.title;
      elements.japaneseMaterialContent.replaceChildren();
      let sentenceNumber = 0;
      material.paragraphs.forEach((paragraph, paragraphIndex) => {
        const paragraphSection = createElement("section", "japanese-paragraph");
        paragraphSection.dataset.paragraphId = paragraph.id;
        const paragraphTargets = evidenceMode && question.responseParts.some((part) => (
          part.type === "text-evidence-choice"
          && part.options.some((option) => option.targetId === paragraph.id)
        ));
        if (paragraphTargets) {
          const targetButton = createElement(
            "button",
            "japanese-evidence-target japanese-paragraph-evidence",
            `段落${paragraphIndex + 1}`,
          );
          targetButton.type = "button";
          targetButton.dataset.japaneseEvidenceTarget = paragraph.id;
          targetButton.setAttribute("aria-label", `本文の${paragraphIndex + 1}段落を根拠にえらぶ`);
          paragraphSection.append(targetButton);
        }

        paragraph.sentences.forEach((sentenceRecord) => {
          sentenceNumber += 1;
          const sentenceTargets = evidenceMode && question.responseParts.some((part) => (
            part.type === "text-evidence-choice"
            && part.options.some((option) => option.targetId === sentenceRecord.id)
          ));
          const sentenceElement = createElement(
            sentenceTargets ? "button" : "p",
            sentenceTargets
              ? "japanese-reading-sentence japanese-evidence-target"
              : "japanese-reading-sentence",
          );
          if (sentenceTargets) {
            sentenceElement.type = "button";
            sentenceElement.dataset.japaneseEvidenceTarget = sentenceRecord.id;
            sentenceElement.setAttribute("aria-label", `本文の${sentenceNumber}文目を根拠にえらぶ`);
          }
          sentenceElement.dataset.sentenceId = sentenceRecord.id;
          appendJapaneseContent(sentenceElement, sentenceRecord.content);
          paragraphSection.append(sentenceElement);
        });
        elements.japaneseMaterialContent.append(paragraphSection);
      });
      elements.japaneseMaterialContent.scrollTop = previousScrollTop;
      japaneseState.renderedMaterialKey = renderKey;
    }

    updateJapaneseEvidenceTargetStates(question);
  }

  function getJapaneseReorderAnswerOrder(part) {
    if (Array.isArray(japaneseState.answers[part.id])) {
      return japaneseState.answers[part.id].slice();
    }
    return part.requiredItemCount === undefined
      ? part.items.map((item) => item.id)
      : Array(part.requiredItemCount).fill(null);
  }

  function createJapaneseReorderActions(part, item, itemText, index, order, allowReturn = false) {
    const actions = createElement("span", "japanese-reorder-actions");
    const up = createElement("button", "small-secondary-button japanese-reorder-button", "↑");
    up.type = "button";
    up.dataset.japaneseReorderPart = part.id;
    up.dataset.japaneseReorderItem = item.id;
    up.dataset.japaneseReorderDirection = "-1";
    up.disabled = index === 0;
    up.setAttribute("aria-label", `${itemText.textContent.trim()}を上へうごかす`);
    const down = createElement("button", "small-secondary-button japanese-reorder-button", "↓");
    down.type = "button";
    down.dataset.japaneseReorderPart = part.id;
    down.dataset.japaneseReorderItem = item.id;
    down.dataset.japaneseReorderDirection = "1";
    down.disabled = index === order.length - 1;
    down.setAttribute("aria-label", `${itemText.textContent.trim()}を下へうごかす`);
    actions.append(up, down);
    if (allowReturn) {
      const returnButton = createElement("button", "small-secondary-button japanese-reorder-return-button", "もどす");
      returnButton.type = "button";
      returnButton.dataset.japaneseReorderPart = part.id;
      returnButton.dataset.japaneseReorderItem = item.id;
      returnButton.dataset.japaneseReorderReturn = "";
      returnButton.setAttribute("aria-label", `${itemText.textContent.trim()}を候補にもどす`);
      actions.append(returnButton);
    }
    return actions;
  }

  function chooseJapaneseReorderItem(partId, itemId) {
    if (japaneseState.isCorrect) {
      return;
    }
    const question = getCurrentJapaneseQuestion();
    const part = question.responseParts.find((item) => item.id === partId);
    if (!part || !Number.isInteger(part.requiredItemCount) || !part.items.some((item) => item.id === itemId)) {
      throw new Error(`Unknown Japanese reorder candidate: ${partId}/${itemId}`);
    }
    const order = getJapaneseReorderAnswerOrder(part);
    if (order.includes(itemId)) {
      return;
    }
    const emptyIndex = order.indexOf(null);
    if (emptyIndex < 0) {
      japaneseState.statusMessage = `こたえのタイルは${part.requiredItemCount}つまでだよ。どれかを候補にもどしてね。`;
      elements.japanesePracticeStatus.textContent = japaneseState.statusMessage;
      return;
    }
    order[emptyIndex] = itemId;
    japaneseState.answers[part.id] = order;
    clearJapaneseAnswerFeedback();
    renderJapaneseResponseParts(question);
    japaneseState.statusMessage = `${emptyIndex + 1}ばんめに 入れたよ。`;
    elements.japanesePracticeStatus.textContent = japaneseState.statusMessage;
    elements.japaneseResponseParts
      .querySelector(
        `[data-japanese-part-id="${CSS.escape(part.id)}"] `
        + `[data-japanese-reorder-return][data-japanese-reorder-item="${CSS.escape(itemId)}"]`,
      )
      ?.focus();
  }

  function returnJapaneseReorderItem(partId, itemId) {
    if (japaneseState.isCorrect) {
      return;
    }
    const question = getCurrentJapaneseQuestion();
    const part = question.responseParts.find((item) => item.id === partId);
    if (!part || !Number.isInteger(part.requiredItemCount)) {
      throw new Error(`Unknown Japanese reorder answer: ${partId}/${itemId}`);
    }
    const order = getJapaneseReorderAnswerOrder(part);
    const selectedIndex = order.indexOf(itemId);
    if (selectedIndex < 0) {
      return;
    }
    order[selectedIndex] = null;
    japaneseState.answers[part.id] = order;
    clearJapaneseAnswerFeedback();
    renderJapaneseResponseParts(question);
    japaneseState.statusMessage = "候補にもどしたよ。";
    elements.japanesePracticeStatus.textContent = japaneseState.statusMessage;
    elements.japaneseResponseParts
      .querySelector(
        `[data-japanese-part-id="${CSS.escape(part.id)}"] `
        + `[data-japanese-reorder-select][data-japanese-reorder-item="${CSS.escape(itemId)}"]`,
      )
      ?.focus();
  }

  function renderJapaneseReorderSelection(fieldset, part) {
    const order = getJapaneseReorderAnswerOrder(part);
    if (order.length !== part.requiredItemCount) {
      throw new Error(`Invalid selected-item state for ${part.id}.`);
    }
    const selectedIds = new Set(order.filter((itemId) => itemId !== null));
    if (
      selectedIds.size !== order.filter((itemId) => itemId !== null).length
      || Array.from(selectedIds).some((itemId) => !part.items.some((item) => item.id === itemId))
    ) {
      throw new Error(`Unknown or duplicate selected item for ${part.id}.`);
    }

    const instruction = createElement(
      "p",
      "japanese-reorder-instruction",
      `候補から${part.requiredItemCount}つを えらんで、答えの順番に 入れよう。`,
    );
    instruction.id = (
      `japanese-reorder-instruction-${japaneseState.unitId}`
      + `-${japaneseState.setIndex}-${japaneseState.questionIndex}-${part.id}`
    );
    fieldset.setAttribute("aria-describedby", instruction.id);

    const answerZone = createElement("div", "japanese-reorder-zone japanese-reorder-answer-zone");
    answerZone.dataset.japaneseReorderAnswerZone = part.id;
    const answerTitle = createElement("p", "japanese-reorder-zone-title", "答えの順番");
    answerTitle.id = `${instruction.id}-answer`;
    answerZone.setAttribute("aria-labelledby", answerTitle.id);
    const answerList = createElement("ol", "japanese-reorder-list japanese-reorder-answer-list");
    answerList.dataset.japaneseReorderList = part.id;
    order.forEach((itemId, index) => {
      const slot = createElement("li", "japanese-reorder-slot");
      slot.dataset.japaneseReorderSlot = String(index);
      slot.setAttribute("aria-label", `${index + 1}ばんめの答え`);
      slot.append(createElement("span", "japanese-reorder-slot-number", String(index + 1)));
      if (itemId === null) {
        slot.append(createElement("span", "japanese-reorder-empty-slot", "ここにタイルを入れる"));
      } else {
        const item = part.items.find((candidate) => candidate.id === itemId);
        const row = createElement("div", "japanese-reorder-item japanese-reorder-answer-item");
        row.dataset.japaneseReorderPart = part.id;
        row.dataset.japaneseReorderItem = item.id;
        row.dataset.japaneseReorderRegion = "answer";
        const itemText = createElement("span", "japanese-reorder-text");
        appendJapaneseContent(itemText, item.label);
        row.append(itemText, createJapaneseReorderActions(part, item, itemText, index, order, true));
        slot.append(row);
      }
      answerList.append(slot);
    });
    answerZone.append(answerTitle, answerList);

    const candidateZone = createElement("div", "japanese-reorder-zone japanese-reorder-candidate-zone");
    candidateZone.dataset.japaneseReorderPool = part.id;
    const candidateTitle = createElement("p", "japanese-reorder-zone-title", "候補のタイル");
    candidateTitle.id = `${instruction.id}-candidates`;
    candidateZone.setAttribute("aria-labelledby", candidateTitle.id);
    const candidateList = createElement("ul", "japanese-reorder-list japanese-reorder-pool-list");
    part.items.filter((item) => !selectedIds.has(item.id)).forEach((item) => {
      const row = createElement("li", "japanese-reorder-item japanese-reorder-candidate");
      row.dataset.japaneseReorderPart = part.id;
      row.dataset.japaneseReorderItem = item.id;
      row.dataset.japaneseReorderRegion = "pool";
      const itemText = createElement("span", "japanese-reorder-text");
      appendJapaneseContent(itemText, item.label);
      const chooseButton = createElement("button", "small-secondary-button japanese-reorder-select-button", "入れる");
      chooseButton.type = "button";
      chooseButton.dataset.japaneseReorderPart = part.id;
      chooseButton.dataset.japaneseReorderItem = item.id;
      chooseButton.dataset.japaneseReorderSelect = "";
      chooseButton.disabled = selectedIds.size >= part.requiredItemCount;
      chooseButton.setAttribute("aria-label", `${itemText.textContent.trim()}を解答欄に入れる`);
      const actions = createElement("span", "japanese-reorder-actions");
      actions.append(chooseButton);
      row.append(itemText, actions);
      candidateList.append(row);
    });
    candidateZone.append(candidateTitle, candidateList);
    fieldset.append(instruction, answerZone, candidateZone);
  }

  function renderJapaneseResponseParts(question) {
    elements.japaneseResponseParts.replaceChildren();
    question.responseParts.forEach((part) => {
      const fieldset = createElement("fieldset", "japanese-response-part");
      fieldset.disabled = japaneseState.isCorrect;
      fieldset.dataset.japanesePartId = part.id;
      const legend = createElement("legend", "japanese-response-label", part.label);
      fieldset.append(legend);

      if (part.type === "single-choice" || part.type === "multi-choice") {
        const selected = japaneseState.answers[part.id];
        const selectedIds = part.type === "multi-choice" && Array.isArray(selected)
          ? selected
          : [];
        const choices = createElement("div", "japanese-choice-list");
        choices.setAttribute("role", "group");
        choices.setAttribute("aria-label", part.label);
        part.options.forEach((choice) => {
          const button = createElement("button", "japanese-choice-option");
          button.type = "button";
          button.dataset.japaneseResponsePart = part.id;
          button.dataset.japaneseOptionId = choice.id;
          const isSelected = part.type === "multi-choice"
            ? selectedIds.includes(choice.id)
            : selected === choice.id;
          button.setAttribute("aria-pressed", String(isSelected));
          button.classList.toggle("is-selected", isSelected);
          appendJapaneseContent(button, choice.label);
          choices.append(button);
        });
        fieldset.append(choices);
      } else if (part.type === "reorder") {
        if (part.requiredItemCount !== undefined) {
          renderJapaneseReorderSelection(fieldset, part);
        } else {
          const order = getJapaneseReorderAnswerOrder(part);
          const list = createElement("ol", "japanese-reorder-list");
          list.dataset.japaneseReorderPart = part.id;
          order.forEach((itemId, index) => {
            const item = part.items.find((candidate) => candidate.id === itemId);
            if (!item) {
              throw new Error(`Unknown Japanese reorder item: ${itemId}`);
            }
            const row = createElement("li", "japanese-reorder-item");
            row.dataset.japaneseReorderPart = part.id;
            row.dataset.japaneseReorderItem = item.id;
            row.dataset.japaneseReorderRegion = "answer";
            const itemText = createElement("span", "japanese-reorder-text");
            appendJapaneseContent(itemText, item.label);
            row.append(itemText, createJapaneseReorderActions(part, item, itemText, index, order));
            list.append(row);
          });
          const instruction = createElement(
            "p",
            "japanese-reorder-instruction",
            "タイルをドラッグするか、↑↓ボタンで ならべかえよう。",
          );
          instruction.id = (
            `japanese-reorder-instruction-${japaneseState.unitId}`
            + `-${japaneseState.setIndex}-${japaneseState.questionIndex}-${part.id}`
          );
          fieldset.setAttribute("aria-describedby", instruction.id);
          fieldset.append(instruction, list);
        }
      } else if (part.type === "fill-blank") {
        const values = isRecord(japaneseState.answers[part.id])
          ? japaneseState.answers[part.id]
          : {};
        const slots = createElement("div", "japanese-fill-blank-list");
        part.slots.forEach((slot) => {
          const label = createElement("label", "japanese-fill-blank-slot");
          label.append(createElement("span", "", slot.label));
          const input = createElement("input", "japanese-fill-blank-input");
          input.type = "text";
          input.autocomplete = "off";
          input.value = typeof values[slot.id] === "string" ? values[slot.id] : "";
          input.dataset.japaneseFillPart = part.id;
          input.dataset.japaneseFillSlot = slot.id;
          input.setAttribute("aria-label", slot.label);
          input.disabled = japaneseState.isCorrect;
          label.append(input);
          slots.append(label);
        });
        fieldset.append(slots);
      } else if (part.type === "text-evidence-choice") {
        const instruction = createElement(
          "p",
          "japanese-evidence-instruction",
          "本文の文をタップするか、下のボタンで根拠をえらぼう。",
        );
        const selectedId = japaneseState.answers[part.id];
        const selectedOption = part.options.find((item) => item.id === selectedId);
        const selectedText = createElement(
          "p",
          "japanese-evidence-selection",
          selectedOption ? `えらんだ根拠：${selectedOption.label}` : "根拠はまだえらんでいません。",
        );
        const choices = createElement("div", "japanese-evidence-choices");
        part.options.forEach((item) => {
          const button = createElement("button", "small-secondary-button japanese-evidence-choice", item.label);
          button.type = "button";
          button.dataset.japaneseResponsePart = part.id;
          button.dataset.japaneseOptionId = item.id;
          button.setAttribute("aria-pressed", String(selectedId === item.id));
          button.classList.toggle("is-selected", selectedId === item.id);
          choices.append(button);
        });
        fieldset.append(instruction, selectedText, choices);
      } else {
        throw new Error(`Unsupported Japanese response type: ${part.type}`);
      }
      elements.japaneseResponseParts.append(fieldset);
    });
  }

  function setJapaneseHintExpanded(expanded) {
    japaneseState.hintExpanded = expanded;
    elements.japaneseHintToggle.setAttribute("aria-expanded", String(expanded));
    elements.japaneseHintPanel.hidden = !expanded;
  }

  function setJapaneseFeedback(message, type = "neutral") {
    elements.japaneseFeedback.textContent = message;
    elements.japaneseFeedback.classList.remove(
      "is-correct",
      "is-incorrect",
      "is-warning",
    );
    if (type !== "neutral") {
      elements.japaneseFeedback.classList.add(`is-${type}`);
    }
  }

  function clearJapaneseAnswerFeedback() {
    japaneseState.statusMessage = "";
    japaneseState.feedbackMessage = "";
    setJapaneseFeedback("");
    elements.japanesePracticeStatus.textContent = "";
  }

  function getJapaneseRunCompletedSetIds(questionSet) {
    if (japaneseState.replayingCompletedUnit) {
      return japaneseState.replayCompletedSetIds.slice();
    }
    return getCompletedJapaneseSets(
      getJapaneseUnitProgress(japaneseState.profileId, japaneseState.unitId),
      questionSet,
    );
  }

  function renderJapanesePractice(focusTarget = null) {
    const profile = appData.profiles.find((item) => item.id === japaneseState.profileId);
    if (!profile) {
      throw new Error(`Unknown Japanese profile: ${japaneseState.profileId}`);
    }
    const unit = getCurrentJapaneseUnit();
    const questionSet = getCurrentJapaneseQuestionSet();
    const set = getCurrentJapaneseSet();
    const question = getCurrentJapaneseQuestion();
    const durableCompletedSets = getCompletedJapaneseSets(
      getJapaneseUnitProgress(japaneseState.profileId, japaneseState.unitId),
      questionSet,
    );
    const material = getJapaneseMaterial(set, question);

    renderProfileName(elements.japaneseProfileLabel, profile, "さん");
    elements.japaneseTitle.textContent = unit.name;
    elements.japaneseDescription.textContent = unit.description;
    elements.japaneseUnitProgressCopy.textContent = (
      `${durableCompletedSets.length} / ${questionSet.sets.length} セットクリア`
    );
    elements.japaneseUnitProgress.setAttribute("aria-valuemax", String(questionSet.sets.length));
    elements.japaneseUnitProgress.setAttribute("aria-valuenow", String(durableCompletedSets.length));
    elements.japaneseUnitProgress.setAttribute(
      "aria-valuetext",
      `${questionSet.sets.length}セット中、${durableCompletedSets.length}セットクリア`,
    );
    elements.japaneseUnitProgressFill.style.width = (
      `${(durableCompletedSets.length / questionSet.sets.length) * 100}%`
    );
    elements.japaneseSetCount.textContent = `セット ${set.number} / ${questionSet.sets.length}・${set.title}`;
    elements.japaneseQuestionCount.textContent = `問題 ${question.number} / ${set.questions.length}`;
    elements.japaneseQuestionTitle.textContent = `もんだい ${question.number}`;
    elements.japaneseQuestionPrompt.replaceChildren();
    appendJapaneseContent(elements.japaneseQuestionPrompt, question.prompt);
    elements.japaneseHintText.textContent = question.hint;
    elements.japaneseHintToggle.setAttribute(
      "aria-expanded",
      String(japaneseState.hintExpanded),
    );
    elements.japaneseHintPanel.hidden = !japaneseState.hintExpanded;
    renderJapaneseMaterial(set, question);
    renderJapaneseResponseParts(question);
    elements.japaneseSubmitButton.hidden = japaneseState.isCorrect;
    elements.japaneseSubmitButton.disabled = japaneseState.isCorrect;
    elements.japaneseNextButton.hidden = !japaneseState.isCorrect;
    const isLastQuestion = japaneseState.questionIndex === set.questions.length - 1;
    const runCompleted = getJapaneseRunCompletedSetIds(questionSet);
    const willCompleteUnit = isLastQuestion
      && !runCompleted.includes(set.id)
      && runCompleted.length + 1 === questionSet.sets.length;
    elements.japaneseNextButton.textContent = !isLastQuestion
      ? "つぎの問題へ"
      : willCompleteUnit
        ? "単元のけっかを見る"
        : "つぎのセットへ";
    setJapaneseFeedback(
      japaneseState.feedbackMessage || "",
      japaneseState.isCorrect
        ? "correct"
        : japaneseState.feedbackMessage
          ? "incorrect"
          : "neutral",
    );
    elements.japanesePracticeStatus.textContent = japaneseState.statusMessage || "";
    if (focusTarget === "material" && material) {
      elements.japaneseMaterialTitle.focus();
    } else if (focusTarget === "question") {
      elements.japaneseQuestionTitle.focus();
    }
  }

  function openJapaneseUnit(unitId) {
    const catalog = getUnitCatalog("japanese");
    const unit = catalog && catalog.units.find((item) => item.id === unitId);
    if (!unit || !unit.available || !isSubjectUnitUnlocked(appData.selectedProfileId, "japanese", unit)) {
      return;
    }
    const questionSet = requireJapaneseQuestionSet(unit);
    const progress = getJapaneseUnitProgress(appData.selectedProfileId, unit.id);
    const completedSets = getCompletedJapaneseSets(progress, questionSet);
    const unitWasComplete = isJapaneseUnitComplete(progress, questionSet);
    japaneseState.profileId = appData.selectedProfileId;
    japaneseState.unitId = unit.id;
    japaneseState.contentId = unit.contentId;
    japaneseState.replayingCompletedUnit = unitWasComplete;
    japaneseState.replayCompletedSetIds = [];
    japaneseState.setIndex = unitWasComplete
      ? 0
      : questionSet.sets.findIndex((set) => !completedSets.includes(set.id));
    if (japaneseState.setIndex < 0) {
      throw new Error(`No incomplete Japanese set is available for ${unit.id}.`);
    }
    japaneseState.questionIndex = 0;
    japaneseState.answers = {};
    japaneseState.hintExpanded = false;
    japaneseState.isCorrect = false;
    japaneseState.feedbackMessage = "";
    japaneseState.statusMessage = "";
    japaneseState.setCompletionRecorded = false;
    japaneseState.renderedMaterialKey = null;
    activeSubjectId = "japanese";
    renderJapanesePractice();
    showScreen(elements.japanesePracticeScreen);
    elements.japaneseTitle.focus();
    window.scrollTo(0, 0);
  }

  function recordJapaneseSetCompletion() {
    const questionSet = getCurrentJapaneseQuestionSet();
    const set = getCurrentJapaneseSet();
    const nextData = copyAppData();
    const profileId = japaneseState.profileId;
    if (!isRecord(nextData.progress[profileId])) {
      nextData.progress[profileId] = {};
    }
    if (!isRecord(nextData.progress[profileId].japanese)) {
      nextData.progress[profileId].japanese = {};
    }
    const existing = isRecord(nextData.progress[profileId].japanese[japaneseState.unitId])
      ? nextData.progress[profileId].japanese[japaneseState.unitId]
      : {};
    const completedSets = new Set(
      getCompletedJapaneseSets(existing, questionSet),
    );
    const newlyCompleted = !completedSets.has(set.id);
    completedSets.add(set.id);
    const completedSetIds = questionSet.sets
      .filter((item) => completedSets.has(item.id))
      .map((item) => item.id);
    const completed = completedSetIds.length === questionSet.sets.length;
    const now = new Date().toISOString();
    nextData.progress[profileId].japanese[japaneseState.unitId] = {
      ...existing,
      attempts: (Number.isInteger(existing.attempts) ? existing.attempts : 0)
        + Number(newlyCompleted),
      bestScore: Math.max(
        Number.isInteger(existing.bestScore) ? existing.bestScore : 0,
        completedSetIds.length,
      ),
      latestScore: completedSetIds.length,
      completedSets: completedSetIds,
      completed,
      lastPlayedAt: now,
    };
    persistAppData(nextData);
    japaneseState.setCompletionRecorded = true;
    return completedSetIds;
  }

  function showJapaneseUnitResult() {
    const unit = getCurrentJapaneseUnit();
    const questionSet = getCurrentJapaneseQuestionSet();
    const progress = getJapaneseUnitProgress(japaneseState.profileId, japaneseState.unitId);
    const completedSets = getCompletedJapaneseSets(progress, questionSet);
    if (!isJapaneseUnitComplete(progress, questionSet)) {
      throw new Error("Cannot show Japanese unit results before every set is complete.");
    }
    elements.japaneseResultTitle.textContent = `${unit.name}・ぜんぶクリア！`;
    elements.japaneseResultSummary.textContent = `${questionSet.sets.length}つのセットをクリアしたよ。`;
    elements.japaneseResultSetsCleared.textContent = String(completedSets.length);
    elements.japaneseResultSetsTotal.textContent = String(questionSet.sets.length);
    elements.japaneseResultBadge.hidden = false;
    renderUnitResultNextAction({
      profileId: japaneseState.profileId,
      subjectId: "japanese",
      unitId: unit.id,
      unitComplete: true,
      container: elements.japaneseResultActions,
      nextButton: elements.japaneseNextItemButton,
      returnButton: elements.japaneseResultReturnButton,
      guidance: elements.japaneseNextItemGuidance,
    });
    showScreen(elements.japaneseResultScreen);
    elements.japaneseResultTitle.focus();
    window.scrollTo(0, 0);
  }

  function advanceJapaneseQuestion() {
    if (!japaneseState.isCorrect) {
      return;
    }
    const questionSet = getCurrentJapaneseQuestionSet();
    const set = getCurrentJapaneseSet();
    if (japaneseState.questionIndex < set.questions.length - 1) {
      japaneseState.questionIndex += 1;
      japaneseState.answers = {};
      japaneseState.hintExpanded = false;
      japaneseState.isCorrect = false;
      japaneseState.feedbackMessage = "";
      japaneseState.statusMessage = "";
      renderJapanesePractice("question");
      return;
    }

    if (!japaneseState.setCompletionRecorded) {
      const completedSetIds = recordJapaneseSetCompletion();
      if (japaneseState.replayingCompletedUnit) {
        if (!japaneseState.replayCompletedSetIds.includes(set.id)) {
          japaneseState.replayCompletedSetIds.push(set.id);
        }
      } else {
        japaneseState.replayCompletedSetIds = completedSetIds;
      }
    }
    const completedForRun = japaneseState.replayingCompletedUnit
      ? japaneseState.replayCompletedSetIds
      : getCompletedJapaneseSets(
        getJapaneseUnitProgress(japaneseState.profileId, japaneseState.unitId),
        questionSet,
      );
    if (completedForRun.length === questionSet.sets.length) {
      showJapaneseUnitResult();
      return;
    }

    const nextIndex = questionSet.sets.findIndex((candidate) => (
      !completedForRun.includes(candidate.id)
    ));
    if (nextIndex < 0) {
      throw new Error(`No incomplete Japanese set remains for ${japaneseState.unitId}.`);
    }
    japaneseState.setIndex = nextIndex;
    japaneseState.questionIndex = 0;
    japaneseState.answers = {};
    japaneseState.hintExpanded = false;
    japaneseState.isCorrect = false;
    japaneseState.feedbackMessage = "";
    japaneseState.statusMessage = "セットをクリアしたよ。つぎのセットへ進もう。";
    japaneseState.setCompletionRecorded = false;
    renderJapanesePractice("material");
  }

  function getJapaneseResponseCheck(question) {
    let incompletePart = null;
    let correct = true;
    question.responseParts.forEach((part) => {
      if (incompletePart) {
        return;
      }
      const answer = japaneseState.answers[part.id];
      if (part.type === "single-choice") {
        if (typeof answer !== "string") {
          incompletePart = part;
          return;
        }
        correct = correct && part.acceptedOptionIds.includes(answer);
        return;
      }
      if (part.type === "multi-choice") {
        if (!Array.isArray(answer) || answer.length < part.minSelections) {
          incompletePart = part;
          return;
        }
        if (answer.length > part.maxSelections) {
          incompletePart = part;
          return;
        }
        const normalizedAnswer = answer.slice().sort().join("|");
        const accepted = part.acceptedOptionSets.some((set) => (
          set.slice().sort().join("|") === normalizedAnswer
        ));
        correct = correct && accepted;
        return;
      }
      if (part.type === "reorder") {
        const answerLength = part.requiredItemCount === undefined
          ? part.items.length
          : part.requiredItemCount;
        const itemIds = new Set(part.items.map((item) => item.id));
        if (
          !Array.isArray(answer)
          || answer.length !== answerLength
          || answer.some((itemId) => typeof itemId !== "string" || !itemIds.has(itemId))
          || new Set(answer).size !== answer.length
        ) {
          incompletePart = part;
          return;
        }
        const order = answer;
        correct = correct && part.acceptedOrders.some((accepted) => (
          accepted.length === order.length
          && accepted.every((itemId, index) => itemId === order[index])
        ));
        return;
      }
      if (part.type === "fill-blank") {
        const values = isRecord(answer) ? answer : {};
        if (part.slots.some((slot) => (
          typeof values[slot.id] !== "string" || values[slot.id].trim().length === 0
        ))) {
          incompletePart = part;
          return;
        }
        correct = correct && part.slots.every((slot) => {
          const value = values[slot.id].normalize("NFKC").replace(/\s+/g, "");
          return slot.acceptedAnswers.some((accepted) => (
            accepted.normalize("NFKC").replace(/\s+/g, "") === value
          ));
        });
        return;
      }
      if (part.type === "text-evidence-choice") {
        if (typeof answer !== "string") {
          incompletePart = part;
          return;
        }
        correct = correct && part.acceptedOptionIds.includes(answer);
        return;
      }
      throw new Error(`Unsupported Japanese response type: ${part.type}`);
    });
    return { incompletePart, correct: !incompletePart && correct };
  }

  function focusJapaneseResponsePart(part) {
    if (!part) {
      return;
    }
    const fieldset = Array.from(
      elements.japaneseResponseParts.querySelectorAll("[data-japanese-part-id]"),
    ).find((item) => item.dataset.japanesePartId === part.id);
    if (!fieldset) {
      return;
    }
    const control = fieldset.querySelector(
      "input, button:not(:disabled), [aria-pressed]",
    );
    control?.focus();
  }

  function submitJapaneseAnswer() {
    if (japaneseState.isCorrect) {
      return;
    }
    const question = getCurrentJapaneseQuestion();
    const check = getJapaneseResponseCheck(question);
    if (check.incompletePart) {
      japaneseState.feedbackMessage = "";
      japaneseState.statusMessage = "まだ答えが入っていないところがあるよ。答えをえらんでね。";
      setJapaneseFeedback("");
      elements.japanesePracticeStatus.textContent = japaneseState.statusMessage;
      focusJapaneseResponsePart(check.incompletePart);
      return;
    }

    japaneseState.statusMessage = "";
    if (!check.correct) {
      japaneseState.feedbackMessage = question.feedback.incorrect;
      setJapaneseFeedback(japaneseState.feedbackMessage, "incorrect");
      setJapaneseHintExpanded(true);
      renderJapanesePractice();
      elements.japanesePracticeStatus.textContent = japaneseState.feedbackMessage;
      return;
    }

    japaneseState.isCorrect = true;
    japaneseState.feedbackMessage = question.feedback.correct;
    japaneseState.statusMessage = "";
    void playCorrectSound();
    setJapaneseFeedback(japaneseState.feedbackMessage, "correct");
    const set = getCurrentJapaneseSet();
    if (
      japaneseState.questionIndex === set.questions.length - 1
      && !japaneseState.setCompletionRecorded
    ) {
      const completedSetIds = recordJapaneseSetCompletion();
      if (japaneseState.replayingCompletedUnit) {
        if (!japaneseState.replayCompletedSetIds.includes(set.id)) {
          japaneseState.replayCompletedSetIds.push(set.id);
        }
      } else {
        japaneseState.replayCompletedSetIds = completedSetIds;
      }
      japaneseState.setCompletionRecorded = true;
    }
    renderJapanesePractice();
    elements.japanesePracticeStatus.textContent = japaneseState.feedbackMessage;
    elements.japaneseNextButton.focus();
  }

  function chooseJapaneseOption(partId, optionId) {
    if (japaneseState.isCorrect) {
      return;
    }
    const question = getCurrentJapaneseQuestion();
    const part = question.responseParts.find((item) => item.id === partId);
    if (!part || !part.options.some((option) => option.id === optionId)) {
      throw new Error(`Unknown Japanese response option: ${partId}/${optionId}`);
    }
    if (part.type === "multi-choice") {
      const selected = Array.isArray(japaneseState.answers[part.id])
        ? japaneseState.answers[part.id].slice()
        : [];
      if (!selected.includes(optionId) && selected.length >= part.maxSelections) {
        japaneseState.statusMessage = `えらべるのは${part.maxSelections}つまでだよ。えらんだものを見なおしてね。`;
        elements.japanesePracticeStatus.textContent = japaneseState.statusMessage;
        return;
      }
      japaneseState.answers[part.id] = selected.includes(optionId)
        ? selected.filter((item) => item !== optionId)
        : [...selected, optionId];
    } else {
      japaneseState.answers[part.id] = optionId;
    }
    const fieldset = Array.from(
      elements.japaneseResponseParts.querySelectorAll("[data-japanese-part-id]"),
    ).find((item) => item.dataset.japanesePartId === part.id);
    const values = Array.isArray(japaneseState.answers[part.id])
      ? japaneseState.answers[part.id]
      : [japaneseState.answers[part.id]];
    fieldset?.querySelectorAll("[data-japanese-option-id]").forEach((button) => {
      const selected = values.includes(button.dataset.japaneseOptionId);
      button.setAttribute("aria-pressed", String(selected));
      button.classList.toggle("is-selected", selected);
    });
    if (part.type === "text-evidence-choice") {
      const option = part.options.find((item) => item.id === optionId);
      elements.japaneseResponseParts
        .querySelectorAll("[data-japanese-evidence-choice]")
        .forEach((button) => {
          const selected = button.dataset.japaneseOptionId === optionId
            && button.dataset.japanesePartId === partId;
          button.setAttribute("aria-pressed", String(selected));
          button.classList.toggle("is-selected", selected);
        });
      if (option) {
        updateJapaneseEvidenceTargetStates(question);
      }
    }
    clearJapaneseAnswerFeedback();
  }

  function handleJapaneseReorder(event) {
    const button = event.target.closest("[data-japanese-reorder-direction]");
    if (!button || japaneseState.isCorrect) {
      return;
    }
    const partId = button.dataset.japaneseReorderPart;
    const itemId = button.dataset.japaneseReorderItem;
    const direction = Number(button.dataset.japaneseReorderDirection);
    const question = getCurrentJapaneseQuestion();
    const part = question.responseParts.find((item) => item.id === partId);
    if (!part || part.type !== "reorder" || ![-1, 1].includes(direction)) {
      throw new Error("Invalid Japanese reorder action.");
    }
    const order = getJapaneseReorderAnswerOrder(part);
    const index = order.indexOf(itemId);
    const nextIndex = index + direction;
    if (index < 0 || nextIndex < 0 || nextIndex >= order.length) {
      return;
    }
    [order[index], order[nextIndex]] = [order[nextIndex], order[index]];
    japaneseState.answers[partId] = order;
    clearJapaneseAnswerFeedback();
    renderJapaneseResponseParts(question);
    const movedRow = elements.japaneseResponseParts.querySelector(
      `[data-japanese-reorder-item="${CSS.escape(itemId)}"]`,
    );
    movedRow
      ?.querySelector(`[data-japanese-reorder-direction="${-direction}"]:not(:disabled)`)
      ?.focus();
  }

  function getJapaneseReorderDropPosition(drag, clientX, clientY) {
    const part = getCurrentJapaneseQuestion().responseParts.find((item) => item.id === drag.partId);
    if (!part || part.type !== "reorder") {
      return null;
    }
    if (part.requiredItemCount !== undefined) {
      const answerZone = drag.fieldset.querySelector(".japanese-reorder-answer-zone");
      const poolZone = drag.fieldset.querySelector(".japanese-reorder-candidate-zone");
      const isInside = (element) => {
        const rect = element?.getBoundingClientRect();
        return Boolean(
          rect
          && clientX >= rect.left
          && clientX <= rect.right
          && clientY >= rect.top
          && clientY <= rect.bottom
        );
      };
      if (drag.sourceRegion === "answer" && isInside(poolZone)) {
        return { region: "pool", indicatorRow: poolZone };
      }
      if (isInside(answerZone)) {
        const slots = Array.from(
          answerZone.querySelectorAll(".japanese-reorder-slot"),
        );
        const hitIndex = slots.findIndex((slot) => {
          const rect = slot.getBoundingClientRect();
          return (
            clientX >= rect.left
            && clientX <= rect.right
            && clientY >= rect.top
            && clientY <= rect.bottom
          );
        });
        const rawIndex = hitIndex >= 0
          ? hitIndex
          : slots.findIndex((slot) => {
            const rect = slot.getBoundingClientRect();
            return clientY < rect.top + rect.height / 2;
          });
        const targetIndex = rawIndex < 0 ? slots.length - 1 : rawIndex;
        return {
          region: "answer",
          targetIndex,
          sourceIndex: drag.sourceIndex,
          indicatorRow: slots[targetIndex],
          indicatorPosition: "target",
        };
      }
      if (drag.sourceRegion === "pool" && isInside(poolZone)) {
        return { region: "pool", indicatorRow: poolZone };
      }
      return null;
    }

    const list = drag.fieldset.querySelector(".japanese-reorder-list");
    const listRect = list?.getBoundingClientRect();
    if (
      !list
      || clientX < listRect.left
      || clientX > listRect.right
      || clientY < listRect.top
      || clientY > listRect.bottom
    ) {
      return null;
    }

    const rows = Array.from(list.querySelectorAll(".japanese-reorder-item"));
    const sourceIndex = rows.findIndex((row) => (
      row.dataset.japaneseReorderItem === drag.itemId
    ));
    if (sourceIndex < 0) {
      return null;
    }
    const rawIndex = rows.findIndex((row) => {
      const rect = row.getBoundingClientRect();
      return clientY < rect.top + rect.height / 2;
    });
    const insertionIndex = rawIndex < 0 ? rows.length : rawIndex;
    const targetIndex = insertionIndex > sourceIndex
      ? insertionIndex - 1
      : insertionIndex;
    const indicatorRow = insertionIndex < rows.length
      ? rows[insertionIndex]
      : rows[rows.length - 1];
    return {
      region: "answer",
      sourceIndex,
      targetIndex,
      indicatorRow,
      indicatorPosition: insertionIndex < rows.length ? "before" : "after",
    };
  }

  function clearJapaneseReorderDragAppearance(drag) {
    drag.fieldset.classList.remove("is-reorder-dragging", "is-reorder-drag-from-pool");
    drag.fieldset
      .querySelectorAll(".is-dragging, .is-drop-before, .is-drop-after, .is-drop-target, .is-drop-available")
      .forEach((row) => {
        row.classList.remove(
          "is-dragging",
          "is-drop-before",
          "is-drop-after",
          "is-drop-target",
          "is-drop-available",
        );
      });
  }

  function markJapaneseReorderDropTargets(drag) {
    const part = getCurrentJapaneseQuestion().responseParts.find((item) => item.id === drag.partId);
    if (!part || part.type !== "reorder" || part.requiredItemCount === undefined) {
      return;
    }

    drag.fieldset.classList.toggle("is-reorder-drag-from-pool", drag.sourceRegion === "pool");
    const order = getJapaneseReorderAnswerOrder(part);
    drag.fieldset.querySelectorAll(".japanese-reorder-slot").forEach((slot) => {
      const index = Number(slot.dataset.japaneseReorderSlot);
      const canAccept = drag.sourceRegion === "answer" || order[index] === null;
      slot.classList.toggle("is-drop-available", canAccept);
    });
    if (drag.sourceRegion === "answer") {
      drag.fieldset.querySelector(".japanese-reorder-candidate-zone")
        ?.classList.add("is-drop-available");
    }
  }

  function cancelJapaneseReorderDrag(event, announce = false) {
    const drag = japaneseState.reorderDrag;
    if (!drag || (event && event.pointerId !== drag.pointerId)) {
      return;
    }
    clearJapaneseReorderDragAppearance(drag);
    japaneseState.reorderDrag = null;
    if (announce && drag.active) {
      japaneseState.statusMessage = "ならべかえを やめたよ。順番は そのままだよ。";
      elements.japanesePracticeStatus.textContent = japaneseState.statusMessage;
    }
  }

  function handleJapaneseReorderPointerDown(event) {
    const row = event.target.closest(".japanese-reorder-item");
    if (
      !row
      || event.target.closest("button, input, select, textarea, a")
      || japaneseState.isCorrect
      || japaneseState.reorderDrag
      || event.isPrimary === false
      || (event.pointerType === "mouse" && event.button !== 0)
    ) {
      return;
    }

    const question = getCurrentJapaneseQuestion();
    const fieldset = row.closest("[data-japanese-part-id]");
    const partId = fieldset?.dataset.japanesePartId;
    const part = question.responseParts.find((item) => item.id === partId);
    const itemId = row.dataset.japaneseReorderItem;
    const sourceRegion = row.dataset.japaneseReorderRegion || "answer";
    if (!part || part.type !== "reorder" || !fieldset) {
      throw new Error("Invalid Japanese reorder drag source.");
    }
    const order = getJapaneseReorderAnswerOrder(part);
    if (part.requiredItemCount === undefined) {
      if (!order.includes(itemId)) {
        throw new Error("Invalid Japanese reorder drag item.");
      }
    } else if (
      (sourceRegion === "answer" && !order.includes(itemId))
      || (sourceRegion === "pool" && (order.includes(itemId) || !part.items.some((item) => item.id === itemId)))
    ) {
      throw new Error("Invalid selected-item drag source.");
    }
    if (
      part.requiredItemCount !== undefined
      && sourceRegion === "pool"
      && order.filter((selectedId) => selectedId !== null).length >= part.requiredItemCount
    ) {
      japaneseState.statusMessage = `こたえのタイルは${part.requiredItemCount}つまでだよ。どれかを候補にもどしてね。`;
      elements.japanesePracticeStatus.textContent = japaneseState.statusMessage;
      return;
    }

    japaneseState.reorderDrag = {
      pointerId: event.pointerId,
      partId,
      itemId,
      sourceRegion,
      fieldset,
      sourceRow: row,
      startX: event.clientX,
      startY: event.clientY,
      sourceIndex: order.indexOf(itemId),
      active: false,
    };
    row.setPointerCapture(event.pointerId);
  }

  function handleJapaneseReorderPointerMove(event) {
    const drag = japaneseState.reorderDrag;
    if (!drag || event.pointerId !== drag.pointerId) {
      return;
    }
    if (!drag.active) {
      const distance = Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY);
      if (distance < 6) {
        return;
      }
      drag.active = true;
      drag.fieldset.classList.add("is-reorder-dragging");
      drag.sourceRow.classList.add("is-dragging");
      markJapaneseReorderDropTargets(drag);
    }

    drag.fieldset
      .querySelectorAll(".is-drop-before, .is-drop-after, .is-drop-target")
      .forEach((row) => row.classList.remove("is-drop-before", "is-drop-after", "is-drop-target"));
    const position = getJapaneseReorderDropPosition(drag, event.clientX, event.clientY);
    if (
      position
      && (
        position.indicatorPosition === "target"
        || (position.region === "pool" && drag.sourceRegion === "answer")
      )
    ) {
      position.indicatorRow.classList.add("is-drop-target");
    } else if (position && position.region === "answer" && position.targetIndex !== position.sourceIndex) {
      position.indicatorRow.classList.add(`is-drop-${position.indicatorPosition}`);
    }
    event.preventDefault();
  }

  function handleJapaneseReorderPointerUp(event) {
    const drag = japaneseState.reorderDrag;
    if (!drag || event.pointerId !== drag.pointerId) {
      return;
    }
    const position = drag.active
      ? getJapaneseReorderDropPosition(drag, event.clientX, event.clientY)
      : null;
    clearJapaneseReorderDragAppearance(drag);
    japaneseState.reorderDrag = null;
    if (!drag.active) {
      return;
    }
    if (!position) {
      japaneseState.statusMessage = "ならべかえを やめたよ。順番は そのままだよ。";
      elements.japanesePracticeStatus.textContent = japaneseState.statusMessage;
      return;
    }
    const question = getCurrentJapaneseQuestion();
    const part = question.responseParts.find((item) => item.id === drag.partId);
    if (part.requiredItemCount !== undefined) {
      const order = getJapaneseReorderAnswerOrder(part);
      let statusMessage = "";
      if (drag.sourceRegion === "pool") {
        if (position.region !== "answer") {
          return;
        }
        if (order[position.targetIndex] !== null) {
          japaneseState.statusMessage = "そこには もうタイルがあるよ。空いているところに 入れてね。";
          elements.japanesePracticeStatus.textContent = japaneseState.statusMessage;
          return;
        }
        if (order.includes(drag.itemId)) {
          return;
        }
        order[position.targetIndex] = drag.itemId;
        statusMessage = `${position.targetIndex + 1}ばんめに 入れたよ。`;
      } else if (drag.sourceRegion === "answer") {
        const sourceIndex = order.indexOf(drag.itemId);
        if (sourceIndex < 0) {
          return;
        }
        if (position.region === "pool") {
          order[sourceIndex] = null;
          statusMessage = "候補にもどしたよ。";
        } else if (position.region === "answer") {
          if (position.targetIndex === sourceIndex) {
            return;
          }
          [order[sourceIndex], order[position.targetIndex]] = (
            [order[position.targetIndex], order[sourceIndex]]
          );
          statusMessage = `${position.targetIndex + 1}ばんめに ならべかえたよ。`;
        } else {
          return;
        }
      } else {
        throw new Error(`Unknown Japanese reorder region: ${drag.sourceRegion}`);
      }

      japaneseState.answers[part.id] = order;
      clearJapaneseAnswerFeedback();
      renderJapaneseResponseParts(question);
      japaneseState.statusMessage = statusMessage;
      elements.japanesePracticeStatus.textContent = statusMessage;
      if (drag.sourceRegion === "pool" && position.region === "answer") {
        elements.japaneseResponseParts
          .querySelector(
            `[data-japanese-part-id="${CSS.escape(part.id)}"] `
            + `[data-japanese-reorder-return][data-japanese-reorder-item="${CSS.escape(drag.itemId)}"]`,
          )
          ?.focus();
      } else if (drag.sourceRegion === "answer" && position.region === "pool") {
        elements.japaneseResponseParts
          .querySelector(
            `[data-japanese-part-id="${CSS.escape(part.id)}"] `
            + `[data-japanese-reorder-select][data-japanese-reorder-item="${CSS.escape(drag.itemId)}"]`,
          )
          ?.focus();
      } else if (position.region === "answer") {
        elements.japaneseResponseParts
          .querySelector(
            `[data-japanese-part-id="${CSS.escape(part.id)}"] `
            + `[data-japanese-reorder-slot="${position.targetIndex}"] `
            + "[data-japanese-reorder-direction]:not(:disabled)",
          )
          ?.focus();
      }
      return;
    }
    if (position.targetIndex === position.sourceIndex) {
      return;
    }

    const order = Array.isArray(japaneseState.answers[drag.partId])
      ? japaneseState.answers[drag.partId].slice()
      : part.items.map((item) => item.id);
    const sourceIndex = order.indexOf(drag.itemId);
    if (sourceIndex < 0) {
      return;
    }
    const [itemId] = order.splice(sourceIndex, 1);
    order.splice(position.targetIndex, 0, itemId);
    japaneseState.answers[drag.partId] = order;
    clearJapaneseAnswerFeedback();
    renderJapaneseResponseParts(question);
    japaneseState.statusMessage = `${position.targetIndex + 1}ばんめに ならべかえたよ。`;
    elements.japanesePracticeStatus.textContent = japaneseState.statusMessage;
    elements.japaneseResponseParts
      .querySelector(
        `[data-japanese-part-id="${CSS.escape(drag.partId)}"] `
        + `[data-japanese-reorder-item="${CSS.escape(drag.itemId)}"]`,
      )
      ?.querySelector("[data-japanese-reorder-direction]:not(:disabled)")
      ?.focus();
  }

  function handleJapaneseFillInput(event) {
    const input = event.target.closest("[data-japanese-fill-part]");
    if (!input || japaneseState.isCorrect) {
      return;
    }
    const partId = input.dataset.japaneseFillPart;
    const slotId = input.dataset.japaneseFillSlot;
    const values = isRecord(japaneseState.answers[partId])
      ? { ...japaneseState.answers[partId] }
      : {};
    values[slotId] = input.value;
    japaneseState.answers[partId] = values;
    clearJapaneseAnswerFeedback();
  }

  function handleJapaneseEvidenceTarget(event) {
    const button = event.target.closest("[data-japanese-evidence-target]");
    if (!button || japaneseState.isCorrect || button.disabled) {
      return;
    }
    const question = getCurrentJapaneseQuestion();
    const part = getJapaneseEvidencePartForTarget(
      question,
      button.dataset.japaneseEvidenceTarget,
    );
    if (!part) {
      return;
    }
    const option = part.options.find((item) => (
      item.targetId === button.dataset.japaneseEvidenceTarget
    ));
    if (option) {
      chooseJapaneseOption(part.id, option.id);
      elements.japanesePracticeStatus.textContent = `${option.label}を根拠にえらんだよ。`;
    }
  }

  function scrollJapaneseRegionTo(element) {
    if (!element || element.hidden) {
      return;
    }
    element.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start",
    });
  }

  function createStageCard(stage, unitProgress, stages, defaultQuestionCount, profileId) {
    const stageProgress = getStageProgress(unitProgress, stage.number);
    const completed = stageProgress !== null;
    const unlocked = isStageUnlocked(unitProgress, stage.number, stages, profileId);
    const statusText = completed ? "クリア" : unlocked ? "あそべるよ" : "ロック中";
    const className = completed ? "is-complete" : unlocked ? "is-ready" : "is-locked";
    const questionCount = stage.questionCount || defaultQuestionCount;
    const card = createElement("button", `stage-card ${className}`);
    card.type = "button";
    card.dataset.stageNumber = String(stage.number);
    card.disabled = !unlocked;

    const header = createElement("span", "stage-card-header");
    header.append(
      createElement("span", "stage-number-label", `ステージ ${stage.number}`),
      createElement("span", `stage-status ${className}`, statusText),
    );

    const title = createElement("span", "stage-name", stage.title);
    const description = createElement("span", "stage-description", stage.description);
    const progressText = completed
      ? `チャレンジ ${stageProgress.attempts}回・ベスト ${stageProgress.bestScore} / ${questionCount}`
      : unlocked
        ? `${questionCount}もんにチャレンジ`
        : "前のステージをクリアするとあそべるよ";

    card.append(header, title, description, createElement("span", "stage-progress", progressText));
    return card;
  }

  function renderStageScreen() {
    const profile = getSelectedProfile();
    const catalog = getUnitCatalog("math");
    const unit = catalog && catalog.units.find((item) => item.id === quizState.activeUnitId);
    if (!unit || !unit.available) {
      throw new Error(`Unknown playable math unit: ${quizState.activeUnitId}`);
    }

    const questionSet = requireMathQuestionSet(unit);
    const stages = questionSet.stages;
    const defaultQuestionCount = stages[0]?.questionCount || questionSet.questionsPerStage;
    const unitProgress = getUnitProgress(profile.id, "math", unit.id);
    const completedStages = getCompletedStageCount(unitProgress, stages);
    const complete = isMathUnitComplete(unit, unitProgress);

    renderProfileName(elements.stageProfileLabel, profile, "さん");
    elements.stageTitle.textContent = unit.name;
    elements.stageDescription.textContent = `${stages.length}つのステージを順番にクリアしよう。1ステージは${defaultQuestionCount}もんだよ。`;
    elements.stageProgressLabel.textContent = `${completedStages} / ${stages.length} ステージクリア`;
    elements.unitStageProgress.setAttribute("aria-valuenow", String(completedStages));
    elements.unitStageProgress.setAttribute("aria-valuemax", String(stages.length));
    elements.unitStageProgress.setAttribute(
      "aria-valuetext",
      `${stages.length}ステージ中、${completedStages}ステージクリア`,
    );
    elements.unitStageProgressFill.style.width = `${(completedStages / stages.length) * 100}%`;
    elements.stageHelperCopy.textContent = `${defaultQuestionCount}もんに答えるとステージクリア。まちがえても、さいごまでやればクリアだよ。`;
    elements.unitCompletionBadge.hidden = !complete;
    elements.stageGrid.replaceChildren();
    stages.forEach((stage) => {
      elements.stageGrid.append(
        createStageCard(stage, unitProgress, stages, defaultQuestionCount, profile.id),
      );
    });
  }

  function appendConceptIntroBlock(parent, block) {
    const card = createElement("div", "concept-example-block");
    const heading = createElement("div", "concept-example-block-heading");
    const icon = createElement("span", "concept-example-block-icon", block.icon || "◆");
    icon.setAttribute("aria-hidden", "true");
    heading.append(icon, createElement("span", "concept-example-block-label", block.label));
    if (block.argument) {
      heading.append(createElement("span", "concept-example-block-argument", block.argument));
    }
    card.append(heading);
    if (Array.isArray(block.body) && block.body.length > 0) {
      const body = createElement("div", "concept-example-block-body");
      body.setAttribute("role", "group");
      body.setAttribute("aria-label", `${block.label}の中の動き`);
      block.body.forEach((child) => appendConceptIntroBlock(body, child));
      card.append(body);
    }
    parent.append(card);
  }

  function getIntegerRangeOptions(min, max, step, context) {
    if (
      !Number.isInteger(min)
      || !Number.isInteger(max)
      || !Number.isInteger(step)
      || step < 1
      || min > max
    ) {
      throw new Error(`Integer parameter range is invalid: ${context}`);
    }
    const options = [];
    for (let value = min; value <= max; value += step) {
      options.push(value);
    }
    return options;
  }

  function getInteractiveConceptParameterOptions(introduction, interactive) {
    const parameter = interactive.parameter;
    const input = parameter && parameter.input;
    if (
      !isRecord(parameter)
      || typeof parameter.id !== "string"
      || typeof parameter.label !== "string"
      || typeof parameter.unit !== "string"
      || !isRecord(input)
      || input.type !== "integer-range"
      || !Number.isInteger(input.initialValue)
    ) {
      throw new Error(`Interactive parameter introduction is invalid: ${introduction.id}`);
    }

    const options = getIntegerRangeOptions(
      input.min,
      input.max,
      input.step,
      introduction.id,
    );
    if (!options.includes(input.initialValue)) {
      throw new Error(`Interactive parameter default is outside its range: ${introduction.id}`);
    }
    return options;
  }

  function createNumericParameterSelector({
    label,
    unit,
    options,
    initialValue,
    instruction,
    onChange,
    disabled = false,
    allowUnset = false,
  }) {
    const hasInitialValue = Array.isArray(options) && options.includes(initialValue);
    const isAllowedUnset = allowUnset && (initialValue === undefined || initialValue === null);
    if (
      typeof label !== "string"
      || typeof unit !== "string"
      || !Array.isArray(options)
      || options.length === 0
      || options.some((value, index) => (
        !Number.isInteger(value) || (index > 0 && value <= options[index - 1])
      ))
      || (!hasInitialValue && !isAllowedUnset)
      || (onChange !== undefined && typeof onChange !== "function")
      || typeof disabled !== "boolean"
      || typeof allowUnset !== "boolean"
    ) {
      throw new Error("Numeric parameter selector configuration is invalid.");
    }

    let selectedValue = hasInitialValue ? initialValue : null;
    let isDisabled = disabled;
    const selector = createElement("div", "concept-parameter-selector");
    const visibleLabel = createElement("span", "concept-parameter-selector-label", label);
    const caption = createElement(
      "p",
      "concept-parameter-choice-caption",
      instruction || `${label}をえらんでね。`,
    );
    const stepper = createElement("div", "concept-parameter-stepper");
    stepper.setAttribute("role", "group");
    stepper.setAttribute("aria-label", `${label}を調整`);

    const decrease = createElement("button", "", "−");
    decrease.type = "button";
    decrease.setAttribute("aria-label", `${label}を1つへらす`);
    const output = createElement("output", "concept-parameter-current-value");
    output.setAttribute("aria-label", `現在の${label}`);
    output.setAttribute("aria-invalid", String(selectedValue === null));
    output.setAttribute("aria-live", "polite");
    output.setAttribute("aria-atomic", "true");
    const outputUnit = createElement("span", "concept-parameter-current-unit", unit);
    const outputWrap = createElement("div", "concept-parameter-output");
    outputWrap.append(output, outputUnit);
    const increase = createElement("button", "", "＋");
    increase.type = "button";
    increase.setAttribute("aria-label", `${label}を1つふやす`);
    stepper.append(decrease, outputWrap, increase);

    const optionGroup = createElement("div", "concept-parameter-options");
    optionGroup.setAttribute("role", "group");
    optionGroup.setAttribute("aria-label", `${label}をえらぶ`);
    optionGroup.setAttribute("aria-required", String(allowUnset));
    const optionButtons = options.map((value) => {
      const button = createElement("button", "concept-parameter-option", String(value));
      button.type = "button";
      button.dataset.parameterValue = String(value);
      button.setAttribute("aria-label", `${value}${unit}をえらぶ`);
      optionGroup.append(button);
      return button;
    });

    function renderValue() {
      output.textContent = selectedValue === null ? "?" : String(selectedValue);
      output.setAttribute("aria-invalid", String(selectedValue === null));
      selector.classList.toggle("is-unset", selectedValue === null);
      decrease.disabled = isDisabled || selectedValue === null || selectedValue === options[0];
      increase.disabled = isDisabled || selectedValue === null || selectedValue === options[options.length - 1];
      optionButtons.forEach((button) => {
        button.setAttribute(
          "aria-pressed",
          String(Number(button.dataset.parameterValue) === selectedValue),
        );
        button.disabled = isDisabled;
      });
    }

    function setValue(value, notify = true) {
      const nextValue = Number(value);
      if (!options.includes(nextValue)) {
        return false;
      }

      const changed = nextValue !== selectedValue;
      selectedValue = nextValue;
      renderValue();
      if (changed && notify && onChange) {
        onChange(selectedValue);
      }
      return changed;
    }

    function setDisabled(value) {
      if (typeof value !== "boolean") {
        throw new Error("Numeric parameter selector disabled state must be boolean.");
      }
      isDisabled = value;
      renderValue();
    }

    function setRelativeValue(direction) {
      const nextIndex = options.indexOf(selectedValue) + direction;
      if (nextIndex >= 0 && nextIndex < options.length) {
        setValue(options[nextIndex]);
      }
    }

    decrease.addEventListener("click", () => setRelativeValue(-1));
    increase.addEventListener("click", () => setRelativeValue(1));
    optionButtons.forEach((button) => {
      button.addEventListener("click", () => setValue(button.dataset.parameterValue));
    });
    selector.append(visibleLabel, caption, stepper, optionGroup);
    renderValue();

    return {
      element: selector,
      getValue: () => selectedValue,
      setValue,
      setDisabled,
      focusSelected: () => {
        const selectedButton = optionButtons.find((button) => (
          Number(button.dataset.parameterValue) === selectedValue
        ));
        (selectedButton || optionButtons[0])?.focus();
      },
    };
  }

  function renderInteractiveConceptMapPreview(interactive, parameter, options) {
    const preview = interactive.mapPreview;
    if (preview === undefined || preview === null) {
      return null;
    }
    if (
      !isRecord(preview)
      || preview.type !== "linear-grid-path"
      || !Number.isInteger(preview.columns)
      || preview.columns < 2
      || !Number.isInteger(preview.rows)
      || preview.rows < 1
      || !isRecord(preview.start)
      || !isRecord(preview.goal)
      || !isRecord(preview.direction)
      || !Number.isInteger(preview.start.x)
      || !Number.isInteger(preview.start.y)
      || !Number.isInteger(preview.goal.x)
      || !Number.isInteger(preview.goal.y)
      || !Number.isInteger(preview.direction.x)
      || !Number.isInteger(preview.direction.y)
      || Math.abs(preview.direction.x) + Math.abs(preview.direction.y) !== 1
    ) {
      throw new Error(`Interactive parameter map preview is invalid: ${interactive.type}`);
    }

    const inBounds = (point) => (
      point.x >= 0
      && point.x < preview.columns
      && point.y >= 0
      && point.y < preview.rows
    );
    if (!inBounds(preview.start) || !inBounds(preview.goal)) {
      throw new Error(`Interactive parameter map points are outside the grid: ${interactive.type}`);
    }

    const stepsPerValue = preview.stepsPerValue === undefined ? 1 : preview.stepsPerValue;
    if (!Number.isInteger(stepsPerValue) || stepsPerValue < 1) {
      throw new Error(`Interactive parameter map step scale is invalid: ${interactive.type}`);
    }
    options.forEach((value) => {
      const destination = {
        x: preview.start.x + preview.direction.x * value * stepsPerValue,
        y: preview.start.y + preview.direction.y * value * stepsPerValue,
      };
      if (!inBounds(destination)) {
        throw new Error(`Interactive parameter map route is outside the grid: ${interactive.type}`);
      }
    });

    const section = createElement("section", "concept-parameter-map");
    section.append(
      createElement("h3", "concept-parameter-map-title", preview.title || "道のプレビュー"),
    );
    const grid = createElement("div", "concept-parameter-map-grid");
    grid.setAttribute("role", "img");
    grid.style.gridTemplateColumns = `repeat(${preview.columns}, minmax(0, 1fr))`;
    const cells = new Map();
    const character = createElement("span", "concept-parameter-map-character", "🙂");
    character.setAttribute("aria-hidden", "true");

    for (let y = 0; y < preview.rows; y += 1) {
      for (let x = 0; x < preview.columns; x += 1) {
        const cell = createElement("div", "concept-parameter-map-cell");
        cell.dataset.x = String(x);
        cell.dataset.y = String(y);
        cell.setAttribute("aria-hidden", "true");
        if (x === preview.start.x && y === preview.start.y) {
          cell.classList.add("is-start");
          cell.append(createElement("span", "concept-parameter-map-marker", "スタート"));
        }
        if (x === preview.goal.x && y === preview.goal.y) {
          cell.classList.add("is-goal");
          cell.append(createElement("span", "concept-parameter-map-flag"));
        }
        cells.set(`${x},${y}`, cell);
        grid.append(cell);
      }
    }
    section.append(grid);

    const legend = createElement("div", "concept-parameter-map-legend");
    legend.append(
      createElement("span", "", "🙂 キャラクター"),
      createElement("span", "", "🏁 ゴール"),
    );
    section.append(legend);

    const summary = createElement("p", "concept-parameter-map-summary");
    summary.setAttribute("role", "status");
    summary.setAttribute("aria-live", "polite");
    summary.setAttribute("aria-atomic", "true");
    section.append(summary);

    function update(value) {
      cells.forEach((cell, key) => {
        cell.classList.remove("is-route", "is-current");
        if (cell.contains(character)) {
          character.remove();
        }
        const [x, y] = key.split(",").map(Number);
        for (let step = 1; step <= value * stepsPerValue; step += 1) {
          const routeX = preview.start.x + preview.direction.x * step;
          const routeY = preview.start.y + preview.direction.y * step;
          if (routeX === x && routeY === y) {
            cell.classList.add("is-route");
          }
        }
      });

      const current = {
        x: preview.start.x + preview.direction.x * value * stepsPerValue,
        y: preview.start.y + preview.direction.y * value * stepsPerValue,
      };
      const currentCell = cells.get(`${current.x},${current.y}`);
      currentCell.classList.add("is-current");
      currentCell.append(character);
      grid.setAttribute(
        "aria-label",
        `キャラクターはスタートから${value * stepsPerValue}マス進み、${current.x === preview.goal.x && current.y === preview.goal.y ? "ゴールしました。" : `ゴールまであと${Math.abs(preview.goal.x - current.x) + Math.abs(preview.goal.y - current.y)}歩です。`}`,
      );
      const remaining = Math.abs(preview.goal.x - current.x) + Math.abs(preview.goal.y - current.y);
      summary.textContent = `${value}${parameter.unit}をわたすと、${value * stepsPerValue}マス進むよ。${remaining === 0 ? "ゴール！" : `ゴールまであと${remaining}歩。`}`;
    }

    return { element: section, update };
  }

  function renderInteractiveConceptExample(introduction, interactive) {
    if (
      !isRecord(interactive)
      || interactive.type !== "numeric-parameter"
      || typeof interactive.functionName !== "string"
      || !interactive.functionName
      || !isRecord(interactive.operation)
      || typeof interactive.operation.icon !== "string"
      || typeof interactive.operation.label !== "string"
      || typeof interactive.operation.parameterSuffix !== "string"
    ) {
      throw new Error(`Interactive concept example is invalid: ${introduction.id}`);
    }

    const parameter = interactive.parameter;
    const options = getInteractiveConceptParameterOptions(introduction, interactive);
    const container = createElement("div", "concept-parameter-example");
    const callCard = createElement("section", "concept-parameter-call-card");
    const callHeading = createElement("h3", "", "ブロックをよぶ");
    const callPrompt = createElement("p", "concept-parameter-prompt", "数字をえらぶと、動きの数が変わるよ。");
    const callExpression = createElement("div", "concept-parameter-call-expression");
    callExpression.setAttribute("role", "group");
    const callName = createElement("span", "concept-parameter-call-name", `「${interactive.functionName}」に`);
    const argumentChip = createElement("span", "concept-parameter-call-argument");
    const argumentValue = createElement("span", "concept-parameter-call-value");
    const argumentUnit = createElement("span", "concept-parameter-call-unit", parameter.unit);
    argumentChip.append(argumentValue, argumentUnit);
    callExpression.append(callName, argumentChip, createElement("span", "", "をわたす"));

    const definitionCard = createElement("section", "concept-parameter-definition");
    const definitionHeading = createElement("h3", "", "ブロックのつくり");
    const functionName = createElement("div", "concept-parameter-function-name");
    const functionIcon = createElement("span", "concept-parameter-function-icon", interactive.operation.icon);
    functionIcon.setAttribute("aria-hidden", "true");
    functionName.append(functionIcon, createElement("span", "", interactive.functionName));
    const body = createElement("div", "concept-parameter-function-body");
    const slot = createElement(
      "span",
      "concept-parameter-slot",
      `［${parameter.label}］`,
    );
    slot.setAttribute("aria-label", `${parameter.label}の値を受け取る場所`);
    body.append(
      createElement("span", "concept-parameter-body-icon", interactive.operation.icon),
      slot,
      createElement(
        "span",
        "concept-parameter-body-label",
        `${interactive.operation.parameterSuffix}${interactive.operation.label}`,
      ),
    );
    const definitionNote = createElement(
      "p",
      "concept-parameter-definition-note",
      interactive.definitionNote || "ここに数字を固定せず、よぶときにわたされた数を使うよ。",
    );
    definitionCard.append(definitionHeading, functionName, body, definitionNote);

    const flow = createElement("div", "concept-parameter-flow");
    const flowRoute = createElement("div", "concept-parameter-flow-route");
    flowRoute.setAttribute("aria-hidden", "true");
    const flowSlot = createElement("span", "concept-parameter-flow-slot", parameter.label);
    const leftArrow = createElement("span", "concept-parameter-flow-arrow concept-parameter-arrow-horizontal", "←");
    const downArrow = createElement("span", "concept-parameter-flow-arrow concept-parameter-arrow-vertical", "↓");
    const flowValue = createElement("span", "concept-parameter-flow-value");
    flowRoute.append(flowSlot, leftArrow, downArrow, flowValue);
    const flowText = createElement("p", "concept-parameter-flow-text");
    flow.append(flowRoute, flowText);

    let mapPreview = null;
    if (interactive.mapPreview !== undefined && interactive.mapPreview !== null) {
      mapPreview = renderInteractiveConceptMapPreview(interactive, parameter, options);
    }

    let selectedValue = parameter.input.initialValue;
    function update(value, animate = true) {
      selectedValue = value;
      argumentValue.textContent = String(selectedValue);
      callExpression.setAttribute(
        "aria-label",
        `${interactive.functionName}に${selectedValue}${parameter.unit}をわたす`,
      );
      flowValue.textContent = `${selectedValue}${parameter.unit}`;
      flow.setAttribute(
        "role",
        "img",
      );
      flow.setAttribute(
        "aria-label",
        `呼び出しで選んだ${selectedValue}${parameter.unit}が、定義の${parameter.label}に入るよ`,
      );
      flowText.textContent = `よぶときの「${selectedValue}」が、定義の「${parameter.label}」に入るよ。`;
      if (mapPreview) {
        mapPreview.update(selectedValue);
      }
      if (animate) {
        argumentChip.classList.remove("is-changing");
        flowValue.classList.remove("is-changing");
        slot.classList.remove("is-flowing");
        void argumentChip.offsetWidth;
        argumentChip.classList.add("is-changing");
        flowValue.classList.add("is-changing");
        slot.classList.add("is-flowing");
      }
    }

    const selector = createNumericParameterSelector({
      label: parameter.label,
      unit: parameter.unit,
      options,
      initialValue: parameter.input.initialValue,
      instruction: "数字を入力しなくても、タップしてえらべるよ。",
      onChange: (value) => update(value),
    });
    const reset = createElement("button", "concept-parameter-reset", "もとにもどす");
    reset.type = "button";
    reset.setAttribute("aria-label", `${parameter.label}を${parameter.input.initialValue}${parameter.unit}にもどす`);
    reset.addEventListener("click", () => selector.setValue(parameter.input.initialValue));

    callCard.append(callHeading, callPrompt, callExpression, selector.element, reset);
    if (mapPreview) {
      callCard.append(mapPreview.element);
    }
    container.append(callCard, flow, definitionCard);
    update(selectedValue, false);
    return container;
  }

  function renderConceptIntroExample(introduction) {
    elements.conceptIntroExample.replaceChildren();
    const example = introduction.example;
    if (!isRecord(example)) {
      throw new Error(`Introduction example is missing: ${introduction.id}`);
    }
    elements.conceptIntroExampleLabel.textContent = example.label || "ブロックの例";

    if (example.interactive !== undefined) {
      elements.conceptIntroExample.append(
        renderInteractiveConceptExample(introduction, example.interactive),
      );
      return;
    }

    if (isRecord(example.branches)) {
      const condition = createElement(
        "div",
        "concept-branch-condition",
        `もし ${example.branches.condition}なら`,
      );
      elements.conceptIntroExample.append(condition);
      const branches = createElement("div", "concept-branch-options");
      [
        { id: "then", label: example.branches.thenLabel || "そうなら" },
        { id: "else", label: example.branches.elseLabel || "そうでなければ" },
      ].forEach((branch) => {
        const branchCard = createElement("section", "concept-branch-card");
        branchCard.append(createElement("h3", "", branch.label));
        const actions = example.branches[branch.id];
        if (!Array.isArray(actions)) {
          throw new Error(`Introduction branch is invalid: ${introduction.id}`);
        }
        if (actions.length === 0) {
          branchCard.append(createElement("p", "concept-branch-empty", "動きはなし"));
        } else {
          actions.forEach((action) => appendConceptIntroBlock(branchCard, action));
        }
        branches.append(branchCard);
      });
      elements.conceptIntroExample.append(branches);
      return;
    }

    if (!Array.isArray(example.blocks)) {
      throw new Error(`Introduction blocks are invalid: ${introduction.id}`);
    }
    const blocks = createElement("div", "concept-example-blocks");
    example.blocks.forEach((block) => appendConceptIntroBlock(blocks, block));
    elements.conceptIntroExample.append(blocks);
  }

  function renderConceptIntroScreen(introduction) {
    elements.conceptIntroTitle.textContent = introduction.title;
    elements.conceptIntroLead.textContent = introduction.explanation;
    elements.conceptIntroExplanation.textContent = "";
    elements.conceptIntroExplanation.hidden = true;
    elements.conceptIntroHelpsWhen.textContent = introduction.helpsWhen;
    renderConceptIntroExample(introduction);
    elements.conceptIntroStartButton.textContent = conceptIntroSession.firstLaunch
      ? "やってみよう"
      : "単元にもどる";
  }

  function markConceptIntroductionViewed(profileId, introductionId) {
    const nextData = copyAppData();
    if (!isRecord(nextData.progress[profileId])) {
      nextData.progress[profileId] = {};
    }
    const profileProgress = nextData.progress[profileId];
    const viewed = Array.isArray(profileProgress.viewedConceptIntros)
      ? profileProgress.viewedConceptIntros.slice()
      : [];
    if (!viewed.includes(introductionId)) {
      viewed.push(introductionId);
    }
    profileProgress.viewedConceptIntros = viewed;
    persistAppData(nextData);
  }

  function openConceptIntroScreen(introductionId, returnScreen, startScreen, firstLaunch) {
    const introduction = getConceptIntroduction(introductionId);
    if (!introduction) {
      throw new Error(`Unknown concept introduction: ${introductionId}`);
    }
    conceptIntroSession = {
      introductionId,
      returnScreen,
      startScreen,
      firstLaunch,
    };
    renderConceptIntroScreen(introduction);
    showScreen(elements.conceptIntroScreen);
    elements.conceptIntroTitle.focus();
    window.scrollTo(0, 0);
  }

  function closeConceptIntro(startLesson) {
    if (!conceptIntroSession) {
      return;
    }
    const session = conceptIntroSession;
    conceptIntroSession = null;
    if (startLesson && session.firstLaunch) {
      markConceptIntroductionViewed(appData.selectedProfileId, session.introductionId);
    }
    const returnScreen = startLesson ? session.startScreen : session.returnScreen;
    showScreen(returnScreen);
    if (returnScreen === elements.programmingScreen) {
      elements.programmingTitle.focus();
    } else if (returnScreen === elements.unitScreen) {
      elements.unitTitle.focus();
    }
    window.scrollTo(0, 0);
  }

  function showScreen(activeScreen) {
    [
      elements.dashboardScreen,
      elements.settingsScreen,
      elements.unitScreen,
      elements.conceptIntroScreen,
      elements.japanesePracticeScreen,
      elements.japaneseResultScreen,
      elements.programmingScreen,
      elements.programmingResultScreen,
      elements.milestoneResultScreen,
      elements.stageScreen,
      elements.quizScreen,
      elements.resultScreen,
    ].forEach((screen) => {
      screen.hidden = screen !== activeScreen;
    });
  }

  function openUnitScreen(subjectId) {
    const subject = SUBJECTS.find((item) => item.id === subjectId);
    if (!subject) {
      return;
    }

    activeSubjectId = subjectId;
    const profile = getSelectedProfile();
    const catalog = getUnitCatalog(subject.id);
    const isMath = catalog && catalog.activityType === "staged-math";
    const isProgramming = catalog && catalog.activityType === "function-block";
    const isJapanese = catalog && catalog.activityType === "japanese-learning";
    renderProfileName(elements.unitProfileLabel, profile, "さん");
    elements.unitSubjectLabel.textContent = subject.name;
    elements.unitTitle.textContent = `${subject.name}の単元`;
    elements.unitDescription.textContent = isMath
      ? "1・2年生の単元からえらんでね。準備中の単元は、まだあそべないよ。"
      : isProgramming
        ? "Function Blockをならべて、キャラクターをゴールへみちびこう。"
        : isJapanese
          ? "ことば・漢字・文・お話を、順番にれんしゅうしよう。"
        : `${subject.name}の単元を見てみよう。`;
    elements.mathUnitsView.hidden = !isMath;
    elements.programmingUnitsView.hidden = !isProgramming;
    elements.japaneseUnitsView.hidden = !isJapanese;
    elements.subjectPreparingView.hidden = isMath || isProgramming || isJapanese;

    if (isMath) {
      renderMathUnits(profile.id, catalog.units);
    } else if (isProgramming) {
      renderProgrammingUnits(profile.id, catalog.units);
    } else if (isJapanese) {
      renderJapaneseUnits(profile.id, catalog.units);
    } else {
      elements.preparingMessage.textContent = `${subject.name}の学習は、いま準備中だよ。`;
    }

    showScreen(elements.unitScreen);
    elements.unitTitle.focus();
    window.scrollTo(0, 0);
  }

  function openStageScreen(unitId) {
    quizState.activeUnitId = unitId;
    renderStageScreen();
    showScreen(elements.stageScreen);
    elements.stageTitle.focus();
    window.scrollTo(0, 0);
  }

  function openDashboard(focusSubjectId) {
    renderDashboard();
    showScreen(elements.dashboardScreen);

    if (appData.profiles.length === 0) {
      elements.profileName.focus();
      window.scrollTo(0, 0);
      return;
    }

    if (focusSubjectId) {
      const subjectCard = Array.from(elements.subjectGrid.querySelectorAll("[data-subject-id]"))
        .find((card) => card.dataset.subjectId === focusSubjectId);
      if (subjectCard) {
        subjectCard.focus();
        window.scrollTo(0, 0);
        return;
      }
    }

    elements.dashboardTitle.focus();
    window.scrollTo(0, 0);
  }

  function openSettingsScreen() {
    const profile = getSelectedProfile();
    renderProfileName(elements.settingsProfileLabel, profile, "さん");
    correctSoundEnabled = getProfileSoundEnabled(profile);
    updateSoundControl();
    setSoundStatus("");
    showScreen(elements.settingsScreen);
    elements.settingsTitle.focus();
    window.scrollTo(0, 0);
  }

  function getCurrentProgrammingPuzzleSet() {
    if (programmingState.activeMilestoneId) {
      const milestoneRun = programmingState.milestoneRun;
      if (!milestoneRun || !milestoneRun.puzzleSet) {
        throw new Error(`Missing programming milestone run: ${programmingState.activeMilestoneId}`);
      }
      return milestoneRun.puzzleSet;
    }

    const unit = getProgrammingUnit(programmingState.activeUnitId);
    if (!unit || !unit.available) {
      throw new Error(`Unknown playable programming unit: ${programmingState.activeUnitId}`);
    }

    return requireProgrammingPuzzleSet(unit);
  }

  function formatProgrammingParameterTemplate(template, parameter, overrides = {}) {
    if (typeof template !== "string" || !template) {
      throw new Error(`Invalid parameterized action template for ${parameter.id}`);
    }

    const substitutions = {
      label: getProgrammingParameterLabel(parameter.label, parameter.id),
      value: overrides.value === undefined ? "" : String(overrides.value),
      unit: typeof parameter.unit === "string" ? parameter.unit : "",
      actionLabel: overrides.actionLabel === undefined
        ? (typeof parameter.actionLabel === "string" ? parameter.actionLabel : "")
        : String(overrides.actionLabel),
    };
    const formatted = template.replace(
      /\{(label|value|unit|actionLabel)\}/g,
      (match, key) => substitutions[key] === undefined ? match : substitutions[key],
    );
    if (/\{[^}]+\}/.test(formatted)) {
      throw new Error(`Unknown parameterized action template token for ${parameter.id}`);
    }
    return formatted;
  }

  function getProgrammingCallLabel(blockName, parameter, value) {
    if (!parameter) {
      return `「${blockName}」をよぶ`;
    }
    const displayedValue = Number.isInteger(value)
      ? `${value}${parameter.unit || ""}`
      : "？";
    const parameterLabel = getProgrammingParameterLabel(parameter.label, parameter.id);
    return `「${blockName}」をよぶ（${parameterLabel}：${displayedValue}）`;
  }

  function getFunctionBlockCallParameter(puzzleSet, editor, block) {
    const parameter = normalizeProgrammingParameter(editor?.parameter);
    if (!parameter || !block || !Array.isArray(block.body)) {
      return null;
    }

    return block.body.some((commandReference) => {
      if (!isRecord(commandReference) || commandReference.mode !== "callParameter") {
        return false;
      }
      const command = puzzleSet.commands.find((item) => item.id === commandReference.id);
      return command?.kind === "parameterizedAction"
        && getProgrammingParameterId(commandReference.parameterRef) === parameter.id;
    })
      ? parameter
      : null;
  }

  function getProgrammingCommand(puzzleSet, commandReference) {
    if (
      isProgramRepeatNode(commandReference)
      || isProgramRepeatUntilNode(commandReference)
      || isProgramConditionalNode(commandReference)
    ) {
      return commandReference;
    }

    const editor = puzzleSet.customBlockEditor;
    const commandId = isRecord(commandReference) ? commandReference.id : commandReference;
    const argumentValues = isRecord(commandReference) && isRecord(commandReference.args)
      ? commandReference.args
      : {};
    if (editor && commandId === editor.callCommandId && programmingState.customBlock) {
      const parameter = getFunctionBlockCallParameter(
        puzzleSet,
        editor,
        programmingState.customBlock,
      );
      const parameterValue = parameter
        ? argumentValues[parameter.id] === undefined
          ? null
          : getProgrammingIntegerValue(argumentValues[parameter.id])
        : null;
      return {
        id: editor.callCommandId,
        kind: "call",
        blockId: editor.blockId,
        label: getProgrammingCallLabel(
          programmingState.customBlock.name,
          parameter,
          parameterValue,
        ),
        icon: "◆",
        parameter,
        parameterValue,
        args: argumentValues,
      };
    }

    const command = puzzleSet.commands.find((item) => item.id === commandId) || null;
    if (!command) {
      return null;
    }

    if (command.kind === "call" && command.parameterSpec) {
      const parameter = normalizeProgrammingParameter(command.parameterSpec);
      if (!parameter) {
        throw new Error(`Invalid call parameter: ${command.id}`);
      }
      const parameterValue = argumentValues[parameter.id] === undefined
        ? parameter.defaultValue === undefined
          ? null
          : getProgrammingIntegerValue(parameter.defaultValue)
        : getProgrammingIntegerValue(argumentValues[parameter.id]);
      return {
        ...command,
        label: getProgrammingCallLabel(
          getProgrammingFunctionBlock(puzzleSet, command.blockId)?.name || command.blockId,
          parameter,
          parameterValue,
        ),
        parameter,
        parameterValue,
        args: argumentValues,
      };
    }

    if (command.kind === "parameterizedAction") {
      const commandParameterRef = getProgrammingParameterId(command.parameterRef);
      const parameterDefinition = command.parameterSpec
        || (
          getProgrammingParameterId(editor?.parameter?.id) === commandParameterRef
            ? editor.parameter
            : null
        );
      const parameter = normalizeProgrammingParameter(parameterDefinition, commandParameterRef);
      const parameterMode = isRecord(commandReference) ? commandReference.mode : null;
      const parameterRefValue = isRecord(commandReference)
        && commandReference.parameterRef !== undefined
        ? commandReference.parameterRef
        : command.parameterRef;
      const parameterRef = getProgrammingParameterId(parameterRefValue);
      const fixedValue = isRecord(commandReference)
        ? getProgrammingIntegerValue(commandReference.fixedValue)
        : null;
      if (
        !parameter
        || (parameter.type !== undefined && parameter.type !== "integer")
        || typeof parameterRef !== "string"
        || parameterRef !== parameter.id
        || typeof command.operationKind !== "string"
        || !["moveForward", "turnLeft", "turnRight", "collect"].includes(command.operationKind)
        || (parameterMode !== null && !["fixed", "callParameter"].includes(parameterMode))
      ) {
        throw new Error(`Invalid parameterized action: ${command.id}`);
      }
      if (!Number.isInteger(parameter.min) || !Number.isInteger(parameter.max) || parameter.min > parameter.max) {
        throw new Error(`Invalid parameter range for ${command.id}`);
      }
      let label = formatProgrammingParameterTemplate(
        command.labelTemplate,
        parameter,
        { actionLabel: command.actionLabel || parameter.actionLabel },
      );
      if (parameterMode === "fixed" && fixedValue !== null) {
        label = formatProgrammingParameterTemplate(
          command.fixedTemplate,
          parameter,
          {
            value: fixedValue,
            actionLabel: command.actionLabel || parameter.actionLabel,
          },
        );
      } else if (parameterMode === "callParameter") {
        label = formatProgrammingParameterTemplate(
          command.callParameterTemplate,
          parameter,
          { actionLabel: command.actionLabel || parameter.actionLabel },
        );
      }
      return {
        ...command,
        label,
        parameter,
        mode: parameterMode,
        fixedValue,
        parameterRef,
      };
    }

    return isRecord(commandReference) && isRecord(commandReference.args)
      ? { ...command, args: commandReference.args }
      : command;
  }

  function isProgramRepeatNode(commandReference) {
    return isRecord(commandReference)
      && commandReference.programNodeType === "repeat"
      && commandReference.kind === "repeat"
      && typeof commandReference.nodeId === "string"
      && Array.isArray(commandReference.body);
  }

  function isProgramRepeatUntilNode(commandReference) {
    return isRecord(commandReference)
      && commandReference.programNodeType === "repeatUntil"
      && commandReference.kind === "repeatUntil"
      && typeof commandReference.nodeId === "string"
      && Array.isArray(commandReference.body);
  }

  function isProgramConditionalNode(commandReference) {
    return isRecord(commandReference)
      && commandReference.programNodeType === "conditional"
      && commandReference.kind === "conditional"
      && typeof commandReference.nodeId === "string"
      && isRecord(commandReference.branches)
      && Array.isArray(commandReference.branches.then)
      && Array.isArray(commandReference.branches.else);
  }

  function isProgramBodyNode(commandReference) {
    return isProgramRepeatNode(commandReference) || isProgramRepeatUntilNode(commandReference);
  }

  function isProgramScopeNode(commandReference) {
    return isProgramBodyNode(commandReference) || isProgramConditionalNode(commandReference);
  }

  function createProgramConditionalBranchPath(nodeId, branch) {
    if (!["then", "else"].includes(branch)) {
      throw new Error(`Unknown conditional branch: ${branch}`);
    }
    return `branch:${nodeId}:${branch}`;
  }

  function parseProgramConditionalBranchPath(pathToken) {
    if (typeof pathToken !== "string" || !pathToken.startsWith("branch:")) {
      return null;
    }
    const [, nodeId, branch, ...rest] = pathToken.split(":");
    if (
      !nodeId
      || rest.length > 0
      || !["then", "else"].includes(branch)
    ) {
      throw new Error(`Invalid conditional branch path: ${pathToken}`);
    }
    return { nodeId, branch };
  }

  function createProgramRepeatNode(command) {
    const nodeId = `repeat-${programmingState.nextProgramNodeId}`;
    programmingState.nextProgramNodeId += 1;
    return {
      programNodeType: "repeat",
      id: command.id,
      kind: "repeat",
      label: command.label,
      icon: command.icon,
      nodeId,
      count: null,
      body: [],
    };
  }

  function createProgramConditionalNode(command) {
    const nodeId = `conditional-${programmingState.nextProgramNodeId}`;
    programmingState.nextProgramNodeId += 1;
    return {
      programNodeType: "conditional",
      id: command.id,
      kind: "conditional",
      label: command.label,
      icon: command.icon,
      nodeId,
      conditionId: null,
      condition: null,
      conditionLabel: "",
      branches: { then: [], else: [] },
    };
  }

  function createProgramRepeatUntilNode(command, maxIterations) {
    const nodeId = `repeat-until-${programmingState.nextProgramNodeId}`;
    programmingState.nextProgramNodeId += 1;
    return {
      programNodeType: "repeatUntil",
      id: command.id,
      kind: "repeatUntil",
      label: command.label,
      icon: command.icon,
      nodeId,
      conditionId: null,
      condition: null,
      conditionLabel: "",
      maxIterations,
      body: [],
    };
  }

  function getProgramSequenceAtPath(path = programmingState.activeProgramPath) {
    let sequence = programmingState.program;
    for (const pathToken of path) {
      const branchPath = parseProgramConditionalBranchPath(pathToken);
      if (branchPath) {
        const conditionalNode = sequence.find((commandReference) => (
          isProgramConditionalNode(commandReference)
          && commandReference.nodeId === branchPath.nodeId
        ));
        if (!conditionalNode) {
          return null;
        }
        sequence = conditionalNode.branches[branchPath.branch];
        continue;
      }

      const bodyNode = sequence.find((commandReference) => (
        isProgramBodyNode(commandReference)
        && commandReference.nodeId === pathToken
      ));
      if (!bodyNode) {
        return null;
      }
      sequence = bodyNode.body;
    }
    return sequence;
  }

  function getProgramSequencePathContext(arrayPath) {
    let sequence = programmingState.program;
    const ancestors = [];
    for (const pathToken of arrayPath) {
      const branchPath = parseProgramConditionalBranchPath(pathToken);
      if (branchPath) {
        const conditionalIndex = sequence.findIndex((commandReference) => (
          isProgramConditionalNode(commandReference)
          && commandReference.nodeId === branchPath.nodeId
        ));
        if (conditionalIndex < 0) {
          throw new Error("Unknown conditional in programming sequence path.");
        }
        const conditionalNode = sequence[conditionalIndex];
        ancestors.push({
          kind: "conditional",
          position: conditionalIndex + 1,
          branch: branchPath.branch,
        });
        sequence = conditionalNode.branches[branchPath.branch];
        continue;
      }

      const bodyIndex = sequence.findIndex((commandReference) => (
        isProgramBodyNode(commandReference)
        && commandReference.nodeId === pathToken
      ));
      if (bodyIndex < 0) {
        throw new Error("Unknown loop in programming sequence path.");
      }
      const bodyNode = sequence[bodyIndex];
      ancestors.push({
        kind: bodyNode.programNodeType,
        position: bodyIndex + 1,
      });
      sequence = bodyNode.body;
    }
    return { ancestors, sequence };
  }

  function getProgramSequenceNumberPath(arrayPath, index) {
    if (
      !Array.isArray(arrayPath)
      || arrayPath.some((pathToken) => typeof pathToken !== "string")
      || !Number.isInteger(index)
      || index < 0
    ) {
      throw new Error("Invalid programming sequence number path.");
    }

    const { ancestors, sequence } = getProgramSequencePathContext(arrayPath);
    if (index > sequence.length) {
      throw new Error("Programming sequence number is outside its container.");
    }
    return [...ancestors.map((ancestor) => ancestor.position), index + 1];
  }

  function formatProgramSequenceNumber(arrayPath, index) {
    return getProgramSequenceNumberPath(arrayPath, index).join("-");
  }

  function formatProgramSequenceSpokenPosition(arrayPath, index) {
    const { ancestors } = getProgramSequencePathContext(arrayPath);
    if (ancestors.length === 0) {
      return `${index + 1}ばんめ`;
    }

    const descriptions = ancestors.map((ancestor) => {
      if (ancestor.kind === "conditional") {
        return `${ancestor.position}ばんめの条件分岐の${ancestor.branch === "then" ? "そうなら" : "そうでなければ"}側`;
      }
      if (ancestor.kind === "repeatUntil") {
        return `${ancestor.position}ばんめの条件付きくり返し`;
      }
      return `${ancestor.position}ばんめのくり返し`;
    });
    return `${descriptions.join("の中の")}の中の${index + 1}ばんめ`;
  }

  function getProgramScopeLabel(arrayPath) {
    const { ancestors } = getProgramSequencePathContext(arrayPath);
    if (ancestors.length === 0) {
      return "プログラム全体";
    }
    const descriptions = ancestors.map((ancestor) => {
      if (ancestor.kind === "conditional") {
        return `${ancestor.position}ばんめの条件ブロックの${ancestor.branch === "then" ? "そうなら" : "そうでなければ"}側`;
      }
      if (ancestor.kind === "repeatUntil") {
        return `${ancestor.position}ばんめの条件付きくり返し`;
      }
      return `${ancestor.position}ばんめのくり返し`;
    });
    return `${descriptions.join("の中の")}の中`;
  }

  function createProgramSequenceNumberBadge(arrayPath, index) {
    const number = createElement(
      "span",
      "program-step-number",
      formatProgramSequenceNumber(arrayPath, index),
    );
    number.dataset.sequenceDepth = String(Math.min(arrayPath.length, 3));
    number.setAttribute("aria-label", formatProgramSequenceSpokenPosition(arrayPath, index));
    return number;
  }

  function findProgramRepeatNode(nodeId) {
    function findInSequence(sequence) {
      for (const commandReference of sequence) {
        if (isProgramRepeatNode(commandReference) && commandReference.nodeId === nodeId) {
          return commandReference;
        }
        if (isProgramRepeatNode(commandReference) || isProgramRepeatUntilNode(commandReference)) {
          const nestedNode = findInSequence(commandReference.body);
          if (nestedNode) {
            return nestedNode;
          }
        } else if (isProgramConditionalNode(commandReference)) {
          const nestedThen = findInSequence(commandReference.branches.then);
          if (nestedThen) {
            return nestedThen;
          }
          const nestedElse = findInSequence(commandReference.branches.else);
          if (nestedElse) {
            return nestedElse;
          }
        }
      }
      return null;
    }

    return findInSequence(programmingState.program);
  }

  function findProgramScopeNode(nodeId) {
    function findInSequence(sequence) {
      for (const commandReference of sequence) {
        if (isProgramScopeNode(commandReference) && commandReference.nodeId === nodeId) {
          return commandReference;
        }
        if (isProgramBodyNode(commandReference)) {
          const nestedNode = findInSequence(commandReference.body);
          if (nestedNode) {
            return nestedNode;
          }
        } else if (isProgramConditionalNode(commandReference)) {
          const nestedThen = findInSequence(commandReference.branches.then);
          if (nestedThen) {
            return nestedThen;
          }
          const nestedElse = findInSequence(commandReference.branches.else);
          if (nestedElse) {
            return nestedElse;
          }
        }
      }
      return null;
    }

    return findInSequence(programmingState.program);
  }

  function normalizeActiveProgramPath() {
    const validPath = [];
    for (const pathToken of programmingState.activeProgramPath) {
      if (!getProgramSequenceAtPath([...validPath, pathToken])) {
        break;
      }
      validPath.push(pathToken);
    }
    if (validPath.length !== programmingState.activeProgramPath.length) {
      programmingState.activeProgramInsertionIndex = null;
    }
    programmingState.activeProgramPath = validPath;
  }

  function encodeProgramEntryPath(arrayPath, index) {
    return JSON.stringify({ arrayPath, index });
  }

  function decodeProgramEntryPath(encodedPath) {
    const path = JSON.parse(encodedPath);
    if (
      !isRecord(path)
      || !Array.isArray(path.arrayPath)
      || path.arrayPath.some((nodeId) => typeof nodeId !== "string")
      || !Number.isInteger(path.index)
      || path.index < 0
    ) {
      throw new Error("Invalid programming sequence path.");
    }
    return path;
  }

  function decodeProgramScopePath(encodedPath) {
    const path = JSON.parse(encodedPath);
    if (!Array.isArray(path) || path.some((nodeId) => typeof nodeId !== "string")) {
      throw new Error("Invalid programming scope path.");
    }
    return path;
  }

  function clearProgramCommandDescriptions() {
    programmingState.expandedProgramCommandLabel = null;
    programmingState.hoveredProgramCommandLabel = null;
    programmingState.focusedProgramCommandLabel = null;
  }

  function consumeSuppressedProgramClick() {
    if (!programmingState.suppressProgramClick) {
      return false;
    }
    programmingState.suppressProgramClick = false;
    return true;
  }

  function isProgramRepeatAllowedInSequence(arrayPath, level) {
    const repeatDepth = getProgramSequencePathContext(arrayPath).ancestors
      .filter((ancestor) => ancestor.kind === "repeat" || ancestor.kind === "repeatUntil")
      .length;
    return repeatDepth === 0 || getProgrammingConstraints(level).allowNestedRepeats === true;
  }

  function getProgrammingConstraints(level) {
    if (level.constraints === undefined) {
      return {};
    }
    if (!isRecord(level.constraints)) {
      throw new Error(`Invalid programming constraints: ${level.id}`);
    }
    if (level.constraints.hint !== undefined && typeof level.constraints.hint !== "string") {
      throw new Error(`Invalid programming constraint hint: ${level.id}`);
    }
    if (
      level.constraints.goalCompletionMode !== undefined
      && !["onArrival", "exactStop"].includes(level.constraints.goalCompletionMode)
    ) {
      throw new Error(`Invalid goal completion mode: ${level.id}`);
    }
    if (
      level.constraints.allowNestedRepeats !== undefined
      && typeof level.constraints.allowNestedRepeats !== "boolean"
    ) {
      throw new Error(`Invalid nested repeat policy: ${level.id}`);
    }
    if (
      level.constraints.allowFunctionBlockEditor !== undefined
      && typeof level.constraints.allowFunctionBlockEditor !== "boolean"
    ) {
      throw new Error(`Invalid Function Block editor policy: ${level.id}`);
    }
    if (level.constraints.repeatCountRange !== undefined) {
      const repeatCountRange = level.constraints.repeatCountRange;
      if (!isRecord(repeatCountRange)) {
        throw new Error(`Invalid repeat count range: ${level.id}`);
      }
      const { min, max } = repeatCountRange;
      if (
        !Number.isInteger(min)
        || !Number.isInteger(max)
        || min < 1
        || max > 12
        || min > max
      ) {
        throw new Error(`Invalid repeat count range: ${level.id}`);
      }
    }
    if (
      level.constraints.minRepeatCount !== undefined
      && (
        !Number.isInteger(level.constraints.minRepeatCount)
        || level.constraints.minRepeatCount < (
          level.constraints.repeatCountRange ? level.constraints.repeatCountRange.min : 1
        )
        || level.constraints.minRepeatCount > (
          level.constraints.repeatCountRange ? level.constraints.repeatCountRange.max : 4
        )
      )
    ) {
      throw new Error(`Invalid minimum repeat count: ${level.id}`);
    }
    if (level.constraints.requiredCallArguments !== undefined) {
      const requiredCallArguments = level.constraints.requiredCallArguments;
      if (!isRecord(requiredCallArguments) || Object.keys(requiredCallArguments).length === 0) {
        throw new Error(`Invalid required call arguments: ${level.id}`);
      }
      Object.entries(requiredCallArguments).forEach(([blockId, argumentsById]) => {
        if (
          !blockId
          || !isRecord(argumentsById)
          || Object.keys(argumentsById).length === 0
          || Object.entries(argumentsById).some(([parameterId, value]) => (
            !parameterId || !Number.isInteger(value)
          ))
        ) {
          throw new Error(`Invalid required call arguments for ${blockId}: ${level.id}`);
        }
      });
    }
    if (level.constraints.requiredCallArgumentSequences !== undefined) {
      const requiredSequences = level.constraints.requiredCallArgumentSequences;
      if (!isRecord(requiredSequences) || Object.keys(requiredSequences).length === 0) {
        throw new Error(`Invalid required call argument sequences: ${level.id}`);
      }
      Object.entries(requiredSequences).forEach(([blockId, parameters]) => {
        if (
          !blockId
          || !isRecord(parameters)
          || Object.keys(parameters).length === 0
          || Object.entries(parameters).some(([parameterId, values]) => (
            !parameterId
            || !Array.isArray(values)
            || values.length === 0
            || values.some((value) => !Number.isInteger(value))
          ))
        ) {
          throw new Error(`Invalid required call argument sequences for ${blockId}: ${level.id}`);
        }
      });
    }
    if (level.constraints.requiredFunctionBlockParameters !== undefined) {
      const requiredParameters = level.constraints.requiredFunctionBlockParameters;
      if (!isRecord(requiredParameters) || Object.keys(requiredParameters).length === 0) {
        throw new Error(`Invalid required Function Block parameters: ${level.id}`);
      }
      Object.entries(requiredParameters).forEach(([blockId, requirements]) => {
        if (
          !blockId
          || !Array.isArray(requirements)
          || requirements.length === 0
          || requirements.some((requirement) => (
            !isRecord(requirement)
            || !getProgrammingParameterId(requirement.parameterId)
            || !["fixed", "callParameter"].includes(requirement.mode)
            || (
              requirement.mode === "fixed"
              && !Number.isInteger(getProgrammingIntegerValue(requirement.fixedValue))
            )
          ))
        ) {
          throw new Error(`Invalid required Function Block parameters for ${blockId}: ${level.id}`);
        }
      });
    }
    if (level.constraints.requiredParameterizedActionValues !== undefined) {
      const requiredValues = level.constraints.requiredParameterizedActionValues;
      if (!isRecord(requiredValues) || Object.keys(requiredValues).length === 0) {
        throw new Error(`Invalid required parameterized action values: ${level.id}`);
      }
      Object.entries(requiredValues).forEach(([commandId, requirement]) => {
        if (
          !commandId
          || !isRecord(requirement)
          || typeof requirement.parameterId !== "string"
          || !requirement.parameterId
          || !Number.isInteger(getProgrammingIntegerValue(requirement.value))
        ) {
          throw new Error(`Invalid required parameterized action value for ${commandId}: ${level.id}`);
        }
      });
    }

    return level.constraints;
  }

  function getProgrammingGoalCompletionMode(level) {
    return getProgrammingConstraints(level).goalCompletionMode || "onArrival";
  }

  function getProgrammingRepeatCountRange(level) {
    const constraints = getProgrammingConstraints(level);
    return constraints.repeatCountRange || { min: 1, max: 4 };
  }

  function getProgrammingConditionOptions(level) {
    if (level.conditionOptions === undefined) {
      return [];
    }
    if (!Array.isArray(level.conditionOptions)) {
      throw new Error(`Invalid condition options: ${level.id}`);
    }
    const optionIds = new Set();
    level.conditionOptions.forEach((option) => {
      if (
        !isRecord(option)
        || typeof option.id !== "string"
        || !option.id
        || optionIds.has(option.id)
        || typeof option.label !== "string"
        || !option.label.trim()
        || !isRecord(option.condition)
        || typeof option.condition.type !== "string"
      ) {
        throw new Error(`Invalid condition option: ${level.id}`);
      }
      optionIds.add(option.id);
    });
    return level.conditionOptions;
  }

  function getProgrammingConditionOption(level, optionId) {
    return getProgrammingConditionOptions(level).find((option) => option.id === optionId) || null;
  }

  function getSelectedProgrammingConditionOption(level, node) {
    const option = getProgrammingConditionOption(level, node.conditionId);
    return option && isRecord(node.condition)
      && JSON.stringify(option.condition) === JSON.stringify(node.condition)
      ? option
      : null;
  }

  function createProgrammingConditionField({
    node,
    level,
    label,
    className,
    dataAttribute,
  }) {
    const options = getProgrammingConditionOptions(level);
    if (options.length === 0) {
      throw new Error(`Missing condition options for ${level.id}.`);
    }
    const selectedOption = getProgrammingConditionOption(level, node.conditionId);
    const field = createElement("label", "program-condition-field");
    field.append(createElement("span", "", label));
    if (!selectedOption) {
      field.classList.add("is-required");
      field.append(createElement("span", "program-repeat-count-required", "必須"));
    }
    const select = createElement("select", className);
    select.dataset[dataAttribute] = node.nodeId;
    select.required = true;
    select.setAttribute("aria-required", "true");
    select.setAttribute("aria-invalid", String(!selectedOption));
    select.setAttribute(
      "aria-label",
      selectedOption
        ? `条件。${selectedOption.label}`
        : "条件。必須。条件をえらんでね",
    );
    select.disabled = programmingState.isRunning;
    const placeholder = createElement("option", "", "条件をえらんでね");
    placeholder.value = "";
    placeholder.disabled = true;
    placeholder.selected = !selectedOption;
    select.append(placeholder);
    options.forEach((option) => {
      const optionElement = createElement("option", "", option.label);
      optionElement.value = option.id;
      optionElement.selected = option.id === selectedOption?.id;
      select.append(optionElement);
    });
    field.append(select);
    return { element: field, select };
  }

  function getProgrammingConditionalEditor(puzzleSet) {
    const editor = puzzleSet.conditionalEditor;
    if (!editor) {
      return null;
    }
    if (
      !Array.isArray(editor.branchCommandIds)
      || editor.branchCommandIds.length === 0
      || editor.branchCommandIds.some((commandId) => (
        typeof commandId !== "string"
        || !puzzleSet.commands.some((command) => command.id === commandId)
      ))
    ) {
      throw new Error(`Invalid conditional editor: ${puzzleSet.id}`);
    }
    const maxBranchCommands = editor.maxBranchCommands === undefined
      ? puzzleSet.maxBlocks
      : editor.maxBranchCommands;
    if (
      !Number.isInteger(maxBranchCommands)
      || maxBranchCommands < 1
      || maxBranchCommands > puzzleSet.maxBlocks
    ) {
      throw new Error(`Invalid conditional branch limit: ${puzzleSet.id}`);
    }
    const requiredBranches = editor.requiredBranches === undefined
      ? ["then"]
      : editor.requiredBranches;
    const supportsElse = editor.supportsElse !== false;
    if (
      !Array.isArray(requiredBranches)
      || requiredBranches.some((branch) => !["then", "else"].includes(branch))
      || (!supportsElse && requiredBranches.includes("else"))
    ) {
      throw new Error(`Invalid required conditional branches: ${puzzleSet.id}`);
    }
    return {
      ...editor,
      maxBranchCommands,
      requiredBranches,
      supportsElse,
    };
  }

  function getProgrammingRepeatUntilEditor(puzzleSet) {
    const editor = puzzleSet.repeatUntilEditor;
    if (!editor) {
      return null;
    }
    if (
      !Array.isArray(editor.bodyCommandIds)
      || editor.bodyCommandIds.length === 0
      || editor.bodyCommandIds.some((commandId) => (
        typeof commandId !== "string"
        || !puzzleSet.commands.some((command) => command.id === commandId)
      ))
    ) {
      throw new Error(`Invalid repeat-until editor: ${puzzleSet.id}`);
    }
    const maxBodyCommands = editor.maxBodyCommands === undefined
      ? puzzleSet.maxBlocks
      : editor.maxBodyCommands;
    const maxIterations = editor.maxIterations === undefined ? 12 : editor.maxIterations;
    if (
      !Number.isInteger(maxBodyCommands)
      || maxBodyCommands < 1
      || maxBodyCommands > puzzleSet.maxBlocks
      || !Number.isInteger(maxIterations)
      || maxIterations < 1
      || maxIterations > 12
    ) {
      throw new Error(`Invalid repeat-until editor limits: ${puzzleSet.id}`);
    }
    return { ...editor, maxBodyCommands, maxIterations };
  }

  function getProgramScopeNodeAtPath(path) {
    if (!Array.isArray(path) || path.length === 0) {
      return null;
    }
    const parentSequence = getProgramSequenceAtPath(path.slice(0, -1));
    if (!parentSequence) {
      return null;
    }
    const pathToken = path[path.length - 1];
    const branchPath = parseProgramConditionalBranchPath(pathToken);
    if (branchPath) {
      return parentSequence.find((commandReference) => (
        isProgramConditionalNode(commandReference)
        && commandReference.nodeId === branchPath.nodeId
      )) || null;
    }
    return parentSequence.find((commandReference) => (
      isProgramBodyNode(commandReference)
      && commandReference.nodeId === pathToken
    )) || null;
  }

  function getProgramSequenceScopeInfo(path) {
    if (!Array.isArray(path) || path.length === 0) {
      return { kind: "program", node: null, branch: null };
    }
    const pathToken = path[path.length - 1];
    const branchPath = parseProgramConditionalBranchPath(pathToken);
    const node = getProgramScopeNodeAtPath(path);
    if (!node) {
      return { kind: "invalid", node: null, branch: null };
    }
    return branchPath
      ? { kind: "conditionalBranch", node, branch: branchPath.branch }
      : { kind: node.programNodeType, node, branch: null };
  }

  function getProgrammingScopedCommandIds(puzzleSet, path) {
    const scopeInfo = getProgramSequenceScopeInfo(path);
    if (scopeInfo.kind === "conditionalBranch") {
      return getProgrammingConditionalEditor(puzzleSet)?.branchCommandIds || null;
    }
    if (scopeInfo.kind === "repeatUntil") {
      return getProgrammingRepeatUntilEditor(puzzleSet)?.bodyCommandIds || null;
    }
    return null;
  }

  function programScopePathContainsNode(path, nodeId) {
    return path.some((pathToken) => (
      pathToken === nodeId
      || parseProgramConditionalBranchPath(pathToken)?.nodeId === nodeId
    ));
  }

  function getProgrammingBlockLimit(puzzleSet, level) {
    const constraints = getProgrammingConstraints(level);
    if (constraints.maxTopLevelBlocks === undefined) {
      return puzzleSet.maxBlocks;
    }
    if (
      !Number.isInteger(constraints.maxTopLevelBlocks)
      || constraints.maxTopLevelBlocks < 1
      || constraints.maxTopLevelBlocks > puzzleSet.maxBlocks
    ) {
      throw new Error(`Invalid top-level block limit: ${level.id}`);
    }

    return constraints.maxTopLevelBlocks;
  }

  function getProgrammingSequenceLimit(puzzleSet, level, arrayPath) {
    if (arrayPath.length === 0) {
      return getProgrammingBlockLimit(puzzleSet, level);
    }
    const scopeInfo = getProgramSequenceScopeInfo(arrayPath);
    if (scopeInfo.kind === "conditionalBranch") {
      return getProgrammingConditionalEditor(puzzleSet)?.maxBranchCommands || puzzleSet.maxBlocks;
    }
    if (scopeInfo.kind === "repeatUntil") {
      return getProgrammingRepeatUntilEditor(puzzleSet)?.maxBodyCommands || puzzleSet.maxBlocks;
    }
    return puzzleSet.maxBlocks;
  }

  function getProgrammingCommandKindLabel(kind) {
    const labels = {
      moveForward: "前へ進む",
      parameterizedAction: "パラメータ付きの動き",
      turnLeft: "左に曲がる",
      turnRight: "右に曲がる",
      repeat: "くり返し",
      repeatUntil: "条件までくり返す",
      conditional: "条件",
      call: "Function Block",
      collect: "星をひろう",
      eventHandler: "イベント",
      sendMessage: "メッセージ",
      waitForMessage: "返信待ち",
      wait: "まつ",
      openDoor: "ドアを開ける",
    };
    return labels[kind] || "この種類の";
  }

  function getProgrammingActorLabel(level, actorId) {
    if (actorId === "player") {
      return "主人公";
    }
    if (level.companion && actorId === level.companion.id) {
      return level.companion.label || "仲間";
    }
    return actorId || "相手";
  }

  function getProgrammingConstraintGuidance(puzzleSet, level) {
    const constraints = getProgrammingConstraints(level);
    const guidance = [];

    if (getProgrammingGoalCompletionMode(level) === "exactStop") {
      guidance.push("ゴールのマスでぴったり止まろう。");
    }

    const maxTopLevelBlocks = getProgrammingBlockLimit(puzzleSet, level);
    if (maxTopLevelBlocks < puzzleSet.maxBlocks) {
      guidance.push(`このもんだいではブロックを${maxTopLevelBlocks}こまでならべられるよ。`);
    }

    const maximumCounts = constraints.maxCommandCounts === undefined
      ? {}
      : constraints.maxCommandCounts;
    if (!isRecord(maximumCounts)) {
      throw new Error(`Invalid maximum command counts: ${level.id}`);
    }
    for (const [kind, maximum] of Object.entries(maximumCounts)) {
      if (!Number.isInteger(maximum) || maximum < 0) {
        throw new Error(`Invalid maximum count for ${kind}: ${level.id}`);
      }
      guidance.push(`「${getProgrammingCommandKindLabel(kind)}」ブロックは${maximum}こまでつかえるよ。`);
    }
    if (constraints.minRepeatCount !== undefined) {
      guidance.push(`くり返す回数は${constraints.minRepeatCount}回以上にしよう。`);
    }

    return guidance;
  }

  function getProgrammingConstraintHint(level) {
    const hint = getProgrammingConstraints(level).hint;
    if (hint !== undefined && typeof hint !== "string") {
      throw new Error(`Invalid programming constraint hint: ${level.id}`);
    }
    return hint && hint.trim()
      ? hint
      : "問題文とマップを見直して、使えるブロックで少しずつ試そう。";
  }

  function getAvailableProgrammingCommands(puzzleSet, level) {
    const commands = puzzleSet.commands.map((command) => (
      getProgrammingCommand(puzzleSet, command.id)
    ));
    const editor = puzzleSet.customBlockEditor;
    const constraints = getProgrammingConstraints(level);
    if (
      editor
      && constraints.allowFunctionBlockEditor !== false
      && programmingState.customBlock
    ) {
      commands.push(getProgrammingCommand(puzzleSet, editor.callCommandId));
    }

    const allowedKinds = constraints.allowedCommandKinds;
    const allowedIds = constraints.allowedCommandIds;
    if (
      allowedKinds !== undefined
      && (!Array.isArray(allowedKinds) || allowedKinds.some((kind) => typeof kind !== "string"))
    ) {
      throw new Error(`Invalid allowed command kinds: ${level.id}`);
    }
    if (
      allowedIds !== undefined
      && (!Array.isArray(allowedIds) || allowedIds.some((id) => typeof id !== "string"))
    ) {
      throw new Error(`Invalid allowed command IDs: ${level.id}`);
    }

    const scopedCommandIds = getProgrammingScopedCommandIds(
      puzzleSet,
      programmingState.activeProgramPath,
    );
    return commands.filter((command) => (
      scopedCommandIds
        ? scopedCommandIds.includes(command.id)
        : (
          (allowedKinds === undefined || allowedKinds.includes(command.kind))
          && (allowedIds === undefined || allowedIds.includes(command.id))
        )
    ));
  }

  function getProgrammingFunctionBlock(puzzleSet, blockId) {
    if (puzzleSet.customBlockEditor && blockId === puzzleSet.customBlockEditor.blockId) {
      return programmingState.customBlock;
    }

    return (puzzleSet.functionBlocks || []).find((block) => block.id === blockId) || null;
  }

  function renderFunctionBlockInspector(puzzleSet) {
    const block = programmingState.inspectedFunctionBlockId
      ? getProgrammingFunctionBlock(puzzleSet, programmingState.inspectedFunctionBlockId)
      : null;
    elements.functionBlockInspectorContents.replaceChildren();
    elements.functionBlockInspector.hidden = !block;
    if (!block) {
      programmingState.inspectedFunctionBlockId = null;
      return;
    }

    elements.functionBlockInspectorTitle.textContent = `「${block.name}」の中身`;
    if (!Array.isArray(block.body) || block.body.length === 0) {
      elements.functionBlockInspectorContents.append(
        createElement("li", "function-block-content-empty", "中身はまだないよ。"),
      );
      return;
    }

    block.body.forEach((commandId, index) => {
      const command = getProgrammingCommand(puzzleSet, commandId);
      if (!command) {
        throw new Error(`Unknown Function Block command: ${commandId}`);
      }

      const step = createElement("li", "function-block-content-step");
      step.append(
        createElement("span", "function-block-content-number", String(index + 1)),
        createElement("span", "function-block-content-icon", command.icon),
        createElement("span", "function-block-content-label", command.label),
      );
      elements.functionBlockInspectorContents.append(step);
    });
  }

  function openFunctionBlockInspector(blockId, trigger) {
    const puzzleSet = getCurrentProgrammingPuzzleSet();
    const block = getProgrammingFunctionBlock(puzzleSet, blockId);
    if (!block) {
      throw new Error(`Unknown Function Block: ${blockId}`);
    }

    functionBlockInspectorTrigger = trigger;
    programmingState.inspectedFunctionBlockId = blockId;
    renderFunctionBlockInspector(puzzleSet);
    elements.functionBlockInspectorTitle.focus();
  }

  function closeFunctionBlockInspector() {
    const trigger = functionBlockInspectorTrigger;
    functionBlockInspectorTrigger = null;
    programmingState.inspectedFunctionBlockId = null;
    renderFunctionBlockInspector(getCurrentProgrammingPuzzleSet());
    if (trigger && trigger.isConnected) {
      trigger.focus();
    } else {
      elements.programmingRunButton.focus();
    }
  }

  function getCurrentProgrammingLevel() {
    return getCurrentProgrammingPuzzleSet().puzzles.find(
      (level) => level.number === programmingState.levelNumber,
    );
  }

  function initializeProgrammingLevelState(level) {
    const definitions = level.variables || {};
    if (!isRecord(definitions)) {
      throw new Error(`Invalid programming variables: ${level.id}`);
    }

    programmingState.variables = {};
    Object.entries(definitions).forEach(([id, definition]) => {
      if (!isRecord(definition) || !Number.isFinite(definition.initialValue)) {
        throw new Error(`Invalid programming variable: ${id}`);
      }
      programmingState.variables[id] = definition.initialValue;
    });
    programmingState.collectedItemIds = new Set();
    const openDoorIds = level.initiallyOpenDoors === undefined ? [] : level.initiallyOpenDoors;
    if (!Array.isArray(openDoorIds) || openDoorIds.some((doorId) => typeof doorId !== "string")) {
      throw new Error(`Invalid initially open doors: ${level.id}`);
    }
    programmingState.openDoorIds = new Set(openDoorIds);
    if (level.companion) {
      if (
        !isRecord(level.companion)
        || !isRecord(level.companion.start)
        || !Number.isInteger(level.companion.start.x)
        || !Number.isInteger(level.companion.start.y)
        || !Number.isInteger(level.companion.start.direction)
      ) {
        throw new Error(`Invalid companion start: ${level.id}`);
      }
      programmingState.companion = {
        id: level.companion.id,
        position: { x: level.companion.start.x, y: level.companion.start.y },
        direction: level.companion.start.direction,
        trail: [],
      };
    } else {
      programmingState.companion = null;
    }
    programmingState.activeCharacterId = "player";
  }

  function isProgrammingGoal(position, level) {
    return position.x === level.goal.x && position.y === level.goal.y;
  }

  function getProgrammingObstacle(position, level) {
    return (level.obstacles || []).find(
      (obstacle) => obstacle.x === position.x && obstacle.y === position.y,
    ) || null;
  }

  function getProgrammingObstacleAsset(obstacle, puzzleSet) {
    const assetIds = puzzleSet.visualAssets.obstacles;
    if (obstacle.assetId !== assetIds[obstacle.type]) {
      throw new Error(`Obstacle asset does not match type: ${obstacle.type}`);
    }

    return requireVisualAsset(obstacle.assetId, "cell-obstacle", obstacle.type);
  }

  function getProgrammingWallAsset(wall, puzzleSet) {
    if (wall.assetId !== puzzleSet.visualAssets.wall) {
      throw new Error("Wall edge references an unknown visual asset.");
    }

    return requireVisualAsset(wall.assetId, "edge-wall", "wall");
  }

  function getProgrammingMarkerAsset(marker) {
    return requireVisualAsset(marker.assetId, "condition-marker", marker.id);
  }

  function getProgrammingCollectibleAsset(collectible, puzzleSet) {
    if (collectible.assetId !== puzzleSet.visualAssets.collectibles[collectible.type]) {
      throw new Error(`Collectible asset does not match type: ${collectible.type}`);
    }

    return requireVisualAsset(collectible.assetId, "collectible", collectible.type);
  }

  function getProgrammingDoorAsset(door, isOpen, puzzleSet) {
    const doorAssets = puzzleSet.visualAssets.doors;
    if (
      door.closedAssetId !== doorAssets.closed
      || door.openAssetId !== doorAssets.open
    ) {
      throw new Error(`Door assets do not match door: ${door.id}`);
    }

    const assetId = isOpen ? door.openAssetId : door.closedAssetId;
    return requireVisualAsset(assetId, "edge-door", isOpen ? "open" : "closed");
  }

  function getProgrammingEventTriggerAsset(trigger, puzzleSet) {
    if (trigger.assetId !== puzzleSet.visualAssets.eventTrigger) {
      throw new Error(`Event trigger asset does not match: ${trigger.id}`);
    }

    return requireVisualAsset(trigger.assetId, "event-trigger", "switch");
  }

  function getProgrammingWallBetween(from, to, level) {
    const deltaX = to.x - from.x;
    const deltaY = to.y - from.y;
    const direction = deltaX === 1 && deltaY === 0
      ? "east"
      : deltaX === -1 && deltaY === 0
        ? "west"
        : deltaX === 0 && deltaY === 1
          ? "south"
          : deltaX === 0 && deltaY === -1
            ? "north"
            : null;
    if (!direction) {
      return null;
    }

    const oppositeDirection = {
      east: "west",
      west: "east",
      north: "south",
      south: "north",
    }[direction];
    return (level.walls || []).find((wall) => (
      (wall.x === from.x && wall.y === from.y && wall.direction === direction)
      || (wall.x === to.x && wall.y === to.y && wall.direction === oppositeDirection)
    )) || null;
  }

  function isProgrammingWallBetween(from, to, level) {
    return getProgrammingWallBetween(from, to, level) !== null;
  }

  function getProgrammingDoorBetween(from, to, level) {
    const deltaX = to.x - from.x;
    const deltaY = to.y - from.y;
    const direction = deltaX === 1 && deltaY === 0
      ? "east"
      : deltaX === -1 && deltaY === 0
        ? "west"
        : deltaX === 0 && deltaY === 1
          ? "south"
          : deltaX === 0 && deltaY === -1
            ? "north"
            : null;
    if (!direction) {
      return null;
    }

    const oppositeDirection = {
      east: "west",
      west: "east",
      north: "south",
      south: "north",
    }[direction];
    return (level.doors || []).find((door) => (
      (door.x === from.x && door.y === from.y && door.direction === direction)
      || (door.x === to.x && door.y === to.y && door.direction === oppositeDirection)
    )) || null;
  }

  function getProgrammingBlockedMessage(reason) {
    const messages = {
      boundary: "マップの外には進めないよ。",
      wall: "マスとマスの間に壁があるよ。",
      door: "ドアが閉まっているよ。合図やルールを確認してみよう。",
      pond: "池のマスには入れないよ。",
      building: "建物のマスには入れないよ。",
      noCollectible: "ここにはひろえるものがないよ。",
      loopLimit: "くり返しの回数が多いみたい。条件をたしかめよう。",
    };
    const message = messages[reason];
    if (!message) {
      throw new Error(`Unknown programming block reason: ${reason}`);
    }

    return message;
  }

  function renderProgrammingLevelNav() {
    const puzzleSet = getCurrentProgrammingPuzzleSet();
    const milestoneRun = programmingState.milestoneRun;
    const progress = milestoneRun ? null : getProgrammingProgress(programmingState.activeProfileId);
    const completedLevels = milestoneRun
      ? milestoneRun.completedLevelNumbers
      : getCompletedProgrammingLevels(progress, puzzleSet);
    elements.programmingLevelNav.replaceChildren();

    puzzleSet.puzzles.forEach((level) => {
      const completed = completedLevels.includes(level.number);
      const skipped = milestoneRun && milestoneRun.skippedLevelNumbers.includes(level.number);
      const unlocked = milestoneRun
        ? level.number === milestoneRun.currentLevelNumber
        : isProgrammingLevelUnlocked(
          progress,
          level.number,
          puzzleSet,
          programmingState.activeProfileId,
        );
      const className = completed ? "is-complete" : unlocked ? "is-ready" : "is-locked";
      const button = createElement("button", `program-level-button ${className}`);
      button.type = "button";
      button.dataset.programmingLevel = String(level.number);
      button.dataset.locked = String(!unlocked);
      button.disabled = !unlocked || programmingState.isRunning;
      if (level.number === programmingState.levelNumber) {
        button.setAttribute("aria-current", "step");
      }

      button.append(
        createElement("span", "program-level-number", `パズル ${level.number}`),
        createElement("span", "program-level-name", level.title),
        createElement(
          "span",
          `program-level-status ${className}`,
          completed ? "クリア" : skipped ? "とばした" : unlocked ? "あそべるよ" : "ロック中",
        ),
      );
      elements.programmingLevelNav.append(button);
    });
  }

  function getProgrammingCompanionRules(level, puzzleSet) {
    const companion = level.companion;
    if (!companion || companion.rules === undefined) {
      return [];
    }
    if (!Array.isArray(companion.rules) || typeof companion.id !== "string") {
      throw new Error(`Invalid companion rules: ${level.id}`);
    }

    return companion.rules.map((rule) => {
      if (
        !isRecord(rule)
        || typeof rule.id !== "string"
        || typeof rule.eventType !== "string"
        || !["start", "touch", "collect", "message"].includes(rule.eventType)
        || (rule.eventType === "message" && typeof rule.eventId !== "string")
        || typeof rule.triggerLabel !== "string"
        || !Array.isArray(rule.body)
        || rule.body.length === 0
      ) {
        throw new Error(`Invalid companion rule in ${level.id}.`);
      }

      rule.body.forEach((commandId) => {
        if (typeof commandId !== "string" || !getProgrammingCommand(puzzleSet, commandId)) {
          throw new Error(`Unknown companion rule command: ${commandId}`);
        }
      });

      return {
        ...rule,
        actorId: companion.id,
      };
    });
  }

  function renderProgrammingCompanionRules(level, puzzleSet) {
    const rules = getProgrammingCompanionRules(level, puzzleSet);
    elements.programmingCompanionRulesList.replaceChildren();
    elements.programmingCompanionRules.hidden = rules.length === 0;
    rules.forEach((rule) => {
      const item = createElement("li", "program-companion-rule");
      item.append(createElement("p", "program-companion-rule-trigger", rule.triggerLabel));
      const actions = createElement("ol", "program-companion-rule-actions");
      rule.body.forEach((commandId) => {
        const command = getProgrammingCommand(puzzleSet, commandId);
        actions.append(createElement("li", "", command.label));
      });
      item.append(actions);
      elements.programmingCompanionRulesList.append(item);
    });
  }

  function renderProgrammingBoard() {
    const puzzleSet = getCurrentProgrammingPuzzleSet();
    const level = getCurrentProgrammingLevel();
    const profile = appData.profiles.find((item) => item.id === programmingState.activeProfileId);
    if (!profile) {
      throw new Error(`Unknown programming profile: ${programmingState.activeProfileId}`);
    }
    renderProgrammingCompanionRules(level, puzzleSet);

    const markers = level.markers || [];
    const walls = level.walls || [];
    const obstacles = level.obstacles || [];
    const collectibles = level.collectibles || [];
    const doors = level.doors || [];
    const eventTriggers = level.eventTriggers || [];
    const companion = programmingState.companion;
    const characterAsset = getProfileAvatarAsset(profile);
    const directionArrowAsset = requireVisualAsset(
      puzzleSet.visualAssets.directionArrow,
      "map-indicator",
      "direction-arrow",
    );
    const goalAsset = requireVisualAsset(
      puzzleSet.visualAssets.goal,
      "map-entity",
      "goal",
    );
    const companionAsset = companion
      ? requireVisualAsset(puzzleSet.visualAssets.companion, "map-entity", "companion")
      : null;
    elements.programmingBoard.replaceChildren();
    elements.programmingBoard.style.gridTemplateColumns = `repeat(${puzzleSet.gridSize}, minmax(0, 1fr))`;
    elements.programmingBoard.style.gridTemplateRows = `repeat(${puzzleSet.gridSize}, minmax(0, 1fr))`;
    const directions = ["右", "下", "左", "上"];
    const wallDirections = { north: "上", east: "右", south: "下", west: "左" };
    const wallDescription = walls
      .map((wall) => {
        const side = wallDirections[wall.direction];
        if (!side) {
          throw new Error(`Unknown programming wall direction: ${wall.direction}`);
        }
        const asset = getProgrammingWallAsset(wall, puzzleSet);
        return `${wall.y + 1}行${wall.x + 1}列の${side}側に${asset.label}`;
      })
      .join("。");
    const obstacleDescription = obstacles
      .map((obstacle) => {
        const asset = getProgrammingObstacleAsset(obstacle, puzzleSet);
        return `${asset.label}は${obstacle.y + 1}行${obstacle.x + 1}列`;
      })
      .join("。");
    const markerDescription = markers
      .map((marker) => {
        const asset = getProgrammingMarkerAsset(marker);
        if (marker.label !== asset.label) {
          throw new Error(`Map marker label does not match asset: ${marker.assetId}`);
        }
        return `${asset.label}は${marker.y + 1}行${marker.x + 1}列`;
      })
      .join("。");
    const collectibleDescription = collectibles
      .filter((item) => !programmingState.collectedItemIds.has(item.id))
      .map((item) => {
        const asset = getProgrammingCollectibleAsset(item, puzzleSet);
        return `${asset.label}は${item.y + 1}行${item.x + 1}列`;
      })
      .join("。");
    const doorDescription = doors
      .map((door) => {
        const open = programmingState.openDoorIds.has(door.id);
        const asset = getProgrammingDoorAsset(door, open, puzzleSet);
        return `${asset.label}は${door.y + 1}行${door.x + 1}列の${wallDirections[door.direction]}側`;
      })
      .join("。");
    const eventDescription = eventTriggers
      .map((trigger) => {
        const asset = getProgrammingEventTriggerAsset(trigger, puzzleSet);
        return `${asset.label}は${trigger.y + 1}行${trigger.x + 1}列`;
      })
      .join("。");
    const variableDefinitions = level.variables || {};
    const variableText = Object.entries(variableDefinitions)
      .map(([id, definition]) => {
        const value = programmingState.variables[id];
        return `${definition.label}：${value}${definition.unit || ""}`;
      })
      .join(" ／ ");
    elements.programmingVariableDisplay.hidden = variableText.length === 0;
    elements.programmingVariableDisplay.textContent = variableText;
    elements.programmingBoard.setAttribute("role", "img");
    elements.programmingBoard.setAttribute(
      "aria-label",
      `${puzzleSet.gridSize}かける${puzzleSet.gridSize}マス。${profile.name}さんの頭アイコンは${programmingState.position.y + 1}行${programmingState.position.x + 1}列。向き矢印は${directions[programmingState.direction]}向き。ゴールは${level.goal.y + 1}行${level.goal.x + 1}列。${wallDescription ? `${wallDescription}。` : ""}${doorDescription ? `${doorDescription}。` : ""}${obstacleDescription ? `${obstacleDescription}。` : ""}${collectibleDescription ? `${collectibleDescription}。` : ""}${eventDescription ? `${eventDescription}。` : ""}${markerDescription ? `${markerDescription}。` : ""}${companion ? `仲間は${companion.position.y + 1}行${companion.position.x + 1}列。` : ""}${variableText ? `${variableText}。` : ""}${programmingState.trail.length}マスをとおったよ。`,
    );
    elements.programmingBoardLegend.replaceChildren(
      createVisualLegendItem(
        characterAsset.id,
        "プロフィール",
        "profile-avatar",
        characterAsset.type,
      ),
      createVisualLegendItem(
        directionArrowAsset.id,
        directionArrowAsset.label,
        "map-indicator",
        "direction-arrow",
      ),
      createVisualLegendItem(goalAsset.id, goalAsset.label, "map-entity", "goal"),
    );
    if (walls.length > 0) {
      const wallAsset = getProgrammingWallAsset(walls[0], puzzleSet);
      elements.programmingBoardLegend.append(
        createVisualLegendItem(wallAsset.id, wallAsset.label, "edge-wall", "wall"),
      );
    }
    if (doors.length > 0) {
      const doorAsset = getProgrammingDoorAsset(doors[0], false, puzzleSet);
      elements.programmingBoardLegend.append(
        createVisualLegendItem(doorAsset.id, "ドア（開閉）", "edge-door", "closed"),
      );
    }
    Array.from(new Map(obstacles.map((obstacle) => [obstacle.type, obstacle])).values())
      .forEach((obstacle) => {
      const asset = getProgrammingObstacleAsset(obstacle, puzzleSet);
      elements.programmingBoardLegend.append(
        createVisualLegendItem(asset.id, asset.label, "cell-obstacle", obstacle.type),
      );
    });
    Array.from(new Map(collectibles.map((item) => [item.type, item])).values())
      .forEach((item) => {
        const asset = getProgrammingCollectibleAsset(item, puzzleSet);
        elements.programmingBoardLegend.append(
          createVisualLegendItem(asset.id, asset.label, "collectible", item.type),
        );
      });
    if (eventTriggers.length > 0) {
      const triggerAsset = getProgrammingEventTriggerAsset(eventTriggers[0], puzzleSet);
      elements.programmingBoardLegend.append(
        createVisualLegendItem(triggerAsset.id, triggerAsset.label, "event-trigger", "switch"),
      );
    }
    if (companionAsset) {
      elements.programmingBoardLegend.append(
        createVisualLegendItem(companionAsset.id, companionAsset.label, "map-entity", "companion"),
      );
    }
    Array.from(new Map(markers.map((marker) => [marker.assetId, marker])).values()).forEach((marker) => {
      const asset = getProgrammingMarkerAsset(marker);
      elements.programmingBoardLegend.append(
        createVisualLegendItem(asset.id, asset.label, "condition-marker", marker.id),
      );
    });

    for (let y = 0; y < puzzleSet.gridSize; y += 1) {
      for (let x = 0; x < puzzleSet.gridSize; x += 1) {
        const position = { x, y };
        const isStart = x === level.start.x && y === level.start.y;
        const isGoal = x === level.goal.x && y === level.goal.y;
        const obstacle = getProgrammingObstacle(position, level);
        const collectible = collectibles.find((item) => (
          item.x === x
          && item.y === y
          && !programmingState.collectedItemIds.has(item.id)
        ));
        const wallEdges = walls.filter((wall) => wall.x === x && wall.y === y);
        const doorEdges = doors.filter((door) => door.x === x && door.y === y);
        const marker = markers.find((item) => item.x === x && item.y === y);
        const eventTrigger = eventTriggers.find((item) => item.x === x && item.y === y);
        const isTrail = programmingState.trail.some((step) => step.x === x && step.y === y);
        const hasCharacter = x === programmingState.position.x && y === programmingState.position.y;
        const hasCompanion = companion
          && x === companion.position.x
          && y === companion.position.y;
        const cellClasses = ["program-cell"];

        if (isTrail) {
          cellClasses.push("is-trail");
        }
        if (isStart) {
          cellClasses.push("is-start");
        }
        if (isGoal) {
          cellClasses.push("is-goal");
        }
        if (obstacle) {
          getProgrammingObstacleAsset(obstacle, puzzleSet);
          cellClasses.push("is-obstacle", `is-obstacle-${obstacle.type}`);
        }

        const cell = createElement("div", cellClasses.join(" "));
        cell.setAttribute("aria-hidden", "true");
        if (isGoal) {
          cell.append(createVisualAssetImage(goalAsset.id, "program-goal-marker", "map-entity", "goal"));
        }
        if (obstacle) {
          const obstacleAsset = getProgrammingObstacleAsset(obstacle, puzzleSet);
          cell.append(
            createVisualAssetImage(
              obstacleAsset.id,
              "program-obstacle-marker",
              "cell-obstacle",
              obstacle.type,
            ),
          );
        }
        if (collectible) {
          const asset = getProgrammingCollectibleAsset(collectible, puzzleSet);
          cell.append(
            createVisualAssetImage(asset.id, "program-collectible-marker", "collectible", collectible.type),
          );
        }
        if (eventTrigger) {
          const asset = getProgrammingEventTriggerAsset(eventTrigger, puzzleSet);
          cell.append(
            createVisualAssetImage(asset.id, "program-event-trigger", "event-trigger", "switch"),
          );
        }
        wallEdges.forEach((wall) => {
          if (!wallDirections[wall.direction]) {
            throw new Error(`Unknown programming wall direction: ${wall.direction}`);
          }
          const wallAsset = getProgrammingWallAsset(wall, puzzleSet);
          cell.append(
            createVisualAssetImage(
              wallAsset.id,
              `program-wall-edge is-${wall.direction}`,
              "edge-wall",
              "wall",
            ),
          );
        });
        if (wallEdges.length > 0) {
          cell.classList.add("has-wall-edge");
        }
        doorEdges.forEach((door) => {
          if (!wallDirections[door.direction]) {
            throw new Error(`Unknown programming door direction: ${door.direction}`);
          }
          const open = programmingState.openDoorIds.has(door.id);
          const asset = getProgrammingDoorAsset(door, open, puzzleSet);
          cell.append(
            createVisualAssetImage(
              asset.id,
              `program-door-edge is-${door.direction}${open ? " is-open" : ""}`,
              "edge-door",
              open ? "open" : "closed",
            ),
          );
        });
        if (marker) {
          const markerAsset = getProgrammingMarkerAsset(marker);
          cell.append(
            createVisualAssetImage(
              markerAsset.id,
              "program-marker",
              "condition-marker",
              marker.id,
            ),
          );
        }
        if (hasCharacter) {
          const character = createVisualAssetImage(
            characterAsset.id,
            "program-character",
            "profile-avatar",
            characterAsset.type,
          );
          cell.append(character);
          const directionArrow = createVisualAssetImage(
            directionArrowAsset.id,
            "program-direction-indicator",
            "map-indicator",
            "direction-arrow",
          );
          const directionRotation = [90, 180, 270, 0][programmingState.direction];
          directionArrow.style.transform = `rotate(${directionRotation}deg)`;
          cell.append(directionArrow);
        }
        if (hasCompanion) {
          cell.append(
            createVisualAssetImage(
              companionAsset.id,
              "program-companion-character",
              "map-entity",
              "companion",
            ),
          );
        }
        elements.programmingBoard.append(cell);
      }
    }
  }

  function clearProgrammingBlockLimitFeedback() {
    window.clearTimeout(programmingBlockLimitFeedbackTimer);
    programmingBlockLimitFeedbackTimer = null;
    programmingBlockLimitFeedbackToken += 1;
    window.clearTimeout(programmingRejectedFeedbackTimer);
    programmingRejectedFeedbackTimer = null;
    programmingRejectedFeedbackToken += 1;
    elements.programmingSequence.classList.remove("is-limit-reached");
    elements.programmingSequence.classList.remove("is-rejected");
    if (elements.programmingStatus.dataset.feedbackCode === "block-limit") {
      setProgrammingStatus("");
    }
  }

  function showProgrammingBlockLimitFeedback() {
    window.clearTimeout(programmingBlockLimitFeedbackTimer);
    window.clearTimeout(programmingRejectedFeedbackTimer);
    const feedbackToken = programmingBlockLimitFeedbackToken + 1;
    programmingBlockLimitFeedbackToken = feedbackToken;
    programmingRejectedFeedbackToken += 1;
    elements.programmingSequence.classList.remove("is-limit-reached");
    void elements.programmingSequence.offsetWidth;
    elements.programmingSequence.classList.add("is-limit-reached");
    setProgrammingStatus("");

    window.requestAnimationFrame(() => {
      if (programmingBlockLimitFeedbackToken === feedbackToken) {
        setProgrammingStatus(
          "ブロック数の上限です。",
          "error",
          { animate: true, code: "block-limit" },
        );
      }
    });

    programmingBlockLimitFeedbackTimer = window.setTimeout(() => {
      if (programmingBlockLimitFeedbackToken !== feedbackToken) {
        return;
      }

      elements.programmingSequence.classList.remove("is-limit-reached");
      if (elements.programmingStatus.dataset.feedbackCode === "block-limit") {
        setProgrammingStatus("");
      }
      programmingBlockLimitFeedbackTimer = null;
    }, 1400);
  }

  function createProgramMoveButton(index, sequence, arrayPath, direction) {
    const movingUp = direction < 0;
    const position = formatProgramSequenceSpokenPosition(arrayPath, index);
    const button = createElement(
      "button",
      "program-step-reorder",
      movingUp ? "↑" : "↓",
    );
    button.type = "button";
    button.dataset.moveProgramEntry = encodeProgramEntryPath(arrayPath, index);
    button.dataset.moveDirection = String(direction);
    button.disabled = programmingState.isRunning
      || (movingUp ? index === 0 : index === sequence.length - 1);
    button.setAttribute(
      "aria-label",
      `${position}のブロックを${movingUp ? "上" : "下"}へうごかす`,
    );
    return button;
  }

  function appendProgramSequenceActions(actions, sequence, index, arrayPath) {
    const position = formatProgramSequenceSpokenPosition(arrayPath, index);
    const dragHandle = createElement("button", "program-step-drag-handle", "⋮⋮");
    dragHandle.type = "button";
    dragHandle.dataset.programDragHandle = encodeProgramEntryPath(arrayPath, index);
    dragHandle.setAttribute("aria-label", `${position}のブロックを手前に表示する。ドラッグで移動`);
    dragHandle.title = "タップで手前に表示・ドラッグで移動";
    actions.append(dragHandle);

    const moveUpButton = createProgramMoveButton(index, sequence, arrayPath, -1);
    const moveDownButton = createProgramMoveButton(index, sequence, arrayPath, 1);
    actions.append(moveUpButton, moveDownButton);

    const removeButton = createElement("button", "program-step-remove", "×");
    removeButton.type = "button";
    removeButton.dataset.removeProgramEntry = encodeProgramEntryPath(arrayPath, index);
    removeButton.disabled = programmingState.isRunning;
    removeButton.setAttribute("aria-label", `${position}のブロックをけす`);
    actions.append(removeButton);
  }

  function areProgramPathsEqual(left, right) {
    return left.length === right.length && left.every((pathToken, index) => (
      pathToken === right[index]
    ));
  }

  function isProgramPathPrefix(prefix, path) {
    return prefix.length <= path.length && prefix.every((pathToken, index) => (
      pathToken === path[index]
    ));
  }

  function renderRepeatUntilProgramNode({
    step,
    sequence,
    index,
    arrayPath,
    node,
    command,
    puzzleSet,
    level,
    position,
  }) {
    const bodyPath = [...arrayPath, node.nodeId];
    const activePath = programmingState.activeProgramPath;
    const isActiveTarget = areProgramPathsEqual(bodyPath, activePath);
    const hasActiveDescendant = isProgramPathPrefix(bodyPath, activePath) && !isActiveTarget;
    step.classList.add("program-container-step", "program-repeat-step", "program-repeat-until-step");
    step.dataset.programContainerNodeId = node.nodeId;
    step.dataset.programRepeatUntilNodeId = node.nodeId;
    step.setAttribute(
      "aria-label",
      `${position}の条件付きくり返し。${node.conditionLabel || "条件をえらんでね"}。最大${node.maxIterations}回`,
    );
    step.classList.toggle("is-active-repeat", isActiveTarget);
    step.classList.toggle("has-active-repeat-descendant", hasActiveDescendant);
    if (isActiveTarget || hasActiveDescendant) {
      step.style.zIndex = step.classList.contains("is-frontmost") ? "1000" : "100";
    }

    const heading = createElement("div", "program-repeat-heading program-repeat-until-heading");
    heading.append(createProgramSequenceNumberBadge(arrayPath, index));
    const title = createElement("button", "program-repeat-title");
    title.type = "button";
    title.dataset.selectProgramScope = JSON.stringify(bodyPath);
    title.dataset.programCommandDescription = "true";
    title.dataset.programCommandLabel = command.label;
    const icon = createElement("span", "program-step-icon", command.icon);
    icon.setAttribute("aria-hidden", "true");
    title.append(icon, createElement("span", "program-repeat-label", "条件付きくり返し"));
    title.setAttribute("aria-label", `${position}の条件付きくり返しの中を編集する`);
    title.setAttribute("aria-pressed", String(isActiveTarget));
    heading.append(title);

    const conditionField = createProgrammingConditionField({
      node,
      level,
      label: "くり返す条件",
      className: "program-repeat-until-condition-select",
      dataAttribute: "repeatUntilConditionNodeId",
    });
    conditionField.element.classList.add("program-repeat-until-condition-field");
    heading.append(conditionField.element);
    const maximum = createElement(
      "span",
      "program-repeat-until-limit",
      `最大${node.maxIterations}回`,
    );
    maximum.setAttribute("aria-label", `くり返しの安全上限は${node.maxIterations}回`);
    heading.append(maximum);

    const actions = createElement("div", "program-step-actions program-repeat-actions");
    appendProgramSequenceActions(actions, sequence, index, arrayPath);
    heading.append(actions);

    const targetButton = createElement(
      "button",
      "program-repeat-target",
      isActiveTarget ? "追加先" : "中に追加",
    );
    targetButton.type = "button";
    targetButton.dataset.selectProgramScope = JSON.stringify(bodyPath);
    targetButton.setAttribute("aria-pressed", String(isActiveTarget));
    targetButton.setAttribute("aria-label", `${position}の条件付きくり返しの中に追加する`);
    targetButton.disabled = programmingState.isRunning;
    heading.append(targetButton);

    const bodyLabel = createElement("span", "program-repeat-body-label", "条件の中でくり返す動き");
    const body = createElement("ol", "program-repeat-body program-sequence-body");
    body.setAttribute("aria-label", `${position}の条件付きくり返しの動き`);
    renderProgramSequenceItems(node.body, body, bodyPath, puzzleSet);
    step.append(heading, bodyLabel, body);
  }

  function renderConditionalProgramNode({
    step,
    sequence,
    index,
    arrayPath,
    node,
    command,
    puzzleSet,
    level,
    position,
  }) {
    const editor = getProgrammingConditionalEditor(puzzleSet);
    if (!editor) {
      throw new Error(`Missing conditional editor for ${puzzleSet.id}.`);
    }
    const thenPath = [
      ...arrayPath,
      createProgramConditionalBranchPath(node.nodeId, "then"),
    ];
    const elsePath = [
      ...arrayPath,
      createProgramConditionalBranchPath(node.nodeId, "else"),
    ];
    const activePath = programmingState.activeProgramPath;
    const isActiveTarget = areProgramPathsEqual(thenPath, activePath)
      || (editor.supportsElse && areProgramPathsEqual(elsePath, activePath));
    const hasActiveDescendant = programScopePathContainsNode(activePath, node.nodeId)
      && !isActiveTarget;
    step.classList.add("program-container-step", "program-repeat-step", "program-conditional-step");
    step.dataset.programContainerNodeId = node.nodeId;
    step.dataset.programConditionalNodeId = node.nodeId;
    step.setAttribute(
      "aria-label",
      `${position}の条件分岐。${node.conditionLabel || "条件をえらんでね"}`,
    );
    step.classList.toggle("is-active-repeat", isActiveTarget);
    step.classList.toggle("has-active-repeat-descendant", hasActiveDescendant);
    if (isActiveTarget || hasActiveDescendant) {
      step.style.zIndex = step.classList.contains("is-frontmost") ? "1000" : "100";
    }

    const heading = createElement("div", "program-repeat-heading program-conditional-heading");
    heading.append(createProgramSequenceNumberBadge(arrayPath, index));
    const title = createElement("div", "program-repeat-title program-conditional-title");
    const icon = createElement("span", "program-step-icon", command.icon);
    icon.setAttribute("aria-hidden", "true");
    title.append(icon, createElement("span", "program-repeat-label", "もし〜なら"));
    heading.append(title);
    const conditionField = createProgrammingConditionField({
      node,
      level,
      label: "条件",
      className: "program-conditional-condition-select",
      dataAttribute: "conditionalConditionNodeId",
    });
    conditionField.element.classList.add("program-conditional-condition-field");
    heading.append(conditionField.element);
    const actions = createElement("div", "program-step-actions program-repeat-actions");
    appendProgramSequenceActions(actions, sequence, index, arrayPath);
    heading.append(actions);
    step.append(heading);

    const branches = createElement("div", "program-conditional-branches");
    const requiredBranches = editor.requiredBranches;
    const branchDefinitions = [
      { id: "then", label: "そうなら", path: thenPath },
      { id: "else", label: "そうでなければ", path: elsePath },
    ];
    branchDefinitions.forEach((branch) => {
      if (branch.id === "else" && !editor.supportsElse) {
        return;
      }
      const branchSequence = node.branches[branch.id];
      const branchActive = areProgramPathsEqual(branch.path, activePath);
      const isRequiredEmpty = requiredBranches.includes(branch.id) && branchSequence.length === 0;
      const branchSection = createElement(
        "section",
        `program-conditional-branch${isRequiredEmpty ? " is-required" : ""}`,
      );
      const branchHeading = createElement("div", "program-conditional-branch-heading");
      const branchLabel = createElement("span", "program-conditional-branch-label", branch.label);
      if (isRequiredEmpty) {
        branchLabel.append(createElement("span", "program-repeat-count-required", "必須"));
      }
      branchHeading.append(branchLabel);
      const branchCommandIds = getProgrammingScopedCommandIds(puzzleSet, branch.path);
      if (!branchCommandIds) {
        throw new Error(`Missing branch commands for ${puzzleSet.id}/${level.id}.`);
      }
      const branchCommandLabels = branchCommandIds.map((commandId) => {
        const branchCommand = getProgrammingCommand(puzzleSet, commandId);
        if (!branchCommand) {
          throw new Error(`Unknown conditional branch command: ${commandId}`);
        }
        return branchCommand.label;
      });
      const availableActions = createElement(
        "p",
        "program-conditional-branch-available-actions",
      );
      availableActions.setAttribute(
        "aria-label",
        `${branch.label}で使える動き：${branchCommandLabels.join("、")}`,
      );
      availableActions.append(
        createElement("span", "program-conditional-branch-available-label", "この中で使える："),
        document.createTextNode(branchCommandLabels.join("・")),
      );
      const branchTarget = createElement(
        "button",
        "program-repeat-target",
        branchActive ? "追加先" : "動きを追加",
      );
      branchTarget.type = "button";
      branchTarget.dataset.selectProgramScope = JSON.stringify(branch.path);
      branchTarget.dataset.conditionalBranchNodeId = node.nodeId;
      branchTarget.dataset.conditionalBranchId = branch.id;
      branchTarget.setAttribute("aria-pressed", String(branchActive));
      branchTarget.setAttribute(
        "aria-label",
        `${position}の条件分岐「${branch.label}」の中に追加する`,
      );
      branchTarget.disabled = programmingState.isRunning;
      branchHeading.append(branchTarget);
      branchSection.append(branchHeading, availableActions);

      const branchBody = createElement(
        "ol",
        "program-repeat-body program-sequence-body program-conditional-branch-body",
      );
      branchBody.setAttribute("aria-label", `${position}の条件分岐「${branch.label}」`);
      renderProgramSequenceItems(branchSequence, branchBody, branch.path, puzzleSet);
      branchSection.append(branchBody);
      branches.append(branchSection);
    });
    step.append(branches);
  }

  function renderProgramSequenceItems(sequence, list, arrayPath, puzzleSet) {
    list.dataset.programSequenceContainerPath = JSON.stringify(arrayPath);
    list.classList.remove("has-parameter-input");
    if (sequence.length === 0) {
      const scopeInfo = getProgramSequenceScopeInfo(arrayPath);
      const emptyMessage = arrayPath.length === 0
        ? "ここにブロックがならぶよ"
        : scopeInfo.kind === "conditionalBranch"
          ? `${scopeInfo.branch === "then" ? "そうなら" : "そうでなければ"}の動きを入れよう`
          : scopeInfo.kind === "repeatUntil"
            ? "条件付きくり返しの中に動きを入れよう"
            : "くり返しの中に動きを入れよう";
      list.append(createElement(
        "li",
        "program-sequence-empty",
        emptyMessage,
      ));
      return;
    }

    sequence.forEach((commandReference, index) => {
      const command = getProgrammingCommand(puzzleSet, commandReference);
      if (!command) {
        throw new Error(`Unknown programming command: ${JSON.stringify(commandReference)}`);
      }

      const step = createElement("li", "program-sequence-step");
      const entryPath = encodeProgramEntryPath(arrayPath, index);
      const position = formatProgramSequenceSpokenPosition(arrayPath, index);
      step.dataset.programEntryPath = entryPath;
      step.tabIndex = -1;
      step.setAttribute("aria-label", `${position}のブロック：${command.label}`);
      const promotedEntryPath = programmingState.promotedProgramEntryPath
        ? decodeProgramEntryPath(programmingState.promotedProgramEntryPath)
        : null;
      const isPromotedAncestor = isProgramScopeNode(commandReference)
        && programScopePathContainsNode(promotedEntryPath?.arrayPath || [], commandReference.nodeId);
      const isFrontmost = programmingState.promotedProgramEntryPath === entryPath
        || isPromotedAncestor;
      step.style.zIndex = isFrontmost ? "1000" : String(index + 1);
      if (isFrontmost) {
        step.classList.add("is-frontmost");
      }
      if (isProgramRepeatNode(commandReference)) {
        step.classList.add("program-container-step", "program-repeat-step");
        step.dataset.programRepeatNodeId = commandReference.nodeId;
        step.dataset.programContainerNodeId = commandReference.nodeId;
        const bodyPath = [...arrayPath, commandReference.nodeId];
        const isActiveTarget = areProgramPathsEqual(bodyPath, programmingState.activeProgramPath);
        const hasActiveDescendant = isProgramPathPrefix(bodyPath, programmingState.activeProgramPath)
          && !isActiveTarget;
        if (isActiveTarget) {
          step.classList.add("is-active-repeat");
        } else if (hasActiveDescendant) {
          step.classList.add("has-active-repeat-descendant");
        }
        if (isActiveTarget || hasActiveDescendant) {
          step.style.zIndex = step.classList.contains("is-frontmost") ? "1000" : "100";
        }
        const heading = createElement("div", "program-repeat-heading");
        heading.append(createProgramSequenceNumberBadge(arrayPath, index));
        const commandLabel = createElement("button", "program-repeat-title");
        commandLabel.type = "button";
        commandLabel.dataset.selectProgramScope = JSON.stringify(bodyPath);
        commandLabel.dataset.programCommandDescription = "true";
        commandLabel.dataset.programCommandLabel = command.label;
        const icon = createElement("span", "program-step-icon", command.icon);
        icon.setAttribute("aria-hidden", "true");
        const label = createElement("span", "program-repeat-label", "くり返し");
        commandLabel.append(icon, label);
        commandLabel.setAttribute(
          "aria-label",
          `${position}のくり返しブロックの中を編集する。${command.label}`,
        );
        commandLabel.setAttribute("aria-pressed", String(isActiveTarget));
        commandLabel.title = "このくり返しの中を編集";
        heading.append(commandLabel);

        const countLabel = createElement("label", "program-repeat-count-label");
        countLabel.append(createElement("span", "", "回数"));
        const repeatRange = getProgrammingRepeatCountRange(getCurrentProgrammingLevel());
        const hasValidRepeatCount = Number.isInteger(commandReference.count)
          && commandReference.count >= repeatRange.min
          && commandReference.count <= repeatRange.max;
        countLabel.classList.toggle("is-required", !hasValidRepeatCount);
        if (!hasValidRepeatCount) {
          const requiredMarker = createElement(
            "span",
            "program-repeat-count-required",
            "必須",
          );
          requiredMarker.setAttribute("aria-hidden", "true");
          countLabel.append(requiredMarker);
        }
        const countSelect = createElement("select", "program-repeat-count-select");
        countSelect.dataset.repeatNodeId = commandReference.nodeId;
        countSelect.required = true;
        countSelect.setAttribute("aria-required", "true");
        countSelect.setAttribute("aria-invalid", String(!hasValidRepeatCount));
        countSelect.setAttribute(
          "aria-label",
          hasValidRepeatCount
            ? `${position}のくり返し回数。${commandReference.count}回`
            : `${position}のくり返し回数。必須。回数をえらんでね`,
        );
        countSelect.disabled = programmingState.isRunning;
        const chooseCount = createElement("option", "", "回数をえらんでね");
        chooseCount.value = "";
        chooseCount.disabled = true;
        chooseCount.selected = !hasValidRepeatCount;
        countSelect.append(chooseCount);
        for (let count = repeatRange.min; count <= repeatRange.max; count += 1) {
          const option = createElement("option", "", `${count}回`);
          option.value = String(count);
          option.selected = commandReference.count === count;
          countSelect.append(option);
        }
        countLabel.append(countSelect);
        heading.append(countLabel);

        const actions = createElement("div", "program-step-actions program-repeat-actions");
        appendProgramSequenceActions(actions, sequence, index, arrayPath);
        heading.append(actions);

        const targetButton = createElement(
          "button",
          "program-repeat-target",
          isActiveTarget ? "追加先" : "中に追加",
        );
        targetButton.type = "button";
        targetButton.dataset.selectProgramScope = JSON.stringify(bodyPath);
        targetButton.setAttribute("aria-pressed", String(isActiveTarget));
        targetButton.setAttribute(
          "aria-label",
          `${position}のくり返しブロックの中に追加する`,
        );
        targetButton.disabled = programmingState.isRunning;
        heading.append(targetButton);

        const bodyLabel = createElement("span", "program-repeat-body-label", "くり返しの中");
        const body = createElement("ol", "program-repeat-body program-sequence-body");
        body.setAttribute("aria-label", `${position}のくり返しブロックの中身`);
        renderProgramSequenceItems(commandReference.body, body, bodyPath, puzzleSet);
        step.append(heading, bodyLabel, body);
      } else if (isProgramRepeatUntilNode(commandReference)) {
        step.dataset.programEntryPath = entryPath;
        step.setAttribute("aria-label", `${position}の条件付きくり返しブロック`);
        renderRepeatUntilProgramNode({
          step,
          sequence,
          index,
          arrayPath,
          node: commandReference,
          command,
          puzzleSet,
          level: getCurrentProgrammingLevel(),
          position,
        });
      } else if (isProgramConditionalNode(commandReference)) {
        step.setAttribute("aria-label", `${position}の条件分岐ブロック`);
        renderConditionalProgramNode({
          step,
          sequence,
          index,
          arrayPath,
          node: commandReference,
          command,
          puzzleSet,
          level: getCurrentProgrammingLevel(),
          position,
        });
      } else {
        step.append(createProgramSequenceNumberBadge(arrayPath, index));
        const commandControls = createElement("div", "program-command-controls");
        const commandButton = createElement("button", "program-sequence-command");
        commandButton.type = "button";
        commandButton.dataset.programCommandPath = entryPath;
        commandButton.dataset.programCommandDescription = "true";
        commandButton.dataset.programCommandLabel = command.label;
        commandButton.setAttribute("aria-label", `${position}：${command.label}`);
        commandButton.title = command.label;
        const icon = createElement("span", "program-step-icon", command.icon);
        icon.setAttribute("aria-hidden", "true");
        const labelCharacters = Array.from(command.label);
        const shortLabel = labelCharacters.length > 4
          ? `${labelCharacters.slice(0, 4).join("")}…`
          : command.label;
        const label = createElement(
          "span",
          "program-step-label",
          command.parameter ? command.label : shortLabel,
        );
        label.setAttribute("aria-hidden", "true");
        commandButton.append(icon, label);
        commandControls.append(commandButton);
        let parameterSelector = null;
        let argumentParameter = null;
        let argumentType = null;
        if (command.kind === "call") {
          const block = getProgrammingFunctionBlock(puzzleSet, command.blockId);
          if (!block) {
            throw new Error(`Unknown Function Block: ${command.blockId}`);
          }
          const inspectButton = createElement("button", "program-step-inspect", "中身");
          inspectButton.type = "button";
          inspectButton.dataset.inspectFunctionBlock = command.blockId;
          inspectButton.setAttribute("aria-label", `「${block.name}」の中身を見る`);
          inspectButton.title = "中身を見る";
          inspectButton.disabled = programmingState.isRunning;
          commandControls.append(inspectButton);
          if (command.parameter) {
            argumentParameter = command.parameter;
            argumentType = "call";
          }
        } else if (command.kind === "parameterizedAction") {
          argumentParameter = command.parameter;
          argumentType = "action";
        }

        if (argumentParameter && argumentType) {
          step.classList.add("program-parameter-step");
          const parameter = argumentParameter;
          const parameterStep = parameter.step === undefined ? 1 : parameter.step;
          parameterSelector = createNumericParameterSelector({
            label: parameter.label,
            unit: parameter.unit || "",
            options: getIntegerRangeOptions(
              parameter.min,
              parameter.max,
              parameterStep,
              command.id,
            ),
            initialValue: argumentType === "call"
              ? command.parameterValue
              : command.fixedValue,
            instruction: `${parameter.label}をえらんでね。`,
            disabled: programmingState.isRunning,
            allowUnset: true,
            onChange: (value) => {
              const currentReference = sequence[index];
              const commandId = isRecord(currentReference)
                ? currentReference.id
                : currentReference;
              const updatedReference = isRecord(currentReference)
                ? { ...currentReference }
                : { id: commandId };
              if (argumentType === "call") {
                const args = isRecord(updatedReference.args)
                  ? { ...updatedReference.args }
                  : {};
                args[parameter.id] = value;
                updatedReference.args = args;
              } else {
                updatedReference.mode = "fixed";
                updatedReference.parameterRef = command.parameterRef;
                updatedReference.fixedValue = value;
              }
              sequence[index] = updatedReference;
              const updatedCommand = getProgrammingCommand(puzzleSet, updatedReference);
              if (!updatedCommand) {
                throw new Error(`Unknown programming command: ${commandId}`);
              }
              label.textContent = updatedCommand.label;
              commandButton.dataset.programCommandLabel = updatedCommand.label;
              commandButton.setAttribute(
                "aria-label",
                `${position}：${updatedCommand.label}`,
              );
              commandButton.title = updatedCommand.label;
              step.setAttribute(
                "aria-label",
                `${position}のブロック：${updatedCommand.label}`,
              );
              renderProgramSequenceDescription();
              announceProgrammingInputChange(
                `${parameter.label}を${value}${parameter.unit || ""}にしたよ。`,
              );
            },
          });
          parameterSelector.element.dataset.programParameterId = parameter.id;
          if (argumentType === "call") {
            parameterSelector.element.classList.add("program-call-parameter-selector");
            parameterSelector.element.dataset.programCallBlockId = command.blockId;
          } else {
            parameterSelector.element.classList.add("program-parameterized-action-selector");
            parameterSelector.element.dataset.programActionId = command.id;
          }
        }
        step.append(commandControls);
        if (parameterSelector) {
          step.append(parameterSelector.element);
        }

        const actions = createElement("div", "program-step-actions");
        appendProgramSequenceActions(actions, sequence, index, arrayPath);
        step.append(actions);
      }

      list.append(step);
    });
    list.classList.toggle("has-parameter-input", Boolean(list.querySelector(".program-parameter-step")));
  }

  function renderProgrammingSequenceScope() {
    const path = programmingState.activeProgramPath;
    const puzzleSet = getCurrentProgrammingPuzzleSet();
    const level = getCurrentProgrammingLevel();
    const targetSequence = getProgramSequenceAtPath(path) || [];
    const sequenceLimit = getProgrammingSequenceLimit(puzzleSet, level, path);
    if (
      Number.isInteger(programmingState.activeProgramInsertionIndex)
      && programmingState.activeProgramInsertionIndex >= targetSequence.length
    ) {
      programmingState.activeProgramInsertionIndex = null;
    }
    elements.programmingSequenceScopeLabel.textContent = path.length === 0
      ? `追加先：プログラム全体（${sequenceLimit}こまで）`
      : `追加先：${getProgramScopeLabel(path)}（${sequenceLimit}こまで）`;
    elements.programmingInsertionPoint.replaceChildren();
    const appendOption = createElement("option", "", "いちばん後ろ");
    appendOption.value = "append";
    appendOption.selected = programmingState.activeProgramInsertionIndex === null;
    elements.programmingInsertionPoint.append(appendOption);
    targetSequence.forEach((commandReference, index) => {
      const command = getProgrammingCommand(puzzleSet, commandReference);
      if (!command) {
        throw new Error(`Unknown programming command: ${JSON.stringify(commandReference)}`);
      }
      const label = command.label.length > 10
        ? `${Array.from(command.label).slice(0, 10).join("")}…`
        : command.label;
      const position = formatProgramSequenceNumber(path, index);
      const option = createElement("option", "", `${position}ばんめ「${label}」の前`);
      option.value = String(index);
      option.selected = programmingState.activeProgramInsertionIndex === index;
      elements.programmingInsertionPoint.append(option);
    });
    elements.programmingInsertionPoint.disabled = programmingState.isRunning;
    elements.programmingSequenceScopeUpButton.hidden = path.length === 0;
    elements.programmingSequenceScopeUpButton.disabled = programmingState.isRunning;
    elements.programmingSequenceScopeUpButton.setAttribute(
      "aria-label",
      path.length <= 1
        ? "プログラム全体へ戻る"
        : `${getProgramScopeLabel(path.slice(0, -1))}へ戻る`,
    );

    const breadcrumbs = elements.programmingSequenceBreadcrumbs;
    breadcrumbs.replaceChildren();
    breadcrumbs.hidden = path.length === 0;
    if (path.length > 0) {
      const rootButton = createElement("button", "", "プログラム全体");
      rootButton.type = "button";
      rootButton.dataset.programBreadcrumbPath = "[]";
      breadcrumbs.append(rootButton);

      let sequence = programmingState.program;
      const currentPath = [];
      path.forEach((pathToken, pathIndex) => {
        breadcrumbs.append(document.createTextNode("›"));
        const branchPath = parseProgramConditionalBranchPath(pathToken);
        let label;
        if (branchPath) {
          const conditionalIndex = sequence.findIndex((commandReference) => (
            isProgramConditionalNode(commandReference)
            && commandReference.nodeId === branchPath.nodeId
          ));
          if (conditionalIndex < 0) {
            throw new Error(`Unknown conditional branch scope: ${pathToken}`);
          }
          const conditionalNode = sequence[conditionalIndex];
          const branchLabel = branchPath.branch === "then" ? "そうなら" : "そうでなければ";
          label = `${conditionalIndex + 1}ばんめの条件ブロック・${branchLabel}`;
          sequence = conditionalNode.branches[branchPath.branch];
        } else {
          const bodyIndex = sequence.findIndex((commandReference) => (
            isProgramBodyNode(commandReference)
            && commandReference.nodeId === pathToken
          ));
          if (bodyIndex < 0) {
            throw new Error(`Unknown programming body scope: ${pathToken}`);
          }
          const bodyNode = sequence[bodyIndex];
          label = bodyNode.programNodeType === "repeatUntil"
            ? `${bodyIndex + 1}ばんめの条件付きくり返し`
            : `${bodyIndex + 1}ばんめのくり返し`;
          sequence = bodyNode.body;
        }
        currentPath.push(pathToken);
        if (pathIndex === path.length - 1) {
          const current = createElement("span", "", `${label}の中`);
          current.setAttribute("aria-current", "location");
          breadcrumbs.append(current);
        } else {
          const parentButton = createElement("button", "", label);
          parentButton.type = "button";
          parentButton.dataset.programBreadcrumbPath = JSON.stringify(currentPath.slice());
          parentButton.setAttribute("aria-label", `${label}の中をひらく`);
          breadcrumbs.append(parentButton);
        }
      });
    }
  }

  function scrollProgramSequenceScopeIntoView() {
    if (programmingState.activeProgramPath.length === 0) {
      return;
    }

    const activeNode = getProgramScopeNodeAtPath(programmingState.activeProgramPath);
    if (!activeNode) {
      return;
    }
    const activeLoop = Array.from(
      elements.programmingSequence.querySelectorAll("[data-program-container-node-id]"),
    ).find((step) => step.dataset.programContainerNodeId === activeNode.nodeId);
    if (!activeLoop) {
      return;
    }

    const loopBounds = activeLoop.getBoundingClientRect();
    const panelBounds = elements.programmingSequence.getBoundingClientRect();
    if (loopBounds.top < panelBounds.top) {
      elements.programmingSequence.scrollTop -= panelBounds.top - loopBounds.top;
    } else if (loopBounds.top > panelBounds.top) {
      elements.programmingSequence.scrollTop += loopBounds.top - panelBounds.top;
    }
  }

  function renderProgrammingSequence() {
    const puzzleSet = getCurrentProgrammingPuzzleSet();
    normalizeActiveProgramPath();
    elements.programmingSequence.replaceChildren();
    renderProgramSequenceItems(
      programmingState.program,
      elements.programmingSequence,
      [],
      puzzleSet,
    );
    renderProgrammingSequenceScope();
    window.requestAnimationFrame(scrollProgramSequenceScopeIntoView);
    renderProgramSequenceDescription();

    elements.programmingRunButton.disabled = programmingState.isRunning || programmingState.program.length === 0;
    elements.programmingResetButton.disabled = programmingState.isRunning;
    elements.backToProgrammingUnitsButton.disabled = programmingState.isRunning;
    elements.programmingBlockPicker.querySelectorAll("[data-program-command]").forEach((button) => {
      button.disabled = programmingState.isRunning;
    });
  }

  function insertPaletteProgramCommand(button, arrayPath, requestedIndex) {
    if (programmingState.isRunning) {
      return false;
    }

    const puzzleSet = getCurrentProgrammingPuzzleSet();
    const level = getCurrentProgrammingLevel();
    const targetSequence = getProgramSequenceAtPath(arrayPath);
    if (!targetSequence) {
      normalizeActiveProgramPath();
      renderProgrammingSequence();
      return false;
    }

    const maxBlocks = getProgrammingSequenceLimit(puzzleSet, level, arrayPath);
    if (targetSequence.length >= maxBlocks) {
      showProgrammingBlockLimitFeedback();
      return false;
    }

    const command = getProgrammingCommand(puzzleSet, button.dataset.programCommand);
    if (!command) {
      throw new Error(`Unknown programming command: ${button.dataset.programCommand}`);
    }
    const scopedCommandIds = getProgrammingScopedCommandIds(puzzleSet, arrayPath);
    if (scopedCommandIds && !scopedCommandIds.includes(command.id)) {
      showProgrammingRejectedFeedback("この条件の中で使えるブロックをえらんでね。");
      return false;
    }
    if (
      (command.isRepeatTemplate || command.isRepeatUntilTemplate)
      && !isProgramRepeatAllowedInSequence(arrayPath, level)
    ) {
      showProgrammingRejectedFeedback("このパズルでは、くり返しの中に別のくり返しは入れられないよ。");
      return false;
    }

    let programCommand = command.id;
    if (command.isRepeatTemplate) {
      programCommand = createProgramRepeatNode(command);
    } else if (command.isConditionalTemplate) {
      if (!getProgrammingConditionOptions(level).length) {
        throw new Error(`Missing condition options for ${level.id}.`);
      }
      programCommand = createProgramConditionalNode(command);
    } else if (command.isRepeatUntilTemplate) {
      if (!getProgrammingConditionOptions(level).length) {
        throw new Error(`Missing condition options for ${level.id}.`);
      }
      const editor = getProgrammingRepeatUntilEditor(puzzleSet);
      if (!editor) {
        throw new Error(`Missing repeat-until editor for ${puzzleSet.id}.`);
      }
      programCommand = createProgramRepeatUntilNode(command, editor.maxIterations);
    } else if (command.kind === "parameterizedAction") {
      programCommand = {
        id: command.id,
        mode: "fixed",
        parameterRef: command.parameterRef,
        fixedValue: null,
      };
    } else if (command.parameter) {
      const args = {};
      if (Number.isInteger(command.parameterValue)) {
        args[command.parameter.id] = command.parameterValue;
      }
      programCommand = {
        id: command.id,
        args,
      };
    }

    clearProgrammingBlockLimitFeedback();
    const insertionIndex = Number.isInteger(requestedIndex)
      ? Math.max(0, Math.min(requestedIndex, targetSequence.length))
      : targetSequence.length;
    targetSequence.splice(insertionIndex, 0, programCommand);
    programmingState.pointerFrontmostProgramEntryPath = null;
    programmingState.promotedProgramEntryPath = encodeProgramEntryPath(arrayPath, insertionIndex);
    programmingState.activeProgramPath = arrayPath.slice();
    clearProgramCommandDescriptions();
    if (isProgramBodyNode(programCommand)) {
      programmingState.activeProgramPath.push(programCommand.nodeId);
      programmingState.activeProgramInsertionIndex = null;
      setProgrammingStatus(isProgramRepeatUntilNode(programCommand)
        ? "条件付きくり返しを追加したよ。条件をえらんで、中の動きを入れてね。"
        : "くり返しブロックを追加したよ。中に動きを入れてね。");
    } else if (isProgramConditionalNode(programCommand)) {
      programmingState.activeProgramInsertionIndex = null;
      setProgrammingStatus("条件分岐ブロックを追加したよ。条件と分岐の動きをえらんでね。");
    } else {
      const nextInsertionIndex = insertionIndex + 1;
      programmingState.activeProgramInsertionIndex = Number.isInteger(requestedIndex)
        && nextInsertionIndex < targetSequence.length
        ? nextInsertionIndex
        : null;
      setProgrammingStatus(`${targetSequence.length}このブロックをならべたよ。`);
    }
    renderProgrammingSequence();
    renderProgrammingCommandPicker();
    renderProgrammingRunControls();
    if (isProgramConditionalNode(programCommand)) {
      elements.programmingSequence.querySelector(
        `[data-conditional-condition-node-id="${programCommand.nodeId}"]`,
      )?.focus();
    } else if (isProgramRepeatUntilNode(programCommand)) {
      elements.programmingSequence.querySelector(
        `[data-repeat-until-condition-node-id="${programCommand.nodeId}"]`,
      )?.focus();
    }
    return true;
  }

  function getProgramDropTargetAtPoint(clientX, clientY) {
    const target = document.elementFromPoint(clientX, clientY);
    if (!target) {
      return null;
    }

    const list = target.closest("[data-program-sequence-container-path]");
    if (!list) {
      return null;
    }
    const listPath = decodeProgramScopePath(list.dataset.programSequenceContainerPath);
    const step = target.closest("[data-program-entry-path]");
    if (step && step.parentElement === list) {
      const { arrayPath, index } = decodeProgramEntryPath(step.dataset.programEntryPath);
      const bounds = step.getBoundingClientRect();
      const verticalList = list.classList.contains("program-repeat-body");
      const isBefore = verticalList
        ? clientY < bounds.top + bounds.height / 2
        : clientX < bounds.left + bounds.width / 2;
      return {
        arrayPath,
        index: index + Number(!isBefore),
        element: step,
        position: isBefore ? "before" : "after",
      };
    }

    const sequence = getProgramSequenceAtPath(listPath);
    if (!sequence) {
      return null;
    }
    return {
      arrayPath: listPath,
      index: sequence.length,
      element: list,
      position: "inside",
    };
  }

  function getCustomBlockDropTargetAtPoint(clientX, clientY) {
    const target = document.elementFromPoint(clientX, clientY);
    if (!target) {
      return null;
    }

    const list = target.closest("#custom-block-sequence");
    if (!list) {
      return null;
    }
    const step = target.closest("[data-custom-block-entry-index]");
    if (step && step.parentElement === list) {
      const index = Number(step.dataset.customBlockEntryIndex);
      const bounds = step.getBoundingClientRect();
      const isBefore = clientY < bounds.top + bounds.height / 2;
      return {
        index: index + Number(!isBefore),
        element: step,
        position: isBefore ? "before" : "after",
      };
    }

    return {
      index: programmingState.customBlockDraft.length,
      element: list,
      position: "inside",
    };
  }

  function clearProgramDropFeedback() {
    elements.programmingSequence.classList.remove("is-drop-target");
    elements.programmingSequence.querySelectorAll(
      ".program-drop-before, .program-drop-after, .is-drop-target",
    ).forEach((element) => {
      element.classList.remove("program-drop-before", "program-drop-after", "is-drop-target");
    });
  }

  function showProgramDropFeedback(target) {
    clearProgramDropFeedback();
    if (!target) {
      return;
    }
    if (target.position === "before") {
      target.element.classList.add("program-drop-before");
    } else if (target.position === "after") {
      target.element.classList.add("program-drop-after");
    } else {
      target.element.classList.add("is-drop-target");
    }
  }

  function clearCustomBlockDropFeedback() {
    elements.customBlockSequence.classList.remove("is-drop-target");
    elements.customBlockSequence.querySelectorAll(
      ".program-drop-before, .program-drop-after, .is-drop-target",
    ).forEach((element) => {
      element.classList.remove("program-drop-before", "program-drop-after", "is-drop-target");
    });
  }

  function showCustomBlockDropFeedback(target) {
    clearCustomBlockDropFeedback();
    if (!target) {
      return;
    }
    if (target.position === "before") {
      target.element.classList.add("program-drop-before");
    } else if (target.position === "after") {
      target.element.classList.add("program-drop-after");
    } else {
      target.element.classList.add("is-drop-target");
    }
  }

  function getProgramDragLabel(drag) {
    const puzzleSet = getCurrentProgrammingPuzzleSet();
    if (drag.kind === "palette" || drag.kind === "custom-palette") {
      return getProgrammingCommand(puzzleSet, drag.commandId)?.label || "ブロック";
    }
    if (drag.kind === "custom-program") {
      const commandId = programmingState.customBlockDraft[Number(drag.entryIndex)];
      return commandId ? getProgrammingCommand(puzzleSet, commandId)?.label || "ブロック" : "ブロック";
    }
    const { arrayPath, index } = decodeProgramEntryPath(drag.entryPath);
    const sequence = getProgramSequenceAtPath(arrayPath);
    const commandReference = sequence && sequence[index];
    return commandReference
      ? getProgrammingCommand(puzzleSet, commandReference)?.label || "ブロック"
      : "ブロック";
  }

  function getProgramDragPreviewLabel(drag, target) {
    let position;
    if (drag.kind === "custom-palette" || drag.kind === "custom-program") {
      let index = target.index;
      if (drag.kind === "custom-program" && Number(drag.entryIndex) < index) {
        index -= 1;
      }
      position = String(Math.max(0, index) + 1);
    } else {
      let index = target.index;
      if (drag.kind === "program") {
        const source = decodeProgramEntryPath(drag.entryPath);
        const sameContainer = source.arrayPath.length === target.arrayPath.length
          && source.arrayPath.every((nodeId, pathIndex) => (
            nodeId === target.arrayPath[pathIndex]
          ));
        if (sameContainer && source.index < index) {
          index -= 1;
        }
      }
      position = formatProgramSequenceNumber(target.arrayPath, Math.max(0, index));
    }

    return `${position} · ${getProgramDragLabel(drag)}`;
  }

  function createProgramDragGhost(drag, clientX, clientY) {
    const ghost = createElement("div", "program-drag-ghost", getProgramDragLabel(drag));
    ghost.setAttribute("aria-hidden", "true");
    ghost.style.left = `${clientX + 12}px`;
    ghost.style.top = `${clientY + 12}px`;
    document.body.append(ghost);
    drag.ghost = ghost;
  }

  function canMoveProgramEntryToTarget(commandReference, targetArrayPath, level) {
    if (
      isProgramScopeNode(commandReference)
      && programScopePathContainsNode(targetArrayPath, commandReference.nodeId)
    ) {
      showProgrammingRejectedFeedback("自分のくり返しブロックの中には移動できないよ。");
      return false;
    }
    const targetRepeatDepth = getProgramSequencePathContext(targetArrayPath).ancestors
      .filter((ancestor) => ancestor.kind === "repeat" || ancestor.kind === "repeatUntil")
      .length;
    if (
      isProgramRepeatNode(commandReference)
      && targetRepeatDepth > 0
      && getProgrammingConstraints(level).allowNestedRepeats !== true
    ) {
      showProgrammingRejectedFeedback("このパズルでは、くり返しの中に別のくり返しは入れられないよ。");
      return false;
    }

    const allowedKinds = getProgrammingConstraints(level).allowedCommandKinds;
    const command = getProgrammingCommand(getCurrentProgrammingPuzzleSet(), commandReference);
    if (!command) {
      throw new Error(`Unknown programming command: ${JSON.stringify(commandReference)}`);
    }
    const scopedCommandIds = getProgrammingScopedCommandIds(
      getCurrentProgrammingPuzzleSet(),
      targetArrayPath,
    );
    if (scopedCommandIds && !scopedCommandIds.includes(command.id)) {
      showProgrammingRejectedFeedback("この条件の中で使えるブロックをえらんでね。");
      return false;
    }
    if (Array.isArray(allowedKinds) && !allowedKinds.includes(command.kind)) {
      showProgrammingRejectedFeedback("このもんだいで使える場所へ移動してね。");
      return false;
    }
    const allowedIds = getProgrammingConstraints(level).allowedCommandIds;
    if (Array.isArray(allowedIds) && !allowedIds.includes(command.id)) {
      showProgrammingRejectedFeedback("このもんだいで使える場所へ移動してね。");
      return false;
    }
    return true;
  }

  function getProgramStepByPath(entryPath) {
    return Array.from(
      elements.programmingSequence.querySelectorAll("[data-program-entry-path]"),
    ).find((step) => step.dataset.programEntryPath === entryPath) || null;
  }

  function getProgramEntryStackingOrder(element) {
    return Number.parseInt(getComputedStyle(element).zIndex, 10) || 0;
  }

  function getTopmostProgramEntry(entries) {
    if (entries.length === 0) {
      return null;
    }
    return entries.reduce((top, candidate) => (
      getProgramEntryStackingOrder(candidate) >= getProgramEntryStackingOrder(top)
        ? candidate
        : top
    ));
  }

  function bringProgramEntryToFront(entryPath, focus = false) {
    const step = getProgramStepByPath(entryPath);
    if (!step) {
      return false;
    }

    const siblings = Array.from(step.parentElement.children)
      .filter((element) => element.matches("[data-program-entry-path]"));
    const highestZIndex = Math.max(0, ...siblings.map((element) => (
      getProgramEntryStackingOrder(element)
    )));
    const alreadyFrontmost = getTopmostProgramEntry(siblings) === step;
    siblings.forEach((sibling) => sibling.classList.remove("is-frontmost"));
    if (!alreadyFrontmost) {
      step.style.zIndex = String(highestZIndex + 1);
    }
    step.classList.add("is-frontmost");
    programmingState.promotedProgramEntryPath = entryPath;
    if (focus) {
      step.focus({ preventScroll: true });
    }
    return true;
  }

  function bringProgramEntryAndAncestorsToFront(entryPath, focus = false) {
    let step = getProgramStepByPath(entryPath);
    if (!step) {
      return false;
    }

    const ancestors = [];
    let parentContainer = step.parentElement?.closest(".program-container-step[data-program-entry-path]");
    while (parentContainer) {
      ancestors.unshift(parentContainer);
      parentContainer = parentContainer.parentElement?.closest(".program-container-step[data-program-entry-path]");
    }
    ancestors.forEach((ancestor) => {
      bringProgramEntryToFront(ancestor.dataset.programEntryPath);
    });
    return bringProgramEntryToFront(entryPath, focus);
  }

  function handleProgramOverlapPointerDown(event) {
    if (
      programmingState.isRunning
      || programmingState.programPointerDrag
      || !event.isPrimary
      || event.button !== 0
    ) {
      return;
    }

    const step = event.target.closest("[data-program-entry-path]");
    if (!step || !step.parentElement.matches("[data-program-sequence-container-path]")) {
      return;
    }
    if (event.target.closest("[data-program-drag-handle]")) {
      programmingState.pointerFrontmostProgramEntryPath = null;
      bringProgramEntryAndAncestorsToFront(step.dataset.programEntryPath);
      return;
    }

    const siblings = Array.from(step.parentElement.children)
      .filter((element) => element.matches("[data-program-entry-path]"));
    const overlapping = siblings.filter((sibling) => {
      const bounds = sibling.getBoundingClientRect();
      return event.clientX >= bounds.left
        && event.clientX <= bounds.right
        && event.clientY >= bounds.top
        && event.clientY <= bounds.bottom;
    });
    const topmostSibling = getTopmostProgramEntry(siblings);
    if (overlapping.length < 2) {
      if (step === topmostSibling) {
        bringProgramEntryAndAncestorsToFront(step.dataset.programEntryPath);
        programmingState.pointerFrontmostProgramEntryPath = step.dataset.programEntryPath;
      } else {
        programmingState.pointerFrontmostProgramEntryPath = null;
        bringProgramEntryAndAncestorsToFront(step.dataset.programEntryPath);
      }
      return;
    }

    const topmost = getTopmostProgramEntry(overlapping);
    if (step === topmost) {
      bringProgramEntryAndAncestorsToFront(step.dataset.programEntryPath);
      programmingState.pointerFrontmostProgramEntryPath = step.dataset.programEntryPath;
      return;
    }

    programmingState.pointerFrontmostProgramEntryPath = null;
    if (bringProgramEntryAndAncestorsToFront(step.dataset.programEntryPath, true)) {
      setProgrammingStatus("ブロックを手前にしたよ。もう一度タップしてえらぼう。");
      programmingState.suppressProgramClick = true;
      window.setTimeout(() => {
        programmingState.suppressProgramClick = false;
      }, 0);
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }

  function moveProgramEntryToDropTarget(encodedEntryPath, target) {
    const { arrayPath: sourceArrayPath, index: sourceIndex } = decodeProgramEntryPath(encodedEntryPath);
    const sourceSequence = getProgramSequenceAtPath(sourceArrayPath);
    const targetSequence = getProgramSequenceAtPath(target.arrayPath);
    if (!sourceSequence || !targetSequence || sourceIndex >= sourceSequence.length) {
      return false;
    }

    const puzzleSet = getCurrentProgrammingPuzzleSet();
    const level = getCurrentProgrammingLevel();
    const commandReference = sourceSequence[sourceIndex];
    if (!canMoveProgramEntryToTarget(commandReference, target.arrayPath, level)) {
      return false;
    }

    const sameSequence = sourceSequence === targetSequence;
    const targetLimit = getProgrammingSequenceLimit(puzzleSet, level, target.arrayPath);
    if (!sameSequence && targetSequence.length >= targetLimit) {
      showProgrammingBlockLimitFeedback();
      return false;
    }

    let insertionIndex = target.index;
    sourceSequence.splice(sourceIndex, 1);
    if (sameSequence && sourceIndex < insertionIndex) {
      insertionIndex -= 1;
    }
    insertionIndex = Math.max(0, Math.min(insertionIndex, targetSequence.length));
    targetSequence.splice(insertionIndex, 0, commandReference);
    programmingState.pointerFrontmostProgramEntryPath = null;
    programmingState.promotedProgramEntryPath = encodeProgramEntryPath(
      target.arrayPath,
      insertionIndex,
    );

    if (isProgramScopeNode(commandReference)) {
      const activeIndex = programmingState.activeProgramPath.findIndex((pathToken) => (
        pathToken === commandReference.nodeId
        || parseProgramConditionalBranchPath(pathToken)?.nodeId === commandReference.nodeId
      ));
      if (activeIndex >= 0) {
        const activePathTail = isProgramConditionalNode(commandReference)
          ? programmingState.activeProgramPath.slice(activeIndex)
          : [
            commandReference.nodeId,
            ...programmingState.activeProgramPath.slice(activeIndex + 1),
          ];
        programmingState.activeProgramPath = [
          ...target.arrayPath,
          ...activePathTail,
        ];
      } else {
        programmingState.activeProgramPath = target.arrayPath.slice();
      }
    } else {
      programmingState.activeProgramPath = target.arrayPath.slice();
    }
    normalizeActiveProgramPath();
    programmingState.activeProgramInsertionIndex = insertionIndex + 1 < targetSequence.length
      ? insertionIndex + 1
      : null;
    clearProgrammingBlockLimitFeedback();
    clearProgramCommandDescriptions();
    setProgrammingStatus("ブロックを移動したよ。");
    renderProgrammingCommandPicker();
    renderProgrammingSequence();
    renderProgrammingRunControls();

    const movedPath = encodeProgramEntryPath(target.arrayPath, insertionIndex);
    const movedStep = Array.from(
      elements.programmingSequence.querySelectorAll("[data-program-entry-path]"),
    ).find((step) => step.dataset.programEntryPath === movedPath);
    const focusTarget = movedStep
      ? movedStep.querySelector("button:not(:disabled), select:not(:disabled)")
      : null;
    if (focusTarget) {
      focusTarget.focus();
    }
    return true;
  }

  function applyProgramPointerDrop(drag, target) {
    if (!target) {
      showProgrammingRejectedFeedback("ブロックを入れられる場所へ動かしてね。");
      return false;
    }
    if (drag.kind === "palette") {
      const button = Array.from(
        elements.programmingBlockPicker.querySelectorAll("[data-program-command]"),
      ).find((item) => item.dataset.programCommand === drag.commandId);
      if (!button) {
        throw new Error(`Unknown programming command: ${drag.commandId}`);
      }
      return insertPaletteProgramCommand(button, target.arrayPath, target.index);
    }
    return moveProgramEntryToDropTarget(drag.entryPath, target);
  }

  function moveCustomBlockEntryToDropTarget(sourceIndex, target) {
    const sequence = programmingState.customBlockDraft;
    if (
      !Number.isInteger(sourceIndex)
      || sourceIndex < 0
      || sourceIndex >= sequence.length
      || !Number.isInteger(target.index)
    ) {
      return false;
    }

    let insertionIndex = Math.max(0, Math.min(target.index, sequence.length));
    const [commandId] = sequence.splice(sourceIndex, 1);
    if (sourceIndex < insertionIndex) {
      insertionIndex -= 1;
    }
    insertionIndex = Math.max(0, Math.min(insertionIndex, sequence.length));
    sequence.splice(insertionIndex, 0, commandId);
    programmingState.customBlockInsertionIndex = insertionIndex + 1 < sequence.length
      ? insertionIndex + 1
      : null;
    clearProgramCommandDescriptions();
    renderCustomBlockEditor(getCurrentProgrammingPuzzleSet());
    const movedStep = elements.customBlockSequence.querySelector(
      `[data-custom-block-entry-index="${insertionIndex}"]`,
    );
    const focusTarget = movedStep && movedStep.querySelector("[data-remove-custom-block-index]");
    if (focusTarget) {
      focusTarget.focus();
    }
    elements.customBlockStatus.textContent = "Function Blockの動きを移動したよ。";
    return true;
  }

  function applyCustomBlockPointerDrop(drag, target) {
    if (!target) {
      elements.customBlockStatus.textContent = "Function Blockの中へ動きをドロップしてね。";
      return false;
    }
    if (drag.kind === "custom-palette") {
      addCustomBlockCommand(drag.commandId, target.index);
      return true;
    }
    if (drag.kind === "custom-program") {
      return moveCustomBlockEntryToDropTarget(Number(drag.entryIndex), target);
    }
    return false;
  }

  function clearProgramPointerDrag() {
    const drag = programmingState.programPointerDrag;
    if (drag && drag.sourceElement) {
      drag.sourceElement.classList.remove("is-dragging");
    }
    if (drag && drag.ghost) {
      drag.ghost.remove();
    }
    clearProgramDropFeedback();
    clearCustomBlockDropFeedback();
    programmingState.programPointerDrag = null;
  }

  function beginProgramPointerDrag(event, dragSource) {
    if (
      programmingState.isRunning
      || programmingState.programPointerDrag
      || !event.isPrimary
      || event.button !== 0
    ) {
      return;
    }
    programmingState.programPointerDrag = {
      ...dragSource,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      dragging: false,
      ghost: null,
    };
  }

  function handleProgramPointerMove(event) {
    const drag = programmingState.programPointerDrag;
    if (!drag || drag.pointerId !== event.pointerId) {
      return;
    }
    if (!drag.dragging) {
      const distance = Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY);
      if (distance < 8) {
        return;
      }
      drag.dragging = true;
      if (drag.kind === "program") {
        bringProgramEntryAndAncestorsToFront(drag.entryPath);
      }
      drag.sourceElement.classList.add("is-dragging");
      if (event.cancelable) {
        event.preventDefault();
      }
      if (event.isTrusted && typeof drag.captureElement.setPointerCapture === "function") {
        drag.captureElement.setPointerCapture(event.pointerId);
      }
      createProgramDragGhost(drag, event.clientX, event.clientY);
    }
    if (event.cancelable) {
      event.preventDefault();
    }
    if (drag.ghost) {
      drag.ghost.style.left = `${event.clientX + 12}px`;
      drag.ghost.style.top = `${event.clientY + 12}px`;
    }
    drag.dropTarget = drag.kind.startsWith("custom-")
      ? getCustomBlockDropTargetAtPoint(event.clientX, event.clientY)
      : getProgramDropTargetAtPoint(event.clientX, event.clientY);
    if (drag.kind.startsWith("custom-")) {
      showCustomBlockDropFeedback(drag.dropTarget);
    } else {
      showProgramDropFeedback(drag.dropTarget);
    }
    if (drag.ghost) {
      drag.ghost.textContent = drag.dropTarget
        ? getProgramDragPreviewLabel(drag, drag.dropTarget)
        : getProgramDragLabel(drag);
    }
  }

  function handleProgramPointerEnd(event) {
    const drag = programmingState.programPointerDrag;
    if (!drag || drag.pointerId !== event.pointerId) {
      return;
    }
    if (drag.dragging) {
      if (
        drag.kind === "palette"
        || drag.kind === "custom-palette"
        || drag.kind === "program"
      ) {
        programmingState.suppressProgramClick = true;
        window.setTimeout(() => {
          programmingState.suppressProgramClick = false;
        }, 0);
      }
      const target = drag.kind.startsWith("custom-")
        ? getCustomBlockDropTargetAtPoint(event.clientX, event.clientY) || drag.dropTarget
        : getProgramDropTargetAtPoint(event.clientX, event.clientY) || drag.dropTarget;
      if (drag.kind.startsWith("custom-")) {
        applyCustomBlockPointerDrop(drag, target);
      } else {
        applyProgramPointerDrop(drag, target);
      }
    }
    clearProgramPointerDrag();
  }

  function renderCustomBlockEditor(puzzleSet) {
    const editor = puzzleSet.customBlockEditor;
    const level = getCurrentProgrammingLevel();
    const editorEnabled = Boolean(editor)
      && getProgrammingConstraints(level).allowFunctionBlockEditor !== false;
    elements.customBlockEditor.hidden = !editorEnabled;
    if (!editorEnabled || !editor) {
      return;
    }

    elements.customBlockHint.textContent = editor.hint
      || "くり返し使いたい動きをえらんで、ブロックにしよう。";
    if (!elements.customBlockName.value) {
      elements.customBlockName.value = "わたしのブロック";
    }

    if (
      Number.isInteger(programmingState.customBlockInsertionIndex)
      && programmingState.customBlockInsertionIndex >= programmingState.customBlockDraft.length
    ) {
      programmingState.customBlockInsertionIndex = null;
    }

    elements.customBlockInsertionPoint.replaceChildren();
    const appendOption = createElement("option", "", "いちばん後ろ");
    appendOption.value = "append";
    appendOption.selected = programmingState.customBlockInsertionIndex === null;
    elements.customBlockInsertionPoint.append(appendOption);
    programmingState.customBlockDraft.forEach((commandId, index) => {
      const command = getProgrammingCommand(puzzleSet, commandId);
      if (!command) {
        throw new Error(`Unknown custom-block command: ${commandId}`);
      }
      const label = Array.from(command.label).slice(0, 10).join("");
      const option = createElement(
        "option",
        "",
        `${index + 1}ばんめ「${label}${command.label.length > 10 ? "…" : ""}」の前`,
      );
      option.value = String(index);
      option.selected = programmingState.customBlockInsertionIndex === index;
      elements.customBlockInsertionPoint.append(option);
    });
    elements.customBlockInsertionPoint.disabled = programmingState.isRunning;

    elements.customBlockSequence.replaceChildren();
    if (programmingState.customBlockDraft.length === 0) {
      elements.customBlockSequence.append(
        createElement("li", "program-sequence-empty", "ここに動きを入れよう"),
      );
    } else {
      programmingState.customBlockDraft.forEach((commandReference, index) => {
        const command = getProgrammingCommand(puzzleSet, commandReference);
        if (!command) {
          throw new Error(`Unknown custom-block command: ${JSON.stringify(commandReference)}`);
        }
        const step = createElement("li", "program-sequence-step custom-block-sequence-step");
        step.dataset.customBlockEntryIndex = String(index);
        step.setAttribute("aria-label", `${index + 1}ばんめ：${command.label}`);
        const dragHandle = createElement("span", "program-step-drag-handle", "⋮⋮");
        dragHandle.dataset.customBlockDragHandle = String(index);
        dragHandle.setAttribute("aria-hidden", "true");
        dragHandle.title = "つかんで移動";
        const number = createElement("span", "program-step-number", String(index + 1));
        const icon = createElement("span", "program-step-icon", command.icon);
        icon.setAttribute("aria-hidden", "true");
        const label = createElement("span", "program-step-label", command.label);
        const actions = createElement("div", "program-step-actions custom-block-step-actions");
        actions.append(
          dragHandle,
          createCustomBlockMoveButton(index, -1),
          createCustomBlockMoveButton(index, 1),
        );
        const removeButton = createElement("button", "program-step-remove", "×");
        removeButton.type = "button";
        removeButton.dataset.removeCustomBlockIndex = String(index);
        removeButton.disabled = programmingState.isRunning;
        removeButton.setAttribute("aria-label", `${index + 1}ばんめの動きをけす`);
        actions.append(removeButton);
        step.append(number, icon, label);
        if (command.kind === "parameterizedAction") {
          step.classList.add("custom-block-parameterized-step");
          const parameter = command.parameter;
          const modes = command.argumentModes;
          if (!parameter || !Array.isArray(modes) || modes.length === 0) {
            throw new Error(`Parameterized Function Block action is invalid: ${command.id}`);
          }
          const modeGroup = createElement("div", "custom-block-parameter-modes");
          modeGroup.setAttribute("role", "group");
          modeGroup.setAttribute("aria-label", `${parameter.label}の決め方`);
          modes.forEach((mode) => {
            const modeButton = createElement(
              "button",
              "custom-block-parameter-mode",
              mode.label,
            );
            modeButton.type = "button";
            modeButton.dataset.customBlockParameterMode = mode.id;
            modeButton.dataset.customBlockEntryIndex = String(index);
            modeButton.setAttribute("aria-pressed", String(command.mode === mode.id));
            modeButton.disabled = programmingState.isRunning;
            modeButton.addEventListener("click", () => {
              const currentReference = programmingState.customBlockDraft[index];
              const updatedReference = isRecord(currentReference)
                ? { ...currentReference }
                : { id: command.id, parameterRef: command.parameterRef };
              updatedReference.id = command.id;
              updatedReference.mode = mode.id;
              updatedReference.parameterRef = command.parameterRef;
              if (mode.id === "fixed") {
                if (!Number.isInteger(updatedReference.fixedValue)) {
                  updatedReference.fixedValue = null;
                }
              } else {
                delete updatedReference.fixedValue;
              }
              programmingState.customBlockDraft[index] = updatedReference;
              renderCustomBlockEditor(puzzleSet);
              const nextStep = elements.customBlockSequence.querySelector(
                `[data-custom-block-entry-index="${index}"]`,
              );
              nextStep?.querySelector(
                `[data-custom-block-parameter-mode="${mode.id}"]`,
              )?.focus();
              announceProgrammingInputChange(
                mode.hint || `${parameter.label}の決め方を「${mode.label}」にしたよ。`,
              );
            });
            modeGroup.append(modeButton);
          });

          const parameterControls = createElement("div", "custom-block-parameter-controls");
          parameterControls.append(modeGroup);
          const selectedMode = modes.find((mode) => mode.id === command.mode);
          if (command.mode === "fixed") {
            const parameterStep = parameter.step === undefined ? 1 : parameter.step;
            const selector = createNumericParameterSelector({
              label: parameter.label,
              unit: parameter.unit || "",
              options: getIntegerRangeOptions(
                parameter.min,
                parameter.max,
                parameterStep,
                command.id,
              ),
              initialValue: command.fixedValue,
              instruction: selectedMode?.hint || `${parameter.label}をえらんでね。`,
              disabled: programmingState.isRunning,
              allowUnset: true,
              onChange: (value) => {
                const currentReference = programmingState.customBlockDraft[index];
                if (!isRecord(currentReference)) {
                  throw new Error(`Missing Function Block action state: ${command.id}`);
                }
                programmingState.customBlockDraft[index] = {
                  ...currentReference,
                  fixedValue: value,
                };
                renderCustomBlockEditor(puzzleSet);
                const nextStep = elements.customBlockSequence.querySelector(
                  `[data-custom-block-entry-index="${index}"]`,
                );
                nextStep?.querySelector(
                  `.custom-block-parameter-value-selector [data-parameter-value="${value}"]`,
                )?.focus();
                announceProgrammingInputChange(
                  `${parameter.label}を${value}${parameter.unit || ""}にしたよ。`,
                );
              },
            });
            selector.element.classList.add("custom-block-parameter-value-selector");
            parameterControls.append(selector.element);
          } else {
            parameterControls.append(createElement(
              "p",
              "custom-block-parameter-mode-hint",
              selectedMode?.hint || `${parameter.label}の使い方をえらんでね。`,
            ));
          }
          step.append(parameterControls);
        }
        step.append(actions);
        elements.customBlockSequence.append(step);
      });
    }

    elements.customBlockPicker.replaceChildren();
    editor.commandIds.forEach((commandId) => {
      const command = getProgrammingCommand(puzzleSet, commandId);
      if (!command) {
        throw new Error(`Unknown custom-block command: ${commandId}`);
      }

      const button = createElement("button", "program-command-button");
      button.type = "button";
      button.dataset.customBlockCommand = command.id;
      const icon = createElement("span", "", command.icon);
      icon.setAttribute("aria-hidden", "true");
      button.append(icon, document.createTextNode(` ${command.label}`));
      button.disabled = programmingState.isRunning
        || programmingState.customBlockDraft.length >= editor.maxBodyCommands;
      elements.customBlockPicker.append(button);
    });

    elements.customBlockName.disabled = programmingState.isRunning;
    elements.saveCustomBlockButton.disabled = programmingState.isRunning
      || programmingState.customBlockDraft.length === 0;
    elements.saveCustomBlockButton.textContent = programmingState.customBlock
      ? "ブロックを作りなおす"
      : "このブロックを作る";
    elements.clearCustomBlockButton.disabled = programmingState.isRunning
      || programmingState.customBlockDraft.length === 0;
    const savedBodyMatchesDraft = programmingState.customBlock
      && JSON.stringify(programmingState.customBlock.body) === JSON.stringify(programmingState.customBlockDraft);
    elements.customBlockStatus.textContent = programmingState.customBlock
      ? savedBodyMatchesDraft
        ? `「${programmingState.customBlock.name}」を作ったよ。下のブロック一覧からよべるよ。`
        : `「${programmingState.customBlock.name}」の中を編集中だよ。保存すると変更されるよ。`
      : programmingState.customBlockDraft.length > 0
        ? "動きをえらんだよ。名前をつけて保存してね。"
        : "動きをえらんで、じぶんのブロックを作ろう。";
  }

  function createCustomBlockMoveButton(index, direction) {
    const movingUp = direction < 0;
    const button = createElement("button", "program-step-reorder", movingUp ? "↑" : "↓");
    button.type = "button";
    button.dataset.moveCustomBlockEntry = String(index);
    button.dataset.moveDirection = String(direction);
    button.disabled = programmingState.isRunning
      || (movingUp ? index === 0 : index === programmingState.customBlockDraft.length - 1);
    button.setAttribute(
      "aria-label",
      `${index + 1}ばんめのFunction Blockの動きを${movingUp ? "上" : "下"}へうごかす`,
    );
    return button;
  }

  function renderProgramSequenceDescription() {
    elements.programmingSequenceDescription.textContent = [
      programmingState.hoveredProgramCommandLabel,
      programmingState.focusedProgramCommandLabel,
      programmingState.expandedProgramCommandLabel,
    ].find((label) => typeof label === "string") || "";
  }

  function addCustomBlockCommand(commandId, requestedIndex = programmingState.customBlockInsertionIndex) {
    const puzzleSet = getCurrentProgrammingPuzzleSet();
    const editor = puzzleSet.customBlockEditor;
    const level = getCurrentProgrammingLevel();
    if (
      !editor
      || getProgrammingConstraints(level).allowFunctionBlockEditor === false
      || programmingState.isRunning
    ) {
      return;
    }
    if (programmingState.customBlockDraft.length >= editor.maxBodyCommands) {
      elements.customBlockStatus.textContent = `動きは${editor.maxBodyCommands}こまで入れられるよ。`;
      return;
    }

    if (!editor.commandIds.includes(commandId)) {
      throw new Error(`Unknown custom-block command: ${commandId}`);
    }
    const command = getProgrammingCommand(puzzleSet, commandId);
    if (!command) {
      throw new Error(`Unknown custom-block command: ${commandId}`);
    }
    const commandReference = command.kind === "parameterizedAction"
      ? {
        id: command.id,
        mode: null,
        parameterRef: command.parameterRef,
        fixedValue: null,
      }
      : commandId;
    const insertionIndex = Number.isInteger(requestedIndex)
      ? Math.max(0, Math.min(requestedIndex, programmingState.customBlockDraft.length))
      : programmingState.customBlockDraft.length;
    programmingState.customBlockDraft.splice(insertionIndex, 0, commandReference);
    programmingState.customBlockInsertionIndex = insertionIndex + 1 < programmingState.customBlockDraft.length
      ? insertionIndex + 1
      : null;
    renderCustomBlockEditor(puzzleSet);
    const insertedStep = elements.customBlockSequence.querySelector(
      `[data-custom-block-entry-index="${insertionIndex}"]`,
    );
    const focusTarget = insertedStep && insertedStep.querySelector("[data-remove-custom-block-index]");
    if (focusTarget) {
      focusTarget.focus();
    }
  }

  function saveCustomBlock() {
    const puzzleSet = getCurrentProgrammingPuzzleSet();
    const editor = puzzleSet.customBlockEditor;
    const level = getCurrentProgrammingLevel();
    if (
      !editor
      || getProgrammingConstraints(level).allowFunctionBlockEditor === false
      || programmingState.isRunning
    ) {
      return;
    }

    const name = elements.customBlockName.value.trim();
    if (!name) {
      elements.customBlockStatus.textContent = "ブロックのなまえを入れてね。";
      elements.customBlockName.focus();
      return;
    }
    if (programmingState.customBlockDraft.length === 0) {
      elements.customBlockStatus.textContent = "まず動きを1つ以上えらんでね。";
      return;
    }
    for (let index = 0; index < programmingState.customBlockDraft.length; index += 1) {
      const command = getProgrammingCommand(puzzleSet, programmingState.customBlockDraft[index]);
      if (!command) {
        throw new Error(`Unknown custom-block command: ${JSON.stringify(programmingState.customBlockDraft[index])}`);
      }
      if (command.kind !== "parameterizedAction") {
        continue;
      }
      const step = elements.customBlockSequence.querySelector(
        `[data-custom-block-entry-index="${index}"]`,
      );
      if (command.mode !== "fixed" && command.mode !== "callParameter") {
        elements.customBlockStatus.textContent = "「ここで決める」か「よぶときに決める」をえらんでね。";
        step?.querySelector("[data-custom-block-parameter-mode]")?.focus();
        return;
      }
      if (command.mode === "fixed" && !Number.isInteger(command.fixedValue)) {
        elements.customBlockStatus.textContent = `${command.parameter.label}をえらんでね。`;
        step?.querySelector(".custom-block-parameter-value-selector .concept-parameter-option")?.focus();
        return;
      }
    }

    programmingState.customBlock = {
      id: editor.blockId,
      name: name.slice(0, 16),
      body: programmingState.customBlockDraft.slice(),
    };
    const nextData = copyAppData();
    const profileId = programmingState.activeProfileId;
    if (!isRecord(nextData.progress[profileId])) {
      nextData.progress[profileId] = {};
    }
    if (!isRecord(nextData.progress[profileId].programming)) {
      nextData.progress[profileId].programming = {};
    }

    const existing = isRecord(nextData.progress[profileId].programming[programmingState.activeUnitId])
      ? nextData.progress[profileId].programming[programmingState.activeUnitId]
      : {};
    nextData.progress[profileId].programming[programmingState.activeUnitId] = {
      ...existing,
      attempts: Number.isInteger(existing.attempts) ? existing.attempts : 0,
      bestScore: Number.isInteger(existing.bestScore) ? existing.bestScore : 0,
      latestScore: Number.isInteger(existing.latestScore) ? existing.latestScore : 0,
      completedLevels: Array.isArray(existing.completedLevels) ? existing.completedLevels : [],
      customBlock: programmingState.customBlock,
    };
    persistAppData(nextData);
    renderProgrammingCommandPicker();
    renderCustomBlockEditor(puzzleSet);
    renderProgrammingSequence();
    renderFunctionBlockInspector(puzzleSet);
    renderProgrammingRunControls();
  }

  function clearCustomBlockDraft() {
    if (programmingState.isRunning) {
      return;
    }

    programmingState.customBlockDraft = [];
    programmingState.customBlockInsertionIndex = null;
    renderCustomBlockEditor(getCurrentProgrammingPuzzleSet());
  }

  function renderProgrammingCommandPicker() {
    const puzzleSet = getCurrentProgrammingPuzzleSet();
    const level = getCurrentProgrammingLevel();
    elements.programmingBlockPicker.replaceChildren();
    elements.programmingBlockPicker.setAttribute("aria-label", "Function Blockをえらぶ");
    getAvailableProgrammingCommands(puzzleSet, level).forEach((command) => {
      const choice = createElement("div", "program-command-choice");
      const functionBlock = command.kind === "call"
        ? getProgrammingFunctionBlock(puzzleSet, command.blockId)
        : null;
      if (command.kind === "call" && !functionBlock) {
        throw new Error(`Unknown Function Block: ${command.blockId}`);
      }

      const button = createElement("button", "program-command-button");
      button.type = "button";
      button.dataset.programCommand = command.id;
      const icon = createElement("span", "", command.icon);
      icon.setAttribute("aria-hidden", "true");
      button.append(icon, document.createTextNode(` ${command.label}`));
      if (command.kind === "call" && command.parameter) {
        button.setAttribute(
          "aria-label",
          `${command.label}。配置したブロックで${command.parameter.label}を設定`,
        );
      } else if (command.kind === "parameterizedAction") {
        button.setAttribute(
          "aria-label",
          `${command.label}ブロックを追加。配置したタイルで${command.parameter?.label || "数"}を設定`,
        );
      }
      choice.append(button);

      if (command.kind === "call") {
        const inspectButton = createElement("button", "function-block-inspect-button", "中身を見る");
        inspectButton.type = "button";
        inspectButton.dataset.inspectFunctionBlock = command.blockId;
        inspectButton.setAttribute("aria-label", `「${functionBlock.name}」の中身を見る`);
        choice.append(inspectButton);
      }

      elements.programmingBlockPicker.append(choice);
    });
  }

  function renderProgrammingScreen(statusMessage) {
    const profile = appData.profiles.find((item) => item.id === programmingState.activeProfileId);
    const puzzleSet = getCurrentProgrammingPuzzleSet();
    const milestoneRun = programmingState.milestoneRun;
    const progress = milestoneRun ? null : getProgrammingProgress(programmingState.activeProfileId);
    const level = getCurrentProgrammingLevel();
    const completedLevels = milestoneRun
      ? milestoneRun.completedLevelNumbers
      : getCompletedProgrammingLevels(progress, puzzleSet);
    const complete = !milestoneRun && isProgrammingUnitComplete(progress, puzzleSet);
    const guidance = getProgrammingConstraintGuidance(puzzleSet, level);
    const constraintHint = getProgrammingConstraintHint(level);

    renderProfileName(elements.programmingProfileLabel, profile, "さん");
    elements.programmingConceptIntroButton.hidden = !programmingState.conceptIntroId;
    elements.programmingSkipQuestionButton.hidden = !programmingState.activeMilestoneId;
    elements.programmingCompletionBadge.hidden = !complete;
    elements.programmingLevelCount.textContent = milestoneRun
      ? `チャレンジ ${level.number} / ${puzzleSet.puzzles.length}`
      : `パズル ${level.number} / ${puzzleSet.puzzles.length}`;
    elements.programmingLevelTitle.textContent = level.title;
    elements.programmingInstructions.textContent = [level.instructions, ...guidance]
      .filter(Boolean)
      .join(" ");
    elements.programmingGuidanceText.textContent = constraintHint;
    elements.programmingGuidanceToggle.setAttribute(
      "aria-expanded",
      String(programmingState.guidanceHintExpanded),
    );
    elements.programmingGuidanceHint.hidden = !programmingState.guidanceHintExpanded;
    elements.programmingLevelNav.setAttribute(
      "aria-label",
      milestoneRun
        ? `チャレンジ ${completedLevels.length} / ${puzzleSet.puzzles.length}もんクリア`
        : `${completedLevels.length} / ${puzzleSet.puzzles.length} パズルクリア`,
    );
    setProgrammingStatus(statusMessage
      || (completedLevels.includes(level.number)
        ? "このパズルはクリアずみ。もう一度チャレンジできるよ。"
        : milestoneRun && milestoneRun.skippedLevelNumbers.includes(level.number)
          ? "この問題はとばしたよ。つぎの問題へ進もう。"
        : Array.isArray(level.starterProgram)
          ? "まちがいが入ったプログラムだよ。ブロックを直してみよう。"
          : "ブロックをえらんで、プログラムをつくろう。"));

    renderProgrammingLevelNav();
    renderProgrammingBoard();
    renderProgrammingCommandPicker();
    renderCustomBlockEditor(puzzleSet);
    renderProgrammingSequence();
    renderFunctionBlockInspector(puzzleSet);
  }

  function selectProgrammingLevel(levelNumber) {
    const puzzleSet = getCurrentProgrammingPuzzleSet();
    const milestoneRun = programmingState.milestoneRun;
    const progress = milestoneRun ? null : getProgrammingProgress(programmingState.activeProfileId);
    const unlocked = milestoneRun
      ? levelNumber === milestoneRun.currentLevelNumber
      : isProgrammingLevelUnlocked(
        progress,
        levelNumber,
        puzzleSet,
        programmingState.activeProfileId,
      );
    if (!unlocked || programmingState.isRunning) {
      return;
    }

    const level = puzzleSet.puzzles.find((item) => item.number === levelNumber);
    if (!level) {
      return;
    }

    clearProgrammingBlockLimitFeedback();
    programmingState.runToken += 1;
    programmingState.pointerFrontmostProgramEntryPath = null;
    programmingState.promotedProgramEntryPath = null;
    programmingState.levelNumber = levelNumber;
    programmingState.guidanceHintExpanded = false;
    programmingState.activeProgramPath = [];
    programmingState.activeProgramInsertionIndex = null;
    programmingState.nextProgramNodeId = 1;
    clearProgramCommandDescriptions();
    programmingState.program = Array.isArray(level.starterProgram)
      ? level.starterProgram.slice()
      : [];
    programmingState.customBlockDraft = programmingState.customBlock
      ? programmingState.customBlock.body.slice()
      : [];
    programmingState.trail = [];
    programmingState.position = { x: level.start.x, y: level.start.y };
    programmingState.direction = level.start.direction;
    initializeProgrammingLevelState(level);
    renderProgrammingScreen();
    renderProgrammingRunControls();
  }

  function openProgrammingScreen(unitId) {
    const unit = getProgrammingUnit(unitId);
    if (!unit || !unit.available) {
      throw new Error(`Unknown playable programming unit: ${unitId}`);
    }
    if (!isSubjectUnitUnlocked(appData.selectedProfileId, "programming", unit)) {
      return;
    }

    clearProgrammingBlockLimitFeedback();
    programmingState.activeUnitId = unitId;
    programmingState.activeMilestoneId = null;
    programmingState.milestoneRun = null;
    programmingState.isUnitReplay = false;
    programmingState.replayCompletedLevels = [];
    programmingState.pointerFrontmostProgramEntryPath = null;
    programmingState.promotedProgramEntryPath = null;
    programmingState.conceptIntroId = unit.conceptIntroId || null;
    programmingState.activeProfileId = appData.selectedProfileId;
    programmingState.customBlock = null;
    programmingState.customBlockDraft = [];
    programmingState.customBlockInsertionIndex = null;
    programmingState.activeProgramPath = [];
    programmingState.activeProgramInsertionIndex = null;
    programmingState.nextProgramNodeId = 1;
    clearProgramCommandDescriptions();
    programmingState.inspectedFunctionBlockId = null;
    functionBlockInspectorTrigger = null;
    programmingState.isRunning = false;
    programmingState.runToken += 1;
    elements.customBlockName.value = "";
    elements.programmingTitle.textContent = unit.name;
    elements.programmingDescription.textContent = unit.description;
    const puzzleSet = getCurrentProgrammingPuzzleSet();
    const storedUnitProgress = getStoredUnitProgress(
      programmingState.activeProfileId,
      "programming",
      unitId,
    );
    const alreadyCompleteForCurrentSet = isProgrammingUnitComplete(storedUnitProgress, puzzleSet);
    const unitHadEnded = storedUnitProgress?.completed === true || alreadyCompleteForCurrentSet;
    programmingState.isUnitReplay = alreadyCompleteForCurrentSet;
    if (unitHadEnded && storedUnitProgress?.customBlock !== undefined) {
      clearSavedCustomBlock(programmingState.activeProfileId, unitId);
    }
    programmingState.customBlock = puzzleSet.customBlockEditor && !unitHadEnded
      ? getSavedCustomBlock(programmingState.activeProfileId, unit, puzzleSet.customBlockEditor)
      : null;
    programmingState.customBlockDraft = programmingState.customBlock
      ? programmingState.customBlock.body.slice()
      : [];
    elements.customBlockName.value = programmingState.customBlock
      ? programmingState.customBlock.name
      : "";
    elements.customBlockEditor.open = Boolean(puzzleSet.customBlockEditor);
    const progress = getProgrammingProgress(programmingState.activeProfileId);
    const nextLevel = programmingState.isUnitReplay
      ? puzzleSet.puzzles[0]
      : getNextUnlockedProgrammingLevel(
        progress,
        puzzleSet,
        programmingState.activeProfileId,
      );
    const levelNumber = nextLevel
      ? nextLevel.number
      : puzzleSet.puzzles[puzzleSet.puzzles.length - 1].number;

    selectProgrammingLevel(levelNumber);
    if (
      programmingState.conceptIntroId
      && !getViewedConceptIntroductionIds(programmingState.activeProfileId)
        .includes(programmingState.conceptIntroId)
    ) {
      openConceptIntroScreen(
        programmingState.conceptIntroId,
        elements.unitScreen,
        elements.programmingScreen,
        true,
      );
      return;
    }
    showScreen(elements.programmingScreen);
    elements.programmingTitle.focus();
    window.scrollTo(0, 0);
  }

  function startProgrammingMilestoneChallenge(milestoneId) {
    const challenge = getMilestoneChallenge(milestoneId);
    if (!challenge || challenge.subjectId !== "programming") {
      return;
    }
    const availability = getMilestoneAvailability(appData.selectedProfileId, challenge);
    if (!availability.canAttempt) {
      return;
    }

    const previousIds = availability.progress && Array.isArray(availability.progress.lastQuestionSetIds)
      ? availability.progress.lastQuestionSetIds
      : [];
    const selected = selectMilestoneQuestions(challenge, previousIds);
    const questionIds = selected.map((puzzle) => puzzle.id);
    const puzzleSet = {
      ...challenge.puzzleSet,
      puzzles: selected.map((puzzle, index) => ({ ...puzzle, number: index + 1 })),
    };
    recordMilestoneAttemptStart(appData.selectedProfileId, challenge, questionIds);

    clearProgrammingBlockLimitFeedback();
    programmingState.activeUnitId = null;
    programmingState.activeProfileId = appData.selectedProfileId;
    programmingState.activeMilestoneId = challenge.id;
    programmingState.isUnitReplay = false;
    programmingState.replayCompletedLevels = [];
    programmingState.conceptIntroId = null;
    programmingState.milestoneRun = {
      challenge,
      puzzleSet,
      questionIds,
      completedLevelNumbers: [],
      skippedLevelNumbers: [],
      currentLevelNumber: 1,
      resultRecorded: false,
    };
    programmingState.pointerFrontmostProgramEntryPath = null;
    programmingState.promotedProgramEntryPath = null;
    programmingState.customBlock = null;
    programmingState.customBlockDraft = [];
    programmingState.customBlockInsertionIndex = null;
    programmingState.activeProgramPath = [];
    programmingState.activeProgramInsertionIndex = null;
    programmingState.nextProgramNodeId = 1;
    programmingState.inspectedFunctionBlockId = null;
    functionBlockInspectorTrigger = null;
    programmingState.isRunning = false;
    programmingState.runToken += 1;
    programmingState.levelNumber = 1;
    elements.customBlockName.value = "";
    elements.customBlockEditor.open = false;
    elements.programmingTitle.textContent = challenge.title;
    elements.programmingDescription.textContent = challenge.description;
    selectProgrammingLevel(1);
    showScreen(elements.programmingScreen);
    elements.programmingTitle.focus();
    window.scrollTo(0, 0);
  }

  function finishProgrammingMilestoneChallenge() {
    const milestoneRun = programmingState.milestoneRun;
    if (!milestoneRun || milestoneRun.resultRecorded) {
      return;
    }
    milestoneRun.resultRecorded = true;
    const score = milestoneRun.completedLevelNumbers.length;
    const record = recordMilestoneAttemptResult(
      programmingState.activeProfileId,
      milestoneRun.challenge,
      milestoneRun.questionIds,
      score,
    );
    showMilestoneResultScreen(milestoneRun.challenge, score, record);
  }

  function showMilestoneResultScreen(challenge, score, record) {
    const passed = record.latestPassed === true;
    const hasTrophy = record.passed === true && record.trophyAwarded === true;
    const newTrophyAwarded = record.newTrophyAwarded === true;
    milestoneResultSubjectId = challenge.subjectId;
    const subject = SUBJECTS.find((item) => item.id === challenge.subjectId);
    const trophyCount = getMilestoneChallenges(challenge.subjectId)
      .filter((item) => hasEarnedMilestoneTrophy(appData.selectedProfileId, item.id))
      .length;
    elements.milestoneResultSubject.textContent = subject ? subject.name : "チャレンジ";
    elements.milestoneResultSymbol.textContent = passed ? "🏆" : "✦";
    elements.milestoneResultTitle.textContent = passed
      ? "チャレンジ合格！"
      : hasTrophy
        ? "チャレンジのけっか"
        : "もう一回チャレンジしよう";
    elements.milestoneResultSummary.textContent = passed
      ? `${challenge.questionCount}もん中 ${score}もんクリア！すばらしいね！`
      : `${challenge.questionCount}もん中 ${score}もんクリア。あと${Math.max(0, challenge.questionCount - score)}もんで合格だよ。`;
    elements.milestoneResultScore.textContent = String(score);
    elements.milestoneResultTotal.textContent = String(challenge.questionCount);
    elements.milestoneResultBadge.textContent = newTrophyAwarded
      ? `🏆 トロフィー ${trophyCount}こ`
      : "🏆 トロフィーは獲得ずみ";
    elements.milestoneResultBadge.hidden = !hasTrophy;
    elements.milestoneResultCelebration.hidden = !newTrophyAwarded;
    elements.milestoneResultScreen.classList.toggle("is-celebrating", newTrophyAwarded);
    elements.milestoneResultHelper.textContent = newTrophyAwarded
      ? challenge.unlockUnitIds.length > 0
        ? `トロフィーをゲット！つぎの${challenge.unlockUnitIds.length}単元があそべるようになったよ。`
        : "トロフィーをゲット！ここまでの学習をぜんぶやりとげたね。"
      : hasTrophy
        ? "トロフィーはそのまま。つぎの単元もひらいたままだよ。"
        : `${challenge.passScore}%で合格。問題をかえて、もう一度ちょうせんできるよ。`;
    showScreen(elements.milestoneResultScreen);
    elements.milestoneResultTitle.focus();
    window.scrollTo(0, 0);
    if (newTrophyAwarded) {
      playMilestoneFanfare();
    }
  }

  async function playMilestoneFanfare() {
    if (!correctSoundEnabled) {
      return;
    }
    for (let note = 0; note < 3; note += 1) {
      await playCorrectSound();
      if (note < 2) {
        await new Promise((resolve) => window.setTimeout(resolve, 90));
      }
    }
  }

  function showProgrammingResultScreen() {
    if (programmingState.activeMilestoneId) {
      finishProgrammingMilestoneChallenge();
      return;
    }
    const puzzleSet = getCurrentProgrammingPuzzleSet();
    const progress = getProgrammingProgress(programmingState.activeProfileId);
    const completed = isProgrammingUnitComplete(progress, puzzleSet);
    if (!completed) {
      throw new Error("Cannot show programming unit results before every puzzle is complete.");
    }
    const completedLevels = getCompletedProgrammingLevels(progress, puzzleSet).length;

    if (completed) {
      programmingState.customBlock = null;
      programmingState.customBlockDraft = [];
      programmingState.customBlockInsertionIndex = null;
      elements.customBlockName.value = "";
      programmingState.isUnitReplay = false;
      programmingState.replayCompletedLevels = [];
    }

    programmingState.isRunning = false;
    programmingState.runToken += 1;
    elements.programmingResultTitle.textContent = completed
      ? "プログラミング単元クリア！"
      : "パズルをクリア！";
    elements.programmingResultSummary.textContent = completed
      ? `${puzzleSet.puzzles.length}つのパズルをぜんぶクリアしたよ。`
      : "いいちょうし！つぎのパズルもやってみよう。";
    elements.programmingResultScore.textContent = String(completedLevels);
    elements.programmingResultTotal.textContent = String(puzzleSet.puzzles.length);
    elements.programmingResultBadge.hidden = !completed;
    renderUnitResultNextAction({
      profileId: programmingState.activeProfileId,
      subjectId: "programming",
      unitId: programmingState.activeUnitId,
      unitComplete: completed,
      container: elements.programmingResultActions,
      nextButton: elements.programmingNextItemButton,
      returnButton: elements.programmingResultReturnButton,
      guidance: elements.programmingNextItemGuidance,
    });
    showScreen(elements.programmingResultScreen);
    elements.programmingResultTitle.focus();
    window.scrollTo(0, 0);
  }

  function recordProgrammingAttempt() {
    if (programmingState.activeMilestoneId) {
      return;
    }
    const puzzleSet = getCurrentProgrammingPuzzleSet();
    const nextData = copyAppData();
    const profileId = programmingState.activeProfileId;
    if (!isRecord(nextData.progress[profileId])) {
      nextData.progress[profileId] = {};
    }
    if (!isRecord(nextData.progress[profileId].programming)) {
      nextData.progress[profileId].programming = {};
    }

    const existing = isRecord(nextData.progress[profileId].programming[programmingState.activeUnitId])
      ? nextData.progress[profileId].programming[programmingState.activeUnitId]
      : {};
    const completedLevels = getCompletedProgrammingLevels(existing, puzzleSet);
    const completedCount = completedLevels.length;
    nextData.progress[profileId].programming[programmingState.activeUnitId] = {
      ...existing,
      attempts: (Number.isInteger(existing.attempts) ? existing.attempts : 0) + 1,
      bestScore: Math.max(Number.isInteger(existing.bestScore) ? existing.bestScore : 0, completedCount),
      latestScore: completedCount,
      completedLevels,
      completed: puzzleSet.puzzles.every((level) => completedLevels.includes(level.number)),
      lastPlayedAt: new Date().toISOString(),
    };
    persistAppData(nextData);
  }

  function recordProgrammingLevelCompletion(levelNumber, executionContext) {
    const puzzleSet = getCurrentProgrammingPuzzleSet();
    const level = puzzleSet.puzzles.find((puzzle) => puzzle.number === levelNumber);
    if (!level || getProgrammingConstraintMiss(level, executionContext)) {
      throw new Error(`Programming puzzle requirements not met: ${levelNumber}`);
    }
    if (programmingState.milestoneRun) {
      if (!programmingState.milestoneRun.completedLevelNumbers.includes(levelNumber)) {
        programmingState.milestoneRun.completedLevelNumbers.push(levelNumber);
        programmingState.milestoneRun.completedLevelNumbers.sort((first, second) => first - second);
      }
      return;
    }

    const nextData = copyAppData();
    const profileId = programmingState.activeProfileId;
    if (!isRecord(nextData.progress[profileId])) {
      nextData.progress[profileId] = {};
    }
    if (!isRecord(nextData.progress[profileId].programming)) {
      nextData.progress[profileId].programming = {};
    }

    const existing = isRecord(nextData.progress[profileId].programming[programmingState.activeUnitId])
      ? nextData.progress[profileId].programming[programmingState.activeUnitId]
      : {};
    const completedLevels = new Set(
      getCompletedProgrammingLevels(existing, puzzleSet),
    );
    completedLevels.add(levelNumber);
    const completedLevelList = Array.from(completedLevels).sort((first, second) => first - second);
    const complete = puzzleSet.puzzles.every((level) => completedLevelList.includes(level.number));
    if (
      programmingState.isUnitReplay
      && !programmingState.replayCompletedLevels.includes(levelNumber)
    ) {
      programmingState.replayCompletedLevels.push(levelNumber);
      programmingState.replayCompletedLevels.sort((first, second) => first - second);
    }
    const unitRunComplete = programmingState.isUnitReplay
      ? puzzleSet.puzzles.every((level) => programmingState.replayCompletedLevels.includes(level.number))
      : complete;

    const updatedProgress = {
      ...existing,
      attempts: Number.isInteger(existing.attempts) ? existing.attempts : 1,
      bestScore: Math.max(
        Number.isInteger(existing.bestScore) ? existing.bestScore : 0,
        completedLevelList.length,
      ),
      latestScore: completedLevelList.length,
      completedLevels: completedLevelList,
      completed: complete,
      lastPlayedAt: new Date().toISOString(),
    };
    if (unitRunComplete) {
      delete updatedProgress.customBlock;
    }
    nextData.progress[profileId].programming[programmingState.activeUnitId] = updatedProgress;
    persistAppData(nextData);
  }

  function renderProgrammingRunControls() {
    const puzzleSet = getCurrentProgrammingPuzzleSet();
    const running = programmingState.isRunning;
    const maxCustomBlockCommands = puzzleSet.customBlockEditor
      ? puzzleSet.customBlockEditor.maxBodyCommands
      : 0;
    elements.programmingRunButton.disabled = running || programmingState.program.length === 0;
    elements.programmingResetButton.disabled = running;
    elements.programmingSkipQuestionButton.disabled = running || !programmingState.milestoneRun;
    elements.programmingConceptIntroButton.disabled = running;
    elements.backToProgrammingUnitsButton.disabled = running;
    elements.programmingLevelNav.querySelectorAll("[data-programming-level]").forEach((button) => {
      button.disabled = running || button.dataset.locked === "true";
    });
    elements.programmingBlockPicker.querySelectorAll("[data-program-command]").forEach((button) => {
      button.disabled = running;
    });
    elements.programmingScreen.querySelectorAll("[data-inspect-function-block]").forEach((button) => {
      button.disabled = running;
    });
    elements.programmingSequence.querySelectorAll("[data-remove-program-index]").forEach((button) => {
      button.disabled = running;
    });
    elements.customBlockName.disabled = running;
    elements.customBlockInsertionPoint.disabled = running;
    elements.customBlockPicker.querySelectorAll("[data-custom-block-command]").forEach((button) => {
      button.disabled = running || programmingState.customBlockDraft.length >= maxCustomBlockCommands;
    });
    elements.customBlockSequence.querySelectorAll("[data-move-custom-block-entry]").forEach((button) => {
      const index = Number(button.dataset.moveCustomBlockEntry);
      const direction = Number(button.dataset.moveDirection);
      button.disabled = running
        || (direction < 0
          ? index === 0
          : index === programmingState.customBlockDraft.length - 1);
    });
    elements.customBlockSequence.querySelectorAll("[data-remove-custom-block-index]").forEach((button) => {
      button.disabled = running;
    });
    elements.saveCustomBlockButton.disabled = running || programmingState.customBlockDraft.length === 0;
    elements.clearCustomBlockButton.disabled = running || programmingState.customBlockDraft.length === 0;
  }

  function getProgrammingPositionInFront() {
    const actor = getProgrammingActiveCharacterState();
    const vectors = [
      { x: 1, y: 0 },
      { x: 0, y: 1 },
      { x: -1, y: 0 },
      { x: 0, y: -1 },
    ];
    const vector = vectors[actor.direction];
    return {
      x: actor.position.x + vector.x,
      y: actor.position.y + vector.y,
    };
  }

  function getProgrammingActiveCharacterState() {
    if (programmingState.activeCharacterId === "player") {
      return {
        position: programmingState.position,
        direction: programmingState.direction,
        trail: programmingState.trail,
      };
    }
    if (programmingState.activeCharacterId === "companion" && programmingState.companion) {
      return programmingState.companion;
    }

    throw new Error(`Unknown active programming character: ${programmingState.activeCharacterId}`);
  }

  function setProgrammingActiveCharacterPosition(position) {
    if (programmingState.activeCharacterId === "player") {
      programmingState.position = position;
      return;
    }
    if (programmingState.activeCharacterId === "companion" && programmingState.companion) {
      programmingState.companion.position = position;
      return;
    }

    throw new Error(`Unknown active programming character: ${programmingState.activeCharacterId}`);
  }

  function setProgrammingActiveCharacterDirection(direction) {
    if (programmingState.activeCharacterId === "player") {
      programmingState.direction = direction;
      return;
    }
    if (programmingState.activeCharacterId === "companion" && programmingState.companion) {
      programmingState.companion.direction = direction;
      return;
    }

    throw new Error(`Unknown active programming character: ${programmingState.activeCharacterId}`);
  }

  function addProgrammingActiveCharacterTrail(position) {
    getProgrammingActiveCharacterState().trail.push(position);
  }

  function getProgrammingMovementBlockResult(from, to, level, puzzleSet) {
    if (
      to.x < 0
      || to.y < 0
      || to.x >= puzzleSet.gridSize
      || to.y >= puzzleSet.gridSize
    ) {
      return { reason: "boundary" };
    }
    const wall = getProgrammingWallBetween(from, to, level);
    if (wall) {
      return {
        reason: "wall",
        movementEvent: {
          type: "blockedEntry",
          collisionCategory: wall.collisionCategory,
        },
      };
    }
    const door = getProgrammingDoorBetween(from, to, level);
    if (door && !programmingState.openDoorIds.has(door.id)) {
      getProgrammingDoorAsset(door, false, puzzleSet);
      return {
        reason: "door",
        movementEvent: {
          type: "blockedEntry",
          collisionCategory: door.collisionCategory,
        },
      };
    }

    const obstacle = getProgrammingObstacle(to, level);
    if (obstacle) {
      getProgrammingObstacleAsset(obstacle, puzzleSet);
      return {
        reason: obstacle.type,
        movementEvent: {
          type: "blockedEntry",
          collisionCategory: obstacle.collisionCategory,
        },
      };
    }

    return null;
  }

  function evaluateProgrammingCondition(condition, level, puzzleSet, context) {
    if (condition.type === "frontWall") {
      const actor = getProgrammingActiveCharacterState();
      return isProgrammingWallBetween(
        actor.position,
        getProgrammingPositionInFront(),
        level,
      );
    }
    if (condition.type === "onMarker") {
      const actor = getProgrammingActiveCharacterState();
      return (level.markers || []).some((marker) => (
        marker.id === condition.markerId
        && marker.x === actor.position.x
        && marker.y === actor.position.y
      ));
    }
    if (condition.type === "variableAtLeast") {
      if (
        typeof condition.variableId !== "string"
        || !Number.isFinite(context.variables[condition.variableId])
        || !Number.isFinite(condition.value)
      ) {
        throw new Error(`Invalid numeric condition: ${condition.variableId}`);
      }
      return context.variables[condition.variableId] >= condition.value;
    }
    if (condition.type === "hasCollected") {
      return context.collectedItemIds.has(condition.collectibleId);
    }
    if (condition.type === "doorOpen") {
      return context.openDoorIds.has(condition.doorId);
    }
    if (condition.type === "atGoal") {
      return isProgrammingGoal(programmingState.position, level);
    }
    if (condition.type === "allCollectiblesCollected") {
      const collectibles = level.collectibles || [];
      return collectibles.length > 0
        && collectibles.every((item) => context.collectedItemIds.has(item.id));
    }

    throw new Error(`Unknown programming condition: ${condition.type}`);
  }

  function executeProgrammingPrimitive(command, level, puzzleSet, context) {
    if (command.kind === "turnLeft") {
      const actor = getProgrammingActiveCharacterState();
      setProgrammingActiveCharacterDirection((actor.direction + 3) % 4);
      return null;
    }
    if (command.kind === "turnRight") {
      const actor = getProgrammingActiveCharacterState();
      setProgrammingActiveCharacterDirection((actor.direction + 1) % 4);
      return null;
    }
    if (command.kind === "collect") {
      const actor = getProgrammingActiveCharacterState();
      const collectible = (level.collectibles || []).find((item) => (
        item.x === actor.position.x
        && item.y === actor.position.y
        && !context.collectedItemIds.has(item.id)
      ));
      if (!collectible) {
        return { reason: "noCollectible" };
      }
      getProgrammingCollectibleAsset(collectible, puzzleSet);
      const variableId = collectible.variableId || "stars";
      if (!Number.isFinite(context.variables[variableId])) {
        throw new Error(`Unknown collectible counter: ${variableId}`);
      }
      context.collectedItemIds.add(collectible.id);
      context.variables[variableId] += Number.isFinite(collectible.value) ? collectible.value : 1;
      context.pendingEvents.push({ type: "collect", eventId: collectible.id });
      return null;
    }
    if (command.kind !== "moveForward") {
      throw new Error(`Unknown programming command kind: ${command.kind}`);
    }

    const actor = getProgrammingActiveCharacterState();
    const currentPosition = actor.position;
    const nextPosition = getProgrammingPositionInFront();
    const movementBlock = getProgrammingMovementBlockResult(
      currentPosition,
      nextPosition,
      level,
      puzzleSet,
    );
    if (movementBlock) {
      return movementBlock;
    }

    setProgrammingActiveCharacterPosition(nextPosition);
    addProgrammingActiveCharacterTrail({ x: nextPosition.x, y: nextPosition.y });
    const trigger = (level.eventTriggers || []).find((item) => (
      item.type === "touch"
      && item.x === nextPosition.x
      && item.y === nextPosition.y
    ));
    if (trigger) {
      context.pendingEvents.push({ type: "touch", eventId: trigger.id });
    }
    return null;
  }

  function getProgrammingProgramConstraintViolation(program, puzzleSet, level) {
    const constraints = getProgrammingConstraints(level);
    getProgrammingGoalCompletionMode(level);
    const repeatRange = getProgrammingRepeatCountRange(level);
    const maxTopLevelBlocks = getProgrammingBlockLimit(puzzleSet, level);
    if (program.length > maxTopLevelBlocks) {
      return { type: "max-top-level-blocks", limit: maxTopLevelBlocks };
    }

    const allowedKinds = constraints.allowedCommandKinds;
    const allowedIds = constraints.allowedCommandIds;
    if (
      allowedKinds !== undefined
      && (!Array.isArray(allowedKinds) || allowedKinds.some((kind) => typeof kind !== "string"))
    ) {
      throw new Error(`Invalid allowed command kinds: ${level.id}`);
    }
    if (
      allowedIds !== undefined
      && (!Array.isArray(allowedIds) || allowedIds.some((id) => typeof id !== "string"))
    ) {
      throw new Error(`Invalid allowed command IDs: ${level.id}`);
    }

    const repeatCounts = [];
    const conditionalEditor = getProgrammingConditionalEditor(puzzleSet);
    const repeatUntilEditor = getProgrammingRepeatUntilEditor(puzzleSet);
    function checkSequence(sequence, scope = { kind: "program", repeatDepth: 0, limit: puzzleSet.maxBlocks }) {
      if (sequence.length > scope.limit) {
        return {
          type: "max-sequence-blocks",
          limit: scope.limit,
          scopeKind: scope.kind,
        };
      }

      for (const commandReference of sequence) {
        const command = getProgrammingCommand(puzzleSet, commandReference);
        if (!command) {
          throw new Error(`Unknown programming command: ${JSON.stringify(commandReference)}`);
        }
        const commandId = isRecord(commandReference) ? commandReference.id : commandReference;
        if (scope.kind === "conditionalBranch") {
          if (!conditionalEditor?.branchCommandIds.includes(commandId)) {
            return { type: "disallowed-command-id", commandId };
          }
        } else if (scope.kind === "repeatUntilBody") {
          if (!repeatUntilEditor?.bodyCommandIds.includes(commandId)) {
            return { type: "disallowed-command-id", commandId };
          }
        } else if (allowedKinds && !allowedKinds.includes(command.kind)) {
          return { type: "disallowed-command-kind", kind: command.kind };
        }
        if (scope.kind !== "conditionalBranch" && scope.kind !== "repeatUntilBody") {
          if (allowedIds && !allowedIds.includes(commandId)) {
            return { type: "disallowed-command-id", commandId };
          }
        }
        if (
          command.kind === "call"
          && command.parameter
          && !Number.isInteger(command.parameterValue)
        ) {
          return {
            type: "missing-call-argument",
            blockId: command.blockId,
            parameterId: command.parameter.id,
            label: command.parameter.label,
          };
        }
        if (command.kind === "parameterizedAction") {
          if (command.mode !== "fixed" || !Number.isInteger(command.fixedValue)) {
            return {
              type: "missing-parameter-value",
              commandId: command.id,
              parameterId: command.parameterRef,
              label: command.parameter?.label || command.parameterRef,
            };
          }
          if (
            command.fixedValue < command.parameter.min
            || command.fixedValue > command.parameter.max
          ) {
            return {
              type: "invalid-parameter-value",
              commandId: command.id,
              parameterId: command.parameterRef,
              label: command.parameter.label,
              unit: command.parameter.unit || "",
              min: command.parameter.min,
              max: command.parameter.max,
            };
          }
        }

        if (isProgramRepeatNode(commandReference)) {
          if (scope.repeatDepth > 0 && constraints.allowNestedRepeats !== true) {
            return { type: "nested-repeat-not-allowed" };
          }
          if (
            !Number.isInteger(commandReference.count)
            || commandReference.count < repeatRange.min
            || commandReference.count > repeatRange.max
          ) {
            return {
              type: "invalid-repeat-count",
              nodeId: commandReference.nodeId,
              min: repeatRange.min,
              max: repeatRange.max,
            };
          }
          if (commandReference.body.length === 0) {
            return { type: "empty-repeat-body" };
          }
          repeatCounts.push(commandReference.count);
          const nestedViolation = checkSequence(commandReference.body, {
            kind: "repeatBody",
            repeatDepth: scope.repeatDepth + 1,
            limit: puzzleSet.maxBlocks,
          });
          if (nestedViolation) {
            return nestedViolation;
          }
          continue;
        }

        if (isProgramRepeatUntilNode(commandReference)) {
          if (!repeatUntilEditor) {
            throw new Error(`Missing repeat-until editor for ${puzzleSet.id}.`);
          }
          const option = getSelectedProgrammingConditionOption(level, commandReference);
          if (!option) {
            return {
              type: "missing-repeat-until-condition",
              nodeId: commandReference.nodeId,
            };
          }
          if (!Array.isArray(commandReference.body) || commandReference.body.length === 0) {
            return { type: "empty-repeat-until-body", nodeId: commandReference.nodeId };
          }
          if (
            !Number.isInteger(commandReference.maxIterations)
            || commandReference.maxIterations < 1
            || commandReference.maxIterations > repeatUntilEditor.maxIterations
          ) {
            return {
              type: "invalid-repeat-until-limit",
              nodeId: commandReference.nodeId,
              max: repeatUntilEditor.maxIterations,
            };
          }
          const nestedViolation = checkSequence(commandReference.body, {
            kind: "repeatUntilBody",
            repeatDepth: scope.repeatDepth + 1,
            limit: repeatUntilEditor.maxBodyCommands,
          });
          if (nestedViolation) {
            return nestedViolation;
          }
          continue;
        }

        if (isProgramConditionalNode(commandReference)) {
          if (!conditionalEditor) {
            throw new Error(`Missing conditional editor for ${puzzleSet.id}.`);
          }
          const option = getSelectedProgrammingConditionOption(level, commandReference);
          if (!option) {
            return {
              type: "missing-conditional-condition",
              nodeId: commandReference.nodeId,
            };
          }
          for (const branch of ["then", "else"]) {
            if (branch === "else" && !conditionalEditor.supportsElse) {
              continue;
            }
            const branchSequence = commandReference.branches[branch];
            if (
              conditionalEditor.requiredBranches.includes(branch)
              && branchSequence.length === 0
            ) {
              return {
                type: "empty-conditional-branch",
                nodeId: commandReference.nodeId,
                branch,
              };
            }
            const nestedViolation = checkSequence(branchSequence, {
              kind: "conditionalBranch",
              repeatDepth: scope.repeatDepth,
              limit: conditionalEditor.maxBranchCommands,
            });
            if (nestedViolation) {
              return nestedViolation;
            }
          }
          continue;
        }

        if (command.kind === "conditional") {
          const branches = command.branches === undefined
            ? { then: command.then, else: command.else }
            : command.branches;
          if (!isRecord(branches) || !Array.isArray(branches.then) || !Array.isArray(branches.else)) {
            throw new Error(`Invalid condition branches: ${command.id}`);
          }
        } else if (command.kind === "repeatUntil") {
          if (
            !Array.isArray(command.body)
            || command.body.length === 0
            || !Number.isInteger(command.maxIterations)
            || command.maxIterations < 1
            || command.maxIterations > 12
          ) {
            throw new Error(`Invalid repeat-until content: ${command.id}`);
          }
        }
      }
      return null;
    }

    const sequenceViolation = checkSequence(program, {
      kind: "program",
      repeatDepth: 0,
      limit: maxTopLevelBlocks,
    });
    if (sequenceViolation) {
      return sequenceViolation;
    }
    if (
      constraints.minRepeatCount !== undefined
      && !repeatCounts.some((count) => count >= constraints.minRepeatCount)
    ) {
      return { type: "minimum-repeat-count", limit: constraints.minRepeatCount };
    }

    const requiredFunctionBlockParameters = constraints.requiredFunctionBlockParameters || {};
    function programCallsBlock(sequence, blockId) {
      return sequence.some((commandReference) => {
        const command = getProgrammingCommand(puzzleSet, commandReference);
        if (command?.kind === "call" && command.blockId === blockId) {
          return true;
        }
        if (isProgramBodyNode(commandReference) || command?.kind === "repeatUntil") {
          return programCallsBlock(commandReference.body, blockId);
        }
        if (isProgramConditionalNode(commandReference)) {
          return programCallsBlock(commandReference.branches.then, blockId)
            || programCallsBlock(commandReference.branches.else, blockId);
        }
        if (command?.kind === "conditional") {
          const branches = command.branches === undefined
            ? { then: command.then, else: command.else }
            : command.branches;
          return Array.isArray(branches?.then)
            && Array.isArray(branches?.else)
            && (
              programCallsBlock(branches.then, blockId)
              || programCallsBlock(branches.else, blockId)
            );
        }
        return false;
      });
    }

    for (const [blockId, requirements] of Object.entries(requiredFunctionBlockParameters)) {
      if (!programCallsBlock(program, blockId)) {
        continue;
      }
      const block = getProgrammingFunctionBlock(puzzleSet, blockId);
      const editor = puzzleSet.customBlockEditor;
      for (const requirement of requirements) {
        const parameterId = getProgrammingParameterId(requirement.parameterId);
        if (!parameterId) {
          throw new Error(`Invalid Function Block parameter reference: ${blockId}`);
        }
        const parameterDefinition = editor?.blockId === blockId
          && getProgrammingParameterId(editor.parameter?.id) === parameterId
          ? editor.parameter
          : null;
        const parameter = normalizeProgrammingParameter(parameterDefinition, parameterId);
        const parameterAction = block && Array.isArray(block.body) && block.body
          .map((commandReference) => getProgrammingCommand(puzzleSet, commandReference))
          .find((command) => (
            command?.kind === "parameterizedAction"
            && command.parameterRef === parameterId
          ));
        const hasRequiredMode = parameterAction?.mode === requirement.mode;
        const hasRequiredValue = requirement.mode !== "fixed"
          || parameterAction?.fixedValue === getProgrammingIntegerValue(requirement.fixedValue);
        const matchesRequirement = Boolean(parameterAction)
          && hasRequiredMode
          && hasRequiredValue;
        if (!matchesRequirement) {
          const parameterizedCommand = editor?.blockId === blockId
            ? editor.commandIds
              .map((commandId) => getProgrammingCommand(puzzleSet, commandId))
              .find((command) => (
                command?.kind === "parameterizedAction"
                && command.parameterRef === parameterId
              ))
            : null;
          const parameterLabel = getProgrammingParameterLabel(parameter, parameterId);
          const operationLabel = typeof parameterizedCommand?.label === "string"
            ? parameterizedCommand.label
            : `［${parameterLabel}］だけ${typeof parameterizedCommand?.actionLabel === "string"
              ? parameterizedCommand.actionLabel
              : typeof parameter?.actionLabel === "string"
                ? parameter.actionLabel
                : "動く"}`;
          return {
            type: "required-function-parameter",
            blockId,
            parameterId,
            parameterLabel,
            functionBlockName: typeof block?.name === "string" ? block.name : blockId,
            operationLabel,
            commandId: parameterizedCommand?.id || "",
            expectedMode: requirement.mode,
            expectedValue: requirement.mode === "fixed"
              ? getProgrammingIntegerValue(requirement.fixedValue)
              : undefined,
            unit: parameter?.unit || "",
            actualMode: parameterAction?.mode,
            actualValue: parameterAction?.fixedValue,
          };
        }
      }
    }

    return null;
  }

  function getProgrammingConstraintMiss(level, executionContext) {
    const constraints = getProgrammingConstraints(level);
    const commandCounts = executionContext.commandCounts;
    const requiredKinds = constraints.requiredCommandKinds === undefined
      ? []
      : constraints.requiredCommandKinds;
    if (!Array.isArray(requiredKinds) || requiredKinds.some((kind) => typeof kind !== "string")) {
      throw new Error(`Invalid required command kinds: ${level.id}`);
    }
    for (const kind of requiredKinds) {
      if ((commandCounts.get(kind) || 0) < 1) {
        return { type: "required-command-kind", kind };
      }
    }

    const minimumCounts = constraints.minCommandCounts === undefined
      ? {}
      : constraints.minCommandCounts;
    if (!isRecord(minimumCounts)) {
      throw new Error(`Invalid minimum command counts: ${level.id}`);
    }
    for (const [kind, minimum] of Object.entries(minimumCounts)) {
      if (!Number.isInteger(minimum) || minimum < 0) {
        throw new Error(`Invalid minimum count for ${kind}: ${level.id}`);
      }
      if ((commandCounts.get(kind) || 0) < minimum) {
        return { type: "minimum-command-count", kind, limit: minimum };
      }
    }

    const requiredFunctionBlockIds = constraints.requiredFunctionBlockIds === undefined
      ? []
      : constraints.requiredFunctionBlockIds;
    if (
      !Array.isArray(requiredFunctionBlockIds)
      || requiredFunctionBlockIds.some((blockId) => typeof blockId !== "string")
    ) {
      throw new Error(`Invalid required Function Block IDs: ${level.id}`);
    }
    for (const blockId of requiredFunctionBlockIds) {
      if (!executionContext.calledBlockIds.has(blockId)) {
        return { type: "required-function-block", blockId };
      }
    }

    const requiredCallArguments = constraints.requiredCallArguments || {};
    for (const [blockId, expectedArguments] of Object.entries(requiredCallArguments)) {
      for (const [parameterId, expected] of Object.entries(expectedArguments)) {
        const matchingArguments = (executionContext.callArguments || []).filter((item) => (
          item.blockId === blockId && item.parameterId === parameterId
        ));
        const expectedValue = getProgrammingIntegerValue(expected);
        const invalidArgument = matchingArguments.find((item) => item.value !== expectedValue);
        if (invalidArgument) {
          return {
            type: "invalid-call-argument",
            blockId,
            parameterId,
            callIndex: matchingArguments.indexOf(invalidArgument),
            expected: expectedValue,
            actual: invalidArgument.value,
            label: invalidArgument.label,
            unit: invalidArgument.unit,
          };
        }
        if (matchingArguments.length === 0) {
          return {
            type: "invalid-call-argument",
            blockId,
            parameterId,
            callIndex: 0,
            expected: expectedValue,
            actual: undefined,
            label: parameterId,
            unit: "",
          };
        }
      }
    }

    const requiredCallArgumentSequences = constraints.requiredCallArgumentSequences || {};
    for (const [blockId, expectedParameters] of Object.entries(requiredCallArgumentSequences)) {
      for (const [parameterId, expectedValues] of Object.entries(expectedParameters)) {
        const actualValues = (executionContext.callArguments || []).filter((item) => (
          item.blockId === blockId && item.parameterId === parameterId
        ));
        const expectedNumbers = expectedValues.map(getProgrammingIntegerValue);
        const mismatchIndex = expectedNumbers.findIndex((expected, index) => (
          actualValues[index]?.value !== expected
        ));
        if (mismatchIndex >= 0 || actualValues.length !== expectedNumbers.length) {
          const callIndex = mismatchIndex >= 0 ? mismatchIndex : expectedNumbers.length;
          const call = actualValues[callIndex] || actualValues[actualValues.length - 1];
          return {
            type: "invalid-call-argument",
            blockId,
            parameterId,
            callIndex,
            expected: expectedNumbers[callIndex] === undefined
              ? expectedNumbers[expectedNumbers.length - 1]
              : expectedNumbers[callIndex],
            actual: call?.value,
            label: call?.label || parameterId,
            unit: call?.unit || "",
          };
        }
      }
    }

    const requiredParameterizedActionValues = constraints.requiredParameterizedActionValues || {};
    for (const [commandId, requirement] of Object.entries(requiredParameterizedActionValues)) {
      const matchingValues = (executionContext.parameterizedActionValues || []).filter((item) => (
        item.commandId === commandId && item.parameterId === requirement.parameterId
      ));
      const expectedValue = getProgrammingIntegerValue(requirement.value);
      const invalidValue = matchingValues.find((item) => item.value !== expectedValue);
      if (invalidValue) {
        return {
          type: "invalid-parameterized-action-value",
          commandId,
          parameterId: requirement.parameterId,
          expected: expectedValue,
          actual: invalidValue.value,
          label: invalidValue.label,
          unit: invalidValue.unit,
        };
      }
      if (matchingValues.length === 0) {
        return {
          type: "invalid-parameterized-action-value",
          commandId,
          parameterId: requirement.parameterId,
          expected: expectedValue,
          actual: undefined,
          label: requirement.parameterId,
          unit: "",
        };
      }
    }

    return null;
  }

  function getProgrammingConstraintFeedback(level, puzzleSet, violation) {
    const constraints = getProgrammingConstraints(level);
    if (violation.type === "max-top-level-blocks") {
      return `ブロックは${violation.limit}こまでならべられるよ。`;
    }
    if (violation.type === "max-command-count") {
      const label = getProgrammingCommandKindLabel(violation.kind);
      return `${label}ブロックは${violation.limit}こまでつかえるよ。`;
    }
    if (violation.type === "max-sequence-blocks") {
      return `この中には${violation.limit}このブロックまで入れられるよ。`;
    }
    if (violation.type === "empty-repeat-body") {
      return "くり返しブロックの中が空だよ。中に動きを入れてね。";
    }
    if (violation.type === "empty-repeat-until-body") {
      return "条件付きくり返しの中が空だよ。動きを入れてね。";
    }
    if (violation.type === "missing-repeat-until-condition") {
      return "くり返しを止める条件をえらんでね。";
    }
    if (violation.type === "invalid-repeat-until-limit") {
      return `くり返しの上限は${violation.max}回までだよ。`;
    }
    if (violation.type === "missing-conditional-condition") {
      return "もし〜なら、の条件をえらんでね。";
    }
    if (violation.type === "empty-conditional-branch") {
      return `「${violation.branch === "then" ? "そうなら" : "そうでなければ"}」の動きを入れてね。`;
    }
    if (violation.type === "invalid-repeat-count") {
      return `回数をえらんでね。${violation.min}回から${violation.max}回でえらべるよ。`;
    }
    if (violation.type === "invalid-call-argument") {
      const callLabel = Number.isInteger(violation.callIndex)
        ? `${violation.callIndex + 1}回目の`
        : "";
      return `${callLabel}${violation.label}を${violation.expected}${violation.unit}にしてね。`;
    }
    if (violation.type === "required-function-parameter") {
      if (violation.expectedMode === "fixed") {
        return `「${violation.functionBlockName}」の中で「${violation.operationLabel}」を「ここで決める」にして、${violation.parameterLabel}を${violation.expectedValue}${violation.unit}にしてね。`;
      }
      if (violation.expectedMode === "callParameter") {
        return `「${violation.functionBlockName}」の中の「${violation.operationLabel}」を「よぶときに決める」にしてね。`;
      }
      return `「${violation.functionBlockName}」の中に「${violation.operationLabel}」を入れてね。`;
    }
    if (violation.type === "missing-function-parameter") {
      return `「${violation.label}」の数をFunction Blockにわたしてね。`;
    }
    if (violation.type === "missing-parameter-value" || violation.type === "missing-call-argument") {
      return `${violation.label}をえらんでね。`;
    }
    if (violation.type === "invalid-parameterized-action-value") {
      return `${violation.label}を${violation.expected}${violation.unit}にしてね。`;
    }
    if (violation.type === "invalid-parameter-value") {
      return `${violation.label}は${violation.min}から${violation.max}${violation.unit}でえらんでね。`;
    }
    if (violation.type === "minimum-repeat-count") {
      return `くり返す回数を${violation.limit}回以上にしてみよう。`;
    }
    if (violation.type === "goal-not-reached") {
      return "まだゴールに届いていないよ。前へ進む回数や向きを見直そう。";
    }
    if (violation.type === "goal-overshot") {
      return "ゴールを通りすぎたよ。歩数やくり返す回数を少なくしよう。";
    }
    if (violation.type === "goal-post-arrival-blocked") {
      return "ゴールに着いたあとも進もうとして壁にぶつかったよ。ゴールでぴったり止まろう。";
    }
    if (violation.type === "missing-message-reply") {
      const requestInstruction = violation.requestMessageLabel
        ? `「${violation.requestMessageLabel}」と送ってから、`
        : "";
      return `${violation.fromActorLabel}から「${violation.messageLabel}」の返事がまだ届いていないよ。${requestInstruction}もう一度待とう。`;
    }
    if (violation.type === "nested-repeat-not-allowed") {
      return "このパズルでは、くり返しの中に別のくり返しは入れられないよ。";
    }
    if (violation.type === "disallowed-command-kind") {
      return "このもんだいで使えるブロックをえらんでね。";
    }
    if (violation.type === "disallowed-command-id") {
      return "このもんだいで使えるブロックをえらんでね。";
    }
    if (violation.type === "missing-concept") {
      return `ゴールへ行けたね！${constraints.hint || "このもんだいのブロックも使ってみよう。"}`;
    }

    const maxBlocks = getProgrammingSequenceLimit(puzzleSet, level, arrayPath);
    return `もうすこし！このもんだいではブロックを${maxBlocks}こまでならべられるよ。`;
  }

  function showProgrammingConstraintFeedback(level, puzzleSet, violation) {
    const message = getProgrammingConstraintFeedback(level, puzzleSet, violation);
    setProgrammingGuidanceHintExpanded(true);
    if (
      violation.type === "max-top-level-blocks"
      || violation.type === "max-command-count"
      || violation.type === "max-sequence-blocks"
    ) {
      showProgrammingRejectedFeedback(message, "constraint-capacity");
      return;
    }

    const isHint = violation.type === "missing-concept"
      || violation.type === "minimum-repeat-count"
      || violation.type === "goal-not-reached"
      || violation.type === "goal-overshot"
      || violation.type === "goal-post-arrival-blocked"
      || violation.type === "missing-message-reply"
      || violation.type === "required-function-parameter"
      || violation.type === "missing-function-parameter"
      || violation.type === "missing-parameter-value"
      || violation.type === "missing-call-argument"
      || violation.type === "missing-repeat-until-condition"
      || violation.type === "missing-conditional-condition"
      || violation.type === "empty-conditional-branch";
    setProgrammingStatus(message, isHint ? "hint" : "warning", { animate: true });
    if (violation.type === "invalid-repeat-count") {
      const countSelect = Array.from(
        elements.programmingSequence.querySelectorAll("[data-repeat-node-id]"),
      ).find((select) => select.dataset.repeatNodeId === violation.nodeId);
      countSelect?.focus();
    }
    if (
      violation.type === "invalid-call-argument"
      || violation.type === "missing-call-argument"
    ) {
      const selectors = Array.from(
        elements.programmingSequence.querySelectorAll(".program-call-parameter-selector"),
      ).filter((item) => (
        item.dataset.programCallBlockId === violation.blockId
        && item.dataset.programParameterId === violation.parameterId
      ));
      const selector = selectors[
        Number.isInteger(violation.callIndex)
          ? Math.min(violation.callIndex, selectors.length - 1)
          : 0
      ];
      (
        selector?.querySelector('[aria-pressed="true"]')
        || selector?.querySelector(".concept-parameter-option")
      )?.focus();
    }
    if (
      violation.type === "missing-parameter-value"
      || violation.type === "invalid-parameter-value"
      || violation.type === "invalid-parameterized-action-value"
    ) {
      const selector = Array.from(
        elements.programmingSequence.querySelectorAll(".program-parameterized-action-selector"),
      ).find((item) => item.dataset.programActionId === violation.commandId);
      (selector?.querySelector('[aria-pressed="true"]')
        || selector?.querySelector(".concept-parameter-option"))?.focus();
    }
    if (violation.type === "missing-conditional-condition") {
      elements.programmingSequence.querySelector(
        `[data-conditional-condition-node-id="${violation.nodeId}"]`,
      )?.focus();
    }
    if (violation.type === "missing-repeat-until-condition") {
      elements.programmingSequence.querySelector(
        `[data-repeat-until-condition-node-id="${violation.nodeId}"]`,
      )?.focus();
    }
    if (violation.type === "empty-conditional-branch") {
      elements.programmingSequence.querySelector(
        `[data-conditional-branch-node-id="${violation.nodeId}"][data-conditional-branch-id="${violation.branch}"]`,
      )?.focus();
    }
    if (violation.type === "empty-repeat-until-body") {
      elements.programmingSequence.querySelector(
        `[data-program-container-node-id="${violation.nodeId}"] [data-select-program-scope]`,
      )?.focus();
    }
    if (violation.type === "required-function-parameter") {
      const needsModeChange = violation.actualMode !== violation.expectedMode;
      const modeButton = needsModeChange && violation.expectedMode
        ? Array.from(elements.customBlockSequence.querySelectorAll("[data-custom-block-parameter-mode]"))
          .find((button) => button.dataset.customBlockParameterMode === violation.expectedMode)
        : null;
      const valueButton = violation.expectedMode === "fixed"
        && violation.actualMode === "fixed"
        ? elements.customBlockSequence.querySelector(".custom-block-parameter-value-selector .concept-parameter-option")
        : null;
      const commandButton = Array.from(
        elements.customBlockPicker.querySelectorAll("[data-custom-block-command]"),
      ).find((button) => button.dataset.customBlockCommand === violation.commandId);
      if (modeButton && !modeButton.disabled) {
        modeButton.focus();
      } else if (valueButton) {
        valueButton.focus();
      } else if (commandButton?.disabled) {
        elements.customBlockSequence.querySelector("[data-remove-custom-block-index]")?.focus();
      } else {
        commandButton?.focus();
      }
    }
    if (isHint) {
      animateProgrammingGuidanceHint();
    }
  }

  function* dispatchProgrammingEvent(
    eventType,
    eventId,
    level,
    puzzleSet,
    context,
    depth = 0,
    messageEnvelope = null,
  ) {
    if (depth > 12) {
      throw new Error("Programming events are nested too deeply.");
    }

    const handlers = context.eventHandlers.filter((handler) => (
      handler.eventType === eventType
      && (handler.eventId === undefined || handler.eventId === eventId)
      && (
        !messageEnvelope
        || messageEnvelope.toActorId === undefined
        || (handler.actorId || "player") === messageEnvelope.toActorId
      )
    ));
    for (const handler of handlers) {
      if (context.activeEventHandlers.has(handler.id)) {
        continue;
      }

      context.activeEventHandlers.add(handler.id);
      const previousCharacterId = programmingState.activeCharacterId;
      programmingState.activeCharacterId = handler.actorId || "player";
      try {
        yield* expandProgrammingCommands(handler.body, level, puzzleSet, context, depth + 1);
      } finally {
        programmingState.activeCharacterId = previousCharacterId;
        context.activeEventHandlers.delete(handler.id);
      }
      if (context.constraintViolation) {
        return;
      }
    }
  }

  function recordProgrammingCommandCount(kind, level, context) {
    const commandCount = (context.commandCounts.get(kind) || 0) + 1;
    context.commandCounts.set(kind, commandCount);
    const configuredMaximumCounts = getProgrammingConstraints(level).maxCommandCounts;
    const maximumCounts = configuredMaximumCounts === undefined ? {} : configuredMaximumCounts;
    if (!isRecord(maximumCounts)) {
      throw new Error(`Invalid maximum command counts: ${level.id}`);
    }
    const maximum = maximumCounts[kind];
    if (maximum !== undefined) {
      if (!Number.isInteger(maximum) || maximum < 0) {
        throw new Error(`Invalid maximum count for ${kind}: ${level.id}`);
      }
      if (commandCount > maximum) {
        context.constraintViolation = {
          type: "max-command-count",
          kind,
          limit: maximum,
        };
        return false;
      }
    }
    return true;
  }

  function* expandProgrammingCommands(commandIds, level, puzzleSet, context, depth = 0) {
    if (depth > 12) {
      throw new Error("Programming blocks are nested too deeply.");
    }

    for (const commandReference of commandIds) {
      if (context.constraintViolation) {
        return;
      }
      const command = getProgrammingCommand(puzzleSet, commandReference);
      if (!command) {
        throw new Error(`Unknown programming command: ${JSON.stringify(commandReference)}`);
      }

      if (!recordProgrammingCommandCount(command.kind, level, context)) {
        return;
      }

      if (command.kind === "repeat" || command.kind === "repeatUntil") {
        if (!Array.isArray(command.body) || command.body.length === 0) {
          throw new Error(`Invalid repeat body: ${command.id}`);
        }
        if (command.kind === "repeat") {
          const repeatRange = getProgrammingRepeatCountRange(level);
          if (
            !Number.isInteger(command.count)
            || command.count < repeatRange.min
            || command.count > repeatRange.max
          ) {
            throw new Error(`Invalid repeat count: ${command.id}`);
          }

          for (let repetition = 0; repetition < command.count; repetition += 1) {
            yield* expandProgrammingCommands(command.body, level, puzzleSet, context, depth + 1);
            if (context.constraintViolation) {
              return;
            }
          }
          continue;
        }

        const maximumIterations = command.maxIterations === undefined ? 12 : command.maxIterations;
        if (!Number.isInteger(maximumIterations) || maximumIterations < 1 || maximumIterations > 12) {
          throw new Error(`Invalid repeat-until limit: ${command.id}`);
        }
        let iterations = 0;
        while (!evaluateProgrammingCondition(command.condition, level, puzzleSet, context)) {
          if (iterations >= maximumIterations) {
            yield { blocked: true, blockReason: "loopLimit", command };
            break;
          }
          iterations += 1;
          yield* expandProgrammingCommands(command.body, level, puzzleSet, context, depth + 1);
          if (context.constraintViolation) {
            return;
          }
        }
        continue;
      }

      if (command.kind === "conditional") {
        const branches = command.branches === undefined
          ? { then: command.then, else: command.else }
          : command.branches;
        if (
          !isRecord(branches)
          || !Array.isArray(branches.then)
          || !Array.isArray(branches.else)
        ) {
          throw new Error(`Invalid condition branches: ${command.id}`);
        }
        const branch = evaluateProgrammingCondition(command.condition, level, puzzleSet, context)
          ? branches.then
          : branches.else;

        yield* expandProgrammingCommands(branch, level, puzzleSet, context, depth + 1);
        continue;
      }

      if (command.kind === "call") {
        const block = getProgrammingFunctionBlock(puzzleSet, command.blockId);
        if (!block || !Array.isArray(block.body)) {
          throw new Error(`Unknown Function Block: ${command.blockId}`);
        }

        context.calledBlockIds.add(block.id);
        const parameter = command.parameter;
        const argument = command.parameterValue;
        const hasPreviousParameter = Boolean(
          parameter && Object.prototype.hasOwnProperty.call(context.parameters, parameter.id),
        );
        const previousParameterValue = parameter
          ? context.parameters[parameter.id]
          : undefined;
        if (parameter) {
          if (
            !Number.isInteger(argument)
            || argument < parameter.min
            || argument > parameter.max
          ) {
            throw new Error(`Invalid Function Block argument: ${parameter.id}`);
          }
          context.parameters[parameter.id] = argument;
          context.callArguments.push({
            blockId: block.id,
            parameterId: parameter.id,
            value: argument,
            label: parameter.label,
            unit: parameter.unit || "",
          });
        }
        try {
          const bodyRepetitions = parameter && parameter.repeatBody ? argument : 1;
          for (let repetition = 0; repetition < bodyRepetitions; repetition += 1) {
            yield* expandProgrammingCommands(block.body, level, puzzleSet, context, depth + 1);
            if (context.constraintViolation) {
              return;
            }
          }
        } finally {
          if (parameter) {
            if (hasPreviousParameter) {
              context.parameters[parameter.id] = previousParameterValue;
            } else {
              delete context.parameters[parameter.id];
            }
          }
        }
        continue;
      }

      if (command.kind === "parameterizedAction") {
        const parameter = command.parameter;
        const value = command.mode === "fixed"
          ? command.fixedValue
          : command.mode === "callParameter"
            ? context.parameters[command.parameterRef]
            : null;
        if (
          !parameter
          || !Number.isInteger(value)
          || value < parameter.min
          || value > parameter.max
        ) {
          context.constraintViolation = {
            type: "missing-function-parameter",
            parameterId: command.parameterRef,
            label: parameter?.label || command.parameterRef,
          };
          return;
        }

        context.parameterizedActionValues.push({
          commandId: command.id,
          parameterId: command.parameterRef,
          value,
          label: parameter.label,
          unit: parameter.unit || "",
        });
        const operation = { ...command, kind: command.operationKind };
        for (let repetition = 0; repetition < value; repetition += 1) {
          if (!recordProgrammingCommandCount(operation.kind, level, context)) {
            return;
          }
          context.stepCount += 1;
          if (context.stepCount > puzzleSet.maxSteps) {
            throw new Error("Program exceeded its maximum number of steps.");
          }

          const primitiveResult = executeProgrammingPrimitive(operation, level, puzzleSet, context);
          const blockReason = primitiveResult?.reason || null;
          yield {
            blocked: blockReason !== null,
            blockReason,
            movementEvent: primitiveResult?.movementEvent || null,
            command: operation,
          };
          if (blockReason) {
            return;
          }

          const pendingEvents = context.pendingEvents.splice(0);
          for (const pendingEvent of pendingEvents) {
            yield* dispatchProgrammingEvent(
              pendingEvent.type,
              pendingEvent.eventId,
              level,
              puzzleSet,
              context,
              depth + 1,
            );
            if (context.constraintViolation) {
              return;
            }
          }
        }
        continue;
      }

      if (command.kind === "eventHandler") {
        if (
          !Array.isArray(command.body)
          || !["start", "touch", "collect", "message"].includes(command.eventType)
        ) {
          throw new Error(`Invalid event handler: ${command.id}`);
        }

        context.eventHandlers.push(command);
        if (command.eventType === "start") {
          yield* dispatchProgrammingEvent("start", undefined, level, puzzleSet, context, depth + 1);
        }
        continue;
      }

      if (command.kind === "sendMessage") {
        if (typeof command.messageId !== "string" || command.messageId.trim().length === 0) {
          throw new Error(`Invalid message block: ${command.id}`);
        }
        const fromActorId = command.fromActorId === undefined
          ? programmingState.activeCharacterId || "player"
          : command.fromActorId;
        const toActorId = command.toActorId;
        const isKnownActor = (actorId) => (
          actorId === "player"
          || (level.companion && actorId === level.companion.id)
        );
        if (
          typeof fromActorId !== "string"
          || (command.fromActorId !== undefined && !isKnownActor(fromActorId))
          || (toActorId !== undefined && (
            typeof toActorId !== "string"
            || toActorId.trim().length === 0
            || !isKnownActor(toActorId)
          ))
          || (command.replyToMessageId !== undefined
            && typeof command.replyToMessageId !== "string")
        ) {
          throw new Error(`Invalid message route: ${command.id}`);
        }

        const messageEnvelope = {
          messageId: command.messageId,
          messageLabel: command.messageLabel || command.messageId,
          fromActorId,
          toActorId,
          replyToMessageId: command.replyToMessageId,
        };
        if (toActorId === "player") {
          context.messageInbox.push(messageEnvelope);
        }
        context.stepCount += 1;
        if (context.stepCount > puzzleSet.maxSteps) {
          throw new Error("Program exceeded its maximum number of steps.");
        }
        const statusMessage = toActorId
          ? `${getProgrammingActorLabel(level, fromActorId)}から${getProgrammingActorLabel(level, toActorId)}へ「${messageEnvelope.messageLabel}」と送ったよ。`
          : `合図「${messageEnvelope.messageLabel}」を送ったよ。`;
        yield {
          blocked: false,
          blockReason: null,
          command,
          statusMessage,
        };
        yield* dispatchProgrammingEvent(
          "message",
          command.messageId,
          level,
          puzzleSet,
          context,
          depth + 1,
          messageEnvelope,
        );
        continue;
      }

      if (command.kind === "waitForMessage") {
        const fromActorId = command.fromActorId;
        const toActorId = command.toActorId || "player";
        const isKnownActor = (actorId) => (
          actorId === "player"
          || (level.companion && actorId === level.companion.id)
        );
        if (
          typeof command.messageId !== "string"
          || command.messageId.trim().length === 0
          || typeof fromActorId !== "string"
          || !isKnownActor(fromActorId)
          || !isKnownActor(toActorId)
          || (command.replyToMessageId !== undefined
            && typeof command.replyToMessageId !== "string")
        ) {
          throw new Error(`Invalid message wait: ${command.id}`);
        }

        const messageLabel = command.messageLabel || command.messageId;
        const fromActorLabel = command.senderLabel
          || getProgrammingActorLabel(level, fromActorId);
        const replyIndex = context.messageInbox.findIndex((message) => (
          message.messageId === command.messageId
          && message.fromActorId === fromActorId
          && message.toActorId === toActorId
          && (command.replyToMessageId === undefined
            || message.replyToMessageId === command.replyToMessageId)
        ));
        context.stepCount += 1;
        if (context.stepCount > puzzleSet.maxSteps) {
          throw new Error("Program exceeded its maximum number of steps.");
        }

        if (replyIndex < 0) {
          context.constraintViolation = {
            type: "missing-message-reply",
            commandId: command.id,
            messageId: command.messageId,
            messageLabel,
            fromActorLabel,
            requestMessageLabel: command.requestMessageLabel || "",
          };
          yield {
            blocked: true,
            blockReason: "missingMessageReply",
            command,
            statusMessage: `${fromActorLabel}から「${messageLabel}」の返事を待っているよ…`,
          };
          return;
        }

        context.messageInbox.splice(replyIndex, 1);
        yield {
          blocked: false,
          blockReason: null,
          command,
          statusMessage: `${fromActorLabel}から「${messageLabel}」の返事を受け取ったよ。`,
        };
        continue;
      }

      if (command.kind === "openDoor") {
        if (!(level.doors || []).some((door) => door.id === command.doorId)) {
          throw new Error(`Unknown door: ${command.doorId}`);
        }
        context.openDoorIds.add(command.doorId);
        context.stepCount += 1;
        if (context.stepCount > puzzleSet.maxSteps) {
          throw new Error("Program exceeded its maximum number of steps.");
        }
        yield { blocked: false, blockReason: null, command };
        continue;
      }

      if (command.kind === "wait") {
        if (!Number.isInteger(command.durationMs) || command.durationMs < 200 || command.durationMs > 1600) {
          throw new Error(`Invalid wait duration: ${command.id}`);
        }
        context.stepCount += 1;
        if (context.stepCount > puzzleSet.maxSteps) {
          throw new Error("Program exceeded its maximum number of steps.");
        }
        yield {
          blocked: false,
          blockReason: null,
          command,
          delayMs: command.durationMs,
          statusMessage: "タイマーがなるまでまっているよ…",
        };
        continue;
      }

      context.stepCount += 1;
      if (context.stepCount > puzzleSet.maxSteps) {
        throw new Error("Program exceeded its maximum number of steps.");
      }

      const primitiveResult = executeProgrammingPrimitive(command, level, puzzleSet, context);
      const blockReason = primitiveResult?.reason || null;
      yield {
        blocked: blockReason !== null,
        blockReason,
        movementEvent: primitiveResult?.movementEvent || null,
        command,
      };
      if (!blockReason) {
        const pendingEvents = context.pendingEvents.splice(0);
        for (const pendingEvent of pendingEvents) {
          yield* dispatchProgrammingEvent(
            pendingEvent.type,
            pendingEvent.eventId,
            level,
            puzzleSet,
            context,
            depth + 1,
          );
        }
      }
    }
  }

  function scrollProgrammingMapIntoView() {
    const mapPanel = elements.programmingBoard.closest(".program-board-panel");
    if (!mapPanel) {
      throw new Error("Programming map panel is missing");
    }

    const initialRect = mapPanel.getBoundingClientRect();
    const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
    if (initialRect.top >= 0 && initialRect.bottom <= viewportHeight) {
      return Promise.resolve();
    }

    const prefersReducedMotion = window.matchMedia
      && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    mapPanel.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "center",
    });

    return new Promise((resolve) => {
      let settledFrames = 0;
      let lastTop = mapPanel.getBoundingClientRect().top;
      const startedAt = performance.now();
      const minimumWait = prefersReducedMotion ? 0 : 100;
      const fallbackTimer = window.setTimeout(finish, 1400);

      function finish() {
        window.clearTimeout(fallbackTimer);
        resolve();
      }

      function checkScroll() {
        const currentTop = mapPanel.getBoundingClientRect().top;
        if (Math.abs(currentTop - lastTop) < 1) {
          settledFrames += 1;
        } else {
          settledFrames = 0;
        }
        lastTop = currentTop;

        const elapsed = performance.now() - startedAt;
        if ((elapsed >= minimumWait && settledFrames >= 6) || elapsed >= 1300) {
          finish();
          return;
        }
        window.requestAnimationFrame(checkScroll);
      }

      window.requestAnimationFrame(checkScroll);
    });
  }

  async function runProgrammingProgram() {
    if (programmingState.isRunning) {
      return;
    }
    if (programmingState.program.length === 0) {
      setProgrammingGuidanceHintExpanded(true);
      setProgrammingStatus("まずブロックをならべてね。", "warning");
      return;
    }

    clearProgrammingBlockLimitFeedback();
    const puzzleSet = getCurrentProgrammingPuzzleSet();
    const levelIndex = puzzleSet.puzzles.findIndex((item) => item.number === programmingState.levelNumber);
    const level = puzzleSet.puzzles[levelIndex];
    if (!level) {
      throw new Error(`Unknown programming puzzle: ${programmingState.levelNumber}`);
    }
    const goalCompletionMode = getProgrammingGoalCompletionMode(level);
    const inputViolation = getProgrammingProgramConstraintViolation(
      programmingState.program,
      puzzleSet,
      level,
    );
    if (inputViolation) {
      showProgrammingConstraintFeedback(level, puzzleSet, inputViolation);
      return;
    }

    const runToken = programmingState.runToken + 1;
    programmingState.runToken = runToken;
    programmingState.isRunning = true;
    primeCorrectSound();
    programmingState.position = { x: level.start.x, y: level.start.y };
    programmingState.direction = level.start.direction;
    programmingState.trail = [{ x: level.start.x, y: level.start.y }];
    initializeProgrammingLevelState(level);
    setProgrammingStatus("ぼうけんマップを見やすくしているよ…");
    renderProgrammingBoard();
    renderProgrammingSequence();
    renderProgrammingRunControls();
    await scrollProgrammingMapIntoView();
    if (runToken !== programmingState.runToken) {
      return;
    }

    setProgrammingStatus("キャラクターがすすんでいるよ…");
    recordProgrammingAttempt();

    let blocked = false;
    let blockedReason = null;
    let reachedGoal = false;
    let reachedGoalWithoutConcept = null;
    const executionContext = {
      stepCount: 0,
      calledBlockIds: new Set(),
      commandCounts: new Map(),
      callArguments: [],
      parameterizedActionValues: [],
      constraintViolation: null,
      variables: programmingState.variables,
      collectedItemIds: programmingState.collectedItemIds,
      openDoorIds: programmingState.openDoorIds,
      eventHandlers: getProgrammingCompanionRules(level, puzzleSet),
      activeEventHandlers: new Set(),
      pendingEvents: [],
      messageInbox: [],
      parameters: {},
    };
    const commands = programmingState.program.slice();
    const execution = expandProgrammingCommands(commands, level, puzzleSet, executionContext);
    let step = execution.next();
    while (!step.done) {
      if (step.value.statusMessage) {
        setProgrammingStatus(step.value.statusMessage);
      }
      const delayMs = Number.isFinite(step.value.delayMs) ? step.value.delayMs : 320;
      await new Promise((resolve) => window.setTimeout(resolve, delayMs));
      if (runToken !== programmingState.runToken) {
        return;
      }

      blocked = step.value.blocked;
      blockedReason = step.value.blockReason;
      renderProgrammingBoard();
      if (blocked) {
        if (step.value.movementEvent?.type === "blockedEntry") {
          playProgrammingCollisionSound(step.value.movementEvent.collisionCategory);
        }
        break;
      }
      if (
        goalCompletionMode === "onArrival"
        && isProgrammingGoal(programmingState.position, level)
      ) {
        const constraintMiss = getProgrammingConstraintMiss(level, executionContext);
        if (!constraintMiss) {
          reachedGoal = true;
          break;
        }
        if (
          constraintMiss.type === "invalid-call-argument"
          || constraintMiss.type === "invalid-parameterized-action-value"
        ) {
          reachedGoalWithoutConcept = constraintMiss;
        } else {
          reachedGoalWithoutConcept = { type: "missing-concept" };
          break;
        }
      }
      step = execution.next();
    }

    if (runToken !== programmingState.runToken) {
      return;
    }

    if (!reachedGoal && !reachedGoalWithoutConcept) {
      const constraintMiss = getProgrammingConstraintMiss(level, executionContext);
      if (
        constraintMiss?.type === "invalid-call-argument"
        || constraintMiss?.type === "invalid-parameterized-action-value"
      ) {
        reachedGoalWithoutConcept = constraintMiss;
      }
    }

    if (executionContext.constraintViolation) {
      programmingState.isRunning = false;
      renderProgrammingLevelNav();
      renderProgrammingBoard();
      renderProgrammingSequence();
      renderProgrammingRunControls();
      showProgrammingConstraintFeedback(
        level,
        puzzleSet,
        executionContext.constraintViolation,
      );
      return;
    }

    if (goalCompletionMode === "exactStop") {
      const visitedGoal = programmingState.trail.some((position) => (
        position.x === level.goal.x && position.y === level.goal.y
      ));
      if (blocked && visitedGoal) {
        reachedGoalWithoutConcept = { type: "goal-post-arrival-blocked" };
      } else if (!blocked && !isProgrammingGoal(programmingState.position, level)) {
        reachedGoalWithoutConcept = {
          type: visitedGoal ? "goal-overshot" : "goal-not-reached",
        };
      } else if (!blocked && isProgrammingGoal(programmingState.position, level)) {
        const constraintMiss = getProgrammingConstraintMiss(level, executionContext);
        if (!constraintMiss) {
          reachedGoal = true;
        } else if (
          constraintMiss.type === "invalid-call-argument"
          || constraintMiss.type === "invalid-parameterized-action-value"
        ) {
          reachedGoalWithoutConcept = constraintMiss;
        } else {
          reachedGoalWithoutConcept = { type: "missing-concept" };
        }
      }
    }

    if (reachedGoal) {
      recordProgrammingLevelCompletion(level.number, executionContext);
      setProgrammingStatus(programmingState.milestoneRun
        ? `ゴール！チャレンジ ${level.number} をクリアしたよ！`
        : `ゴール！パズル ${level.number} をクリアしたよ！`);
      elements.programmingCompletionBadge.hidden = !isProgrammingUnitComplete(
        getProgrammingProgress(programmingState.activeProfileId),
        puzzleSet,
      );
      programmingState.isRunning = true;
      renderProgrammingLevelNav();
      renderProgrammingBoard();
      renderProgrammingSequence();
      renderProgrammingRunControls();
      await playCorrectSound();
      await new Promise((resolve) => window.setTimeout(resolve, 480));
      if (runToken !== programmingState.runToken || !programmingState.isRunning) {
        return;
      }

      programmingState.isRunning = false;
      if (programmingState.milestoneRun) {
        if (levelIndex === puzzleSet.puzzles.length - 1) {
          showProgrammingResultScreen();
          return;
        }

        const nextMilestoneLevel = puzzleSet.puzzles[levelIndex + 1];
        if (!nextMilestoneLevel) {
          throw new Error(`Missing next milestone puzzle after: ${level.number}`);
        }
        programmingState.milestoneRun.currentLevelNumber = nextMilestoneLevel.number;
        selectProgrammingLevel(nextMilestoneLevel.number);
        setProgrammingStatus(`チャレンジ ${level.number} クリア！つぎの問題だよ。`);
        return;
      }

      const progress = getProgrammingProgress(programmingState.activeProfileId);
      const completedForRun = programmingState.isUnitReplay
        ? programmingState.replayCompletedLevels
        : getCompletedProgrammingLevels(progress, puzzleSet);
      const unitRunComplete = programmingState.isUnitReplay
        ? puzzleSet.puzzles.every((item) => completedForRun.includes(item.number))
        : isProgrammingUnitComplete(progress, puzzleSet);
      if (unitRunComplete) {
        showProgrammingResultScreen();
        return;
      }

      const nextLevel = getNextUnlockedProgrammingLevel(
        progress,
        puzzleSet,
        programmingState.activeProfileId,
        completedForRun,
      );
      if (!nextLevel) {
        throw new Error(`No incomplete unlocked puzzle remains after: ${level.number}`);
      }
      selectProgrammingLevel(nextLevel.number);
      setProgrammingStatus(`パズル ${level.number} クリア！つぎのパズルだよ。`);
      return;
    }

    programmingState.isRunning = false;
    if (reachedGoalWithoutConcept) {
      renderProgrammingLevelNav();
      renderProgrammingBoard();
      renderProgrammingSequence();
      renderProgrammingRunControls();
      showProgrammingConstraintFeedback(level, puzzleSet, reachedGoalWithoutConcept);
      return;
    }

    if (blocked) {
      setProgrammingGuidanceHintExpanded(true);
      setProgrammingStatus(
        `${getProgrammingBlockedMessage(blockedReason)} リセットして、ブロックをならべなおそう。`,
        "warning",
        { animate: true },
      );
    } else {
      setProgrammingGuidanceHintExpanded(true);
      setProgrammingStatus(
        "もうすこし！ブロックのじゅんばんを考えてみよう。",
        "warning",
        { animate: true },
      );
    }
    renderProgrammingLevelNav();
    renderProgrammingBoard();
    renderProgrammingSequence();
    renderProgrammingRunControls();
  }

  function resetProgrammingProgram() {
    if (programmingState.isRunning) {
      return;
    }

    clearProgrammingBlockLimitFeedback();
    const level = getCurrentProgrammingLevel();
    programmingState.pointerFrontmostProgramEntryPath = null;
    programmingState.promotedProgramEntryPath = null;
    programmingState.program = Array.isArray(level.starterProgram)
      ? level.starterProgram.slice()
      : [];
    programmingState.activeProgramPath = [];
    programmingState.activeProgramInsertionIndex = null;
    programmingState.nextProgramNodeId = 1;
    clearProgramCommandDescriptions();
    programmingState.trail = [];
    programmingState.position = { x: level.start.x, y: level.start.y };
    programmingState.direction = level.start.direction;
    initializeProgrammingLevelState(level);
    setProgrammingStatus("プログラムをリセットしたよ。");
    renderProgrammingBoard();
    renderProgrammingCommandPicker();
    renderProgrammingSequence();
    renderProgrammingRunControls();
  }

  function skipProgrammingMilestoneQuestion() {
    const milestoneRun = programmingState.milestoneRun;
    if (!milestoneRun || programmingState.isRunning) {
      return;
    }

    const currentLevel = getCurrentProgrammingLevel();
    if (!currentLevel || currentLevel.number !== milestoneRun.currentLevelNumber) {
      throw new Error("Programming milestone question state is invalid.");
    }
    if (!milestoneRun.skippedLevelNumbers.includes(currentLevel.number)) {
      milestoneRun.skippedLevelNumbers.push(currentLevel.number);
    }
    if (currentLevel.number === milestoneRun.puzzleSet.puzzles.length) {
      finishProgrammingMilestoneChallenge();
      return;
    }

    const nextLevelNumber = currentLevel.number + 1;
    milestoneRun.currentLevelNumber = nextLevelNumber;
    selectProgrammingLevel(nextLevelNumber);
    setProgrammingStatus("この問題をとばしたよ。つぎの問題へ進もう。");
  }

  function updateQuizProgress() {
    const completed = quizState.questionIndex + Number(quizState.hasAnswered);
    const percentage = (completed / quizState.questionCount) * 100;

    elements.progressFill.style.width = `${percentage}%`;
    elements.progressBar.setAttribute("aria-valuenow", String(completed));
    elements.progressBar.setAttribute(
      "aria-valuetext",
      quizState.activeMilestoneId
        ? `チャレンジ、${quizState.questionCount}もん中 ${completed}もん`
        : `ステージ ${quizState.stageNumber}、${quizState.questionCount}もん中 ${completed}もん`,
    );
    elements.scoreCount.textContent = `せいかい ${quizState.score}`;
  }

  function renderQuestion() {
    const question = quizState.questions[quizState.questionIndex];
    const questionNumber = quizState.questionIndex + 1;
    const options = question.options;
    const isWordProblem = question.kind === "word";
    const isChain = question.kind === "chain";

    elements.questionCount.textContent = quizState.activeMilestoneId
      ? `${getMilestoneChallenge(quizState.activeMilestoneId).title}・もんだい ${questionNumber} / ${quizState.questionCount}`
      : `ステージ ${quizState.stageNumber}・もんだい ${questionNumber} / ${quizState.questionCount}`;
    elements.questionNumber.textContent = String(questionNumber);
    elements.progressBar.setAttribute("aria-valuemax", String(quizState.questionCount));
    elements.equation.hidden = isWordProblem;
    elements.wordProblem.hidden = !isWordProblem;
    elements.equation.classList.toggle("is-chain", isChain);

    if (isWordProblem) {
      elements.wordProblem.textContent = question.text;
    } else {
      const firstText = question.unknownPosition === "first" ? "□" : String(question.first);
      const secondText = question.unknownPosition === "second" ? "□" : String(question.second);
      const resultText = question.unknownPosition === "result" ? "?" : String(question.equationResult);
      const firstOperator = isChain ? question.firstOperator : question.operator;
      const operatorText = firstOperator === "+" ? "＋" : "−";

      elements.firstNumber.textContent = firstText;
      elements.operator.textContent = operatorText;
      elements.secondNumber.textContent = secondText;
      elements.chainOperator.hidden = !isChain;
      elements.thirdNumber.hidden = !isChain;
      elements.chainOperator.textContent = question.secondOperator === "+" ? "＋" : "−";
      if (isChain) {
        elements.thirdNumber.textContent = String(question.third);
      }
      elements.answerPart.textContent = resultText;

      if (isChain) {
        const secondOperatorText = question.secondOperator === "+" ? "たす" : "ひく";
        elements.equation.setAttribute(
          "aria-label",
          `${question.first} ${question.firstOperator === "+" ? "たす" : "ひく"} ${question.second} ${secondOperatorText} ${question.third} はいくつ？`,
        );
      } else {
        const firstSpoken = question.unknownPosition === "first" ? "しかく" : String(question.first);
        const secondSpoken = question.unknownPosition === "second" ? "しかく" : String(question.second);
        const resultSpoken = question.unknownPosition === "result" ? "しかく" : String(question.equationResult);
        elements.equation.setAttribute(
          "aria-label",
          `${firstSpoken} ${question.operator === "+" ? "たす" : "ひく"} ${secondSpoken} は ${resultSpoken}`,
        );
      }
    }

    elements.answerPrompt.textContent = question.kind === "missing"
      ? "□にはいるかずをえらんでね"
      : "こたえをえらんでね";

    elements.answerButtons.forEach((button, index) => {
      button.textContent = String(options[index]);
      button.dataset.value = String(options[index]);
      button.disabled = false;
      button.classList.remove("is-correct", "is-incorrect");
    });

    cancelCorrectFeedback();
    quizState.hasAnswered = false;
    elements.feedback.textContent = "";
    elements.feedback.classList.remove("is-correct", "is-incorrect");
    elements.nextButton.hidden = true;
    elements.nextButton.textContent = questionNumber === quizState.questionCount
      ? "ステージをクリア"
      : "つぎのもんだい";
    updateQuizProgress();
  }

  function cancelCorrectFeedback() {
    quizState.feedbackToken += 1;
    elements.correctAnimation.hidden = true;
    elements.correctAnimation.classList.remove("is-playing");
    elements.backToStagesButton.disabled = false;
    elements.restartButton.disabled = false;
  }

  function startStage(stageNumber) {
    const catalog = getUnitCatalog("math");
    const unit = catalog && catalog.units.find((item) => item.id === quizState.activeUnitId);
    if (!unit || !unit.available) {
      throw new Error(`Unknown playable math unit: ${quizState.activeUnitId}`);
    }

    const questionSet = requireMathQuestionSet(unit);
    const stage = questionSet.stages.find((item) => item.number === stageNumber);
    if (!stage) {
      return;
    }

    const unitProgress = getUnitProgress(appData.selectedProfileId, "math", unit.id);
    if (!isStageUnlocked(
      unitProgress,
      stageNumber,
      questionSet.stages,
      appData.selectedProfileId,
    )) {
      return;
    }

    cancelCorrectFeedback();
    quizState.activeMilestoneId = null;
    quizState.milestoneQuestionIds = [];
    const generated = createMathQuestionSet(unit.contentId, stageNumber);
    quizState.questions = generated.questions;
    quizState.questionCount = generated.questionCount;
    quizState.questionIndex = 0;
    quizState.score = 0;
    quizState.hasAnswered = false;
    quizState.activeProfileId = appData.selectedProfileId;
    quizState.activeUnitId = unit.id;
    quizState.stageNumber = stageNumber;
    quizState.resultRecorded = false;

    elements.quizStageName.textContent = `ステージ ${stage.number}・${stage.title}`;
    elements.backToStagesButton.textContent = "← ステージ一覧";
    showScreen(elements.quizScreen);
    renderQuestion();
    elements.answerButtons[0].focus();
  }

  function startMathMilestoneChallenge(milestoneId) {
    const challenge = getMilestoneChallenge(milestoneId);
    if (!challenge || challenge.subjectId !== "math") {
      return;
    }
    const availability = getMilestoneAvailability(appData.selectedProfileId, challenge);
    if (!availability.canAttempt) {
      return;
    }
    const previousIds = availability.progress && Array.isArray(availability.progress.lastQuestionSetIds)
      ? availability.progress.lastQuestionSetIds
      : [];
    const selected = selectMilestoneQuestions(challenge, previousIds);
    if (selected.some((question) => (
      !Number.isInteger(question.answer)
      || !Array.isArray(question.options)
      || question.options.length < 2
    ))) {
      throw new Error(`Math milestone ${challenge.id} has an invalid question.`);
    }
    const questionIds = selected.map((question) => question.id);
    recordMilestoneAttemptStart(appData.selectedProfileId, challenge, questionIds);

    cancelCorrectFeedback();
    quizState.questions = selected;
    quizState.questionCount = challenge.questionCount;
    quizState.questionIndex = 0;
    quizState.score = 0;
    quizState.hasAnswered = false;
    quizState.activeProfileId = appData.selectedProfileId;
    quizState.activeUnitId = null;
    quizState.activeMilestoneId = challenge.id;
    quizState.milestoneQuestionIds = questionIds;
    quizState.stageNumber = null;
    quizState.resultRecorded = false;
    elements.quizStageName.textContent = challenge.title;
    elements.backToStagesButton.textContent = "← 単元一覧";
    showScreen(elements.quizScreen);
    renderQuestion();
    elements.answerButtons[0].focus();
  }

  function finishMathMilestoneChallenge() {
    if (!quizState.activeMilestoneId || quizState.resultRecorded) {
      return;
    }
    const challenge = getMilestoneChallenge(quizState.activeMilestoneId);
    if (!challenge) {
      throw new Error(`Unknown math milestone: ${quizState.activeMilestoneId}`);
    }
    quizState.resultRecorded = true;
    const record = recordMilestoneAttemptResult(
      quizState.activeProfileId,
      challenge,
      quizState.milestoneQuestionIds,
      quizState.score,
    );
    showMilestoneResultScreen(challenge, quizState.score, record);
  }

  function setSoundStatus(message) {
    elements.soundStatus.textContent = message;
    elements.soundStatus.hidden = message.length === 0;
  }

  function updateSoundControl() {
    elements.settingsSoundToggle.textContent = correctSoundEnabled
      ? "効果音 ON"
      : "効果音 OFF";
    elements.settingsSoundToggle.setAttribute("aria-pressed", String(correctSoundEnabled));
    elements.settingsSoundToggle.setAttribute(
      "aria-label",
      correctSoundEnabled ? "効果音をオフにする" : "効果音をオンにする",
    );
  }

  function scheduleProgrammingImpactTone(frequency, endFrequency, type, startTime, duration, peakGain) {
    const oscillator = audioContext.createOscillator();
    const volume = audioContext.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, startTime);
    oscillator.frequency.exponentialRampToValueAtTime(endFrequency, startTime + duration);
    volume.gain.setValueAtTime(0.0001, startTime);
    volume.gain.exponentialRampToValueAtTime(peakGain, startTime + 0.012);
    volume.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
    oscillator.connect(volume);
    volume.connect(audioContext.destination);
    oscillator.start(startTime);
    oscillator.stop(startTime + duration);
  }

  function playProgrammingCollisionSound(collisionCategory) {
    if (!correctSoundEnabled || !["solid", "water"].includes(collisionCategory)) {
      return;
    }

    const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextConstructor) {
      setSoundStatus("この環境では効果音を再生できないよ。");
      return;
    }

    const playImpact = () => {
      if (!correctSoundEnabled || !audioContext || audioContext.state !== "running") {
        return;
      }

      const startTime = audioContext.currentTime;
      if (collisionCategory === "solid") {
        scheduleProgrammingImpactTone(170, 55, "triangle", startTime, 0.12, 0.12);
      } else {
        scheduleProgrammingImpactTone(720, 420, "sine", startTime, 0.12, 0.075);
        scheduleProgrammingImpactTone(340, 190, "sine", startTime + 0.045, 0.18, 0.055);
      }
    };

    try {
      if (!audioContext || audioContext.state === "closed") {
        audioContext = new AudioContextConstructor();
      }
      if (audioContext.state === "suspended") {
        audioContext.resume()
          .then(playImpact)
          .catch(() => {
            setSoundStatus("効果音を再生できませんでした。ブラウザーの音の設定を確認してね。");
          });
        return;
      }
      playImpact();
    } catch (error) {
      setSoundStatus("効果音を再生できませんでした。ブラウザーの音の設定を確認してね。");
    }
  }

  function playCorrectTone() {
    const startTime = audioContext.currentTime;
    [659.25, 880].forEach((frequency, index) => {
      const noteStart = startTime + index * 0.11;
      const oscillator = audioContext.createOscillator();
      const volume = audioContext.createGain();
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(frequency, noteStart);
      volume.gain.setValueAtTime(0.0001, noteStart);
      volume.gain.exponentialRampToValueAtTime(0.09, noteStart + 0.018);
      volume.gain.exponentialRampToValueAtTime(0.0001, noteStart + 0.18);
      oscillator.connect(volume);
      volume.connect(audioContext.destination);
      oscillator.start(noteStart);
      oscillator.stop(noteStart + 0.19);
    });
  }

  function primeCorrectSound() {
    if (!correctSoundEnabled) {
      return;
    }

    const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextConstructor) {
      setSoundStatus("この環境では効果音を再生できないよ。");
      return;
    }

    try {
      if (!audioContext) {
        audioContext = new AudioContextConstructor();
      }
      if (audioContext.state === "suspended") {
        audioContext.resume().catch(() => {
          setSoundStatus("効果音を再生できませんでした。ブラウザーの音の設定を確認してね。");
        });
      }
    } catch (error) {
      setSoundStatus("効果音を再生できませんでした。ブラウザーの音の設定を確認してね。");
    }
  }

  function playCorrectSound() {
    if (!correctSoundEnabled) {
      return Promise.resolve();
    }

    const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextConstructor) {
      setSoundStatus("この環境では効果音を再生できないよ。");
      return Promise.resolve();
    }

    try {
      if (!audioContext) {
        audioContext = new AudioContextConstructor();
      }

      if (audioContext.state === "suspended") {
        return audioContext.resume()
          .then(() => {
            if (correctSoundEnabled) {
              playCorrectTone();
              return new Promise((resolve) => window.setTimeout(resolve, 320));
            }
            return undefined;
          })
          .catch(() => {
            setSoundStatus("効果音を再生できませんでした。ブラウザーの音の設定を確認してね。");
          });
      }

      playCorrectTone();
      return new Promise((resolve) => window.setTimeout(resolve, 320));
    } catch (error) {
      setSoundStatus("効果音を再生できませんでした。ブラウザーの音の設定を確認してね。");
      return Promise.resolve();
    }
  }

  function playCorrectAnimation() {
    const animation = elements.correctAnimation;
    animation.hidden = false;
    animation.classList.remove("is-playing");
    void animation.offsetWidth;
    animation.classList.add("is-playing");

    return new Promise((resolve) => {
      let finished = false;
      let fallbackTimer;
      const finish = () => {
        if (finished) {
          return;
        }

        finished = true;
        window.clearTimeout(fallbackTimer);
        animation.removeEventListener("animationend", finish);
        resolve();
      };

      animation.addEventListener("animationend", finish, { once: true });
      fallbackTimer = window.setTimeout(finish, 900);
    });
  }

  function selectAnswer(selectedButton) {
    if (quizState.hasAnswered) {
      return;
    }

    const question = quizState.questions[quizState.questionIndex];
    const selectedAnswer = Number(selectedButton.dataset.value);
    const isCorrect = selectedAnswer === question.answer;
    quizState.hasAnswered = true;

    if (isCorrect) {
      quizState.score += 1;
    }

    elements.answerButtons.forEach((button) => {
      const answer = Number(button.dataset.value);
      button.disabled = true;

      if (answer === question.answer) {
        button.classList.add("is-correct");
      } else if (button === selectedButton) {
        button.classList.add("is-incorrect");
      }
    });

    const answerDescription = question.kind === "missing" ? `□に入る数は ${question.answer}` : `こたえは ${question.answer}`;
    elements.feedback.textContent = isCorrect
      ? `せいかい！ ${question.answer} だよ。やったね！`
      : `おしい！ ${answerDescription} だよ。つぎもやってみよう！`;
    elements.feedback.classList.add(isCorrect ? "is-correct" : "is-incorrect");
    updateQuizProgress();

    if (isCorrect) {
      elements.nextButton.hidden = true;
      elements.backToStagesButton.disabled = true;
      elements.restartButton.disabled = true;
      elements.feedback.focus();
      const feedbackToken = quizState.feedbackToken + 1;
      quizState.feedbackToken = feedbackToken;
      Promise.all([playCorrectAnimation(), playCorrectSound()]).then(() => {
        if (quizState.feedbackToken !== feedbackToken || !quizState.hasAnswered) {
          return;
        }

        elements.correctAnimation.hidden = true;
        elements.correctAnimation.classList.remove("is-playing");
        elements.backToStagesButton.disabled = false;
        elements.restartButton.disabled = false;
        advanceQuestion();
      });
    } else {
      elements.correctAnimation.hidden = true;
      elements.correctAnimation.classList.remove("is-playing");
      elements.nextButton.hidden = false;
      elements.nextButton.focus();
    }
  }

  function recordStageResult() {
    if (quizState.resultRecorded) {
      return;
    }

    quizState.resultRecorded = true;
    const nextData = copyAppData();
    if (!isRecord(nextData.progress[quizState.activeProfileId])) {
      nextData.progress[quizState.activeProfileId] = {};
    }
    if (!isRecord(nextData.progress[quizState.activeProfileId].math)) {
      nextData.progress[quizState.activeProfileId].math = {};
    }

    const previousProgress = getUnitProgress(
      quizState.activeProfileId,
      "math",
      quizState.activeUnitId,
    );
    const previousStage = getStageProgress(previousProgress, quizState.stageNumber);
    const stageRecords = previousProgress && isRecord(previousProgress.stages)
      ? { ...previousProgress.stages }
      : {};

    if (
      previousProgress
      && !isRecord(previousProgress.stages)
      && previousProgress.attempts > 0
    ) {
      stageRecords["1"] = {
        completed: true,
        attempts: previousProgress.attempts,
        bestScore: previousProgress.bestScore,
        latestScore: previousProgress.latestScore,
        lastPlayedAt: previousProgress.lastPlayedAt || null,
      };
    }

    const previousAttempts = previousStage ? previousStage.attempts : 0;
    const previousBestScore = previousStage ? previousStage.bestScore : 0;
    const lastPlayedAt = new Date().toISOString();
    stageRecords[String(quizState.stageNumber)] = {
      completed: true,
      attempts: previousAttempts + 1,
      bestScore: Math.max(previousBestScore, quizState.score),
      latestScore: quizState.score,
      lastPlayedAt,
    };

    const previousTotalAttempts = previousProgress ? previousProgress.attempts : 0;
    const previousUnitBestScore = previousProgress ? previousProgress.bestScore : 0;
    nextData.progress[quizState.activeProfileId].math[quizState.activeUnitId] = {
      attempts: previousTotalAttempts + 1,
      bestScore: Math.max(previousUnitBestScore, quizState.score),
      latestScore: quizState.score,
      lastPlayedAt,
      stages: stageRecords,
    };

    persistAppData(nextData);
  }

  function finishStage() {
    if (quizState.activeMilestoneId) {
      finishMathMilestoneChallenge();
      return;
    }

    recordStageResult();
    const catalog = getUnitCatalog("math");
    const unit = catalog && catalog.units.find((item) => item.id === quizState.activeUnitId);
    if (!unit) {
      throw new Error(`Unknown math unit result: ${quizState.activeUnitId}`);
    }

    const questionSet = requireMathQuestionSet(unit);
    const unitProgress = getUnitProgress(
      quizState.activeProfileId,
      "math",
      quizState.activeUnitId,
    );
    const unitComplete = isMathUnitComplete(unit, unitProgress);
    const stage = questionSet.stages.find((item) => item.number === quizState.stageNumber);

    elements.resultTitle.textContent = unitComplete
      ? `${questionSet.stages.length}つのステージ、ぜんぶクリア！`
      : `ステージ ${quizState.stageNumber} クリア！`;
    elements.resultStageName.textContent = stage.title;
    elements.resultScore.textContent = String(quizState.score);
    elements.resultTotalQuestions.textContent = String(quizState.questionCount);
    elements.resultScoreDisplay.setAttribute(
      "aria-label",
      `${quizState.questionCount}もんのせいかい数`,
    );
    elements.resultUnitBadge.hidden = !unitComplete;
    elements.resultMessage.textContent = unitComplete
      ? "すべてのステージをクリア！単元に★がついたよ。"
      : "さいごまでできたね。つぎのステージがひらいたよ。";
    renderUnitResultNextAction({
      profileId: quizState.activeProfileId,
      subjectId: "math",
      unitId: unit.id,
      unitComplete,
      container: elements.mathResultActions,
      nextButton: elements.mathNextItemButton,
      returnButton: elements.returnToUnitListButton,
      guidance: elements.mathNextItemGuidance,
    });

    showScreen(elements.resultScreen);
    elements.resultTitle.focus();
    window.scrollTo(0, 0);
  }

  function advanceQuestion() {
    if (!quizState.hasAnswered) {
      return;
    }

    if (quizState.questionIndex === quizState.questionCount - 1) {
      finishStage();
      return;
    }

    quizState.questionIndex += 1;
    renderQuestion();
    elements.answerButtons[0].focus();
  }

  function createProfileId() {
    let id;
    do {
      id = `profile-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
    } while (appData.profiles.some((profile) => profile.id === id));
    return id;
  }

  function handleProfileSubmit(event) {
    event.preventDefault();
    const name = elements.profileName.value.trim();

    if (name.length === 0) {
      elements.profileFormMessage.textContent = "なまえを入力してね。";
      elements.profileName.focus();
      return;
    }

    if (appData.profiles.some((profile) => profile.name === name)) {
      elements.profileFormMessage.textContent = "おなじなまえがあるよ。ちがうなまえにしてね。";
      elements.profileName.focus();
      return;
    }

    const profile = {
      id: createProfileId(),
      name,
      soundEnabled: true,
      avatarStyle: "profile-avatar-neutral",
      isDebug: false,
    };
    const nextData = copyAppData();
    nextData.profiles.push(profile);
    nextData.selectedProfileId = profile.id;
    nextData.progress[profile.id] = {};
    persistAppData(nextData);

    elements.profileForm.reset();
    elements.profileForm.hidden = true;
    elements.profileFormMessage.textContent = "";
    renderDashboard();
    elements.profileSelect.focus();
  }

  function restartCurrentStage() {
    if (quizState.activeMilestoneId) {
      startMathMilestoneChallenge(quizState.activeMilestoneId);
    } else if (quizState.stageNumber !== null) {
      startStage(quizState.stageNumber);
    }
  }

  function initialize() {
    const loaded = userStore.read();
    appData = loaded.data;

    if (loaded.warning) {
      setStorageNotice(loaded.warning);
    }
    if (loaded.needsInitialSave) {
      persistAppData(appData);
    }

    updateSoundControl();
    renderDashboard();
    showScreen(elements.dashboardScreen);
    if (appData.profiles.length === 0) {
      elements.profileName.focus();
    }
  }

  elements.profileSelect.addEventListener("change", () => {
    const nextData = copyAppData();
    nextData.selectedProfileId = elements.profileSelect.value;
    persistAppData(nextData);
    renderDashboard();
  });

  elements.showProfileFormButton.addEventListener("click", () => {
    elements.profileForm.hidden = false;
    elements.profileFormMessage.textContent = "";
    elements.profileName.focus();
  });

  elements.cancelProfileFormButton.addEventListener("click", () => {
    elements.profileForm.reset();
    elements.profileFormMessage.textContent = "";
    elements.profileForm.hidden = true;
    elements.showProfileFormButton.focus();
  });

  elements.profileForm.addEventListener("submit", handleProfileSubmit);
  elements.openSettingsButton.addEventListener("click", openSettingsScreen);
  elements.backToDashboardFromSettingsButton.addEventListener("click", () => {
    openDashboard();
  });

  elements.subjectGrid.addEventListener("click", (event) => {
    const card = event.target.closest("[data-subject-id]");
    if (card) {
      openUnitScreen(card.dataset.subjectId);
    }
  });

  elements.mathUnitList.addEventListener("click", (event) => {
    const milestoneCard = event.target.closest("[data-milestone-id]");
    if (milestoneCard && !milestoneCard.disabled) {
      startMathMilestoneChallenge(milestoneCard.dataset.milestoneId);
      return;
    }

    const card = event.target.closest("[data-unit-id]");
    if (!card || card.disabled) {
      return;
    }

    const catalog = getUnitCatalog(activeSubjectId);
    const unit = catalog && catalog.units.find((item) => item.id === card.dataset.unitId);
    if (unit && unit.available && isSubjectUnitUnlocked(appData.selectedProfileId, "math", unit)
      && unit.activityType === "staged-math") {
      openStageScreen(unit.id);
    }
  });

  elements.programmingUnitList.addEventListener("click", (event) => {
    const milestoneCard = event.target.closest("[data-milestone-id]");
    if (milestoneCard && !milestoneCard.disabled) {
      startProgrammingMilestoneChallenge(milestoneCard.dataset.milestoneId);
      return;
    }

    const card = event.target.closest("[data-unit-id]");
    if (!card || card.disabled) {
      return;
    }

    const catalog = getUnitCatalog(activeSubjectId);
    const unit = catalog && catalog.units.find((item) => item.id === card.dataset.unitId);
    if (unit && unit.available && isSubjectUnitUnlocked(appData.selectedProfileId, "programming", unit)
      && unit.activityType === "function-block") {
      openProgrammingScreen(unit.id);
    }
  });

  elements.japaneseUnitList.addEventListener("click", (event) => {
    const card = event.target.closest("[data-unit-id]");
    if (!card || card.disabled) {
      return;
    }

    const catalog = getUnitCatalog("japanese");
    const unit = catalog && catalog.units.find((item) => item.id === card.dataset.unitId);
    if (
      unit
      && unit.available
      && unit.activityType === "japanese-learning"
      && isSubjectUnitUnlocked(appData.selectedProfileId, "japanese", unit)
    ) {
      openJapaneseUnit(unit.id);
    }
  });

  elements.japaneseBackToUnitsButton.addEventListener("click", () => {
    openUnitScreen("japanese");
  });
  elements.japaneseSubmitButton.addEventListener("click", submitJapaneseAnswer);
  elements.japaneseNextButton.addEventListener("click", advanceJapaneseQuestion);
  elements.japaneseHintToggle.addEventListener("click", () => {
    japaneseState.hintExpanded = !japaneseState.hintExpanded;
    elements.japaneseHintToggle.setAttribute(
      "aria-expanded",
      String(japaneseState.hintExpanded),
    );
    elements.japaneseHintPanel.hidden = !japaneseState.hintExpanded;
  });
  elements.japaneseGoToMaterialButton.addEventListener("click", () => {
    scrollJapaneseRegionTo(elements.japaneseMaterialTitle);
    elements.japaneseMaterialTitle.focus();
  });
  elements.japaneseGoToQuestionButton.addEventListener("click", () => {
    scrollJapaneseRegionTo(elements.japaneseQuestionTitle);
    elements.japaneseQuestionTitle.focus();
  });
  elements.japaneseResponseParts.addEventListener("click", (event) => {
    const reorderSelectButton = event.target.closest("[data-japanese-reorder-select]");
    if (reorderSelectButton) {
      chooseJapaneseReorderItem(
        reorderSelectButton.dataset.japaneseReorderPart,
        reorderSelectButton.dataset.japaneseReorderItem,
      );
      return;
    }
    const reorderReturnButton = event.target.closest("[data-japanese-reorder-return]");
    if (reorderReturnButton) {
      returnJapaneseReorderItem(
        reorderReturnButton.dataset.japaneseReorderPart,
        reorderReturnButton.dataset.japaneseReorderItem,
      );
      return;
    }
    const choiceButton = event.target.closest("[data-japanese-option-id]");
    if (choiceButton) {
      chooseJapaneseOption(
        choiceButton.dataset.japaneseResponsePart,
        choiceButton.dataset.japaneseOptionId,
      );
      return;
    }
    handleJapaneseReorder(event);
  });
  elements.japaneseResponseParts.addEventListener("pointerdown", handleJapaneseReorderPointerDown);
  elements.japaneseResponseParts.addEventListener("pointermove", handleJapaneseReorderPointerMove);
  elements.japaneseResponseParts.addEventListener("pointerup", handleJapaneseReorderPointerUp);
  elements.japaneseResponseParts.addEventListener("pointercancel", (event) => {
    cancelJapaneseReorderDrag(event, true);
  });
  elements.japaneseResponseParts.addEventListener("lostpointercapture", (event) => {
    cancelJapaneseReorderDrag(event, true);
  });
  elements.japaneseResponseParts.addEventListener("input", handleJapaneseFillInput);
  elements.japaneseMaterialContent.addEventListener("click", handleJapaneseEvidenceTarget);
  elements.japaneseResultReturnButton.addEventListener("click", () => {
    openUnitScreen("japanese");
  });
  elements.japaneseNextItemButton.addEventListener("click", () => {
    if (japaneseState.unitId) {
      navigateToNextSubjectItem("japanese", japaneseState.unitId);
    }
  });

  elements.programmingLevelNav.addEventListener("click", (event) => {
    const button = event.target.closest("[data-programming-level]");
    if (button && !button.disabled) {
      selectProgrammingLevel(Number(button.dataset.programmingLevel));
    }
  });

  elements.programmingBlockPicker.addEventListener("pointerdown", (event) => {
    const button = event.target.closest("[data-program-command]");
    if (!button) {
      return;
    }
    beginProgramPointerDrag(event, {
      kind: "palette",
      commandId: button.dataset.programCommand,
      sourceElement: button,
      captureElement: button,
    });
  });

  elements.customBlockPicker.addEventListener("pointerdown", (event) => {
    const button = event.target.closest("[data-custom-block-command]");
    if (!button) {
      return;
    }
    beginProgramPointerDrag(event, {
      kind: "custom-palette",
      commandId: button.dataset.customBlockCommand,
      sourceElement: button,
      captureElement: button,
    });
  });

  elements.programmingSequence.addEventListener("pointerdown", (event) => {
    const handle = event.target.closest("[data-program-drag-handle]");
    if (!handle) {
      return;
    }
    const step = handle.closest("[data-program-entry-path]");
    if (!step) {
      return;
    }
    beginProgramPointerDrag(event, {
      kind: "program",
      entryPath: handle.dataset.programDragHandle,
      sourceElement: step,
      captureElement: handle,
    });
  });

  elements.programmingSequence.addEventListener(
    "pointerdown",
    handleProgramOverlapPointerDown,
    { capture: true },
  );

  elements.customBlockSequence.addEventListener("pointerdown", (event) => {
    const handle = event.target.closest("[data-custom-block-drag-handle]");
    if (!handle) {
      return;
    }
    const step = handle.closest("[data-custom-block-entry-index]");
    if (!step) {
      return;
    }
    beginProgramPointerDrag(event, {
      kind: "custom-program",
      entryIndex: Number(handle.dataset.customBlockDragHandle),
      sourceElement: step,
      captureElement: handle,
    });
  });

  document.addEventListener("pointermove", handleProgramPointerMove, { passive: false });
  document.addEventListener("pointerup", handleProgramPointerEnd);
  document.addEventListener("pointercancel", () => {
    if (programmingState.programPointerDrag) {
      clearProgramPointerDrag();
    }
  });

  elements.programmingBlockPicker.addEventListener("click", (event) => {
    if (consumeSuppressedProgramClick()) {
      event.preventDefault();
      return;
    }

    const inspectButton = event.target.closest("[data-inspect-function-block]");
    if (inspectButton && !programmingState.isRunning) {
      openFunctionBlockInspector(inspectButton.dataset.inspectFunctionBlock, inspectButton);
      return;
    }

    const button = event.target.closest("[data-program-command]");
    if (!button || programmingState.isRunning) {
      return;
    }
    insertPaletteProgramCommand(
      button,
      programmingState.activeProgramPath,
      programmingState.activeProgramInsertionIndex,
    );
  });

  elements.customBlockPicker.addEventListener("click", (event) => {
    if (consumeSuppressedProgramClick()) {
      event.preventDefault();
      return;
    }
    const button = event.target.closest("[data-custom-block-command]");
    if (button) {
      addCustomBlockCommand(button.dataset.customBlockCommand);
    }
  });

  elements.customBlockInsertionPoint.addEventListener("change", () => {
    const value = elements.customBlockInsertionPoint.value;
    programmingState.customBlockInsertionIndex = value === "append" ? null : Number(value);
    if (
      Number.isInteger(programmingState.customBlockInsertionIndex)
      && programmingState.customBlockInsertionIndex >= 0
    ) {
      elements.customBlockStatus.textContent = `動きを${programmingState.customBlockInsertionIndex + 1}ばんめの前に入れるよ。`;
    } else {
      programmingState.customBlockInsertionIndex = null;
      elements.customBlockStatus.textContent = "動きをいちばん後ろに入れるよ。";
    }
  });

  elements.customBlockSequence.addEventListener("click", (event) => {
    const moveButton = event.target.closest("[data-move-custom-block-entry]");
    if (moveButton && !programmingState.isRunning) {
      const sourceIndex = Number(moveButton.dataset.moveCustomBlockEntry);
      const targetIndex = sourceIndex + Number(moveButton.dataset.moveDirection);
      if (
        !Number.isInteger(sourceIndex)
        || !Number.isInteger(targetIndex)
        || targetIndex < 0
        || targetIndex >= programmingState.customBlockDraft.length
      ) {
        return;
      }

      [
        programmingState.customBlockDraft[sourceIndex],
        programmingState.customBlockDraft[targetIndex],
      ] = [
        programmingState.customBlockDraft[targetIndex],
        programmingState.customBlockDraft[sourceIndex],
      ];
      programmingState.customBlockInsertionIndex = targetIndex + 1 < programmingState.customBlockDraft.length
        ? targetIndex + 1
        : null;
      renderCustomBlockEditor(getCurrentProgrammingPuzzleSet());
      const movedStep = elements.customBlockSequence.querySelector(
        `[data-custom-block-entry-index="${targetIndex}"]`,
      );
      const focusTarget = movedStep && movedStep.querySelector("[data-remove-custom-block-index]");
      if (focusTarget) {
        focusTarget.focus();
      }
      elements.customBlockStatus.textContent = "Function Blockの動きのじゅんばんをかえたよ。";
      return;
    }

    const removeButton = event.target.closest("[data-remove-custom-block-index]");
    if (!removeButton || programmingState.isRunning) {
      return;
    }

    const removedIndex = Number(removeButton.dataset.removeCustomBlockIndex);
    programmingState.customBlockDraft.splice(removedIndex, 1);
    if (
      Number.isInteger(programmingState.customBlockInsertionIndex)
      && removedIndex < programmingState.customBlockInsertionIndex
    ) {
      programmingState.customBlockInsertionIndex -= 1;
    }
    renderCustomBlockEditor(getCurrentProgrammingPuzzleSet());
  });

  elements.saveCustomBlockButton.addEventListener("click", saveCustomBlock);
  elements.clearCustomBlockButton.addEventListener("click", clearCustomBlockDraft);

  elements.programmingSequenceScopeUpButton.addEventListener("click", () => {
    if (programmingState.isRunning || programmingState.activeProgramPath.length === 0) {
      return;
    }

    programmingState.activeProgramPath.pop();
    programmingState.activeProgramInsertionIndex = null;
    clearProgramCommandDescriptions();
    setProgrammingStatus(programmingState.activeProgramPath.length === 0
      ? "プログラム全体に戻ったよ。"
      : `${getProgramScopeLabel(programmingState.activeProgramPath)}へ戻ったよ。`);
    renderProgrammingCommandPicker();
    renderProgrammingSequence();
  });

  elements.programmingSequenceBreadcrumbs.addEventListener("click", (event) => {
    const button = event.target.closest("[data-program-breadcrumb-path]");
    if (!button || programmingState.isRunning) {
      return;
    }

    const path = decodeProgramScopePath(button.dataset.programBreadcrumbPath);
    if (!getProgramSequenceAtPath(path)) {
      throw new Error("Unknown programming breadcrumb scope.");
    }
    if (path.length > 0) {
      const parentPath = path.slice(0, -1);
      const parentSequence = getProgramSequenceAtPath(parentPath);
      const scopeNode = getProgramScopeNodeAtPath(path);
      const parentIndex = parentSequence.findIndex((commandReference) => (
        isProgramScopeNode(commandReference)
        && commandReference.nodeId === scopeNode?.nodeId
      ));
      if (parentIndex < 0) {
        throw new Error("Unknown program container in breadcrumb path.");
      }
      bringProgramEntryAndAncestorsToFront(encodeProgramEntryPath(parentPath, parentIndex));
    }
    programmingState.activeProgramPath = path;
    programmingState.activeProgramInsertionIndex = null;
    clearProgramCommandDescriptions();
    setProgrammingStatus(path.length === 0
      ? "プログラム全体に戻ったよ。"
      : `${getProgramScopeLabel(path)}をひらいたよ。`);
    renderProgrammingCommandPicker();
    renderProgrammingSequence();
    const activeCrumb = Array.from(
      elements.programmingSequenceBreadcrumbs.querySelectorAll("[data-program-breadcrumb-path]"),
    ).find((crumb) => crumb.dataset.programBreadcrumbPath === JSON.stringify(path));
    if (activeCrumb) {
      activeCrumb.focus();
    } else {
      elements.programmingInsertionPoint.focus();
    }
  });

  elements.programmingInsertionPoint.addEventListener("change", () => {
    const value = elements.programmingInsertionPoint.value;
    programmingState.activeProgramInsertionIndex = value === "append" ? null : Number(value);
    if (
      Number.isInteger(programmingState.activeProgramInsertionIndex)
      && programmingState.activeProgramInsertionIndex >= 0
    ) {
      const position = formatProgramSequenceNumber(
        programmingState.activeProgramPath,
        programmingState.activeProgramInsertionIndex,
      );
      setProgrammingStatus(`ブロックを${position}ばんめの前に入れるよ。`);
    } else {
      programmingState.activeProgramInsertionIndex = null;
      setProgrammingStatus("ブロックをいちばん後ろに入れるよ。");
    }
    renderProgrammingSequenceScope();
    elements.programmingInsertionPoint.focus();
  });

  elements.programmingSequence.addEventListener("change", (event) => {
    const level = getCurrentProgrammingLevel();
    const puzzleSet = getCurrentProgrammingPuzzleSet();
    const conditionalSelect = event.target.closest("[data-conditional-condition-node-id]");
    const repeatUntilSelect = event.target.closest("[data-repeat-until-condition-node-id]");
    if ((conditionalSelect || repeatUntilSelect) && !programmingState.isRunning) {
      const select = conditionalSelect || repeatUntilSelect;
      const node = findProgramScopeNode(
        conditionalSelect
          ? conditionalSelect.dataset.conditionalConditionNodeId
          : repeatUntilSelect.dataset.repeatUntilConditionNodeId,
      );
      const expectedType = conditionalSelect ? "conditional" : "repeatUntil";
      if (!node || node.programNodeType !== expectedType) {
        throw new Error("Unknown condition editor node.");
      }
      const option = getProgrammingConditionOption(level, select.value);
      if (!option) {
        throw new Error(`Unknown programming condition option: ${select.value}`);
      }
      node.conditionId = option.id;
      node.condition = option.condition;
      node.conditionLabel = option.label;
      renderProgrammingSequence();
      const updatedSelect = elements.programmingSequence.querySelector(
        conditionalSelect
          ? `[data-conditional-condition-node-id="${node.nodeId}"]`
          : `[data-repeat-until-condition-node-id="${node.nodeId}"]`,
      );
      updatedSelect?.focus();
      setProgrammingStatus(`条件を「${option.label}」にしたよ。`);
      return;
    }

    const countSelect = event.target.closest("[data-repeat-node-id]");
    if (!countSelect || programmingState.isRunning) {
      return;
    }

    const repeatNode = findProgramRepeatNode(countSelect.dataset.repeatNodeId);
    const count = Number(countSelect.value);
    const repeatRange = getProgrammingRepeatCountRange(getCurrentProgrammingLevel());
    if (
      !repeatNode
      || !Number.isInteger(count)
      || count < repeatRange.min
      || count > repeatRange.max
    ) {
      throw new Error("Invalid repeat count selection.");
    }

    const repeatStep = countSelect.closest("[data-program-entry-path]");
    if (
      repeatStep
      && programmingState.pointerFrontmostProgramEntryPath !== repeatStep.dataset.programEntryPath
    ) {
      bringProgramEntryAndAncestorsToFront(repeatStep.dataset.programEntryPath);
    }
    clearProgrammingBlockLimitFeedback();
    repeatNode.count = count;
    clearProgramCommandDescriptions();
    renderProgrammingSequence();
    const matchingSelect = Array.from(
      elements.programmingSequence.querySelectorAll("[data-repeat-node-id]"),
    ).find((select) => select.dataset.repeatNodeId === repeatNode.nodeId);
    if (matchingSelect) {
      matchingSelect.focus();
    }
    setProgrammingStatus(`くり返す回数を${count}回にしたよ。`);
  });

  elements.programmingSequence.addEventListener("click", (event) => {
    if (consumeSuppressedProgramClick()) {
      event.preventDefault();
      return;
    }

    const frontButton = event.target.closest("[data-program-drag-handle]");
    if (frontButton && !programmingState.isRunning) {
      if (bringProgramEntryAndAncestorsToFront(frontButton.dataset.programDragHandle)) {
        setProgrammingStatus("ブロックを手前にしたよ。");
      }
      return;
    }

    const bodyTile = event.target.closest(
      ".program-repeat-step[data-program-container-node-id]",
    );
    if (
      bodyTile
      && !bodyTile.classList.contains("program-conditional-step")
      && !event.target.closest("button, select, input")
    ) {
      bodyTile.querySelector("[data-select-program-scope]")?.click();
      return;
    }

    const scopeButton = event.target.closest("[data-select-program-scope]");
    if (scopeButton && !programmingState.isRunning) {
      const path = decodeProgramScopePath(scopeButton.dataset.selectProgramScope);
      if (!getProgramSequenceAtPath(path)) {
        throw new Error("Unknown programming repeat scope.");
      }
      const repeatStep = scopeButton.closest("[data-program-entry-path]");
      if (
        repeatStep
        && programmingState.pointerFrontmostProgramEntryPath !== repeatStep.dataset.programEntryPath
      ) {
        bringProgramEntryAndAncestorsToFront(repeatStep.dataset.programEntryPath);
      }
      programmingState.activeProgramPath = path;
      programmingState.activeProgramInsertionIndex = null;
      clearProgramCommandDescriptions();
      if (scopeButton.dataset.programCommandLabel) {
        programmingState.expandedProgramCommandLabel = scopeButton.dataset.programCommandLabel;
      }
      setProgrammingStatus(`${getProgramScopeLabel(path)}を追加先にしたよ。`);
      renderProgrammingCommandPicker();
      renderProgrammingSequence();
      const matchingButton = Array.from(
        elements.programmingSequence.querySelectorAll("[data-select-program-scope]"),
      ).find((button) => button.dataset.selectProgramScope === JSON.stringify(path));
      if (matchingButton) {
        matchingButton.focus();
      }
      return;
    }

    const inspectButton = event.target.closest("[data-inspect-function-block]");
    if (inspectButton && !programmingState.isRunning) {
      openFunctionBlockInspector(inspectButton.dataset.inspectFunctionBlock, inspectButton);
      return;
    }

    const commandButton = event.target.closest("[data-program-command-description]");
    if (commandButton) {
      const label = commandButton.dataset.programCommandLabel;
      programmingState.expandedProgramCommandLabel = programmingState.expandedProgramCommandLabel === label
        ? null
        : label;
      renderProgramSequenceDescription();
      return;
    }

    const moveButton = event.target.closest("[data-move-program-entry]");
    if (moveButton && !programmingState.isRunning) {
      const { arrayPath, index } = decodeProgramEntryPath(moveButton.dataset.moveProgramEntry);
      const sequence = getProgramSequenceAtPath(arrayPath);
      const destinationIndex = index + Number(moveButton.dataset.moveDirection);
      if (
        !sequence
        || !Number.isInteger(destinationIndex)
        || destinationIndex < 0
        || destinationIndex >= sequence.length
      ) {
        return;
      }

      clearProgrammingBlockLimitFeedback();
      programmingState.pointerFrontmostProgramEntryPath = null;
      programmingState.promotedProgramEntryPath = encodeProgramEntryPath(arrayPath, destinationIndex);
      [sequence[index], sequence[destinationIndex]] = [sequence[destinationIndex], sequence[index]];
      programmingState.activeProgramPath = arrayPath.slice();
      programmingState.activeProgramInsertionIndex = destinationIndex + 1 < sequence.length
        ? destinationIndex + 1
        : null;
      clearProgramCommandDescriptions();
      renderProgrammingCommandPicker();
      renderProgrammingSequence();
      const movedPath = encodeProgramEntryPath(arrayPath, destinationIndex);
      const movedStep = Array.from(
        elements.programmingSequence.querySelectorAll("[data-program-entry-path]"),
      ).find((step) => step.dataset.programEntryPath === movedPath);
      const focusTarget = movedStep
        ? movedStep.querySelector("button:not(:disabled), select:not(:disabled)")
        : null;
      if (focusTarget) {
        focusTarget.focus();
      }
      setProgrammingStatus("ブロックのじゅんばんをかえたよ。");
      return;
    }

    const removeButton = event.target.closest("[data-remove-program-entry]");
    if (!removeButton || programmingState.isRunning) {
      return;
    }

    const { arrayPath, index } = decodeProgramEntryPath(removeButton.dataset.removeProgramEntry);
    const sequence = getProgramSequenceAtPath(arrayPath);
    if (!sequence || index >= sequence.length) {
      return;
    }
    clearProgrammingBlockLimitFeedback();
    programmingState.pointerFrontmostProgramEntryPath = null;
    programmingState.promotedProgramEntryPath = null;
    const activeSequence = getProgramSequenceAtPath();
    const activeInsertionIndex = programmingState.activeProgramInsertionIndex;
    sequence.splice(index, 1);
    if (activeSequence === sequence && Number.isInteger(activeInsertionIndex) && index < activeInsertionIndex) {
      programmingState.activeProgramInsertionIndex = activeInsertionIndex - 1;
    }
    normalizeActiveProgramPath();
    clearProgramCommandDescriptions();
    setProgrammingStatus("ブロックをけしたよ。");
    renderProgrammingCommandPicker();
    renderProgrammingSequence();
    renderProgrammingRunControls();
  });

  elements.programmingSequence.addEventListener("pointerover", (event) => {
    const button = event.target.closest("[data-program-command-label]");
    if (button) {
      programmingState.hoveredProgramCommandLabel = button.dataset.programCommandLabel;
      renderProgramSequenceDescription();
    }
  });

  elements.programmingSequence.addEventListener("pointerout", (event) => {
    const button = event.target.closest("[data-program-command-label]");
    if (!button || button.contains(event.relatedTarget)) {
      return;
    }
    programmingState.hoveredProgramCommandLabel = null;
    renderProgramSequenceDescription();
  });

  elements.programmingSequence.addEventListener("focusin", (event) => {
    const step = event.target.closest("[data-program-entry-path]");
    if (step) {
      if (programmingState.pointerFrontmostProgramEntryPath !== step.dataset.programEntryPath) {
        programmingState.pointerFrontmostProgramEntryPath = null;
        bringProgramEntryAndAncestorsToFront(step.dataset.programEntryPath);
      }
    }

    const button = event.target.closest("[data-program-command-label]");
    if (button) {
      programmingState.focusedProgramCommandLabel = button.dataset.programCommandLabel;
      renderProgramSequenceDescription();
    }
  });

  elements.programmingSequence.addEventListener("focusout", (event) => {
    const step = event.target.closest("[data-program-entry-path]");
    if (step && programmingState.pointerFrontmostProgramEntryPath === step.dataset.programEntryPath) {
      if (event.relatedTarget) {
        const nextStep = event.relatedTarget.closest("[data-program-entry-path]");
        if (nextStep?.dataset.programEntryPath !== step.dataset.programEntryPath) {
          programmingState.pointerFrontmostProgramEntryPath = null;
        }
      } else {
        const entryPath = step.dataset.programEntryPath;
        window.setTimeout(() => {
          const activeStep = document.activeElement?.closest?.("[data-program-entry-path]");
          if (
            programmingState.pointerFrontmostProgramEntryPath === entryPath
            && activeStep?.dataset.programEntryPath !== entryPath
          ) {
            programmingState.pointerFrontmostProgramEntryPath = null;
          }
        }, 0);
      }
    }

    const button = event.target.closest("[data-program-command-label]");
    if (button) {
      programmingState.focusedProgramCommandLabel = null;
      renderProgramSequenceDescription();
    }
  });

  elements.functionBlockInspectorCloseButton.addEventListener("click", closeFunctionBlockInspector);
  elements.functionBlockInspector.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeFunctionBlockInspector();
    }
  });

  elements.programmingRunButton.addEventListener("click", runProgrammingProgram);
  elements.programmingGuidanceToggle.addEventListener("click", () => {
    setProgrammingGuidanceHintExpanded(!programmingState.guidanceHintExpanded);
  });
  elements.programmingResetButton.addEventListener("click", resetProgrammingProgram);
  elements.programmingSkipQuestionButton.addEventListener("click", skipProgrammingMilestoneQuestion);
  elements.programmingConceptIntroButton.addEventListener("click", () => {
    if (!programmingState.conceptIntroId || programmingState.isRunning) {
      return;
    }
    openConceptIntroScreen(
      programmingState.conceptIntroId,
      elements.programmingScreen,
      elements.programmingScreen,
      false,
    );
  });
  elements.conceptIntroBackButton.addEventListener("click", () => {
    closeConceptIntro(false);
  });
  elements.conceptIntroStartButton.addEventListener("click", () => {
    closeConceptIntro(true);
  });
  elements.programmingResultReturnButton.addEventListener("click", () => {
    openUnitScreen("programming");
  });
  elements.programmingNextItemButton.addEventListener("click", () => {
    if (programmingState.activeUnitId) {
      navigateToNextSubjectItem("programming", programmingState.activeUnitId);
    }
  });
  elements.mathNextItemButton.addEventListener("click", () => {
    if (quizState.activeUnitId) {
      navigateToNextSubjectItem("math", quizState.activeUnitId);
    }
  });
  elements.milestoneResultReturnButton.addEventListener("click", () => {
    if (!milestoneResultSubjectId) {
      return;
    }
    programmingState.activeMilestoneId = null;
    programmingState.milestoneRun = null;
    quizState.activeMilestoneId = null;
    quizState.milestoneQuestionIds = [];
    openUnitScreen(milestoneResultSubjectId);
  });

  elements.stageGrid.addEventListener("click", (event) => {
    const card = event.target.closest("[data-stage-number]");
    if (!card || card.disabled) {
      return;
    }

    startStage(Number(card.dataset.stageNumber));
  });

  elements.backToDashboardButton.addEventListener("click", () => {
    openDashboard(activeSubjectId);
  });
  elements.backToProgrammingUnitsButton.addEventListener("click", () => {
    if (!programmingState.isRunning) {
      openUnitScreen("programming");
    }
  });
  elements.backToMathUnitsButton.addEventListener("click", () => {
    openUnitScreen("math");
  });
  elements.backToStagesButton.addEventListener("click", () => {
    cancelCorrectFeedback();
    if (quizState.activeMilestoneId) {
      quizState.activeMilestoneId = null;
      quizState.milestoneQuestionIds = [];
      openUnitScreen("math");
      return;
    }
    openStageScreen(quizState.activeUnitId);
  });
  elements.restartButton.addEventListener("click", restartCurrentStage);
  elements.nextButton.addEventListener("click", advanceQuestion);
  elements.returnToUnitListButton.addEventListener("click", () => {
    openUnitScreen("math");
  });
  elements.settingsSoundToggle.addEventListener("click", () => {
    const nextData = copyAppData();
    const profile = nextData.profiles.find((item) => item.id === nextData.selectedProfileId);
    correctSoundEnabled = !getProfileSoundEnabled(profile);
    profile.soundEnabled = correctSoundEnabled;
    persistAppData(nextData);
    updateSoundControl();
    setSoundStatus(correctSoundEnabled ? "効果音をオンにしたよ。" : "効果音をオフにしたよ。");
  });
  elements.answerButtons.forEach((button) => {
    button.addEventListener("click", () => selectAnswer(button));
  });

  initialize();
})();
