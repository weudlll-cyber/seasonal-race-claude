// ============================================================
// File:        testRounds.test.js
// Path:        server/src/website/testRounds.test.js
// Project:     RaceArena — WEBSITE-CONTRACT-2 piece 3
// Created:     2026-12-07
// Description: The test-round signals, without the app (testRounds.js):
//                · the two sign-in headers count only as exactly "true";
//                · the season feed's `testersOnly.race`, an absent field or slug false;
//                · the NEWER value wins, both ways, and with neither the flag is false;
//                · the season watcher reads at most once a minute, keeps the last good value when a
//                  read fails, and is false before any good read;
//                · who may enter and who may join a test round (K139).
//              The app-level behaviour is testRounds.integration.test.js.
// ============================================================

import { describe, it, expect } from 'vitest';
import {
  SEASON_PATH,
  createSeasonWatcher,
  mayEnter,
  mayJoinTestRound,
  readTestHeaders,
  testersOnlyFromSeason,
  winningTestersOnly,
} from './testRounds.js';

describe('the sign-in headers', () => {
  it('count only as exactly "true"', () => {
    const at = 1000;
    expect(
      readTestHeaders({ 'x-acting-user-can-test': 'true', 'x-game-testers-only': 'true' }, at)
    ).toEqual({ canTest: true, testersOnly: { value: true, at } });
    for (const v of ['TRUE', '1', 'yes', 'true, true', '', undefined]) {
      expect(
        readTestHeaders({ 'x-acting-user-can-test': v, 'x-game-testers-only': v }, at)
      ).toEqual({ canTest: false, testersOnly: { value: false, at } });
    }
  });
});

describe('the season feed', () => {
  it('reads testersOnly.race; an absent field or slug is false', () => {
    expect(testersOnlyFromSeason({ testersOnly: { race: true } })).toBe(true);
    expect(testersOnlyFromSeason({ testersOnly: { race: false, bingo: true } })).toBe(false);
    expect(testersOnlyFromSeason({ testersOnly: { bingo: true } })).toBe(false);
    expect(testersOnlyFromSeason({ v: 1 })).toBe(false);
    expect(testersOnlyFromSeason({ testersOnly: { race: 'true' } })).toBe(false);
    expect(testersOnlyFromSeason(null)).toBe(false);
  });
});

describe('★ the newer value wins', () => {
  it('a feed read after the sign-in beats its header — both ways', () => {
    expect(winningTestersOnly({ value: true, at: 1 }, { value: false, at: 2 })).toBe(false);
    expect(winningTestersOnly({ value: false, at: 1 }, { value: true, at: 2 })).toBe(true);
  });
  it('a sign-in after the feed read beats it — both ways', () => {
    expect(winningTestersOnly({ value: true, at: 3 }, { value: false, at: 2 })).toBe(true);
    expect(winningTestersOnly({ value: false, at: 3 }, { value: true, at: 2 })).toBe(false);
  });
  it('one alone decides; with neither the flag is false', () => {
    expect(winningTestersOnly(null, { value: true, at: 1 })).toBe(true);
    expect(winningTestersOnly({ value: true, at: 1 }, null)).toBe(true);
    expect(winningTestersOnly(null, null)).toBe(false);
    expect(winningTestersOnly(undefined, undefined)).toBe(false);
  });
});

/** A fake feed: answers `state.answer` (a body), or fails when it is an Error. */
function fakeFeed() {
  const state = { answer: { testersOnly: { race: false } }, calls: [] };
  const fetchImpl = async (url) => {
    state.calls.push(url);
    if (state.answer instanceof Error) throw state.answer;
    return { ok: true, status: 200, json: async () => state.answer };
  };
  return { state, fetchImpl };
}

describe('★ the season watcher', () => {
  const silent = () => {};

  it('reads <site origin>/api/public/season, at most once a minute', async () => {
    const { state, fetchImpl } = fakeFeed();
    let t = 0;
    const w = createSeasonWatcher({
      siteOrigin: 'http://site.example',
      fetchImpl,
      now: () => t,
      log: silent,
    });
    expect(await w.current()).toEqual({ value: false, at: 0 });
    expect(state.calls).toEqual([`http://site.example${SEASON_PATH}`]);
    state.answer = { testersOnly: { race: true } };
    t = 59_999;
    expect((await w.current()).value).toBe(false); // not asked again yet
    expect(state.calls).toHaveLength(1);
    t = 60_000;
    expect(await w.current()).toEqual({ value: true, at: 60_000 });
    expect(state.calls).toHaveLength(2);
  });

  it('★ a failed read keeps the last value', async () => {
    const { state, fetchImpl } = fakeFeed();
    let t = 0;
    const w = createSeasonWatcher({
      siteOrigin: 'http://site.example',
      fetchImpl,
      now: () => t,
      log: silent,
    });
    state.answer = { testersOnly: { race: true } };
    expect((await w.current()).value).toBe(true);
    state.answer = new Error('connection refused');
    t = 60_000;
    expect(await w.current()).toEqual({ value: true, at: 0 });
    // A non-2xx answer is a failed read too.
    const bad = createSeasonWatcher({
      siteOrigin: 'http://site.example',
      fetchImpl: async () => ({ ok: false, status: 502, json: async () => ({}) }),
      now: () => t,
      log: silent,
    });
    expect(await bad.current()).toBeNull();
  });

  it('with no good read yet the value is null, which counts as false', async () => {
    const { state, fetchImpl } = fakeFeed();
    state.answer = new Error('down');
    const w = createSeasonWatcher({ siteOrigin: 'http://site.example', fetchImpl, log: silent });
    const reading = await w.current();
    expect(reading).toBeNull();
    expect(winningTestersOnly(null, reading)).toBe(false);
  });
});

describe('who may enter, and who may join a test round (K139)', () => {
  it('testers, hosts and admins only — hosting is not testing, but a host may', () => {
    for (const who of ['tester', 'host', 'admin']) {
      expect(mayJoinTestRound(who)).toBe(true);
      expect(mayEnter(who, true)).toBe(true);
    }
    for (const who of ['member', 'guest']) {
      expect(mayJoinTestRound(who)).toBe(false);
      expect(mayEnter(who, true)).toBe(false);
      expect(mayEnter(who, false)).toBe(true);
    }
  });
});
