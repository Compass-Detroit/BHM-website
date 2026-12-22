# Sanity Studio Setup Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Set up a standalone Sanity Studio inside `studio/` on branch `feat/sanity-studio` with 8 multi-year schemas, custom Studio Structure, and hosted deployment to Sanity (`bhmsummit.sanity.studio`).

**Architecture:** `studio/` is an independent TypeScript pnpm package (isolated via `studio/pnpm-workspace.yaml` and root ESLint/Prettier ignores) targeting Sanity project `h9t8m22b` (org `ocxxhxW4p`, dataset `production`). Five schemas match `midevfest26` for n8n/Sheet compatibility (`event`, `speaker`, `session`, `teamMember`, `partner` with optional `tier`), and three extend it for BHM-specific sections (`activity`, `scholarship`, `jobListing`).

**Tech Stack:** Sanity Studio `7.1.0`, `@sanity/vision` `7.1.0`, `@sanity/icons` `5.4.1`, React `19.3.1`, `styled-components` `6.7.0`, TypeScript `5.8`, `pnpm@10.34.10`.

**Spec:** `docs/superpowers/specs/2026-12-22-sanity-studio-design.md`

## Global Constraints

- Branch: `feat/sanity-studio` branched off `2027`.
- Sanity target: `projectId: 'h9t8m22b'`, `organizationId: 'ocxxhxW4p'`, `dataset: 'production'`, `studioHost: 'bhmsummit'`, `studioTitle: 'BHM Innovation Summit'`.
- Node floor: `>=22.12.0` (repo `.nvmrc` is `22`). Package manager: `pnpm@10.34.10`.
- Every schema uses `defineType`, `defineField`, `defineArrayMember` from `sanity`.
- Every `@sanity/icons` import MUST use its subpath (e.g. `import {CalendarIcon} from '@sanity/icons/Calendar'`) — root named exports were removed in v5 and fail at bundle time.
- Every content document except `event` carries a required `event` reference (`to: [{type: 'event'}]`) and `published` boolean (`initialValue: true`).
- Root app CI (`pnpm run lint`, `pnpm run lint:a11y`, `pnpm run format:check`, `pnpm run build`) must stay green after every task.
- Never commit `.env`, `.sanity/`, `dist/`, or `node_modules/`.
- Commit messages must follow Conventional Commits (`commitlint` enforced via Husky).

## Review Focus

- **Icons v5 subpath imports failing at bundle time:** Root imports from `@sanity/icons` pass `tsc` in some configs but fail `sanity build`. Verified by running `pnpm --dir studio run build` in Task 3.
- **Root ESLint/Prettier choking on `studio/`:** Root uses ESLint 8 + Tailwind plugin; `studio/` uses TypeScript + ESLint 9 + its own `.prettierrc` and `pnpm-lock.yaml`. Verified by running root `pnpm run lint && pnpm run lint:a11y && pnpm run format:check` in Tasks 1 and 3.
- **Invalid 24-hour times in `session` / `activity`:** `startTime` / `endTime` must reject malformed strings (`9:00`, `25:00`, `12:60`) while permitting blank values for TBD times. Verified via a shared `validateTime24` helper tested directly in Task 2.
- **Empty Events dataset in `structure.ts`:** Before any `event` documents exist in `h9t8m22b`, the dynamic `Sessions` and `Activities` year lists in `structure.ts` must render cleanly without throwing on an empty array. Verified by loading local Studio against `h9t8m22b` in Polypane in Task 4.
- **Sanity org/project access & deploy:** Verify `h9t8m22b` / `ocxxhxW4p` dataset `production` exists and accepts `sanity schemas deploy` and `sanity deploy` before saving `appId` in `studio/sanity.cli.ts` in Task 4.

---

### Task 1: Branch, Standalone `studio/` Scaffold, and Root Repo Isolation

**Files:**

- Create: `studio/package.json`
- Create: `studio/pnpm-workspace.yaml`
- Create: `studio/tsconfig.json`
- Create: `studio/eslint.config.mjs`
- Create: `studio/.prettierrc`
- Create: `studio/.gitignore`
- Create: `studio/.env.example`
- Create: `studio/env.ts`
- Create: `studio/sanity.cli.ts`
- Modify: `.eslintrc.cjs`, `.eslintrc.a11y.cjs`, `.prettierignore`, `package.json`

**Interfaces:**

- Produces (`studio/env.ts`): `projectId: string`, `dataset: string`, `studioTitle: string` (defaulting to `'h9t8m22b'`, `'production'`, `'BHM Innovation Summit'`, with `SANITY_STUDIO_PROJECT_ID` / `SANITY_STUDIO_DATASET` overrides via direct `process.env.*` access).
- Produces (root `package.json`): scripts `studio:dev`, `studio:build`, `studio:deploy` delegating via `pnpm --dir studio run ...`.

