// ============================================================
// File:        RegistrationPanel.website.test.jsx
// Path:        client/src/screens/SetupScreen/RegistrationPanel.website.test.jsx
// Project:     RaceArena — WEBSITE-EMBED-1 piece 4
// Created:     2026-11-11
// Description: The director's registration panel in website mode (the server's runtime marker
//              says so, set before the panel is imported): the form asks who may join — "Website
//              members only" (the default) or "Anyone with the link" — and sends it; the list marks
//              a member's entry "from the website"; the join link carries the base path; and
//              (piece 6) "Use these players" hands the entries over, so the race knows its members.
//              WEBSITE-EXTRAS-1 piece 7a: "Show on the website" — ON by default on the form and
//              sent (the owner's decision of 2026-11-13), in the "Who may join" choices' own
//              group; on an open registration's detail it toggles; not on a closed one.
//              WEBSITE-EXTRAS-1 piece 7b: the website chat's "Chat" button below the list and below
//              a registration's detail, closed until clicked, and NOT while the full-screen QR
//              stage (shown to an audience) is up.
//              WEBSITE-CONTRACT-2 piece 3: "Test round" — OFF by default and sent; the TEST badge
//              on a test round's card and detail; "Use these players" hands `testRound` on; an
//              admin's delete of one test round and of all, each behind a confirmation.
//              Standalone is RegistrationPanel.test.jsx, which runs unchanged and never sees the
//              choice.
// ============================================================

import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';

globalThis.__RA_RUNTIME_CONFIG__ = {
  apiBaseUrl: '/games/race',
  basePath: '/games/race',
  mode: 'website',
};

const api = {
  listRegistrations: vi.fn(),
  createRegistration: vi.fn(),
  fetchRegistration: vi.fn(),
  closeRegistration: vi.fn(),
  extendRegistration: vi.fn(),
  removeRegistrationEntry: vi.fn(),
  setShowOnWebsite: vi.fn(),
  deleteRegistration: vi.fn(),
  deleteTestRound: vi.fn(),
  deleteAllTestRounds: vi.fn(),
};
vi.mock('../../services/registrationApi.js', () =>
  Object.fromEntries(Object.keys(api).map((k) => [k, (...a) => api[k](...a)]))
);
vi.mock('../../modules/track-editor/trackStorage.js', () => ({
  getTrack: (id) => ({ 'geo-closed': { closed: true } })[id] ?? null,
}));

const { default: RegistrationPanel } = await import('./RegistrationPanel.jsx');

const TRACKS = [{ id: 'dirt-oval', name: 'Dirt Oval', geometryId: 'geo-closed' }];
const registration = (over = {}) => ({
  id: 'r1',
  code: 'Ab3_-xYz0123456789AbCd',
  trackId: 'dirt-oval',
  trackName: 'Dirt Oval',
  capacity: 40,
  eventName: null,
  state: 'open',
  closesAt: new Date(Date.now() + 15 * 60_000).toISOString(),
  taken: 2,
  placesLeft: 38,
  websiteAccess: 'members',
  showOnWebsite: false,
  entries: [
    { id: 'e1', name: 'Mia Member', source: 'website', externalId: 'm-1' },
    { id: 'e2', name: 'Walk-in', source: 'public' },
  ],
  ...over,
});

function renderPanel(onUsePlayers = vi.fn(), { isAdmin = false } = {}) {
  render(
    <RegistrationPanel
      tracks={TRACKS}
      raceDefaults={{}}
      selectedTrackId="dirt-oval"
      onUsePlayers={onUsePlayers}
      isAdmin={isAdmin}
    />
  );
}

beforeEach(() => {
  for (const fn of Object.values(api)) fn.mockReset();
  api.listRegistrations.mockResolvedValue([]);
});

