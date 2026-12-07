// ============================================================
// File:        races.js
// Path:        server/src/routes/races.js
// Project:     RaceArena — RACE-SAVE-3
// Created:     2026-09-06
// Description: /api/races — a finished race is written to the server, and a team reads its own.
//
//              POST /            store one finished race
//              GET  /            one PAGE of this team's races, newest first
//              GET  /:shortKey   one race by the short name it can be read aloud by
//              GET  /deleted-racers  website mode only (WEBSITE-EMBED-1 piece 6): which racers of
//                                the asked races were website members since deleted
//
// ── WEBSITE-EMBED-1 piece 6: WHO WAS WHICH MEMBER TRAVELS BESIDE THE RACE ───────────────────────
// In website mode a POST may carry `websiteRacers` beside the race; it is checked
// (website/websiteRacers.js) and written to the store's own side table AFTER the race, on the
// stored and the already-stored answer alike, so a resend completes a mapping a crash cut short.
// storeRace never sees it, so the stored race and its id are what they would be without it
// (the owner's decision of 2026-11-11, OWNER-3). Standalone ignores the field and has no
// /deleted-racers: it answers 404 there, as a route that does not exist.
//
// ── WEBSITE-CONTRACT-2 piece 3: A RACE STARTED FROM A TEST ROUND IS MARKED, BESIDE THE RACE ─────
// In website mode a POST may carry `testRoundId` beside the race: the id of the TEST registration
// its players came from (the client sends it only for a test round). The server believes nothing
// of it but the id: the mark is written (raceStore `markTestRoundRace`, a side table keyed by the race
// id) only when that id names a registration of THIS team that IS a test round; anything else is
// ignored, never a reason to refuse the race. Taken off the body like `websiteRacers`, so the stored
// race and its content id are what they would be without it. Standalone ignores the field.
// ★ ONLY A RACE THIS VERY REQUEST INSERTED IS MARKED. A mark makes a race deletable (the owner's
// decision of 2026-12-07), so a resend — of the same client race, or of a real race's content under
// a new client id, which the content address folds onto the stored row — never marks anything: a
// real race cannot be turned into a test-round race after the fact.
// ★ A TEST ROUND THAT IS GONE REFUSES THE RACE (the follow-up of 2026-12-07). A race whose upload
// failed stays pending on the device and is sent again later; if its test round was deleted in
// between, its `testRoundId` names nothing, and storing it would file a test race as a REAL race,
// which no delete may ever remove. So a NEW race (not a resend of a stored one, which is answered as
// stored) whose `testRoundId` names no registration of this team is refused with 400
// TEST_ROUND_GONE: the client marks it failed and drops it from its pending queue, as any race the
// server will never take. An id naming a real registration is still ignored, as before.
//
// ── RETRYABILITY IS CARRIED BY THE STATUS CODE, AND ONLY BY IT ─────────────────────────────────
// The client has to tell two failures apart: one worth sending again (the server is down, the
// database is locked) and one that never will be (this race is malformed, so the same bytes will
// fail the same way forever). That distinction is what HTTP status codes are: 400 means do not
// repeat this request, 5xx means the fault is here and later may work. A `retryable` field in the
// body beside the status would be a second home for one fact, and the two would eventually
// disagree — so there is no such field, and `racesApi.js` reads the status.
//
// ── THIS ROUTE IS A SECOND STORE, NEVER A GATEKEEPER ────────────────────────────────────────────
// The owner's rule of 2026-09-06: the race is written locally FIRST, always. By the time anything
// reaches this file the race has already run, the result is already on screen, and the entry is
// already in the player's local history. Nothing here can prevent a race, end one, or change what
// the player saw — the worst this route can do is fail, and a failure means the client keeps the
// race marked pending and sends it again later.
//
// That is why there is no validation here that could REJECT a race for being unusual. The store's
// own required fields are the whole of it, and a rejection is reported with its code so the client
// can record it against the entry and show a person, never as a silent drop.
//
// ── THE TEAM COMES FROM THE SESSION, AND THE CLIENT CANNOT CHOOSE ONE ───────────────────────────
// `req.authUser.team` is stamped by `requireAuth` from the user's own record (TEAMS-1), per
// request, from the database. A `team` in the request body is IGNORED — not rejected, ignored,
// because rejecting it would tell a caller that the field is read, and it never is. A race is
// visible to the team its author belongs to and to no other, and that is decided on this side of
// the wire where the client cannot reach it.
//
// ── WHY IT IS OPERATOR+ AND NOT ADMIN ──────────────────────────────────────────────────────────
// Every operator runs races and every operator's races must be kept. This route is authenticated —
// it is not on PUBLIC_PATHS, so the global `requireAuth` covers it — and it is deliberately NOT in
// `ROUTE_POLICY`, which is what leaves it at the operator+ default. `routePolicyDrift.test.js`
// carries the matching entry so that decision is written down in the place that checks it.
// ============================================================

