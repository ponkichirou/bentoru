const RESPONSE_TYPES = new Set([
  "single-choice",
  "multi-choice",
  "reorder",
  "fill-blank",
  "text-evidence-choice",
]);

function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function validateContentText(value, path) {
  if (typeof value === "string" && value.trim().length > 0) {
    return;
  }
  if (
    Array.isArray(value)
    && value.length > 0
    && value.every((segment) => (
      typeof segment === "string"
      || (isRecord(segment) && typeof segment.text === "string" && segment.text.length > 0)
      || (
        isRecord(segment)
        && typeof segment.base === "string"
        && segment.base.length > 0
        && typeof segment.reading === "string"
        && segment.reading.length > 0
      )
    ))
  ) {
    return;
  }
  throw new Error(`Invalid Japanese content text at ${path}.`);
}

function getVisibleContentText(value) {
  if (typeof value === "string") {
    return value;
  }
  if (!Array.isArray(value)) {
    return "";
  }
  return value.map((segment) => {
    if (typeof segment === "string") {
      return segment;
    }
    if (isRecord(segment) && typeof segment.text === "string") {
      return segment.text;
    }
    return isRecord(segment) && typeof segment.base === "string" ? segment.base : "";
  }).join("");
}

function validateOptions(part, path) {
  if (!Array.isArray(part.options) || part.options.length < 2) {
    throw new Error(`Japanese response options are missing at ${path}.`);
  }
  const optionIds = new Set();
  const visibleLabels = new Set();
  part.options.forEach((option, index) => {
    if (
      !isRecord(option)
      || typeof option.id !== "string"
      || option.id.trim().length === 0
      || optionIds.has(option.id)
    ) {
      throw new Error(`Invalid Japanese option ID at ${path}/${index}.`);
    }
    validateContentText(option.label, `${path}/${option.id}`);
    const visibleLabel = getVisibleContentText(option.label).normalize("NFKC").replace(/\s+/g, "");
    if (visibleLabels.has(visibleLabel)) {
      throw new Error(`Duplicate visible Japanese option at ${path}/${option.id}.`);
    }
    visibleLabels.add(visibleLabel);
    optionIds.add(option.id);
  });
  return optionIds;
}

