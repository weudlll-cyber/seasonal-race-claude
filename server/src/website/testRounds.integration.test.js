// ============================================================
// File:        testRounds.integration.test.js
// Path:        server/src/website/testRounds.integration.test.js
// Project:     RaceArena — WEBSITE-CONTRACT-2 piece 3 (the website's §4, K139; the owner's decision
//              of 2026-12-07 on deleting test runs)
// Created:     2026-12-07
// Description: Test rounds on the real app in website mode under /games/race, with a local season
//              feed (GET /api/public/season, its testersOnly switchable) and members signed in
//              through <base>/auth/website (supertest connects from 127.0.0.1, the trusted network):
//                · a test registration is in no list and no code route for a plain member or a
//                  guest, nor in open-rounds; a tester and a host reach it, and a tester joins;
//                · testers-only from the sign-in header refuses a non-tester member, admits a tester;
//                · testers-only from the season feed refuses a guest; the newer value wins, both
//                  ways, with the clock moved past the feed's minute;
//                · a race posted with a test round's id is marked; a real race is not;
//                · the admin's delete removes the test rounds and their races and leaves a real
//                  registration and a real race untouched; a forged id is refused; a host may not.
//              The pure rules are testRounds.test.js; standalone is websiteMode's and the existing
//              suites, run unchanged.
// ============================================================

import { describe, it, expect, beforeAll, afterAll, afterEach, vi } from 'vitest';
import request from 'supertest';
import http from 'node:http';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import os from 'node:os';
import { randomBytes, randomUUID } from 'node:crypto';

const BASE = '/games/race';
const SECRET = randomBytes(24).toString('base64url');
const TEAM = 'Seasonal Entertainment';
const MINUTE_AND_A_BIT = 61_000;
const feed = { testersOnly: false };
let dir, app, registrations, races, feedServer;

// The clock the sign-in and the season watcher read, moved forward to pass the feed's minute.
const realNow = Date.now.bind(Date);
let clockOffset = 0;
const passTheFeedMinute = () => {
  clockOffset += MINUTE_AND_A_BIT;
};

beforeAll(async () => {
  feedServer = http.createServer((req, res) => {
    if (req.url !== '/api/public/season') {
      res.writeHead(404).end();
      return;
    }
    res.writeHead(200, { 'content-type': 'application/json' });
    res.end(JSON.stringify({ v: 1, testersOnly: { race: feed.testersOnly, bingo: false } }));
  });
  await new Promise((r) => feedServer.listen(0, '127.0.0.1', r));
  dir = mkdtempSync(join(os.tmpdir(), 'ra-test-rounds-'));
  const secretFile = join(dir, 'proxy-secret');
  const tokenFile = join(dir, 'sync-token');
  writeFileSync(secretFile, SECRET, { mode: 0o600 });
  writeFileSync(tokenFile, randomBytes(24).toString('base64url'), { mode: 0o600 });
  vi.resetModules();
  vi.stubEnv('RA_MODE', 'website');
  vi.stubEnv('RA_BASE_PATH', BASE);
  vi.stubEnv('RA_PUBLIC_ORIGIN', 'https://site.example');
  vi.stubEnv('RA_WEBSITE_PROXY_SECRET_FILE', secretFile);
  vi.stubEnv('RA_WEBSITE_TRUSTED_PROXIES', '127.0.0.1/32, ::1');
  vi.stubEnv('RA_WEBSITE_FEED_URL', `http://127.0.0.1:${feedServer.address().port}`);
  vi.stubEnv('RA_WEBSITE_SYNC_TOKEN_FILE', tokenFile);
  const { createApp } = await import('../app.js');
  ({ getDefaultRegistrationStore: registrations } = await import('../routes/registrations.js'));
  ({ getDefaultRaceStore: races } = await import('../routes/races.js'));
  app = createApp();
  vi.spyOn(Date, 'now').mockImplementation(() => realNow() + clockOffset);
}, 30_000);
afterAll(async () => {
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
  await new Promise((r) => feedServer.close(r));
  rmSync(dir, { recursive: true, force: true });
});
// Every test starts public, with the feed re-read on its first ask.
afterEach(() => {
  feed.testersOnly = false;
  passTheFeedMinute();
});