import express from 'express';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createRaceStore } from '../races/raceStore.js';
import { DATA_ROOT } from '../dataPaths.js';
import { evaluatePeriod } from '../races/periodEvaluation.js';
import { createPointsRuleStore, validatePointsRule } from '../races/pointsRule.js';
import { asyncRoute } from '../../utils/asyncRoute.js';
import { verifyOffMainThread, BUSY } from '../races/verifyOffMainThread.js';
import { siteMode } from '../website/websiteConfig.js';
import { getDefaultIdentityStore } from '../website/identityStore.js';
import { acceptedWebsiteRacers, deletedRacersByRace } from '../website/websiteRacers.js';
import { getDefaultRegistrationStore } from './registrations.js';

/** How many races one /deleted-racers question may name — a history page and the local list. */
const MAX_DELETED_RACERS_QUERY = 200;

// VERIFY-ON-DEMAND-1 (2026-10-04): the engine path that re-races a stored record. It lives in
// `scripts/lib/storedRaceReplay.mjs`, shared with `scripts/diag/replay-stored-race.mjs` — one copy.
// Loaded LAZILY, and since VERIFY-OFF-MAIN-1 (2026-10-07) by the verify's WORKER THREAD
// (`server/src/races/verifyReplay.worker.js`): it pulls in the race engine from `client/src`. A
// source install carries it, and so does the Docker image since 2026-10-04 (the owner's decision;
// `server/Dockerfile`, "THE RACE ENGINE"). Lazily anyway: an image built without those lines must
// still start, with this one route answering 501, rather than take the whole server down at boot.

/**
 * This installation's track records, read from ITS data directory — the tracks its races ran on.
 * Read per verify, not cached: an admin may have edited a track since boot, and a verify is rare.
 * The replay matches by `geometryId`, so an edited shape is a different track and is refused there.
 * Also read by routes/registrations.js (REGISTRATION-1), to name the track a registration is for.
 */
export function readInstallTracks(dir = join(DATA_ROOT, 'tracks')) {
  return readdirSync(dir)
    .filter((f) => f.endsWith('.json'))
    .map((f) => JSON.parse(readFileSync(join(dir, f), 'utf8')))
    .filter((t) => t && t.id);
}

/**
 * The longest period an evaluation reads: 366 days, so a whole leap year fits and nothing longer
 * does. The owner's decision of 2026-10-04 — a longer period is REFUSED with a sentence saying so,
 * never quietly cut short. The server reads every race of the period, so this is also its bound.
 */
const EVALUATION_MAX_DAYS = 366;
const DAY_MS = 24 * 60 * 60 * 1000;

/** One store per process, opened lazily so importing this module opens no file. */
let defaultStore = null;
function getDefaultStore() {
  defaultStore ??= createRaceStore();
  return defaultStore;
}
/** The same one store, for the test-round deletes (routes/testRounds.js, WEBSITE-CONTRACT-2). */
export const getDefaultRaceStore = getDefaultStore;

