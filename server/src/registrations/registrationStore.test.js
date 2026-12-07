// ============================================================
// File:        registrationStore.test.js
// Path:        server/src/registrations/registrationStore.test.js
// Project:     RaceArena — REGISTRATION-1
// Created:     2026-10-21
// Description: The registration store against a real SQLite file: the deadline decided by the
//              clock, the bounds on capacity and window, close and extend, the name rules, the
//              capacity held against concurrent writers on separate connections (worker threads),
//              a registration surviving a reopen of the file, and team scoping.
//              WEBSITE-EXTRAS-1 piece 7a: an older file gains show_on_website and lists nothing.
// ============================================================

import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { mkdtempSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import os from 'node:os';
import { Worker } from 'node:worker_threads';
import { pathToFileURL } from 'node:url';
import Database from 'better-sqlite3';
import {
  addRacedColumn,
  addShowOnWebsiteColumn,
  addTestRoundColumn,
  createRegistrationStore,
  CAPACITY_MAX,
  MAX_WINDOW_MS,
  MIN_WINDOW_MS,
} from './registrationStore.js';

const TEAM = 'Alpha Racing';
const OTHER = 'Beta Racing';
// The real time, to the second: the concurrency test's workers run on the real clock, and the
// registration they fill must be open by it.
const T0 = Math.floor(Date.now() / 1000) * 1000;
const MIN = 60 * 1000;

let dir, file, clock, store;
const at = (ms) => new Date(ms).toISOString();

beforeEach(() => {
  dir = mkdtempSync(join(os.tmpdir(), 'ra-registrations-'));
  file = join(dir, 'registrations.sqlite');
  clock = T0;
  store = createRegistrationStore(file, { now: () => clock });
});

afterEach(() => {
  store.closeDatabase();
  rmSync(dir, { recursive: true, force: true });
});

function open(overrides = {}) {
  return store.create({
    team: TEAM,
    createdBy: 'ada',
    trackId: 'dirt-oval',
    trackName: 'Dirt Oval',
    capacity: 3,
    eventName: 'Friday cup',
    closesAt: at(T0 + 15 * MIN),
    ...overrides,
  });
}

const join_ = (code, name) => store.addEntry(code, { name, source: 'public' });

describe('opening a registration', () => {
  it('opens now, with a 128-bit URL-safe code, and is open until its deadline', () => {
    const r = open();
    expect(r.code).toMatch(/^[A-Za-z0-9_-]{22}$/); // 16 bytes, base64url
    expect(r.opensAt).toBe(at(T0));
    expect(r.state).toBe('open');
    expect(r).toMatchObject({ capacity: 3, taken: 0, placesLeft: 3, entries: [] });
    clock = T0 + 15 * MIN - 1;
    expect(store.get(r.id, TEAM).state).toBe('open');
    clock = T0 + 15 * MIN; // now >= closes-at: closed, with nothing having run at the deadline
    expect(store.get(r.id, TEAM).state).toBe('closed');
  });

  it('two registrations never share a code', () => {
    const codes = new Set(Array.from({ length: 50 }, () => open().code));
    expect(codes.size).toBe(50);
  });

  it(`bounds the capacity to 1..${CAPACITY_MAX}, whole numbers only`, () => {
    for (const capacity of [0, -1, CAPACITY_MAX + 1, 2.5, '3', null]) {
      expect(() => open({ capacity }), String(capacity)).toThrow(/capacity/);
    }
    expect(open({ capacity: 1 }).capacity).toBe(1);
    expect(open({ capacity: CAPACITY_MAX }).capacity).toBe(CAPACITY_MAX);
  });

  it('refuses a window shorter than 1 minute or longer than 30 days', () => {
    expect(() => open({ closesAt: at(T0 + MIN_WINDOW_MS - 1) })).toThrow(/at least 1 minute/);
    expect(() => open({ closesAt: at(T0 + MAX_WINDOW_MS + 1) })).toThrow(/at most 30 days/);
    expect(() => open({ closesAt: 'next friday' })).toThrow(/date and time/);
    expect(open({ closesAt: at(T0 + MIN_WINDOW_MS) }).state).toBe('open');
    expect(open({ closesAt: at(T0 + MAX_WINDOW_MS) }).state).toBe('open');
  });

  it('keeps the event name optional', () => {
    expect(open({ eventName: null }).eventName).toBeNull();
    expect(open({ eventName: '   ' }).eventName).toBeNull();
  });
});

describe('closing and extending', () => {
  it('closes at once, and closing again changes nothing', () => {
    const r = open();
    clock += MIN;
    const closed = store.close(r.id, TEAM);
    expect(closed.state).toBe('closed');
    expect(closed.closedEarlyAt).toBe(at(T0 + MIN));
    clock += MIN;
    expect(store.close(r.id, TEAM).closedEarlyAt).toBe(at(T0 + MIN));
  });

  it('extends to a later deadline, at most 30 days from creation', () => {
    const r = open();
    clock += 10 * MIN;
    expect(store.extend(r.id, TEAM, at(T0 + 60 * MIN)).closesAt).toBe(at(T0 + 60 * MIN));
    expect(() => store.extend(r.id, TEAM, at(T0 + 30 * MIN))).toThrow(/later than the current/);
    expect(() => store.extend(r.id, TEAM, at(T0 + MAX_WINDOW_MS + 1))).toThrow(/30 days/);
    expect(store.extend(r.id, TEAM, at(T0 + MAX_WINDOW_MS)).closesAt).toBe(at(T0 + MAX_WINDOW_MS));
  });

  it('does not extend a closed registration, whether closed early or by time', () => {
    const early = open();
    store.close(early.id, TEAM);
    expect(() => store.extend(early.id, TEAM, at(T0 + 60 * MIN))).toThrow(/closed/);
    const lapsed = open();
    clock = T0 + 16 * MIN;
    expect(() => store.extend(lapsed.id, TEAM, at(T0 + 60 * MIN))).toThrow(/closed/);
  });
});

describe('adding names', () => {
  it('numbers the names in the order they arrive, and frees a place when one is removed', () => {
    const r = open();
    expect(join_(r.code, ' Ada ')).toMatchObject({
      entry: { name: 'Ada' },
      number: 1,
      capacity: 3,
    });
    const bob = join_(r.code, 'Bob');
    expect(bob.number).toBe(2);
    expect(store.ownEntry(r.code, bob.entry.id)).toEqual({ name: 'Bob', number: 2, capacity: 3 });
    const removed = store.removeEntry(r.id, TEAM, store.get(r.id, TEAM).entries[0].id);
    expect(removed.entries.map((e) => e.name)).toEqual(['Bob']);
    expect(store.ownEntry(r.code, bob.entry.id).number).toBe(1);
    expect(removed.placesLeft).toBe(2);
  });

  it('refuses the same name in another case or spacing, and names the clash', () => {
    const r = open();
    join_(r.code, 'Ada Lovelace');
    expect(() => join_(r.code, '  ada   LOVELACE ')).toThrow(
      /"Ada Lovelace" is already registered/
    );
  });

  it('applies the player-name rules: not empty, not over the length limit', () => {
    const r = open();
    expect(() => join_(r.code, '   ')).toThrow(/enter your name/);
    expect(() => join_(r.code, 42)).toThrow(/enter your name/);
    expect(() => join_(r.code, 'x'.repeat(33))).toThrow(/longer than 32 characters/);
  });

  it('refuses when full, when closed, and for an unknown code', () => {
    const r = open();
    for (const n of ['A', 'B', 'C']) join_(r.code, n);
    expect(() => join_(r.code, 'D')).toThrow(/This race is full/);
    const other = open();
    store.close(other.id, TEAM);
    expect(() => join_(other.code, 'A')).toThrow(/Registration is closed/);
    expect(() => join_('no-such-code', 'A')).toThrow(/no registration/i);
  });

  it('an integration entry needs an external id, and the same id cannot register twice', () => {
    const r = open();
    const add = (name, externalId) =>
      store.addEntry(r.code, { name, source: 'integration', externalId });
    expect(() => add('Ada')).toThrow(/externalId/);
    add('Ada', 'site-user-7');
    expect(() => add('Ada Two', 'site-user-7')).toThrow(/already registered/);
    expect(store.get(r.id, TEAM).entries[0]).toMatchObject({
      source: 'integration',
      externalId: 'site-user-7',
    });
  });
});

describe('the public view', () => {
  it('carries places, state and deadline — never a name, the director, the team or the id', () => {
    const r = open();
    join_(r.code, 'Secret Sam');
    const info = store.publicInfo(r.code);
    expect(info).toEqual({
      eventName: 'Friday cup',
      trackName: 'Dirt Oval',
      capacity: 3,
      placesLeft: 2,
      state: 'open',
      closesAt: at(T0 + 15 * MIN),
    });
    const text = JSON.stringify(info);
    for (const secret of ['Secret Sam', 'ada', TEAM, r.id]) expect(text).not.toContain(secret);
  });
});

describe('team scoping', () => {
  it('another team can neither see nor change a registration', () => {
    const r = open();
    expect(store.get(r.id, OTHER)).toBeNull();
    expect(store.list(OTHER)).toEqual([]);
    expect(store.close(r.id, OTHER)).toBeNull();
    expect(store.extend(r.id, OTHER, at(T0 + 60 * MIN))).toBeNull();
    join_(r.code, 'Ada');
    const entryId = store.get(r.id, TEAM).entries[0].id;
    expect(store.removeEntry(r.id, OTHER, entryId)).toBeNull();
    expect(store.remove(r.id, OTHER)).toBe(false);
    // ...and nothing about it changed.
    expect(store.get(r.id, TEAM)).toMatchObject({ state: 'open', taken: 1 });
    expect(store.list(TEAM).map((x) => x.id)).toEqual([r.id]);
  });
});

describe('deleting', () => {
  it('deletes the registration and every name in it', () => {
    const r = open();
    join_(r.code, 'Ada');
    expect(store.remove(r.id, TEAM)).toBe(true);
    expect(store.get(r.id, TEAM)).toBeNull();
    expect(store.publicInfo(r.code)).toBeNull();
    expect(store.remove(r.id, TEAM)).toBe(false);
  });
});

// ★ "RACED" (follow-up 2, the owner's decision of 2026-10-22): when a race was FIRST started with
// the registration's players. What breaks if this is deleted: a second race could overwrite the
// first time, another team could mark a registration, or an older database could refuse to open.
describe('marking it raced', () => {
  it('records the first time and keeps it; open or closed alike', () => {
    const r = open();
    expect(store.get(r.id, TEAM).racedAt).toBeNull();
    clock = T0 + 2 * MIN;
    expect(store.markRaced(r.id, TEAM).racedAt).toBe(at(T0 + 2 * MIN));
    clock = T0 + 5 * MIN;
    expect(store.markRaced(r.id, TEAM).racedAt).toBe(at(T0 + 2 * MIN));
    // A closed one is marked too: the Setup screen decides when a race starts, not the state.
    const other = open();
    store.close(other.id, TEAM);
    expect(store.markRaced(other.id, TEAM)).toMatchObject({ state: 'closed', racedAt: at(clock) });
    expect(store.list(TEAM).find((x) => x.id === r.id).racedAt).toBe(at(T0 + 2 * MIN));
  });

  it("another team's id is not found, and the registration stays unmarked", () => {
    const r = open();
    expect(store.markRaced(r.id, OTHER)).toBeNull();
    expect(store.markRaced('no-such-id', TEAM)).toBeNull();
    expect(store.get(r.id, TEAM).racedAt).toBeNull();
  });

  it('a database made before the column opens, gains it, and keeps its registrations', () => {
    store.closeDatabase();
    rmSync(file, { force: true });
    // The registrations table exactly as REGISTRATION-1 created it, without `raced_at_ms`.
    const old = new Database(file);
    old.exec(`CREATE TABLE registrations (
      id TEXT PRIMARY KEY, code TEXT NOT NULL UNIQUE, team TEXT NOT NULL,
      team_normalized TEXT NOT NULL, created_by TEXT NOT NULL, track_id TEXT NOT NULL,
      track_name TEXT NOT NULL, capacity INTEGER NOT NULL, event_name TEXT,
      created_at_ms INTEGER NOT NULL, opens_at_ms INTEGER NOT NULL, closes_at_ms INTEGER NOT NULL,
      closed_early_ms INTEGER)`);
    old
      .prepare(
        `INSERT INTO registrations VALUES ('old-1', 'code-old', ?, 'alpha racing', 'ada', 'dirt-oval',
         'Dirt Oval', 3, 'Spring cup', ?, ?, ?, NULL)`
      )
      .run(TEAM, T0, T0, T0 + 15 * MIN);
    old.close();

    store = createRegistrationStore(file, { now: () => clock });
    expect(store.get('old-1', TEAM)).toMatchObject({ eventName: 'Spring cup', racedAt: null });
    // WEBSITE-EXTRAS-1 piece 7a: it gains show_on_website too, NULL — never listed for the website,
    // and the view does not name a setting it never had.
    expect(store.get('old-1', TEAM)).not.toHaveProperty('showOnWebsite');
    expect(store.openRoundsForWebsite()).toEqual([]);
    // WEBSITE-CONTRACT-2 piece 3: it gains test_round too, 0 — every existing row is a real round.
    expect(store.get('old-1', TEAM)).not.toHaveProperty('testRound');
    expect(store.testRoundOf('code-old')).toBe(false);
    expect(store.markRaced('old-1', TEAM).racedAt).toBe(at(clock));
    // Opening it a second time finds the column and adds nothing.
    store.closeDatabase();
    const again = new Database(file);
    expect(addRacedColumn(again)).toBe(false);
    expect(addShowOnWebsiteColumn(again)).toBe(false);
    expect(addTestRoundColumn(again)).toBe(false);
    again.close();
    store = createRegistrationStore(file, { now: () => clock });
  });
});

// WEBSITE-CONTRACT-2 piece 3: test rounds, in the store. The routes' own checks come first
// (server/src/website/testRounds.integration.test.js); these are the store's, which hold even when a
// route forgets.
describe('test rounds', () => {
  it('the choice is a boolean, stored once; a real round never names it', () => {
    const t = open({ testRound: true });
    const real = open();
    expect(store.get(t.id, TEAM).testRound).toBe(true);
    expect(store.get(real.id, TEAM)).not.toHaveProperty('testRound');
    expect(store.testRoundOf(t.code)).toBe(true);
    expect(store.testRoundOf(real.code)).toBe(false);
    expect(store.testRoundOf('no-such-code')).toBeNull();
    expect(() => open({ testRound: 'yes' })).toThrow(/testRound/);
  });

  it('★ nobody joins a test round unless the caller has allowed it', () => {
    const t = open({ testRound: true });
    expect(() => join_(t.code, 'Ada')).toThrow(/no registration with this link/);
    expect(store.get(t.id, TEAM).entries).toEqual([]);
    store.addEntry(t.code, { name: 'Tess', source: 'public', allowTestRound: true });
    expect(store.get(t.id, TEAM).entries.map((e) => e.name)).toEqual(['Tess']);
  });

  it('★ removing test rounds removes only test rounds, of this team only', () => {
    const t1 = open({ testRound: true });
    const t2 = open({ testRound: true });
    const real = open();
    const other = open({ team: OTHER, testRound: true });
    // One by id: a real registration's id is not a test round, and stays.
    expect(store.removeTestRounds(TEAM, { id: real.id })).toEqual([]);
    expect(store.removeTestRounds(TEAM, { id: t1.id })).toEqual([t1.id]);
    // All of the team's.
    expect(store.removeTestRounds(TEAM)).toEqual([t2.id]);
    expect(store.get(real.id, TEAM)).not.toBeNull();
    expect(store.get(other.id, OTHER)).not.toBeNull();
    expect(store.get(t1.id, TEAM)).toBeNull();
    expect(store.get(t2.id, TEAM)).toBeNull();
  });
});

describe('restart survival', () => {
  it('a registration and its names survive closing and reopening the file; the deadline still holds', () => {
    const r = open();
    join_(r.code, 'Ada');
    store.closeDatabase();
    clock = T0 + 20 * MIN; // the deadline passed while the "server" was down
    store = createRegistrationStore(file, { now: () => clock });
    const back = store.get(r.id, TEAM);
    expect(back).toMatchObject({ code: r.code, state: 'closed', taken: 1 });
    expect(back.entries.map((e) => e.name)).toEqual(['Ada']);
    expect(() => join_(r.code, 'Bob')).toThrow(/closed/);
  });
});

// ★ THE CAPACITY AGAINST CONCURRENT WRITERS. Four worker threads, each with ITS OWN connection to the
// same file, race to add 30 names each to a registration with 50 places. Exactly 50 must land, every
// other attempt must be refused as FULL, and nothing else may go wrong (a deferred transaction here
// answers SQLITE_BUSY instead of waiting — the reason `addEntry` is immediate).
describe('capacity under concurrent writers', () => {
  it('cannot be over-filled by four connections at once', async () => {
    const r = open({ capacity: 50 });
    const storeUrl = pathToFileURL(join(import.meta.dirname, 'registrationStore.js')).href;
    const code = `
      const { workerData, parentPort } = require('node:worker_threads');
      import(workerData.storeUrl).then(({ createRegistrationStore }) => {
        const store = createRegistrationStore(workerData.file);
        const outcome = { ok: 0, full: 0, other: [] };
        for (let i = 0; i < 30; i++) {
          try {
            store.addEntry(workerData.code, { name: 'w' + workerData.w + '-' + i, source: 'public' });
            outcome.ok++;
          } catch (e) {
            if (e.code === 'FULL') outcome.full++;
            else outcome.other.push(e.code || e.message);
          }
        }
        store.closeDatabase();
        parentPort.postMessage(outcome);
      });`;
    const runs = [0, 1, 2, 3].map(
      (w) =>
        new Promise((resolve, reject) => {
          const worker = new Worker(code, {
            eval: true,
            workerData: { storeUrl, file, code: r.code, w },
          });
          worker.once('message', resolve);
          worker.once('error', reject);
        })
    );
    const outcomes = await Promise.all(runs);
    expect(outcomes.flatMap((o) => o.other)).toEqual([]);
    expect(outcomes.reduce((s, o) => s + o.ok, 0)).toBe(50);
    expect(outcomes.reduce((s, o) => s + o.full, 0)).toBe(70);
    expect(store.get(r.id, TEAM)).toMatchObject({ taken: 50, placesLeft: 0 });
  }, 30_000);
});

// The owner's decision of 2026-12-07, evening (replaces D8; website mode): with `testOnly`, only a
// test round is deleted — a REAL registration is refused with REAL_KEPT, raced or not, in the
// DELETE statement itself. Without the option (standalone) nothing changes.
describe('testOnly: only a test round is deleted', () => {
  it('refuses a real registration with REAL_KEPT, raced or not, and keeps it', () => {
    const fresh = open();
    expect(() => store.remove(fresh.id, TEAM, { testOnly: true })).toThrow(
      expect.objectContaining({ code: 'REAL_KEPT' })
    );
    expect(store.get(fresh.id, TEAM)).not.toBeNull();
    const raced = open();
    store.markRaced(raced.id, TEAM);
    expect(() => store.remove(raced.id, TEAM, { testOnly: true })).toThrow(
      expect.objectContaining({ code: 'REAL_KEPT' })
    );
    expect(store.get(raced.id, TEAM)).not.toBeNull();
    expect(store.remove(raced.id, OTHER, { testOnly: true })).toBe(false); // another team: unknown
  });

  it('a test round is deleted before and after a race; without the option a real one is deleted', () => {
    const before = open({ testRound: true });
    expect(store.remove(before.id, TEAM, { testOnly: true })).toBe(true);
    const after = open({ testRound: true });
    store.markRaced(after.id, TEAM);
    expect(store.remove(after.id, TEAM, { testOnly: true })).toBe(true);
    const fresh = open();
    expect(store.remove(fresh.id, TEAM)).toBe(true);
    const raced = open();
    store.markRaced(raced.id, TEAM);
    expect(store.remove(raced.id, TEAM)).toBe(true);
  });
});
