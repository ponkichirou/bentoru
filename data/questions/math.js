const additionSubtractionStages = [
  { id: "math-stage-1", number: 1, title: "10までのけいさん", description: "まずは10までのたし算・ひき算", generator: "within-10", answerMax: 10 },
  { id: "math-stage-2", number: 2, title: "20までのけいさん", description: "くり上がり・くり下がりのない計算", generator: "within-20-no-carry" },
  { id: "math-stage-3", number: 3, title: "くり上がり・くり下がり", description: "10をこえるたし算・ひき算", generator: "carry-borrow" },
  { id: "math-stage-4", number: 4, title: "たし算・ひき算ミックス", description: "2つのけいさんをつなげよう", generator: "mixed-chain" },
  { id: "math-stage-5", number: 5, title: "文章題・□に入る数", description: "もんだいを読んで考えるチャレンジ", generator: "word-and-missing" },
];

export const MATH_QUESTION_SETS = Object.freeze({
  "addition-subtraction-within-20": {
    id: "addition-subtraction-within-20",
    questionsPerStage: 10,
    stages: additionSubtractionStages,
  },
});

export function getMathQuestionSet(contentId) {
  return MATH_QUESTION_SETS[contentId] || null;
}

const MAX_ANSWER = 20;

function randomInteger(minimum, maximum) {
  return Math.floor(Math.random() * (maximum - minimum + 1)) + minimum;
}

function shuffle(items) {
  for (let index = items.length - 1; index > 0; index -= 1) {
    const swapIndex = randomInteger(0, index);
    [items[index], items[swapIndex]] = [items[swapIndex], items[index]];
  }

  return items;
}

function createArithmeticQuestion(first, operator, second) {
  const answer = operator === "+" ? first + second : first - second;
  return {
    kind: "equation",
    first,
    second,
    operator,
    answer,
    equationResult: answer,
    unknownPosition: "result",
  };
}

function createArithmeticQuestionForStage(generator, operator) {
  while (true) {
    let first;
    let second;

    if (generator === "within-10") {
      first = randomInteger(0, 10);
      second = operator === "+"
        ? randomInteger(0, 10)
        : randomInteger(0, first);
      if (operator === "+" && first + second > 10) {
        continue;
      }
    } else if (generator === "within-20-no-carry") {
      first = operator === "+" ? randomInteger(1, 19) : randomInteger(1, MAX_ANSWER);
      second = operator === "+"
        ? randomInteger(1, Math.min(19, MAX_ANSWER - first))
        : randomInteger(0, first);
      if (operator === "+") {
        const unitsTotal = (first % 10) + (second % 10);
        if (unitsTotal >= 10) {
          continue;
        }
      } else if ((first % 10) < (second % 10)) {
        continue;
      }
    } else if (generator === "carry-borrow" && operator === "+") {
      first = randomInteger(1, 9);
      second = randomInteger(1, Math.min(9, MAX_ANSWER - first));
      if ((first % 10) + (second % 10) < 10) {
        continue;
      }
    } else if (generator === "carry-borrow") {
      first = randomInteger(10, MAX_ANSWER);
      second = randomInteger(1, Math.min(9, first));
      if ((first % 10) >= (second % 10)) {
        continue;
      }
    } else if (operator === "+") {
      first = randomInteger(0, MAX_ANSWER);
      second = randomInteger(0, MAX_ANSWER - first);
    } else {
      first = randomInteger(0, MAX_ANSWER);
      second = randomInteger(0, first);
    }

    return createArithmeticQuestion(first, operator, second);
  }
}

function createMixedQuestion(firstOperator, secondOperator) {
  let first;
  let second;
  let third;
  let subtotal;

  if (firstOperator === "+") {
    first = randomInteger(1, 10);
    second = randomInteger(1, MAX_ANSWER - first);
    subtotal = first + second;
    third = randomInteger(1, subtotal);
  } else {
    first = randomInteger(3, MAX_ANSWER);
    second = randomInteger(1, first - 1);
    subtotal = first - second;
    third = randomInteger(1, Math.min(10, MAX_ANSWER - subtotal));
  }

  const answer = secondOperator === "+" ? subtotal + third : subtotal - third;
  return {
    kind: "chain",
    first,
    second,
    third,
    firstOperator,
    secondOperator,
    answer,
    equationResult: answer,
    unknownPosition: "result",
  };
}

function createMissingQuestion(operator) {
  let first;
  let second;
  if (operator === "+") {
    first = randomInteger(1, MAX_ANSWER - 1);
    second = randomInteger(1, MAX_ANSWER - first);
  } else {
    first = randomInteger(2, MAX_ANSWER);
    second = randomInteger(1, first);
  }

  const unknownPosition = Math.random() < 0.5 ? "first" : "second";
  const answer = unknownPosition === "first" ? first : second;
  const equationResult = operator === "+" ? first + second : first - second;
  return {
    kind: "missing",
    first,
    second,
    operator,
    answer,
    equationResult,
    unknownPosition,
  };
}

