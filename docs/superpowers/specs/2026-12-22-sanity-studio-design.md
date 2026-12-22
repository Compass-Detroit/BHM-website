# Sanity Studio Setup & Schema Design

## Goal

Set up a standalone Sanity Studio inside `studio/` on a new branch (`feat/sanity-studio`), connected to the dedicated BHM Innovation Summit Sanity project, with multi-year schemas covering both `midevfest26`'s proven core model and BHM-specific sections, starting with 2026 archived/program content and ready for 2027+.

## Sanity Project Target

| Setting         | Value                                   |
| --------------- | --------------------------------------- |
| Project ID      | `h9t8m22b`                              |
| Organization ID | `ocxxhxW4p`                             |
| Dataset         | `production`                            |
| Studio Title    | `BHM Innovation Summit`                 |
| Hosted Hostname | `bhmsummit` (`bhmsummit.sanity.studio`) |

## Scope

### In Scope (this branch)

- Create standalone `studio/` folder with its own `package.json`, `pnpm-workspace.yaml`, `pnpm-lock.yaml`, `tsconfig.json`, `eslint.config.mjs`, `.prettierrc`, `.env.example`, and `.gitignore`.
- Author 8 multi-year schemas in `studio/schemaTypes/` using `defineType`, `defineField`, `defineArrayMember`, and subpath icon imports (`@sanity/icons/<Icon>`).
- Author custom Studio Structure (`studio/structure.ts`) and initial value templates in `studio/sanity.config.ts`.
- Wire root repo ignores and convenience scripts (`studio:dev`, `studio:build`, `studio:deploy`) without affecting root app CI (`lint`, `lint:a11y`, `format:check`, `build`).
- Validate and build Studio locally, then deploy schemas and hosted Studio to Sanity from the local CLI.

### Non-Goals (follow-up PR)

- Importing existing `src/data/2026/` records and image assets into Sanity.
- Building `scripts/fetch-event-data.mjs` or `scripts/sanity-import/` pipelines.
- Modifying React frontend components or `/past-events` routing.

### Anti-Goals

- Embedding Sanity Studio inside the Vite `src/` app.
- Mixing Studio dependencies into the root `package.json`.
- Breaking n8n / Google Sheets import compatibility with `midevfest26`'s shared types (`event`, `speaker`, `session`, `teamMember`, `partner`).
- Committing `.env` files, tokens, or `.sanity/` build artifacts.

## Approaches Considered

1. **Studio-first (Selected):** Scaffold `studio/`, model all 8 schemas and Studio Structure, verify locally, and deploy Studio + schemas to Sanity first. Data import and build-time frontend fetch follow in a separate PR.
   - _Why:_ Keeps PRs focused and reviewable; lets organizers inspect and refine the live Studio forms before importing 2026 records or changing site builds.
2. **End-to-end in one branch:** Scaffold Studio, import 2026 data/assets, and switch the React app to build-time Sanity JSON in one PR.
   - _Tradeoff:_ Combines Studio setup, asset migration, and frontend data-layer changes in a single large PR.

## Architecture & Directory Layout

```text
studio/
├── .env.example
├── .gitignore
├── .prettierrc
├── env.ts
├── eslint.config.mjs
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml     # Isolates studio/ as its own pnpm root
├── sanity.cli.ts           # projectId, dataset, organizationId, deployment
├── sanity.config.ts        # plugins, schemaTypes, initial value templates
├── structure.ts            # Custom multi-year Studio sidebar
├── tsconfig.json
└── schemaTypes/
    ├── index.ts
    ├── event.ts
    ├── speaker.ts
    ├── session.ts
    ├── activity.ts
    ├── teamMember.ts
    ├── partner.ts
    ├── scholarship.ts
    └── jobListing.ts
```

Root files updated:

- `.eslintrc.cjs` & `.eslintrc.a11y.cjs`: add `'studio'` to `ignorePatterns`.
- `.prettierignore`: add `studio/pnpm-lock.yaml`, `studio/node_modules`, `studio/dist`, `studio/.sanity`.
- `package.json`: add `studio:dev`, `studio:build`, `studio:deploy` scripts delegating via `pnpm --dir studio run ...`.

## Schema Specifications

Every content document (except `event`) carries a required `event` reference so 2026, 2027, and future summit years coexist cleanly in one dataset, plus a `published` boolean (`initialValue: true`) for soft-unpublishing without deleting history.

### 1. `event` (matched + extended)

- Core (`midevfest26` parity): `title` (required), `year` (required integer 2020–2100), `slug` (required), `sheetId`, `driveFolderId`, `timezone` (default `America/Detroit`).
- BHM event metadata (replaces static `src/data/event.js` later):
  - `isoDate` (`date`), `displayDate` (`string`, e.g. `Saturday, February 27, 2027`), `timeRange` (`string`, optional until hours are finalized)
  - `venue` (`object`): `name`, `room`, `address`, `parkingNote`
  - `ticketsUrl` (`url`), `speakersUrl` (`url`)
  - `status` (`string` radio: `upcoming` | `active` | `past`)
- Preview: `title`, subtitle `year · status`.

### 2. `speaker` (matched with `midevfest26`)

- Groups: `profile` (default), `social`, `import`.
- Fields: `event` (ref `event`, required), `name` (required), `slug` (required), `headshot` (`image`, hotspot, required), `bio` (`text`, required), `organization` (required), `position` (required), `isWTM` (boolean), `isGDE` (boolean), `featuredSession` (ref `session`), `published` (boolean, default `true`), `email` (organizer-only), `linkedIn` (`url`), `twitter`, `github`, `instagram`, `mastodon` (`url`), `website` (`url`), `importKey` (readOnly), `headshotFilename`.
- Preview: `name`, subtitle `year · organization`, media `headshot`.