function validateResponsePart(part, path, materialIds) {
  if (
    !isRecord(part)
    || typeof part.id !== "string"
    || part.id.trim().length === 0
    || typeof part.label !== "string"
    || part.label.trim().length === 0
    || !RESPONSE_TYPES.has(part.type)
  ) {
    throw new Error(`Invalid Japanese response part at ${path}.`);
  }

  if (part.type === "single-choice") {
    const optionIds = validateOptions(part, path);
    if (
      !Array.isArray(part.acceptedOptionIds)
      || part.acceptedOptionIds.length === 0
      || part.acceptedOptionIds.some((id) => !optionIds.has(id))
    ) {
      throw new Error(`Invalid accepted choices at ${path}.`);
    }
    return;
  }

  if (part.type === "multi-choice") {
    const optionIds = validateOptions(part, path);
    if (
      !Array.isArray(part.acceptedOptionSets)
      || part.acceptedOptionSets.length === 0
      || part.acceptedOptionSets.some((set) => (
        !Array.isArray(set)
        || set.length === 0
        || set.some((id) => !optionIds.has(id))
      ))
      || !Number.isInteger(part.minSelections)
      || part.minSelections < 1
      || part.minSelections > part.options.length
      || !Number.isInteger(part.maxSelections)
      || part.maxSelections < part.minSelections
      || part.maxSelections > part.options.length
    ) {
      throw new Error(`Invalid multi-choice contract at ${path}.`);
    }
    return;
  }

  if (part.type === "reorder") {
    if (
      !Array.isArray(part.items)
      || part.items.length < 2
      || part.items.some((item) => (
        !isRecord(item)
        || typeof item.id !== "string"
        || item.id.trim().length === 0
      ))
    ) {
      throw new Error(`Invalid reorder items at ${path}.`);
    }
    const itemIds = new Set(part.items.map((item) => item.id));
    if (itemIds.size !== part.items.length) {
      throw new Error(`Duplicate reorder item at ${path}.`);
    }
    part.items.forEach((item) => validateContentText(item.label, `${path}/${item.id}`));
    const requiredItemCount = part.requiredItemCount === undefined
      ? itemIds.size
      : part.requiredItemCount;
    if (
      (part.requiredItemCount !== undefined
        && (!Number.isInteger(requiredItemCount)
          || requiredItemCount < 1
          || requiredItemCount >= itemIds.size))
      || !Array.isArray(part.acceptedOrders)
      || part.acceptedOrders.length === 0
      || part.acceptedOrders.some((order) => (
        !Array.isArray(order)
        || order.length !== requiredItemCount
        || new Set(order).size !== requiredItemCount
        || order.some((id) => !itemIds.has(id))
      ))
    ) {
      throw new Error(`Invalid accepted ordering at ${path}.`);
    }
    return;
  }

  if (part.type === "fill-blank") {
    if (
      !Array.isArray(part.slots)
      || part.slots.length === 0
      || part.slots.some((slot) => (
        !isRecord(slot)
        || typeof slot.id !== "string"
        || !Array.isArray(slot.acceptedAnswers)
        || slot.acceptedAnswers.length === 0
        || slot.acceptedAnswers.some((answer) => typeof answer !== "string" || !answer.trim())
      ))
    ) {
      throw new Error(`Invalid fill-blank contract at ${path}.`);
    }
    const slotIds = new Set(part.slots.map((slot) => slot.id));
    if (slotIds.size !== part.slots.length) {
      throw new Error(`Duplicate fill-blank slot at ${path}.`);
    }
    return;
  }

  if (
    !Array.isArray(part.options)
    || part.options.length === 0
    || !Array.isArray(part.acceptedOptionIds)
    || part.acceptedOptionIds.length === 0
    || part.options.some((option) => (
      !isRecord(option)
      || typeof option.id !== "string"
      || typeof option.materialId !== "string"
      || !materialIds.has(option.materialId)
      || typeof option.targetId !== "string"
    ))
  ) {
    throw new Error(`Invalid text-evidence contract at ${path}.`);
  }
  const optionIds = new Set(part.options.map((option) => option.id));
  if (
    optionIds.size !== part.options.length
    || part.acceptedOptionIds.some((id) => !optionIds.has(id))
  ) {
    throw new Error(`Unknown evidence answer at ${path}.`);
  }
  part.options.forEach((option, index) => {
    if (
      !isRecord(option)
      || typeof option.id !== "string"
      || option.id.trim().length === 0
      || typeof option.materialId !== "string"
      || typeof option.targetId !== "string"
    ) {
      throw new Error(`Invalid evidence option at ${path}/${index}.`);
    }
    validateContentText(option.label, `${path}/${option.id}`);
  });
  const targetIds = new Set();
  materialIds.forEach((material) => {
    material.paragraphs.forEach((paragraph) => {
      targetIds.add(paragraph.id);
      paragraph.sentences.forEach((sentence) => targetIds.add(sentence.id));
    });
  });
  if (part.options.some((option) => !targetIds.has(option.targetId))) {
    throw new Error(`Unknown evidence target at ${path}.`);
  }
  if (new Set(part.options.map((option) => option.id)).size !== part.options.length) {
    throw new Error(`Duplicate evidence option ID at ${path}.`);
  }
}

function validateMaterials(unitId, set) {
  const materials = set.materials === undefined ? [] : set.materials;
  if (!Array.isArray(materials)) {
    throw new Error(`Invalid Japanese materials in ${unitId}/${set.id}.`);
  }
  const ids = new Set();
  materials.forEach((material) => {
    if (
      !isRecord(material)
      || typeof material.id !== "string"
      || material.id.trim().length === 0
      || ids.has(material.id)
      || typeof material.title !== "string"
      || !Array.isArray(material.paragraphs)
      || material.paragraphs.length === 0
    ) {
      throw new Error(`Invalid Japanese material in ${unitId}/${set.id}.`);
    }
    ids.add(material.id);
    const targetIds = new Set();
    material.paragraphs.forEach((paragraph) => {
      if (
        !isRecord(paragraph)
        || typeof paragraph.id !== "string"
        || targetIds.has(paragraph.id)
        || !Array.isArray(paragraph.sentences)
        || paragraph.sentences.length === 0
      ) {
        throw new Error(`Invalid paragraph in ${unitId}/${material.id}.`);
      }
      targetIds.add(paragraph.id);
      paragraph.sentences.forEach((sentence) => {
        if (
          !isRecord(sentence)
          || typeof sentence.id !== "string"
          || targetIds.has(sentence.id)
        ) {
          throw new Error(`Invalid sentence in ${unitId}/${material.id}.`);
        }
        validateContentText(sentence.content, `${unitId}/${material.id}/${sentence.id}`);
        targetIds.add(sentence.id);
      });
    });
  });
  return materials;
}

