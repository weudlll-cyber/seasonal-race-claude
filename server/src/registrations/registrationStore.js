// ============================================================
// File:        registrationStore.js
// Path:        server/src/registrations/registrationStore.js
// Project:     RaceArena — REGISTRATION-1
// Created:     2026-10-21
// Description: The database player registrations live in. A director opens a registration for a
//              track with a fixed number of places and a deadline; players add their own names
//              until the deadline (the owner's decisions of 2026-10-20). Written and read by
//              routes/registrations.js (the director) and by the public link and the integration
//              seam for a signed-in players' site (REGISTRATION-1 piece 2).
//
// ── ITS OWN FILE: `DATA_ROOT/registrations.sqlite` ─────────────────────────────────────────────
// Not a table in `races.sqlite`, for the reason `raceStore.js` keeps sessions out of its file: the
// lifetimes disagree. Stored races are immutable by trigger and kept forever (a test-round race is the
// one exception, WEBSITE-CONTRACT-2); a registration is
// edited (closed, extended, names removed) and deleted when the director is done with it. Putting
// mutable rows beside the immutability triggers would make "every table in this file refuses
// UPDATE" untrue. There is no `RA_*` override for the path: tests isolate it through `RA_DATA_DIR`
// (test/env-setup.js) or by passing a path, so the file is always under the data root and the
// backup (scripts/backup.mjs, `SQLITE_FILES`) cannot miss it.
//
// ── THE SERVER'S CLOCK DECIDES, AND NOTHING ELSE ───────────────────────────────────────────────
// A registration is CLOSED when it was closed early or when now >= its deadline. That is computed
// from the clock on every read and on every attempt to register; nothing has to run AT the deadline
// (no timer, no job), so a registration that expires while the server is down or the director's
// page is closed is closed the moment anybody asks, and a restart changes nothing.
//
// ── NO MORE PLAYERS THAN PLACES, AS A PROPERTY OF ONE TRANSACTION ──────────────────────────────
// `addEntry` counts and inserts inside one IMMEDIATE transaction. better-sqlite3 runs synchronously,
// so two requests cannot interleave between the count and the insert in this process, and taking
// the write lock first makes the same true against another connection to the file (measured by
// registrationStore.test.js with worker threads). The
// UNIQUE constraints on (registration, name key) and (registration, external id) make a doubled
// name or a doubled external id a property of the table too, not only of the check before it.
//
// ── "RACED": ONE COLUMN, ADDED WHEN THE FILE OPENS (follow-up 2, 2026-10-22) ──────────────────
// `raced_at_ms` is when a race was first started with the registration's players (the owner's
// decision of 2026-10-22: the card shows it). A database made before it has no such column, and
// `CREATE TABLE IF NOT EXISTS` never alters an existing table — so `addRacedColumn` adds it every
// time the store opens, if it is missing. That covers a live install, a restored older backup and a
// development data folder alike, with no step in `scripts/migrate.mjs` that each of them would have
// to have run first. It is the check-then-alter `races/migrateRaceSource.js` uses; nothing is
// back-filled (an older registration has not raced, as far as anyone recorded).
//
// ── WEBSITE-EMBED-1 piece 4: WHO MAY JOIN, AND ENTRIES FROM WEBSITE MEMBERS ────────────────────
// `website_access` ('members' | 'anyone') is added the same way, check-then-alter, nullable. It is
// set only for a registration opened in website mode; NULL — every registration opened before, or
// in standalone — means the link works as it always did (anyone may type a name). A member joins as
// source 'website' with their website id as the external id (OWNER-6), so the existing UNIQUE
// (registration_id, external_id) makes it one entry per account.
//
// ── WEBSITE-EXTRAS-1 piece 7a: "SHOW ON THE WEBSITE" (OWNER-4) ─────────────────────────────────
// `show_on_website` (1 | 0) is added the same way, check-then-alter, nullable; the three columns now
// share one helper (`addColumnIfMissing`). It is set only for a registration opened in website mode
// (1 unless the director unticked it — on by default since the owner's decision of 2026-11-13; the
// route supplies that default, routes/registrations.js);
// NULL elsewhere. `openRoundsForWebsite` reads the marked ones that are open now, for the website's
// open-rounds contract (website/openRounds.js) — never a name, an entry or the internal id.
//
// ── WEBSITE-CONTRACT-2 piece 3: TEST ROUNDS (the website's GAME-INTEGRATION.md §4, K139) ───────
// `test_round` (1 | 0) is added the same way, check-then-alter, but NOT NULL DEFAULT 0, so every
// existing registration reads as a real one. It is set at creation (website mode, a host or an
// admin's choice) and NEVER updated: no statement in this file writes it after the INSERT. A test
// registration is never listed by `openRoundsForWebsite`, and its code is unknown to everyone but a
// tester, a host or an admin (routes/join.js). Deleting test rounds is the ONE delete here that is
// not the director's: `removeTestRounds` — every statement carries `test_round = 1`, so a real
// registration cannot be reached by it (the owner's decision of 2026-12-07).
// ============================================================

