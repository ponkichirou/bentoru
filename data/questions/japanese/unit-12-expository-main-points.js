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

const unitId = "japanese-expository-main-points";
const contentId = "jpn-expository-main-points";

function evidenceOptions(materialId, sentences) {
  return sentences.map((sentence, index) => ({
    id: `evidence-${index + 1}`,
    materialId,
    targetId: sentence.id,
    label: `${index + 1}文目`,
  }));
}

function chooseWithEvidence(setNumber, number, material, prompt, labels, correctIndex, evidenceId, hint) {
  const sentences = material.paragraphs.flatMap((paragraph) => paragraph.sentences);
  const evidenceIndex = sentences.findIndex((sentence) => sentence.id === evidenceId);
  return makeQuestion(unitId, setNumber, number, {
    materialId: material.id,
    prompt,
    responseParts: [
      choicePart(
        "answer",
        "答えをえらぼう",
        labels.map((label, index) => option(`answer-${index + 1}`, label)),
        [`answer-${correctIndex + 1}`],
      ),
      evidenceChoicePart(
        "evidence",
        "そのわけが書いてある文をえらぼう",
        evidenceOptions(material.id, sentences),
        [`evidence-${evidenceIndex + 1}`],
      ),
    ],
    hint,
  });
}

const seedPassage = {
  id: `${unitId}-material-01`,
  title: "ひまわりを そだてよう",
  paragraphs: [
    {
      id: `${unitId}-material-01-p1`,
      sentences: [
        { id: `${unitId}-material-01-s1`, content: ["ひまわりの たねを、土に うめます。"] },
        { id: `${unitId}-material-01-s2`, content: ["たねに 土を かぶせ、水を 少し あげます。"] },
        { id: `${unitId}-material-01-s3`, content: [ruby("何日", "なんにち"), "か すると、小さな ", ruby("芽", "め"), "が 出てきます。"] },
      ],
    },
    {
      id: `${unitId}-material-01-p2`,
      sentences: [
        { id: `${unitId}-material-01-s4`, content: [ruby("芽", "め"), "は、日なたに おくと よく そだちます。"] },
        { id: `${unitId}-material-01-s5`, content: ["土が かわいたら、水を あげます。"] },
        { id: `${unitId}-material-01-s6`, content: [ruby("葉", "は"), "が ふえると、くきが のびて 大きく なります。"] },
      ],
    },
  ],
};

const pondPassage = {
  id: `${unitId}-material-02`,
  title: "水は どこへ 行くの？",
  paragraphs: [
    {
      id: `${unitId}-material-02-p1`,
      sentences: [
        { id: `${unitId}-material-02-s1`, content: [ruby("池", "いけ"), "の水に ", ruby("太陽", "たいよう"), "が あたると、水は あたたまります。"] },
        { id: `${unitId}-material-02-s2`, content: ["あたたまった水の 一部は、目に 見えない 水じょう気に なって 空へ のぼります。"] },
        { id: `${unitId}-material-02-s3`, content: ["空の 上で 水じょう気が あつまると、", ruby("雲", "くも"), "に なります。"] },
      ],
    },
    {
      id: `${unitId}-material-02-p2`,
      sentences: [
        { id: `${unitId}-material-02-s4`, content: ["雲の 中の 水のつぶが 大きく なると、雨に なって おちてきます。"] },
        { id: `${unitId}-material-02-s5`, content: ["雨水は 川を ながれて、また ", ruby("池", "いけ"), "や ", ruby("海", "うみ"), "へ もどります。"] },
        { id: `${unitId}-material-02-s6`, content: ["このように、水は ", ruby("形", "かたち"), "を かえながら めぐっています。"] },
      ],
    },
  ],
};

const paperPassage = {
  id: `${unitId}-material-03`,
  title: "牛乳パックを 紙に しよう",
  paragraphs: [
    {
      id: `${unitId}-material-03-p1`,
      sentences: [
        { id: `${unitId}-material-03-s1`, content: ["つかいおわった ", ruby("牛乳", "ぎゅうにゅう"), "パックは、水で よく あらいます。"] },
        { id: `${unitId}-material-03-s2`, content: ["かわいたら、はさみで ", ruby("切って", "きって"), " ひらきます。"] },
        { id: `${unitId}-material-03-s3`, content: ["ひらいた パックを、", ruby("集める", "あつめる"), " 箱に 入れます。"] },
      ],
    },
    {
      id: `${unitId}-material-03-p2`,
      sentences: [
        { id: `${unitId}-material-03-s4`, content: [ruby("集まった", "あつまった"), " パックは、紙を 作る ", ruby("工場", "こうじょう"), "へ はこばれます。"] },
        { id: `${unitId}-material-03-s5`, content: [ruby("工場", "こうじょう"), "で パックを とかし、", ruby("新しい", "あたらしい"), " 紙の もとに します。"] },
        { id: `${unitId}-material-03-s6`, content: ["できた 紙は、ノートや はがきに ", ruby("生まれ", "うまれ"), "かわります。"] },
      ],
    },
  ],
};

