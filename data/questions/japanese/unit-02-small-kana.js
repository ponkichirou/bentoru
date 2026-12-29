import {
  chooseQuestion,
  createJapaneseQuestionSet,
  fillBlankQuestion,
  makeSet,
  reorderQuestion,
} from "./shared.js";

const unitId = "japanese-small-kana";
const contentId = "jpn-small-kana";
const chooseSpelling = (set, number, prompt, answer, alternatives, hint) => (
  chooseQuestion(unitId, set, number, prompt, [answer, ...alternatives], [0], hint)
);

export default createJapaneseQuestionSet({
  id: contentId,
  unitId,
  sets: [
    makeSet(unitId, 1, "小さい「っ」を見つけよう", [
      chooseSpelling(1, 1, "きっぷを買うときの「きっぷ」は どれ？", "きっぷ", ["きぷ", "きつぷ", "きっふ"], "「き」と「ぷ」のあいだで、音が少し止まるよ。"),
      chooseSpelling(1, 2, "みんなで勉強する場所は どれ？", "がっこう", ["がこう", "がつこう", "がっこお"], "「が」のあとで音が少し止まるよ。"),
      fillBlankQuestion(unitId, 1, 3, "「き□て」で、手紙を書く道具を作ろう。", [{ id: "middle", label: "小さい文字", acceptedAnswers: ["っ"] }], "「きって」と読むとき、小さい「っ」を使うよ。"),
      chooseSpelling(1, 4, "息を ふいて 音を 出す楽器は どれ？", "らっぱ", ["らつぱ", "らぱ", "らっば"], "音を出す前に、口を大きくふくらませるよ。"),
      reorderQuestion(unitId, 1, 5, "「ざっし」を作る順にならべよう。", ["し", "っ", "ざ"], [[2, 1, 0]], "小さい「っ」は「ざ」と「し」のあいだだよ。"),
      chooseSpelling(1, 6, "お店で おちゃを 飲んだり、かるい食事をしたりするところは どれ？", "きっさてん", ["きさてん", "きつさてん", "きっさでん"], "「きっ」と音が止まるところがあるよ。"),
      fillBlankQuestion(unitId, 1, 7, "「は□ぱ」で、木や草についているものを作ろう。", [{ id: "middle", label: "小さい文字", acceptedAnswers: ["っ"] }], "「は」と「ぱ」の間で、音が少し止まるよ。"),
      chooseSpelling(1, 8, "少しだけ、という意味に合うのは どれ？", "ちょっと", ["ちよっと", "ちょと", "ちょうと"], "小さい「ょ」と小さい「っ」が入るよ。"),
      reorderQuestion(unitId, 1, 9, "「きっぷ」を作る順にならべよう。", ["ぷ", "き", "っ"], [[1, 2, 0]], "き、っ、ぷ、の順だよ。"),
      chooseSpelling(1, 10, "みんなで声を出して歌うのは どれ？", "うたう", ["うつたう", "うたっう", "うたおう"], "小さい「っ」を使わないことばもあるよ。"),
    ]),
    makeSet(unitId, 2, "小さい「ゃ・ゅ・ょ」を読もう", [
      chooseSpelling(2, 1, "写真をとるときに使うことばは どれ？", "しゃしん", ["しやしん", "しゅしん", "しゃじん"], "「し」と小さい「ゃ」を続けて読むよ。"),
      fillBlankQuestion(unitId, 2, 2, "「き□うしつ」で、勉強する部屋を作ろう。", [{ id: "small-kana", label: "小さい文字", acceptedAnswers: ["ょ"] }], "「きょう」とのばして読むよ。"),
      reorderQuestion(unitId, 2, 3, "「きゃく」を作る順にならべよう。", ["く", "ゃ", "き"], [[2, 1, 0]], "「き」と小さい「ゃ」は続けて読むよ。"),
      chooseSpelling(2, 4, "野菜の「きゅうり」は どれ？", "きゅうり", ["きゆうり", "きゅり", "きようり"], "「き」と小さい「ゅ」を続けて読むよ。"),
      fillBlankQuestion(unitId, 2, 5, "「ち□きん」で、お金をためることばを作ろう。", [{ id: "small-kana", label: "小さい文字", acceptedAnswers: ["ょ"] }], "「ちょ」と読んでから「きん」と続くよ。"),
      chooseSpelling(2, 6, "お茶を入れて飲むときの器は どれ？", "ゆのみ", ["ゆよみ", "ゆぬみ", "ゆのめ"], "小さい文字ではなく、大きい「の」を使うよ。"),
      reorderQuestion(unitId, 2, 7, "「しゅくだい」を作る順にならべよう。", ["だい", "し", "ゅ", "く"], [[1, 2, 3, 0]], "「し」と小さい「ゅ」のあとに「く、だい」だよ。"),
      chooseSpelling(2, 8, "旅行の「りょこう」は どれ？", "りょこう", ["りようこう", "りょこ", "りゅこう"], "「り」と小さい「ょ」を続けて読むよ。"),
      fillBlankQuestion(unitId, 2, 9, "「し□しん」で、しゃしんのことばを作ろう。", [{ id: "small-kana", label: "小さい文字", acceptedAnswers: ["ゃ"] }], "「し」と小さい「ゃ」を続けて読むよ。"),
      chooseSpelling(2, 10, "お湯であたためて食べる「しゅうまい」は どれ？", "しゅうまい", ["しゆうまい", "しゅまい", "しゅうめい"], "「し」と小さい「ゅ」を続けて読むよ。"),
    ]),
    makeSet(unitId, 3, "小さい文字を使うまとめ", [
      chooseSpelling(3, 1, "「ちょきん」の正しい書き方は どれ？", "ちょきん", ["ちよきん", "ちょきむ", "ちゅきん"], "「ち」と小さい「ょ」を続けて読むよ。"),
      reorderQuestion(unitId, 3, 2, "「ちゃわん」を作る順にならべよう。", ["わん", "ゃ", "ち"], [[2, 1, 0]], "「ち」と小さい「ゃ」は続けて読むよ。"),
      fillBlankQuestion(unitId, 3, 3, "「ぎ□うにゅう」で、牛からとれる白い飲みものを作ろう。", [{ id: "small-kana", label: "小さい文字", acceptedAnswers: ["ゅ"] }], "「ぎ」と小さい「ゅ」を続けて読むよ。"),
      chooseSpelling(3, 4, "小さい「っ」を使うことばは どれ？", "ざっし", ["ざし", "ざつし", "ざっじ"], "「ざ」と「し」のあいだで音が止まるよ。"),
      reorderQuestion(unitId, 3, 5, "「ちゅうい」を作る順にならべよう。", ["い", "ち", "う", "ゅ"], [[1, 3, 2, 0]], "「ちゅう」のあとに「い」だよ。"),
      chooseSpelling(3, 6, "小さい「ゃ」を使うことばは どれ？", "きゃく", ["きやく", "きゅく", "きゃぐ"], "「き」と小さい「ゃ」を続けて読むよ。"),
      fillBlankQuestion(unitId, 3, 7, "「き□さてん」で、コーヒーやお茶を飲むお店を作ろう。", [{ id: "small-kana", label: "小さい文字", acceptedAnswers: ["っ"] }], "「き」と「さ」の間で、音が少し止まるよ。"),
      reorderQuestion(unitId, 3, 8, "「りょこう」を作る順にならべよう。", ["こ", "り", "う", "ょ"], [[1, 3, 0, 2]], "「りょ」のあとに「こう」だよ。"),
      chooseQuestion(unitId, 3, 9, "「がっこう」で使う小さい文字は どれ？", ["っ", "ゃ", "ゅ", "ょ"], [0], "「が」の次に音が少し止まるよ。"),
      chooseQuestion(unitId, 3, 10, "「しょくぶつ」の「しょ」は どれ？", ["しよ", "しゅ", "しょ", "しゃ"], [2], "「し」と小さい「ょ」を続けて読むよ。"),
    ]),
  ],
});