- [ ] **Step 1: Create branch `feat/sanity-studio` from `2027`**

Run: `git checkout -b feat/sanity-studio`
Expected: `Switched to a new branch 'feat/sanity-studio'` (with spec & plan docs carried onto the branch).

- [ ] **Step 2: Create `studio/` scaffold and config files**

  - `studio/package.json`: name `bhm-website-studio`, private, `"packageManager": "pnpm@10.34.10"`, scripts `dev` (`sanity dev`), `start` (`sanity start`), `build` (`sanity build`), `deploy` (`sanity deploy`), `lint` (`eslint .`), `typecheck` (`tsc --noEmit`), dependencies `sanity: ^7.1.0`, `@sanity/vision: ^7.1.0`, `@sanity/icons: ^5.4.1`, `react: ^19.3.1`, `react-dom: ^19.3.1`, `styled-components: ^6.7.0`, devDependencies `@sanity/eslint-config-studio: ^7.0.0`, `@types/react: ^19.2.14`, `eslint: ^9.28.0`, `prettier: ^3.5.0`, `typescript: ^5.8.0`, and `pnpm.onlyBuiltDependencies: ["esbuild"]`.
  - `studio/pnpm-workspace.yaml`: empty/commented root marker (`packages: ['.']` or comments only, matching `midevfest26/studio/pnpm-workspace.yaml`) so `studio/` owns its own `pnpm-lock.yaml` and `node_modules/`.
  - `studio/tsconfig.json`, `studio/eslint.config.mjs`, `studio/.prettierrc`: match `midevfest26/studio/`.
  - `studio/.gitignore`: ignore `node_modules`, `dist`, `.sanity`, `.env`, `.env.local`, `*.tsbuildinfo`.
  - `studio/.env.example`: document `SANITY_STUDIO_PROJECT_ID=h9t8m22b` and `SANITY_STUDIO_DATASET=production`.
  - `studio/env.ts`: export `projectId`, `dataset`, `studioTitle` (`'BHM Innovation Summit'` or `` `BHM Innovation Summit (${dataset})` ``).
  - `studio/sanity.cli.ts`: export `defineCliConfig` with `api: { projectId, dataset }`, `studioHost: 'bhmsummit'`, `deployment: { autoUpdates: true }`, and `project: { basePath: undefined }` omitted (keep clean Sanity v7 CLI config; verify `organizationId` / `studioHost` placement against installed `sanity/cli` types).

- [ ] **Step 3: Update root repo isolation and convenience scripts**

  - Add `'studio'` to `ignorePatterns` in `.eslintrc.cjs` and `.eslintrc.a11y.cjs`.
  - Add `studio/pnpm-lock.yaml`, `studio/node_modules`, `studio/dist`, `studio/.sanity` to `.prettierignore`.
  - Add `"studio:dev": "pnpm --dir studio run dev"`, `"studio:build": "pnpm --dir studio run build"`, `"studio:deploy": "pnpm --dir studio run deploy"` to root `package.json`.

- [ ] **Step 4: Install Studio dependencies and verify isolation**

Run: `pnpm --dir studio install && pnpm --dir studio install --frozen-lockfile`
Expected: `studio/pnpm-lock.yaml` created cleanly; second run reports `Already up to date`.

Run: `pnpm run lint && pnpm run lint:a11y && pnpm run format:check && pnpm run build`
Expected: Root checks all exit 0 with zero warnings.

- [ ] **Step 5: Commit scaffold and docs**

Commit `docs/superpowers/`, root config updates, and `studio/` scaffold with:
`chore(studio): scaffold standalone Sanity Studio in studio/`

---

### Task 2: Core Schemas (`event`, `speaker`, `session`, `teamMember`, `partner`)

**Files:**

- Create: `studio/schemaTypes/lib/timeValidation.ts`
- Create: `studio/schemaTypes/event.ts`
- Create: `studio/schemaTypes/speaker.ts`
- Create: `studio/schemaTypes/session.ts`
- Create: `studio/schemaTypes/teamMember.ts`
- Create: `studio/schemaTypes/partner.ts`
- Create: `studio/schemaTypes/index.ts`

**Interfaces:**

- Produces (`studio/schemaTypes/lib/timeValidation.ts`): `validateTime24(value: string | undefined): true | string` — accepts empty/undefined or `HH:mm` where `00 <= HH <= 23` and `00 <= mm <= 59`.
- Produces (`studio/schemaTypes/*.ts`): named exports `event`, `speaker`, `session`, `teamMember`, `partner` (`defineType` documents).
- Consumes: `@sanity/icons/<Icon>` subpath imports (`CalendarIcon`, `UserIcon`, `PresentationIcon`, `UsersIcon`, `HandshakeIcon` — verify exact icon filenames inside `studio/node_modules/@sanity/icons/` before writing imports).

