import { useEffect, useReducer, useRef } from 'react'
import { createPortal } from 'react-dom'
import PropTypes from 'prop-types'
import {
  FaArrowRight,
  FaCheck,
  FaLightbulb,
  FaRotateRight,
  FaTrophy,
  FaXmark,
} from 'react-icons/fa6'

import ConfettiBurst from '@/components/hero/ConfettiBurst'
import { PIONEERS_QUIZ } from '@/data/pioneersQuiz'
import {
  ROUND_SIZE,
  createInitialQuizState,
  quizReducer,
} from '@/utils/quizEngine'

const CHOICE_LETTERS = ['A', 'B', 'C', 'D']

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled]):not([tabindex="-1"])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ')

function MysterySilhouette() {
  return (
    <div className="flex size-full flex-col items-center justify-center rounded-2xl border-2 border-bhm-gold-400/70 bg-gradient-to-b from-bhm-black-800 to-bhm-black-950 p-4 text-center shadow-inner">
      <div className="relative flex size-32 items-center justify-center sm:size-40">
        <svg
          viewBox="0 0 120 120"
          className="size-full text-bhm-gold-500/35"
          aria-hidden="true"
        >
          <circle cx="60" cy="40" r="24" fill="currentColor" />
          <path d="M20 112c4-24 20-38 40-38s36 14 40 38Z" fill="currentColor" />
        </svg>
        <span
          aria-hidden="true"
          className="absolute flex size-14 items-center justify-center rounded-full border-2 border-primary-400 bg-bhm-black-950 font-montserrat text-3xl font-extrabold text-primary-400 shadow-lg"
        >
          ?
        </span>
      </div>
      <span className="mt-3 text-xs font-semibold uppercase tracking-widest text-bhm-gold-200">
        Mystery Pioneer
      </span>
    </div>
  )
}

