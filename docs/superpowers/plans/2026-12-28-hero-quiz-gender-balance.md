# Hero Quiz Gender Balance & Roster Expansion Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Expand the hero "Pioneers of Tech" quiz from 15 women pioneers to a balanced 30-pioneer pool (15 women, 15 men) with verified PD/CC portraits and gender-neutral attempt-1 question prompts.

**Architecture:** Keep the existing `HeroQuizModal.jsx` and `quizEngine.js` unchanged (they already lazy-load `src/data/pioneersQuiz.js` and rotate through unseen IDs across rounds). Add 15 verified local ~400×400 `.webp` portraits under `src/assets/images/pioneers/`, append 15 fact-checked Black male tech/engineering pioneers to `PIONEERS_QUIZ`, clean up attempt-1 gender-leaking wording on existing prompts, and add a `node:test` dataset integrity suite pinning all structural, licensing, wording, and E2E-parser invariants.

**Tech Stack:** React 19, Vite 7, ESM JavaScript, Node built-in `node:test`, Playwright + `@axe-core/playwright`, ESLint, Prettier, Wikimedia Commons API (`imageinfo`).

**Spec:** `docs/superpowers/specs/2026-12-28-hero-quiz-gender-balance-design.md`

## Global Constraints

- Zero new runtime npm dependencies.
- Keep all 15 existing women pioneers in `src/data/pioneersQuiz.js`; add 15 Black male tech/computing/aerospace/electronics pioneers for 30 total (50/50 split).
- Every new portrait must be verified via Wikimedia Commons API (`imageinfo&iiprop=url|extmetadata`) as Public Domain (`Public Domain`, `PD-USGov-NASA`, historical PD) or Creative Commons (`CC0`, `CC BY ...`, `CC BY-SA ...`), bundled locally as ~400×400 `.webp` in `src/assets/images/pioneers/<slug>.webp` with accurate `credit` and `license` fields.
- Preserve single-quoted `name` and `question` strings using typographic apostrophes (`’`) so `e2e/hero-quiz.spec.js`'s `loadAnswerKey()` regex parses every entry.
- All CI checks must pass: `node --test tests/quizEngine.test.mjs tests/pioneersQuiz.test.mjs`, `pnpm run lint`, `pnpm run lint:a11y`, `pnpm run format:check`, `pnpm run build`, and `pnpm run test:e2e:ci`.

## Review Focus

- **Namesake misidentification on Wikimedia Commons** (e.g., pulling an unrelated person with the same name): every sourced file must be cross-checked against its Commons description/page and visually inspected via `read_file` before encoding.
- **Gender-leaking attempt-1 prompts** (e.g., `"first Black female engineer"` or gendered pronouns in `question`): pinned by a regex test in `tests/pioneersQuiz.test.mjs` so no prompt rules out half the 4 mixed-gender choices on attempt 1.
- **`e2e/hero-quiz.spec.js` `loadAnswerKey()` regex mismatch** (escaped quotes or formatting drift dropping questions from the E2E answer key): pinned by running the exact `loadAnswerKey()` regex against `src/data/pioneersQuiz.js` in `tests/pioneersQuiz.test.mjs` and asserting all 30 entries match.
- **Unverified licenses or corrupt/oversized local portraits**: pinned by license allowlist, file existence, RIFF/WEBP header check, and per-file size ceiling (≤ 100 KB) in `tests/pioneersQuiz.test.mjs`.
- **Poor face framing in square reveal card and 64×64 circular recap (`object-cover object-top`)**: every cropped ~400×400 `.webp` portrait is visually checked with `read_file` to confirm clear head-and-shoulders framing without clipping faces.

---

### Task 1: Source, Verify, and Optimize 15 Male Pioneer Portraits

**Files:**

- Create: `src/assets/images/pioneers/<slug>.webp` (15 new verified PD/CC portrait files)

**Interfaces:**

- Produces: 15 local `.webp` portrait files (~400×400, ≤ 100 KB each, head-and-shoulders framed for `object-cover object-top`) plus a verified attribution table (`slug`, `name`, `credit`, `license`, `sourceUrl`) consumed by Task 2.

- [ ] **Step 1: Query Wikimedia Commons API for the 15 target male pioneers (and backups as needed)**

Query `https://commons.wikimedia.org/w/api.php` (`action=query&prop=imageinfo&iiprop=url|extmetadata|size|mime`) for the 15 primary candidates in the spec (Jerry Lawson, James E. West, Alan Emtage, David Blackwell, Lonnie Johnson, George Carruthers, Emmett Chappelle, Granville T. Woods, Lewis Howard Latimer, Otis Boykin, Juan Gilbert, Charles Isbell, Guion Bluford, Ronald McNair, Isaac Gillam), substituting verified PD/CC backups from the spec (Garrett Morgan, Frederick McKinley Jones, Elijah McCoy, Mark Dean, Charles Bolden, Victor Glover) if any primary lacks a verified freely licensed portrait. Verify `LicenseShortName`, `Artist`, and `ImageDescription` to rule out non-free media or namesakes.

- [ ] **Step 2: Download, crop/resize to ~400×400 WebP, and visually inspect every portrait**

Download each verified image, square-crop around the subject's head/shoulders (so `object-cover object-top` frames the face cleanly in both the square reveal card and 64×64 circular end-screen avatar), encode to `src/assets/images/pioneers/<slug>.webp` (~400×400, ≤ 100 KB each), and inspect every generated `.webp` with `read_file` to confirm correct identity, framing, and legibility.

