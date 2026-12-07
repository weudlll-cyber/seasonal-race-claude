// ============================================================
// File:        raceStore.js
// Path:        server/src/races/raceStore.js
// Project:     RaceArena — RACE-STORE-2
// Created:     2026-09-06
// Description: The database races live in. Written by POST /api/races and read by the GET routes
//              in routes/races.js (list, evaluation, one race by short key). RACE-STORE-2 built
//              it as the shelf only; the routes came later.
//
// ── WHY ITS OWN FILE AND NOT THE SESSION DATABASE ───────────────────────────────────────────────
// `server/src/auth/session.js` (`createSessionMiddleware`) opens the only other SQLite database in the project, and putting
// these tables beside its one is the obvious economy. It is refused, for four reasons, and the
// first is on its own decisive:
//
// 1. SESSIONS ARE DISPOSABLE AND RACES ARE THE RECORD. Clearing sessions is a legitimate
//    operational act — it forces everyone to log in again and it is the documented answer to a
//    session store that has gone strange. If the two share a file, that act deletes the race
//    history, and it deletes it at exactly the moment somebody is already troubleshooting. The
//    owner's races must not be one `rm sessions.sqlite` away from gone.
// 2. THE SESSION FILE'S SCHEMA IS NOT OURS. `better-sqlite3-session-store` creates its table,
//    chooses its columns and runs a sweep timer that DELETEs from it every fifteen minutes. Our
//    tables would live inside a file a third-party library believes it owns, and its next version
//    is entitled to migrate, re-create or vacuum it without asking.
// 3. THE LIFETIMES ALREADY DISAGREE. `session.js` uses `:memory:` under test (`isTest`), so races
//    sharing that handle would vanish between test files while the production path wrote to disk —
//    the store would be exercised in a mode it never ships in.
// 4. BACKUP AND SIZE DIVERGE. A session row is bytes that expire in thirty days; a race is kept
//    forever (one exception: a test-round race, deleted with its test round — see below) and is the
//    thing worth copying somewhere safe. One file cannot have two retention
//    policies.
//
// So: `DATA_ROOT/races.sqlite`, its own handle, `RA_RACES_DB` to redirect it — the same shape
// `usersStore.js` uses for `RA_USERS_DB`, so the isolation the test suites already rely on works
// here without inventing a second mechanism.
//
// ── A ROW IS NEVER OVERWRITTEN AND NEVER UPDATED IN PLACE ───────────────────────────────────────
// The owner's requirement of 2026-09-06, and the reason the design is shaped this way. He changes
// racer values on the Dev Screen regularly; a race that ran last week must not change its outcome
// because a setting moved afterwards.
//
// It is enforced THREE times over, because a rule that lives only in the code that happens to be
// written today is a rule until somebody adds a second writer:
//
//   (a) CONTENT ADDRESSING makes an overwrite meaningless. Changed values hash to a different id,
//       so they are a different row by construction — there is no slot to write over. See
//       contentAddress.js.
//   (b) NO UPDATE STATEMENT EXISTS in this module. Every write is an INSERT. There is no code path
//       here that can modify a stored row, so no caller can ask for one.
//   (c) SQLite TRIGGERS REFUSE UPDATE on all three tables. This is the one that still holds when a
//       later piece adds a route, when somebody opens the file in a CLI, or when a future writer
//       forgets (a) and (b). The database itself says no, and says it with the reason attached.
//
// DELETE is deliberately NOT blocked, and that is a decision rather than an omission. The
// requirement is about overwriting, and whether the owner may one day forget a race is his to
// decide, not mine to prejudge with a trigger he would have to find and remove. The orphan case —
// deleting a roster an old race still points at — is already refused by `PRAGMA foreign_keys = ON`.
// ★ He decided it on 2026-12-07 (WEBSITE-CONTRACT-2): races are kept forever, with ONE exception —
// a TEST-ROUND race (below) may be deleted, and nothing else. This module's only DELETE of a race is
// `deleteTestRoundRaces`, whose every statement requires the race's row in `race_test_rounds`.
//
// ── WEBSITE-CONTRACT-2 piece 3: WHICH RACES WERE STARTED FROM A TEST ROUND, BESIDE THE RACE ─────
// The website's test rounds (its GAME-INTEGRATION.md §4; the kit's K139 semantics, in the race's own
// code): a race started from a test registration is marked by a row in `race_test_rounds`, keyed by
// the race's id, with the registration's id — the race_website_racers pattern above, NEVER a field
// of the race, so the stored race and its content id are what they would be without it. Written
// only in website mode by POST /api/races, after the server checked the registration is this
// team's and a test round (routes/races.js). Rows are immutable like the race's. A marked race
// counts in no evaluation (`raceResultsInPeriod` leaves it out). No foreign key to races: the
// delete removes the race and then its mark, and the mark is what the race's DELETE requires.
// What a delete leaves: the shared roster and racer-type rows (content-addressed, possibly shared
// with real races), which no race points at once their test-round races are gone.
//
// ── WEBSITE-EMBED-1 piece 6: WHICH RACER WAS WHICH WEBSITE MEMBER, BESIDE THE RACE ─────────────
// The owner's decision of 2026-11-11 (OWNER-3): a deleted website member is shown as "Deleted
// player" in past races, and the stored race stays byte-identical. So the racer index -> website id
// mapping is NOT a field of the race (contrast the race_source note in storeRace, a technical rule
// for facts that ARE about the race): it is its own table, `race_website_racers`, keyed by the
// race's id and the racer's index in the roster, written only in website mode by POST /api/races
// (routes/races.js), and read for the display-time mask. Its rows are immutable like the race's.
// Team scope comes from the race it points at: a race id is a content id over a row that carries
// the team, and every read joins the races table on the team. Standalone never writes a row.
//
// ── WHAT THIS STORE DOES NOT PROTECT AGAINST ────────────────────────────────────────────────────
// If the ENGINE CODE changes, an old race can run differently from identical stored values. Nothing
// in this file can see that, and nothing in it tries: it stores inputs faithfully, and identical
// inputs through different code are a different race. That is what the fingerprints exist to
// detect. RACE-STORE-2.md states it plainly and proposes nothing — what re-running an old race
// should mean once the history exists is the owner's decision, not this store's.
// ============================================================

