import {
  chooseQuestion,
  createJapaneseQuestionSet,
  fillBlankQuestion,
  makeSet,
  reorderQuestion,
} from "./shared.js";

const unitId = "japanese-katakana-words";
const contentId = "jpn-katakana-words";
const choose = (set, number, prompt, answer, alternatives, hint) => (
  chooseQuestion(unitId, set, number, prompt, [answer, ...alternatives], [0], hint)
);

export default createJapaneseQuestionSet({
  id: contentId,
  unitId,
  sets: [
    makeSet(unitId, 1, "身近なカタカナを読もう", [
      choose(1, 1, "「ばす」をカタカナで書くと どれ？", "バス", ["パス", "バズ", "バシ"], "町を走る乗りものだよ。"),
      reorderQuestion(unitId, 1, 2, "「トマト」を作る順にならべよう。", ["ト", "ト", "マ"], [[0, 2, 1]], "ト、マ、ト、の順だよ。"),
      chooseQuestion(unitId, 1, 3, "写真をとる道具は どれ？", ["カメラ", "カメナ", "カメラ屋", "カメロ"], [0], "写真をとる道具の名前だよ。"),
      choose(1, 4, "家で番組を見る道具は どれ？", "テレビ", ["テレピ", "テレヒ", "テレホ"], "「ビ」の点に気をつけよう。"),
      reorderQuestion(unitId, 1, 5, "「ノート」を作る順にならべよう。", ["ー", "ノ", "ト"], [[1, 0, 2]], "長くのばす音は「ノ」のあとだよ。"),
      choose(1, 6, "手で持って食べる道具は どれ？", "スプーン", ["スプンー", "スプソン", "スプーンナ"], "スープをすくう道具だよ。"),
      fillBlankQuestion(unitId, 1, 7, "「ケ□キ」で、あまいおやつを作ろう。", [{ id: "middle", label: "まんなかの文字", acceptedAnswers: ["ー"] }], "長くのばす音を「ケ」のあとに書くよ。"),
      choose(1, 8, "音楽を聞く道具は どれ？", "ラジオ", ["ラシオ", "ラジヲ", "ラシヲ"], "「ジ」の点に気をつけてね。"),
      reorderQuestion(unitId, 1, 9, "「ボタン」を作る順にならべよう。", ["タ", "ボ", "ン"], [[1, 0, 2]], "ボ、タ、ン、の順だよ。"),
      chooseQuestion(unitId, 1, 10, "「コーヒー」で、はじめに長くのばす記号をかくのは どこ？", ["コのあと", "ヒのあと", "最後"], [0], "「コー」と、はじめの音を長く読むよ。"),
    ]),
    makeSet(unitId, 2, "長くのばす音を見つけよう", [
      chooseQuestion(unitId, 2, 1, "「ケーキ」の長くのばす音は どこ？", ["ケのあと", "キのあと", "のばさない"], [0], "「ケー」と読むところだよ。"),
      fillBlankQuestion(unitId, 2, 2, "「タ□シー」で、道を走る車を作ろう。", [{ id: "missing-kana", label: "まんなかの文字", acceptedAnswers: ["ク"] }], "ただしいことばは「タクシー」。"),
      choose(2, 3, "「ボール」を作る書き方は どれ？", "ボール", ["ボルー", "ボオル", "ボールル"], "「ボー」と長くのばす記号を使うよ。"),
      reorderQuestion(unitId, 2, 4, "「コーヒー」を作る順にならべよう。", ["ヒ", "コ", "ー", "ー"], [[1, 2, 0, 3]], "コー、ヒー、の順だよ。"),
      choose(2, 5, "大きなお店の「スーパー」は どれ？", "スーパー", ["スーパ", "スウパー", "スッパー"], "「スー」と長くのばすよ。"),
      fillBlankQuestion(unitId, 2, 6, "「プ□ル」で、水の中で泳ぐ場所を作ろう。", [{ id: "long-mark", label: "長くのばす記号", acceptedAnswers: ["ー"] }], "「プー」と長くのばすよ。"),
      choose(2, 7, "テレビで遊ぶ「ゲーム」は どれ？", "ゲーム", ["ゲムー", "ゲエム", "ゲエーム"], "「ゲー」と長くのばすよ。"),
      reorderQuestion(unitId, 2, 8, "「チーズ」を作る順にならべよう。", ["ズ", "ー", "チ"], [[2, 1, 0]], "チー、ズ、の順だよ。"),
      choose(2, 9, "長くのばす音の場所が正しい「ジュース」は どれ？", "ジュース", ["ジューす", "ジュウス", "ジュスー"], "「ジュ」のあとをのばすよ。"),
      fillBlankQuestion(unitId, 2, 10, "「バ□ナ」で、黄色いくだものを作ろう。", [{ id: "middle", label: "まんなかの文字", acceptedAnswers: ["ナ"] }], "このくだものは「バナナ」。長くのばさないよ。"),
    ]),
    makeSet(unitId, 3, "カタカナのことばのまとめ", [
      choose(3, 1, "「パン」をカタカナで書くと どれ？", "パン", ["ハン", "バン", "パソ"], "「ハ」に丸をつけた音だよ。"),
      reorderQuestion(unitId, 3, 2, "「カメラ」を作る順にならべよう。", ["ラ", "カ", "メ"], [[1, 2, 0]], "カ、メ、ラ、の順だよ。"),
      choose(3, 3, "「ホテル」は どれ？", "ホテル", ["ホテレ", "ホテロ", "ホテルー"], "「ホ、テ、ル」と読むよ。"),
      fillBlankQuestion(unitId, 3, 4, "「ヨ□グルト」で、白くてすっぱい食べものを作ろう。", [{ id: "long-mark", label: "長くのばす記号", acceptedAnswers: ["ー"] }], "「ヨー」と長くのばすよ。"),
      reorderQuestion(unitId, 3, 5, "「アイス」を作る順にならべよう。", ["ス", "ア", "イ"], [[1, 2, 0]], "ア、イ、ス、の順だよ。"),
      choose(3, 6, "「ドア」を作る書き方は どれ？", "ドア", ["トア", "ドオア", "ドヤ"], "「ト」に濁点がついた音だよ。"),
      fillBlankQuestion(unitId, 3, 7, "「タ□ル」で、手や顔をふく布を作ろう。", [{ id: "middle", label: "まんなかの文字", acceptedAnswers: ["オ"] }], "「タオル」と読むよ。"),
      chooseQuestion(unitId, 3, 8, "「エレベーター」の長くのばす記号は どれ？", ["ー", "一", "－", "のばさない"], [0], "カタカナのことばでは「ー」を使うよ。"),
      reorderQuestion(unitId, 3, 9, "「ハンバーグ」を作る順にならべよう。", ["グ", "ハ", "バ", "ー", "ン"], [[1, 4, 2, 3, 0]], "ハ、ン、バ、ー、グ、の順だよ。"),
      chooseQuestion(unitId, 3, 10, "「アイスクリーム」に長くのばす記号は いくつ？", ["1つ", "2つ", "3つ", "なし"], [0], "「クリーム」の中にある「ー」を数えよう。"),
    ]),
  ],
});
