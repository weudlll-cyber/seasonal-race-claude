// ============================================================
// File:        testRounds.js
// Path:        server/src/website/testRounds.js
// Project:     RaceArena — WEBSITE-CONTRACT-2 piece 3 (the owner's decision of 2026-12-07)
// Created:     2026-12-07
// Description: Test rounds, the website's side of them (its docs/GAME-INTEGRATION.md §4 "Test
//              rounds"; the kit's HANDBOOK "Test rounds (K139)" gives the same semantics, which the
//              race implements in its own code — it does not depend on the kit). WEBSITE MODE ONLY.
//
// ── THE TWO SIGNALS, AND WHERE EACH IS READ ────────────────────────────────────────────────────
//   x-acting-user-can-test   on the sign-in's member answer: "true" for a tester of THIS game and
//                            for every admin. Hosting is not testing.
//   x-game-testers-only      on BOTH sign-in answers, the member's and the guest's: "true" while
//                            the race's card on the website is "Coming soon".
// Each is read as EXACTLY "true" (a repeated header joins to "true, true" and fails closed), at
// <base>/auth/website only (websiteSignIn.js), and kept in the session with the sign-in's time.
// The header is never expected on a later request: the website does not add it there (§4).
//
//   GET <site>/api/public/season   the season feed, server to server, on the same internal site
//                            address as the account feed (RA_WEBSITE_FEED_URL's origin). Its
//                            `testersOnly.race` is the current flag, for guests too. Read at most
//                            once a minute (the feed's own max-age=60); a failed read keeps the last
//                            good value; with none yet, the flag is false (public).
//
// ── WHICH VALUE WINS ───────────────────────────────────────────────────────────────────────────
// The newer one (§4, K139 step 3): a feed read AFTER the sign-in beats the sign-in's header; the
// header beats an OLDER feed read. An absent field or slug is false.
//
// ── WHO MAY ENTER, AND WHO SEES A TEST ROUND ───────────────────────────────────────────────────
// A tester, a host (Can-Host: a race operator) or an admin may join a test round and may enter
// while the race is testers-only; a plain member and a guest may not (K139 `mayJoinTestRound`,
// `mayEnter`). Who is who comes from the live website identity in the session
// (websiteSession.js): its mapped role says host or admin; the session's can-test flag says
// tester. A session the account feed has ended (locked, rights changed) is nobody: a guest.
// ============================================================

import { liveWebsiteIdentity } from './websiteSession.js';

/** The race's slug on the website (its server/src/games/embedded.js). */
export const RACE_SLUG = 'race';

/** The season feed's path on the website (its server/src/season/routes.js). */
export const SEASON_PATH = '/api/public/season';

/** At most one feed read a minute: the feed's own `Cache-Control: public, max-age=60`. */
export const SEASON_MIN_INTERVAL_MS = 60_000;

const FETCH_TIMEOUT_MS = 5_000;

/** The two headers, lower-cased as Node presents them. */
export const TEST_HEADERS = Object.freeze({
  canTest: 'x-acting-user-can-test',
  testersOnly: 'x-game-testers-only',
});

/** The session fields a sign-in writes (websiteSignIn.js). */
export const TEST_SESSION_FIELDS = Object.freeze({
  canTest: 'websiteCanTest', // boolean
  testersOnly: 'websiteTestersOnly', // { value: boolean, at: number }
});

/** Exactly "true", nothing else: a repeated header ("true, true") fails closed. */
export const isExactlyTrue = (v) => v === 'true';

/**
 * The two signals from a sign-in's headers, with the sign-in's time.
 * @returns {{ canTest: boolean, testersOnly: { value: boolean, at: number } }}
 */
export function readTestHeaders(headers, at) {
  return {
    canTest: isExactlyTrue(headers[TEST_HEADERS.canTest]),
    testersOnly: { value: isExactlyTrue(headers[TEST_HEADERS.testersOnly]), at },
  };
}

/**
 * The race's flag from a parsed season feed: `testersOnly.race === true`; anything else is false.
 * @returns {boolean}
 */
export function testersOnlyFromSeason(feed) {
  const map = feed?.testersOnly;
  return !!map && typeof map === 'object' && map[RACE_SLUG] === true;
}

/**
 * The newer of two { value, at } readings wins; with neither, false.
 * @param {{value: boolean, at: number}|null|undefined} signIn  the session's, from the header
 * @param {{value: boolean, at: number}|null|undefined} feed    the season feed's last good read
 */