import Database from 'better-sqlite3';
import { join } from 'path';
import { DATA_ROOT } from '../dataPaths.js';
import { normalizeTeam, isWellFormedTeam } from '../auth/teams.js';
import { canonicalString, contentId } from './contentAddress.js';
import { generateShortKey } from './shortKey.js';
import { normalizeShortKey } from '../../../shared/raceShortKey.mjs';
import { normalizeRaceSource } from '../../../shared/raceSource.mjs';
import { doubledNames, doubledNamesMessage } from '../../../shared/playerNames.mjs';

const DEFAULT_RACES_PATH = process.env.RA_RACES_DB ?? join(DATA_ROOT, 'races.sqlite');

/** How many short keys to draw before declaring the random source broken. See the insert loop. */
const SHORT_KEY_ATTEMPTS = 8;

/** The race fields stored in a scalar column as sent — each must be a string or a finite number. */
const SCALAR_FIELDS = [
  'clientRaceId',
  'finishedAt',
  'identifierVersion',
  'buildId',
  'geometryId',
  'racerTypeId',
  'racePlanSeed',
  'raceActionStage',
  'targetLaps',
  'targetDurationSec',
  'worldSchemaVersion',
  'elapsedSec',
];

// ── The schema ────────────────────────────────────────────────────────────────
//
// Column-per-fact for everything a person reads or a query filters on, and a canonical JSON string
// only where the value is an opaque bag (a config diff, a result list). The RACES row carries every
// identifier input that is not in one of the two shared tables — see RACE-STORE-2.md for the
// field-by-field mapping from `client/src/modules/raceIdentifier.js`, which is the list this schema
// answers to.

const SCHEMA = `
CREATE TABLE IF NOT EXISTS rosters (
  id      TEXT PRIMARY KEY,
  content TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS racer_types (
  id      TEXT PRIMARY KEY,
  content TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS races (
  id                   TEXT PRIMARY KEY,

  -- THE CLIENT'S OWN ID FOR THIS RACE, and the reason the same race cannot land twice.
  -- The result screen already mints one (newId(), ResultScreen:208) before anything is sent, so a
  -- retry, a double click or a second tab all carry the id the first attempt carried. UNIQUE makes
  -- that a property of the table rather than of the code that happens to insert today — UNIQUE PER
  -- TEAM (the table constraint at the end, SERVER-DEFECTS-1): another team's id names nothing here.
  client_race_id       TEXT NOT NULL,

  -- THE SHORT NAME a person can read aloud (RACE-HISTORY-4). Random, not sequential, and UNIQUE —
  -- the constraint is what makes uniqueness a fact rather than a hope, because a random key can
  -- collide and the insert retries when it does. Rows are immutable, so a key is never reassigned.
  short_key            TEXT NOT NULL UNIQUE,

  -- Who may see it. Both forms, for the same reason a user carries both (TEAMS-1): the display
  -- spelling is what a person reads, the normalised key is what a query joins on.
  team                 TEXT NOT NULL,
  team_normalized      TEXT NOT NULL,

  -- When.
  finished_at          TEXT NOT NULL,

  -- ★★ HOW THE RACE WAS STARTED (RACE-SOURCE-1, 2026-09-25). 'race' or 'quick-test'; the
  -- vocabulary and the rule for reading it live in shared/raceSource.mjs.
  -- (No backticks in this block on purpose: SCHEMA is a template literal, and one would end it.)
  --
  -- NULLABLE ON PURPOSE, and this is the load-bearing part: **ABSENT IS NOT REAL.** Every row
  -- stored before 2026-09-25 has NULL here and every one of them is a test race. Nothing back-fills
  -- them -- rows are immutable by trigger below, and the owner's decision of 2026-09-25 is that no
  -- race stored so far is carried over when the move to a server happens, so there is nothing to
  -- back-fill and no migration of old race data to write.
  -- ★ A later reader asks isRealRace(...). It must never ask "not equal to quick-test", which would
  --   read every legacy NULL as a real race -- the exact inversion this column exists to prevent.
  race_source          TEXT,

  -- The identifier's own two envelope fields. Kept because a stored race that cannot say which
  -- encoding and which build it came from cannot be honestly re-run: the world travels as a diff
  -- against shipped defaults, so a diff from another build describes a different config.
  identifier_version   INTEGER NOT NULL,
  build_id             TEXT NOT NULL,

  -- The race's own inputs.
  geometry_id          TEXT NOT NULL,
  racer_type_id        TEXT NOT NULL,
  race_plan_seed       INTEGER NOT NULL,
  race_action_stage    TEXT NOT NULL,
  race_plan_enabled    INTEGER NOT NULL,
  target_laps          INTEGER,
  target_duration_sec  REAL,

  -- The world, minus the racer-type half, which is shared and lives in racer_types.
  --
  -- ★ STORED RESOLVED, NOT AS THE IDENTIFIER'S DIFF, and this is the one place the store carries a
  -- field in a different SHAPE from raceIdentifier.js. The identifier sends the config as a diff
  -- against shipped defaults because it must fit in a string a person can pass to someone else —
  -- length was its binding constraint (IDENTIFIER-LENGTH-1 measured 4,008 characters and the
  -- problem was that nobody could type it). A database has no such constraint, so inheriting that
  -- compression would inherit its cost with none of its benefit.
  --
  -- The cost is real: a diff means nothing without the defaults it was taken against, so once
  -- defaults.js moves, every stored race's config becomes readable only by going back through
  -- git for the old defaults. Resolved, the row says what the config WAS, forever, on its own.
  -- The information is identical — diff + defaults IS the resolved config, which is exactly what
  -- applyDiff reconstructs — so nothing the identifier encodes is lost by storing the other end
  -- of that equality. build_id is kept regardless, because which build ran is a fact about the
  -- race and not merely a key for decoding it.
  world_schema_version INTEGER,
  world_configs        TEXT NOT NULL,

  -- The two shared tables.
  roster_id            TEXT NOT NULL REFERENCES rosters(id),
  racer_types_id       TEXT NOT NULL REFERENCES racer_types(id),

  -- The outcome.
  elapsed_sec          REAL,
  results              TEXT NOT NULL,
  winners              TEXT NOT NULL,

  -- One race per client id WITHIN A TEAM. Databases created before SERVER-DEFECTS-1 had the id
  -- unique across every team; migrateClientIdPerTeam.js rebuilds them to this.
  UNIQUE (team_normalized, client_race_id)
);

CREATE INDEX IF NOT EXISTS races_by_team ON races(team_normalized, finished_at DESC);
`;