function makeStepQuestion(setNumber, material, expectedOrder, prompt, hint, evidenceTargetId) {
  const sentences = material.paragraphs.flatMap((paragraph) => paragraph.sentences);
  const idSet = new Set(sentences.map((sentence) => sentence.id));
  if (
    expectedOrder.length < 2
    || new Set(expectedOrder).size !== expectedOrder.length
    || expectedOrder.some((id) => !idSet.has(id))
  ) {
    throw new Error(`Invalid authored sequence for ${material.id}.`);
  }
  const shuffledItems = expectedOrder.slice().reverse();
  return makeQuestion(unitId, setNumber, 2, {
    materialId: material.id,
    prompt,
    responseParts: [
      reorderPart(
        "steps",
        "文の順にならべよう",
        shuffledItems.map((sentenceId) => {
          const index = sentences.findIndex((sentence) => sentence.id === sentenceId);
          return option(sentenceId, `本文の${index + 1}文目`);
        }),
        [expectedOrder],
      ),
      evidenceChoicePart(
        "evidence",
        "その順の手がかりになる文をえらぼう",
        evidenceOptions(material.id, sentences),
        [`evidence-${sentences.findIndex((sentence) => sentence.id === evidenceTargetId) + 1}`],
      ),
    ],
    hint,
  });
}

export default createJapaneseQuestionSet({
  id: contentId,
  unitId,
  sets: [
    makeSet(unitId, 1, "ひまわりを そだてよう", [
      chooseWithEvidence(
        1,
        1,
        seedPassage,
        "この文は、何の そだて方を せつめいしていますか。",
        ["ひまわり", "さくら", "トマト", "たけ"],
        0,
        `${unitId}-material-01-s1`,
        "一段落のはじめを読んで、何のたねか見つけよう。",
      ),
      makeStepQuestion(
        1,
        seedPassage,
        seedPassage.paragraphs[0].sentences.map((sentence) => sentence.id),
        "たねを うえてから 芽が 出るまでを、本文の文でならべよう。",
        "一段落の一文目から、順にたどってみよう。",
        `${unitId}-material-01-s3`,
      ),
      chooseWithEvidence(
        1,
        3,
        seedPassage,
        "芽が よく そだつように、どこに おきますか。",
        ["日なた", "くらいへや", "水の中", "つくえの下"],
        0,
        `${unitId}-material-01-s4`,
        "二段落のはじめに、芽をおく場所が書いてあるよ。",
      ),
    ], [seedPassage]),
    makeSet(unitId, 2, "水は どこへ 行くの？", [
      chooseWithEvidence(
        2,
        1,
        pondPassage,
        "この文は、水の どんなことを せつめいしていますか。",
        ["水が形をかえてめぐること", "魚のえさのあげ方", "池のつくり方", "雨の日のあそび"],
        0,
        `${unitId}-material-02-s6`,
        "最後の文に、全体の大事なことが書いてあるよ。",
      ),
      makeStepQuestion(
        2,
        pondPassage,
        pondPassage.paragraphs[0].sentences.map((sentence) => sentence.id),
        "池の水が雲になるまでを、本文の文でならべよう。",
        "水があたたまったあとの変化を追ってみよう。",
        `${unitId}-material-02-s2`,
      ),
      chooseWithEvidence(
        2,
        3,
        pondPassage,
        "雨水は どこを ながれて もどりますか。",
        ["川", "山道", "家の屋根だけ", "田んぼの土の中だけ"],
        0,
        `${unitId}-material-02-s5`,
        "二段落のまんなかを見てみよう。",
      ),
    ], [pondPassage]),
    makeSet(unitId, 3, "牛乳パックを 紙に しよう", [
      chooseWithEvidence(
        3,
        1,
        paperPassage,
        "牛乳パックを どうするための せつめいですか。",
        ["新しい紙のもとにする", "牛乳をもう一度入れる", "おもちゃの車にする", "水をためておく"],
        0,
        `${unitId}-material-03-s5`,
        "二段落のまんなかに、工場ですることが書いてあるよ。",
      ),
      makeStepQuestion(
        3,
        paperPassage,
        paperPassage.paragraphs[0].sentences.map((sentence) => sentence.id),
        "牛乳パックを あつめるまでの手順を、本文の文でならべよう。",
        "あらう、かわかす、ひらく、そのあとの順だよ。",
        `${unitId}-material-03-s2`,
      ),
      chooseWithEvidence(
        3,
        3,
        paperPassage,
        "新しく できた 紙は、何に 生まれかわりますか。",
        ["ノートやはがき", "牛乳", "ガラスのびん", "木のはし"],
        0,
        `${unitId}-material-03-s6`,
        "最後の文をたしかめよう。",
      ),
    ], [paperPassage]),
  ],
});
