# Report — dashboard states (web)

Screens: `apps/coffra-web/design/screens/dashboard-empty.html`, `dashboard-loading.html` (skeleton by default, the
period change at `#busy`), `dashboard-error.html` (failure by default, the lapsed session at `#expired`) · Brief:
`apps/coffra-web/design/brief.md` → Dashboard → States · Plan: `apps/coffra-web/docs/plans/W22-states-design.md` ·
Direction: `design/DESIGN.md` (B — Verdict band, unchanged). Reference screen, not edited: `dashboard.html`.
Date: 2026-12-06.

## Revisions

| #   | What                                                                                                                                                                                   | Why                                                                                                               |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| 1   | The three state screens, the **Notice** and **Skeleton** components, the token `opacity.busy` (0.6)                                                                                    | W22: the dashboard had only the happy path; the empty window drew a blank page and a period change gave no signal |
| 2   | The skeleton pulses (`.sk`, opacity full to `opacity.busy` and back), new token `duration.pulse` (1600 ms), still under `prefers-reduced-motion`; Motion intent of `DESIGN.md` changed | requester's review of the skeleton: "it would be nice if it pulsed"                                               |

Fix rounds: 2 of 2 on the skeleton, none on the messages. Round 1: the skeleton's ring legends overflowed a ring card at
390 (a name shape wider than the card; shapes in a legend row now follow the row) and the Sum card was wider than
the real one, which wrapped the verdict at 1100 (shapes narrowed to the real widths). Round 2: an empty `h3` in the
skeleton skipped a heading level (the shapes are now `p`).

## Gate result

| Check                                           | Command                                                                                                                                             | Result                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ----------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Deterministic detector (incl. WCAG AA contrast) | `pnpm dlx impeccable detect <screen> --json` (exit code read from a redirect)                                                                       | `dashboard-empty.html` exit `0`, no findings. `dashboard-error.html` exit `0`, no findings (both states). `dashboard-loading.html` exit `2`, **one finding, accepted** — see below. The skeleton and the `#busy` state are in the one file                                                                                                                                                                                                                                                                                                         |
| Brand / generic score                           | `pnpm dlx designlang verify-ui localhost:4321/<screen> --brand <brand file>` (designlang 13.4.1), run for every file and for `#busy` and `#expired` | PASS in all 5 runs — on brand 99/100, generic look 0/100, no drift (390, 768, 1280)                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| Token discipline                                | script over each `<style>` block                                                                                                                    | no hex, `px`, colour function, `position: absolute`, `backdrop-filter`, `filter`, `box-shadow`, `transform` or `transition` outside `:root` (`animation` only on `.sk`, revision 2) except the two media-query widths (1024, 600); every custom property defined is used and every one used is defined (`--share` of the share bars is data and is not used by the states); every token value equals `design/tokens/*.json` (54 / 82 / 54 values; the font family is in `DESIGN.md`). `--opacity-busy: 0.6` equals `spacing.json` → `opacity.busy` |
| Requester's constraints                         | screenshots and measured positions                                                                                                                  | all met — see the table                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |

Findings accepted on purpose:

- `low-contrast` in `dashboard-loading.html` (warning; the only finding): `3.6:1 (need 4.5:1) — text #6a6d7d on #12141c`.
  It is the caption `Rozdíl za 6 měsíců, 1. 6. – 30. 11. 2026` (`band.text.secondary`, `#a4a9bd`) in the `#busy` state,
  seen through `opacity: 0.6` over the band. The detector does read the dim. Why it is kept: the state is transient (it
  lasts until the answer of the API) and shows the previous figures on purpose; the figures that carry the answer stay
  above AA (see the numbers below). The captions and the secondary amounts of the dimmed region do **not** reach 4.5 : 1
  at 0.6, and no usable value fixes that: `text.secondary` on a light card needs about 0.85 to pass, which is a dim
  nobody sees. **Open for the requester:** keep 0.6 (this), or raise the token; the numbers are below.

Contrast of the dimmed state (WCAG relative luminance; the group is composited over its backdrop, `band.bg` or
`bg.page`; ratio of text to its card):

| Pair                                                                  | 1.0   | 0.7  | **0.6**  | 0.5  |
| --------------------------------------------------------------------- | ----- | ---- | -------- | ---- |
| band: `band.text.primary` on `band.surface`                           | 14.82 | 7.92 | **6.16** | 4.67 |
| band: `band.text.primary` on `band.bg` (verdict text)                 | 16.88 | 8.64 | **6.63** | 4.96 |
| band: net `band.amount.positive` on `band.bg` (display size, needs 3) | 10.05 | 5.45 | **4.31** | 3.36 |
| light: `text.primary` on `bg.surface`                                 | 18.04 | 6.83 | **4.84** | 3.51 |
| band: `band.text.secondary` on `band.surface`                         | 6.91  | 4.08 | **3.34** | 2.71 |
| band: `band.text.secondary` on `band.bg` (verdict caption)            | 7.87  | 4.45 | **3.59** | 2.87 |
| light: `text.secondary` on `bg.surface`                               | 6.35  | 3.27 | **2.68** | 2.23 |