import Database from 'better-sqlite3';
import { join } from 'path';
import { randomBytes, randomUUID } from 'crypto';
import { DATA_ROOT } from '../dataPaths.js';
import { normalizeTeam, isWellFormedTeam } from '../auth/teams.js';
// The player-name rules the Players tab and the player-groups route already use — one home each.
import { isNameLengthValid, nameTooLongMessage } from '../../../shared/nameLimits.mjs';
import { playerNameKey } from '../../../shared/playerNames.mjs';

/** The file, exported so the website identity store opens the SAME one (website/identityStore.js). */
export const REGISTRATIONS_DB_PATH = join(DATA_ROOT, 'registrations.sqlite');

const MINUTE_MS = 60 * 1000;
const DAY_MS = 24 * 60 * MINUTE_MS;

/** The shortest window a registration may have: one minute (the owner's decision of 2026-10-20). */
export const MIN_WINDOW_MS = MINUTE_MS;
/** The latest a deadline may be, counted from creation, also after an extension: 30 days. */
export const MAX_WINDOW_MS = 30 * DAY_MS;
/**
 * The most places a registration may have. The client sends the track's own limit, computed the way
 * the Players tab computes it (client/src/screens/SetupScreen/fieldCap.js `fieldCapFor`); the server
 * cannot read the operator's race defaults, so it bounds the number by the widest value the Dev
 * Screen lets either limit take (RaceDefaults.jsx accepts 1..100).
 */
export const CAPACITY_MAX = 100;
/** The longest event name, the same bound a player group's name has (routes/playerGroups.js). */
export const EVENT_NAME_MAX = 100;

/**
 * The ways a name arrives: through the public link, from an integrated site, or from a member of the
 * Seasonal Entertainment website signed in through it (WEBSITE-EMBED-1 piece 4).
 */
export const ENTRY_SOURCES = ['public', 'integration', 'website'];

/** Who may join a registration opened in website mode (piece 4); NULL elsewhere. */
export const WEBSITE_ACCESS = ['members', 'anyone'];

const SCHEMA = `
CREATE TABLE IF NOT EXISTS registrations (
  id               TEXT PRIMARY KEY,
  -- The public code in the join link: 128 random bits, base64url. UNIQUE so a collision is refused
  -- by the table rather than silently sharing a link.
  code             TEXT NOT NULL UNIQUE,
  -- Who may see it: the director's team, both spellings, as a stored race carries them.
  team             TEXT NOT NULL,
  team_normalized  TEXT NOT NULL,
  created_by       TEXT NOT NULL,
  track_id         TEXT NOT NULL,
  -- The track's name as it was at creation, so the public page can name the track without reading
  -- the track records.
  track_name       TEXT NOT NULL,
  capacity         INTEGER NOT NULL,
  event_name       TEXT,
  created_at_ms    INTEGER NOT NULL,
  opens_at_ms      INTEGER NOT NULL,
  closes_at_ms     INTEGER NOT NULL,
  -- Set when the director closed it before the deadline; NULL otherwise.
  closed_early_ms  INTEGER
);

CREATE INDEX IF NOT EXISTS registrations_by_team ON registrations(team_normalized, created_at_ms DESC);

CREATE TABLE IF NOT EXISTS registration_entries (
  id               TEXT PRIMARY KEY,
  registration_id  TEXT NOT NULL REFERENCES registrations(id) ON DELETE CASCADE,
  -- The name exactly as accepted (trimmed), and its comparison key (shared/playerNames.mjs).
  name             TEXT NOT NULL,
  name_key         TEXT NOT NULL,
  source           TEXT NOT NULL,
  external_id      TEXT,
  created_at_ms    INTEGER NOT NULL,
  UNIQUE (registration_id, name_key),
  UNIQUE (registration_id, external_id)
);

CREATE INDEX IF NOT EXISTS entries_by_registration ON registration_entries(registration_id, created_at_ms);
`;