- [ ] **Step 1: Verify exact `@sanity/icons` v5 subpath filenames**

Run: `ls studio/node_modules/@sanity/icons/` (or inspect `package.json` `exports` of `@sanity/icons`)
Expected: Confirmed exact subpath export names for all 8 schema icons before importing them.

- [ ] **Step 2: Create `studio/schemaTypes/lib/timeValidation.ts` and test boundary inputs**

Implement `validateTime24(value: string | undefined): true | string` accepting empty/undefined and valid 24-hour `HH:mm` (`00:00`–`23:59`), rejecting `9:00`, `24:00`, `25:00`, `12:60`, `abc`.

Run quick Node check against `timeValidation.ts`:
`node --experimental-strip-types -e "import {validateTime24} from './studio/schemaTypes/lib/timeValidation.ts'; for (const [v, ok] of [[undefined,true],['',true],['00:00',true],['09:30',true],['23:59',true],['9:00',false],['24:00',false],['12:60',false]]) { const r = validateTime24(v); if ((r === true) !== ok) throw new Error(v + ' -> ' + r); } console.log('timeValidation OK')"`
Expected: `timeValidation OK`

- [ ] **Step 3: Author the 5 matched schemas**

  - `studio/schemaTypes/event.ts`: `midevfest26` fields (`title`, `year`, `slug`, `sheetId`, `driveFolderId`, `timezone`) + BHM fields (`isoDate` (`date`), `displayDate`, `timeRange`, `venue` object `{name, room, address, parkingNote}`, `ticketsUrl`, `speakersUrl`, `status` radio `upcoming` | `active` | `past`).
  - `studio/schemaTypes/speaker.ts`: exact `midevfest26` fields, groups (`profile`, `social`, `import`), and preview (`name`, `year · organization`, `headshot`).
  - `studio/schemaTypes/session.ts`: exact `midevfest26` fields using `validateTime24` for `startTime`, `participants` (`sessionParticipant` object array with `min(1)`), and preview (`title`, `year · track · startTime`).
  - `studio/schemaTypes/teamMember.ts`: exact `midevfest26` fields (`teamGroup`: `compass` | `devteam`), groups, and preview.
  - `studio/schemaTypes/partner.ts`: `midevfest26` fields with `tier` **optional** (same 6 tier options retained), `status` required (`active` | `prospect` | `lapsed` | `declined`), `logo` with `alt` subfield, `logoSurface` defaulting to `'light'`, groups, orderings, and preview.
  - `studio/schemaTypes/index.ts`: export `schemaTypes = [event, speaker, session, teamMember, partner]`.

- [ ] **Step 4: Typecheck core schemas**

Run: `pnpm --dir studio run typecheck`
Expected: Exits 0 with no TypeScript errors.

- [ ] **Step 5: Commit core schemas**

Commit `studio/schemaTypes/` with:
`feat(studio): add core multi-year Sanity schemas`

---

### Task 3: BHM Schemas (`activity`, `scholarship`, `jobListing`), Studio Structure & Config

**Files:**

- Create: `studio/schemaTypes/activity.ts`
- Create: `studio/schemaTypes/scholarship.ts`
- Create: `studio/schemaTypes/jobListing.ts`
- Modify: `studio/schemaTypes/index.ts`
- Create: `studio/structure.ts`
- Create: `studio/sanity.config.ts`

**Interfaces:**

- Consumes: `validateTime24` from Task 2, `projectId`, `dataset`, `studioTitle` from Task 1, and all 8 document types from `studio/schemaTypes/index.ts`.
- Produces (`studio/sanity.config.ts`): default Sanity Studio config with `structureTool({structure})`, `visionTool()`, `schemaTypes`, and initial value templates `session-for-event` and `activity-for-event` (`parameters: [{name: 'eventId', type: 'string'}]`).
- Produces (`studio/structure.ts`): `structure: StructureResolver` with dynamic per-year lists for Sessions & Activities, Active / Pipeline & past / All for Partners, and ordered lists for Events, Speakers, Team, Scholarships, and Job Board.