At 0.6 every primary text and figure passes AA (lowest 4.84); 0.5 would put the light primary text below it (3.51), so
0.6 is the lowest value that keeps the primary text readable.

### How the brand check was run

As for the dashboard (`reports/dashboard.md`): `--brand design/DESIGN.md` fails because the skeleton of `DESIGN.md` has
no YAML front matter, so a brand file derived from the tokens was used (primary `#4b4ee8`, secondary `#14161f`, the
`bg` and `band` colours, Urbanist, radii 4 / 12 / 24 / 999, spacing base 4). It lives outside the repo. The screens
were served with `python -m http.server 4321 -d apps/coffra-web/design/screens`, then stopped.

## The token

|                     |                                                                                                                                                                                        |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source              | `packages/tokens/src/spacing.ts` → `export const opacity = { busy: 0.6 } as const` (the file of `radius`, `borderWidth`, `size`, `breakpoint`)                                         |
| Token path          | `opacity.busy`                                                                                                                                                                         |
| Value               | `0.6` (unitless, 0 to 1)                                                                                                                                                               |
| CSS custom property | `--opacity-busy` (kebab of the path; `packages/theme` publishes it, not done here)                                                                                                     |
| Figma mapping       | `design/tokens.config.json`: `{ "export": "opacity", "type": "number" }` added to the `spacing` set → `design/tokens/spacing.json` has `opacity.busy` (`$type: number`, `$value: 0.6`) |

The built `dist/` of `packages/tokens` cannot be imported by plain Node (`export * from './colors'` has no extension),
so `tokens-to-dtcg.mjs` fails on it ("Cannot import the tokens package"). It was run against a copy of `src/` with the
specifiers made explicit (outside the repo); the generated `design/tokens/*.json` is gitignored.

## Screenshots

In `apps/coffra-web/design/reports/dashboard-states/` (gitignored, regenerable). One set per state, `<state>` being
`empty`, `loading` (skeleton), `busy` (period change), `error` (failure), `error-401` (session expired):

| File                             | What                                                                                                |
| -------------------------------- | --------------------------------------------------------------------------------------------------- |
| `dashboard-<state>-1440.png`     | 1440 × 900 (empty, error) or × 1500 (loading, busy) — the width that goes to Figma; 900 is the fold |
| `dashboard-<state>-1100.png`     | 1100 — sidebar still on                                                                             |
| `dashboard-<state>-768.png`      | 768 — top bar, tab bar                                                                              |
| `dashboard-<state>-390-fold.png` | a real 390 × 664 viewport (an iframe of 390 in a 500 px window, as in the dashboard report)         |
| `dashboard-<state>-390-true.png` | the same, 664 high (messages) or 2400 high (loading, busy: the whole page)                          |

`shoot.mjs` cannot render 390 on this machine (headless Chrome on Windows clamps to 500) and takes no URL hash, so a
small script with the same Chrome took the shots; the hash (`#busy`, `#expired`) selects the state.
The 390 shots use an iframe served from the same origin as the screen: from a `file://` parent Chrome did not
apply `:target` to the framed `#busy` page (it showed the skeleton).

## Fold check

Notice position (top and bottom edge, px) measured with `getBoundingClientRect` in an iframe of the given width:

| State           | 1440      | 1100      | 768       | 390       |
| --------------- | --------- | --------- | --------- | --------- |
| Empty           | 122 – 252 | 122 – 252 | 166 – 296 | 120 – 266 |
| Failure         | 104 – 270 | 104 – 270 | 148 – 318 | 120 – 306 |
| Session expired | 104 – 270 | 104 – 270 | 148 – 318 | 120 – 282 |

Above the fold at 1440 × 900 (the band ends at y = 292 / 310) and at a real 390 × 664 (the tab bar starts at 594, the
notice ends at 306 at most): the message, its action, the header's Primary action (top bar at 390) and the period
control are all visible.

### Skeleton against the page

Top and height of the blocks of `dashboard.html` against the skeleton and the `#busy` state (px):

| Block             | 1440                    | 768                      | 390                     |
| ----------------- | ----------------------- | ------------------------ | ----------------------- |
| band              | 0+666 = skeleton = busy | 60+892 = =               | 52+562 = =              |
| verdict / Sum     | 122+186 = =             | 166+252, Sum 316+102 = = | 120+166, Sum 230+56 = = |
| ring cards        | 340+286 = =             | 450+470 = =              | 302+288 = =             |
| month trend card  | 698+434 = =             | 976+434 = =              | 630+472 = =             |
| income list card  | 1148+160 = =            | 1426+160 = =             | 1118+152 = =            |
| expense list card | 698+580 = =             | 1602+580 = =             | 1286+572 = =            |

At 1100 everything equals except the month trend card: skeleton 462 against 480, because the real note wraps to a third
line at that width (the skeleton draws two lines above 600 and three at 600 and below). Both lists draw the seed's row
count (1 income row, 7 expense rows); the row count is data, so a different amount of categories moves what is below
the lists, never the band. The busy state is the real dashboard and equals it everywhere.

