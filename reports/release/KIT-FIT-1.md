# KIT-FIT-1 — should the race move onto the shared seasonal-kit? (2026-12-06/07, investigation only)

**In short, for the owner:**

1. The kit puts its chat strip under the game. On the two most common computer screens, that takes a third to half of the race picture away.
2. On a laptop (1366x768) the racers' names would be smaller than the kit's own readable size. The 100 px / 150 px strip setting does not help there, because the kit only uses it in windows under 760 px high.
3. With the chat kept off the race screen, as you decided on 2026-11-13, the kit's slim top bar costs the race almost nothing.
4. Moving fully to the kit is about 24–35 hours of work. Using only parts of it is 15–20 hours. Keeping the race as it is and adding the missing website pieces is 9–12 hours, or 4–5 without test rounds.
5. Recommendation: keep the race as it is and build the one missing required piece, the link back to the website, in the race itself. Revisit the kit only if the chat must appear during a race.

**What this is.** Investigation only, for the owner's decision of 2026-12-06: move the race to the kit
only if the effort is reasonable and the race picture keeps enough room. Nothing on `master` changes
behaviour. The throwaway measuring code is on branch `spike/kit-fit` (`04ad9726`, pushed, **never to be
merged**). No fingerprint and no full verify was run (the brief's rule: nothing here changes shipped
behaviour).

**Read against:**

- race `master` `40e2a71f`;
- seasonal-kit v0.54.0 (tag on `bfcede7`; its master `8ab2309`), read-only;
- seasonal-entertainment `master`, read-only, its `docs/GAME-INTEGRATION.md`.

## 1 · Room on screen — the deciding question

### How it was measured

- **Real, not a stand-in.** The REAL race screen ran inside the kit's REAL docked screen. The spike
  route `/kitfit` renders `DockedScreen`, `ChatDock`, `GameBar` and `BackLink` from
  `@seasonal/kit/react` v0.54.0, installed with npm, around the unchanged `RaceScreen`
  (`client/src/spike/KitFitRace.jsx`).
- **Two stand-ins only:** the chat frame and the call frame show local pages, because the website's
  own pages are not served here. Their boxes are the kit's own boxes.
- **Today's screen** is the same `RaceScreen` without the kit, at `/kitfit-today`.
- **The race:** a Quick-Test-shaped race, `racePlanSeed` **4242**, on dirt-oval (the owner's track
  file, read-only), with 20 racers and horses. Each screenshot was taken 25 s after the page opened,
  i.e. in mid-race on lap 1 of 2.
- **The fit rule.** Inside the dock the picture must fit both ways, because the strip takes a fixed
  height. Today the picture is sized by width alone. The spike uses the race's own fullscreen rule
  (FULLSCREEN-USEFUL-1) with the dock's main area as the box (`client/src/spike/kitFit.css`).
- **The script** is `client/spike-kitfit/measure.mjs` (Playwright, deviceScaleFactor 1); the table
  comes from `client/spike-kitfit/table.mjs`.
- **The server banner.** No race server ran, so the "server is not answering" banner was hidden in
  every variant alike. The standings column's small offline note stays visible in the screenshots.

