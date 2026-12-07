// ============================================================
// File:        WebsiteBackLink.jsx
// Path:        client/src/components/WebsiteBackLink/WebsiteBackLink.jsx
// Project:     RaceArena — WEBSITE-CONTRACT-2 piece 1 and D7 (the owner's decisions of 2026-12-07)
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
// ── WHERE IT IS DRAWN (backLinkRoom.js, D7) ────────────────────────────────────────────────────
// App.jsx mounts it ONCE, above the routes. On the sign-in and result screens, whose top-left
// corner is free, the link is fixed in that corner, over nothing. On the race screen and the start
// ceremony nothing is drawn (the owner's exception: an audience sees them). On every other screen
// the same link sits in a thin STRIP in the page's flow, before the screen, so the screen moves
// down by the strip's height and nothing is covered.
// ============================================================

import { useLocation } from 'react-router-dom';
import { SITE_MODE } from '../../modules/runtimeMarker.js';
import { backLinkPlacement } from './backLinkRoom.js';
import styles from './WebsiteBackLink.module.css';

/** The website's games page, root-relative (the website's route `games`, its client/src/app/App.jsx). */
export const WEBSITE_GAMES_PATH = '/games';

/** The link's text, exactly as the website's §8 gives it. */
export const BACK_LINK_TEXT = '← Seasonal Entertainment';

/** The link in its corner, in its strip, or nothing (standalone, the race screen). */
export default function WebsiteBackLink() {
  if (SITE_MODE !== 'website') return null;
  return <PlacedBackLink />;
}

/** Its own component so standalone calls no router hook at all. */
function PlacedBackLink() {
  const { pathname } = useLocation();
  const placement = backLinkPlacement(pathname);
  if (placement === 'none') return null;
  const link = (
    <a
      className={placement === 'corner' ? styles.backLink : styles.stripLink}
      href={WEBSITE_GAMES_PATH}
      data-testid="website-back-link"
    >
      {BACK_LINK_TEXT}
    </a>
  );
  if (placement === 'corner') return link;
  return (
    <nav
      className={styles.strip}
      aria-label="Seasonal Entertainment"
      data-testid="website-back-strip"
    >
      {link}
    </nav>
  );
}
