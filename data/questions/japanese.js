import expositoryMainPoints from "./japanese/unit-12-expository-main-points.js";
import firstKanji from "./japanese/unit-04-first-kanji.js";
import hiraganaWords from "./japanese/unit-01-hiragana-words.js";
import kanjiInContext from "./japanese/unit-09-kanji-context.js";
import katakanaWords from "./japanese/unit-03-katakana-words.js";
import particles from "./japanese/unit-08-particles.js";
import sentenceBasics from "./japanese/unit-06-sentence-basics.js";
import shortStories from "./japanese/unit-07-short-stories.js";
import smallKana from "./japanese/unit-02-small-kana.js";
import storyOrderFeelings from "./japanese/unit-11-story-order-feelings.js";
import wordGroups from "./japanese/unit-05-word-groups.js";
import connectors from "./japanese/unit-10-connectors.js";

const questionSets = [
  hiraganaWords,
  smallKana,
  katakanaWords,
  firstKanji,
  wordGroups,
  sentenceBasics,
  shortStories,
  particles,
  kanjiInContext,
  connectors,
  storyOrderFeelings,
  expositoryMainPoints,
];

export const JAPANESE_QUESTION_SETS = Object.freeze(
  questionSets.reduce((registry, questionSet) => {
    if (registry[questionSet.id]) {
      throw new Error(`Duplicate Japanese content ID: ${questionSet.id}`);
    }

    registry[questionSet.id] = questionSet;
    return registry;
  }, Object.create(null)),
);

export function getJapaneseQuestionSet(contentId) {
  return JAPANESE_QUESTION_SETS[contentId] || null;
}

export function getJapaneseQuestionCount(contentId) {
  const questionSet = getJapaneseQuestionSet(contentId);
  return questionSet
    ? questionSet.sets.reduce((total, set) => total + set.questions.length, 0)
    : 0;
}
