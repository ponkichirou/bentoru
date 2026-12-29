import {
  choicePart,
  createJapaneseQuestionSet,
  evidenceChoicePart,
  makeQuestion,
  makeSet,
  option,
  reorderPart,
  ruby,
} from "./shared.js";

const unitId = "japanese-story-order-feelings";
const contentId = "jpn-story-order-feelings";
const material = (number, title, paragraphs) => ({
  id: `${unitId}-material-${String(number).padStart(2, "0")}`,
  title,
  paragraphs,
});
const sentenceId = (materialNumber, sentenceNumber) => (
  `${unitId}-material-${String(materialNumber).padStart(2, "0")}-s${sentenceNumber}`
);
const storySet = (setNumber, title, passage, questions) => (
  makeSet(unitId, setNumber, title, questions, [passage])
);

const passage1 = material(1, "かりた かさ", [{
  id: `${unitId}-material-01-p1`,
  sentences: [
    { id: sentenceId(1, 1), content: ["そらが くもってきたので、あきは おかあさんに ", ruby("赤", "あか"), "い かさを かりました。"] },
    { id: sentenceId(1, 2), content: ["学校の かえりに、雨が ふりはじめました。"] },
    { id: sentenceId(1, 3), content: ["あきは かさを ひらいて、ぬれずに いえへ ", ruby("帰りました", "かえりました"), "。"] },
    { id: sentenceId(1, 4), content: ["いえに つくと、かさを げんかんに 立てて かわかしました。"] },
  ],
}]);

const passage2 = material(2, "まちがえた 地図", [{
  id: `${unitId}-material-02-p1`,
  sentences: [
    { id: sentenceId(2, 1), content: ["けんは 友だちの さなと、", ruby("図書館", "としょかん"), "へ 行く やくそくを しました。"] },
    { id: sentenceId(2, 2), content: ["けんは ", ruby("地図", "ちず"), "を うらがえしに 見て、", ruby("反対", "はんたい"), "の ", ruby("道", "みち"), "を ", ruby("歩きました", "あるきました"), "。"] },
    { id: sentenceId(2, 3), content: ["さなが ", ruby("交番", "こうばん"), "の 前で ", ruby("地図", "ちず"), "を まわすと、", ruby("道", "みち"), "が わかりました。"] },
    { id: sentenceId(2, 4), content: ["二人は ", ruby("地図", "ちず"), "を たしかめながら、", ruby("図書館", "としょかん"), "に つきました。"] },
    { id: sentenceId(2, 5), content: ["けんは まちがえた わけに 気づいて、さなに お礼を 言いました。"] },
  ],
}]);

const passage3 = material(3, "小さな はた", [{
  id: `${unitId}-material-03-p1`,
  sentences: [
    { id: sentenceId(3, 1), content: ["ゆうたは ", ruby("学級", "がっきゅう"), "で つかう 小さな はたを 作りました。"] },
    { id: sentenceId(3, 2), content: ["赤い ", ruby("画用紙", "がようし"), "に、白い ", ruby("星", "ほし"), "を かきました。"] },
    { id: sentenceId(3, 3), content: ["のりを つけすぎて、はたの すみが くしゃくしゃに なりました。"] },
    { id: sentenceId(3, 4), content: ["ゆうたは ", ruby("新しい", "あたらしい"), " ", ruby("紙", "かみ"), "を はり、ゆっくり かわかしました。"] },
    { id: sentenceId(3, 5), content: ["できあがった はたを 見て、ゆうたは ほっと しました。"] },
  ],
}]);