/** A refusal with a code the routes turn into a status; the message is fit for a person. */
function refusal(code, message) {
  const err = new Error(message);
  err.code = code;
  return err;
}

const iso = (ms) => (ms == null ? null : new Date(ms).toISOString());

/** The column "Raced" is stored in; see the header. */
const RACED_COLUMN = 'raced_at_ms';

/** The column "who may join" is stored in (piece 4); see the header. */
const ACCESS_COLUMN = 'website_access';

/** The column "Show on the website" is stored in (piece 7a); see the header. */
const SHOW_COLUMN = 'show_on_website';

/**
 * Add a nullable column to a registrations table that predates it; a table that has it is left
 * alone. `CREATE TABLE IF NOT EXISTS` never alters an existing table, so every column added after
 * the first release comes through here when the store opens (see the header).
 *
 * @returns {boolean} true when the column was added
 */
function addColumnIfMissing(db, column, type) {
  const has = db
    .prepare('PRAGMA table_info(registrations)')
    .all()
    .some((c) => c.name === column);
  if (has) return false;
  db.exec(`ALTER TABLE registrations ADD COLUMN ${column} ${type}`);
  return true;
}

/** The column a test round's mark is stored in (WEBSITE-CONTRACT-2 piece 3); see the header. */
const TEST_COLUMN = 'test_round';

/**
 * Add `test_round` to a table that predates it. NOT NULL DEFAULT 0: every existing registration is
 * a real one, and SQLite fills the default into existing rows when the column is added.
 *
 * @param {import('better-sqlite3').Database} db
 * @returns {boolean} true when the column was added
 */
export function addTestRoundColumn(db) {
  return addColumnIfMissing(db, TEST_COLUMN, 'INTEGER NOT NULL DEFAULT 0');
}

/**
 * Add `website_access` to a table that predates it. Nullable, no default: NULL is "opened outside
 * website mode" — the link works as it always did.
 *
 * @param {import('better-sqlite3').Database} db
 * @returns {boolean} true when the column was added
 */
export function addWebsiteAccessColumn(db) {
  return addColumnIfMissing(db, ACCESS_COLUMN, 'TEXT');
}

/**
 * Add `show_on_website` to a table that predates it (piece 7a). Nullable, no default: NULL is
 * "opened outside website mode", which no website list ever shows.
 *
 * @param {import('better-sqlite3').Database} db
 * @returns {boolean} true when the column was added
 */
export function addShowOnWebsiteColumn(db) {
  return addColumnIfMissing(db, SHOW_COLUMN, 'INTEGER');
}

/**
 * Add `raced_at_ms` to a table that predates it. Nullable, no default: NULL is "not raced", which
 * every existing registration is. Exported for the test that opens a database made without it.
 *
 * @param {import('better-sqlite3').Database} db
 * @returns {boolean} true when the column was added
 */
export function addRacedColumn(db) {
  return addColumnIfMissing(db, RACED_COLUMN, 'INTEGER');
}

/** The most rounds the website reads from one answer (its docs/OPEN-ROUNDS.md:35). */
export const OPEN_ROUNDS_MAX = 20;

/** A new public code: 16 random bytes, URL-safe, 22 characters. */
export function newRegistrationCode() {
  return randomBytes(16).toString('base64url');
}

/**
 * Open (creating if needed) the registration database.
 *
 * @param {string} [filePath] defaults to DATA_ROOT/registrations.sqlite
 * @param {{ now?: () => number }} [opts] the clock, in ms; tests pass their own
 */
