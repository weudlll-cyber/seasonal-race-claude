# MORNING-WEBSITE-CONTRACT-2 — the website contract's missing pieces (2026-12-07)

**Branch:** `feat/website-contract-2`, from `master` `2a177956`. **Merged to `master` on 2026-12-07
as `b23898c7`:** the owner looked at it that day through the website stand-in on his machine
(website mode, `http://localhost:4790/`, D7 and D9 built) and approved the merge the same day.

**The owner's decisions it builds on (recorded in docs/BACKLOG.md):**

- 2026-12-07: the race does NOT move onto seasonal-kit (KIT-FIT-1). It builds the missing pieces of
  the website's `docs/GAME-INTEGRATION.md` itself: the way back (§8), the chat frame's sandbox (§5),
  test rounds (§4) and its health address (§6).
- 2026-12-07 (addendum): in production only test runs may be deleted — test registrations and the
  races started from them. A real registration or a real race is never deleted.
- 2026-12-07, **D7**: in website mode every screen whose top-left corner is not free gets a thin
  strip at the very top holding the same "← Seasonal Entertainment" link (`/games`, same tab, a
  44 px target, the race's own styling). Exceptions: the race screen and the start ceremony — no
  link, no strip (an audience sees them). Sign-in and results keep the corner link. Standalone: no
  strip, nothing changes.
- 2026-12-07, **D8** (superseded by D9, below): a director may delete a real (non-test)
  registration only while no race has been started from it; after that the delete is refused
  server-side and the button is not offered. Test rounds keep their own delete as built.
- 2026-12-07 (evening), **D9, replaces D8**: in website mode a registration may be deleted ONLY if
  it was created as a test round. A real registration is never deletable in website mode, whether
  or not a race was started from it. Standalone: unchanged.

**Sources, read-only:** the website `seasonal-entertainment` master `e6792a1`
(`docs/GAME-INTEGRATION.md`); the kit `seasonal-kit` master `a59ca22` (`docs/HANDBOOK.md`, "Test
rounds (K139)", line 598). Where they and the brief disagree, the website's document wins; each
difference is noted below.

## Done

- **Piece 0, the decisions (docs only).** KIT-FIT-1 moved to PART TWO with the decision;
  WEBSITE-CONTRACT-2 opened in PART ONE; docs/OPEN.md re-derived (still four rows).
  Deleted as decided: the branch `spike/kit-fit` on origin, the folder `C:\tmp\ra-kitfit-shots`, and
  the clones `C:\tmp\ra-kitfit`, `C:\tmp\ra-kitfit-docs`, `C:\tmp\ra-kitfit-kit`,
  `C:\tmp\ra-kitfit-site`. **Nothing was refused.**
- **Piece 1, the way back (§8).** "← Seasonal Entertainment", a plain `<a href="/games">` (root-
  relative, same tab, no target), small (0.8rem), a 44 px target, in the race's own tokens, fixed to
  the top-left corner (`client/src/components/WebsiteBackLink/`, mounted once in `App.jsx`). Website
  mode only — standalone renders nothing (tested). Drawn ONLY on screens measured free at 1920x950,
  1366x768 and 390x844 (an allowlist, `backLinkRoom.js`): **the sign-in screen and the result
  screen** (`C:\tmp\ra-wc2-shots\final2-login-*.png`, `fixed-results-*.png`; the result screen was
  measured with two racers). Tests: `WebsiteBackLink.test.jsx` (4). Measured with a headless browser
  against the stand-in: the link hidden, `document.elementsFromPoint` over its box, then shown.

  **Screens without room at the top left — no link there, nor anywhere else on them; the owner
  decides (§8, last bullet).** Screenshots with the link drawn over them, to show what it covered:

  | Screen | What is at the top left | Screenshot |
  |---|---|---|
  | Setup (Players, Track, Settings tabs) and the registration panel | the "RaceArena" header logo | `C:\tmp\ra-wc2-shots\setup-players-1920x950.png`, `setup-track-…`, `setup-settings-…`, `registrations-list-1920x950.png` |
  | Dev Screen | the sidebar title "⚙️ Dev Panel" | `C:\tmp\ra-wc2-shots\dev-1920x950.png` |
  | Track editor | the "← Back to Dev Panel" button | `C:\tmp\ra-wc2-shots\track-editor-1920x950.png` |
  | Racer editor | the "🐾 Racer Editor" heading | `C:\tmp\ra-wc2-shots\racer-editor-1920x950.png` |
  | Race screen and start ceremony | the race picture and the camera-state HUD | `C:\tmp\ra-wc2-shots\fixed-race-ceremony-{1920x950,1366x768,390x844}.png`, `fixed-race-running-…` |
  | Join page | free on a desktop, but on a phone (390x844) the card's title — and the join page is the phone page | `C:\tmp\ra-wc2-shots\final2-join-390x844.png` |

  The race screen's hull file was not touched for the link. (Screenshots are outside the
  repository, in `C:\tmp\ra-wc2-shots`; they stay for the owner's look.)

  *The table above is piece 1's state; the owner decided it the same day (D7), built below. Its
  screenshots were replaced by D7's.*
- **D7, the strip (the owner's decision of 2026-12-07).** `backLinkRoom.js` now places the link
  in one of three ways: **corner** on `/login` and `/results` (as before), **none** on `/race` (the
  race screen and the start ceremony), **strip** everywhere else. The strip is the same
  `WebsiteBackLink.jsx` link inside a `<nav>` in the page's flow, mounted where the link was
  (`App.jsx`, above the routes), so the screen moves down by its height: 44 px target + 2 px
  padding above and below + a 1 px border = **49 px**; the race's own tokens, nothing new in colour
  or font. **The screens that got the strip:** setup (Players, Track, Settings), the registration
  panel, the join page (desktop and phone), the Dev Screen, the track editor, the racer editor,
  and every other website-mode screen without a free corner (`/diagnose-distribution`, the legal
  pages' routes — in website mode those lead to the website's own pages).
  **Measured** (`C:\tmp\ra-wc2-shots\measure-strip.json`, a headless browser through the stand-in,
  windows 1920x950, 1366x768, 390x844 and 360x780): on every strip screen nothing of the screen
  lies under the strip and the screen's first element starts at 49 px; no sideways scroll at
  360 px from the strip (it is exactly the window's width). The race screen and ceremony: no link,
  no strip, measured. Screenshots: `C:\tmp\ra-wc2-shots\<screen>-<window>.png` (the old ones
  replaced).
  **The race hull:** `engine-reach --check` over D7's five paths — "none of 5 path(s) … can reach
  the race engine", exit 1. No hull file changed for D7.
  Tests: `WebsiteBackLink.test.jsx` (7): the strip on each listed screen, in the flow, a 44 px
  target in corner and strip; the corner on sign-in and results; nothing on `/race` (and `/race/`);
  nothing in standalone, at `/` and on every screen.
- **Piece 2, the chat sandbox (§5).** The website chat's frame
  (`client/src/components/WebsiteChat/WebsiteChat.jsx`) now carries
  `sandbox="allow-scripts allow-same-origin allow-forms allow-popups"` (`WEBSITE_CHAT_SANDBOX`) and
  keeps `referrerPolicy="strict-origin"`. The race uses no `postMessage` with it; the header says what
  one added later must check (origin, source, `data.source`, never `'*'`). Tests
  (`WebsiteChat.test.jsx`): exactly the four tokens and strict-origin on the frame; no
  `postMessage(` call and no `message` listener in the component's source. 11/11 green.
- **Piece 3, test rounds (§4, K139).** Website mode only; standalone sends, stores and shows
  nothing new.
  - **The signals** (`server/src/website/testRounds.js`): `X-Acting-User-Can-Test` and
    `X-Game-Testers-Only`, each only as exactly `"true"`, read at `<base>/auth/website` on the
    member's and the guest's answer and kept in the session with the sign-in time
    (`websiteSignIn.js`). The season feed `GET /api/public/season` at `RA_WEBSITE_FEED_URL`'s
    origin, read at most once a minute; a failed read keeps the last value; none yet is false. The
    newer value wins; an absent field is false.
  - **The gate:** `GET <base>/api/website/access` (public, no-store) answers
    `{ mayEnter, testersOnly, seesTestRounds }`. While testers-only, anyone but a tester, a host or an
    admin sees **Coming soon** in place of the sign-in screen and the join page
    (`client/src/components/TestRound/TestersOnlyGate.jsx`, asked again every minute), and the join
    routes answer 403 `TESTERS_ONLY`. Open-rounds stays public.
  - **Test registrations:** a "Test round" box on the create form (website mode, off by default),
    stored in the new column `test_round` (check-then-alter, existing rows 0), written once by
    `create` and never changed. For anyone but a tester, host or admin its join link and code
    routes answer exactly as an unknown link (404 "This registration link is not valid."), the
    store refuses their entry even if a route forgot, and open-rounds never lists it. A race started
    from one is marked in the new side table `race_test_rounds` (race id → registration id) —
    **never inside the hashed record** — only when that very request inserted the race, so a resend
    cannot mark a real race; a marked race counts in no evaluation.
  - **The TEST badge** (`TestBadge.jsx`): the registration card and detail, the join page's title,
    the race screen's HUD column (start ceremony included) and the result screen's title.
  - **Deleting test runs** (the owner's addendum of 2026-12-07): admin-only
    `DELETE <base>/api/admin/test-rounds` (all of the team's) and
    `DELETE <base>/api/admin/test-rounds/:registrationId` (one), each behind a confirmation on the
    registration panel. Every registration statement carries `test_round = 1` and the team; the race
    store's only DELETE of a race is `deleteTestRoundRaces`, whose check AND whose DELETE each require
    the race's row in `race_test_rounds` and the team. The hashed record format is untouched.
  - **The stand-in** (`scripts/website-standin.mjs`): a "Preview Tester" (can-test, not a host), a
    testers-only switch on its page that changes BOTH the authorize header and its
    `GET /api/public/season` (the website's exact shape, `max-age=60`).
  - **Tests** — server: `testRounds.test.js` (8: the exact-true headers, the feed field, newer wins
    both ways, the watcher's minute, a failed read keeps the last value), `testRounds.integration.test.js`
    (11, the real app under `/games/race` with a local season feed), `registrationStore.test.js`
    (+3, and the migration), `standin.integration.test.js` (+3). Client:
    `TestRound.website.test.jsx` (8), `RegistrationPanel.website.test.jsx` (+6). All green.
  - **Sabotage, each security test once (red, then restored byte-for-byte):** open-rounds listing a
    test round → red; the code routes showing it to anyone → red; testers-only refusing nobody → 3
    red; the delete taking real registrations → 2 red; a resend marking a real race → red; the
    store's own join guard → red (its store test — the route's 404 masks it in the app test, so the
    store test was added); the race store's two delete guards removed **together** → red (each
    alone is backed by the other, so removing one changes nothing — by design).
- **Piece 4, the health address (§6, docs).** `GET <base>/api/health` — on the website
  **`/games/race/api/health`** — public, no cookie, 200 `{ status: "ok", … }` (503 only when the
  account store cannot be read). Documented in docs/API.md (*Health*, "Under a base path") and
  docs/AUTH.md §10. Test: `server/src/website/health.integration.test.js` (website mode under
  `/games/race`, no cookie: GET 200 "ok", HEAD 200, the root `/api/health` 404). **The line for the
  website's `deploy/install/lib/games.sh` → `game_health_path`, beside bingo and mini-games:**

  ```sh
      race) echo /games/race/api/health ;;
  ```

  (The website's repository is read-only here; the owner or the website's maintainer adds it.)
- **Docs for pieces 1–4:** docs/API.md (86 routes now: the access route and the two admin
  deletes; `testRound`, `testRoundId`, the join refusals, open-rounds never listing a test round,
  the health address), docs/AUTH.md §10 (the way back, the chat sandbox, test rounds, the health
  address, the stand-in), docs/ENVIRONMENT.md (`RA_WEBSITE_FEED_URL`'s origin also serves the
  season feed). **"Races are kept forever" — every place that says it now names the one
  exception:** docs/PRIVACY-FACTS.md (the ★ line, the table row, the retention paragraph),
  docs/BACKLOG.md (the AUDIT-1 A12 retention row, the WEBSITE-CONTRACT-2 row),
  docs/OPEN.md (item 4), `server/src/races/raceStore.js` (header, reason 4 and the DELETE
  paragraph), `server/src/registrations/registrationStore.js` (header).

- **The race hull (the brief's rule).** Piece 3 touched `client/src/screens/RaceScreen/index.jsx`
  (the TEST badge), so `engine-reach --check` over the branch's 44 paths answers 3 in the hull
  (`index.jsx` and the two new TestBadge files). The fingerprint and golden checks it selects
  (`npm run verify -- --dry --base=2a177956`), run once at the end: **world fingerprint matches
  the record (`81798e1875975cc2`)**, **golden races: 2 races, every position and time as
  recorded**, fingerprint containment 0 stray copies. Nothing moved; no screen lost its badge.
  The hull grew by the two TestBadge files, so the generated counts were regenerated:
  docs/SHIP-CEREMONY.md (232 → 234) and docs/SIM.md's hull table
  (`gen-ceremony-costs.mjs --counts`, `gen-engine-reach-doc.mjs`). The CSS file reads UNKNOWN
  there, as the generator says it must for a `/* */` header.

- **D8, a raced real registration is kept (the owner's decision of 2026-12-07) — superseded by
  D9, see the next item; its `RACED` code and `keepRaced` option are gone.** Website mode:
  `DELETE <base>/api/registrations/:id` on a REAL registration with the raced marker answers
  **409 `RACED`** ("A race was started from this registration, so it is kept …"), the route
  family's shape for a refusal (`CLOSED` is 409 too). The rule sits in the store's DELETE
  statement (`registrationStore.js` → `remove(id, team, { keepRaced })`: `AND (test_round = 1 OR
  raced_at_ms IS NULL)`), so a race marked between a check and the delete cannot slip through.
  "A race linked to it": a real race is linked to its registration only through that marker — the
  race record carries no registration id, and only a TEST race has a link row
  (`race_test_rounds`) — so the marker is the whole test. The registration panel does not offer
  "Delete registration" then and says "Kept: a race was started from it."
  (`RegistrationPanel.jsx`). Test rounds keep both deletes as built.
  Tests: server `registrationStore.test.js` (+2), `testRounds.integration.test.js` (+3: deletable
  before a race, 409 RACED after, a raced test round deleted by either delete, 404 unknown);
  client `RegistrationPanel.website.test.jsx` (+3), `RegistrationPanel.test.jsx` (+1, standalone
  still deletes a raced one). **Sabotage:** the store's guard emptied → 2 red (the store test and
  the route test), restored byte-for-byte, green.

- **D9, only a test round is deleted (the owner's decision of 2026-12-07, evening; replaces D8).**
  Website mode: `DELETE <base>/api/registrations/:id` on a REAL registration answers **409
  `REAL_KEPT`** ("Only a test round can be deleted here; a real registration is kept."), raced or
  not. The rule sits in the store's DELETE statement (`registrationStore.js` →
  `remove(id, team, { testOnly })`: `AND test_round = 1`). `RACED` had no other user and was
  removed (the `raced_at_ms` marker stays: it shows "Raced …"). The panel offers "Delete
  registration" only on a test round; on a real one it shows "Kept: only test rounds can be
  deleted." Standalone unchanged.
  **Every path that deletes a registration, searched in the whole server:**
  1. `DELETE /api/registrations/:id` (`routes/registrations.js` → `remove`) — website mode: test
     rounds only (new); standalone: any, as before.
  2. `DELETE /api/admin/test-rounds` and `DELETE /api/admin/test-rounds/:id`
     (`routes/testRounds.js` → `removeTestRounds`) — every statement already carries
     `test_round = 1`; unchanged.
  3. No cleanup or retention job deletes a registration; no admin route other than (2) does; a
     website account deletion (`accountFeed.js` → `removeOpenWebsiteEntries`) and
     `DELETE /:id/entries/:entryId` remove single players, not registrations — unchanged.
  Tests: server `registrationStore.test.js` (2, rewritten: a real one refused raced or not, a test
  round deleted before and after a race, standalone deletes a real one), `testRounds.integration
  .test.js` (3, rewritten: 409 REAL_KEPT before and after a race; a test round deleted before and
  after a race by either delete; 404 unknown), `routes/registrations.test.js` (+1, standalone
  deletes a real one before and after a race); client `RegistrationPanel.website.test.jsx` (3,
  rewritten). **Sabotage:** the store's guard emptied → 2 red (the store test and the route test),
  restored byte-for-byte, green.

## Piece 5 — the website's §12 acceptance checklist, item by item

"Met" cites a test or a file; "met by this chain" is pieces 1–4; "not met" says why and what it
would take. Nothing was built for this piece.

| # | §12 item | State | Evidence or what it would take |
|---|---|---|---|
| 1 | Standalone registration/login and existing behaviour still work | met | standalone suites unchanged (`server/src/auth/authRouter.test.js`, `server/src/basePath.integration.test.js` "at /", `client/src/screens/SetupScreen/RegistrationPanel.test.jsx`); this chain's standalone tests: `WebsiteBackLink.test.jsx` "standalone: nothing", `TestRound.website.test.jsx` "standalone: the page, and no question asked" |
| 2 | Every page, asset, API call and WebSocket works under the base path | met | `server/src/basePath.integration.test.js:101-136` (API, shell, deep links, assets, sign-in, all outside 404); the race has no WebSocket |
| 3 | Member sign-in creates/reuses the account without a second registration | met | `server/src/website/websiteMode.integration.test.js:104` (admin → user record `website:<id>`), `:119`, `:128` |
| 4 | Login, registration and Discord login return to the requested page | met (race side) | `websiteMode.integration.test.js:164`, `websiteSignIn.test.js:177`; the website owns login, registration and Discord |
| 5 | External or malformed return paths cannot leave the game | met | `websiteSignIn.test.js:181` ("anything that leaves the base path or the origin goes home") |
| 6 | Identity injection, wrong secrets, untrusted peers cannot sign in | met | `websiteMode.integration.test.js:90`, `:99`, `:195`; `standin.integration.test.js` (a browser's own identity headers never get through) |
| 7 | Guests only intended reads; member/host/admin actions protected server-side | met, and by this chain for test rounds | `websiteMode.integration.test.js:128-146`; `server/src/auth/guards.js` `ROUTE_POLICY`; `testRounds.integration.test.js` (testers-only and test rounds refused server-side; admin-only deletes, a host refused) |
| 8 | Hosting follows Can-Host, not organiser; high roles cannot be mapped | met | `websiteSignIn.test.js:143`, `:154` |
| 9 | Name/steps changes follow the next sign-in without changing the identity link | met (by design, untested change) | the mapping is recomputed at every sign-in and the record is keyed `website:<id>` (`server/src/auth/usersStore.js` `upsertWebsiteUser`; `websiteSignIn.js`); no test changes a name between two sign-ins — a two-sign-in test would close it. Steps are accepted and not used (docs/AUTH.md §10) |
| 10 | Locks, rights changes and password changes/resets revoke sessions | met | `server/src/website/accountFeed.test.js:191` (locked/unlocked), `:219` (rights — the website sends `rights` for password changes, resets and "May test" changes, so a revoked tester's `Can-Test` is re-read at the next sign-in) |
| 11 | Deletion removes personal display data and active entries, keeps history | met | `accountFeed.test.js:233`; `server/src/website/deletedPlayer.integration.test.js:127-217` |
| 12 | Cursor survives restart; replays safe; feed errors observable without secrets | met (restart by design) | replay `accountFeed.test.js:272`; errors `:293`, `:333`, no token in a refusal `:43`; the cursor is a row in `registrations.sqlite` written with its page (`server/src/website/accountFeed.js`), no test reopens the file — a reopen test would close it |
| 13 | Route file strips website cookies; cookie scope, CSRF, logout match | met (race side) | the route file is the website's; cookie scoped to the base path and sign-out there `basePath.integration.test.js:136`; CSRF `server/src/auth/csrf.test.js`; logout `authRouter.test.js:263-300` |
| 14 | Chat works for guests/members, phones and desktops, Firefox | partly | the frame and its sandbox (piece 2, `WebsiteChat.test.jsx`); guests and members by the website's session; **Firefox and real phones not driven** — a manual look on the real site would close it |
| 15 | Theme, hidden-panel arrivals and unread reset where the chat badge is offered | not applicable | the race offers no chat badge and frames `theme=auto`; offering a badge would need the EMBED.md messages with origin/source checks |
| 16 | Foreign-origin/window messages and malformed fields ignored | met by this chain | the race listens to no messages at all: `WebsiteChat.test.jsx` "no postMessage is used, so nothing posts to '*' or listens" |
| 17 | Proxy config validation/rollback and separate catalogue setup | met (race side) | website mode refuses to start on a bad config: `websiteSignIn.test.js:47`, `:63`, `accountFeed.test.js:47`; the proxy file and the catalogue are the website's |
| 18 | Optional status feed: exact fields/size/origin, excludes closed/private | met, and by this chain for test rounds | `server/src/website/openRounds.integration.test.js:102-164`; test rounds never listed: `testRounds.integration.test.js` "in no list … nor in open-rounds" |
| 19 | "← Seasonal Entertainment" top left to `/games`, same tab, small, light/dark, phone width, not standalone, no-room screens reported | **met (§8)**, with the owner's exceptions | piece 1 and D7 above; `WebsiteBackLink.test.jsx`. Corner on sign-in and results, a strip on every other screen, phone widths measured down to 360 px. **The race screen and the start ceremony have no link — the owner's exceptions (D7, 2026-12-07): an audience sees them.** The race has one (dark) theme, so "light mode" is the race's only look |
| 20 | Optional call view (§9) | not met (optional) | not built: a slot, the host's call-id field and `/embed/call/<id>` framed by §9's contract — a piece of its own |
| 21 | Optional member summary (§7) | not met (optional) | not built: a sync-token route outside the public paths, within §7's limits, `noData`/404 for an unknown player |

## Running

Nothing.

## Open

- **The real-website check — NOT DRIVEN, left for later (the brief allows it).** None of its five
  checks has a driver in `deploy/test/real-site.sh` / `real-site-race.sh`: the back link to
  `/games`, the chat inside its sandbox, the website's "May test" grant reaching the race, "Coming
  soon" within about 60 s for a non-tester member and a guest, and `/games/race/api/health` 200.
  Writing them is a change to `deploy/` (and then the installer test) plus a full website install
  in Docker; not started, so nothing was made and nothing needs removing. The same five are covered
  locally against the stand-in and in the app's tests (pieces 1–4); a real browser on the real
  site, Firefox and a phone included (§12 item 14), is what this would add.
- ~~**A still-PENDING local copy of a test race** uploaded after its test round was deleted was
  stored unmarked, as a real race.~~ **Closed 2026-12-07** (the follow-up's rule): the upload
  carries the test marker the client already knows (`testRoundId`, in the pending entry since
  piece 3); a NEW race whose marker names no registration of this team is refused **400
  `TEST_ROUND_GONE`** (`server/src/routes/races.js` → `testRoundIsGone`), which `racesApi.js` reads
  as not retryable: the entry is marked failed with the reason and leaves the pending queue, like
  any race the server will never take; nothing is stored. A resend of a race already stored is
  answered 200 as before (it is stored, the client marks it sent). A marker naming a REAL
  registration is still ignored, as built. A store that cannot be read answers 500 — the race is
  kept and sent again, never stored on a guess. Tests: `testRounds.integration.test.js` (+2:
  refused and nothing stored; an existing round still marks), `pendingRaces.test.js` (+1: the
  marker travels, the refusal leaves the queue).

## Forks taken (no questions; standalone and the race picture kept as today, the cheaper path)

- ~~**The back link where there is room, and nowhere else.**~~ Superseded by the owner's D7: the
  strip is built.
- **D7: the registration panel's stage view** (the join code shown full-window for a projector)
  covers the whole window, strip included, as it covered the corner link before: it is a view for
  an audience, like the race screen; closing it brings the strip back. Left as is (the cheaper
  path).
- **D7: the racer editor at 360 px scrolls sideways by 19 px** — its own panel (`._panel_`, right
  edge 379 px), with or without the strip (the strip is 360 px wide). Pre-existing, not D7's; left
  as is, for the owner.
- **The TEST badge on the race screen sits in the HUD column**, at its top, as a DOM element — not
  over the race picture. The brief named a BrandLogoOverlay-style overlay; the column covers
  nothing by construction, so nothing had to be measured on the picture. In fullscreen the column
  becomes the drawer, and the badge rides in it.
- **"Coming soon" replaces the sign-in screen and the join page only.** Every other screen is a
  director's (a host or an admin), who may always enter. The server refuses the join routes on its
  own.
- ~~**The director's existing "Delete registration"** unchanged~~ — superseded by the owner's D8.
- **D8 (and now D9) apply in website mode only.** The decision names no mode; standalone keeps deleting any
  registration as today (the brief's fork rule: standalone exactly as today). One option in
  `remove` would extend it.
- **A race of a test round counts in no evaluation** (`raceResultsInPeriod` leaves it out; K139:
  a test round counts nowhere).
- **Local browser copies of a deleted test race stay** in that browser's race history: the sync
  only uploads pending races and has no way to drop one, and adding one would be a new mechanism.
- **The season feed is read at `RA_WEBSITE_FEED_URL`'s origin** (the website's internal address,
  where the account feed already is), as the brief said; the website's text writes it as
  `https://<site domain>/api/public/season`, the same route on the same server.

**Where the website's document, the kit and the brief differ (the website's document wins):**

- The kit (K139) expects `X-Game-Testers-Only` on every request; the website delivers it only at the
  sign-in and in the season feed (its §4, "How this differs"). The race follows the website.
- The website asks for the back link on "every screen" and for screens without room to be reported
  — the brief's rule is the same; nothing differs.

## Needs the owner

- ~~**The screens with no free corner for the back link**~~ — decided 2026-12-07 (D7), built.
- ~~**The director's "Delete registration"**~~ — decided 2026-12-07 (D8), then D9 the same
  evening, built (website mode only; standalone as today, as D9 says).
- **The health line** for the website's `game_health_path` (piece 4) — a change in the website's
  repository.
- ~~**The merge**, after his look~~ — looked at and approved by the owner on 2026-12-07; merged as
  `b23898c7`.
