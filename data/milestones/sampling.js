export function getMilestoneQuestionPool(challenge) {
  if (challenge.subjectId === "programming") {
    return challenge.puzzleSet && Array.isArray(challenge.puzzleSet.puzzles)
      ? challenge.puzzleSet.puzzles
      : [];
  }
  return Array.isArray(challenge.questionPool) ? challenge.questionPool : [];
}

function shuffle(items, random) {
  for (let index = items.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [items[index], items[swapIndex]] = [items[swapIndex], items[index]];
  }
  return items;
}

function hasSameQuestionSet(first, second) {
  if (!Array.isArray(first) || first.length !== second.length) {
    return false;
  }
  const firstIds = first.map((question) => question.id).sort();
  const secondIds = second.slice().sort();
  return firstIds.every((id, index) => id === secondIds[index]);
}

export function selectMilestoneQuestions(challenge, previousQuestionIds = [], random = Math.random) {
  const pool = getMilestoneQuestionPool(challenge);
  if (
    pool.length !== 20
    || pool.some((question) => !question || typeof question.id !== "string" || question.id.length === 0)
    || new Set(pool.map((question) => question.id)).size !== pool.length
  ) {
    throw new Error(`Milestone ${challenge.id} must have 20 uniquely identified questions.`);
  }
  if (!Number.isInteger(challenge.questionCount) || challenge.questionCount !== 10) {
    throw new Error(`Milestone ${challenge.id} must select 10 questions.`);
  }

  const selected = [];
  if (Array.isArray(challenge.samplingGroups) && challenge.samplingGroups.length > 0) {
    for (const group of challenge.samplingGroups) {
      if (
        !group
        || typeof group.id !== "string"
        || !Number.isInteger(group.count)
        || group.count < 1
      ) {
        throw new Error(`Invalid sampling group in milestone ${challenge.id}.`);
      }
      const groupPool = pool.filter((question) => question.samplingGroup === group.id);
      if (groupPool.length < group.count) {
        throw new Error(`Sampling group ${group.id} is too small in milestone ${challenge.id}.`);
      }
      selected.push(...shuffle(groupPool.slice(), random).slice(0, group.count));
    }
    if (selected.length !== challenge.questionCount) {
      throw new Error(`Sampling quotas do not equal 10 in milestone ${challenge.id}.`);
    }
  } else {
    selected.push(...shuffle(pool.slice(), random).slice(0, challenge.questionCount));
  }

  if (hasSameQuestionSet(selected, previousQuestionIds)) {
    const selectedIds = new Set(selected.map((question) => question.id));
    let replaced = false;
    for (const group of challenge.samplingGroups || []) {
      const groupPool = pool.filter((question) => question.samplingGroup === group.id);
      const replacement = groupPool.find((question) => !selectedIds.has(question.id));
      const selectedIndex = selected.findIndex((question) => question.samplingGroup === group.id);
      if (replacement && selectedIndex >= 0) {
        selectedIds.delete(selected[selectedIndex].id);
        selected[selectedIndex] = replacement;
        replaced = true;
        break;
      }
    }
    if (!replaced) {
      const replacement = pool.find((question) => !selectedIds.has(question.id));
      if (!replacement) {
        throw new Error(`Milestone ${challenge.id} has no alternate question set.`);
      }
      selected[selected.length - 1] = replacement;
    }
  }

  if (hasSameQuestionSet(selected, previousQuestionIds)) {
    throw new Error(`Milestone ${challenge.id} selected the previous question set twice.`);
  }
  return shuffle(selected, random);
}
