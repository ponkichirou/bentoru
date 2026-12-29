import {
  chooseQuestion,
  createJapaneseQuestionSet,
  fillBlankQuestion,
  makeSet,
} from "./shared.js";

const unitId = "japanese-particles";
const contentId = "jpn-particles";
const chooseParticle = (set, number, prompt, answer, hint) => (
  chooseQuestion(unitId, set, number, prompt, ["は", "を", "へ"], [answer], hint)
);
const fillParticle = (set, number, prompt, answer, hint) => (
  fillBlankQuestion(unitId, set, number, prompt, [{
    id: "particle",
    label: "文に合う助詞",
    acceptedAnswers: [answer],
  }], hint)
);

export default createJapaneseQuestionSet({
  id: contentId,
  unitId,
  sets: [
    makeSet(unitId, 1, "「は」と「を」を見つけよう", [
      fillParticle(1, 1, "わたし□ えを かきます。", "は", "「だれが」にあたることばの後だよ。"),
      chooseParticle(1, 2, "「りんごを たべる」で、食べるものにつく助詞は どれ？", 1, "何を食べるかを表すよ。"),
      fillParticle(1, 3, "ねこ□ まるく なりました。", "は", "文の話題になるものにつけよう。"),
      chooseParticle(1, 4, "「みずを のむ」で、飲むものにつく助詞は どれ？", 1, "何を飲むかを考えよう。"),
      fillParticle(1, 5, "あおい□ うたを うたいます。", "は", "だれが歌うかを示すよ。"),
      chooseParticle(1, 6, "「ほんを よむ」で、読むものにつく助詞は どれ？", 1, "何を読むかを表すよ。"),
      fillParticle(1, 7, "いぬ□ しっぽを ふりました。", "は", "文の話題はいぬだよ。"),
      chooseParticle(1, 8, "「ボールを なげる」で、投げるものにつく助詞は どれ？", 1, "何を投げるかを考えよう。"),
      fillParticle(1, 9, "おとうと□ くつを はきます。", "は", "だれがはくかを示すよ。"),
      chooseParticle(1, 10, "「手を あらう」で、あらうところにつく助詞は どれ？", 1, "何をあらうかを表すよ。"),
    ]),
    makeSet(unitId, 2, "行き先には「へ」をつけよう", [
      fillParticle(2, 1, "わたしは がっこう□ いきます。", "へ", "行く場所の後につけるよ。"),
      chooseParticle(2, 2, "「うみへ いく」で、行き先につく助詞は どれ？", 2, "どこへ行くかを表すよ。"),
      fillParticle(2, 3, "ともだちは こうえん□ いきました。", "へ", "行った場所を見つけよう。"),
      chooseParticle(2, 4, "「おみせへ いく」で、行き先につく助詞は どれ？", 2, "「どこへ」にあたることばの後だよ。"),
      fillParticle(2, 5, "あした、はくぶつかん□ いきます。", "へ", "これから行く場所の後につけよう。"),
      chooseParticle(2, 6, "「としょかんへ いく」で、図書館の後につく助詞は どれ？", 2, "行き先を表す助詞だよ。"),
      fillParticle(2, 7, "おじいちゃんの いえ□ かえります。", "へ", "帰る場所を表しているよ。"),
      chooseParticle(2, 8, "「プールへ いく」で、行き先につく助詞は どれ？", 2, "行く場所を見つけよう。"),
      fillParticle(2, 9, "みんなで こうえん□ むかいます。", "へ", "向かう場所の後につけるよ。"),
      chooseParticle(2, 10, "「山へ のぼる」で、山の後につく助詞は どれ？", 2, "どこへ向かうかを表すよ。"),
    ]),
    makeSet(unitId, 3, "助詞を選ぶまとめ", [
      fillParticle(3, 1, "ねこ□ さかなを たべました。", "は", "この文の話題はねこだよ。"),
      chooseQuestion(unitId, 3, 2, "「ぼくは ほん□ よみます。」の空らんは？", ["は", "を", "へ"], [1], "何を読むかを表すよ。"),
      fillParticle(3, 3, "あね□ えきへ いきました。", "は", "文の話題はあねだよ。"),
      chooseQuestion(unitId, 3, 4, "「えきへ いく」で、「へ」が表すのは どれ？", ["行き先", "食べるもの", "文の話題"], [0], "どこへ行くかを考えよう。"),
      fillParticle(3, 5, "わたしは みかん□ むきます。", "を", "何をむくかを示すよ。"),
      chooseQuestion(unitId, 3, 6, "「とりが そら□ とびます。」の空らんは？", ["は", "を", "へ"], [1], "どこを飛ぶかを表すよ。"),
      fillParticle(3, 7, "おかあさん□ りょうりを つくります。", "は", "だれが作るかを示すよ。"),
      chooseQuestion(unitId, 3, 8, "「こうえん□ あそびに いく。」の空らんは？", ["は", "を", "へ"], [2], "行き先につく助詞を選ぼう。"),
      fillParticle(3, 9, "ゆうと□ くつを はきます。", "は", "話題はゆうとだよ。"),
      chooseQuestion(unitId, 3, 10, "「水□ のむ」で、何を飲むかにつく助詞は どれ？", ["は", "を", "へ"], [1], "何をするかを表す助詞だよ。"),
    ]),
  ],
});
