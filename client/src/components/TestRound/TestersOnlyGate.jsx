// ============================================================
// File:        TestersOnlyGate.jsx
// Path:        client/src/components/TestRound/TestersOnlyGate.jsx
// Project:     RaceArena — WEBSITE-CONTRACT-2 piece 3 (the website's GAME-INTEGRATION.md §4)
// Created:     2026-12-07
// Description: "Coming soon" in place of a page, while the race's card on the website is "Coming
//              soon" and the visitor is not a tester, a host or an admin. WEBSITE MODE ONLY:
//              standalone renders its children and asks nothing.
//
// ── WHERE, AND WHY ONLY THERE ──────────────────────────────────────────────────────────────────
// App.jsx wraps the two pages a plain member or a guest can reach: the sign-in screen (where a
// member without director rights lands) and the join page. Every other screen is a director's,
// reached only by a host or an admin, who may always enter. The SERVER is the guard: the join
// routes refuse with 403 TESTERS_ONLY on their own (server/src/routes/join.js); this page only
// says so instead of showing a form that would be refused.
//
// ── THE ANSWER ─────────────────────────────────────────────────────────────────────────────────
// GET <base>/api/website/access (public): { mayEnter, testersOnly }. Until it answers nothing is
// drawn, so a non-tester never sees the page flash. If it cannot be read the page is shown: the
// server still refuses what the visitor may not do. It is asked again every ASK_AGAIN_MS — the
// server reads the season feed at most once a minute — so a page left open turns to "Coming soon"
// (and back) within about a minute of the website's switch.
// ============================================================

import { useEffect, useState } from 'react';
import { SITE_MODE } from '../../modules/runtimeMarker.js';
import { fetchWebsiteAccess } from '../../services/registrationApi.js';
import styles from '../../screens/Auth/Auth.module.css';

/** How often an open page asks again: the season feed's own once-a-minute pace. */
export const ASK_AGAIN_MS = 60_000;

/** The notice's sentence, also the server's refusal's meaning (TESTERS_ONLY). */
export const COMING_SOON_TEXT = 'The race is open to its testers only for now. Check back soon.';

/** @param {{ children: import('react').ReactNode }} props */
export default function TestersOnlyGate({ children }) {
  if (SITE_MODE !== 'website') return children;
  return <WebsiteGate>{children}</WebsiteGate>;
}

/** Its own component so standalone calls no hook and sends no request. */
function WebsiteGate({ children }) {
  const [state, setState] = useState('asking'); // 'asking' | 'enter' | 'coming-soon'
  useEffect(() => {
    let cancelled = false;
    const ask = () =>
      fetchWebsiteAccess()
        .then((a) => !cancelled && setState(a?.mayEnter === false ? 'coming-soon' : 'enter'))
        // A failed read after an answer keeps that answer; before one, the page is shown.
        .catch(() => !cancelled && setState((s) => (s === 'asking' ? 'enter' : s)));
    ask();
    const again = setInterval(ask, ASK_AGAIN_MS);
    return () => {
      cancelled = true;
      clearInterval(again);
    };
  }, []);
  if (state === 'asking') return null;
  if (state === 'enter') return children;
  return <ComingSoonNotice />;
}

/** The notice itself, in the sign-in screen's card. */
export function ComingSoonNotice() {
  return (
    <div className={styles.screen} data-testid="testers-only-notice">
      <div className={styles.card}>
        <div className={styles.logo}>
          Race<span>Arena</span>
        </div>
        <h1 className={styles.title}>Coming soon</h1>
        <p className={styles.hint}>{COMING_SOON_TEXT}</p>
      </div>
    </div>
  );
}