function HeroQuizModal({ onClose, initialSeenIds = [], onSeenIdsChange }) {
  const [state, dispatch] = useReducer(quizReducer, initialSeenIds, (seenIds) =>
    createInitialQuizState(PIONEERS_QUIZ, seenIds)
  )

  const dialogRef = useRef(null)
  const closeButtonRef = useRef(null)
  const nextButtonRef = useRef(null)
  const hintCalloutRef = useRef(null)
  const questionHeadingRef = useRef(null)
  const completeHeadingRef = useRef(null)
  const hasMountedRef = useRef(false)

  const currentQuestion = state.questions[state.currentIndex]
  const isRevealed =
    state.phase === 'revealed_correct' || state.phase === 'revealed_miss'
  const isLastQuestion = state.currentIndex === state.questions.length - 1

  useEffect(() => {
    if (onSeenIdsChange) {
      onSeenIdsChange(state.seenIds)
    }
  }, [state.seenIds, onSeenIdsChange])

  // Lock body scroll & manage Escape + Tab focus trap
  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    closeButtonRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key !== 'Tab') return
      const container = dialogRef.current
      if (!container) return

      const focusable = Array.from(
        container.querySelectorAll(FOCUSABLE_SELECTOR)
      ).filter((el) => el.offsetParent !== null)

      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (!container.contains(document.activeElement)) {
        event.preventDefault()
        ;(event.shiftKey ? last : first).focus()
        return
      }

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [onClose])

  // Keep keyboard focus inside the modal across every state/question transition
  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true
      return
    }

    if (state.phase === 'wrong_first') {
      hintCalloutRef.current?.focus()
    } else if (isRevealed) {
      nextButtonRef.current?.focus()
    } else if (state.phase === 'complete') {
      completeHeadingRef.current?.focus()
    } else if (state.phase === 'answering') {
      questionHeadingRef.current?.focus()
    }
  }, [state.phase, isRevealed, state.currentIndex, currentQuestion?.id])

  const handleSelectOption = (optionId) => {
    dispatch({ type: 'SELECT_OPTION', optionId })
  }

  const handleNextQuestion = () => {
    dispatch({ type: 'NEXT_QUESTION', pool: PIONEERS_QUIZ })
  }

  const handlePlayAgain = () => {
    dispatch({ type: 'PLAY_AGAIN', pool: PIONEERS_QUIZ })
  }

  const renderQuestionStage = () => {
    if (!currentQuestion) return null

    return (
      <div
        key={currentQuestion.id}
        className="quiz-slide-in grid gap-6 md:grid-cols-[220px_1fr] md:items-start md:gap-8"
      >
        {/* Portrait reveal stage */}
        <div className="mx-auto flex w-48 flex-col items-center sm:w-52 md:w-full">
          <div className="quiz-card-stage aspect-square w-full">
            <div
              className={`quiz-card-inner ${isRevealed ? 'is-revealed' : ''}`}
            >
              <div
                className="quiz-card-face quiz-card-front"
                aria-hidden={isRevealed}
              >
                <MysterySilhouette />
              </div>
              <div
                className="quiz-card-face quiz-card-back overflow-hidden rounded-2xl border-2 border-primary-400 bg-bhm-black-900 shadow-xl"
                aria-hidden={!isRevealed}
              >
                <img
                  src={currentQuestion.image}
                  alt={currentQuestion.imageAlt}
                  className="size-full object-cover object-top"
                  width={400}
                  height={400}
                />
              </div>
            </div>
          </div>

          {isRevealed && (
            <p className="mt-2 text-center text-xs text-bhm-gold-200">
              Photo: {currentQuestion.credit} ({currentQuestion.license})
            </p>
          )}
        </div>

        {/* Prompt, choices & feedback */}
        <div className="flex min-w-0 flex-col">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full border border-bhm-gold-400/60 bg-bhm-gold-950 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-bhm-gold-100">
              {currentQuestion.era}
            </span>
            <span className="inline-flex items-center rounded-full border border-bhm-gold-400/40 bg-bhm-black-800 px-3 py-1 text-xs font-semibold text-bhm-gold-200">
              {currentQuestion.technology}
            </span>
          </div>

          <h3
            ref={questionHeadingRef}
            tabIndex={-1}
            className="mb-5 font-montserrat text-[1.2rem] font-bold leading-snug text-bhm-gold-50 focus:outline-none"
          >
            {currentQuestion.question}
          </h3>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {state.choices.map((choice, idx) => {
              const isEliminated = state.eliminatedIds.includes(choice.id)
              const isCorrectOption = choice.id === currentQuestion.id
              const showAsCorrect = isRevealed && isCorrectOption
              const showAsWrong =
                isEliminated &&
                (state.phase === 'wrong_first' ||
                  state.phase === 'revealed_miss')

              let buttonStyle =
                'border-bhm-gold-400/50 bg-bhm-black-800 text-bhm-gold-50 hover:border-primary-400 hover:bg-bhm-black-700'
              if (showAsCorrect) {
                buttonStyle =
                  'border-bhm-green-400 bg-bhm-green-900 text-white shadow-lg'
              } else if (showAsWrong) {
                buttonStyle =
                  'border-bhm-red-400/80 bg-bhm-red-950 text-bhm-red-100'
              } else if (isRevealed) {
                buttonStyle =
                  'border-bhm-black-700 bg-bhm-black-900 text-bhm-black-200'
              }

              const shouldShake =
                showAsWrong &&
                state.selectedId === choice.id &&
                state.phase === 'wrong_first'

              return (
                <button
                  key={choice.id}
                  type="button"
                  disabled={isEliminated || isRevealed}
                  onClick={() => handleSelectOption(choice.id)}
                  className={`flex items-center justify-between gap-3 rounded-xl border-2 px-4 py-3 text-left text-base font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-offset-2 focus:ring-offset-bhm-black-950 ${buttonStyle} ${
                    shouldShake ? 'quiz-shake' : ''
                  } ${isEliminated || isRevealed ? 'cursor-default' : 'cursor-pointer'}`}
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="flex size-7 shrink-0 items-center justify-center rounded-md border border-current/40 text-xs font-bold"
                    >
                      {CHOICE_LETTERS[idx]}
                    </span>
                    <span className="break-words">{choice.label}</span>
                  </span>
                  {showAsCorrect && (
                    <FaCheck
                      className="size-4 shrink-0 text-bhm-green-300"
                      aria-hidden="true"
                    />
                  )}
                  {showAsWrong && (
                    <FaXmark
                      className="size-4 shrink-0 text-bhm-red-200"
                      aria-hidden="true"
                    />
                  )}
                </button>
              )
            })}
          </div>

          {/* Live feedback / hint / reinforcement area */}
          <div aria-live="polite" className="mt-5">
            {state.phase === 'wrong_first' && (
              <div
                ref={hintCalloutRef}
                tabIndex={-1}
                className="rounded-xl border border-bhm-gold-400/70 bg-bhm-gold-950 p-4 text-bhm-gold-50 focus:outline-none"
              >
                <div className="flex items-start gap-3">
                  <FaLightbulb
                    className="mt-0.5 size-5 shrink-0 text-primary-400"
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-primary-300">
                      Not quite—here&apos;s a hint! Try another pick or move on:
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-bhm-gold-50">
                      {currentQuestion.hint}
                    </p>
                  </div>
                </div>
                <div className="mt-3 flex justify-end">
                  <button
                    type="button"
                    onClick={handleNextQuestion}
                    className="inline-flex items-center gap-2 rounded-lg border border-bhm-gold-300 bg-bhm-black-900 px-4 py-2 text-sm font-semibold text-bhm-gold-100 transition-colors hover:bg-bhm-black-800 focus:outline-none focus:ring-2 focus:ring-primary-400"
                  >
                    <span>
                      {isLastQuestion ? 'Skip to Results' : 'Next Question'}
                    </span>
                    <FaArrowRight className="size-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            {isRevealed && (
              <div
                className={`rounded-xl border p-4 ${
                  state.phase === 'revealed_correct'
                    ? 'border-bhm-green-400 bg-bhm-green-950 text-bhm-green-50'
                    : 'border-bhm-gold-400 bg-bhm-black-800 text-bhm-gold-50'
                }`}
              >
                <p className="font-montserrat text-lg font-bold text-primary-300">
                  {state.phase === 'revealed_correct'
                    ? `Spot on! ${currentQuestion.name}`
                    : `It's ${currentQuestion.name}`}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed">
                  {currentQuestion.reinforcement}
                </p>
                <div className="mt-4 flex justify-end">
                  <button
                    ref={nextButtonRef}
                    type="button"
                    onClick={handleNextQuestion}
                    className="inline-flex items-center gap-2 rounded-lg bg-primary-400 px-5 py-2.5 text-sm font-bold text-bhm-black-950 shadow-md transition-colors hover:bg-primary-300 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-bhm-black-950"
                  >
                    <span>
                      {isLastQuestion ? 'See Results' : 'Next Question'}
                    </span>
                    <FaArrowRight className="size-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }

  const renderCompleteStage = () => {
    const headline = state.showConfetti
      ? 'Celebration unlocked!'
      : 'Round complete!'
    const subtitle = state.showConfetti
      ? `You recognized ${state.score} of ${state.questions.length} Black tech pioneers (${state.firstTryCount} on the first try).`
      : `You recognized ${state.score} of ${state.questions.length} pioneers—now you know 5 more trailblazers! Try another randomized round.`

    return (
      <div className="quiz-slide-in flex flex-col items-center text-center">
        <div className="mb-4 flex size-16 items-center justify-center rounded-full border-2 border-primary-400 bg-bhm-gold-950 text-primary-400 shadow-lg">
          <FaTrophy className="size-8" aria-hidden="true" />
        </div>

        <h3
          ref={completeHeadingRef}
          tabIndex={-1}
          className="font-montserrat text-3xl font-bold text-primary-300 focus:outline-none sm:text-4xl"
        >
          {headline}
        </h3>
        <p className="mt-2 max-w-xl text-base text-bhm-gold-50 sm:text-lg">
          {subtitle}
        </p>

        <div className="mt-6 grid w-full grid-cols-2 gap-3 sm:grid-cols-5">
          {state.questions.map((pioneer, index) => {
            const outcome = state.results[index]?.outcome
            const gotIt = outcome === 'first_try' || outcome === 'second_try'
            return (
              <div
                key={pioneer.id}
                className="flex flex-col items-center rounded-xl border border-bhm-gold-400/40 bg-bhm-black-900 p-2.5"
              >
                <img
                  src={pioneer.image}
                  alt={pioneer.imageAlt}
                  className="size-16 rounded-full border-2 border-bhm-gold-400 object-cover object-top"
                  width={64}
                  height={64}
                />
                <p className="mt-2 text-xs font-bold text-bhm-gold-50">
                  {pioneer.name}
                </p>
                <p className="mt-0.5 text-[11px] font-semibold text-bhm-gold-200">
                  {gotIt ? 'Solved' : 'Discovered'}
                </p>
              </div>
            )
          })}
        </div>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:gap-4">
          <button
            type="button"
            onClick={handlePlayAgain}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary-400 px-6 py-3 text-base font-bold text-bhm-black-950 shadow-lg transition-colors hover:bg-primary-300 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-bhm-black-950"
          >
            <FaRotateRight className="size-4" aria-hidden="true" />
            <span>Play Again</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-bhm-gold-300 bg-bhm-black-900 px-6 py-3 text-base font-semibold text-bhm-gold-50 transition-colors hover:bg-bhm-black-800 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-offset-2 focus:ring-offset-bhm-black-950"
          >
            <span>Continue to Site</span>
          </button>
        </div>
      </div>
    )
  }

  const modalContent = (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pioneers-quiz-title"
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
    >
      <ConfettiBurst
        active={state.phase === 'complete' && state.showConfetti}
      />

      <button
        type="button"
        aria-label="Close quiz backdrop"
        tabIndex={-1}
        onClick={onClose}
        className="absolute inset-0 size-full cursor-default"
      />

      <div
        ref={dialogRef}
        className="relative z-10 max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border-2 border-bhm-gold-400/70 bg-bhm-black-950 text-bhm-gold-50 shadow-2xl"
      >
        {/* Header bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-bhm-gold-400/30 bg-bhm-black-900 px-5 py-4 sm:px-6">
          <div className="flex flex-wrap items-center gap-3">
            <h2
              id="pioneers-quiz-title"
              className="font-montserrat text-lg font-bold text-primary-400 sm:text-xl"
            >
              Pioneers of Tech
            </h2>
            {state.phase !== 'complete' && (
              <span className="rounded-full bg-bhm-black-800 px-3 py-1 text-xs font-semibold text-bhm-gold-100">
                Question {state.currentIndex + 1} of {ROUND_SIZE}
              </span>
            )}
          </div>

          <div className="flex items-center gap-3">
            <span className="rounded-full border border-bhm-gold-400/50 bg-bhm-gold-950 px-3 py-1 text-xs font-bold text-primary-300">
              Score: {state.score}/{state.questions.length}
            </span>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close quiz"
              className="flex size-10 items-center justify-center rounded-full border border-bhm-gold-400/60 bg-bhm-black-800 text-bhm-gold-50 transition-colors hover:bg-bhm-black-700 focus:outline-none focus:ring-2 focus:ring-primary-400"
            >
              <FaXmark className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Progress dots */}
        {state.phase !== 'complete' && (
          <div
            className="flex items-center justify-center gap-2 bg-bhm-black-900/60 px-5 py-2.5"
            aria-hidden="true"
          >
            {state.questions.map((q, idx) => {
              const result = state.results[idx]
              let dotClass = 'bg-bhm-black-700'
              if (idx === state.currentIndex) {
                dotClass = 'bg-primary-400 scale-125'
              } else if (
                result?.outcome === 'first_try' ||
                result?.outcome === 'second_try'
              ) {
                dotClass = 'bg-bhm-green-400'
              } else if (result) {
                dotClass = 'bg-bhm-gold-500'
              }
              return (
                <span
                  key={q.id}
                  className={`size-2.5 rounded-full transition-all ${dotClass}`}
                />
              )
            })}
          </div>
        )}

        {/* Body */}
        <div className="p-5 sm:p-7">
          {state.phase === 'complete'
            ? renderCompleteStage()
            : renderQuestionStage()}
        </div>
      </div>
    </div>
  )

  return createPortal(modalContent, document.body)
}

HeroQuizModal.propTypes = {
  onClose: PropTypes.func.isRequired,
  initialSeenIds: PropTypes.arrayOf(PropTypes.string),
  onSeenIdsChange: PropTypes.func,
}

export default HeroQuizModal
