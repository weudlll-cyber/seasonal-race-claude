// ============================================================
// File:        TestBadge.jsx
// Path:        client/src/components/TestRound/TestBadge.jsx
// Project:     RaceArena — WEBSITE-CONTRACT-2 piece 3 (the website's GAME-INTEGRATION.md §4, K139)
// Created:     2026-12-07
// Description: The "TEST" badge every screen of a test round shows: the registration list and detail
//              (RegistrationPanel.jsx), the join page (JoinPage.jsx), the race screen and its start
//              ceremony (in the race's HUD column, beside the standings — a DOM element in the
//              column, never over the race picture) and the result screen. Renders nothing unless
//              `show` is true, so a real round's screens are exactly what they were.
// ============================================================

import styles from './TestBadge.module.css';

/** The badge's text (K139: "TEST"). */
export const TEST_BADGE_TEXT = 'TEST';

/**
 * @param {{ show?: boolean, className?: string }} props
 */
export default function TestBadge({ show = false, className = '' }) {
  if (!show) return null;
  return (
    <span
      className={`${styles.badge} ${className}`.trim()}
      data-testid="test-badge"
      aria-label="Test round"
    >
      {TEST_BADGE_TEXT}
    </span>
  );
}
