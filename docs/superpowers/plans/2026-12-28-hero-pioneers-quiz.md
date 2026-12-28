# Hero Refresh & Black Tech Pioneers Quiz-Show Game Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the 2026 hero background with a people-free tech-history illustration, keep the 5th Annual 2027 logo slot drop-in ready, and add a lazy-loaded, accessible quiz-show modal honoring Black software engineers from history.

**Architecture:** Pure quiz round-shuffling and 2-attempt state logic live in `src/utils/quizEngine.js` (unit-tested with Node's built-in `node:test`), separate from the Vite asset-importing dataset in `src/data/pioneersQuiz.js`. `LandingSection.jsx` swaps in `hero-tech-history.webp` and lazy-loads `HeroQuizModal.jsx` + `ConfettiBurst.jsx` on demand so initial homepage bundle size and LCP stay lean, with CSS keyframes and `<canvas>` confetti guarded by `prefers-reduced-motion`.

**Tech Stack:** React 19, Vite 7, Tailwind CSS 3, PropTypes, `react-icons/fa6`, Node 22 built-in `node:test`, Playwright + `@axe-core/playwright`, Polypane.

**Spec:** `docs/superpowers/specs/2026-12-28-hero-pioneers-quiz-design.md`

## Global Constraints

- Branch: `feat/hero-pioneers-quiz` branched off `2027` (never commit onto `content/partners-updates`).
- Stack & style: Root app is ESM JavaScript with PropTypes (no TypeScript in `src/`); Prettier (`semi: false`, `singleQuote: true`, `trailingComma: es5`) and ESLint (`--max-warnings 0`, plus `.eslintrc.a11y.cjs`) enforced.
- Zero new runtime npm dependencies (Approach 1).
- Lazy-load `HeroQuizModal` (and thus `pioneersQuiz.js` and pioneer portraits) via `React.lazy` so initial homepage JS and LCP remain unaffected.
- `src/assets/images/hero-tech-history.webp` must contain zero people and be optimized to ≤ 180 KB WebP.
- Every pioneer portrait in `src/assets/images/pioneers/*.webp` must be verified Public Domain (NASA/US Gov) or Wikimedia Commons CC-BY / CC-BY-SA, resized locally (~400×400 WebP), with `credit` and `license` fields on every entry in `src/data/pioneersQuiz.js`.
- `bhmLogo` slot in `src/layouts/LandingSection.jsx` stays drop-in ready for the upcoming 5th Annual 2027 logo.
- All animations and confetti must honor `prefers-reduced-motion: reduce`.
- Commit messages must follow Conventional Commits (`commitlint` enforced via Husky).

## Review Focus

- **Duplicate clicks or selecting an eliminated/revealed option:** `quizReducer` ignores clicks on already-eliminated options or after a question enters `revealed_correct` / `revealed_miss` / `complete` (pinned in Task 1 unit tests).
- **Exhausting the pioneer pool across 3+ consecutive rounds:** When fewer than `ROUND_SIZE` (5) unseen pioneers remain on Play Again, `buildRound` includes all remaining unseen pioneers first and tops up from the remaining pool with zero duplicates in the round (pinned in Task 1 unit tests).
- **Focus trapping and scroll/focus restoration on modal close:** `Tab`/`Shift+Tab` stay inside the modal while open; closing via `Esc`, `×`, or **Continue to Site** restores focus to the hero launch button and unlocks body scrolling (pinned in Task 5 Playwright tests).
- **Reduced-motion mode (`prefers-reduced-motion: reduce`):** Portrait reveal and completion celebration render cleanly without running `<canvas>` confetti or 3D spin animations (pinned in Task 5 Playwright tests).
- **Narrow mobile viewports (`320px`–`412px`) inside the modal:** Question text, 4 choices, revealed portrait, and credit fit without horizontal overflow and pass WCAG AA contrast via `@axe-core/playwright` (pinned in Task 5 Playwright + Polypane checks).

---

### Task 1: Pure Quiz Engine & State Reducer (`src/utils/quizEngine.js`)

**Files:**

- Create: `src/utils/quizEngine.js`
- Test: `tests/quizEngine.test.mjs`
- Modify: `.eslintrc.cjs`, `.eslintrc.a11y.cjs` (add `tests/**/*.mjs` to Node env override if needed; `.mjs` isn't matched by `--ext js,jsx`, verify `format:check` passes)

**Interfaces:**

- Produces (`src/utils/quizEngine.js`):
  - `ROUND_SIZE = 5`
  - `CHOICE_COUNT = 4`
  - `CONFETTI_MIN_SCORE = 3`
  - `shuffle(items, rng = Math.random) -> Array` (non-mutating Fisher-Yates shuffle)
  - `buildRound(pool, seenIds = [], roundSize = ROUND_SIZE, rng = Math.random) -> { questions: Array, nextSeenIds: string[] }`
  - `buildChoices(question, pool, choiceCount = CHOICE_COUNT, rng = Math.random) -> Array<{ id: string, label: string }>`
  - `createInitialQuizState(pool, seenIds = [], rng = Math.random) -> QuizState`
  - `quizReducer(state, action) -> QuizState` handling actions:
    - `{ type: 'SELECT_OPTION', optionId: string }`
    - `{ type: 'NEXT_QUESTION' }`
    - `{ type: 'PLAY_AGAIN', pool: Array, rng?: () => number }`
  - `QuizState` shape: `{ phase: 'answering' | 'wrong_first' | 'revealed_correct' | 'revealed_miss' | 'complete', questions: Array, currentIndex: number, choices: Array<{ id, label }>, eliminatedIds: string[], selectedId: string | null, score: number, firstTryCount: number, results: Array<{ id: string, outcome: 'first_try' | 'second_try' | 'missed' | 'skipped' }>, seenIds: string[], showConfetti: boolean }`

- [ ] **Step 1: Write failing unit tests in `tests/quizEngine.test.mjs`**

Write tests using `node:test` and `node:assert/strict` against a deterministic 12-item mock pool and seeded PRNG verifying:

1. `buildRound` returns exactly 5 unique questions, records their IDs in `nextSeenIds`, prioritizes unseen items across back-to-back rounds, and wraps cleanly with zero duplicates when fewer than 5 unseen remain.
2. `buildChoices` always returns 4 unique options containing `{ id: question.id, label: question.name }`.
3. `quizReducer` transitions:
   - Correct on attempt 1 → `phase: 'revealed_correct'`, `score: 1`, `firstTryCount: 1`.
   - Wrong on attempt 1 → `phase: 'wrong_first'`, adds `optionId` to `eliminatedIds`, leaves `score: 0`.
   - Duplicate click on already-eliminated `optionId` in `wrong_first` → state unchanged.
   - Correct on attempt 2 → `phase: 'revealed_correct'`, `score: 1`, `firstTryCount: 0`.
   - Wrong on attempt 2 → `phase: 'revealed_miss'`, `score: 0`.
   - `NEXT_QUESTION` from `wrong_first` → records `skipped` and advances to next question in `answering` phase.
   - `SELECT_OPTION` while in `revealed_correct`, `revealed_miss`, or `complete` → state unchanged.
   - `NEXT_QUESTION` on question 5 → `phase: 'complete'`, `showConfetti: true` when `score >= 3` and `false` when `score < 3`.
   - `PLAY_AGAIN` → resets score/index/results to question 0 in `answering` phase while carrying forward `seenIds`.

- [ ] **Step 2: Run unit tests to verify they fail**

Run: `node --test tests/quizEngine.test.mjs`
Expected: FAIL (`ERR_MODULE_NOT_FOUND` for `src/utils/quizEngine.js`).

- [ ] **Step 3: Implement `src/utils/quizEngine.js`**

Implement pure, side-effect-free `shuffle`, `buildRound`, `buildChoices`, `createInitialQuizState`, and `quizReducer` matching the Interfaces block above.

- [ ] **Step 4: Run unit tests and repo lint/format checks**

Run: `node --test tests/quizEngine.test.mjs && pnpm run lint && pnpm run format:check`
Expected: All unit tests PASS and lint/format exit 0.

- [ ] **Step 5: Commit**

Commit `src/utils/quizEngine.js` and `tests/quizEngine.test.mjs` with:
`feat(hero): add pure pioneers quiz engine and unit tests`

---

### Task 2: Tech-History Hero Backdrop & Verified Pioneer Portraits + Dataset

**Files:**

- Create: `src/assets/images/hero-tech-history.webp`
- Create: `src/assets/images/pioneers/*.webp` (12–15 verified PD/CC portraits)
- Create: `src/data/pioneersQuiz.js`

**Interfaces:**

- Produces (`src/data/pioneersQuiz.js`):
  - Named export `PIONEERS_QUIZ`: array of ≥ 12 objects, each with `{ id: string, name: string, era: string, technology: string, question: string, hint: string, reinforcement: string, image: string, imageAlt: string, credit: string, license: string }`.
- Produces (`src/assets/images/hero-tech-history.webp`): landscape 16:9 dark-gold editorial illustration of historical computing technologies with zero people, compressed to ≤ 180 KB WebP.

- [ ] **Step 1: Generate `hero-tech-history.webp` via `image-generator` subagent and verify visually**

Generate a dark BHM black-and-gold (`#0b0b0b`, `#cfae70`, `#efb403`) editorial illustration showcasing iconic software/computing artifacts from history—strictly **no people, faces, or silhouettes** (e.g., vintage punch cards, glowing orbital telemetry plots, early color PC monitor with gold code lines, retro video game cartridge, GPS satellite wireframe, circuit traces). Inspect the generated image with `read_file` to confirm zero people and strong contrast for hero text, then convert/optimize to `src/assets/images/hero-tech-history.webp` (target ≤ 180 KB).

- [ ] **Step 2: Source and verify ≥ 12 Public Domain / Creative Commons pioneer portraits**

Use Wikimedia Commons API (`commons.wikimedia.org/w/api.php` with `imageinfo&iiprop=url|extmetadata`) to verify exact license (`Public domain`, `PD-USGov-NASA`, `CC-BY`, `CC-BY-SA`) and author credit for ≥ 12 Black software/computing pioneers from the spec's candidate roster (substituting any candidate that lacks a verified free-license image with another verified Black computing pioneer). Download and convert each portrait locally to ~400×400 `.webp` under `src/assets/images/pioneers/<slug>.webp`.

- [ ] **Step 3: Author `src/data/pioneersQuiz.js` and validate dataset integrity**

Create `src/data/pioneersQuiz.js` importing all local `.webp` portraits and exporting `PIONEERS_QUIZ` with concise, fact-checked `question`, `hint`, `reinforcement`, `imageAlt`, `credit`, and `license` fields.

Run a quick Node validation check confirming ≥ 12 entries, unique `id`/`name`, non-empty fields, and every referenced `.webp` file exists on disk and `hero-tech-history.webp` ≤ 180 KB.

- [ ] **Step 4: Run lint, format check, and build**

Run: `pnpm run lint && pnpm run format:check && pnpm run build`
Expected: Exits 0 with zero warnings.

- [ ] **Step 5: Commit**

Commit `docs/superpowers/specs/2026-12-28-hero-pioneers-quiz-design.md`, `docs/superpowers/plans/2026-12-28-hero-pioneers-quiz.md`, `src/assets/images/hero-tech-history.webp`, `src/assets/images/pioneers/`, and `src/data/pioneersQuiz.js` with:
`feat(hero): add tech-history hero backdrop and verified pioneers quiz dataset`

---

### Task 3: Quiz-Show Modal, 3D Silhouette Reveal & Canvas Confetti

**Files:**

- Create: `src/components/hero/ConfettiBurst.jsx`
- Create: `src/components/hero/HeroQuizModal.jsx`
- Modify: `src/index.css`

**Interfaces:**

- Consumes: `PIONEERS_QUIZ` from `src/data/pioneersQuiz.js`; `ROUND_SIZE`, `createInitialQuizState`, `quizReducer` from `src/utils/quizEngine.js`.
- Produces (`src/components/hero/ConfettiBurst.jsx`): default export `ConfettiBurst({ active: boolean })` — renders a `pointer-events-none` `aria-hidden="true"` `<canvas>` burst in BHM palette colors (`#ffcb05`, `#cfae70`, `#c1121f`, `#1b7f3b`, `#ffffff`) when `active` is true and `prefers-reduced-motion: reduce` is not set; cleans up `requestAnimationFrame` on unmount or completion.
- Produces (`src/components/hero/HeroQuizModal.jsx`): default export `HeroQuizModal({ onClose: () => void, initialSeenIds?: string[], onSeenIdsChange?: (ids: string[]) => void })`.

- [ ] **Step 1: Add quiz & hero animation keyframes and reduced-motion guards to `src/index.css`**

Add CSS keyframes and utility classes in `src/index.css`:

- `hero-backdrop-drift`: subtle slow scale/pan on the hero backdrop.
- `quiz-slide-in`: crisp upward fade-in when advancing to a new question.
- `quiz-shake`: brief horizontal shake on a wrong guess.
- 3D portrait flip container classes (`.quiz-card-stage`, `.quiz-card-inner`, `.quiz-card-face`, `.quiz-card-back`, `.is-revealed`) transitioning from the mystery silhouette `?` face to the archival portrait face.
- `@media (prefers-reduced-motion: reduce)` rule disabling drift, slide, shake, and 3D rotation (switching reveal to instant visibility/opacity swap).

- [ ] **Step 2: Implement `src/components/hero/ConfettiBurst.jsx`**

Implement `ConfettiBurst` with PropTypes (`active: PropTypes.bool.isRequired`), reading `window.matchMedia('(prefers-reduced-motion: reduce)').matches`, spawning ~80 lightweight particles on a viewport-sized `<canvas>` for ~2.6s with gravity/drag, clearing and canceling `requestAnimationFrame` on unmount.

- [ ] **Step 3: Implement `src/components/hero/HeroQuizModal.jsx`**

Implement the full-stage modal overlay in BHM black/gold styling with PropTypes:

- `role="dialog"`, `aria-modal="true"`, `aria-labelledby="pioneers-quiz-title"`, focus trap for `Tab`/`Shift+Tab`, `Escape` handler calling `onClose`, backdrop click calling `onClose`, body scroll lock with restoration on unmount, and top-right close button (`aria-label="Close quiz"`).
- Top bar: title (`Pioneers of Tech`), progress indicator (`Question X of 5` + progress dots), running score badge, close button.
- Portrait stage: mystery profile silhouette SVG with `?` in a gold-ringed frame that flips to the revealed `<img>` (`alt={question.imageAlt}`) + subtle `credit` (`license`) caption when `phase` is `revealed_correct` or `revealed_miss`.
- Question & choices panel: era/technology pill, question prompt, 4 choice buttons (`A`–`D`) with clear WCAG AA contrast and non-color-only state icons (`×` for eliminated wrong choice, checkmark for correct choice).
- `aria-live="polite"` feedback region:
  - In `wrong_first`: encouraging feedback + **Hint** text + **Next Question** skip button while remaining 3 options stay clickable to try again.
  - In `revealed_correct` / `revealed_miss`: reinforcement description + **Next Question** (or **See Results** on Q5) primary button.
- Completion view (`phase === 'complete'`): renders `<ConfettiBurst active={state.showConfetti} />`, displays score (`X of 5`), first-try count, compact 5-pioneer recap strip, **Play Again** button (`PLAY_AGAIN` preserving `seenIds`), and **Continue to Site** button (`onClose`).

- [ ] **Step 4: Run lint, a11y lint, format check, and build**

Run: `pnpm run lint && pnpm run lint:a11y && pnpm run format:check && pnpm run build`
Expected: Exits 0 with zero warnings.

- [ ] **Step 5: Commit**

Commit `src/index.css`, `src/components/hero/ConfettiBurst.jsx`, and `src/components/hero/HeroQuizModal.jsx` with:
`feat(hero): build accessible Pioneers of Tech quiz modal and confetti burst`

---

### Task 4: Hero Backdrop Refresh & Lazy-Loaded Quiz Trigger (`src/layouts/LandingSection.jsx`)

**Files:**

- Modify: `src/layouts/LandingSection.jsx`

**Interfaces:**

- Consumes: `src/assets/images/hero-tech-history.webp`; lazy-imported `HeroQuizModal` from `src/components/hero/HeroQuizModal.jsx`.
- Produces: Updated `LandingSection` keeping `bhmLogo` drop-in slot, primary `GET TICKETS` and `CALL FOR SPEAKERS` CTAs, and secondary button (`Play: Pioneers of Tech Quiz`) that opens `HeroQuizModal` and receives focus back when closed.

- [ ] **Step 1: Update `src/layouts/LandingSection.jsx`**

- Replace `BHM2026BGImage` import with `hero-tech-history.webp` and add a dark gradient scrim + subtle `.hero-backdrop-drift` class (`aria-hidden="true"`).
- Keep the left-column `bhmLogo` wrapper intact for the upcoming 5th Annual 2027 logo.
- Below the `GET TICKETS` / `CALL FOR SPEAKERS` row, add a secondary outlined gold `<button type="button">` (with `ref` for focus restoration and an icon from `react-icons/fa6`) to launch the quiz.
- Lazy-load `HeroQuizModal` via `React.lazy` inside `<Suspense fallback={null}>`, persisting `seenIds` in `LandingSection` state across open/close cycles and restoring focus to the launch button in `onClose`.

- [ ] **Step 2: Verify lint, build, and bundle splitting**

Run: `pnpm run lint && pnpm run lint:a11y && pnpm run format:check && pnpm run build`
Expected: Exits 0; build output shows `HeroQuizModal-*.js` emitted as a separate lazy chunk (not inlined into the main `index-*.js` entry).

- [ ] **Step 3: Visually inspect hero and quiz modal in Polypane across all panes**

Start local preview/dev server, open in Polypane (`horizontal` layout: Mobile Phone `320px`, Small Tablet `500px`, Laptop `1280px`), inspect the refreshed hero background, CTA hierarchy, and open quiz modal (answering, hint, revealed portrait, completion screen) via screenshots/notices, fixing any overflow or contrast issues immediately. Stop temporary dev server when done.

- [ ] **Step 4: Commit**

Commit `src/layouts/LandingSection.jsx` (and any CSS polish) with:
`feat(hero): refresh hero backdrop and wire lazy-loaded Pioneers quiz modal`

---

### Task 5: Playwright E2E & Accessibility Suite (`e2e/hero-quiz.spec.js`)

**Files:**

- Create: `e2e/hero-quiz.spec.js`

**Interfaces:**

- Consumes: Deployed/previewed app at `baseURL` (`http://127.0.0.1:4173`) with `HeroQuizModal` and `LandingSection`.

- [ ] **Step 1: Write `e2e/hero-quiz.spec.js`**

Cover all core behaviors and Review Focus edge cases across `chromium` and `mobile-chrome`:

1. Hero renders launch button below primary CTAs; clicking opens `role="dialog"` with `Question 1 of 5`, mystery `?` card, and 4 choices; `Esc` closes modal and restores focus to launch button.
2. First wrong guess disables that option, displays feedback + hint, and exposes **Next Question** skip option; picking a second wrong option reveals the pioneer portrait + reinforcement blurb (`revealed_miss`) and advances on **Next Question**.
3. Picking the right answer reveals the pioneer portrait + reinforcement blurb (`revealed_correct`) and increments the score.
4. Completing all 5 questions displays the results view with score, recap strip, **Play Again** (restarts at `Question 1 of 5`), and **Continue to Site** (closes modal and restores focus).
5. Under `emulateMedia({ reducedMotion: 'reduce' })`, modal opens, reveals portraits, and completes a round cleanly with zero `<canvas>` confetti mounted.
6. `@axe-core/playwright` scan reports zero violations while the quiz modal is open (in `answering`, `wrong_first`, `revealed_*`, and `complete` states) on both desktop and mobile.

- [ ] **Step 2: Run full verification suite**

Run: `node --test tests/quizEngine.test.mjs && pnpm run lint && pnpm run lint:a11y && pnpm run format:check && pnpm run build`
Run: `pnpm run test:e2e:ci`
Expected: All unit tests, lint/a11y/format/build checks, and all Playwright E2E + axe-core tests PASS with 0 failures.

- [ ] **Step 3: Commit**

Commit `e2e/hero-quiz.spec.js` with:
`test(e2e): add Playwright and axe-core coverage for hero Pioneers quiz`