## Requester's constraints

| Constraint                                               | How the states meet it                                                                                                                                                                                                                         |
| -------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Key question answered without scrolling                  | not applicable to a state without an answer; the message is the answer and sits wholly above the fold at 1440 × 900 and 390 × 664 (table above)                                                                                                |
| Two pie charts first                                     | the skeleton keeps the two ring cards in the same place; the messages show none (there is no data)                                                                                                                                             |
| At most five categories plus Ostatní                     | not applicable; the skeleton draws six legend rows like the real ring                                                                                                                                                                          |
| Every number shows its period and currency               | no number is drawn in a message; the empty state names the window `1. 6. – 30. 11. 2026`; the busy state is the dashboard unchanged                                                                                                            |
| Add transaction always visible                           | `Přidat transakci` is in the band's header (> 1024) and the top bar (≤ 1024) in all five states                                                                                                                                                |
| Every screen one click from navigation                   | the sidebar and tab bar stay, with Přehled current                                                                                                                                                                                             |
| Row actions on their row                                 | not applicable                                                                                                                                                                                                                                 |
| Phone and desktop equal weight                           | designed and measured at 1440 and a real 390; 1100 and 768 checked                                                                                                                                                                             |
| Mobile is the responsive web                             | one responsive file per state                                                                                                                                                                                                                  |
| Light mode with one dark band, one token set             | the message sits in the band; the light page below is empty `bg.page`; one token set (plus `opacity.busy` in the existing `spacing` set)                                                                                                       |
| Look per the references                                  | Notice: `radius.lg` card, Icon tile, no hairline, one accent (the Primary action only); the retry is a `band.track` pill, the back link is underlined text, neither is `accent.primary`                                                        |
| No avatars, photos, 3D, floating icons, glassmorphism    | none: three icons (tray, lock, triangle), each on a tile; no illustration, no glow, no `backdrop-filter`, no blur                                                                                                                              |
| One currency at a time                                   | the currency switch is not drawn in the messages and the skeleton shows a plain shape where it will be; the busy state keeps `CZK` selected                                                                                                    |
| No panels for data the contract cannot return            | the empty state does not say "new user" (`currencies: []` is both); no status code, token or server text anywhere                                                                                                                              |
| Motion: only the skeleton pulses (requester, revision 2) | the skeleton's `.sk` shapes pulse (opacity full to `opacity.busy`, `duration.pulse` = 1600 ms, ease in and out), still under `prefers-reduced-motion`; no shimmer, no spinner, no `transition`; the dim of `#busy` and the messages are static |

## Exact copy

| State           | Title                          | Text                                                                                                             | Action                                                 |
| --------------- | ------------------------------ | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| Empty           | `Žádné příjmy ani výdaje`      | `V období 1. 6. – 30. 11. 2026 nic nepřibylo. Převody mezi účty a počáteční zůstatky se do přehledu nepočítají.` | none (the header caption shows `1. 6. – 30. 11. 2026`) |
| Session expired | `Přihlášení vypršelo`          | `Přehled se bez přihlášení nedá načíst.`                                                                         | link `Zpět na úvod` (underlined text)                  |
| Failure         | `Přehled se nepodařilo načíst` | `Zkus to znovu. Když to nepomůže, zkus to za chvíli.`                                                            | button `Zkusit znovu` (`band.track` pill)              |

## Notes for the import and for W23

- One state per file is imported: `html2figma` reads the file as authored, so the **default** state arrives (skeleton in
  `dashboard-loading.html`, failure in `dashboard-error.html`). The other state is selected with the URL hash
  (`#busy`, `#expired`): serve the screens and open the URL with the hash, then capture the rendered page. The hash
  is switched by `:target` on a hidden sentinel (`<i id="busy" hidden>`), so nothing scrolls. Whether the plugin keeps
  the hash is not verified; if it does not, the fallback is a copy of the file with the state made the default.
- Layout is flex and grid only. The skeleton shapes are `span.sk` with a fixed height of `0.75em` or a `calc` of
  tokens, inside the real text elements; `.sk-text` has `height: 1lh`.
- For the implementation (W23):
  - Skeleton regions `aria-hidden="true"`, their containers (`.band`, `main`) `aria-busy="true"`. Empty: `role="status"`;
    failure and session expired: `role="alert"`.
  - The skeleton is built from the same components (`Verdict`, `Sum`, `RingCard`, the cards), not from a copy of their
    sizes: that is what keeps the heights equal (the check above).
  - The period change is `.is-busy { opacity: var(--opacity-busy) }` on the band's content and on the content below,
    not on the header. `--opacity-busy` is not in `coffra-theme` yet.
  - The 401 link back has no target yet (the sign-in is not designed).
  - The skeleton's trend note is two lines high above 600 and three below, as the real note wraps with the seed's
    text; with other data the heights of the note and of the lists differ.