export function createRegistrationStore(
  filePath = REGISTRATIONS_DB_PATH,
  { now = () => Date.now() } = {}
) {
  const db = new Database(filePath);
  // Asked for per connection: it is what makes deleting a registration delete its entries.
  db.pragma('foreign_keys = ON');
  db.exec(SCHEMA);
  addRacedColumn(db);
  addWebsiteAccessColumn(db);
  addShowOnWebsiteColumn(db);
  addTestRoundColumn(db);

  const isClosed = (row, at) => row.closed_early_ms != null || at >= row.closes_at_ms;

  const entriesOf = (id) =>
    db
      .prepare(
        'SELECT id, name, source, external_id, created_at_ms FROM registration_entries ' +
          'WHERE registration_id = ? ORDER BY created_at_ms, rowid'
      )
      .all(id);

  const countOf = (id) =>
    db.prepare('SELECT COUNT(*) AS n FROM registration_entries WHERE registration_id = ?').get(id)
      .n;

  /** The director's view of one row; `entries` only when asked for. */
  function toDirectorView(row, { withEntries = false } = {}) {
    const at = now();
    const taken = countOf(row.id);
    const view = {
      id: row.id,
      code: row.code,
      team: row.team,
      createdBy: row.created_by,
      trackId: row.track_id,
      trackName: row.track_name,
      capacity: row.capacity,
      eventName: row.event_name,
      createdAt: iso(row.created_at_ms),
      opensAt: iso(row.opens_at_ms),
      closesAt: iso(row.closes_at_ms),
      closedEarlyAt: iso(row.closed_early_ms),
      racedAt: iso(row.raced_at_ms),
      ...(row.website_access ? { websiteAccess: row.website_access } : {}),
      ...(row[SHOW_COLUMN] != null ? { showOnWebsite: row[SHOW_COLUMN] === 1 } : {}),
      // Present only on a test round, so a real registration's view is the view it always was.
      ...(row[TEST_COLUMN] === 1 ? { testRound: true } : {}),
      state: isClosed(row, at) ? 'closed' : 'open',
      taken,
      placesLeft: Math.max(0, row.capacity - taken),
    };
    if (withEntries) {
      view.entries = entriesOf(row.id).map((e) => ({
        id: e.id,
        name: e.name,
        source: e.source,
        ...(e.external_id != null ? { externalId: e.external_id } : {}),
        createdAt: iso(e.created_at_ms),
      }));
    }
    return view;
  }

  /**
   * The public view: what a person holding the link may know. NEVER another player's name, the
   * director, the team or the internal id — the routes return this object and nothing else.
   */
  function toPublicView(row) {
    const taken = countOf(row.id);
    return {
      eventName: row.event_name,
      trackName: row.track_name,
      capacity: row.capacity,
      placesLeft: Math.max(0, row.capacity - taken),
      state: isClosed(row, now()) ? 'closed' : 'open',
      closesAt: iso(row.closes_at_ms),
      ...(row.website_access ? { websiteAccess: row.website_access } : {}),
      // Only a tester, a host or an admin ever receives a test round's view (routes/join.js).
      ...(row[TEST_COLUMN] === 1 ? { testRound: true } : {}),
    };
  }

  const rowById = (id, team) => {
    if (typeof id !== 'string' || !isWellFormedTeam(team)) return undefined;
    return db
      .prepare('SELECT * FROM registrations WHERE id = ? AND team_normalized = ?')
      .get(id, normalizeTeam(team));
  };

  const rowByCode = (code) =>
    typeof code === 'string'
      ? db.prepare('SELECT * FROM registrations WHERE code = ?').get(code)
      : undefined;

  /** Refuses a deadline outside [now + 1 minute, created + 30 days]; returns it in ms. */
  function checkDeadline(closesAt, createdAtMs, at) {
    const ms = typeof closesAt === 'string' ? Date.parse(closesAt) : NaN;
    if (Number.isNaN(ms)) {
      throw refusal('INVALID_REGISTRATION', 'closesAt must be a date and time.');
    }
    if (ms - at < MIN_WINDOW_MS) {
      throw refusal(
        'INVALID_REGISTRATION',
        'The registration must stay open for at least 1 minute from now.'
      );
    }
    if (ms - createdAtMs > MAX_WINDOW_MS) {
      throw refusal(
        'INVALID_REGISTRATION',
        'A registration can stay open for at most 30 days from when it was opened.'
      );
    }
    return ms;
  }

  /**
   * Open a registration. It opens at once and closes at `closesAt`.
   *
   * @param {{ team: string, createdBy: string, trackId: string, trackName: string,
   *           capacity: number, eventName?: string|null, closesAt: string,
   *           websiteAccess?: 'members'|'anyone'|null, showOnWebsite?: boolean|null,
   *           testRound?: boolean }} input
   *        `websiteAccess` and `showOnWebsite` only in website mode (null elsewhere); `testRound`
   *        only from a host or an admin in website mode (the route decides), false otherwise
   */
  function create({
    team,
    createdBy,
    trackId,
    trackName,
    capacity,
    eventName,
    closesAt,
    websiteAccess = null,
    showOnWebsite = null,
    testRound = false,
  }) {
    if (!isWellFormedTeam(team)) {
      throw refusal('INVALID_TEAM', 'A registration needs the team of the user who opens it.');
    }
    if (!Number.isInteger(capacity) || capacity < 1 || capacity > CAPACITY_MAX) {
      throw refusal(
        'INVALID_REGISTRATION',
        `capacity must be a whole number from 1 to ${CAPACITY_MAX}.`
      );
    }
    const at = now();
    const closesAtMs = checkDeadline(closesAt, at, at);
    const id = randomUUID();
    const name = typeof eventName === 'string' && eventName.trim() ? eventName.trim() : null;
    if (websiteAccess !== null && !WEBSITE_ACCESS.includes(websiteAccess)) {
      throw refusal('INVALID_REGISTRATION', 'websiteAccess must be "members" or "anyone".');
    }
    if (showOnWebsite !== null && typeof showOnWebsite !== 'boolean') {
      throw refusal('INVALID_REGISTRATION', 'showOnWebsite must be true or false.');
    }
    if (typeof testRound !== 'boolean') {
      throw refusal('INVALID_REGISTRATION', 'testRound must be true or false.');
    }
    // ★ The ONLY write of the test mark: this INSERT. Nothing below ever updates it.
    db.prepare(
      `INSERT INTO registrations (id, code, team, team_normalized, created_by, track_id, track_name,
         capacity, event_name, created_at_ms, opens_at_ms, closes_at_ms, closed_early_ms,
         website_access, ${SHOW_COLUMN}, ${TEST_COLUMN})
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NULL, ?, ?, ?)`
    ).run(
      id,
      newRegistrationCode(),
      team,
      normalizeTeam(team),
      String(createdBy ?? ''),
      trackId,
      trackName,
      capacity,
      name,
      at,
      at,
      closesAtMs,
      websiteAccess,
      showOnWebsite === null ? null : Number(showOnWebsite),
      Number(testRound)
    );
    return toDirectorView(rowById(id, team), { withEntries: true });
  }

  /** The team's registrations, newest first, without their entries. At most `limit` (50). */
  function list(team, { limit = 50 } = {}) {
    if (!isWellFormedTeam(team)) return [];
    return db
      .prepare(
        'SELECT * FROM registrations WHERE team_normalized = ? ORDER BY created_at_ms DESC LIMIT ?'
      )
      .all(normalizeTeam(team), limit)
      .map((row) => toDirectorView(row));
  }

  /** One registration of this team, with its entries; null for an unknown id or another team's. */
  function get(id, team) {
    const row = rowById(id, team);
    return row ? toDirectorView(row, { withEntries: true }) : null;
  }

  /** Close it now. Closing a closed registration changes nothing and is not an error. */
  function close(id, team) {
    const row = rowById(id, team);
    if (!row) return null;
    if (!isClosed(row, now())) {
      db.prepare('UPDATE registrations SET closed_early_ms = ? WHERE id = ?').run(now(), id);
    }
    return get(id, team);
  }

  /**
   * Move the deadline later. Only while it is open: a closed registration stays closed (decided by
   * rule, REGISTRATION-1 morning sheet). The new deadline must be later than the current one and at
   * most 30 days from creation.
   */
  function extend(id, team, closesAt) {
    const row = rowById(id, team);
    if (!row) return null;
    const at = now();
    if (isClosed(row, at)) {
      throw refusal('CLOSED', 'This registration is closed and cannot be extended.');
    }
    const ms = checkDeadline(closesAt, row.created_at_ms, at);
    if (ms <= row.closes_at_ms) {
      throw refusal('INVALID_REGISTRATION', 'The new deadline must be later than the current one.');
    }
    db.prepare('UPDATE registrations SET closes_at_ms = ? WHERE id = ?').run(ms, id);
    return get(id, team);
  }

  /**
   * A race was started with its players: record when, ONCE. The first time is kept — a later
   * call changes nothing and is not an error. Open or closed alike (the Setup screen decides when
   * a race starts, not the registration's state). Null for an id that is not this team's.
   */
  function markRaced(id, team) {
    const row = rowById(id, team);
    if (!row) return null;
    // `IS NULL` in the statement itself, so "keep the first" holds even against another connection.
    db.prepare(
      `UPDATE registrations SET ${RACED_COLUMN} = ? WHERE id = ? AND ${RACED_COLUMN} IS NULL`
    ).run(now(), id);
    return get(id, team);
  }

  /**
   * Turn "Show on the website" on or off (piece 7a). Only while the registration is open — a
   * closed one is never listed anyway — and only for one opened in website mode (the setting does
   * not exist elsewhere). Null for an id that is not this team's.
   */
  function setShowOnWebsite(id, team, show) {
    const row = rowById(id, team);
    if (!row) return null;
    if (typeof show !== 'boolean') {
      throw refusal('INVALID_REGISTRATION', 'show must be true or false.');
    }
    if (row[SHOW_COLUMN] == null) {
      throw refusal('INVALID_REGISTRATION', 'This registration was not opened in website mode.');
    }
    if (isClosed(row, now())) {
      throw refusal('CLOSED', 'This registration is closed.');
    }
    db.prepare(`UPDATE registrations SET ${SHOW_COLUMN} = ? WHERE id = ?`).run(Number(show), id);
    return get(id, team);
  }

  /**
   * The registrations the website lists (piece 7a; the website's docs/OPEN-ROUNDS.md): open now —
   * not closed early, deadline still ahead — and marked "Show on the website"; soonest deadline
   * first, at most OPEN_ROUNDS_MAX. Every team's: a website install has one. Only what the
   * contract carries comes out — the public code (already in the join link), the event and track
   * names, the counts and the deadline; never a name, an entry, the team or the internal id.
   */
  function openRoundsForWebsite() {
    const at = now();
    return db
      .prepare(
        `SELECT * FROM registrations
          WHERE ${SHOW_COLUMN} = 1 AND ${TEST_COLUMN} = 0
            AND closed_early_ms IS NULL AND closes_at_ms > ?
          ORDER BY closes_at_ms, created_at_ms LIMIT ?`
      )
      .all(at, OPEN_ROUNDS_MAX)
      .map((row) => ({
        code: row.code,
        eventName: row.event_name,
        trackName: row.track_name,
        taken: countOf(row.id),
        capacity: row.capacity,
        closesAt: iso(row.closes_at_ms),
      }));
  }

  /** Remove one name. Returns the registration, or null when either id is not this team's. */
  function removeEntry(id, team, entryId) {
    const row = rowById(id, team);
    if (!row) return null;
    const res = db
      .prepare('DELETE FROM registration_entries WHERE id = ? AND registration_id = ?')
      .run(String(entryId ?? ''), id);
    return res.changes === 0 ? null : get(id, team);
  }

  /**
   * WEBSITE-EMBED-1 piece 3b: a website member was deleted — remove their entries (source 'website',
   * keyed by their website id, OWNER-6) from every registration that is still OPEN, at once. Closed
   * registrations keep their list: a race may already have been run with it, and past races are
   * masked at display time instead. Safe to apply twice: the second time finds nothing.
   *
   * @param {string} websiteUserId
   * @returns {number} how many entries were removed
   */
  function removeOpenWebsiteEntries(websiteUserId) {
    const at = now();
    return db
      .prepare(
        `DELETE FROM registration_entries WHERE source = 'website' AND external_id = ?
           AND registration_id IN (SELECT id FROM registrations
                                   WHERE closed_early_ms IS NULL AND closes_at_ms > ?)`
      )
      .run(String(websiteUserId), at).changes;
  }

  /**
   * WEBSITE-CONTRACT-2 (the owner's decision of 2026-12-07): delete TEST registrations of this team
   * — the one given by `id`, or all of them when `id` is omitted — with every name in them. ★ Both
   * statements carry `test_round = 1` and the team: a real registration, or another team's, cannot
   * be reached whatever id is passed. One transaction, so the ids returned are exactly the rows
   * deleted (the caller deletes the races started from them, routes/testRounds.js).
   *
   * @param {string} team
   * @param {{ id?: string }} [which]
   * @returns {string[]} the ids of the deleted test registrations ([] when none matched)
   */
  const removeTestRounds = db.transaction((team, { id } = {}) => {
    if (!isWellFormedTeam(team)) return [];
    const one = id !== undefined;
    if (one && typeof id !== 'string') return [];
    const where = `team_normalized = ? AND ${TEST_COLUMN} = 1${one ? ' AND id = ?' : ''}`;
    const args = one ? [normalizeTeam(team), id] : [normalizeTeam(team)];
    const ids = db
      .prepare(`SELECT id FROM registrations WHERE ${where}`)
      .all(...args)
      .map((r) => r.id);
    db.prepare(`DELETE FROM registrations WHERE ${where}`).run(...args);
    return ids;
  });

  /** True when the registration behind `code` is a test round; null when there is none. */
  function testRoundOf(code) {
    const row = rowByCode(code);
    return row ? row[TEST_COLUMN] === 1 : null;
  }

  /**
   * Delete the registration and every name in it. True when something was deleted.
   *
   * `keepRaced` (the owner's decision D8 of 2026-12-07, website mode): a REAL registration a race
   * was started from is never deleted — refused with `RACED`. A test round is not held by it (it
   * keeps its own delete). The rule is in the DELETE statement itself, so a race marked between a
   * check and the delete cannot slip through; the read after it only names the refusal.
   */
  function remove(id, team, { keepRaced = false } = {}) {
    const row = rowById(id, team);
    if (!row) return false;
    const guard = keepRaced ? ` AND (${TEST_COLUMN} = 1 OR ${RACED_COLUMN} IS NULL)` : '';
    const { changes } = db
      .prepare(`DELETE FROM registrations WHERE id = ? AND team = ?${guard}`)
      .run(id, team);
    if (changes === 0) {
      if (!rowById(id, team)) return false;
      throw refusal(
        'RACED',
        'A race was started from this registration, so it is kept: only a registration no race was started from can be deleted.'
      );
    }
    return true;
  }

  /**
   * Add a name to the registration behind `code`. Every rule in one transaction: the registration
   * exists and is open, the name is a valid player name, it is not already in this registration, an
   * external id is not already in it, and there is a place left.
   *
   * @param {string} code
   * @param {{ name: unknown, source: 'public'|'integration'|'website', externalId?: unknown,
   *           allowTestRound?: boolean }} input  `allowTestRound` only after the caller has
   *           checked that the joiner is a tester, a host or an admin; otherwise a test round is
   *           NOT_FOUND
   * @returns {{ entry: {id: string, name: string}, number: number, capacity: number,
   *            placesLeft: number }}  `number` is the new entry's place in the list, which is the
   *            count after the insert, since a new name is always the last to arrive
   */
  const addEntryTransaction = db.transaction(
    (code, { name, source, externalId, allowTestRound }) => {
      const row = rowByCode(code);
      // ★ A test round is NOT FOUND unless the caller has checked who is joining (WEBSITE-CONTRACT-2:
      // only a tester, a host or an admin; routes/join.js). Deny by default, so the integration seam
      // and any later caller cannot add a name to one.
      if (!row || (row[TEST_COLUMN] === 1 && allowTestRound !== true)) {
        throw refusal('NOT_FOUND', 'There is no registration with this link.');
      }
      const at = now();
      if (isClosed(row, at)) throw refusal('CLOSED', 'Registration is closed.');

      if (typeof name !== 'string' || !name.trim()) {
        throw refusal('INVALID_NAME', 'Please enter your name.');
      }
      const trimmed = name.trim();
      // NAME-LIMIT-1's rule: an over-long name is refused with the reason, never trimmed.
      if (!isNameLengthValid(trimmed)) throw refusal('INVALID_NAME', nameTooLongMessage([trimmed]));
      const key = playerNameKey(trimmed);

      if (!ENTRY_SOURCES.includes(source)) throw new Error(`unknown entry source: ${source}`);
      // An integration names its player, and a website entry its member (OWNER-6), by external id.
      const keyed = source === 'integration' || source === 'website';
      const external = keyed ? externalId : null;
      if (keyed && (typeof external !== 'string' || !external.trim())) {
        throw refusal('INVALID_ENTRY', 'externalId is required.');
      }

      const clash = db
        .prepare('SELECT name FROM registration_entries WHERE registration_id = ? AND name_key = ?')
        .get(row.id, key);
      if (clash) {
        // The same rule that refuses a name twice in one race (the owner's decision of 2026-10-04).
        throw refusal(
          'DUPLICATE_NAME',
          `The name "${clash.name}" is already registered for this race. Please choose a different ` +
            'name (capitals and extra spaces do not make a name different).'
        );
      }
      if (
        external != null &&
        db
          .prepare(
            'SELECT 1 FROM registration_entries WHERE registration_id = ? AND external_id = ?'
          )
          .get(row.id, external)
      ) {
        throw refusal('DUPLICATE_EXTERNAL_ID', 'This player is already registered for this race.');
      }
      if (countOf(row.id) >= row.capacity) throw refusal('FULL', 'This race is full.');

      const id = randomUUID();
      db.prepare(
        `INSERT INTO registration_entries (id, registration_id, name, name_key, source, external_id,
         created_at_ms) VALUES (?, ?, ?, ?, ?, ?, ?)`
      ).run(id, row.id, trimmed, key, source, external, at);
      const taken = countOf(row.id);
      return {
        entry: { id, name: trimmed },
        number: taken,
        capacity: row.capacity,
        placesLeft: row.capacity - taken,
      };
    }
  );
  // ★ IMMEDIATE: the write lock is taken BEFORE the count is read. A deferred transaction would let
  // a second connection read the same count and then fail its write with SQLITE_BUSY instead of
  // waiting; immediate makes it wait (better-sqlite3's busy timeout) and then count again.
  const addEntry = (code, input) => addEntryTransaction.immediate(code, input);

  /** The public view of the registration behind `code`, or null. */
  function publicInfo(code) {
    const row = rowByCode(code);
    return row ? toPublicView(row) : null;
  }

  /**
   * A device's own entry, found by the entry id its cookie carries: its name and its place in the
   * list (1-based, in the order names arrived), or null when the entry is gone (removed by the
   * director) or belongs to another registration.
   */
  function ownEntry(code, entryId) {
    const row = rowByCode(code);
    if (!row || typeof entryId !== 'string') return null;
    const entries = entriesOf(row.id);
    const index = entries.findIndex((e) => e.id === entryId);
    if (index < 0) return null;
    return { name: entries[index].name, number: index + 1, capacity: row.capacity };
  }

  /**
   * A website member's own entry in the registration behind `code`, found by their website id
   * (piece 4) — the account, not the device, is what a website entry belongs to.
   */
  function ownWebsiteEntry(code, websiteUserId) {
    const row = rowByCode(code);
    if (!row || typeof websiteUserId !== 'string') return null;
    const entries = entriesOf(row.id);
    const index = entries.findIndex(
      (e) => e.source === 'website' && e.external_id === websiteUserId
    );
    if (index < 0) return null;
    return { name: entries[index].name, number: index + 1, capacity: row.capacity };
  }

  /** The stored "who may join" of the registration behind `code`: 'members', 'anyone' or null. */
  function websiteAccessOf(code) {
    return rowByCode(code)?.website_access ?? null;
  }

  return {
    create,
    list,
    get,
    close,
    extend,
    markRaced,
    setShowOnWebsite,
    openRoundsForWebsite,
    removeEntry,
    removeOpenWebsiteEntries,
    remove,
    removeTestRounds,
    testRoundOf,
    addEntry,
    publicInfo,
    ownEntry,
    ownWebsiteEntry,
    websiteAccessOf,
    // The database handle's own close, named apart from `close` (which closes a REGISTRATION).
    closeDatabase: () => db.close(),
  };
}