function createStoryQuestions(setNumber, passage, orderLabels, feelingPrompt, feelingOptions, feelingCorrect, feelingEvidenceId, eventPrompt, eventOptions, eventCorrect, eventEvidenceId) {
  const materialNumber = setNumber;
  const materialId = passage.id;
  const ids = passage.paragraphs[0].sentences.map((sentence) => sentence.id);
  const evidenceLabels = ids.map((_, index) => `本文の${index + 1}文目`);
  const questions = [
    makeQuestion(unitId, setNumber, 1, {
      materialId,
      prompt: "お話の順番になるよう、出来事をならべよう。",
      responseParts: [
        reorderPart(
          "order",
          "上から順にならべよう",
          orderLabels.map((label, index) => option(ids[index], label)).reverse(),
          [ids],
        ),
      ],
      hint: "本文を上から読んで、先に起きたことを見つけよう。",
    }),
    makeQuestion(unitId, setNumber, 2, {
      materialId,
      prompt: feelingPrompt,
      responseParts: [
        choicePart(
          "feeling",
          "答えをえらぼう",
          feelingOptions.map((label, index) => option(`feeling-${index + 1}`, label)),
          [`feeling-${feelingCorrect + 1}`],
        ),
        evidenceChoicePart(
          "evidence",
          "そのわけが書いてある文をえらぼう",
          ids.map((id, index) => ({
            id: `feeling-evidence-${index + 1}`,
            materialId,
            targetId: id,
            label: evidenceLabels[index],
          })),
          [`feeling-evidence-${ids.indexOf(feelingEvidenceId) + 1}`],
        ),
      ],
      hint: "登場人物のしたことや、顔・ことばのようすに注目しよう。",
    }),
    makeQuestion(unitId, setNumber, 3, {
      materialId,
      prompt: eventPrompt,
      responseParts: [
        choicePart(
          "event",
          "お話に合う答えをえらぼう",
          eventOptions.map((label, index) => option(`event-${index + 1}`, label)),
          [`event-${eventCorrect + 1}`],
        ),
        evidenceChoicePart(
          "event-evidence",
          "答えの手がかりになる文をえらぼう",
          ids.map((id, index) => ({
            id: `event-evidence-${index + 1}`,
            materialId,
            targetId: id,
            label: evidenceLabels[index],
          })),
          [`event-evidence-${ids.indexOf(eventEvidenceId) + 1}`],
        ),
      ],
      hint: "聞かれていることばをたしかめてから、本文で同じことが書かれた文を探そう。",
    }),
  ];
  if (materialNumber < 1 || materialNumber > 3) {
    throw new Error("Invalid story set number.");
  }
  return questions;
}

export default createJapaneseQuestionSet({
  id: contentId,
  unitId,
  sets: [
    storySet(1, "かりた かさ", passage1, createStoryQuestions(
      1,
      passage1,
      ["おかあさんに かさを かりる", "帰りに 雨が ふる", "かさを ひらいて いえへ 帰る", "げんかんで かさを かわかす"],
      "雨が ふったあと、あきは どんな 気もちで いえへ 帰りましたか。",
      ["ぬれなくて ほっとした", "かさを なくして かなしい", "道に まよって こまった", "雨が やんで おどろいた"],
      0,
      sentenceId(1, 3),
      "いえに ついたあと、あきは かさを どうしましたか。",
      ["げんかんに 立てて かわかした", "おかあさんに かえした", "友だちに あげた", "学校に おいてきた"],
      0,
      sentenceId(1, 4),
    )),
    storySet(2, "まちがえた 地図", passage2, createStoryQuestions(
      2,
      passage2,
      ["けんと さなが 図書館へ 行く やくそくを する", "地図を うらがえしに 見て 反対へ 歩く", "さなが 地図を まわして 道を 見つける", "地図を たしかめて 図書館へ 行く", "けんが まちがいに 気づいて お礼を 言う"],
      "けんは どうして 反対の 道を 歩いてしまいましたか。",
      ["地図を うらがえしに 見たから", "図書館が 休みだったから", "さなが 先に 帰ったから", "雨で 地図が やぶれたから"],
      0,
      sentenceId(2, 2),
      "道が わかったあと、二人は どこへ 行きましたか。",
      [[ruby("図書館", "としょかん")], "こうえん", "学校", "お店"],
      0,
      sentenceId(2, 4),
    )),
    storySet(3, "小さな はた", passage3, createStoryQuestions(
      3,
      passage3,
      ["ゆうたが 小さな はたを 作る", "赤い 紙に 白い 星を かく", "のりを つけすぎて はたの すみが くしゃくしゃに なる", "新しい 紙を はって かわかす", "できあがった はたを 見て ほっとする"],
      "はたの すみが くしゃくしゃに なったとき、ゆうたは どうしましたか。",
      ["新しい 紙を はって ゆっくり かわかした", "はたを すぐに すてた", "先生に はたを かりた", "星を ぜんぶ けした"],
      0,
      sentenceId(3, 4),
      "はたが できあがったとき、ゆうたは どんな 気もちでしたか。",
      ["ほっとした", "おこった", "ねむくなった", "かなしくなった"],
      0,
      sentenceId(3, 5),
    )),
  ],
});
