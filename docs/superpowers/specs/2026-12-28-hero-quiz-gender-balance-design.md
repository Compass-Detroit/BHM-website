# Hero Quiz Gender Balance & Roster Expansion Design

## Intent & Why

All 15 entries currently in `src/data/pioneersQuiz.js` are Black women because the two men listed in the original spec (Mark Dean and Jerry Lawson) were dropped during image sourcing. The hero quiz celebrates Black History Month tech pioneers as a whole—not "Women in Tech"—so the roster needs balanced representation across both Black men and women.

## Goals, Non-Goals & Anti-Goals

- **Goals:**
  - Keep all 15 existing women pioneers in `src/data/pioneersQuiz.js`.
  - Add 15 verified Black male computing, aerospace, electronics, and tech pioneers (bringing the pool to 30 total, an exact 50/50 split) with locally bundled ~400×400 `.webp` portraits and accurate `credit`/`license` metadata.
  - Audit existing `question` prompts so no attempt-1 prompt leaks gender (e.g., rewrite Mary Jackson's _"became NASA's first Black female engineer"_ to avoid ruling out male answer choices).
  - Keep all existing unit tests, Playwright E2E + axe-core checks, lint, and build passing.
- **Non-Goals:**
  - Changing the quiz state machine, round length (`5`), choice count (`4`), modal UI, or confetti behavior.
  - Replacing or removing any of the 15 existing women pioneers.
  - Adding runtime dependencies or external image URLs.
- **Anti-Goals:**
  - Shipping any unverified, copyrighted, or misidentified portrait (e.g., confusing namesake figures on Wikimedia Commons).
  - Including historically disputed claims (e.g., Philip Emeagwali).
  - Breaking `e2e/hero-quiz.spec.js`'s `loadAnswerKey()` regex parser (preserve single-quoted strings with typographic `’` apostrophes).

## Constraints

- **Image Licensing:** Every new portrait must be verified via the Wikimedia Commons API (`imageinfo&iiprop=url|extmetadata`) as Public Domain (NASA/US Gov/historical PD) or Creative Commons (`CC0`, `CC BY`, `CC BY-SA`), downloaded and resized locally to ~400×400 `.webp` in `src/assets/images/pioneers/<slug>.webp`.
- **Performance:** All portraits remain lazy-loaded behind `HeroQuizModal`, keeping initial homepage bundle and LCP unchanged.
- **Verification:** Must pass `node --test tests/quizEngine.test.mjs`, `pnpm run lint`, `pnpm run lint:a11y`, `pnpm run format:check`, `pnpm run build`, and `pnpm run test:e2e:ci`.

## Approaches Considered

1. **Expand existing tech-pioneers pool to ~28–30 entries (~50/50 split) _(Selected)_**
   - Keep all 15 current women pioneers and add 15 Black male tech/computing/aerospace/electronics pioneers with verified PD/CC portraits.
   - _Tradeoff:_ Adds ~300 KB of lazy-loaded WebP assets only when the modal is opened, with zero homepage LCP impact, and doubles **Play Again** replayability (6 unique rounds before repeating).
2. **Rebalance in place at 16–18 entries (~50/50 split)**
   - Cut 6–7 existing women entries and add 8–9 male pioneers to keep total asset count near 15.
   - _Tradeoff:_ Slightly smaller lazy chunk, but discards verified pioneers already built and limits replayability to ~3 rounds.
3. **Broaden theme to general Black inventors (~24–30 entries)**
   - Expand beyond computing/tech into mechanical/industrial/medical inventors and reframe quiz copy.
   - _Tradeoff:_ Higher general familiarity, but dilutes the "Who Built the Tech?" / computing focus of the hero.

**Why Approach 1 was selected:** Preserves all existing work, reaches an even 50/50 split while staying true to the tech/engineering theme, and improves replayability with no initial-load penalty.

## Target Male Pioneer Additions (15 Verified PD/CC Entries)

Primary candidates spanning computing, aerospace, electronics, telecommunications, and electrical engineering (any candidate lacking a verified PD/CC Wikimedia Commons portrait during sourcing is swapped with a verified backup):

1. **Jerry Lawson** — Fairchild Channel F & interchangeable video game cartridges
2. **James E. West** — Foil electret microphone (basis of ~90% of modern microphones)
3. **Alan Emtage** — Creator of Archie, the world's first internet search engine
4. **David Blackwell** — Mathematician & computer-science pioneer (dynamic programming, Rao–Blackwell theorem, information theory)
5. **Lonnie Johnson** — NASA JPL Galileo/Cassini engineer, thermo-electrochemical converter & Super Soaker inventor
6. **George Carruthers** — NASA astrophysicist & inventor of the Apollo 16 Far Ultraviolet Camera/Spectrograph
7. **Emmett Chappelle** — NASA scientist & bioluminescence / remote-sensing innovator
8. **Granville T. Woods** — Electrical engineer, synchronous multiplex railway telegraph & 50+ electrical patents
9. **Lewis Howard Latimer** — Carbon-filament light bulb innovator & draftsman of Alexander Graham Bell's telephone patent
10. **Otis Boykin** — Precision wire-wound resistors used in IBM computers, guided missiles & cardiac pacemakers
11. **Juan Gilbert** — Computer scientist, creator of Prime III accessible electronic voting system
12. **Charles Isbell** — Machine learning & interactive AI researcher, former Dean of Computing at Georgia Tech
13. **Guion Bluford** — Aerospace engineer, Shuttle Avionics Integration Laboratory (SAIL) & first African American in space
14. **Ronald McNair** — Laser physicist & NASA Mission Specialist
15. **Isaac Gillam** — Aerospace engineer & first Black director of NASA Dryden Flight Research Center (Space Shuttle flight testing)

_Verified PD/CC backups if any primary portrait fails license/identity check:_ **Garrett Morgan** (three-position traffic signal), **Frederick McKinley Jones** (mobile refrigeration & cinema sound equipment), **Elijah McCoy** (automatic lubricator, Michigan/Detroit connection), **Mark Dean** (IBM PC architecture, if a verified PD/CC portrait is found), **Charles Bolden** / **Victor Glover** (NASA aerospace engineering).

## What's Left to the Builder

- Exact Wikimedia Commons file selection, license/attribution verification, cropping/resizing to ~400×400 WebP, and visual inspection of each portrait.
- Exact `question`, `hint`, `reinforcement`, and `imageAlt` copy for each new entry, plus gender-neutral wording cleanup on existing attempt-1 `question` strings (e.g., Mary Jackson).
- Adding a dataset sanity assertion (or verifying in tests) that `PIONEERS_QUIZ` parses cleanly in `e2e/hero-quiz.spec.js` and passes all CI checks.