/** A registration opened in website mode, straight through the app's own store. */
function open({ testRound = false, show = true } = {}) {
  return registrations().create({
    team: TEAM,
    createdBy: 'website:host',
    trackId: 'dirt-oval',
    trackName: 'Dirt Oval',
    capacity: 5,
    eventName: null,
    closesAt: new Date(Date.now() + 10 * 60_000).toISOString(),
    websiteAccess: 'members',
    showOnWebsite: show,
    testRound,
  });
}

/**
 * An agent signed in through the website. `kind`: guest, member, tester, host or admin.
 * `testersOnly`: the x-game-testers-only header on the answer (absent when undefined).
 */
async function as(kind, { testersOnly } = {}) {
  const agent = request.agent(app);
  const headers = { 'X-Ra-Proxy-Secret': SECRET };
  if (kind === 'guest') headers['X-Acting-Guest'] = 'true';
  else {
    Object.assign(headers, {
      'X-Acting-User-Id': `${kind}-${randomUUID().slice(0, 8)}`,
      'X-Acting-User': `Fake ${kind}`,
      'X-Acting-User-Roles': kind === 'admin' ? 'member,admin' : 'member',
      'X-Acting-User-Can-Host': kind === 'host' ? 'true' : 'false',
      'X-Acting-User-Can-Test': kind === 'tester' || kind === 'admin' ? 'true' : 'false',
    });
  }
  if (testersOnly !== undefined) headers['X-Game-Testers-Only'] = String(testersOnly);
  const res = await agent.get(`${BASE}/auth/website`).set(headers);
  expect(res.status).toBe(303);
  return agent;
}

const access = async (agent) => (await agent.get(`${BASE}/api/website/access`)).body;

/**
 * Read the feed NOW (public, here), so a sign-in after this is the newer value: the header tests
 * must not be overruled by a feed read made after their sign-in — the rule they rely on.
 */
async function readFeedFirst() {
  await access(request(app));
  clockOffset += 1;
}
const openRoundCodes = async () =>
  (await request(app).get(`${BASE}/api/public/open-rounds`)).body.rounds.map((r) => r.id);

/** One finished race body, as the client posts it (routes/races.test.js's shape). */
const aRace = (clientRaceId, extra = {}) => ({
  clientRaceId,
  finishedAt: '2026-12-07T10:00:00.000Z',
  identifierVersion: 1,
  buildId: 'abc1234',
  geometryId: 'garden-path',
  racerTypeId: 'beetle',
  racePlanSeed: 4242,
  raceActionStage: 'wild',
  racePlanEnabled: true,
  targetDurationSec: 200,
  names: ['Ada', 'Grace', 'Alan'],
  worldSchemaVersion: 2,
  worldConfigs: { cameraConfig: { minRacersVisible: 5 } },
  racerTypeOverrides: {},
  effectiveRacerTypes: {},
  elapsedSec: 187.5,
  results: [{ position: 1, name: 'Grace' }],
  winners: ['Grace'],
  ...extra,
});

