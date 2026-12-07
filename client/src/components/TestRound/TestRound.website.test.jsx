// ============================================================
// File:        TestRound.website.test.jsx
// Path:        client/src/components/TestRound/TestRound.website.test.jsx
// Project:     RaceArena — WEBSITE-CONTRACT-2 piece 3
// Created:     2026-12-07
// Description: Test rounds on the client:
//                · TestersOnlyGate: standalone renders the page and asks nothing; website mode shows
//                  "Coming soon" in place of the page when the server says mayEnter false, the page
//                  when true, the page when the question fails; it asks again once a minute;
//                · the join page: "Coming soon" on the server's 403, and TEST beside a test round's
//                  title (none on a real round);
//                · TestBadge: nothing unless `show`.
//              The server's own rules are server/src/website/testRounds*.test.js.
// ============================================================

import { render, screen, cleanup, act } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

const api = { fetchWebsiteAccess: vi.fn(), fetchJoinInfo: vi.fn(), joinRegistration: vi.fn() };
vi.mock('../../services/registrationApi.js', () =>
  Object.fromEntries(Object.keys(api).map((k) => [k, (...a) => api[k](...a)]))
);
vi.mock('../../modules/legal/useLegalPages.js', async (importOriginal) => ({
  ...(await importOriginal()),
  useLegalPages: () => null,
}));

function setMode(mode) {
  vi.resetModules();
  globalThis.__RA_RUNTIME_CONFIG__ =
    mode === 'website'
      ? { apiBaseUrl: '/games/race', basePath: '/games/race', mode: 'website' }
      : { mode: 'standalone' };
}

async function renderGate(mode) {
  setMode(mode);
  const { default: TestersOnlyGate } = await import('./TestersOnlyGate.jsx');
  render(
    <TestersOnlyGate>
      <p data-testid="the-page">the page</p>
    </TestersOnlyGate>
  );
}

beforeEach(() => {
  for (const fn of Object.values(api)) fn.mockReset();
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe('TestersOnlyGate', () => {
  it('★ standalone: the page, and no question asked', async () => {
    await renderGate('standalone');
    expect(screen.getByTestId('the-page')).toBeTruthy();
    expect(api.fetchWebsiteAccess).not.toHaveBeenCalled();
  });

  it('★ website mode, not allowed in: "Coming soon" in place of the page', async () => {
    api.fetchWebsiteAccess.mockResolvedValue({ mayEnter: false, testersOnly: true });
    await renderGate('website');
    expect(await screen.findByTestId('testers-only-notice')).toBeTruthy();
    expect(screen.getByRole('heading', { name: 'Coming soon' })).toBeTruthy();
    expect(screen.queryByTestId('the-page')).toBeNull();
  });

  it('website mode, allowed in: the page', async () => {
    api.fetchWebsiteAccess.mockResolvedValue({ mayEnter: true, testersOnly: true });
    await renderGate('website');
    expect(await screen.findByTestId('the-page')).toBeTruthy();
  });

  it('a failed question shows the page (the server still refuses what it must)', async () => {
    api.fetchWebsiteAccess.mockRejectedValue(new Error('unreachable'));
    await renderGate('website');
    expect(await screen.findByTestId('the-page')).toBeTruthy();
  });

  it('asks again once a minute, so an open page turns to "Coming soon"', async () => {
    vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval'] });
    api.fetchWebsiteAccess.mockResolvedValue({ mayEnter: true, testersOnly: false });
    await renderGate('website');
    expect(await screen.findByTestId('the-page')).toBeTruthy();
    api.fetchWebsiteAccess.mockResolvedValue({ mayEnter: false, testersOnly: true });
    await act(async () => {
      vi.advanceTimersByTime(60_000);
    });
    expect(await screen.findByTestId('testers-only-notice')).toBeTruthy();
    expect(api.fetchWebsiteAccess).toHaveBeenCalledTimes(2);
  });
});

const CODE = 'Ab3_-xYz0123456789AbCd';
const info = (over = {}) => ({
  eventName: 'Tryout',
  trackName: 'Dirt Oval',
  capacity: 20,
  placesLeft: 12,
  state: 'open',
  closesAt: new Date(Date.now() + 14 * 60_000).toISOString(),
  you: null,
  websiteAccess: 'members',
  member: { displayName: 'Tess Tester' },
  ...over,
});

async function renderJoin() {
  setMode('website');
  const { default: JoinPage } = await import('../../screens/Join/JoinPage.jsx');
  render(
    <MemoryRouter initialEntries={[`/join/${CODE}`]}>
      <Routes>
        <Route path="/join/:code" element={<JoinPage />} />
      </Routes>
    </MemoryRouter>
  );
}

describe('the join page and test rounds', () => {
  it('★ the server refuses with 403 (testers only): "Coming soon"', async () => {
    api.fetchJoinInfo.mockRejectedValue(
      Object.assign(new Error('Coming soon. The race is open to its testers only for now.'), {
        status: 403,
      })
    );
    await renderJoin();
    expect(await screen.findByTestId('testers-only-notice')).toBeTruthy();
  });

  it('★ a test round carries TEST beside its title; a real round does not', async () => {
    api.fetchJoinInfo.mockResolvedValue(info({ testRound: true }));
    await renderJoin();
    const title = await screen.findByRole('heading', { name: /Tryout/ });
    expect(title.querySelector('[data-testid="test-badge"]').textContent).toBe('TEST');
    cleanup();
    api.fetchJoinInfo.mockResolvedValue(info());
    await renderJoin();
    await screen.findByRole('heading', { name: /Tryout/ });
    expect(screen.queryByTestId('test-badge')).toBeNull();
  });
});

describe('TestBadge', () => {
  it('nothing unless shown', async () => {
    const { default: TestBadge } = await import('./TestBadge.jsx');
    render(<TestBadge />);
    expect(screen.queryByTestId('test-badge')).toBeNull();
    render(<TestBadge show />);
    expect(screen.getByTestId('test-badge').textContent).toBe('TEST');
  });
});