describe('RegistrationPanel in website mode', () => {
  it('★ asks who may join, "Website members only" by default, and sends the choice', async () => {
    api.createRegistration.mockResolvedValue(registration({ entries: [], taken: 0 }));
    renderPanel();
    await screen.findByText('No registrations yet.');
    expect(screen.getByLabelText('Website members only').checked).toBe(true);
    expect(screen.getByLabelText('Anyone with the link').checked).toBe(false);
    fireEvent.click(screen.getByLabelText('Anyone with the link'));
    fireEvent.click(screen.getByRole('button', { name: 'Open registration' }));
    await screen.findByTestId('registration-view');
    expect(api.createRegistration.mock.calls[0][0]).toMatchObject({ websiteAccess: 'anyone' });
  });

  it('marks a member’s entry "from the website", and the link carries the base path', async () => {
    api.listRegistrations.mockResolvedValue([registration()]);
    api.fetchRegistration.mockResolvedValue(registration());
    renderPanel();
    await screen.findByTestId('registration-view');
    const names = screen.getByTestId('registration-names');
    expect(names.textContent).toContain('Mia Member (from the website)');
    expect(names.textContent).not.toContain('Walk-in (from the website)');
    expect(screen.getByTestId('registration-link').textContent).toMatch(
      /\/games\/race\/join\/Ab3_-xYz0123456789AbCd$/
    );
  });

  it('★ "Use these players" hands the entries over too, so the race knows its members (piece 6)', async () => {
    const closed = registration({ state: 'closed' });
    api.listRegistrations.mockResolvedValue([closed]);
    api.fetchRegistration.mockResolvedValue(closed);
    const onUsePlayers = vi.fn();
    renderPanel(onUsePlayers);
    // A closed registration is opened from its card, as in the standalone panel test.
    fireEvent.click(await screen.findByRole('button', { name: /^Open registration 1/ }));
    await screen.findByTestId('registration-view');
    fireEvent.click(screen.getByRole('button', { name: 'Use these players' }));
    expect(onUsePlayers.mock.calls[0][0].entries).toEqual(closed.entries);
  });

  it('★ piece 7a: "Show on the website" is ON by default on the form, and is sent', async () => {
    api.createRegistration.mockResolvedValue(registration({ entries: [], taken: 0 }));
    renderPanel();
    await screen.findByText('No registrations yet.');
    const box = screen.getByTestId('registration-show-on-website');
    expect(box.checked).toBe(true);
    fireEvent.click(screen.getByRole('button', { name: 'Open registration' }));
    await screen.findByTestId('registration-view');
    expect(api.createRegistration.mock.calls[0][0]).toMatchObject({ showOnWebsite: true });
  });

  it('★ piece 7a: drawn as the "Who may join" choices — their group, their label class, a hint', async () => {
    renderPanel();
    await screen.findByText('No registrations yet.');
    const label = screen.getByTestId('registration-show-on-website').closest('label');
    const radio = screen.getByRole('radio', { name: 'Website members only' }).closest('label');
    expect(label.textContent).toBe('Show on the website');
    expect(label.className).toBe(radio.className);
    expect(label.parentElement.className).toBe(radio.parentElement.className);
    expect(
      screen.getByText("The website's home page and games page list it while it is open.")
    ).toBeTruthy();
  });

  it('★ piece 7a: unticked on the form, it is sent as false', async () => {
    api.createRegistration.mockResolvedValue(registration({ entries: [], taken: 0 }));
    renderPanel();
    await screen.findByText('No registrations yet.');
    fireEvent.click(screen.getByTestId('registration-show-on-website'));
    fireEvent.click(screen.getByRole('button', { name: 'Open registration' }));
    await screen.findByTestId('registration-view');
    expect(api.createRegistration.mock.calls[0][0]).toMatchObject({ showOnWebsite: false });
  });

  it('★ piece 7a: on an open registration it toggles through the server', async () => {
    api.listRegistrations.mockResolvedValue([registration()]);
    api.fetchRegistration.mockResolvedValue(registration());
    api.setShowOnWebsite.mockResolvedValue(registration({ showOnWebsite: true }));
    renderPanel();
    await screen.findByTestId('registration-view');
    const box = screen.getByTestId('registration-show-on-website');
    expect(box.checked).toBe(false);
    fireEvent.click(box);
    expect(api.setShowOnWebsite).toHaveBeenCalledWith('r1', true);
    await vi.waitFor(() =>
      expect(screen.getByTestId('registration-show-on-website').checked).toBe(true)
    );
  });

  it('piece 7a: a closed registration shows no such box', async () => {
    const closed = registration({ state: 'closed' });
    api.listRegistrations.mockResolvedValue([closed]);
    api.fetchRegistration.mockResolvedValue(closed);
    renderPanel();
    fireEvent.click(await screen.findByRole('button', { name: /^Open registration 1/ }));
    await screen.findByTestId('registration-view');
    expect(screen.queryByTestId('registration-show-on-website')).toBeNull();
  });

  it('★ piece 7b: the "Chat" button is below the list, after the form, closed until clicked', async () => {
    renderPanel();
    await screen.findByText('No registrations yet.');
    const toggle = screen.getByTestId('website-chat-toggle');
    const form = screen.getByRole('form', { name: 'Open registration' });
    expect(form.compareDocumentPosition(toggle) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(screen.queryByTestId('website-chat')).toBeNull();
    fireEvent.click(toggle);
    expect(screen.getByTestId('website-chat').getAttribute('src')).toBe(
      '/embed/chat?room=race&theme=auto'
    );
  });

  it("★ piece 7b: below a registration's detail — and gone while the QR stage is shown", async () => {
    api.listRegistrations.mockResolvedValue([registration()]);
    api.fetchRegistration.mockResolvedValue(registration());
    renderPanel();
    await screen.findByTestId('registration-view');
    fireEvent.click(screen.getByTestId('website-chat-toggle'));
    expect(screen.getByTestId('website-chat')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Show QR full screen' }));
    await screen.findByTestId('qr-stage');
    expect(screen.queryByTestId('website-chat')).toBeNull();
    expect(screen.queryByTestId('website-chat-toggle')).toBeNull();
  });
});

describe('RegistrationPanel in website mode: test rounds (WEBSITE-CONTRACT-2 piece 3)', () => {
  it('★ "Test round" is OFF by default and sent as false; ticked, it is sent as true', async () => {
    api.createRegistration.mockResolvedValue(registration({ entries: [], taken: 0 }));
    renderPanel();
    await screen.findByText('No registrations yet.');
    const box = screen.getByTestId('registration-test-round');
    expect(box.checked).toBe(false);
    fireEvent.click(screen.getByRole('button', { name: 'Open registration' }));
    await screen.findByTestId('registration-view');
    expect(api.createRegistration.mock.calls[0][0]).toMatchObject({ testRound: false });
  });

  it('ticked, the form sends testRound: true', async () => {
    api.createRegistration.mockResolvedValue(registration({ entries: [], taken: 0 }));
    renderPanel();
    await screen.findByText('No registrations yet.');
    fireEvent.click(screen.getByTestId('registration-test-round'));
    fireEvent.click(screen.getByRole('button', { name: 'Open registration' }));
    await screen.findByTestId('registration-view');
    expect(api.createRegistration.mock.calls[0][0]).toMatchObject({ testRound: true });
  });

  it('★ a test round carries TEST on its card and its detail; a real one on neither', async () => {
    const test = registration({ id: 't1', state: 'closed', testRound: true });
    const real = registration({ id: 'r2', state: 'closed' });
    api.listRegistrations.mockResolvedValue([test, real]);
    api.fetchRegistration.mockResolvedValue(test);
    const onUsePlayers = vi.fn();
    renderPanel(onUsePlayers);
    const cards = await screen.findAllByTestId('registration-card');
    expect(cards[0].querySelector('[data-testid="test-badge"]').textContent).toBe('TEST');
    expect(cards[1].querySelector('[data-testid="test-badge"]')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: /^Open registration 1/ }));
    const view = await screen.findByTestId('registration-view');
    expect(view.querySelector('[data-testid="test-badge"]')).not.toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Use these players' }));
    expect(onUsePlayers.mock.calls[0][0]).toMatchObject({ id: 't1', testRound: true });
  });

  it('★ an admin deletes one test round, and all of them, each only after confirming', async () => {
    const test = registration({ id: 't1', testRound: true });
    api.listRegistrations.mockResolvedValue([test]);
    api.fetchRegistration.mockResolvedValue(test);
    api.deleteTestRound.mockResolvedValue({ registrations: 1, races: 0 });
    api.deleteAllTestRounds.mockResolvedValue({ registrations: 0, races: 0 });
    const confirm = vi.spyOn(window, 'confirm');
    renderPanel(vi.fn(), { isAdmin: true });
    await screen.findByTestId('registration-view');
    confirm.mockReturnValueOnce(false);
    fireEvent.click(screen.getByTestId('delete-test-round'));
    expect(api.deleteTestRound).not.toHaveBeenCalled();
    confirm.mockReturnValueOnce(true);
    fireEvent.click(screen.getByTestId('delete-test-round'));
    await vi.waitFor(() => expect(api.deleteTestRound).toHaveBeenCalledWith('t1'));
    const all = await screen.findByTestId('delete-all-test-rounds');
    confirm.mockReturnValueOnce(false);
    fireEvent.click(all);
    expect(api.deleteAllTestRounds).not.toHaveBeenCalled();
    confirm.mockReturnValueOnce(true);
    fireEvent.click(all);
    await vi.waitFor(() => expect(api.deleteAllTestRounds).toHaveBeenCalledTimes(1));
    confirm.mockRestore();
  });

  it('no delete of test rounds for a director who is not an admin, nor on a real round', async () => {
    api.listRegistrations.mockResolvedValue([registration({ testRound: true })]);
    api.fetchRegistration.mockResolvedValue(registration({ testRound: true }));
    renderPanel();
    await screen.findByTestId('registration-view');
    expect(screen.queryByTestId('delete-test-round')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: '← Back to all registrations' }));
    await screen.findByTestId('registration-list');
    expect(screen.queryByTestId('delete-all-test-rounds')).toBeNull();
  });

  it('an admin on a REAL round sees no "Delete test round"', async () => {
    api.listRegistrations.mockResolvedValue([registration()]);
    api.fetchRegistration.mockResolvedValue(registration());
    renderPanel(vi.fn(), { isAdmin: true });
    await screen.findByTestId('registration-view');
    expect(screen.queryByTestId('delete-test-round')).toBeNull();
  });
});