export function winningTestersOnly(signIn, feed) {
  const s = signIn && Number.isFinite(signIn.at) ? signIn : null;
  const f = feed && Number.isFinite(feed.at) ? feed : null;
  if (!s && !f) return false;
  if (!s) return f.value === true;
  if (!f) return s.value === true;
  return (f.at > s.at ? f.value : s.value) === true;
}

/**
 * The season feed, read server to server, at most once a minute however often it is asked.
 * Everything that touches the world is injected, so the tests drive it with a fake feed and clock.
 *
 * @param {{ siteOrigin: string, fetchImpl?: typeof fetch, now?: () => number,
 *           minIntervalMs?: number, log?: (line: string) => void }} deps
 */
export function createSeasonWatcher({
  siteOrigin,
  fetchImpl = fetch,
  now = () => Date.now(),
  minIntervalMs = SEASON_MIN_INTERVAL_MS,
  log = (line) => console.warn(line),
}) {
  const url = `${siteOrigin}${SEASON_PATH}`;
  let last = null; // { value, at } of the last GOOD read
  let lastTryAt = -Infinity;
  let inFlight = null;

  async function read() {
    lastTryAt = now();
    try {
      const res = await fetchImpl(url, {
        headers: { accept: 'application/json' },
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      });
      if (!res.ok) throw new Error(`the season feed answered ${res.status}`);
      last = { value: testersOnlyFromSeason(await res.json()), at: now() };
    } catch (err) {
      // The last good value stays; the next try is a minute later, like a good read.
      log(`[season-feed] ${err.message}; keeping the last value`);
    }
    return last;
  }

  return {
    /** The last good reading `{ value, at }`, re-read when a minute has passed; null before any. */
    async current() {
      if (now() - lastTryAt >= minIntervalMs) {
        inFlight ??= read().finally(() => {
          inFlight = null;
        });
        await inFlight;
      }
      return last;
    },
    /** For tests and the access route: the last good reading without asking. */
    peek: () => last,
  };
}

/**
 * Who is asking, from the session: 'admin', 'host', 'tester', 'member' or 'guest'.
 * @param {object|undefined} session
 * @param {object} [identities]  the identity store (tests pass their own)
 */
export function whoIsAsking(session, identities) {
  const identity = liveWebsiteIdentity(session, identities);
  if (!identity) return 'guest';
  if (identity.mappedRole === 'admin') return 'admin';
  if (identity.mappedRole === 'operator') return 'host';
  return session[TEST_SESSION_FIELDS.canTest] === true ? 'tester' : 'member';
}

/** A tester, a host or an admin — never a plain member or a guest (K139 `mayJoinTestRound`). */
export const mayJoinTestRound = (who) => who === 'tester' || who === 'host' || who === 'admin';

/** Everyone while the race is not testers-only; only those three while it is (K139 `mayEnter`). */
export const mayEnter = (who, testersOnly) => !testersOnly || mayJoinTestRound(who);

/**
 * Express middleware: puts `req.websiteAccess = { who, testersOnly, mayEnter, seesTestRounds }` on
 * the request, from the session and the season feed. Never refuses by itself.
 *
 * @param {{ watcher: { current: () => Promise<object|null> }, identities?: object }} deps
 */
export function createWebsiteAccess({ watcher, identities }) {
  return async function websiteAccess(req, _res, next) {
    try {
      const feed = await watcher.current();
      const who = whoIsAsking(req.session, identities);
      const testersOnly = winningTestersOnly(req.session?.[TEST_SESSION_FIELDS.testersOnly], feed);
      req.websiteAccess = {
        who,
        testersOnly,
        mayEnter: mayEnter(who, testersOnly),
        seesTestRounds: mayJoinTestRound(who),
      };
      next();
    } catch (err) {
      next(err);
    }
  };
}

/** The refusal while testers-only, the same for the page's API and every member API. */
export const TESTERS_ONLY_REFUSAL = Object.freeze({
  error: 'Coming soon. The race is open to its testers only for now.',
  code: 'TESTERS_ONLY',
});

/** The default watcher, created once from website mode's feed address (websiteConfig.js). */
let defaultWatcher = null;
export function getDefaultSeasonWatcher(config) {
  defaultWatcher ??= createSeasonWatcher({ siteOrigin: new URL(config.feed.url).origin });
  return defaultWatcher;
}
