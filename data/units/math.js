export const PLAYABLE_MATH_UNIT_ID = "add-subtract-to-20";

export const MATH_UNITS = [
  { id: "numbers-to-20", grade: 1, name: "20までのかず", description: "かずをかぞえる・くらべる", available: false },
  { id: "add-subtract-to-10", grade: 1, name: "10までのたし算・ひき算", description: "たし算とひき算のきほん", available: false },
  {
    id: PLAYABLE_MATH_UNIT_ID,
    grade: 1,
    name: "20までのたし算・ひき算",
    description: "5つのステージにチャレンジ",
    available: true,
    activityType: "staged-math",
    contentId: "addition-subtraction-within-20",
  },
  { id: "carry-borrow-to-20", grade: 1, name: "くり上がり・くり下がり", description: "20までのけいさんをれんしゅう", available: false },
  { id: "clocks", grade: 1, name: "とけい", description: "とけいのよみかた", available: false },
  { id: "shapes-grade-1", grade: 1, name: "かたち", description: "いろいろなかたちを見つけよう", available: false },
  { id: "numbers-to-1000", grade: 2, name: "1000までの数", description: "大きな数のよみかた・あらわしかた", available: false },
  { id: "column-add-subtract", grade: 2, name: "たし算・ひき算のひっ算", description: "くらいをそろえてけいさん", available: false },
  { id: "multiplication-tables", grade: 2, name: "かけ算九九", description: "九九をおぼえてつかおう", available: false },
  { id: "length-and-capacity", grade: 2, name: "長さ・かさ", description: "ものの長さや水のりょう", available: false },
  { id: "time-grade-2", grade: 2, name: "時こくと時間", description: "時こくや時間のもとめかた", available: false, unlockAfterMilestoneId: "math-milestone-unit-10" },
  { id: "shapes-and-fractions", grade: 2, name: "かたち・分数のはじめ", description: "図形と分けかたを見てみよう", available: false, unlockAfterMilestoneId: "math-milestone-unit-10" },
];