// The owner's decision of 2026-12-07, evening, which replaces D8: in website mode only a test round
// offers "Delete registration"; a real one shows a short line in its place, raced or not.
describe('RegistrationPanel in website mode: only a test round can be deleted (2026-12-07, evening)', () => {
  it('a real registration before any race: no button, the "Kept" line instead', async () => {
    api.listRegistrations.mockResolvedValue([registration()]);
    api.fetchRegistration.mockResolvedValue(registration());
    renderPanel();
    await screen.findByTestId('registration-view');
    expect(screen.queryByRole('button', { name: 'Delete registration' })).toBeNull();
    expect(screen.getByTestId('registration-kept').textContent).toBe(
      'Kept: only test rounds can be deleted.'
    );
  });

  it('a real registration a race was started from: no button either', async () => {
    const raced = registration({ racedAt: new Date().toISOString() });
    api.listRegistrations.mockResolvedValue([raced]);
    api.fetchRegistration.mockResolvedValue(raced);
    renderPanel(vi.fn(), { isAdmin: true });
    await screen.findByTestId('registration-view');
    expect(screen.queryByRole('button', { name: 'Delete registration' })).toBeNull();
    expect(screen.getByTestId('registration-kept')).toBeTruthy();
  });

  it('a test round offers the button, before and after a race', async () => {
    for (const racedAt of [null, new Date().toISOString()]) {
      const test = registration({ testRound: true, racedAt });
      api.listRegistrations.mockResolvedValue([test]);
      api.fetchRegistration.mockResolvedValue(test);
      renderPanel(vi.fn(), { isAdmin: true });
      await screen.findByTestId('registration-view');
      expect(screen.getByRole('button', { name: 'Delete registration' })).toBeTruthy();
      expect(screen.queryByTestId('registration-kept')).toBeNull();
      cleanup();
    }
  });
});