// WEBSITE-EMBED-1 piece 6 (see the header): created if missing, so a database from before this
// piece gains the table at its next open; nothing else in the file is touched.
const WEBSITE_RACERS_SCHEMA = `
CREATE TABLE IF NOT EXISTS race_website_racers (
  race_id          TEXT NOT NULL REFERENCES races(id),
  racer_index      INTEGER NOT NULL,
  website_user_id  TEXT NOT NULL,
  PRIMARY KEY (race_id, racer_index)
);

CREATE TRIGGER IF NOT EXISTS race_website_racers_is_immutable BEFORE UPDATE ON race_website_racers
BEGIN
  SELECT RAISE(ABORT, 'race_website_racers rows are immutable (WEBSITE-EMBED-1 piece 6)');
END;
`;

// WEBSITE-CONTRACT-2 piece 3 (see the header): created if missing, like the table above.
const TEST_ROUNDS_SCHEMA = `
CREATE TABLE IF NOT EXISTS race_test_rounds (
  race_id          TEXT PRIMARY KEY,
  registration_id  TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS race_test_rounds_by_registration ON race_test_rounds(registration_id);

CREATE TRIGGER IF NOT EXISTS race_test_rounds_is_immutable BEFORE UPDATE ON race_test_rounds
BEGIN
  SELECT RAISE(ABORT, 'race_test_rounds rows are immutable (WEBSITE-CONTRACT-2 piece 3)');
END;
`;

// The immutability the owner asked for, enforced by the database rather than by the caller.
// One pair per table; the message is what a future reader sees when they try.
const IMMUTABILITY_TRIGGERS = ['races', 'rosters', 'racer_types']
  .map(
    (t) => `
CREATE TRIGGER IF NOT EXISTS ${t}_is_immutable BEFORE UPDATE ON ${t}
BEGIN
  SELECT RAISE(ABORT, '${t} rows are immutable — changed content is a NEW row, never an edit (RACE-STORE-2)');
END;`
  )
  .join('\n');

// ── The journal: RA_RACES_WAL (AUDIT-1 A10-02, the owner's decision of 2026-10-12) ──────────────
//
// OFF BY DEFAULT, AND OFF IS TODAY'S BEHAVIOUR EXACTLY: the rollback journal SQLite starts with, and
// on a database already in that mode nothing is written — only `journal_mode` is read. ON switches
// the file to write-ahead logging, so a reader (a running backup) no longer blocks a save: AUDIT-1
// measured a save blocking the whole server 6.9 s and then failing under a held lock. WAL changes
// the files on disk (a `-wal` and a `-shm` beside `races.sqlite` while the server runs), which is
// why it is a setting and not the default — the owner's live data folder is in OneDrive. The
// backup takes the database through SQLite's own backup API (scripts/backup.mjs), which reads the
// WAL too, and never archives the side files. WAL mode is stored IN the file, so turning the
// setting off again switches a WAL file back to the rollback journal the next time it is opened.
// Set but not one of 1/true/0/false: the server refuses to start (index.js), like RA_BIND_ADDRESS.

/**
 * Is the race store asked to run in WAL mode? Throws when the setting is present but unreadable.
 *
 * @param {object} [env]
 * @returns {boolean}
 */
export function resolveRacesWal(env = process.env) {
  const raw = env.RA_RACES_WAL;
  if (raw === undefined || raw === null || String(raw).trim() === '') return false;
  const value = String(raw).trim().toLowerCase();
  if (value === '1' || value === 'true') return true;
  if (value === '0' || value === 'false') return false;
  throw new Error(
    `RA_RACES_WAL is set but is not 1, true, 0 or false: "${String(raw).trim()}". ` +
      'Use 1 to run the race store in WAL mode, or unset it for the rollback journal as before.'
  );
}