**Screenshots:** `C:\tmp\ra-kitfit-shots\` holds 50 PNGs and `measurements.json`.

- File names: `<window>-<variant>.png`.
- Variants: `today`, `kit-barOnly-dark` (the kit's bar, no chat dock), and
  `kit-s<strip>-<call|nocall>-<dark|light>`.
- Light and dark apply to the kit frame only; the race stays dark.
- **To be deleted once the owner has looked.**

### What the kit does with the strip (kit v0.54.0, `css/dock.css`)

- **Desktop** means at least 900 px wide and wider than high. There the chat is a **bottom strip
  190 px high**. Only in windows **under 760 px high** is it `--sk-dock-low-height`, clamped to
  100–190 (K142).
- **So "100 px vs 150 px" acts only at 1280x720** among the five windows. At 1920x950 and 1366x768
  the strip is 190 px whatever the race sets.
- The kit has **no right-hand side panel**: the race's present chat panel is not a kit layout.
- **Phones** (portrait, and landscape under 900 px wide) get a chat bar of 54 px. A linked call adds
  a 48 px strip above it.
- **The game bar** is 44 px on top, with the back link. It is needed in website mode on every screen
  (§8), with or without the dock.

### The sizes

Canvas text is drawn at fixed sizes in the 1280x720 store, so its drawn size is that size × (drawn
picture height / 720):

- **name tag:** 15.84 px (`nameTagFrameFrac` 0.022 × 720, `renderRaceFrame.js:185`);
- **FINISH label:** 20 px (`trackRendering.js:329`);
- **finish band:** 30 px deep (`trackRendering.js:230`).

The standings list is page text and was measured in the browser: the name is **11 px** in every
variant (`.sb-name`, `RaceScreen.css`). Light and dark gave identical sizes, so one row stands for
both.

| window | layout | race picture (px) | share of today: width / area | name tag px | FINISH px | finish band px | main area | strip | call slot |
|---|---|---|---|---|---|---|---|---|---|
| 1920x950 | **today** | 1676×943 | 100% / 100% | **20.7** | 26.2 | 39.3 | — | — | — |
| 1920x950 | kit bar only | 1572×884 | 94% / 88% | 19.4 | 24.6 | 36.8 | 1920×906 | — | — |
| 1920x950 | kit dock (strip 190, either setting) | 1205×678 | 72% / **52%** | **14.9** | 18.8 | 28.3 | 1920×700 | 190 | none, or 338×190 |
| 1366x768 | **today** | 1122×631 | 100% / 100% | **13.9** | 17.5 | 26.3 | — | — | — |
| 1366x768 | kit bar only | 1122×631 | 100% / 100% | 13.9 | 17.5 | 26.3 | 1366×724 | — | — |
| 1366x768 | kit dock (strip 190, either setting) | 882×496 | 79% / **62%** | **10.9** | 13.8 | 20.7 | 1366×518 | 190 | none, or 338×190 |
| 1280x720 | **today** | 1036×583 | 100% / 100% | **12.8** | 16.2 | 24.3 | — | — | — |
| 1280x720 | kit bar only | 1036×583 | 100% / 100% | 12.8 | 16.2 | 24.3 | 1280×676 | — | — |
| 1280x720 | kit dock, strip **100** | 956×538 | 92% / **85%** | **11.8** | 14.9 | 22.4 | 1280×560 | 100 | none, or 267×100 |
| 1280x720 | kit dock, strip **150** | 868×488 | 84% / **70%** | **10.7** | 13.6 | 20.3 | 1280×510 | 150 | none, or 267×150 |
| 390x844 | **today** | 368×207 | 100% / 100% | **4.6** | 5.8 | 8.6 | — | — | — |
| 390x844 | kit bar only, or phone dock | 368×207 | 100% / 100% | 4.6 | 5.8 | 8.6 | 390×800 / 736 / 682 (call) | 54, or 108 with call | 370×48 |
| 844x390 | **today** | 600×338 | 100% / 100% | **7.4** | 9.4 | 14.1 | — | — | — |
| 844x390 | kit bar only | 576×324 | 96% / 92% | 7.1 | 9.0 | 13.5 | 844×346 | — | — |
| 844x390 | phone dock, no call | 462×260 | 77% / **59%** | **5.7** | 7.2 | 10.8 | 844×282 | 54 | — |
| 844x390 | phone dock, call | 366×206 | 61% / **37%** | **4.5** | 5.7 | 8.6 | 844×228 | 108 | 824×48 |

**The call slot never shrinks the picture on a desktop.** It sits at the right end of the strip, and
the strip is the same height with or without it. On a phone it adds a 48 px strip.

### Readability against the kit's floors

- **The floors.** The brief's per-game floors (Mini Games 13 px, Bingo 14 px) **no longer exist**.
  Since kit v0.42.0 (2026-11-30, K14) every game has one set: **text 14 px**, display 24 px
  (`css/fit.css:34-44`). The 14 px text floor is the reference here, not a rule.
- **Race names.** With the dock they fall below 14 px at 1366x768 (10.9) and at 1280x720 (11.8 /
  10.7). At 1920x950 they stay just above it (14.9).
- **Today is already below 14 px.** Today's names are 13.9 px at 1366x768 and 12.8 px at 1280x720,
  and both phones are far under it, with or without the kit. The race's size is a share of the frame
  height, an owner-tuned setting. The dock makes an existing gap wider; it does not create it.
- **The FINISH label** stays above 14 px everywhere on a desktop except 1366x768 (13.8) and 1280x720
  at strip 150 (13.6).
- **The standings list** is 11 px everywhere, today included: below the kit's floor whatever is
  decided. The dock does not shrink the list's text. In **phone landscape it leaves the standings
  column only its header** (screenshot `844x390-kit-s100-call-light.png`), because the column is
  capped at the main area's height.

### What it means

- **With the chat strip during a race:**
  - the common desktops lose a third to half of the picture: 52% of today's area at 1920x950, 62% at
    1366x768;
  - phone landscape loses 41%, or 63% with a call;
  - the strip setting cannot help at 1366x768.
  - Note: on 2026-11-13 the owner decided the chat is **never** on the race screen, nor on anything
    an audience sees (`docs/AUTH.md`). Putting the dock there would reverse that.
- **With the kit's bar only** (the chat dock on the join page and the registrations, never on the
  race screen): the race screen loses **nothing** at 1366x768, 1280x720 and 390x844. Its picture is
  width-limited there and the bar takes height the page did not use. It loses 12% of its area at
  1920x950, where today's picture already runs 4 px past the window's bottom edge (11 + 943 > 950),
  and 8% in phone landscape.

## 2 · Effort per piece

Claude Code working time on this repository, including its checks:

- a premerge verify of 20–40 min, more under load;
- the ship ceremony's generated counts when a `modules/` file moves (SHIP-CEREMONY.md);
- browser specs, and the owner's eye before a merge.

Ranges, not promises. **At each fork the cheaper path is taken and noted.**

| piece | full kit | files it touches (main ones) |
|---|---|---|
| **a. Adoption base** | **4–6 h** | `client/package.json`, `client/package-lock.json`, `server/Dockerfile` (see risks), `client/src/App.jsx` (a shell around the routes, website mode only), `client/src/main.jsx`, `client/src/styles/main.css`, new `client/src/components/KitShell/*`, docs/AUTH.md §10, SHIP-CEREMONY.md counts |
| **b. Dock with the website chat strip** | **6–8 h** | `screens/Join/JoinPage.jsx`, `screens/SetupScreen/RegistrationPanel.jsx`, `screens/RaceScreen/RaceScreen.css` (fit by height), `components/WebsiteChat/*` retired with its test, `e2e/join-page.spec.js`, `e2e/registration-*.spec.js`, a new spec at five sizes |
| **c. Call slot and shared call (§9)** | **2–3 h** | the dock's `onSharedCall`, `server/src/csp.js` (unchanged: `frame-src 'self'` covers it), a check that no `Permissions-Policy` switches off autoplay or fullscreen |
| **d. Test rounds (§4, K139)** | **6–9 h** | `server/src/website/websiteSignIn.js`, `identityStore.js`, `websiteSession.js`, a season-feed reader, the registrations, races and period evaluation stores and filters, `screens/Join/JoinPage.jsx`, `SetupScreen` |
| **e. Health address (§6) and season feed** | **0.5–1 h** | none. The website asks a game without its own address at its start page `/games/race/` (`game_health_path`, default `/games/$1/`), which must answer 2xx/3xx without a cookie: one check in the next rehearsal. The season feed is only needed for d. |
| **f. sk-compare (K140) and the kit sweep** | **4–6 h** | one Playwright capture spec over the race's screens; its findings (11 px standings, 10 px headers, names under 14 px) become decisions for the owner, not fixes |
| **g. The rest of §12, the back link included** | **1–2 h** | `BackLink` in every website-mode screen: setup, join, registrations, race, result, QR stage, legal; a screen with no room top left is reported, not moved (§8) |
| **total, full kit** | **24–35 h** | |

**Notes on the pieces:**

- **c — cheaper path taken: the shared call only.** It needs no host field and no server check
  (§9 "A game needs no change"). A linked call with the host's call-id field and the server's
  `GET /api/calls/<id>` check would add **5–7 h**.
- **d — the two halves:**
  - who may enter while the card is Coming soon (both headers at sign-in, the season feed's
    `testersOnly.race` at most once a minute, a refusal screen): **3–4 h**;
  - test-flagged rounds, kept out of the period evaluation, the history and the open rounds, and
    deletable: **3–5 h**.
  - The kit's helpers (`testersOnlyFrom`, `testersOnlyWatcher`, `mayEnter`, `TestersOnlyNotice`)
    save about an hour of it.
- **g — what §12 already has.** Items 1–13 and 17–18 were the subject of WEBSITE-EMBED-1's rehearsal
  against the real website (nginx and Caddy, merged 2026-11-12); they were **not re-checked here**.
  Items 14–16 are the chat's: Firefox and phones are to be re-checked with whichever chat ships.
  Item 16 is met trivially today, because the race neither sends nor reads a chat message. Items 19
  (the back link) and 20 (the optional call) are open.

## 3 · Risks

- **The fingerprints.** `node scripts/engine-reach.mjs --check` on the spike's 8 changed paths
  reports: *none of 8 path(s) carry a change that can reach the race engine — 8 outside the hull*.
  **No hull file was touched.** A real adoption would touch:
  - `RaceScreen.css`, `main.jsx` and `main.css`: outside the hull;
  - `RaceScreen/index.jsx`: **in the hull**, so the bar must be built AROUND the screen, as the
    spike did, not inside it.

  The canvas keeps its 1280x720 store, so a smaller CSS box changes no drawn coordinate. Fingerprints
  were not run, as the brief says.
- **Standalone.** Every kit part is to be website mode only. `BackLink` renders nothing standalone,
  but the 44 px `GameBar` and the dock do not switch themselves off. The shell must leave standalone
  byte-identical, held by a test like `csp.test.js`'s standalone pin. The spike measured website
  layouts only.
- **Developer displays.** The Dev Screen is its own route, outside the dock. The diagnostics HUDs
  are anchored in window pixels (`RaceScreen.css`, the one-coordinate rule's exception), so with a
  strip under the picture a bottom-anchored HUD can sit over the strip. This was not measured: the
  HUDs are off by default.
- **CSS:**
  - **No variable collides any more.** Since kit v0.14.0 every kit token is `--sk-` prefixed (guarded
    by the kit's `tests/prefix.test.ts`). The six collisions the brief lists were against v0.10.1;
    the race's own names (`--color-bg`, `-surface`, `-primary`, `-accent`, `-text`, `-muted`,
    `-danger`, `-border`, `--radius`, `--transition`, `--result-accent`) meet none of them.
  - **What does fight:**
    - **`tokens.css` sets `color-scheme: light` on `:root`** unless `<html data-theme="dark">`. In
      the light theme the race's own menus without their own `color-scheme: dark` would draw light:
      the defect fixed on 2026-11-13. So the race screens must keep `data-theme="dark"`, or the kit
      frame's light mode stops at the frame.
    - **`motion.css`'s reduced-motion rule** switches off every CSS animation on the page, the
      race's background pulse included. The canvas is not CSS, so the race itself is untouched.
      Leave that file out.
    - The race's global `*` reset (`margin: 0; padding: 0`) and `body` font (Inter) reach the kit's
      parts. The kit's look is Luxora Grotesk; the kit's frame would show in Inter unless its fonts
      are loaded and its parts set them.
  - **CSP:**
    - website mode already has `frame-src 'self'`, which covers the chat and the call;
    - the kit's fonts are its own files (`font-src 'self'`);
    - the race's pages send helmet's `Referrer-Policy: no-referrer`, which the website asks a host
      page not to set (its EMBED.md). The race and the kit both put `strict-origin` on the frame
      itself, which is what the website relies on.
- **npm vs pnpm, proven on the spike:**
  - `npm install "@seasonal/kit@github:weudlll-cyber/seasonal-kit#v0.54.0"` (npm, `--ignore-scripts`)
    worked with **no ERESOLVE**;
  - `npm ls` shows the kit's `react` and `vite` deduped to the race's 19.3.1 and 8.3.5. The kit's
    peers are ranges since v0.11.1 (`react ^19.3.1`, `vite ^8.3.4`, all optional), and no kit
    document requires pnpm.
  - **One new risk:** the lockfile records the kit as
    `git+ssh://git@github.com/weudlll-cyber/seasonal-kit.git#bfcede7…`, and the image's client
    stage (`server/Dockerfile`, `node:24-alpine`, `npm ci`) has no git. The image build is expected
    to need `git` in that stage, or the kit pinned by its tarball URL. Not run here. It costs
    0.5–1 h inside piece a.
- **Licence:** the kit is AGPL-3.0-or-later; so is the race (`client/package.json`). No conflict.

## 4 · Recommendation

| option | what | effort |
|---|---|---|
| **Full kit** | a–g as above: the dock with the website chat strip on the join page, the registrations and the race screen; the shared call; test rounds; sk-compare and the sweep; the back link | **24–35 h** |
| **Partial kit** | the dependency, the kit's `GameBar` with `BackLink` on every website-mode screen, the kit's `WebsiteChatFrame` (its K17 sandbox) inside the race's present side panel, the kit's server test-round helpers, sk-compare for those screens. No dock. | **15–20 h** |
| **The race stays, plus the missing pieces in the race itself** | its own "← Seasonal Entertainment" link at the top left of every website-mode screen (§8, the one REQUIRED piece missing), the sandbox attribute on its own chat frame (0.5 h; the website does not require one, the kit does), the start-page health check in the next rehearsal, test rounds as in d | **9–12 h**, or **3.5–4.5 h** without test rounds |

**Recommended: the race stays, plus the missing pieces built in the race itself.**

- **The picture.** The kit's reason to exist for a game is the docked chat strip. The race picture
  loses 38–48% of its area to it on the two common desktop sizes, and its names fall further below
  the kit's own floor. On the owner's own decision of 2026-11-13 the chat is never on the race
  screen anyway.
- **The cost of the rest.** Without the dock on the race screen, what the kit would add is a top bar
  and a frame. They bring a light theme and a font the dark-only race does not use, cost 15–20 h,
  and add a git dependency to the image build.
- **The website does not need the kit:** its contract allows a game's own implementation
  (GAME-INTEGRATION.md §4: "A kit stand-in … can read the feed's field instead").

Test rounds are needed only if the race goes on the real website while its card is still Coming
soon, so they can wait for that decision.

**What would change the recommendation:** a decision that the chat MUST be beside the race during
the race. Even then, the kit's strip is the costly form. A chat panel beside the picture, in the
width the height-limited picture leaves free (470 px at 1920x950 in the spike), would cost the
picture nothing at 1920x950. That would be a design of the race's own, not the kit's.

## Housekeeping

- **Spike:** branch `spike/kit-fit`, `04ad9726`, pushed, never to be merged.
- **Scratch:**
  - the screenshots in `C:\tmp\ra-kitfit-shots\`, to be deleted after the owner's look;
  - the clones `C:\tmp\ra-kitfit` (the spike; it has its own `node_modules`, no junctions),
    `C:\tmp\ra-kitfit-kit` and `C:\tmp\ra-kitfit-site` (read-only), and `C:\tmp\ra-kitfit-docs`
    (this commit).
  - All were made by cloning from the URL. None is linked into the owner's folder.
- **The owner's servers on 4000/4173/5173 were not touched.** The spike ran its own Vite on 4620 and
  stopped it.
- **Seen in passing:**
  - on the push, GitHub reported 5 Dependabot alerts on the default branch (1 high, 4 moderate). Not
    looked into here.
  - GAME-INTEGRATION.md §2 lists every game's proxy secret header but the race's
    (`X-Ra-Proxy-Secret`). That gap is on the website's side; not changed here.

**The owner's decision is the BACKLOG row KIT-FIT-1** ([docs/BACKLOG.md](../../docs/BACKLOG.md),
*Delivering to someone else*).
