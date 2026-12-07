# MORNING-WEBSITE-CONTRACT-2 — the website contract's missing pieces (2026-12-07)

**Branch:** `feat/website-contract-2`, from `master` `2a177956`. **Nothing is merged; the owner
looks first.** This sheet is updated after every piece.

**The owner's decisions it builds on (recorded in docs/BACKLOG.md):**

- 2026-12-07: the race does NOT move onto seasonal-kit (KIT-FIT-1). It builds the missing pieces of
  the website's `docs/GAME-INTEGRATION.md` itself: the way back (§8), the chat frame's sandbox (§5),
  test rounds (§4) and its health address (§6).
- 2026-12-07 (addendum): in production only test runs may be deleted — test registrations and the
  races started from them. A real registration or a real race is never deleted.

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

## Running

## Open

## Forks taken (no questions; standalone and the race picture kept as today, the cheaper path)

## Needs the owner