describe('★ a test registration is hidden from everyone but testers, hosts and admins', () => {
  it('in no list for a plain member or a guest, nor in open-rounds', async () => {
    const test = open({ testRound: true });
    const real = open();
    const listed = await openRoundCodes();
    expect(listed).toContain(real.code);
    expect(listed).not.toContain(test.code);
    for (const kind of ['member', 'guest']) {
      const agent = await as(kind);
      // A plain member or a guest has no registration list at all (director routes)...
      expect([401, 403]).toContain((await agent.get(`${BASE}/api/registrations`)).status);
      // ...and the code routes answer as for an unknown code.
      const view = await agent.get(`${BASE}/api/join/${test.code}`);
      const unknown = await agent.get(`${BASE}/api/join/${'x'.repeat(test.code.length)}`);
      expect(view.status).toBe(404);
      expect(view.body).toEqual(unknown.body);
      const join = await agent.post(`${BASE}/api/join/${test.code}`).send({ name: 'Walk-in' });
      expect(join.status).toBe(404);
      expect(registrations().get(test.id, TEAM).entries).toEqual([]);
      // the real one is right there for them
      expect((await agent.get(`${BASE}/api/join/${real.code}`)).status).toBe(200);
    }
  });

  it('a tester sees it, marked, and joins; a host sees it in the list', async () => {
    const test = open({ testRound: true });
    const tester = await as('tester');
    const view = await tester.get(`${BASE}/api/join/${test.code}`);
    expect(view.status).toBe(200);
    expect(view.body.testRound).toBe(true);
    expect((await tester.post(`${BASE}/api/join/${test.code}`).send({})).status).toBe(201);
    const host = await as('host');
    const list = (await host.get(`${BASE}/api/registrations`)).body;
    const rows = Array.isArray(list) ? list : list.registrations;
    expect(rows.find((r) => r.id === test.id)?.testRound).toBe(true);
  });
});

describe('★ testers only', () => {
  it('from the sign-in header: a non-tester member sees Coming soon and is refused', async () => {
    const reg = open();
    await readFeedFirst();
    const mia = await as('member', { testersOnly: true });
    expect(await access(mia)).toEqual({
      mayEnter: false,
      testersOnly: true,
      seesTestRounds: false,
    });
    const res = await mia.get(`${BASE}/api/join/${reg.code}`);
    expect(res.status).toBe(403);
    expect(res.body.code).toBe('TESTERS_ONLY');
    expect((await mia.post(`${BASE}/api/join/${reg.code}`).send({})).status).toBe(403);
    // A tester, a host and an admin still enter.
    for (const kind of ['tester', 'host', 'admin']) {
      const agent = await as(kind, { testersOnly: true });
      expect((await access(agent)).mayEnter).toBe(true);
      expect((await agent.get(`${BASE}/api/join/${reg.code}`)).status).toBe(200);
    }
  });

  it('from the season feed: a guest sees Coming soon, with or without a session', async () => {
    const reg = open();
    feed.testersOnly = true;
    const nobody = request(app);
    expect((await nobody.get(`${BASE}/api/website/access`)).body.mayEnter).toBe(false);
    const guest = await as('guest'); // the answer carries no header: absent is false...
    passTheFeedMinute(); // ...and the feed read after it is newer
    expect(await access(guest)).toMatchObject({ mayEnter: false, testersOnly: true });
    expect((await guest.get(`${BASE}/api/join/${reg.code}`)).status).toBe(403);
  });

  it('★ the newer value wins, both ways', async () => {
    // The sign-in says testers-only; a later feed read says public: public.
    await readFeedFirst();
    const mia = await as('member', { testersOnly: true });
    expect((await access(mia)).mayEnter).toBe(false);
    feed.testersOnly = false;
    passTheFeedMinute();
    expect((await access(mia)).mayEnter).toBe(true);
    // The feed says testers-only; a later sign-in says public: public, until the feed is re-read.
    feed.testersOnly = true;
    passTheFeedMinute();
    expect((await access(request(app))).mayEnter).toBe(false); // the feed read, now true
    clockOffset += 1;
    const ben = await as('member', { testersOnly: false });
    expect((await access(ben)).mayEnter).toBe(true);
    passTheFeedMinute();
    expect((await access(ben)).mayEnter).toBe(false);
  });

  it('★ a failed feed read keeps the last value', async () => {
    feed.testersOnly = true;
    expect((await access(request(app))).testersOnly).toBe(true);
    const port = feedServer.address().port;
    await new Promise((r) => feedServer.close(r));
    try {
      passTheFeedMinute();
      expect((await access(request(app))).testersOnly).toBe(true);
    } finally {
      await new Promise((r) => feedServer.listen(port, '127.0.0.1', r));
    }
  });

  it('open-rounds stays public while testers-only', async () => {
    const real = open();
    feed.testersOnly = true;
    expect(await openRoundCodes()).toContain(real.code);
  });
});

