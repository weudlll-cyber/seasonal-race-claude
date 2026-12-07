// ============================================================
// File:        registrations.test.js
// Path:        server/src/routes/registrations.test.js
// Project:     RaceArena — REGISTRATION-1
// Created:     2026-10-21
// Description: The director's routes, /api/registrations: open, list, read, close, extend, remove a
//              name, delete — and the team boundary, asked by doing: a member of another team gets
//              NOT FOUND from every route and changes nothing. Mounted the way races.test.js and
//              crossTeamAccess.audit.test.js mount races: a stamped `req.authUser`, an injected store
//              on a scratch file and injected track records. The guard in front (signed in or 401)
//              is tested against the real app in registrationsSecurity.integration.test.js.
//              WEBSITE-EXTRAS-1 piece 7a: standalone has no "Show on the website" (the website-mode
//              side is website/openRounds.integration.test.js).
// ============================================================

import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import express from 'express';
import request from 'supertest';
import { mkdtempSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import os from 'node:os';
import { createRegistrationStore } from '../registrations/registrationStore.js';
import { createRegistrationsRouter } from './registrations.js';

const TRACKS = [
  { id: 'dirt-oval', name: 'Dirt Oval' },
  { id: 'garden-path', name: 'Garden Path' },
];
const userA = { id: 'ua', username: 'ada', role: 'operator', team: 'Alpha Racing' };
const userB = { id: 'ub', username: 'bob', role: 'operator', team: 'Beta Racing' };
const inMinutes = (m) => new Date(Date.now() + m * 60 * 1000).toISOString();

let dir, store;
beforeEach(() => {
  dir = mkdtempSync(join(os.tmpdir(), 'ra-registrations-routes-'));
  store = createRegistrationStore(join(dir, 'registrations.sqlite'));
});
afterEach(() => {
  store.closeDatabase();
  rmSync(dir, { recursive: true, force: true });
});

function appAs(authUser) {
  const a = express();
  a.use(express.json());
  a.use((req, _res, next) => {
    req.body ??= {};
    req.authUser = authUser;
    next();
  });
  a.use('/api/registrations', createRegistrationsRouter({ store, tracks: TRACKS }));
  return a;
}

const openAs = (user, body = {}) =>
  request(appAs(user))
    .post('/api/registrations')
    .send({
      trackId: 'dirt-oval',
      capacity: 5,
      eventName: 'Cup',
      closesAt: inMinutes(15),
      ...body,
    });

describe('opening a registration', () => {
  it('201 with the code, the track name, the capacity and no names', async () => {
    const res = await openAs(userA);
    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({
      trackId: 'dirt-oval',
      trackName: 'Dirt Oval',
      capacity: 5,
      eventName: 'Cup',
      team: 'Alpha Racing',
      createdBy: 'ada',
      state: 'open',
      taken: 0,
      entries: [],
    });
    expect(res.body.code).toMatch(/^[A-Za-z0-9_-]{22}$/);
  });

  it('400 for an unknown track, a bad capacity, a bad deadline, a long event name', async () => {
    for (const body of [
      { trackId: 'no-such-track' },
      { capacity: 0 },
      { capacity: 101 },
      { closesAt: inMinutes(0.5) },
      { closesAt: inMinutes(31 * 24 * 60) },
      { eventName: 'x'.repeat(101) },
    ]) {
      const res = await openAs(userA, body);
      expect(res.status, JSON.stringify(body)).toBe(400);
      expect(res.body.error).toBeTruthy();
    }
  });

  it('refuses an unknown field — including a team, which only the session decides', async () => {
    const res = await openAs(userA, { team: 'Beta Racing' });
    expect(res.status).toBe(400);
    expect(res.body.error).toMatch(/"team"/);
  });

  it('503 for a user without a team, as a race upload answers', async () => {
    const res = await openAs({ ...userA, team: null });
    expect(res.status).toBe(503);
  });
});

describe('the director watches and changes it', () => {
  it('lists the team’s registrations and reads one with its names', async () => {
    const { body: r } = await openAs(userA);
    store.addEntry(r.code, { name: 'Ada', source: 'public' });
    const list = await request(appAs(userA)).get('/api/registrations');
    expect(list.body.registrations.map((x) => [x.id, x.taken])).toEqual([[r.id, 1]]);
    expect(list.body.registrations[0].entries).toBeUndefined();
    const one = await request(appAs(userA)).get(`/api/registrations/${r.id}`);
    expect(one.body.entries.map((e) => [e.name, e.source])).toEqual([['Ada', 'public']]);
  });

  it('closes now; extends only to a later deadline and only while open', async () => {
    const { body: r } = await openAs(userA);
    const app = appAs(userA);
    const longer = await request(app)
      .post(`/api/registrations/${r.id}/extend`)
      .send({ closesAt: inMinutes(60) });
    expect(longer.status).toBe(200);
    const earlier = await request(app)
      .post(`/api/registrations/${r.id}/extend`)
      .send({ closesAt: inMinutes(30) });
    expect(earlier.status).toBe(400);
    const closed = await request(app).post(`/api/registrations/${r.id}/close`);
    expect(closed.body.state).toBe('closed');
    const afterClose = await request(app)
      .post(`/api/registrations/${r.id}/extend`)
      .send({ closesAt: inMinutes(90) });
    expect(afterClose.status).toBe(409);
  });

  it('removes one name, then deletes the registration', async () => {
    const { body: r } = await openAs(userA);
    store.addEntry(r.code, { name: 'Ada', source: 'public' });
    store.addEntry(r.code, { name: 'Bob', source: 'public' });
    const app = appAs(userA);
    const ada = (await request(app).get(`/api/registrations/${r.id}`)).body.entries[0];
    const after = await request(app).delete(`/api/registrations/${r.id}/entries/${ada.id}`);
    expect(after.body.entries.map((e) => e.name)).toEqual(['Bob']);
    expect((await request(app).delete(`/api/registrations/${r.id}/entries/${ada.id}`)).status).toBe(
      404
    );
    expect((await request(app).delete(`/api/registrations/${r.id}`)).status).toBe(204);
    expect((await request(app).get(`/api/registrations/${r.id}`)).status).toBe(404);
  });
});

// ★ THE TEAM BOUNDARY, ASKED BY DOING. Every route, as a member of another team: NOT FOUND, and the
// registration is exactly as it was afterwards.
describe('another team can neither see nor change it', () => {
  it('404 from every route, and nothing changed', async () => {
    const { body: r } = await openAs(userA);
    store.addEntry(r.code, { name: 'Ada', source: 'public' });
    const entryId = store.get(r.id, userA.team).entries[0].id;
    const b = appAs(userB);
    expect((await request(b).get('/api/registrations')).body.registrations).toEqual([]);
    const attempts = [
      request(b).get(`/api/registrations/${r.id}`),
      request(b).post(`/api/registrations/${r.id}/close`),
      request(b)
        .post(`/api/registrations/${r.id}/extend`)
        .send({ closesAt: inMinutes(60) }),
      request(b).post(`/api/registrations/${r.id}/raced`),
      request(b).delete(`/api/registrations/${r.id}/entries/${entryId}`),
      request(b).delete(`/api/registrations/${r.id}`),
    ];
    for (const res of await Promise.all(attempts)) {
      expect(res.status, `${res.req.method} ${res.req.path}`).toBe(404);
      expect(JSON.stringify(res.body)).not.toContain('Ada');
    }
    const unchanged = store.get(r.id, userA.team);
    expect(unchanged).toMatchObject({
      state: 'open',
      taken: 1,
      closesAt: r.closesAt,
      racedAt: null,
    });
  });
});

// ★ POST /:id/raced (follow-up 2, the owner's decision of 2026-10-22). What breaks if this is
// deleted: the route could stop marking, or a second race could move the time the card shows.
describe('marking it raced', () => {
  it('marks an open or a closed registration once; a second call keeps the first time', async () => {
    const app = appAs(userA);
    const { body: r } = await openAs(userA);
    expect(r.racedAt).toBeNull();
    const first = await request(app).post(`/api/registrations/${r.id}/raced`);
    expect(first.status).toBe(200);
    expect(Date.parse(first.body.racedAt)).not.toBeNaN();
    await new Promise((done) => setTimeout(done, 5)); // a later clock, so a moved time would show
    const second = await request(app).post(`/api/registrations/${r.id}/raced`);
    expect(second.body.racedAt).toBe(first.body.racedAt);
    // The list and the single view both carry it.
    const list = (await request(app).get('/api/registrations')).body.registrations;
    expect(list.find((x) => x.id === r.id).racedAt).toBe(first.body.racedAt);
    // A closed registration is marked too.
    const { body: c } = await openAs(userA);
    await request(app).post(`/api/registrations/${c.id}/close`);
    const closed = await request(app).post(`/api/registrations/${c.id}/raced`);
    expect(closed.body).toMatchObject({ state: 'closed' });
    expect(closed.body.racedAt).not.toBeNull();
  });

  it('an unknown id is 404', async () => {
    const res = await request(appAs(userA)).post('/api/registrations/no-such-id/raced');
    expect(res.status).toBe(404);
  });

  // Standalone is untouched by the website rule (the owner, 2026-12-07, evening): a real
  // registration is deleted, raced or not.
  it('standalone: a real registration is deleted, before and after a race', async () => {
    const app = appAs(userA);
    const { body: fresh } = await openAs(userA);
    expect((await request(app).delete(`/api/registrations/${fresh.id}`)).status).toBe(204);
    const { body: raced } = await openAs(userA);
    await request(app).post(`/api/registrations/${raced.id}/raced`);
    expect((await request(app).delete(`/api/registrations/${raced.id}`)).status).toBe(204);
    expect((await request(app).get(`/api/registrations/${raced.id}`)).status).toBe(404);
  });
});

// WEBSITE-EXTRAS-1 piece 7a: "Show on the website" does not exist in standalone (the default mode
// here): the create refuses the field, the view never names it, and the toggle route falls through
// to whatever answers an unknown route.
describe('standalone: no "Show on the website"', () => {
  it('the create refuses showOnWebsite, and the view has no such key', async () => {
    const refused = await openAs(userA, { showOnWebsite: true });
    expect(refused.status).toBe(400);
    expect(refused.body.error).toMatch(/"showOnWebsite"/);
    const plain = await openAs(userA);
    expect(plain.body).not.toHaveProperty('showOnWebsite');
  });

  it('POST /:id/website is not a route there (404)', async () => {
    const reg = (await openAs(userA)).body;
    const res = await request(appAs(userA)).post(`/api/registrations/${reg.id}/website`).send({
      show: true,
    });
    expect(res.status).toBe(404);
  });
});
