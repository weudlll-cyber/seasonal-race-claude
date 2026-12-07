// ============================================================
// File:        backLinkRoom.js
// Path:        client/src/components/WebsiteBackLink/backLinkRoom.js
// Project:     RaceArena — WEBSITE-CONTRACT-2 piece 1 and the owner's decision D7 of 2026-12-07
// Created:     2026-12-07
// Description: Where the website back link (WebsiteBackLink.jsx) goes on each screen: in the free
//              top-left CORNER, in a thin STRIP above the screen, or NOWHERE. Its own module so the
//              component file exports components only (Vite fast refresh).
//
// ── THE RULE (D7, the owner's decision of 2026-12-07) ──────────────────────────────────────────
//   corner  the screens whose top-left corner was MEASURED free at 1920x950, 1366x768 and 390x844
//           (piece 1): the sign-in screen and the result screen. They keep the link where it is.
//   none    the race screen, which is also the start ceremony: an audience sees them. No link and
//           no strip — the owner's exception.
//   strip   every other screen: setup (all tabs), the registration panel, the join page, the Dev
//           Screen, both editors and any screen added later. The strip sits above the screen, so
//           the screen moves down by its height and nothing is covered.
// ============================================================

/** Route paths (inside the router's basename) whose top-left corner is free: the link sits there. */
export const SCREENS_WITH_ROOM = Object.freeze(['/login', '/results']);

/** Route paths that show no link and no strip (D7's exceptions: an audience sees them). */
export const SCREENS_WITHOUT_LINK = Object.freeze(['/race']);

/**
 * Where the link goes on the route at `pathname`.
 * @returns {'corner' | 'strip' | 'none'}
 */
export function backLinkPlacement(pathname) {
  // The router also matches "/race/"; a trailing slash must not turn the exception into a strip.
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  if (SCREENS_WITHOUT_LINK.includes(path)) return 'none';
  if (SCREENS_WITH_ROOM.includes(path)) return 'corner';
  return 'strip';
}
