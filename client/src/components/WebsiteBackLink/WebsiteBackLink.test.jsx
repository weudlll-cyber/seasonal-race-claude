// ============================================================
// File:        WebsiteBackLink.test.jsx
// Path:        client/src/components/WebsiteBackLink/WebsiteBackLink.test.jsx
// Project:     RaceArena — WEBSITE-CONTRACT-2 piece 1
// Created:     2026-12-07
// Description: The way back to the website (the website's GAME-INTEGRATION.md §8):
//                · standalone renders nothing, on every screen;
//                · website mode: "← Seasonal Entertainment", a plain link to the root-relative
//                  /games, same tab (no target, no rel), a 44 px target;
//                · only on the screens measured to have room (backLinkRoom.js); none on the race
//                  screen, the setup screen or the Dev Screen.
// ============================================================

import { render, screen, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { hasRoomForBackLink, SCREENS_WITH_ROOM } from './backLinkRoom.js';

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

const ALL_SCREENS = [
  '/login',
  '/results',
  '/join/Ab3_-xYz0123456789AbCd',
  '/setup',
  '/race',
  '/dev',
];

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

  it('only where measured free: login and results; never the join page, the race or setup', async () => {
    for (const path of ALL_SCREENS) {
      await renderAt('website', path);
      const shown = screen.queryByTestId('website-back-link') !== null;
      expect([path, shown]).toEqual([path, hasRoomForBackLink(path)]);
      cleanup();
    }
    expect(SCREENS_WITH_ROOM).toEqual(['/login', '/results']);
    expect(hasRoomForBackLink('/race')).toBe(false);
    expect(hasRoomForBackLink('/setup')).toBe(false);
    expect(hasRoomForBackLink('/join/Ab3_-xYz0123456789AbCd')).toBe(false); // a phone's title
  });

  it('a 44 px target', () => {
    const css = readFileSync(join(import.meta.dirname, 'WebsiteBackLink.module.css'), 'utf8');
    expect(css).toMatch(/min-height:\s*44px/);
  });
});
