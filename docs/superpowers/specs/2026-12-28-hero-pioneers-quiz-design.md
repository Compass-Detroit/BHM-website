# Hero Refresh & Black Tech Pioneers Quiz-Show Game Design

## Intent & Why

The 2027 BHM Innovation Summit hero currently reuses the 2026 abstract background (`bhm2026.webp`) and 4th Annual logo. As we prepare the 2027 visual refresh (ahead of the new 5th Annual logo artwork), we want the hero to tell a cohesive story:

1. **The backdrop** showcases iconic software and computing technologies from history—without showing people—grounding the hero in the lineage of computing innovation.
2. **The interactive game** invites visitors who already have what they need from the hero (date, Get Tickets, Call for Speakers) to launch a lively quiz-show experience honoring the Black software engineers and computing pioneers who built those technologies and shaped modern tech.

## Scope

### Goals

- Replace `src/assets/images/bhm2026.webp` with a new people-free, dark-gold editorial background illustration (`src/assets/images/hero-tech-history.webp`) depicting iconic computing/software technologies from history.
- Keep the existing hero logo container cleanly drop-in ready for the upcoming 5th Annual 2027 logo artwork.
- Add a secondary interactive trigger in the hero CTA region (alongside `GET TICKETS` and `CALL FOR SPEAKERS`) that opens a full-stage quiz-show modal overlay in front of the hero.
- Build a randomized, animated quiz-show game about famous Black software engineers from history:
  - 5 randomized questions per round drawn from a curated pool of 12–15 pioneers.
  - Animated question intro/transitions and a mystery silhouette + `?` card that flips to reveal the engineer's real archival portrait and a short reinforcement blurb.
  - Two-attempt hint loop: 1st wrong guess shows brief feedback + a hint with options to try again or advance; 2nd wrong guess reveals the engineer + blurb and moves to the next question.
  - Confetti celebration upon round completion, with options to **Play Again** or **Continue to Site**.
- Maintain full WCAG 2.1 AA compliance, keyboard accessibility, `prefers-reduced-motion` support, and green Playwright E2E + axe-core CI checks.

### Non-Goals

- Creating or replacing the 5th Annual 2027 summit logo SVG (the site owner will supply that asset separately).
- Redesigning sections below the hero (`Location`, `Sessions`, `Speakers`, `Partners`, etc.).
- Backend leaderboards, user accounts, analytics persistence, or Sanity CMS integration for quiz questions (static JS dataset in `src/data/` for now; can migrate to Sanity later if desired).
- Sound effects / Web Audio API audio playback.

### Anti-Goals

- Obscuring or competing with the primary summit CTAs (`GET TICKETS`, `CALL FOR SPEAKERS`) or event date on initial page load.
- Shipping unverified/copyrighted photos or hotlinking external image URLs that can break.
- Adding heavy animation libraries that bloat initial homepage JS or degrade LCP.
- Causing motion sickness or axe-core failures (missing contrast, trapped/lost keyboard focus, or unpaused animations under `prefers-reduced-motion`).

## Constraints

- **Stack:** React 19, Vite 7, Tailwind CSS 3, ESM JavaScript with PropTypes (no TypeScript in root `src/`).
- **Dependencies:** Zero new runtime npm packages (Approach 1).
- **Performance:** Lazy-load `HeroQuizModal` and pioneer portrait images via dynamic `import()` so initial homepage bundle size and LCP are unaffected; keep `hero-tech-history.webp` well-compressed (target ≤ 180 KB WebP).
- **Accessibility & CI:** Must pass `pnpm run lint`, `pnpm run lint:a11y`, `pnpm run format:check`, `pnpm run build`, and `pnpm run test:e2e:ci` (including `@axe-core/playwright` on desktop and mobile).
- **Image Licensing:** Every pioneer portrait must be verified Public Domain (e.g., NASA / US Government) or Wikimedia Commons CC-BY / CC-BY-SA, bundled locally as `.webp` with attribution metadata.
- **Branching:** Implement on `feat/hero-pioneers-quiz` branched off `2027` (independent of `content/partners-updates`).

## Approaches Considered

1. **Approach 1 — Generated tech-history backdrop + real archival portraits + zero-dependency CSS/Canvas motion _(Selected)_**
   - Generate a bespoke dark-gold editorial illustration of historical computing technologies (no people) as `.webp`; curate 12–15 pioneers with verified PD/CC real photographs stored locally; animate card flips and transitions with CSS keyframes and render the finale confetti on a lightweight `<canvas>`.
   - _Tradeoff:_ Authentic documentary photos, zero new dependencies, fast LCP; CSS transitions rather than spring physics.
