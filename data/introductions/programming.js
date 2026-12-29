const programmingIntroductions = [
  {
    id: "programming-intro-counted-repeat",
    title: "くり返しブロックってなあに？",
    explanation: "同じ動きを何回もするとき、回数を決めてまとめられるよ。",
    helpsWhen: "長い道を、少ないブロックですすみたいときに便利。",
    example: {
      label: "前へ進むを2回くり返す",
      blocks: [
        {
          icon: "↻",
          label: "2回くり返す",
          body: [{ icon: "↑", label: "前へ進む" }],
        },
      ],
    },
  },
  {
    id: "programming-intro-front-wall",
    title: "「もし〜なら」ブロックってなあに？",
    explanation: "まわりの様子を見て、合う動きをえらぶブロックだよ。",
    helpsWhen: "前に壁があるかどうかで、進み方を変えたいときに使うよ。",
    example: {
      label: "前に壁があるときだけ、右に曲がる",
      branches: {
        condition: "前に壁がある？",
        thenLabel: "あるとき",
        then: [{ icon: "↷", label: "右に曲がる" }],
        elseLabel: "ないとき",
        else: [{ icon: "↑", label: "前へ進む" }],
      },
    },
  },
  {
    id: "programming-intro-if-else",
    title: "「そうでなければ」も使ってみよう",
    explanation: "条件に合うときと、合わないときの動きを別々に決められるよ。",
    helpsWhen: "マークや色によって、ちがう道をえらびたいときに便利。",
    example: {
      label: "赤マークなら右、ちがったら左",
      branches: {
        condition: "赤マークの上にいる？",
        thenLabel: "そうなら",
        then: [{ icon: "↷", label: "右に曲がる" }],
        elseLabel: "そうでなければ",
        else: [{ icon: "↶", label: "左に曲がる" }],
      },
    },
  },
  {
    id: "programming-intro-debugging",
    title: "プログラムをテストして直そう",
    explanation: "実行して、どこで止まるかを見て、ブロックを直すよ。",
    helpsWhen: "思った道に進まないときは、順番や向きをたしかめよう。",
    example: {
      label: "テストして、まちがいを見つける",
      blocks: [
        { icon: "↑", label: "前へ進む" },
        { icon: "↶", label: "左に曲がる" },
        { icon: "★", label: "ゴールをたしかめる" },
      ],
    },
  },
  {
    id: "programming-intro-function-block",
    title: "自分だけのブロックを作ろう",
    explanation: "よく使う動きをまとめると、自分のFunction Blockとして何度もよべるよ。",
    helpsWhen: "同じ動きを何か所でも使いたいときに便利。",
    example: {
      label: "「まっすぐ2歩」をまとめる",
      blocks: [
        {
          icon: "◆",
          label: "まっすぐ2歩",
          body: [
            { icon: "↑", label: "前へ進む" },
            { icon: "↑", label: "前へ進む" },
          ],
        },
        { icon: "◆", label: "自分のブロックをよぶ" },
      ],
    },
  },
  {
    id: "programming-intro-nested-repeat",
    title: "くり返しの中にも入れられるよ",
    explanation: "くり返しブロックの中に、もうひとつくり返しを入れられるよ。",
    helpsWhen: "同じ長さの道を、何列も作りたいときに便利。",
    example: {
      label: "2歩すすむ動きを2列くり返す",
      blocks: [
        {
          icon: "↻",
          label: "2回くり返す",
          body: [
            {
              icon: "↻",
              label: "2回くり返す",
              body: [{ icon: "↑", label: "前へ進む" }],
            },
            { icon: "↷", label: "右に曲がる" },
          ],
        },
      ],
    },
  },
  {
    id: "programming-intro-parameterized-function-block",
    title: "数をわたせるブロック",
    explanation: "Function Blockによぶたびに数をわたすと、その数に合わせて動きを変えられるよ。",
    helpsWhen: "同じ動きを、ちがう歩数で使いたいときに便利。",
    example: {
      label: "ブロックをよぶ数と、動きの変化を見てみよう",
      interactive: {
        type: "numeric-parameter",
        functionName: "ラインウォーカー",
        parameter: {
          id: "steps",
          label: "歩数",
          unit: "歩",
          input: {
            type: "integer-range",
            min: 1,
            max: 5,
            step: 1,
            initialValue: 3,
          },
        },
        operation: {
          icon: "↑",
          label: "前へ進む",
          parameterSuffix: "だけ",
        },
        definitionNote: "ブロックの中に数を固定せず、よぶたびにもらった数を使うよ。",
        mapPreview: {
          type: "linear-grid-path",
          title: "わたした歩数のプレビュー",
          columns: 6,
          rows: 3,
          start: { x: 0, y: 1 },
          goal: { x: 5, y: 1 },
          direction: { x: 1, y: 0 },
          stepsPerValue: 1,
        },
      },
    },
  },
  {
    id: "programming-intro-counter-variable",
    title: "カウンターで数えよう",
    explanation: "変数は、星の数のように、あとから変わる数を入れておく箱だよ。",
    helpsWhen: "集めた星や得点を数えたいときに使うよ。",
    example: {
      label: "星をひろうとカウンターがふえる",
      blocks: [
        { icon: "0", label: "星カウンター：0こ" },
        { icon: "★", label: "星をひろう" },
        { icon: "1", label: "星カウンター：1こ" },
      ],
    },
  },
  {
    id: "programming-intro-numeric-condition",
    title: "数を見て道をえらぼう",
    explanation: "カウンターの数も、条件ブロックでたしかめられるよ。",
    helpsWhen: "星や得点がいくつあるかで、動きを変えたいときに使うよ。",
    example: {
      label: "星が2こ以上なら右、そうでなければ左",
      branches: {
        condition: "星カウンターは2こ以上？",
        thenLabel: "そうなら",
        then: [{ icon: "↷", label: "右に曲がる" }],
        elseLabel: "そうでなければ",
        else: [{ icon: "↶", label: "左に曲がる" }],
      },
    },
  },
  {
    id: "programming-intro-events",
    title: "きっかけで動くブロック",
    explanation: "イベントブロックは、決まったきっかけが起きたときに動くよ。",
    helpsWhen: "スタートしたときや、星をひろったときに動かしたいときに使うよ。",
    example: {
      label: "スタートしたときに前へ進む",
      blocks: [
        {
          icon: "▶",
          label: "スタートしたとき",
          body: [{ icon: "↑", label: "前へ進む" }],
        },
      ],
    },
  },
  {
    id: "programming-intro-messages",
    title: "仲間とメッセージを送り合おう",
    explanation: "主人公が合図を送ると、仲間は受け取った合図で動いて、主人公に返事を送れるよ。",
    helpsWhen: "仲間にドアを開けてもらい、「開いたよ」の返事を待ってから進みたいときに使うよ。",
    example: {
      label: "「橋を開けて」と送り、「開いたよ」を待つ",
      blocks: [
        {
          icon: "📨",
          label: "仲間のルール（あらかじめ設定）",
          body: [
            { icon: "📨", label: "主人公から「橋を開けて」を受け取る" },
            { icon: "🔓", label: "橋のドアを開ける" },
            { icon: "↩", label: "主人公へ「開いたよ」と返す" },
          ],
        },
        { icon: "⌛", label: "主人公が「開いたよ」を待つ" },
        { icon: "↑", label: "主人公が前へ進む" },
      ],
    },
  },
  {
    id: "programming-intro-repeat-until",
    title: "ゴールまでくり返すブロック",
    explanation: "条件までくり返すブロックは、決めた条件になるまで中の動きをくり返すよ。",
    helpsWhen: "ゴールまでの歩数が決まっていない道で使うと便利。",
    example: {
      label: "ゴールに着くまで前へ進む",
      blocks: [
        {
          icon: "🔁",
          label: "ゴールまでくり返す",
          body: [{ icon: "↑", label: "前へ進む" }],
        },
      ],
    },
  },
  {
    id: "programming-intro-timer",
    title: "待つ時間を決めよう",
    explanation: "待つブロックは、次の動きを始めるまでの時間を作るよ。",
    helpsWhen: "仲間の動きを待ったり、動く順番を見せたいときに使うよ。",
    example: {
      label: "少し待ってから前へ進む",
      blocks: [
        { icon: "⏱", label: "0.4秒まつ" },
        { icon: "↑", label: "前へ進む" },
      ],
    },
  },
  {
    id: "programming-intro-game-rules",
    title: "ゲームのルールを作ろう",
    explanation: "ゲームでは、集めたものや決めた条件で、道やドアの動きを変えられるよ。",
    helpsWhen: "星を集めたらドアが開く、というようなルールを作りたいときに使うよ。",
    example: {
      label: "星を集めたらドアを開ける",
      blocks: [
        { icon: "★", label: "星をひろう" },
        {
          icon: "🔢",
          label: "星が2こなら",
          body: [{ icon: "🔓", label: "ドアを開ける" }],
        },
      ],
    },
  },
];

export const PROGRAMMING_INTRODUCTIONS = Object.freeze(
  Object.fromEntries(programmingIntroductions.map((introduction) => [
    introduction.id,
    Object.freeze(introduction),
  ])),
);

export function getProgrammingIntroduction(introductionId) {
  return PROGRAMMING_INTRODUCTIONS[introductionId] || null;
}
