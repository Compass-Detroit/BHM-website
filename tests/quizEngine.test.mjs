import { describe, it } from 'node:test'
import assert from 'node:assert/strict'

import {
  CHOICE_COUNT,
  CONFETTI_MIN_SCORE,
  ROUND_SIZE,
  buildChoices,
  buildRound,
  createInitialQuizState,
  quizReducer,
  shuffle,
} from '../src/utils/quizEngine.js'

function createSeededRng(seed = 42) {
  let state = seed >>> 0
  return () => {
    state = (1664525 * state + 1013904223) >>> 0
    return state / 0x100000000
  }
}

const MOCK_POOL = Array.from({ length: 12 }, (_, index) => ({
  id: `pioneer-${index + 1}`,
  name: `Pioneer ${index + 1}`,
  era: `19${60 + index}s`,
  technology: `Tech ${index + 1}`,
  question: `Who created Tech ${index + 1}?`,
  hint: `Hint for Pioneer ${index + 1}`,
  reinforcement: `Pioneer ${index + 1} transformed computing.`,
}))

describe('quizEngine', () => {
  it('exports expected default constants', () => {
    assert.equal(ROUND_SIZE, 5)
    assert.equal(CHOICE_COUNT, 4)
    assert.equal(CONFETTI_MIN_SCORE, 3)
  })

  it('shuffle does not mutate the source array', () => {
    const input = [1, 2, 3, 4, 5]
    const output = shuffle(input, createSeededRng(7))
    assert.deepEqual(input, [1, 2, 3, 4, 5])
    assert.deepEqual([...output].sort(), input)
  })

  it('buildRound prioritizes unseen questions and wraps cleanly without duplicates', () => {
    const rng = createSeededRng(101)
    const round1 = buildRound(MOCK_POOL, [], ROUND_SIZE, rng)
    assert.equal(round1.questions.length, 5)
    assert.equal(new Set(round1.questions.map((q) => q.id)).size, 5)
    assert.equal(round1.nextSeenIds.length, 5)

    const round2 = buildRound(MOCK_POOL, round1.nextSeenIds, ROUND_SIZE, rng)
    const r1Ids = new Set(round1.questions.map((q) => q.id))
    assert.equal(round2.questions.length, 5)
    assert.equal(
      round2.questions.filter((q) => r1Ids.has(q.id)).length,
      0,
      'Round 2 should pick exclusively from the 7 remaining unseen pioneers'
    )
    assert.equal(round2.nextSeenIds.length, 10)

    // Only 2 unseen remain; round 3 must include both unseen + 3 distinct wrapped items
    const round3 = buildRound(MOCK_POOL, round2.nextSeenIds, ROUND_SIZE, rng)
    const seenBeforeR3 = new Set(round2.nextSeenIds)
    const unseenRemaining = MOCK_POOL.filter(
      (q) => !seenBeforeR3.has(q.id)
    ).map((q) => q.id)
    const r3Ids = round3.questions.map((q) => q.id)
    assert.equal(r3Ids.length, 5)
    assert.equal(
      new Set(r3Ids).size,
      5,
      'Wrapped round must have no duplicates'
    )
    for (const id of unseenRemaining) {
      assert.ok(r3Ids.includes(id), `Expected unseen pioneer ${id} in round 3`)
    }
  })

  it('buildChoices returns 4 unique choices always containing the correct pioneer', () => {
    const rng = createSeededRng(202)
    for (const question of MOCK_POOL) {
      const choices = buildChoices(question, MOCK_POOL, CHOICE_COUNT, rng)
      assert.equal(choices.length, 4)
      assert.equal(new Set(choices.map((c) => c.id)).size, 4)
      assert.ok(
        choices.some((c) => c.id === question.id && c.label === question.name)
      )
    }
  })

  it('awards score and firstTryCount on 1st-attempt correct answer', () => {
    const state = createInitialQuizState(MOCK_POOL, [], createSeededRng(11))
    const current = state.questions[0]

    const next = quizReducer(state, {
      type: 'SELECT_OPTION',
      optionId: current.id,
    })

    assert.equal(next.phase, 'revealed_correct')
    assert.equal(next.score, 1)
    assert.equal(next.firstTryCount, 1)
    assert.deepEqual(next.results, [{ id: current.id, outcome: 'first_try' }])
  })

  it('handles 1st wrong guess, ignores duplicate click, and awards 2nd-attempt correct without firstTryCount', () => {
    const state = createInitialQuizState(MOCK_POOL, [], createSeededRng(12))
    const current = state.questions[0]
    const wrongChoice = state.choices.find((c) => c.id !== current.id)

    const afterWrong1 = quizReducer(state, {
      type: 'SELECT_OPTION',
      optionId: wrongChoice.id,
    })
    assert.equal(afterWrong1.phase, 'wrong_first')
    assert.equal(afterWrong1.score, 0)
    assert.deepEqual(afterWrong1.eliminatedIds, [wrongChoice.id])

    // Duplicate click on already-eliminated option is a no-op
    const afterDuplicate = quizReducer(afterWrong1, {
      type: 'SELECT_OPTION',
      optionId: wrongChoice.id,
    })
    assert.strictEqual(afterDuplicate, afterWrong1)

    // Correct on 2nd attempt
    const afterCorrect2 = quizReducer(afterWrong1, {
      type: 'SELECT_OPTION',
      optionId: current.id,
    })
    assert.equal(afterCorrect2.phase, 'revealed_correct')
    assert.equal(afterCorrect2.score, 1)
    assert.equal(afterCorrect2.firstTryCount, 0)
    assert.deepEqual(afterCorrect2.results, [
      { id: current.id, outcome: 'second_try' },
    ])
  })

  it('transitions to revealed_miss on 2nd wrong guess and ignores further option clicks', () => {
    const state = createInitialQuizState(MOCK_POOL, [], createSeededRng(13))
    const current = state.questions[0]
    const wrongChoices = state.choices.filter((c) => c.id !== current.id)

    const afterWrong1 = quizReducer(state, {
      type: 'SELECT_OPTION',
      optionId: wrongChoices[0].id,
    })
    const afterWrong2 = quizReducer(afterWrong1, {
      type: 'SELECT_OPTION',
      optionId: wrongChoices[1].id,
    })

    assert.equal(afterWrong2.phase, 'revealed_miss')
    assert.equal(afterWrong2.score, 0)
    assert.deepEqual(afterWrong2.results, [
      { id: current.id, outcome: 'missed' },
    ])

    // Clicking another option once revealed is ignored
    const afterExtraClick = quizReducer(afterWrong2, {
      type: 'SELECT_OPTION',
      optionId: current.id,
    })
    assert.strictEqual(afterExtraClick, afterWrong2)
  })

  it('allows skipping directly to next question from wrong_first', () => {
    const state = createInitialQuizState(MOCK_POOL, [], createSeededRng(14))
    const current = state.questions[0]
    const wrongChoice = state.choices.find((c) => c.id !== current.id)

    const afterWrong1 = quizReducer(state, {
      type: 'SELECT_OPTION',
      optionId: wrongChoice.id,
    })
    const afterSkip = quizReducer(afterWrong1, {
      type: 'NEXT_QUESTION',
      pool: MOCK_POOL,
      rng: createSeededRng(15),
    })

    assert.equal(afterSkip.phase, 'answering')
    assert.equal(afterSkip.currentIndex, 1)
    assert.deepEqual(afterSkip.eliminatedIds, [])
    assert.deepEqual(afterSkip.results, [
      { id: current.id, outcome: 'skipped' },
    ])
  })

  it('completes round with showConfetti true when score >= 3 and false when score < 3', () => {
    const runRound = (correctCount) => {
      const rng = createSeededRng(99)
      let state = createInitialQuizState(MOCK_POOL, [], rng)
      for (let i = 0; i < ROUND_SIZE; i++) {
        const current = state.questions[state.currentIndex]
        if (i < correctCount) {
          state = quizReducer(state, {
            type: 'SELECT_OPTION',
            optionId: current.id,
          })
        } else {
          const wrongs = state.choices.filter((c) => c.id !== current.id)
          state = quizReducer(state, {
            type: 'SELECT_OPTION',
            optionId: wrongs[0].id,
          })
          state = quizReducer(state, {
            type: 'SELECT_OPTION',
            optionId: wrongs[1].id,
          })
        }
        state = quizReducer(state, {
          type: 'NEXT_QUESTION',
          pool: MOCK_POOL,
          rng,
        })
      }
      return state
    }

    const passing = runRound(3)
    assert.equal(passing.phase, 'complete')
    assert.equal(passing.score, 3)
    assert.equal(passing.showConfetti, true)
    assert.equal(passing.results.length, 5)

    // Selecting option while complete is ignored
    assert.strictEqual(
      quizReducer(passing, { type: 'SELECT_OPTION', optionId: 'pioneer-1' }),
      passing
    )

    const belowThreshold = runRound(2)
    assert.equal(belowThreshold.phase, 'complete')
    assert.equal(belowThreshold.score, 2)
    assert.equal(belowThreshold.showConfetti, false)

    // PLAY_AGAIN starts fresh round carrying forward seenIds
    const replayed = quizReducer(passing, {
      type: 'PLAY_AGAIN',
      pool: MOCK_POOL,
      rng: createSeededRng(100),
    })
    assert.equal(replayed.phase, 'answering')
    assert.equal(replayed.currentIndex, 0)
    assert.equal(replayed.score, 0)
    assert.equal(replayed.firstTryCount, 0)
    assert.deepEqual(replayed.results, [])
    assert.equal(replayed.seenIds.length, 10)
  })
})