- [ ] **Step 3: Verify all 15 new `.webp` files exist, are valid WebP, and stay under 100 KB**

Run a Node one-liner checking every new `.webp` file starts with `RIFF....WEBP` and has byte length ≤ 102400.
Expected: 15 valid `.webp` files reported, all ≤ 100 KB.

---

### Task 2: Add Dataset Integrity Tests, Expand `pioneersQuiz.js`, and Audit Prompts

**Files:**

- Create: `tests/pioneersQuiz.test.mjs`
- Modify: `src/data/pioneersQuiz.js`

**Interfaces:**

- Consumes: The 15 verified `.webp` portraits and attribution metadata from Task 1.
- Produces (`src/data/pioneersQuiz.js`): Named export `PIONEERS_QUIZ` containing 30 entries (15 existing women + 15 new men), each with `{ id, name, era, technology, question, hint, reinforcement, image, imageAlt, credit, license }`, compatible with `HeroQuizModal.jsx`, `quizEngine.js`, and `e2e/hero-quiz.spec.js`'s `loadAnswerKey()`.

- [ ] **Step 1: Write the failing dataset integrity test in `tests/pioneersQuiz.test.mjs`**

Create `tests/pioneersQuiz.test.mjs` using `node:test` and `node:assert/strict` that reads `src/data/pioneersQuiz.js` source text (no Vite loader needed) and asserts:

```js
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'

// Test names & assertions to include:
// 1. 'contains 30 pioneers with unique ids and names'
//    -> asserts entries.length === 30, unique ids === 30, unique names === 30
// 2. 'every entry has required non-empty fields and approved free license'
//    -> asserts id, name, era, technology, question, hint, reinforcement, imageAlt, credit, license non-empty
//    -> asserts license matches /^(Public Domain|CC0|CC BY( [0-9.]+)?|CC BY-SA( [0-9.]+)?)$/
// 3. 'every imported pioneer portrait exists as a valid WebP under 100 KB'
//    -> parses import paths from src/data/pioneersQuiz.js, checks existsSync, RIFF+WEBP bytes, size <= 102400
// 4. 'every question parses cleanly via e2e loadAnswerKey regex'
//    -> runs /name:\s*'([^']+)'[\s\S]*?question:\s*(?:'([^']+)'|"([^"]+)")/g and asserts map.size === 30
// 5. 'no attempt-1 question prompt leaks gender'
//    -> asserts !/\b(female|woman|women|male|man|men|she|her|hers|he|him|his)\b/i.test(question) for all 30 questions
```

- [ ] **Step 2: Run the test to verify it fails on the current 15-entry dataset**

Run: `node --test tests/pioneersQuiz.test.mjs`
Expected: FAIL (currently 15 entries instead of 30, and Mary Jackson's question contains `"female"`).

- [ ] **Step 3: Update `src/data/pioneersQuiz.js` with the 15 verified male pioneers and gender-neutral prompt audit**

In `src/data/pioneersQuiz.js`:

- Add static `.webp` imports for all 15 new portraits from Task 1 (alphabetical import block matching existing style).
- Update Mary Jackson's `question` (and check all other existing attempt-1 `question` fields) so no attempt-1 prompt leaks gender (e.g., Mary Jackson: `'Who petitioned a Virginia court to attend night engineering classes and analyzed high-speed flight data inside NASA’s Supersonic Pressure Tunnel?'`, keeping her milestone in `reinforcement`).
- Append the 15 fact-checked Black male pioneer entries with concise `question`, `hint`, `reinforcement`, `imageAlt`, verified `credit`, and `license`, using typographic apostrophes (`’`) in single-quoted strings.

- [ ] **Step 4: Run unit and dataset tests to verify they pass**

Run: `node --test tests/pioneersQuiz.test.mjs tests/quizEngine.test.mjs`
Expected: All tests PASS.

- [ ] **Step 5: Commit spec, plan, portraits, dataset, and dataset tests**

```bash
git add docs/superpowers/specs/2026-12-28-hero-quiz-gender-balance-design.md \
  docs/superpowers/plans/2026-12-28-hero-quiz-gender-balance.md \
  src/assets/images/pioneers/ \
  src/data/pioneersQuiz.js \
  tests/pioneersQuiz.test.mjs
git commit -m "feat(hero): expand Pioneers quiz with 15 verified male tech pioneers"
```

---

### Task 3: Full Verification (Lint, A11y, Format, Build, and E2E)

**Files:**

- Test: `e2e/hero-quiz.spec.js` (and full CI suite)

**Interfaces:**

- Consumes: Updated `src/data/pioneersQuiz.js` and `src/assets/images/pioneers/*.webp` from Task 2.

- [ ] **Step 1: Run formatting, ESLint, a11y lint, and production Vite build**

Run: `pnpm run format:check && pnpm run lint && pnpm run lint:a11y && pnpm run build`
Expected: Exits 0 with zero warnings; `HeroQuizModal` remains a lazy-loaded chunk separate from the main entry bundle.

- [ ] **Step 2: Run Playwright E2E + axe-core tests**

Run: `pnpm run test:e2e:ci`
Expected: All tests in `e2e/hero-quiz.spec.js` (and full suite) pass across desktop and mobile with zero axe-core violations.

- [ ] **Step 3: Fix any formatting/lint issues if needed and verify clean git status**

If formatting or lint required edits, commit them cleanly and re-run the affected verification command so `git status` is clean and all checks pass.