export function createRacesRouter({ store, tracks, pointsRule, identities, registrations } = {}) {
  const router = express.Router();
  const resolveStore = () => store ?? getDefaultStore();
  const resolveIdentities = () => identities ?? getDefaultIdentityStore();
  const resolveRegistrations = () => registrations ?? getDefaultRegistrationStore();

  // WEBSITE-CONTRACT-2 piece 3: mark the race as a test-round race when `testRoundId` names a TEST
  // registration of this team (see the header). Never throws into the race's answer.
  function recordTestRound(body, raceId, team) {
    if (siteMode() !== 'website' || typeof body.testRoundId !== 'string') return;
    try {
      if (resolveRegistrations().get(body.testRoundId, team)?.testRound === true) {
        resolveStore().markTestRoundRace(raceId, body.testRoundId);
      }
    } catch (err) {
      console.error('[races] the test mark of a stored race could not be recorded:', err.message);
    }
  }

  // True when a website-mode upload names a test round (`testRoundId`) that is no registration of
  // this team any more (see the header). A store that cannot be read throws, and the route answers
  // 500: the race is kept and sent again, never stored unmarked on a guess.
  function testRoundIsGone(body, team) {
    if (siteMode() !== 'website' || typeof body.testRoundId !== 'string') return false;
    return resolveRegistrations().get(body.testRoundId, team) == null;
  }

  // WEBSITE-EMBED-1 piece 6: the website racers beside an upload, in website mode only. Never
  // throws into the race's answer — the race is stored; a mapping that fails is logged.
  function recordWebsiteRacers(body, raceId, rosterSize) {
    if (siteMode() !== 'website' || body.websiteRacers === undefined) return;
    try {
      const accepted = acceptedWebsiteRacers(body.websiteRacers, rosterSize, resolveIdentities());
      if (accepted.length > 0) resolveStore().recordWebsiteRacers(raceId, accepted);
    } catch (err) {
      console.error(
        '[races] the website racers of a stored race could not be recorded:',
        err.message
      );
    }
  }
  // Tests pass their track records; the server reads its own data directory.
  const resolveTracks = () => tracks ?? readInstallTracks();
  let defaultPointsRule = null;
  const resolvePointsRule = () => pointsRule ?? (defaultPointsRule ??= createPointsRuleStore());

  // POST / — store one finished race.
  //
  // 201 the race was stored · 200 it was already stored (a retry, and that is not an error)
  router.post('/', (req, res) => {
    const body = req.body ?? {};

    // A race with no team cannot be filed. This is a SERVER-side failure, not a client one: the
    // team is read from the session, so its absence means the signed-in user predates the backfill
    // (TEAMS-1's scripts/migrate-teams.mjs). The client is told to keep the race and try later,
    // because that is exactly what it should do — running the migration makes the next attempt work.
    const team = req.authUser?.team;
    if (!team) {
      console.error(
        `[races] refusing to store a race for ${req.authUser?.username}: the user has no team. ` +
          'Run scripts/migrate-teams.mjs. The race is safe on the client and will be sent again.'
      );
      return res.status(503).json({
        error:
          'This account has no team yet, so the race cannot be filed. It stays on this device.',
      });
    }

    try {
      const existing = resolveStore().getRaceByClientId(body.clientRaceId, team);
      if (existing) {
        // Recognised and accepted quietly — the second arrival of a race is a retry that worked,
        // not a fault. The stored id comes back so the client can mark it sent either way.
        recordWebsiteRacers(body, existing.id, existing.names?.length ?? 0);
        return res.status(200).json({
          id: existing.id,
          shortKey: existing.shortKey,
          alreadyStored: true,
        });
      }

      if (testRoundIsGone(body, team)) {
        console.warn(
          `[races] refused a race from ${req.authUser?.username}: its test round no longer exists`
        );
        return res.status(400).json({
          error:
            'This race was run in a test round that has since been deleted, so it is not stored.',
          code: 'TEST_ROUND_GONE',
        });
      }

      // WEBSITE-EMBED-1 piece 6: the website racers are taken OFF the race before it is stored, so
      // the store never sees them and the race is the race it would be without them.
      // WEBSITE-CONTRACT-2: `testRoundId` likewise travels beside the race, never in it.
      const { websiteRacers: _beside, testRoundId: _testBeside, ...race } = body;
      const result = resolveStore().storeRace({ ...race, team });
      recordWebsiteRacers(body, result.id, body.names.length);
      if (result.stored.race) recordTestRound(body, result.id, team);
      // The key travels back on the store, so the client can show it beside the race the moment it
      // lands rather than fetching the list again to learn its own race's name.
      return res.status(201).json({
        id: result.id,
        shortKey: result.shortKey,
        alreadyStored: !result.stored.race,
      });
    } catch (err) {
      // A malformed race is 400 because sending the same bytes again will fail the same way. The
      // code travels with it so the client can record WHY that race never went up, against the
      // entry, where a person will see it.
      if (
        ['INVALID_RACE', 'INVALID_ROSTER', 'INVALID_RESULTS', 'INVALID_TEAM'].includes(err.code)
      ) {
        console.warn(
          `[races] rejected a race from ${req.authUser?.username}: ${err.code} ${err.message}`
        );
        return res.status(400).json({ error: err.message, code: err.code });
      }
      // Anything else — a locked database, a disk error — is the server's problem and will very
      // likely work on the next attempt.
      console.error('[races] storeRace failed:', err.code ?? err.message);
      return res.status(500).json({ error: 'internal error' });
    }
  });

  // GET / — one page of THIS TEAM's races, newest first.
  //
  // ★ PAGINATED FROM THE FIRST VERSION. `limit` is clamped in the store, so a caller asking for
  // everything gets a page and is told there is more, rather than the server deciding to build a
  // season's worth of rows because it was asked nicely.
  router.get('/', (req, res) => {
    const team = req.authUser?.team;
    // No team, no races — an empty page rather than an error. This user simply has no history yet,
    // and a screen that shows nothing is the honest rendering of that.
    if (!team)
      return res.json({
        races: [],
        hasMore: false,
        offset: 0,
        limit: 0,
        team: null,
      });

    const page = resolveStore().listRacesPage(team, {
      limit: req.query.limit,
      offset: req.query.offset,
    });
    return res.json({ ...page, team });
  });

  // GET /evaluation?from=<ISO>&to=<ISO> — PERIOD-EVALUATION-1. The team's real races finished in
  // the half-open window, counted by NAME (server/src/races/periodEvaluation.js). Quick Tests and
  // unmarked races are left out and counted as such. ★ Declared BEFORE `/:shortKey`, or Express
  // would read "evaluation" as a short key and answer 404.
  router.get('/evaluation', (req, res) => {
    const { from, to } = req.query;
    const valid = (v) => typeof v === 'string' && !Number.isNaN(Date.parse(v));
    if (!valid(from) || !valid(to) || !(Date.parse(from) < Date.parse(to))) {
      return res.status(400).json({
        error: 'A period needs "from" and "to" as dates or instants, with "from" before "to".',
      });
    }
    if (Date.parse(to) - Date.parse(from) > EVALUATION_MAX_DAYS * DAY_MS) {
      return res.status(400).json({
        error: `A period can be at most ${EVALUATION_MAX_DAYS} days long. Choose a shorter period.`,
      });
    }
    // The store compares `finished_at` as TEXT, which is right only when both sides have one form:
    // every stored instant is `toISOString()` output, so the bounds are brought to the same form.
    const fromIso = new Date(from).toISOString();
    const toIso = new Date(to).toISOString();
    const team = req.authUser?.team;
    const races = team ? resolveStore().raceResultsInPeriod(team, fromIso, toIso) : [];
    return res.json({ from: fromIso, to: toIso, ...evaluatePeriod(races) });
  });

  // GET /evaluation/points-rule — the period evaluation's points rule, the ONE rule of this server
  // (the owner's decision of 2026-10-04: server-wide, readable by every signed-in user).
  router.get('/evaluation/points-rule', (_req, res) => res.json(resolvePointsRule().get()));

  // PUT /evaluation/points-rule — set it. ADMIN-ONLY, by `ROUTE_POLICY` in `guards.js`; this
  // handler never sees anyone else. A rule that does not check out is refused whole, never trimmed.
  router.put('/evaluation/points-rule', (req, res) => {
    const { rule, error } = validatePointsRule(req.body);
    if (error) return res.status(400).json({ error });
    return res.json(resolvePointsRule().set(rule));
  });

  // GET /:shortKey — one race, by the name a person can read aloud.
  //
  // ★ A KEY FROM ANOTHER TEAM IS **NOT FOUND**, and so is a key that was never issued. The two are
  // deliberately the same answer: "forbidden" would confirm that the race exists, which is exactly
  // what somebody holding a key they were not given should not learn. The store enforces this by
  // taking the team as a required argument rather than as a filter this route could forget.
  // GET /deleted-racers?clientRaceIds=a,b — WEBSITE-EMBED-1 piece 6, website mode only: for each
  // asked race of THIS team, the racer indexes whose website member was deleted, as
  // { deleted: { <clientRaceId>: [index, …] } }; a race with none is absent. Keyed by the client's
  // race id because it is the one id a race has both on the device and on the server. Declared
  // before /:shortKey so the path is never read as a key.
  router.get('/deleted-racers', (req, res) => {
    if (siteMode() !== 'website') {
      return res.status(404).json({ error: `no such API route: GET ${req.originalUrl}` });
    }
    const team = req.authUser?.team;
    const ids = String(req.query.clientRaceIds ?? '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    if (ids.length > MAX_DELETED_RACERS_QUERY) {
      return res
        .status(400)
        .json({ error: `At most ${MAX_DELETED_RACERS_QUERY} races can be asked at once.` });
    }
    if (!team || ids.length === 0) return res.json({ deleted: {} });
    const rows = resolveStore().websiteRacersOf(team, ids);
    return res.json({ deleted: deletedRacersByRace(rows, resolveIdentities().deletedIds()) });
  });

  router.get('/:shortKey', (req, res) => {
    const team = req.authUser?.team;
    const race = team ? resolveStore().getRaceByShortKey(req.params.shortKey, team) : null;
    if (!race) {
      return res.status(404).json({ error: 'No race with that key.' });
    }
    return res.json(race);
  });

  // POST /:shortKey/verify — VERIFY-ON-DEMAND-1 (decision of 2026-09-27, BACKLOG B1): race this
  // stored race again from its own record and report whether every position and every finishing
  // time agrees. ADMIN-ONLY (guards.js ROUTE_POLICY). The lookup is the same team-scoped one as GET,
  // so another team's key is NOT FOUND here too.
  //
  // ★ WHAT A MATCH PROVES, AND WHAT IT DOES NOT: that the ENGINE produces this result from these
  // inputs. It never proves the race happened — a fabricated record replays faithfully. That limit
  // is the BACKLOG row's own wording, and it is why the answer is "agrees", never "genuine".
  //
  // ★ IT COSTS SECONDS: one full race (measured in reports/release/VERIFY-ON-DEMAND-1.md). It ran on
  // the server's thread until VERIFY-OFF-MAIN-1 (2026-10-07), and every other request waited out
  // its 1.5–5.4 s (reports/release/SOAK-1.md). It now runs on a worker thread, one at a time per
  // server; a second verify while one runs is answered 429 (`verifyOffMainThread.js`).
  //
  // ★ SERVER-DEFECTS-1: any error that is not a refusal is rethrown below and ANSWERED by
  // `asyncRoute` — logged, 500 — instead of escaping an async handler and stopping the process.
  router.post(
    '/:shortKey/verify',
    asyncRoute('races', async (req, res) => {
      const team = req.authUser?.team;
      const race = team ? resolveStore().getRaceByShortKey(req.params.shortKey, team) : null;
      if (!race) {
        return res.status(404).json({ error: 'No race with that key.' });
      }
      // A plain copy of the track list: the worker receives a structured clone, and the list must
      // be read HERE, so a track file that cannot be read fails this request on this thread.
      const tracks = Array.from(resolveTracks());
      const started = performance.now();
      const job = verifyOffMainThread(race, tracks);
      if (job === BUSY) {
        return res.status(429).json({
          error: 'Another race is being verified right now. Try again when it has finished.',
        });
      }
      const outcome = await job;
      if (outcome.unavailable) {
        return res.status(501).json({
          error: 'Verifying a race needs the race engine, which this installation does not carry.',
        });
      }
      if (outcome.refusal) return res.status(422).json({ error: outcome.refusal });
      if (outcome.error) throw new Error(outcome.error);
      const r = outcome.result;
      return res.json({
        shortKey: race.shortKey,
        identical: r.firstDiff === null,
        positions: { match: r.posMatch, of: r.n },
        finishTimes: { match: r.timeMatch, of: r.n },
        firstDiff: r.firstDiff,
        track: r.track,
        racers: r.racers,
        ms: Math.round(performance.now() - started),
      });
    })
  );

  return router;
}

export default createRacesRouter();
