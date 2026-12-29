import {
  chooseQuestion,
  createJapaneseQuestionSet,
  fillBlankQuestion,
  makeSet,
  option,
  reorderQuestion,
} from "./shared.js";

const unitId = "japanese-hiragana-words";
const contentId = "jpn-hiragana-words";

export default createJapaneseQuestionSet({
  id: contentId,
  unitId,
  sets: [
    makeSet(unitId, 1, "文字をならべてことばを作ろう", [
      reorderQuestion(unitId, 1, 1, "「にゃー」となく どうぶつを、候補の文字から 2つ えらんで つくろう。", ["ぬ", "こ", "い", "ね"], [[3, 1]], "ひげが あり、しっぽのある どうぶつだよ。", { requiredItemCount: 2, itemIds: ["item-3", "item-1", "item-4", "item-2"] }),
      chooseQuestion(unitId, 1, 2, "あめの日に さす ものは どれ？", ["ぼうし", "くつ", "かばん", "かさ"], [3], "雨のとき、頭の上にさすものだよ。"),
      reorderQuestion(unitId, 1, 3, "「わんわん」となく どうぶつを、候補の文字から 2つ えらんで つくろう。", ["い", "ぬ", "こ", "ね"], [[0, 1]], "みちを あるきながら、においを かぐよ。", { requiredItemCount: 2, itemIds: ["item-2", "item-1", "item-4", "item-3"] }),
      fillBlankQuestion(unitId, 1, 4, "「さ□ら」で、花の名前を作ろう。", [{ id: "middle", label: "まんなかの文字", acceptedAnswers: ["く"] }], "春にさく花だよ。"),
      reorderQuestion(unitId, 1, 5, "雨が ふったとき、ぬれないように 頭の上で ひらくものを、候補から 2つ えらんで つくろう。", ["く", "か", "ね", "さ"], [[1, 3]], "使いおわったら、かさ立てに 入れることもあるよ。", { requiredItemCount: 2, itemIds: ["item-4", "item-2", "item-3", "item-1"] }),
      chooseQuestion(unitId, 1, 6, "あさに のぼる ものは どれ？", ["くつした", "たいよう", "おさら", "えんぴつ"], [1], "空の東から出て、あたりを明るくするよ。"),
      reorderQuestion(unitId, 1, 7, "今の 時こくを しらべるときに 見るものを、候補の文字から 3つ えらんで つくろう。", ["こ", "け", "い", "と"], [[3, 1, 2]], "針が ぐるぐる まわるものもあるよ。", { requiredItemCount: 3, itemIds: ["item-4", "item-1", "item-3", "item-2"] }),
      fillBlankQuestion(unitId, 1, 8, "「す□か」で、夏に食べるくだものを作ろう。", [{ id: "middle", label: "まんなかの文字", acceptedAnswers: ["い"] }], "みどりの皮で、中が赤いくだものだよ。"),
      chooseQuestion(unitId, 1, 9, "いい においがして、花びらがあるものは どれ？", ["はな", "はる", "はし", "はこ"], [0], "花びらがあり、色や形がいろいろあるよ。"),
      reorderQuestion(unitId, 1, 10, "よく みえるように、はなと みみに かける ものは なに？ 候補から 3つ えらんで ならべよう。", ["こ", "ね", "め", "が"], [[2, 3, 1]], "顔に かけて使うものだよ。", { requiredItemCount: 3, itemIds: ["item-4", "item-1", "item-2", "item-3"] }),
    ]),
    makeSet(unitId, 2, "ことばの中の文字を見つけよう", [
      chooseQuestion(unitId, 2, 1, "「さかな」の はじめの文字は どれ？", ["な", "た", "か", "さ"], [3], "はじめの音を、ゆっくり言ってみよう。"),
      reorderQuestion(unitId, 2, 2, "よるの 空で きらきら ひかるものを、候補から 2つ えらんで つくろう。", ["し", "こ", "ほ", "ね"], [[2, 0]], "空を 見上げると 見つかることがあるよ。", { requiredItemCount: 2, itemIds: ["item-1", "item-4", "item-2", "item-3"] }),
      fillBlankQuestion(unitId, 2, 3, "「こ□ら」で、どうぶつの名前を作ろう。", [{ id: "middle", label: "まんなかの文字", acceptedAnswers: ["あ"] }], "木にのぼるのが上手などうぶつだよ。"),
      chooseQuestion(unitId, 2, 4, "「ふね」の おわりの文字は どれ？", ["ね", "ふ", "め", "れ"], [0], "ふ、ね、と声に出してみよう。"),
      reorderQuestion(unitId, 2, 5, "木の上で どんぐりを 食べる、しっぽが ふさふさの どうぶつを つくろう。", ["ね", "り", "す", "こ"], [[1, 2]], "小さくて、木の上を 走るよ。", { requiredItemCount: 2, itemIds: ["item-3", "item-2", "item-1", "item-4"] }),
      chooseQuestion(unitId, 2, 6, "書くときに使うどうぐの名前は どれ？", ["えんぴち", "えんぴつ", "えんびつ", "えぬぴつ"], [1], "えんぴつで、文字を書くよ。"),
      fillBlankQuestion(unitId, 2, 7, "「く□ま」で、道を走るものを作ろう。", [{ id: "middle", label: "まんなかの文字", acceptedAnswers: ["る"] }], "人や荷物をのせて道を走るよ。"),
      reorderQuestion(unitId, 2, 8, "まるくなったり、ほそくなったりして 夜空に見えるものを つくろう。", ["き", "ぬ", "い", "つ"], [[3, 0]], "夜に 空を 見てみよう。", { requiredItemCount: 2, itemIds: ["item-1", "item-4", "item-3", "item-2"] }),
      chooseQuestion(unitId, 2, 9, "「やま」の はじめの文字は どれ？", ["は", "ま", "や", "な"], [2], "「や、ま」と読んだとき、先に聞こえる音だよ。"),
      fillBlankQuestion(unitId, 2, 10, "「く□」で、空にうかぶ白いものを作ろう。", [{ id: "last", label: "おわりの文字", acceptedAnswers: ["も"] }], "青い空に見えることがあるよ。"),
    ]),
    makeSet(unitId, 3, "ことばを作るまとめ", [
      reorderQuestion(unitId, 3, 1, "からを わると、なかから きいろい きみが出てくる 食べものを、候補から 3つ えらんで つくろう。", ["た", "ね", "ご", "ま"], [[0, 3, 2]], "あさごはんに 食べることもあるよ。", { requiredItemCount: 3, itemIds: ["item-2", "item-4", "item-1", "item-3"] }),
      chooseQuestion(unitId, 3, 2, "雨の日に はくものは どれ？", ["ぼうし", "ながぐつ", "めがね", "てぶくろ"], [1], "足をぬらさないために、雨の日にはくよ。"),
      fillBlankQuestion(unitId, 3, 3, "「そ□」で、鳥がとぶところを作ろう。", [{ id: "last", label: "おわりの文字", acceptedAnswers: ["ら"] }], "昼に見上げると広がっているよ。"),
      reorderQuestion(unitId, 3, 4, "せんろの上を はしり、駅で人が のりおりする のりものを つくろう。", ["で", "しゃ", "ね", "ん", "こ"], [[0, 3, 1]], "何両も つながって走ることがあるよ。", { requiredItemCount: 3, itemIds: ["item-2", "item-1", "item-4", "item-3", "item-5"] }),
      chooseQuestion(unitId, 3, 5, "「みかん」の おわりの文字は どれ？", ["か", "な", "ん", "み"], [2], "「み、か、ん」と声に出してみよう。"),
      reorderQuestion(unitId, 3, 6, "長い耳があり、ぴょんぴょん はねる どうぶつを つくろう。", ["ぎ", "ね", "う", "こ", "さ"], [[2, 4, 0]], "にんじんが 好きなイメージがあるよ。", { requiredItemCount: 3, itemIds: ["item-1", "item-4", "item-2", "item-5", "item-3"] }),
      fillBlankQuestion(unitId, 3, 7, "「ゆ□」で、寒い日に空からふる白いものを作ろう。", [{ id: "last", label: "おわりの文字", acceptedAnswers: ["き"] }], "山の上に白く積もることがあるよ。"),
      chooseQuestion(unitId, 3, 8, "「きつね」の まんなかの文字は どれ？", ["つ", "ね", "き", "し"], [0], "き、つ、ね、と指でたどろう。"),
      reorderQuestion(unitId, 3, 9, "紙を切るときに使う、二つの はを ひらいて つかう道具を つくろう。", ["ね", "は", "さ", "こ", "み"], [[1, 2, 4]], "持つところには 穴が二つあるよ。", { requiredItemCount: 3, itemIds: ["item-4", "item-2", "item-3", "item-5", "item-1"] }),
      chooseQuestion(unitId, 3, 10, "花を 何本か まとめて、大切な人に あげることもあるものは どれ？", ["はなび", "はなみ", "はなたば", "はなうた"], [2], "花を何本か まとめたものだよ。"),
    ]),
  ],
});