function createWordQuestion(operator) {
  let first;
  let second;
  let text;
  if (operator === "+") {
    first = randomInteger(1, 10);
    second = randomInteger(1, Math.min(10, MAX_ANSWER - first));
    text = `こうえんに ${first}にん いたよ。${second}にん きたら、ぜんぶで なんにん？`;
  } else {
    first = randomInteger(2, MAX_ANSWER);
    second = randomInteger(1, Math.min(10, first));
    text = `りんごが ${first}こ あったよ。${second}こ たべたら、のこりは なんこ？`;
  }

  return {
    kind: "word",
    first,
    second,
    operator,
    answer: operator === "+" ? first + second : first - second,
    text,
  };
}

function questionKey(question) {
  if (question.kind === "chain") {
    return `chain:${question.first}:${question.firstOperator}:${question.second}:${question.secondOperator}:${question.third}`;
  }
  if (question.kind === "missing") {
    return `missing:${question.operator}:${question.first}:${question.second}:${question.unknownPosition}`;
  }
  if (question.kind === "word") {
    return `word:${question.operator}:${question.first}:${question.second}`;
  }
  if (question.operator === "+") {
    return `+${Math.min(question.first, question.second)}:${Math.max(question.first, question.second)}`;
  }
  return `-${question.first}:${question.second}`;
}

function appendUniqueQuestions(questions, seenQuestions, count, makeQuestion) {
  let added = 0;
  while (added < count) {
    const question = makeQuestion();
    const key = questionKey(question);
    if (!seenQuestions.has(key)) {
      seenQuestions.add(key);
      questions.push(question);
      added += 1;
    }
  }
}

function createAnswerOptions(correctAnswer, maximumAnswer) {
  const options = new Set([correctAnswer]);
  const nearbyOptions = shuffle([-3, -2, -1, 1, 2, 3]
    .map((offset) => correctAnswer + offset)
    .filter((answer) => answer >= 0 && answer <= maximumAnswer));

  for (const answer of nearbyOptions) {
    if (options.size === 4) {
      break;
    }

    options.add(answer);
  }

  while (options.size < 4) {
    options.add(randomInteger(0, maximumAnswer));
  }

  return shuffle(Array.from(options));
}

export function createMathQuestionSet(contentId, stageNumber) {
  const questionSet = getMathQuestionSet(contentId);
  if (!questionSet) {
    throw new Error(`Unknown math question set: ${contentId}`);
  }

  const stage = questionSet.stages.find((item) => item.number === stageNumber);
  if (!stage) {
    throw new Error(`Unknown math stage ${stageNumber} in question set: ${contentId}`);
  }

  const questionCount = stage.questionCount || questionSet.questionsPerStage;
  const questions = [];
  const seenQuestions = new Set();

  if (stage.generator === "within-10" || stage.generator === "within-20-no-carry" || stage.generator === "carry-borrow") {
    const additionCount = Math.ceil(questionCount / 2);
    const subtractionCount = Math.floor(questionCount / 2);
    ["+", "-"].forEach((operator) => {
      appendUniqueQuestions(
        questions,
        seenQuestions,
        operator === "+" ? additionCount : subtractionCount,
        () => createArithmeticQuestionForStage(stage.generator, operator),
      );
    });
  } else if (stage.generator === "mixed-chain") {
    const firstPatternCount = Math.ceil(questionCount / 2);
    const secondPatternCount = Math.floor(questionCount / 2);
    appendUniqueQuestions(questions, seenQuestions, firstPatternCount, () => createMixedQuestion("+", "-"));
    appendUniqueQuestions(questions, seenQuestions, secondPatternCount, () => createMixedQuestion("-", "+"));
  } else if (stage.generator === "word-and-missing") {
    const missingCount = Math.ceil(questionCount / 2);
    appendUniqueQuestions(questions, seenQuestions, Math.ceil(missingCount / 2), () => createMissingQuestion("+"));
    appendUniqueQuestions(questions, seenQuestions, Math.floor(missingCount / 2), () => createMissingQuestion("-"));
    appendUniqueQuestions(questions, seenQuestions, Math.floor((questionCount - missingCount) / 2), () => createWordQuestion("+"));
    appendUniqueQuestions(questions, seenQuestions, Math.ceil((questionCount - missingCount) / 2), () => createWordQuestion("-"));
  } else {
    throw new Error(`Unknown math stage generator: ${stage.generator}`);
  }

  const options = shuffle(questions).map((question) => ({
    ...question,
    options: createAnswerOptions(question.answer, stage.answerMax || MAX_ANSWER),
  }));
  return { questions: options, questionCount, stage };
}
