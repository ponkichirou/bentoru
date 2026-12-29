import {
  chooseQuestion,
  createJapaneseQuestionSet,
  makeQuestion,
  makeSet,
  option,
  ruby,
} from "./shared.js";

const unitId = "japanese-short-stories";
const contentId = "jpn-short-stories";
const choice = (setNumber, number, materialId, prompt, labels, correctIndex, hint) => (
  makeQuestion(unitId, setNumber, number, {
    materialId,
    prompt,
    responseParts: [{
      id: "answer",
      label: "答えをえらぼう",
      type: "single-choice",
      options: labels.map((label, index) => option(`option-${index + 1}`, label)),
      acceptedOptionIds: [`option-${correctIndex + 1}`],
    }],
    hint,
  })
);

const stories = [
  {
    id: `${unitId}-material-01`,
    title: "雨あがりのこうえん",
    paragraphs: [{
      id: `${unitId}-material-01-p1`,
      sentences: [
        { id: `${unitId}-material-01-s1`, content: [ruby("雨", "あめ"), "が やんだ あと、ゆいは ", ruby("公園", "こうえん"), "へ いきました。"] },
        { id: `${unitId}-material-01-s2`, content: ["すべりだいの ", ruby("下", "した"), "で、赤い ぼうしを 見つけました。"] },
        { id: `${unitId}-material-01-s3`, content: ["ゆいは ぼうしを 木の えだに かけて、いえへ 帰りました。"] },
      ],
    }],
  },
  {
    id: `${unitId}-material-02`,
    title: "つばめの す",
    paragraphs: [{
      id: `${unitId}-material-02-p1`,
      sentences: [
        { id: `${unitId}-material-02-s1`, content: ["つばめが ", ruby("家", "いえ"), "の のきに すを ", ruby("作りました", "つくりました"), "。"] },
        { id: `${unitId}-material-02-s2`, content: ["おとうさんと おかあさんは、ひなの ために むしを はこんできます。"] },
        { id: `${unitId}-material-02-s3`, content: ["ひなたちは 口を 大きく あけて、えさを まっています。"] },
      ],
    }],
  },
  {
    id: `${unitId}-material-03`,
    title: "おにぎりを つくろう",
    paragraphs: [{
      id: `${unitId}-material-03-p1`,
      sentences: [
        { id: `${unitId}-material-03-s1`, content: ["あおいは ごはんを 小さな ", ruby("皿", "さら"), "に のせました。"] },
        { id: `${unitId}-material-03-s2`, content: ["手を ぬらして、まんなかに うめぼしを 入れました。"] },
        { id: `${unitId}-material-03-s3`, content: ["ごはんを にぎると、", ruby("三角", "さんかく"), "の おにぎりが できました。"] },
      ],
    }],
  },
];

export default createJapaneseQuestionSet({
  id: contentId,
  unitId,
  sets: stories.map((material, index) => {
    const setNumber = index + 1;
    const materialId = material.id;
    const firstQuestion = setNumber === 1
      ? choice(setNumber, 1, materialId, "ゆいは どこへ いきましたか。", ["こうえん", "うみ", "がっこう", "おみせ"], 0, "お話の一文目を見てみよう。")
      : setNumber === 2
        ? choice(setNumber, 1, materialId, "つばめは どこに すを 作りましたか。", ["木の上", "家の のき", "学校のまど", "川のそば"], 1, "一文目に、すを作った場所があるよ。")
        : choice(setNumber, 1, materialId, "あおいは ごはんを どこに のせましたか。", ["小さな皿", "大きななべ", "おさらの下", "おべんとうばこ"], 0, "お話の一文目を読もう。");
    const secondQuestion = setNumber === 1
      ? choice(setNumber, 2, materialId, "ゆいは ぼうしを どうしましたか。", ["木のえだに かけた", "川へ ながした", "家に かざった", "友だちに あげた"], 0, "最後の文に、ぼうしをどうしたか書いてあるよ。")
      : setNumber === 2
        ? choice(setNumber, 2, materialId, "ひなたちは 何を まっていますか。", ["雨", "えさ", "おとうさん", "よる"], 1, "最後の文を見つけよう。")
        : choice(setNumber, 2, materialId, "おにぎりの まんなかに 入れたものは どれ？", ["うめぼし", "たまご", "のり", "さかな"], 0, "二文目に、まんなかに入れたものがあるよ。");
    return makeSet(unitId, setNumber, material.title, [firstQuestion, secondQuestion], [material]);
  }),
});
