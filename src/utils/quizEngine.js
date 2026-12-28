export const ROUND_SIZE = 5
export const CHOICE_COUNT = 4
export const CONFETTI_MIN_SCORE = 3

export function shuffle(items, rng = Math.random) {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export function buildRound(
  pool,
  seenIds = [],
  roundSize = ROUND_SIZE,
  rng = Math.random
) {
  const count = Math.min(roundSize, pool.length)
  const seenSet = new Set(seenIds)
  const unseen = pool.filter((item) => !seenSet.has(item.id))
  const seen = pool.filter((item) => seenSet.has(item.id))

  let selected
  let nextSeenIds

  if (unseen.length >= count) {
    selected = shuffle(unseen, rng).slice(0, count)
    nextSeenIds = [...seenIds, ...selected.map((q) => q.id)]
  } else {
    const pickedUnseen = shuffle(unseen, rng)
    const remainingNeeded = count - pickedUnseen.length
    const topUp = shuffle(seen, rng).slice(0, remainingNeeded)
    selected = shuffle([...pickedUnseen, ...topUp], rng)
    // Reset cycle history to only the freshly wrapped items so future rounds keep rotating
    nextSeenIds = topUp.map((q) => q.id)
  }

  return { questions: selected, nextSeenIds }
}

export function buildChoices(
  question,
  pool,
  choiceCount = CHOICE_COUNT,
  rng = Math.random
) {
  const distractors = shuffle(
    pool.filter((item) => item.id !== question.id),
    rng
  ).slice(0, Math.max(0, choiceCount - 1))

  return shuffle([question, ...distractors], rng).map((item) => ({
    id: item.id,
    label: item.name,
  }))
}

export function createInitialQuizState(pool, seenIds = [], rng = Math.random) {
  const { questions, nextSeenIds } = buildRound(pool, seenIds, ROUND_SIZE, rng)
  const firstQuestion = questions[0]

  return {
    phase: 'answering',
    questions,
    currentIndex: 0,
    choices: firstQuestion
      ? buildChoices(firstQuestion, pool, CHOICE_COUNT, rng)
      : [],
    eliminatedIds: [],
    selectedId: null,
    score: 0,
    firstTryCount: 0,
    results: [],
    seenIds: nextSeenIds,
    showConfetti: false,
  }
}

export function quizReducer(state, action) {
  switch (action.type) {
    case 'SELECT_OPTION': {
      if (state.phase !== 'answering' && state.phase !== 'wrong_first') {
        return state
      }

      const { optionId } = action
      if (state.eliminatedIds.includes(optionId)) {
        return state
      }

      const currentQuestion = state.questions[state.currentIndex]
      if (!currentQuestion) {
        return state
      }

      const isCorrect = optionId === currentQuestion.id

      if (isCorrect) {
        const isFirstTry = state.phase === 'answering'
        return {
          ...state,
          phase: 'revealed_correct',
          selectedId: optionId,
          score: state.score + 1,
          firstTryCount: state.firstTryCount + (isFirstTry ? 1 : 0),
          results: [
            ...state.results,
            {
              id: currentQuestion.id,
              outcome: isFirstTry ? 'first_try' : 'second_try',
            },
          ],
        }
      }

      if (state.phase === 'answering') {
        return {
          ...state,
          phase: 'wrong_first',
          selectedId: optionId,
          eliminatedIds: [...state.eliminatedIds, optionId],
        }
      }

      return {
        ...state,
        phase: 'revealed_miss',
        selectedId: optionId,
        eliminatedIds: [...state.eliminatedIds, optionId],
        results: [
          ...state.results,
          { id: currentQuestion.id, outcome: 'missed' },
        ],
      }
    }

    case 'NEXT_QUESTION': {
      if (
        state.phase !== 'wrong_first' &&
        state.phase !== 'revealed_correct' &&
        state.phase !== 'revealed_miss'
      ) {
        return state
      }

      const currentQuestion = state.questions[state.currentIndex]
      const results =
        state.phase === 'wrong_first' && currentQuestion
          ? [...state.results, { id: currentQuestion.id, outcome: 'skipped' }]
          : state.results

      const nextIndex = state.currentIndex + 1

      if (nextIndex >= state.questions.length) {
        return {
          ...state,
          phase: 'complete',
          selectedId: null,
          eliminatedIds: [],
          results,
          showConfetti: state.score >= CONFETTI_MIN_SCORE,
        }
      }

      const pool = action.pool ?? state.questions
      const rng = action.rng ?? Math.random
      const nextQuestion = state.questions[nextIndex]

      return {
        ...state,
        phase: 'answering',
        currentIndex: nextIndex,
        choices: buildChoices(nextQuestion, pool, CHOICE_COUNT, rng),
        eliminatedIds: [],
        selectedId: null,
        results,
      }
    }

    case 'PLAY_AGAIN': {
      const pool = action.pool ?? state.questions
      const rng = action.rng ?? Math.random
      return createInitialQuizState(pool, state.seenIds, rng)
    }

    default:
      return state
  }
}
