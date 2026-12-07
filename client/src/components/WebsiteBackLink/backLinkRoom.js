// ============================================================
// File:        backLinkRoom.js
// Path:        client/src/components/WebsiteBackLink/backLinkRoom.js
// Project:     RaceArena — WEBSITE-CONTRACT-2 piece 1
// Created:     2026-12-07
// Description: Which screens have room for the website back link (WebsiteBackLink.jsx): the screens
//              whose top-left corner was MEASURED free, an allowlist, so an unmeasured screen never
//              gets the link over something it needs. Its own module so the component file exports
//              components only (Vite fast refresh).
// ============================================================

/**
 * Route paths (inside the router's basename) whose top-left corner IS free at 1920x950, 1366x768
 * AND 390x844, measured on 2026-12-07 (the morning sheet, piece 1). An entry ending in a slash
 * would mark a prefix; the others are matched exactly. Every other screen shows no link — the join
 * page among them: on a phone, where it is mostly opened, the corner is its card's title.
 */
export const SCREENS_WITH_ROOM = Object.freeze(['/login', '/results']);

/** Whether the route at `pathname` has room for the link. */
export function hasRoomForBackLink(pathname) {
  return SCREENS_WITH_ROOM.some((p) => (p.endsWith('/') ? pathname.startsWith(p) : pathname === p));
}