export function text(value) {
  return { text: value };
}

export function ruby(base, reading) {
  return { base, reading };
}

export function choicePart(id, label, options, acceptedOptionIds) {
  return { id, label, type: "single-choice", options, acceptedOptionIds };
}

export function multiChoicePart(id, label, options, acceptedOptionSets, minSelections, maxSelections) {
  return {
    id,
    label,
    type: "multi-choice",
    options,
    acceptedOptionSets,
    minSelections,
    maxSelections,
  };
}

export function reorderPart(id, label, items, acceptedOrders, requiredItemCount) {
  const part = { id, label, type: "reorder", items, acceptedOrders };
  if (requiredItemCount !== undefined) {
    part.requiredItemCount = requiredItemCount;
  }
  return part;
}

export function fillBlankPart(id, label, slots) {
  return { id, label, type: "fill-blank", slots };
}

export function evidenceChoicePart(id, label, options, acceptedOptionIds) {
  return { id, label, type: "text-evidence-choice", options, acceptedOptionIds };
}

export function option(id, label) {
  return { id, label };
}

function createChoiceOptions(labels) {
  if (!Array.isArray(labels)) {
    throw new Error("Japanese choice labels must be an array.");
  }
  return labels.map((label, index) => option(`option-${index + 1}`, label));
}

function mapIndexesToIds(indexGroups) {
  const groups = Array.isArray(indexGroups[0]) ? indexGroups : [indexGroups];
  return groups.map((group) => group.map((index) => `option-${index + 1}`));
}

export function chooseQuestion(unitId, setNumber, number, prompt, labels, acceptedIndexes, hint, extra = {}) {
  return makeQuestion(unitId, setNumber, number, {
    prompt,
    responseParts: [
      choicePart(
        "answer",
        "答えをえらぼう",
        createChoiceOptions(labels),
        acceptedIndexes.map((index) => `option-${index + 1}`),
      ),
    ],
    hint,
    ...extra,
  });
}

export function multiSelectQuestion(
  unitId,
  setNumber,
  number,
  prompt,
  labels,
  acceptedIndexSets,
  hint,
  extra = {},
) {
  return makeQuestion(unitId, setNumber, number, {
    prompt,
    responseParts: [
      multiChoicePart(
        "answer",
        "あてはまるものをえらぼう",
        createChoiceOptions(labels),
        mapIndexesToIds(acceptedIndexSets),
        Math.min(...acceptedIndexSets.map((set) => set.length)),
        Math.max(...acceptedIndexSets.map((set) => set.length)),
      ),
    ],
    hint,
    ...extra,
  });
}

export function reorderQuestion(
  unitId,
  setNumber,
  number,
  prompt,
  labels,
  acceptedIndexOrders,
  hint,
  extra = {},
) {
  const { requiredItemCount, itemIds, ...questionExtra } = extra;
  const resolvedItemIds = itemIds || labels.map((_, index) => `item-${index + 1}`);
  if (
    !Array.isArray(resolvedItemIds)
    || resolvedItemIds.length !== labels.length
    || resolvedItemIds.some((id) => typeof id !== "string" || !id.trim())
  ) {
    throw new Error(`Invalid Japanese reorder item IDs for ${unitId}/${setNumber}/${number}.`);
  }
  const items = labels.map((label, index) => option(resolvedItemIds[index], label));
  return makeQuestion(unitId, setNumber, number, {
    prompt,
    responseParts: [
      reorderPart(
        "answer",
        requiredItemCount === undefined
          ? "上から順にならべよう"
          : "候補からえらんで順にならべよう",
        items,
        acceptedIndexOrders.map((order) => order.map((index) => resolvedItemIds[index])),
        requiredItemCount,
      ),
    ],
    hint,
    ...questionExtra,
  });
}