### 3. `session` (matched with `midevfest26`)

- Fields: `event` (ref `event`, required), `title` (required), `slug` (required), `abstract` (`text`), `description` (`text`), `track` (`string`, free text), `tags` (`string[]`), `startTime` (`HH:mm` 24-hour validated), `room` (`string`, free text; left blank for archived years across venue changes), `durationMinutes` (`number`, default `60`, 1–480), `isPanel` (boolean), `participants` (`array` of `sessionParticipant` objects with `speaker` ref, `sortOrder`, `isModerator`; `min(1)`), `published` (boolean, default `true`), `importKey` (readOnly).
- Preview: `title`, subtitle `year · track · startTime`.

### 4. `activity` (new — non-speaker schedule items)

- Keeps non-speaker schedule cards (Check-In & Breakfast, Techie Hour & Networking, Resume Review & Mock Interviews, Career Mentorship) separate from `session` so `session`'s `participants.min(1)` validation and n8n import pipeline remain unchanged.
- Fields: `event` (ref `event`, required), `title` (required), `slug` (required), `track` (`string`, must match schedule track names), `startTime` (`HH:mm`, validated), `endTime` (`HH:mm`, validated), `room` (`string`, e.g. `in Town Square` or `at Lumen Detroit`), `content` (`text`, optional), `cta` (`object`: `text`, `url`, `ariaLabel`), `sortOrder` (`number`, default `0`), `published` (boolean, default `true`), `importKey` (readOnly).
- Preview: `title`, subtitle `year · track · startTime`.

### 5. `teamMember` (matched with `midevfest26`)

- Groups: `profile` (default), `social`, `import`.
- Fields: `event` (ref `event`, required), `name` (required), `slug` (required), `headshot` (`image`, hotspot), `role` (required), `organization`, `university`, `bio` (`text`), `teamGroup` (`compass` | `devteam`, required — matches the two groups rendered in BHM's `team.js`), `commits` (`number`, integer ≥ 0), `sortOrder` (default `0`), `published` (default `true`), `linkedIn` (`url`), `twitter`, `github`, `importKey` (readOnly), `headshotFilename`.
- Preview: `name`, subtitle `year · group · role`, media `headshot`.

### 6. `partner` (matched with `midevfest26`, optional `tier`)

- Groups: `profile` (default), `logo`, `import`.
- Fields: `event` (ref `event`, required), `name` (required), `slug` (required), `tier` (`diamond` | `platinum` | `gold` | `community` | `media` | `fuel`, **optional** so BHM's flat partner list works cleanly while preserving tier support for future years), `status` (`active` | `prospect` | `lapsed` | `declined`, default `active`, required), `url` (`url`), `description` (`text`), `sortOrder` (default `0`), `published` (default `true`), `logo` (`image`, hotspot `false`, `alt` subfield), `logoSurface` (`dark` | `light` radio, default `light` to match BHM's white partners grid), `importKey` (readOnly), `logoFilename`.
- Preview: `name`, subtitle `year · tier · status · unpublished`, media `logo`.

### 7. `scholarship` (new)

- Models an awarding organization and its scholarship winners for a given event year (mirroring `src/data/2026/scholarships.js`).
- Fields: `event` (ref `event`, required), `organizationName` (required), `slug` (required), `partner` (optional ref `partner` to link back to an existing partner org), `logo` (`image`, `alt` subfield), `url` (`url`), `winners` (`array` of `scholarshipWinner` objects: `name` required, `position`, `organization`, `conference`, `conferenceUrl` (`url`), `photo` (`image`, hotspot)), `sortOrder` (default `0`), `published` (default `true`).
- Preview: `organizationName`, subtitle `year · N winner(s)`, media `logo`.

### 8. `jobListing` (new)

- Models hiring organizations and the Resume Drop entry in `src/data/2026/jobboard.js`.
- Fields: `event` (ref `event`, required), `name` (required), `slug` (required), `logo` (`image`, `alt` subfield), `website` (`url`, required), `isResumeDrop` (boolean, default `false`), `sortOrder` (default `0`), `published` (default `true`).
- Preview: `name`, subtitle `year · Resume Drop` (if flagged), media `logo`.

## Studio Structure (`studio/structure.ts`)

- **Events** (ordered by `year desc`)
- Divider
- **Speakers** (A–Z)
- **Sessions** → dynamically grouped by Event year (with `session-for-event` initial value template) + **All sessions**
- **Activities** → dynamically grouped by Event year (with `activity-for-event` initial value template) + **All activities**
- Divider
- **Team** (ordered by `teamGroup`, `sortOrder`, `name`)
- **Partners** → **Active**, **Pipeline & past**, **All partners**
- **Scholarships** (ordered by `sortOrder`, `organizationName`)
- **Job Board** (ordered by `sortOrder`, `name`)

## Verification & Deployment

1. Local Studio checks inside `studio/`:
   - `pnpm install`
   - `pnpm exec tsc --noEmit`
   - `pnpm exec sanity schema validate`
   - `pnpm run build`
2. Root app checks (confirm zero regressions):
   - `pnpm run lint`
   - `pnpm run lint:a11y`
   - `pnpm run format:check`
   - `pnpm run build`
3. Sanity Cloud deployment (from `studio/`):
   - `pnpm exec sanity schemas deploy`
   - `pnpm run deploy` (hosted at `https://bhmsummit.sanity.studio`; save generated `appId` into `studio/sanity.cli.ts`).
