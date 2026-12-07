// ============================================================
// File:        WebsiteBackLink.test.jsx
// Path:        client/src/components/WebsiteBackLink/WebsiteBackLink.test.jsx
// Project:     RaceArena — WEBSITE-CONTRACT-2 piece 1 and D7 (the owner, 2026-12-07)
// Created:     2026-12-07
// Description: The way back to the website (the website's GAME-INTEGRATION.md §8):
//                · standalone renders nothing, on every screen;
//                · website mode: "← Seasonal Entertainment", a plain link to the root-relative
//                  /games, same tab (no target, no rel), a 44 px target;
//                · D7: in the free corner on sign-in and results; in a thin strip on every
//                  other screen (setup, registrations, join, Dev Screen, both editors, ...);
//                  nothing on the race screen and the start ceremony (both are /race).
// ============================================================

import { render, screen, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { backLinkPlacement, SCREENS_WITH_ROOM, SCREENS_WITHOUT_LINK } from './backLinkRoom.js';

afterEach(cleanup);

async function renderAt(mode, path) {
  vi.resetModules();
  globalThis.__RA_RUNTIME_CONFIG__ =
    mode === 'website'
      ? { apiBaseUrl: '/games/race', basePath: '/games/race', mode: 'website' }
      : { mode: 'standalone' };
  const { default: WebsiteBackLink } = await import('./WebsiteBackLink.jsx');
  render(
    <MemoryRouter initialEntries={[path]}>
      <WebsiteBackLink />
    </MemoryRouter>
  );
}

const STRIP_SCREENS = [
  '/setup',
  '/join/Ab3_-xYz0123456789AbCd',
  '/dev',
  '/track-editor',
  '/racer-editor',
  '/diagnose-distribution',
  '/legal-notice',
  '/privacy',
];
const CORNER_SCREENS = ['/login', '/results'];
const ALL_SCREENS = ['/', ...CORNER_SCREENS, ...STRIP_SCREENS, '/race'];

describe('WebsiteBackLink', () => {
  it('★ standalone: nothing, on every screen', async () => {
    for (const path of ALL_SCREENS) {
      await renderAt('standalone', path);
      expect(screen.queryByTestId('website-back-link')).toBeNull();
      cleanup();
    }
  });

  it('★ website mode: "← Seasonal Entertainment" to /games, same tab', async () => {
    await renderAt('website', '/login');
    const link = screen.getByTestId('website-back-link');
    expect(link.tagName).toBe('A');
    expect(link.textContent).toBe('← Seasonal Entertainment');
    expect(link.getAttribute('href')).toBe('/games');
    expect(link.hasAttribute('target')).toBe(false);
    expect(link.hasAttribute('rel')).toBe(false);
  });

  it('★ D7: a strip on every screen without a free corner, in the page flow', async () => {
    for (const path of STRIP_SCREENS) {
      await renderAt('website', path);
      const strip = screen.queryByTestId('website-back-strip');
      expect([path, strip !== null]).toEqual([path, true]);
      const link = screen.getByTestId('website-back-link');
      expect(strip.contains(link)).toBe(true);
      expect(link.getAttribute('href')).toBe('/games');
      expect(link.hasAttribute('target')).toBe(false);
      cleanup();
    }
  });

  it('the corner on sign-in and results, no strip there', async () => {
    for (const path of CORNER_SCREENS) {
      await renderAt('website', path);
      expect(screen.getByTestId('website-back-link')).not.toBeNull();
      expect(screen.queryByTestId('website-back-strip')).toBeNull();
      cleanup();
    }
    expect(SCREENS_WITH_ROOM).toEqual(['/login', '/results']);
  });

  it('★ the race screen and the start ceremony (/race): no link and no strip', async () => {
    for (const path of ['/race', '/race/']) {
      await renderAt('website', path);
      expect(screen.queryByTestId('website-back-link')).toBeNull();
      expect(screen.queryByTestId('website-back-strip')).toBeNull();
      cleanup();
    }
    expect(SCREENS_WITHOUT_LINK).toEqual(['/race']);
    expect(backLinkPlacement('/race')).toBe('none');
  });

  it('standalone: no strip either, on every screen', async () => {
    for (const path of ALL_SCREENS) {
      await renderAt('standalone', path);
      expect(screen.queryByTestId('website-back-strip')).toBeNull();
      cleanup();
    }
  });

  it('a 44 px target, in the corner and in the strip', () => {
    const css = readFileSync(join(import.meta.dirname, 'WebsiteBackLink.module.css'), 'utf8');
    for (const cls of ['backLink', 'stripLink']) {
      const rule = css.match(new RegExp(`\\.${cls}\\s*\\{([^}]*)\\}`))[1];
      expect([cls, /min-height:\s*44px/.test(rule)]).toEqual([cls, true]);
    }
    const strip = css.match(/\.strip\s*\{([^}]*)\}/)[1];
    expect(strip).not.toMatch(/position:\s*(fixed|absolute)/); // in the flow: the page moves down
  });
});
