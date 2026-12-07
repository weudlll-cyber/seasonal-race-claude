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

## Running

## Open

## Forks taken (no questions; standalone and the race picture kept as today, the cheaper path)

## Needs the owner