/** Puts the database in the journal mode the setting asks for; a no-op write-wise when it is. */
function applyJournalMode(db, wal) {
  if (wal) {
    db.pragma('journal_mode = WAL');
    return;
  }
  if (db.pragma('journal_mode', { simple: true }) === 'wal') db.pragma('journal_mode = DELETE');
}

// ── Store factory ─────────────────────────────────────────────────────────────

/**
 * Open (creating if needed) the race database.
 *
 * @param {string} [filePath] defaults to RA_RACES_DB, else DATA_ROOT/races.sqlite
 * @param {{ wal?: boolean }} [opts] the journal mode; defaults to `RA_RACES_WAL` (off when unset)
 */
export function createRaceStore(filePath = DEFAULT_RACES_PATH, { wal = resolveRacesWal() } = {}) {
  const db = new Database(filePath);

  // Referential integrity is OFF by default in SQLite and must be asked for per connection. It is
  // what stops a roster an old race still points at from being deleted out from under it.
  db.pragma('foreign_keys = ON');
  applyJournalMode(db, wal);
  db.exec(SCHEMA);
  db.exec(IMMUTABILITY_TRIGGERS);
  db.exec(WEBSITE_RACERS_SCHEMA);
  db.exec(TEST_ROUNDS_SCHEMA);

  // ── Content-addressed insert, shared by both value tables ───────────────────
  //
  // THE COLLISION CHECK LIVES HERE, and it is the second half of contentAddress.js's argument: an
  // id that already exists is only accepted as "the same content" after the stored bytes have been
  // compared with the bytes being written. Equal → reuse the row. Unequal → refuse loudly, because
  // the alternative is one race silently resolving to another race's values.
  function putContent(table, value) {
    const id = contentId(value);
    const content = canonicalString(value);

    const existing = db.prepare(`SELECT content FROM ${table} WHERE id = ?`).get(id);
    if (existing) {
      if (existing.content !== content) {
        const err = new Error(
          `SHA-256 collision in ${table} for id ${id} — refusing to store, because reusing this row ` +
            "would silently give one race another race's values"
        );
        err.code = 'HASH_COLLISION';
        throw err;
      }
      return { id, stored: false };
    }

    db.prepare(`INSERT INTO ${table} (id, content) VALUES (?, ?)`).run(id, content);

    return { id, stored: true };
  }

  function required(record, field) {
    const v = record[field];
    if (v === undefined || v === null || v === '') {
      const err = new Error(`storeRace requires "${field}"`);
      err.code = 'INVALID_RACE';
      throw err;
    }
    return v;
  }

  /**
   * Store one race, with its roster and its tuned racer values.
   *
   * All three inserts happen in ONE transaction: a race row that referenced a roster row that was
   * never written would be a race that cannot be resolved, and that is the failure this whole
   * topic exists to prevent.
   *
   * @param {object} race
   * @returns {{id: string, rosterId: string, racerTypesId: string,
   *            stored: {race: boolean, roster: boolean, racerTypes: boolean}}}
   *          `stored` reports which rows were newly written; false means the identical content was
   *          already there and was reused, which is the ordinary case for a roster.
   */
  const storeRace = db.transaction((race) => {
    if (!isWellFormedTeam(race?.team)) {
      const err = new Error('storeRace requires a team');
      err.code = 'INVALID_TEAM';
      throw err;
    }
    if (!Array.isArray(race.names) || race.names.length === 0) {
      const err = new Error('storeRace requires a non-empty roster ("names")');
      err.code = 'INVALID_ROSTER';
      throw err;
    }
    // THE SAME NAME TWICE IN ONE RACE IS NOT ALLOWED (the owner's decision of 2026-10-04), with
    // names compared ignoring case and spaces (`shared/playerNames.mjs`). Every roster path in the
    // client refuses one before the race starts; this is the server's half, so a race that got past
    // them anyway — an old pending upload, a hand-made request — is refused rather than filed.
    const doubled = doubledNames(race.names);
    if (doubled.length > 0) {
      const err = new Error(doubledNamesMessage(doubled));
      err.code = 'INVALID_ROSTER';
      throw err;
    }
    if (!Array.isArray(race.results)) {
      const err = new Error('storeRace requires "results" as an array');
      err.code = 'INVALID_RESULTS';
      throw err;
    }
    if (!Array.isArray(race.winners)) {
      const err = new Error('storeRace requires "winners" as an array');
      err.code = 'INVALID_RESULTS';
      throw err;
    }
    // ★ EVERY SCALAR COLUMN GETS A SCALAR (AUDIT-1 A5M-11). An object, an array or a boolean cannot
    // be bound by SQLite, so it threw at the insert — a 500, which the route's contract calls
    // RETRYABLE, so the client re-sent a race that could never be stored, forever. Checked HERE,
    // before the first statement binds `clientRaceId`. Deliberately no stricter than "a string or a
    // finite number": a pending entry from an older client must still store exactly as it did.
    for (const field of SCALAR_FIELDS) {
      const v = race[field];
      if (v === undefined || v === null) continue; // presence is `required()`'s question, below
      if (typeof v !== 'string' && !(typeof v === 'number' && Number.isFinite(v))) {
        const err = new Error(`storeRace requires "${field}" as a string or a number`);
        err.code = 'INVALID_RACE';
        throw err;
      }
    }
    // The client stamps it with toISOString(); anything that is not a date would sort and filter
    // as text in the history (`finished_at` is compared as a string).
    if (race.finishedAt != null && !Number.isFinite(Date.parse(race.finishedAt))) {
      const err = new Error('storeRace requires "finishedAt" as a date');
      err.code = 'INVALID_RACE';
      throw err;
    }

    // THE ROSTER: the name list IN ORDER. Order is content, not presentation — a name is physics
    // (`stablePairBit` hashes it), so the same names in a different order are a different roster
    // and must hash differently. Nothing here sorts them.
    // No `size` column: the field size is the roster's length and that is its one home. A stored
    // count would be a second copy of a derived fact, which is the shape that drifts. The history
    // piece can add an indexed count when it has a query that needs one.
    // ★ THE SAME RACE ARRIVING TWICE IS STORED ONCE, and this is where that is decided. The check
    // is on the CLIENT'S id, not on the content hash, because the two answer different questions: a
    // hash asks "are these bytes identical", and a resend that was rebuilt from the same race can
    // differ in a field that does not matter (a re-serialised result list, a field added by a later
    // build) while still being the same race. Keyed on the id the result screen minted, a second
    // arrival is recognised whatever else moved, and it is ACCEPTED QUIETLY — the caller gets the
    // race that is already stored, not an error, because a retry succeeding is the normal case.
    //
    // ★ WITHIN THE TEAM (SERVER-DEFECTS-1). Another team's id is not this team's race: it is not
    // recognised, and the race is stored as usual. A race with no well-formed team matches nothing
    // and is refused below as INVALID_TEAM.
    const already = getRaceRowByClientId(race.clientRaceId, race.team);
    if (already) {
      return {
        id: already.id,
        shortKey: already.short_key,
        rosterId: already.roster_id,
        racerTypesId: already.racer_types_id,
        stored: { race: false, roster: false, racerTypes: false },
      };
    }

    const roster = putContent('rosters', { names: race.names });

    // THE TUNED RACER VALUES: the two halves of the world that carry per-racer tuning, and the
    // four-fifths of the identifier that repeat across races. `racerTypeId` is deliberately NOT in
    // here — it is a per-race CHOICE of which type to run, one short string, and folding it into
    // this row would split the shared blob every time the choice changed while the tuning did not.
    const racerTypes = putContent('racer_types', {
      racerTypeOverrides: race.racerTypeOverrides ?? {},
      effectiveRacerTypes: race.effectiveRacerTypes ?? {},
    });

    // RACE-SOURCE-1. Normalised at the boundary so nothing unrecognised can ever become 'race'.
    const { source, unrecognised } = normalizeRaceSource(race.raceSource);
    if (unrecognised) {
      // Loud, but NOT fatal: a race must not be refused over a metadata field it could not fix by
      // being sent again. The race is stored as a test race, which is the safe direction.
      console.warn(
        `[races] unrecognised raceSource ${JSON.stringify(race.raceSource)} — storing the race ` +
          'with no marker, which counts as a TEST race. See shared/raceSource.mjs.'
      );
    }

    // ★★ THE CONTENT ID COVERS HOW THE RACE WAS STARTED, because `race_source` is IN this object
    // and the id is taken over the whole of it (`contentId(row)` below). That is deliberate — Option
    // A, a technical decision of 2026-09-25, not the owner's:
    //
    //   `contentAddress.js` argues that a content id is a statement about a VALUE, not about a slot.
    //   A field kept BESIDE the row to spare the id would degrade that to "the id is most of the
    //   content", and would leave the next person adding a field with no rule to follow. It costs
    //   nothing measurable: no stored row changes (ids are stored, nothing recomputes them), the
    //   readable short key is drawn at random and is deliberately outside the hash, `roster_id` and
    //   `racer_types_id` are separate content ids over their own sub-objects, nothing in any fixture,
    //   doc or spec pins a race content id, and dedupe is unaffected because a retry carries the
    //   same marker.
    //
    // ★ SO: A LATER FIELD ABOUT THE RACE BELONGS IN HERE, not beside it. If it is worth storing on
    //   the race, it is part of what the race IS, and the id should say so.
    const row = {
      client_race_id: required(race, 'clientRaceId'),
      team: String(race.team).trim(),
      team_normalized: normalizeTeam(race.team),
      finished_at: required(race, 'finishedAt'),
      identifier_version: required(race, 'identifierVersion'),
      build_id: required(race, 'buildId'),
      geometry_id: required(race, 'geometryId'),
      racer_type_id: required(race, 'racerTypeId'),
      race_plan_seed: required(race, 'racePlanSeed'),
      race_action_stage: required(race, 'raceActionStage'),
      race_plan_enabled: race.racePlanEnabled ? 1 : 0,
      target_laps: race.targetLaps ?? null,
      target_duration_sec: race.targetDurationSec ?? null,
      world_schema_version: race.worldSchemaVersion ?? null,
      world_configs: canonicalString(race.worldConfigs ?? {}),
      roster_id: roster.id,
      racer_types_id: racerTypes.id,
      elapsed_sec: race.elapsedSec ?? null,
      results: canonicalString(race.results),
      winners: canonicalString(race.winners),
      // ★★ HOW THE RACE WAS STARTED — TAKEN FROM WHAT THE CLIENT SENT, never derived here. The
      // contrast is with `team` above, which the route stamps from the session because a team is a
      // PERMISSION and a client that could name one could file a race into somebody else's history.
      // This is not a permission: it is a fact only the device that started the race witnessed, so
      // it arrives the way the seed and the stage do. Deriving it would be the guess the marker
      // exists to remove.
      //
      // Absent and unrecognised both normalise to NULL, which reads as a test race. Of the two ways
      // to be wrong, calling a real race a test is recoverable; calling a test a real race silently
      // corrupts a standing. An unrecognised value is reported below rather than swallowed.
      race_source: source,
    };

    // The race is content-addressed too, over the row it is about to become. Two genuinely
    // different races always differ somewhere (the seed, the time, the outcome), so this never
    // merges two real races; what it makes idempotent is storing the SAME race twice, which a
    // retry or a double-submit would otherwise turn into two rows of one event.
    //
    // ★ THE SHORT KEY IS NOT IN `row` AND SO NOT IN THIS HASH, deliberately. It is drawn at random,
    // so folding it in would make the address of identical content different every time — which is
    // the dedupe above defeated by the very field added for reading a race aloud.
    const id = contentId(row);
    const existing = db.prepare('SELECT id, short_key FROM races WHERE id = ?').get(id);
    if (existing) {
      return {
        id,
        shortKey: existing.short_key,
        rosterId: roster.id,
        racerTypesId: racerTypes.id,
        stored: { race: false, roster: roster.stored, racerTypes: racerTypes.stored },
      };
    }

    // ★ UNIQUENESS IS CHECKED AT INSERT, NOT ASSUMED. A random key can collide; the UNIQUE column
    // is what turns that from a silent overwrite into a refused insert, and this loop is what turns
    // the refusal into another draw. At 31^6 the second attempt is already vanishingly unlikely, so
    // the loop is about being CORRECT rather than about being likely — an attempt cap is kept so a
    // genuinely broken random source fails loudly instead of spinning forever.
    const cols = ['id', 'short_key', ...Object.keys(row)];
    const insert = db.prepare(
      `INSERT INTO races (${cols.join(', ')}) VALUES (${cols.map(() => '?').join(', ')})`
    );

    let shortKey = null;
    for (let attempt = 0; attempt < SHORT_KEY_ATTEMPTS; attempt++) {
      const candidate = generateShortKey();
      try {
        insert.run(id, candidate, ...Object.values(row));
        shortKey = candidate;
        break;
      } catch (err) {
        // Only a short-key collision is retried. Any other constraint failure is a real fault and
        // must not be swallowed by a loop that looks like it is handling it.
        if (!String(err.message).includes('races.short_key')) throw err;
      }
    }
    if (shortKey === null) {
      const err = new Error(
        `could not find an unused short key in ${SHORT_KEY_ATTEMPTS} attempts — the random source ` +
          'or the key space is not what this store believes it is'
      );
      err.code = 'SHORT_KEY_EXHAUSTED';
      throw err;
    }

    return {
      id,
      shortKey,
      rosterId: roster.id,
      racerTypesId: racerTypes.id,
      stored: { race: true, roster: roster.stored, racerTypes: racerTypes.stored },
    };
  });

  /** Turn a stored row back into the race it describes, with both references RESOLVED. */
  function hydrate(row) {
    if (!row) return null;
    const roster = db.prepare('SELECT content FROM rosters WHERE id = ?').get(row.roster_id);
    const racerTypes = db
      .prepare('SELECT content FROM racer_types WHERE id = ?')
      .get(row.racer_types_id);
    const rosterContent = JSON.parse(roster.content);
    const racerTypesContent = JSON.parse(racerTypes.content);

    return {
      id: row.id,
      clientRaceId: row.client_race_id,
      shortKey: row.short_key,
      team: row.team,
      teamNormalized: row.team_normalized,
      finishedAt: row.finished_at,
      identifierVersion: row.identifier_version,
      buildId: row.build_id,
      geometryId: row.geometry_id,
      racerTypeId: row.racer_type_id,
      racePlanSeed: row.race_plan_seed,
      raceActionStage: row.race_action_stage,
      racePlanEnabled: row.race_plan_enabled === 1,
      targetLaps: row.target_laps ?? undefined,
      targetDurationSec: row.target_duration_sec ?? undefined,
      worldSchemaVersion: row.world_schema_version,
      worldConfigs: JSON.parse(row.world_configs),
      elapsedSec: row.elapsed_sec ?? undefined,
      results: JSON.parse(row.results),
      winners: JSON.parse(row.winners),
      // ★ `?? null` and NOT `?? undefined`: a reader must be able to see that this race has no
      // marker, because that is a fact about it (it predates RACE-SOURCE-1, so it is a test race).
      // Dropping the key would make "no marker" and "field not read" look the same.
      raceSource: row.race_source ?? null,

      rosterId: row.roster_id,
      racerTypesId: row.racer_types_id,
      names: rosterContent.names,
      fieldSize: rosterContent.names.length,
      racerTypeOverrides: racerTypesContent.racerTypeOverrides,
      effectiveRacerTypes: racerTypesContent.effectiveRacerTypes,
    };
  }

  /** One race by its id, references resolved. `null` when there is no such race. */
  function getRaceById(id) {
    return hydrate(db.prepare('SELECT * FROM races WHERE id = ?').get(id));
  }

  /**
   * One race by the CLIENT's id, WITHIN A TEAM — the retry check of `POST /api/races`.
   *
   * ★ THE TEAM IS A REQUIRED ARGUMENT, for the reason `getRaceByShortKey` gives: until
   * SERVER-DEFECTS-1 this looked across every team, so a retry carrying another team's id was
   * answered with THAT team's race id and short key. Another team's id now finds nothing.
   */
  function getRaceByClientId(clientRaceId, team) {
    return hydrate(getRaceRowByClientId(clientRaceId, team));
  }

  /** The stored row for a client id within a team, or undefined. One query for both callers. */
  function getRaceRowByClientId(clientRaceId, team) {
    if (!isWellFormedTeam(team)) return undefined;
    return db
      .prepare('SELECT * FROM races WHERE client_race_id = ? AND team_normalized = ?')
      .get(String(clientRaceId ?? ''), normalizeTeam(team));
  }

  /**
   * One race by its short key, WITHIN A TEAM.
   *
   * ★ THE TEAM IS A REQUIRED ARGUMENT, not an optional filter, and that is the whole security shape
   * of the key. A key is a name, not a permission (shortKey.js): looking one up without saying whose
   * history is being searched would turn every key into a capability, so this function cannot be
   * called in a way that forgets. A key from another team finds nothing here, which is the same
   * answer a key that was never issued gets — the caller cannot tell them apart, and must not.
   */
  function getRaceByShortKey(shortKey, team) {
    const key = normalizeShortKey(shortKey);
    if (key === null || !isWellFormedTeam(team)) return null;
    return hydrate(
      db
        .prepare('SELECT * FROM races WHERE short_key = ? AND team_normalized = ?')
        .get(key, normalizeTeam(team))
    );
  }

  /**
   * A team's races, newest first — at most `limit` of them (default 100) from `offset`; the
   * paginated caller is `listRacesPage`.
   *
   * Matched on the NORMALISED key, so a caller that types the team in a different case gets the
   * same races — the same rule TEAMS-1 established for deciding that two users are colleagues, and
   * read from the same module rather than re-implemented here.
   */
  function listRacesByTeam(team, { limit = 100, offset = 0 } = {}) {
    if (!isWellFormedTeam(team)) return [];
    const rows = db
      .prepare(
        'SELECT * FROM races WHERE team_normalized = ? ORDER BY finished_at DESC, id ASC LIMIT ? OFFSET ?'
      )
      .all(normalizeTeam(team), limit, offset);
    return rows.map(hydrate);
  }

  /**
   * Every race a team finished in a period — PERIOD-EVALUATION-1.
   *
   * The window is HALF-OPEN, `from <= finished_at < to`, in ISO-8601 instants the caller chose, so
   * two adjacent periods never count a race twice and the server assumes no time zone: the client
   * turns the user's local dates into instants. Oldest first. It reads the `races_by_team` index,
   * whose shape (one team, ordered by finish) is exactly this query's.
   *
   * ★ NOT PAGINATED, unlike `listRacesPage`, because an evaluation needs every race of its period.
   * The bound is the period the user chose; a period long enough to make that expensive is a
   * question for the owner, recorded in the report rather than guessed at here.
   *
   * ★ STREAMED, ONE ROW AT A TIME, AND ONLY THE TWO FIELDS THE EVALUATION READS (BOUNDED-EVAL-1,
   * 2026-10-07). This used to `.all()` the period and `hydrate` every race — roster, world
   * configuration and all — so one evaluation held the whole period at once: 37.8 MiB for 5,071
   * races, and the server's memory high-water mark grew ~30 MiB per 1,000 stored races
   * (reports/release/SOAK-1.md). `evaluatePeriod` reads `raceSource` and `results` and nothing else,
   * in this order, so a generator over `.iterate()` gives it the same races and holds one. The
   * statement is closed when the consumer stops early: `for…of` calls `return()`, which ends the
   * inner iteration too.
   */
  function* raceResultsInPeriod(team, from, to) {
    if (!isWellFormedTeam(team)) return;
    const rows = db
      .prepare(
        // WEBSITE-CONTRACT-2: a test-round race counts in no evaluation (the kit's K139 "counts nowhere").
        'SELECT race_source, results FROM races WHERE team_normalized = ? AND finished_at >= ? AND finished_at < ? ' +
          'AND id NOT IN (SELECT race_id FROM race_test_rounds) ORDER BY finished_at ASC, id ASC'
      )
      .iterate(normalizeTeam(team), from, to);
    for (const row of rows) {
      yield { raceSource: row.race_source ?? null, results: JSON.parse(row.results) };
    }
  }

  /**
   * One PAGE of a team's races, newest first, with whether there is another.
   *
   * ★ PAGINATED FROM THE FIRST VERSION, on purpose, with three rows in the table. A list that is
   * built unpaginated is built against an assumption that stops being true quietly: the screen
   * keeps working, then one evening it is fetching a season. `hasMore` is answered by asking for
   * ONE ROW MORE than the page and seeing whether it came back — no COUNT(*) over the whole team,
   * which is a second query whose cost grows with exactly the thing paging exists to bound.
   */
  function listRacesPage(team, { limit = 20, offset = 0 } = {}) {
    // Whole numbers: SQLite refuses a fractional LIMIT or OFFSET ("datatype mismatch"), so
    // `?limit=1.5` used to answer 500 (found 2026-10-19 checking the bounds for A7-03 piece 4; the
    // same on better-sqlite3 12 and Express 4 — not from either upgrade).
    const size = Math.max(1, Math.min(100, Math.trunc(Number(limit)) || 20));
    const from = Math.max(0, Math.trunc(Number(offset)) || 0);
    const rows = listRacesByTeam(team, { limit: size + 1, offset: from });
    return { races: rows.slice(0, size), hasMore: rows.length > size, offset: from, limit: size };
  }

  /**
   * The raw stored content of a racer-type row — the bytes that were hashed, which is what lets a
   * test assert an old race's values byte for byte rather than by deep equality.
   *
   * There is no `getRoster` twin: `hydrate` already returns `names` on every race, so a second way
   * to read a roster would be a second path to one fact. One is added when something needs it.
   */
  function getRacerTypes(id) {
    const row = db.prepare('SELECT content FROM racer_types WHERE id = ?').get(id);
    return row ? { id, ...JSON.parse(row.content) } : null;
  }

  /**
   * WEBSITE-EMBED-1 piece 6: record which racers of a stored race were which website members.
   * INSERT OR IGNORE, so a resend of the same race writes nothing twice. The race row is not read
   * or touched; the caller has validated the list (routes/races.js).
   *
   * @param {string} raceId
   * @param {{index: number, websiteUserId: string}[]} racers
   */
  const recordWebsiteRacers = db.transaction((raceId, racers) => {
    const insert = db.prepare(
      'INSERT OR IGNORE INTO race_website_racers (race_id, racer_index, website_user_id) VALUES (?, ?, ?)'
    );
    for (const r of racers) insert.run(raceId, r.index, r.websiteUserId);
  });

  /**
   * WEBSITE-EMBED-1 piece 6: the website racers of this team's races, found by the client's own
   * race ids (the one id a race carries both on the device and on the server).
   *
   * @returns {{clientRaceId: string, index: number, websiteUserId: string}[]}
   */
  function websiteRacersOf(team, clientRaceIds) {
    if (clientRaceIds.length === 0) return [];
    return db
      .prepare(
        'SELECT r.client_race_id AS clientRaceId, m.racer_index AS "index", ' +
          'm.website_user_id AS websiteUserId FROM race_website_racers m ' +
          'JOIN races r ON r.id = m.race_id WHERE r.team_normalized = ? AND r.client_race_id IN ' +
          `(${clientRaceIds.map(() => '?').join(', ')})`
      )
      .all(normalizeTeam(team), ...clientRaceIds);
  }

  /**
   * WEBSITE-CONTRACT-2 piece 3: mark a stored race as started from a test registration. INSERT OR
   * IGNORE, so a resend changes nothing; the race row is not read or touched. The caller has checked
   * the registration is a test round of the race's team (routes/races.js).
   */
  function markTestRoundRace(raceId, registrationId) {
    db.prepare(
      'INSERT OR IGNORE INTO race_test_rounds (race_id, registration_id) VALUES (?, ?)'
    ).run(String(raceId), String(registrationId));
  }

  /**
   * The ids of this team's TEST-ROUND races — those started from one registration, or all of them.
   *
   * @param {string} team
   * @param {{ registrationId?: string }} [which]
   * @returns {string[]}
   */
  function testRoundRaceIds(team, { registrationId } = {}) {
    if (!isWellFormedTeam(team)) return [];
    const one = registrationId !== undefined;
    return db
      .prepare(
        'SELECT t.race_id AS id FROM race_test_rounds t JOIN races r ON r.id = t.race_id ' +
          `WHERE r.team_normalized = ?${one ? ' AND t.registration_id = ?' : ''}`
      )
      .all(...(one ? [normalizeTeam(team), String(registrationId)] : [normalizeTeam(team)]))
      .map((row) => row.id);
  }

  /**
   * ★ THE ONLY DELETE OF A RACE (the owner's decision of 2026-12-07: only test runs may be deleted).
   * Deletes each named race of this team that is MARKED TEST, its website-racer rows and its mark.
   * A race that is not marked — a real race, another team's, or an id that names nothing — is
   * REFUSED: every statement requires the race's row in `race_test_rounds` and the team, so a forged
   * id reaches nothing. One transaction.
   *
   * @param {string} team
   * @param {string[]} raceIds
   * @returns {{ deleted: string[], refused: string[] }}
   */
  const deleteTestRoundRaces = db.transaction((team, raceIds) => {
    const deleted = [];
    const refused = [];
    if (!isWellFormedTeam(team)) return { deleted, refused: [...raceIds] };
    const teamKey = normalizeTeam(team);
    const isTest = db.prepare(
      'SELECT 1 FROM race_test_rounds t JOIN races r ON r.id = t.race_id ' +
        'WHERE t.race_id = ? AND r.team_normalized = ?'
    );
    const dropRacers = db.prepare(
      'DELETE FROM race_website_racers WHERE race_id = ? ' +
        'AND race_id IN (SELECT race_id FROM race_test_rounds)'
    );
    const dropRace = db.prepare(
      'DELETE FROM races WHERE id = ? AND team_normalized = ? ' +
        'AND id IN (SELECT race_id FROM race_test_rounds)'
    );
    const dropMark = db.prepare('DELETE FROM race_test_rounds WHERE race_id = ?');
    for (const raw of raceIds) {
      const id = String(raw);
      if (!isTest.get(id, teamKey)) {
        refused.push(id);
        continue;
      }
      dropRacers.run(id);
      if (dropRace.run(id, teamKey).changes === 1) {
        dropMark.run(id);
        deleted.push(id);
      } else {
        refused.push(id);
      }
    }
    return { deleted, refused };
  });

  function counts() {
    return {
      races: db.prepare('SELECT COUNT(*) AS n FROM races').get().n,
      rosters: db.prepare('SELECT COUNT(*) AS n FROM rosters').get().n,
      racerTypes: db.prepare('SELECT COUNT(*) AS n FROM racer_types').get().n,
    };
  }

  return {
    storeRace,
    getRaceById,
    getRaceByClientId,
    getRaceByShortKey,
    listRacesByTeam,
    listRacesPage,
    raceResultsInPeriod,
    getRacerTypes,
    recordWebsiteRacers,
    websiteRacersOf,
    markTestRoundRace,
    testRoundRaceIds,
    deleteTestRoundRaces,
    counts,
    close: () => db.close(),
    /** @internal for tests that need to prove the database itself refuses an update. */
    _db: db,
  };
}