2. **Approach 2 — Layered SVG tech backdrop + `motion` (Framer Motion) + `canvas-confetti`**
   - Hand-crafted SVG tech silhouettes behind the hero with spring animations via `motion` and `canvas-confetti`.
   - _Tradeoff:_ Richer spring physics and infinite vector sharpness, but adds ~40 KB gzipped of new dependencies and risks a flatter/clipart-like hero backdrop.
3. **Approach 3 — Unified illustrated artwork for both hero background and engineer portraits**
   - Same lightweight CSS/Canvas architecture as Approach 1, but using generated matching portraits instead of real photographs.
   - _Tradeoff:_ 100% uniform art direction and no photo-licensing limits, but loses the historical authenticity of real archival portraits.

**Why Approach 1 was selected:** Real archival photographs carry stronger educational and cultural resonance for Black History Month, a bespoke raster illustration gives the hero richer atmosphere than flat SVGs, and keeping the feature dependency-free fits this static site's performance and maintenance goals.

## Architecture & Component Design

### Files

- `src/assets/images/hero-tech-history.webp` — New people-free hero background illustration (replaces `bhm2026.webp` in `LandingSection.jsx`).
- `src/assets/images/pioneers/*.webp` — 12–15 locally bundled, verified PD/CC portraits (~400×400 WebP).
- `src/data/pioneersQuiz.js` — Curated question pool with fields: `id`, `name`, `era`, `technology`, `question`, `hint`, `reinforcement`, `image` (imported WebP), `imageAlt`, `credit`, `license`.
- `src/components/hero/HeroQuizModal.jsx` — Lazy-loaded quiz-show modal overlay (state machine, focus management, keyboard controls, 3D portrait reveal card).
- `src/components/hero/ConfettiBurst.jsx` — Zero-dependency `<canvas>` confetti overlay using BHM palette colors (`#ffcb05`, `#cfae70`, `#c1121f`, `#1b7f3b`, `#ffffff`), automatically skipped under `prefers-reduced-motion`.
- `src/layouts/LandingSection.jsx` — Swaps hero background to `hero-tech-history.webp`, adds dark contrast scrim + subtle motion-safe drift, adds the secondary quiz trigger button below the primary CTAs, and mounts `<Suspense>` + lazy `HeroQuizModal` when activated.
- `src/index.css` — Keyframes for subtle hero backdrop drift, quiz question slide-in, 3D card flip (`perspective` / `rotateY`), wrong-guess shake, and `@media (prefers-reduced-motion: reduce)` overrides.
- `e2e/hero-quiz.spec.js` — Playwright E2E + axe-core tests covering the hero trigger, full quiz loop (wrong+hint+retry, 2nd-miss reveal, correct reveal, round completion, Play Again, Continue/Esc close), and accessibility checks.

### Hero Section (`LandingSection.jsx`)

- **Background:** Full-bleed `hero-tech-history.webp` featuring iconic computing relics in BHM black/gold lighting (punch cards, orbital trajectory telemetry, early color IBM PC, Fairchild-era game cartridge, GPS satellite grid, circuit traces, fiber/VoIP waveforms — strictly no people). Layered under a dark translucent scrim so hero typography stays high contrast.
- **Logo slot:** Keeps the left-column `bhmLogo` container unchanged structurally so the upcoming 5th Annual 2027 logo drops straight in.
- **Quiz trigger:** Placed cleanly below the `GET TICKETS` and `CALL FOR SPEAKERS` button row as a distinct secondary interactive element (e.g., an outlined gold pill/button with a game/sparkle icon: _"Who Built the Tech? Play the Quiz"_). Clearly subordinate to primary CTAs so first-time visitors are never distracted from registration or CFP.

### Quiz-Show Modal & State Machine (`HeroQuizModal.jsx`)