describe('★ races of a test round, and deleting test runs (the owner, 2026-12-07)', () => {
  it('a race posted with a test round id is marked; a real race and a forged mark are not', async () => {
    const test = open({ testRound: true });
    const real = open();
    const host = await as('host');
    const a = await host
      .post(`${BASE}/api/races`)
      .send(aRace(randomUUID(), { testRoundId: test.id }));
    expect(a.status).toBe(201);
    const b = await host
      .post(`${BASE}/api/races`)
      .send(aRace(randomUUID(), { testRoundId: real.id }));
    expect(b.status).toBe(201);
    const realClientId = randomUUID();
    const c = await host.post(`${BASE}/api/races`).send(aRace(realClientId));
    expect(c.status).toBe(201);
    const marked = races().testRoundRaceIds(TEAM);
    expect(marked).toContain(a.body.id);
    expect(marked).not.toContain(b.body.id); // a real registration's id marks nothing
    expect(marked).not.toContain(c.body.id);
    // ★ A RESEND of a stored real race with a test round's id does not mark it after the fact.
    const resend = await host
      .post(`${BASE}/api/races`)
      .send(aRace(realClientId, { testRoundId: test.id }));
    expect(resend.status).toBe(200);
    expect(resend.body.id).toBe(c.body.id);
    expect(races().testRoundRaceIds(TEAM)).not.toContain(c.body.id);
  });

  it('★ deleting all test rounds leaves a real registration and a real race untouched', async () => {
    const test = open({ testRound: true });
    const real = open();
    const host = await as('host');
    const testRace = await host
      .post(`${BASE}/api/races`)
      .send(aRace(randomUUID(), { testRoundId: test.id, racePlanSeed: 7 }));
    const realRace = await host
      .post(`${BASE}/api/races`)
      .send(aRace(randomUUID(), { testRoundId: real.id, racePlanSeed: 8 }));
    expect(testRace.status).toBe(201);
    expect(realRace.status).toBe(201);

    // A host may not; only an admin.
    expect((await host.delete(`${BASE}/api/admin/test-rounds`)).status).toBe(403);
    const admin = await as('admin');
    const res = await admin.delete(`${BASE}/api/admin/test-rounds`);
    expect(res.status).toBe(200);
    expect(res.body.registrations).toBeGreaterThanOrEqual(1);
    expect(res.body.races).toBeGreaterThanOrEqual(1);

    expect(registrations().get(test.id, TEAM)).toBeNull();
    expect(races().getRaceById(testRace.body.id)).toBeNull();
    expect(registrations().get(real.id, TEAM)).not.toBeNull();
    expect(races().getRaceById(realRace.body.id)).not.toBeNull();
  });

  it('★ one test round: its races go; a real registration id is refused as unknown', async () => {
    const test = open({ testRound: true });
    const real = open();
    const host = await as('host');
    const testRace = await host
      .post(`${BASE}/api/races`)
      .send(aRace(randomUUID(), { testRoundId: test.id, racePlanSeed: 9 }));
    const admin = await as('admin');
    expect((await admin.delete(`${BASE}/api/admin/test-rounds/${real.id}`)).status).toBe(404);
    expect(registrations().get(real.id, TEAM)).not.toBeNull();
    const res = await admin.delete(`${BASE}/api/admin/test-rounds/${test.id}`);
    expect(res.status).toBe(200);
    expect(registrations().get(test.id, TEAM)).toBeNull();
    expect(races().getRaceById(testRace.body.id)).toBeNull();
  });

  it('★ the race store refuses a race not marked test, even with a forged id', async () => {
    const host = await as('host');
    const realRace = await host
      .post(`${BASE}/api/races`)
      .send(aRace(randomUUID(), { racePlanSeed: 10 }));
    const result = races().deleteTestRoundRaces(TEAM, [realRace.body.id, 'forged-id']);
    expect(result).toEqual({ deleted: [], refused: [realRace.body.id, 'forged-id'] });
    expect(races().getRaceById(realRace.body.id)).not.toBeNull();
    // Another team's test race is refused too.
    const test = open({ testRound: true });
    const testRace = await host
      .post(`${BASE}/api/races`)
      .send(aRace(randomUUID(), { testRoundId: test.id, racePlanSeed: 11 }));
    expect(races().deleteTestRoundRaces('Another Team', [testRace.body.id]).refused).toEqual([
      testRace.body.id,
    ]);
    expect(races().getRaceById(testRace.body.id)).not.toBeNull();
  });
});