export function fillBlankQuestion(unitId, setNumber, number, prompt, slots, hint, extra = {}) {
  return makeQuestion(unitId, setNumber, number, {
    prompt,
    responseParts: [fillBlankPart("answer", "空らんをうめよう", slots)],
    hint,
    ...extra,
  });
}

export function makeQuestion(unitId, setNumber, number, {
  prompt,
  responseParts,
  hint,
  feedback = {
    correct: "できたね！",
    incorrect: "もう一度、問題と本文を見てみよう。",
  },
  materialId,
}) {
  const question = {
    id: `${unitId}-set-${String(setNumber).padStart(2, "0")}-q-${String(number).padStart(2, "0")}`,
    number,
    prompt,
    responseParts,
    hint,
    feedback,
  };
  if (materialId) {
    question.materialId = materialId;
  }
  return question;
}

export function makeSet(unitId, number, title, questions, materials = []) {
  return {
    id: `${unitId}-set-${String(number).padStart(2, "0")}`,
    number,
    title,
    questions,
    materials,
  };
}

export function createJapaneseQuestionSet({ id, unitId, sets }) {
  if (
    typeof id !== "string"
    || !id.trim()
    || typeof unitId !== "string"
    || !unitId.trim()
    || !Array.isArray(sets)
    || sets.length === 0
  ) {
    throw new Error("Invalid Japanese question-set metadata.");
  }

  const setIds = new Set();
  const questionIds = new Set();
  sets.forEach((set) => {
    if (
      !isRecord(set)
      || typeof set.id !== "string"
      || setIds.has(set.id)
      || !Number.isInteger(set.number)
      || set.number < 1
      || typeof set.title !== "string"
      || !Array.isArray(set.questions)
      || set.questions.length === 0
    ) {
      throw new Error(`Invalid Japanese question set: ${id}`);
    }
    setIds.add(set.id);
    const materials = validateMaterials(id, set);
    const materialIds = new Map(materials.map((material) => [material.id, material]));
    const numbers = new Set();
    set.questions.forEach((question) => {
      if (
        !isRecord(question)
        || typeof question.id !== "string"
        || questionIds.has(question.id)
        || !Number.isInteger(question.number)
        || question.number < 1
        || numbers.has(question.number)
        || typeof question.hint !== "string"
        || !question.hint.trim()
        || !isRecord(question.feedback)
        || typeof question.feedback.correct !== "string"
        || typeof question.feedback.incorrect !== "string"
        || !Array.isArray(question.responseParts)
        || question.responseParts.length === 0
        || (question.materialId !== undefined && !materialIds.has(question.materialId))
      ) {
        throw new Error(`Invalid Japanese question in ${id}/${set.id}.`);
      }
      validateContentText(question.prompt, `${id}/${question.id}/prompt`);
      const responsePartIds = new Set();
      question.responseParts.forEach((part, index) => {
        if (responsePartIds.has(part.id)) {
          throw new Error(`Duplicate Japanese response part ID in ${id}/${question.id}.`);
        }
        responsePartIds.add(part.id);
        if (
          part.type === "text-evidence-choice"
          && (
            typeof question.materialId !== "string"
            || part.options.some((option) => option.materialId !== question.materialId)
          )
        ) {
          throw new Error(`Evidence choices must reference the question material in ${id}/${question.id}.`);
        }
        validateResponsePart(part, `${id}/${question.id}/${index}`, materialIds);
      });
      numbers.add(question.number);
      questionIds.add(question.id);
    });
    const expectedNumbers = new Set(
      Array.from({ length: set.questions.length }, (_, index) => index + 1),
    );
    if (
      numbers.size !== expectedNumbers.size
      || Array.from(numbers).some((number) => !expectedNumbers.has(number))
    ) {
      throw new Error(`Japanese question numbers must be continuous in ${id}/${set.id}.`);
    }
  });

  return { id, unitId, sets };
}
