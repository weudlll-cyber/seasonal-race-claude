// ============================================================
// File:        testRounds.js
// Path:        server/src/routes/testRounds.js
// Project:     RaceArena — WEBSITE-CONTRACT-2 piece 3 (the owner's decision of 2026-12-07)
// Created:     2026-12-07
// Description: /api/admin/test-rounds — an admin deletes TEST ROUNDS: one, or all of the team's.
//              A test round is a test registration together with every race the server marked as
//              started from it (races/raceStore.js `race_test_rounds`). WEBSITE MODE ONLY: app.js
//              mounts it there and nowhere else, so standalone answers the API's own 404.
//
//              DELETE /:registrationId     one test round
//              DELETE /                    every test round of the admin's team
//
// ── ★ ONLY TEST RUNS CAN BE REACHED (the owner's decision of 2026-12-07) ───────────────────────
// In production only test runs may be deleted; a real registration or a real race never is. So
// nothing here takes a race id from the caller, and both stores' deletes carry the test condition in
// every statement: `registrationStore.removeTestRounds` (`test_round = 1`) and
// `raceStore.deleteTestRoundRaces` (the race's row in `race_test_rounds`). A real registration's id, a
// real race's id or another team's id deletes nothing and answers 404.
//
// ── WHO, AND THE CONFIRMATION ──────────────────────────────────────────────────────────────────
// Admin-only by ROUTE_POLICY (guards.js: everything under /api/admin). The team is the session's
// (TEAMS-1). The confirmation is the client's (RegistrationPanel.jsx asks before it calls); CSRF is
// the global origin guard's, as for every write.
//
// ── WHAT IS LEFT ON A DEVICE ───────────────────────────────────────────────────────────────────
// The director's browser keeps its own copy of a race in its local history (raceHistory.js). The
// existing sync only sends PENDING races up and never asks the server which stored races still
// exist, so it cannot drop a deleted one without a new mechanism: local copies stay (on the sheet).
// ============================================================

import express from 'express';
import { getDefaultRegistrationStore } from './registrations.js';
import { getDefaultRaceStore } from './races.js';

/**
 * @param {{ registrations?: object, races?: object }} [deps] tests pass their own stores
 */
export function createTestRoundsRouter({ registrations, races } = {}) {
  const router = express.Router();
  const regs = () => registrations ?? getDefaultRegistrationStore();
  const raceStore = () => races ?? getDefaultRaceStore();

  /** The team, or a 503 answered (the races route's rule for a user without one). */
  function teamOf(req, res) {
    const team = req.authUser?.team;
    if (!team) {
      res.status(503).json({ error: 'This account has no team yet.' });
      return null;
    }
    return team;
  }

  // DELETE / — every test round of this team: its test registrations and every race started from one.
  router.delete('/', (req, res) => {
    const team = teamOf(req, res);
    if (!team) return;
    const registrationIds = regs().removeTestRounds(team);
    const { deleted } = raceStore().deleteTestRoundRaces(team, raceStore().testRoundRaceIds(team));
    return res.json({ registrations: registrationIds.length, races: deleted.length });
  });

  // DELETE /:registrationId — one test round: the registration, if it is a test one, and the races
  // marked as started from it (also when the registration itself was deleted before).
  router.delete('/:registrationId', (req, res) => {
    const team = teamOf(req, res);
    if (!team) return;
    const id = req.params.registrationId;
    const registrationIds = regs().removeTestRounds(team, { id });
    const marked = raceStore().testRoundRaceIds(team, { registrationId: id });
    const { deleted } = raceStore().deleteTestRoundRaces(team, marked);
    if (registrationIds.length === 0 && deleted.length === 0) {
      return res.status(404).json({ error: 'No test round with that id.' });
    }
    return res.json({ registrations: registrationIds.length, races: deleted.length });
  });

  return router;
}
