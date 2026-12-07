// ============================================================
// File:        health.integration.test.js
// Path:        server/src/website/health.integration.test.js
// Project:     RaceArena — WEBSITE-CONTRACT-2 piece 4 (the website's GAME-INTEGRATION.md §6)
// Created:     2026-12-07
// Description: The health address the website's `game_health_path` names: the real app in WEBSITE
//              mode under /games/race answers `GET /games/race/api/health` (and HEAD) with 200 and
//              `status: "ok"` to a caller with NO cookie and no proxy headers — the website's
//              server asks it directly. The root `/api/health` is not this route there (404).
//              Standalone's health is health.test.js and basePath.integration.test.js, unchanged.
// ============================================================

import { describe, it, expect, beforeAll, afterAll, vi } from 'vitest';
import request from 'supertest';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import os from 'node:os';
import { randomBytes } from 'node:crypto';

const BASE = '/games/race';
let dir, app;

beforeAll(async () => {
  dir = mkdtempSync(join(os.tmpdir(), 'ra-website-health-'));
  const secretFile = join(dir, 'proxy-secret');
  const tokenFile = join(dir, 'sync-token');
  writeFileSync(secretFile, randomBytes(24).toString('base64url'), { mode: 0o600 });
  writeFileSync(tokenFile, randomBytes(24).toString('base64url'), { mode: 0o600 });
  vi.resetModules();
  vi.stubEnv('RA_MODE', 'website');
  vi.stubEnv('RA_BASE_PATH', BASE);
  vi.stubEnv('RA_WEBSITE_PROXY_SECRET_FILE', secretFile);
  vi.stubEnv('RA_WEBSITE_TRUSTED_PROXIES', '127.0.0.1/32, ::1');
  vi.stubEnv('RA_WEBSITE_FEED_URL', 'http://127.0.0.1:9');
  vi.stubEnv('RA_WEBSITE_SYNC_TOKEN_FILE', tokenFile);
  const { createApp } = await import('../app.js');
  app = createApp();
}, 30_000);
afterAll(() => {
  vi.unstubAllEnvs();
  rmSync(dir, { recursive: true, force: true });
});

describe('website mode: the health address under the base path', () => {
  it('★ GET /games/race/api/health answers 200 "ok" without a cookie', async () => {
    const res = await request(app).get(`${BASE}/api/health`);
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
    expect(res.body.build).toBeDefined();
  });

  it('HEAD answers 200 too', async () => {
    expect((await request(app).head(`${BASE}/api/health`)).status).toBe(200);
  });

  it('the root /api/health is not this route', async () => {
    expect((await request(app).get('/api/health')).status).toBe(404);
  });
});
