# Report — dashboard verification (design match, responsiveness, accessibility)

Task W24 · Plan: `apps/coffra-web/docs/plans/W24-design-verification.md` · Screens: `design/screens/dashboard.html` and
the three state screens · Date: 2026-12-07.

## Method

- Web as `next start` against a mock API with the figures of the design brief; the design HTML and the web in the same
  Chrome 158 with the same viewport (device metrics override, so 390 and 320 px are real).
- Block rectangles compared one by one, full pages compared by pixels, states `empty`, `error`, `401`, `loading`, `busy`.
- axe-core 4.14.1 (`wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`, `best-practice`), Lighthouse 13.7.0, keyboard
  and accessibility tree probes. The scripts live outside the repo.
- Real `coffra-be` with the dev user for periods, currencies, empty user and missing token.

## Result of the design match

- All blocks of the dashboard are where the design has them on 1440, 1100, 768 and 390, except the month trend card
  (deviation 2), which moves what follows it up by the same amount.
- The notices of `empty`, `error` and `401` have the same position and size as the design on all four widths (pixel
  difference 0.07 – 0.64 %).
- The loading page has the same height as the design on all four widths.

## Deviations

| #   | Where                   | Deviation                                                                                                                                                                                                        | Status               |
| --- | ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- |
| 1   | Navigation, all widths  | One item (Přehled) instead of five                                                                                                                                                                               | accepted (requester) |
| 2   | Month trend note        | A short static sentence instead of the paragraph about a planned payment; the card is 18 px (1440, 768) or 36 px (1100, 390) shorter. The contract does not mark planned payments (assumption 5 of the web plan) | accepted (requester) |
| 3   | Sidebar                 | Sticky and as high as the window; the design draws it as high as the page                                                                                                                                        | accepted (requester) |
| 4   | Skeleton                | Shapes follow placeholder text, so their widths differ from the fixed blocks of the design (the legend of the trend has three, not one); no shape under the title, where the design has one; page heights match  | accepted (requester) |
| 5   | Skeleton, 1100 and 768  | The page jumped when data arrived (wrapped sum, wider legend, longer note)                                                                                                                                       | fixed                |
| 6   | Title without a caption | An empty line moved the title by 2 px                                                                                                                                                                            | fixed                |
| 7   | `empty`, `error`, `401` | The band takes the whole screen and the notice stands in its middle; the design draws a band as high as the notice with the page below. Changed after the measurements above                                     | accepted (requester) |

## Accessibility findings

| #   | Finding                                                                                                    | Status                                 |
| --- | ---------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| 7   | Title, verdict and charts were outside the `main` landmark                                                 | fixed (`PageMain`)                     |
| 8   | Focus ring on the dark band 2.27 – 2.73 : 1 against the controls (needs 3 : 1)                             | fixed: 12.3 : 1 and 14.8 : 1           |
| 9   | `prefers-reduced-motion` did not stop the pulse of the skeleton (selector specificity)                     | fixed: 160 running animations → 0      |
| 10  | Month trend with 12 months at 390: touch zones 23.3 px wide, the two end zones 11.7 px (WCAG 2.5.8: 24 px) | fixed after the task, see below        |
| 11  | Period change: secondary text of the dimmed content 2.64 : 1 on white (primary 4.72, band 6.18)            | accepted in W22 (`opacity.busy` 0.6)   |
| 12  | First load: the skeleton is `aria-hidden` and only `aria-busy` is set, so no text announces the loading    | fixed after the task                   |
| 13  | No skip link                                                                                               | fixed after the task                   |
| 14  | `favicon.ico` answers 404 (Lighthouse best practices 96)                                                   | fixed after the task                   |
| 15  | „Přidat transakci“ is `aria-disabled` without `href`, so Tab skips it                                      | intended until the transactions screen |

## After the task (2026-12-08)

- Finding 10: for a finger or a pen the plot is one target where the position picks the month (a slide shows the month
  under it, lifting keeps it), which WCAG 2.5.8 counts as one target; a vertical swipe still scrolls. The two end zones
  reach 12 px past the plot. One month alone is still 23.3 px wide at 390 and 17 px at 320: wider ones would need a
  change of the design.
- Finding 12: a busy screen holds a `status` with „Načítá se přehled“. Seen in the accessibility tree, not heard in a
  screen reader.
- Finding 13: „Přeskočit na obsah“ is the first stop of Tab and moves the focus to `main`.
- Finding 14: `src/app/favicon.ico`, a „C“ on `accent.primary`. A placeholder, the design has no mark.
- Real `coffra-be`: 588 checks of the page against the answer of the API (totals, shares, every category and month,
  `3m`, `6m`, `1y`, both currencies, `cs` and `en`), no mismatch. Currency and period switch, retry after the API came
  back, no token. The empty user was not repeated.
- axe: page 48 runs and stories 154 runs, no violation. Lighthouse: accessibility 100, best practices 100.

## Automated checks

| Tool                 | Target                                                       | Runs | Violations / score                   |
| -------------------- | ------------------------------------------------------------ | ---- | ------------------------------------ |
| axe                  | page: 6 states × 1440, 1100, 768, 390 × `cs`, `en`           | 48   | 0                                    |
| axe                  | page against `coffra-be`, empty user: 1440, 390 × `cs`, `en` | 4    | 0                                    |
| axe                  | 77 stories × 1440, 390                                       | 154  | 0                                    |
| Lighthouse (mobile)  | `/cs?period=6m`                                              | 1    | accessibility 100, best practices 96 |
| Lighthouse (desktop) | `/cs?period=6m`                                              | 1    | accessibility 100, best practices 96 |

What axe could not decide: contrast of the figure in the middle of a ring (measured by hand: 14.82 and 6.91 : 1) and the
target size in three month trend stories (finding 10).

`@storybook/addon-a11y` is in the Storybook host; the „Accessibility“ tab is present. Its content was not compared with
the script story by story.

## Keyboard and structure

- Tab order follows the visual order on 1440 and 390; no positive `tabindex`.
- `Enter` and `Space` work on the segmented controls; focus stays on the period after the change.
- The month trend is one tab stop; arrows and `End` move between months, `Escape` hides the figures.
- `aria-current="page"` only on Přehled. Rings and the trend have names with their figures.

## Responsiveness

- No horizontal scroll on 320, 600, 601, 640 (1280 at 200 % zoom), 1024 and 1025 in `cs` and `en`.
- The sidebar appears from 1025.
- The notice of every state is above the fold on 1440 × 900 and 390 × 664 (it ends at 306 px at the latest, the tab bar
  starts at 594).
- A category name of 93 characters does not overflow the ring card on 390 and 320.

## Real API

- `3m`, `6m`, `1y` × `CZK`, `EUR` render with the figures of the API; the currency switch calls nothing.
- Empty user (account deleted, signed in again): the empty state. The database was seeded again afterwards.
- No token: the lapsed-session notice with a link back.
- An unknown `?period=` shows `6m`; the address keeps the value.
- The browser sent no request outside the web; no token or API address in the HTML or in `.next/static`.
- API down and API error were checked against the mock only.

## Boundaries

- No bare hex colour in `apps/coffra-web/src` and `packages/components/src`.
- No arithmetic over amounts. The two `Number(` calls are the grid of the trend and a colour index of the skeleton.
- `coffra-logic` tests (122) and lint pass. Every component of `coffra-components` has stories (`Icon` was added).

## Not verified

- A screen reader. Names and roles come from the accessibility tree.
- The look of the `en` texts (only overflow and axe).
- Touch on a real device.