- [ ] **Step 1: Author the 3 new BHM schemas and register all 8 in `index.ts`**

  - `studio/schemaTypes/activity.ts`: `event` ref (required), `title` (required), `slug` (required), `track`, `startTime` (`validateTime24`), `endTime` (`validateTime24` + cross-field check that `endTime > startTime` when both set), `room`, `content` (`text`), `cta` (`object`: `text`, `url`, `ariaLabel`), `sortOrder` (default `0`), `published` (default `true`), `importKey` (readOnly). Preview: `title`, subtitle `year · track · startTime`.
  - `studio/schemaTypes/scholarship.ts`: `event` ref (required), `organizationName` (required), `slug` (required), `partner` (optional ref to `partner`), `logo` (`image` with `alt` subfield), `url`, `winners` (`array` of `scholarshipWinner` objects: `name` required, `position`, `organization`, `conference`, `conferenceUrl`, `photo` with hotspot), `sortOrder` (default `0`), `published` (default `true`). Preview: `organizationName`, subtitle `year · N winner(s)`, media `logo`.
  - `studio/schemaTypes/jobListing.ts`: `event` ref (required), `name` (required), `slug` (required), `logo` (`image` with `alt` subfield), `website` (`url`, required), `isResumeDrop` (boolean, default `false`), `sortOrder` (default `0`), `published` (default `true`). Preview: `name`, subtitle `year · Resume Drop` (when `isResumeDrop`), media `logo`.
  - Update `studio/schemaTypes/index.ts` to export all 8 types: `[event, speaker, session, activity, teamMember, partner, scholarship, jobListing]`.

- [ ] **Step 2: Create `studio/structure.ts` and `studio/sanity.config.ts`**

  - `studio/structure.ts`: mirror `midevfest26/studio/structure.ts` with `SANITY_API_VERSION = '2026-12-22'`, dynamic year-scoped child lists for both **Sessions** (`session-for-event`) and **Activities** (`activity-for-event`) that handle empty `events` arrays cleanly, **Partners** split into Active / Pipeline & past / All partners, plus **Events** (`year desc`), **Speakers** (`name asc`), **Team**, **Scholarships**, and **Job Board**.
  - `studio/sanity.config.ts`: wire `defineConfig` with `projectId`, `dataset`, `title: studioTitle`, `structureTool({structure})`, `visionTool()`, `schemaTypes`, and both initial value templates (`session-for-event`, `activity-for-event`).

- [ ] **Step 3: Validate Studio types, schema, lint, and build, plus root app checks**

Run: `pnpm --dir studio run typecheck && pnpm --dir studio exec sanity schema validate && pnpm --dir studio run lint && pnpm --dir studio run build`
Expected: All four commands exit 0 with zero errors (confirming all `@sanity/icons` subpath imports bundle cleanly).

Run: `pnpm run lint && pnpm run lint:a11y && pnpm run format:check && pnpm run build`
Expected: Root app checks all exit 0 with zero warnings.

- [ ] **Step 4: Commit BHM schemas, structure, and config**

Commit `studio/` changes with:
`feat(studio): add BHM schemas, custom structure, and Studio config`

---

### Task 4: Local Smoke Test in Polypane & Deploy Studio to Sanity

**Files:**

- Modify: `studio/sanity.cli.ts` (record `appId` returned by `sanity deploy`)

**Interfaces:**

- Consumes: Built Studio from Task 3 targeting `h9t8m22b` / `production` / org `ocxxhxW4p`.
- Produces: Deployed schema + hosted Studio at `https://bhmsummit.sanity.studio` with `appId` pinned in `studio/sanity.cli.ts`.

- [ ] **Step 1: Verify Sanity project `h9t8m22b` and dataset `production` exist**

Run: `pnpm --dir studio exec sanity dataset list`
Expected: Lists `production` (if dataset does not exist yet, confirm with user before creating it).

- [ ] **Step 2: Smoke-test local Studio in Polypane**

Start `pnpm run studio:dev` (`http://localhost:3333`), open in Polypane, verify Studio loads without runtime/console errors and displays Events, Speakers, Sessions, Activities, Team, Partners, Scholarships, and Job Board in the sidebar (even with 0 events). Stop dev server after verification.

- [ ] **Step 3: Deploy schema and Studio to Sanity**

Confirm with user before running `sanity deploy` (external/shared resource).
Run: `pnpm --dir studio exec sanity schemas deploy`
Run: `pnpm run studio:deploy`
Expected: Schema deployed to `h9t8m22b/production` and Studio deployed to `https://bhmsummit.sanity.studio`; note generated `appId`.

- [ ] **Step 4: Save `appId` in `studio/sanity.cli.ts`, re-verify, and commit**

Record `appId` in `studio/sanity.cli.ts` (matching `midevfest26/studio/sanity.cli.ts`), run:
`pnpm --dir studio run typecheck && pnpm --dir studio run lint && pnpm --dir studio run build && pnpm run lint && pnpm run format:check && pnpm run build`
Expected: All checks exit 0.

Commit with:
`chore(studio): record deployed Sanity Studio appId`