// The owner's decision of 2026-12-07, evening, which replaces D8: in website mode only a test round
// is deleted; a real registration is kept whether or not a race was started from it.
describe('★ only a test round is deleted (the owner, 2026-12-07, evening; replaces D8)', () => {
  it('a real registration is refused with 409 REAL_KEPT, before and after a race', async () => {
    const host = await as('host');
    const fresh = open();
    const res = await host.delete(`${BASE}/api/registrations/${fresh.id}`);
    expect(res.status).toBe(409);
    expect(res.body.code).toBe('REAL_KEPT');
    expect(res.body.error).toBe(
      'Only a test round can be deleted here; a real registration is kept.'
    );
    expect(registrations().get(fresh.id, TEAM)).not.toBeNull();

    const raced = open();
    expect((await host.post(`${BASE}/api/registrations/${raced.id}/raced`)).status).toBe(200);
    const after = await host.delete(`${BASE}/api/registrations/${raced.id}`);
    expect(after.status).toBe(409);
    expect(after.body.code).toBe('REAL_KEPT');
    expect(registrations().get(raced.id, TEAM)).not.toBeNull();
  });

  it('a test round is deleted before and after a race, by either delete', async () => {
    const host = await as('host');
    const before = open({ testRound: true });
    expect((await host.delete(`${BASE}/api/registrations/${before.id}`)).status).toBe(204);
    expect(registrations().get(before.id, TEAM)).toBeNull();
    const test = open({ testRound: true });
    await host.post(`${BASE}/api/registrations/${test.id}/raced`);
    expect((await host.delete(`${BASE}/api/registrations/${test.id}`)).status).toBe(204);
    const other = open({ testRound: true });
    await host.post(`${BASE}/api/registrations/${other.id}/raced`);
    const admin = await as('admin');
    expect((await admin.delete(`${BASE}/api/admin/test-rounds/${other.id}`)).status).toBe(200);
    expect(registrations().get(other.id, TEAM)).toBeNull();
  });

  it('an unknown id is still 404', async () => {
    const host = await as('host');
    expect((await host.delete(`${BASE}/api/registrations/no-such-id`)).status).toBe(404);
  });
});

describe('★ the late upload: a race whose test round was deleted is never stored as real', () => {
  it('refused with 400 TEST_ROUND_GONE (the client drops it), and nothing is stored', async () => {
    const host = await as('host');
    const test = open({ testRound: true });
    const admin = await as('admin');
    expect((await admin.delete(`${BASE}/api/admin/test-rounds/${test.id}`)).status).toBe(200);
    const clientRaceId = randomUUID();
    const res = await host
      .post(`${BASE}/api/races`)
      .send(aRace(clientRaceId, { testRoundId: test.id, racePlanSeed: 21 }));
    expect(res.status).toBe(400); // the one status the client never retries (racesApi.js)
    expect(res.body.code).toBe('TEST_ROUND_GONE');
    expect(races().getRaceByClientId(clientRaceId, TEAM)).toBeNull();
  });

  it('a test round that still exists marks the race; a real race without the marker is stored', async () => {
    const host = await as('host');
    const test = open({ testRound: true });
    const a = await host
      .post(`${BASE}/api/races`)
      .send(aRace(randomUUID(), { testRoundId: test.id, racePlanSeed: 22 }));
    expect(a.status).toBe(201);
    expect(races().testRoundRaceIds(TEAM)).toContain(a.body.id);
    const b = await host.post(`${BASE}/api/races`).send(aRace(randomUUID(), { racePlanSeed: 23 }));
    expect(b.status).toBe(201);
  });
});