- **Modal behavior:** Full-screen fixed overlay (`z-50`, dark blurred backdrop) rendered in front of the hero with `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, focus trap (Tab/Shift+Tab stays inside modal), `Esc` to close, close button (`×`) in top-right, body scroll lock, and focus restoration back to the hero trigger button on close.
- **Round generation:**
  - Each round selects **5 questions** randomly (Fisher-Yates shuffle) from the 12–15 pioneer pool.
  - Each question displays **4 choices**: the correct pioneer + 3 distinct randomly selected pioneers from the same pool, shuffled in order.
  - Clicking **Play Again** tracks recently seen question IDs in component state and prioritizes unseen questions before reshuffling so consecutive rounds stay fresh.
- **Per-question states:**
  1. **`answering` (Attempt 1):**
     - Header shows round progress (e.g., `Question 1 of 5` + progress dots) and running score.
     - Visual stage shows a dark-gold circular/framed **mystery profile silhouette** with a centered `?` badge and the era/technology pill (e.g., `1970s · Video Game Cartridge`).
     - Question prompt and 4 large, keyboard-accessible answer buttons (`A`–`D`).
  2. **`wrong_first` (After 1st wrong guess):**
     - The wrong button dims, marks itself invalid (`×` icon + subtle shake), and disables so it cannot be picked twice.
     - An inline feedback callout (`aria-live="polite"`) displays brief encouraging copy plus the question's **Hint**.
     - Remaining 3 choices stay active so the player can immediately **Try Again**; a secondary **Next Question** button is also shown if they prefer to move on immediately.
  3. **`revealed_correct` (Correct on 1st or 2nd try):**
     - The mystery `?` silhouette animates (3D Y-axis flip; instant fade under `prefers-reduced-motion`) to reveal the engineer's archival portrait photo + subtle photo credit.
     - Correct choice highlights in BHM green (`#1b7f3b`) with a checkmark icon.
     - Short reinforcement description appears below/beside the portrait highlighting their impact, paired with a **Next Question** (or **See Results** on Q5) button.
  4. **`revealed_miss` (After 2nd wrong guess):**
     - Same portrait reveal + reinforcement description so the player still learns who built the technology, with the correct answer clearly highlighted and a **Next Question** (or **See Results** on Q5) button.
  5. **`complete` (End of round):**
     - **Score & celebration:** Displays total score (`X of 5`), first-try accuracy, and a compact recap strip of the 5 pioneers encountered in that round.
     - **Confetti trigger _(builder-proposed call — confirmable)_:** Fires `ConfettiBurst` when the player finishes with **3 or more correct answers** (≥ 60%), with celebratory copy; scores below 3 still get an encouraging completion card ("Now you know 5 more pioneers!") without confetti, nudging them toward **Play Again**.
     - **End actions:** **Play Again** (starts a fresh randomized 5-question round) and **Continue to Site** (closes the modal back to the hero).

### Candidate Pioneer Pool (12–15 Verified PD/CC Portraits)

Target pool spanning foundational software, systems, aerospace computing, AI ethics, and hardware/software breakthroughs—final exact roster confirmed during asset sourcing so every entry has a verified Public Domain or Creative Commons portrait:

1. **Annie Easley** — NASA Centaur rocket & energy software (NASA PD)
2. **Dorothy Vaughan** — NASA's first Black supervisor & FORTRAN pioneer (NASA PD)
3. **Katherine Johnson** — Orbital mechanics & digital flight trajectory verification (NASA PD)
4. **Mary Jackson** — NASA's first Black female engineer & aerodynamic data analysis (NASA PD)
5. **Evelyn Boyd Granville** — IBM 650/704 orbital software for Vanguard & Apollo (NASA/PD)
6. **Gladys West** — Satellite geodesy & mathematical modeling behind GPS (US Navy PD)
7. **Valerie Thomas** — NASA Landsat digital image processing & Illusion Transmitter (NASA PD)
8. **Mark Dean** — IBM PC architecture, ISA bus & first gigahertz chip (CC/Wikimedia)
9. **Jerry Lawson** — Fairchild Channel F & interchangeable video game cartridges (CC/Wikimedia)
10. **Marian Croak** — Voice over IP (VoIP) & 200+ networking patents (CC/Wikimedia)
11. **Kimberly Bryant** — Founder of Black Girls CODE (CC/Wikimedia)
12. **Joy Buolamwini** — Algorithmic Justice League & facial-recognition bias research (CC/Wikimedia)
13. **Timnit Gebru** — AI ethics & foundational dataset/fairness research (CC/Wikimedia)
14. **Ayanna Howard** — Robotics software & human-robot interaction (NASA/CC)
15. **Rediet Abebe** — Computational social science & Mechanism Design for Social Good (CC/Wikimedia)

_(If any non-NASA candidate lacks a verified freely licensed portrait on Wikimedia Commons during implementation, substitute another verified PD/CC Black computing pioneer so the final shipped pool contains at least 12 verified entries with zero unverified images.)_

## What's Left to the Builder

- Exact prompt and visual polish for generating `hero-tech-history.webp` (ensuring zero people appear and contrast works across desktop/mobile viewports).
- Exact copy for each pioneer's question, hint, and reinforcement blurb (fact-checked and concise for fast reading on mobile).
- Exact CSS animation timing, easing, and responsive modal layout breakpoints (verified across Mobile Phone, Small Tablet, and Laptop panes in Polypane).
- Exact `<canvas>` confetti particle physics, count, and cleanup duration.
- Exact Wikimedia Commons file selection, attribution strings, and WebP resize dimensions.
