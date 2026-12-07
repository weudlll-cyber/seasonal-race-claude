// ============================================================
// File:        WebsiteBackLink.jsx
// Path:        client/src/components/WebsiteBackLink/WebsiteBackLink.jsx
// Project:     RaceArena — WEBSITE-CONTRACT-2 piece 1 (the owner's decision of 2026-12-07)
// Created:     2026-12-07
// Description: The way back to the Seasonal Entertainment website — "← Seasonal Entertainment",
//              small, at the top left, leading to the website's games page. WEBSITE MODE ONLY: in
//              standalone it renders nothing at all (the website's docs/GAME-INTEGRATION.md §8).
//
// ── WHAT THE WEBSITE ASKS, AND HOW THIS MEETS IT (§8) ──────────────────────────────────────────
//   · the text "← Seasonal Entertainment", at the top left of every screen;
//   · the ROOT-RELATIVE `/games`: the race runs under /games/race on the website's own origin, so
//     `/games` is the website's games page. A plain <a href>, NOT a router <Link>: the router's
//     basename (/games/race) would make a Link point inside the race. Same tab, no target, no popup;
//   · small, taking no play area, in the race's own styling, and a 44 px target (WCAG 2.5.5);
//   · standalone: not shown.
//
// ── WHERE IT IS DRAWN, AND WHERE NOT (the brief's rule) ────────────────────────────────────────
// App.jsx mounts it ONCE, above the routes, fixed to the top-left corner, over nothing. It is drawn
// ONLY on the screens whose top left was measured free at 1920x950, 1366x768 and 390x844
// (`SCREENS_WITH_ROOM`, backLinkRoom.js). A screen whose top left is taken by something the
// audience or the director needs does NOT get it — there or anywhere else on it — and is listed
// for the owner instead (reports/night/MORNING-WEBSITE-CONTRACT-2.md, piece 1, with the
// measurements and screenshots). An allowlist, not a blocklist: a screen added later shows no link until it has
// been measured, so the link can never land on top of something unmeasured.
// ============================================================

import { useLocation } from 'react-router-dom';
import { SITE_MODE } from '../../modules/runtimeMarker.js';
import { hasRoomForBackLink } from './backLinkRoom.js';
import styles from './WebsiteBackLink.module.css';

/** The website's games page, root-relative (the website's route `games`, its client/src/app/App.jsx). */
export const WEBSITE_GAMES_PATH = '/games';

/** The link's text, exactly as the website's §8 gives it. */
export const BACK_LINK_TEXT = '← Seasonal Entertainment';

/** The link, or nothing (standalone, or a screen without measured room). */
export default function WebsiteBackLink() {
  if (SITE_MODE !== 'website') return null;
  return <BackLinkWhereRoom />;
}

/** Its own component so standalone calls no router hook at all. */
function BackLinkWhereRoom() {
  const { pathname } = useLocation();
  if (!hasRoomForBackLink(pathname)) return null;
  return (
    <a className={styles.backLink} href={WEBSITE_GAMES_PATH} data-testid="website-back-link">
      {BACK_LINK_TEXT}
    </a>
  );
}
