# 2027 rollover and cleanup

## Goal

Move the site from the 2026 summit to the 2027 summit, keeping the current look and stack.

## Event config

New file `src/data/event.js` holds the year, display date, venue name and address,
directions and map URLs, ticket URL and call-for-speakers URL. Components read from it.

| Value             | Setting                                                  |
| ----------------- | -------------------------------------------------------- |
| Year              | 2027                                                     |
| Date              | Saturday, February 27, 2027 (hours not yet known)        |
| Venue             | Hollywood Casino Hotel at Greektown, Conference Center   |
| Address           | 555 E. Lafayette St, Detroit, MI 48226                   |
| Tickets           | https://bit.ly/bhmsummit27                               |
| Call for speakers | https://bit.ly/compass-speakers-27                       |

Venue details come from GDG-Detroit/midevfest26.

## Changes

**Top of page**
- Show 2027. "Get Tickets" uses the new link; add a "Call for Speakers" button.
- Remove DTE from the intro paragraph; other hosts stay.
- Update logo alt text, page metadata and social card text. Check images for a visible year.

**Location**
- Show the Greektown venue, map and directions in the current visual style.
- Remove DTE, MGM parking and Lumen. Parking reads "details coming soon".
- Show the date without hours; the `<time>` value is `2027-02-27`.

**Sessions and speakers**
- Label both as being from the 2026 Summit. The 2026 data stays where it is.
- Hide the Map tab. Keep `VenueMaps.jsx` for later.
- Remove the DTE room locations from the track headings.
- Replace the DevFest "apply to speak" links with the new speakers link.

**Cleanup**
- Remove visible DevFest 2025 leftovers (links, labels, default alt text).

**CI**
- `.github/workflows/ci.yml` runs on `2027` instead of `main`.

## Unchanged

- DTE in Partners, Job Board and 2026 session text.
- 2026 signup, resume drop and membership links.

## Branch rollout

1. Create `2027` from `2026`.
2. Open the changes as a pull request into `2027`.
3. After merge, make `2027` the GitHub default branch and the Vercel production branch.

## Verification

- `npm run lint`, `npm run format:check` and `npm run build` pass.
- Check the home page in a browser at desktop and mobile widths: links, map, labels,
  no Map tab, no DTE at the top or in Location.
