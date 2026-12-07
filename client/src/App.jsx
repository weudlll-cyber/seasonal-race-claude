// ============================================================
// File:        App.jsx
// Path:        client/src/App.jsx
// Project:     RaceArena
// Created:     2026-04-19
// Description: Root application component — wires up client-side routing
// ============================================================

import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import SetupScreen from './screens/SetupScreen/SetupScreen.jsx';
import DevScreen from './screens/DevScreen/DevScreen.jsx';
import RaceScreen from './screens/RaceScreen/index.jsx';
import ResultScreen from './screens/ResultScreen/index.jsx';
import TrackEditor from './screens/TrackEditor/TrackEditor.jsx';
import RacerEditor from './screens/RacerEditor/RacerEditor.jsx';
import DistributionDiagnostics from './screens/DistributionDiagnostics/DistributionDiagnostics.jsx';
import LoginScreen from './screens/Auth/LoginScreen.jsx';
import SetupAdminScreen from './screens/Auth/SetupAdminScreen.jsx';
import LegalPage from './screens/Legal/LegalPage.jsx';
import JoinPage from './screens/Join/JoinPage.jsx';
import TestersOnlyGate from './components/TestRound/TestersOnlyGate.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import { TransitionProvider } from './contexts/TransitionContext.jsx';
import { AuthProvider } from './contexts/AuthContext.jsx';
import { useActiveBrandProfile } from './modules/branding/useActiveBrandProfile.js';
import BrandingSyncOnAuth from './components/BrandingSyncOnAuth.jsx';
import RacerSyncOnAuth from './components/RacerSyncOnAuth.jsx';
import TestAidsSyncOnAuth from './components/TestAidsSyncOnAuth.jsx';
import RacersReadyGate from './components/RacersReadyGate.jsx';
import ServerStatusBanner from './components/ServerStatusBanner.jsx';
import { BASE_PATH, SITE_MODE } from './modules/runtimeMarker.js';
import ServerRecoveryProbe from './components/ServerRecoveryProbe.jsx';
import PendingRaceSync from './components/PendingRaceSync.jsx';
import WebsiteBackLink from './components/WebsiteBackLink/WebsiteBackLink.jsx';
import { useTestAidsState } from './modules/testAids.js';

const DEFAULT_TITLE = 'RaceArena';

/**
 * TEST-AIDS-1, item 27: a page that only exists while the test-aids switch is ON. It waits for the
 * server's answer rather than turning an admin away while that answer is on its way.
 */
function TestAidsOnly({ children }) {
  const aids = useTestAidsState();
  if (aids === 'unknown') return null;
  return aids === 'on' ? children : <Navigate to="/" replace />;
}

function App() {
  const brandEventName = useActiveBrandProfile()?.eventName ?? null;

  useEffect(() => {
    document.title = brandEventName ? `${brandEventName} — RaceArena` : DEFAULT_TITLE;
    return () => {
      document.title = DEFAULT_TITLE;
    };
  }, [brandEventName]);

  useEffect(() => {
    // One-time purge (BEHAVIOUR step 2): the race-zones feature was removed. Delete any stale stored
    // raceZoneConfig so a future export, migration or debugging session can never surface a control for
    // a feature that no longer exists. Removing the KEYS entry alone would leave the value in the browser.
    try {
      localStorage.removeItem('racearena:raceZoneConfig');
    } catch {
      /* localStorage unavailable (SSR/private mode) — nothing to purge */
    }
  }, []);

  // react-router v7: startTransition + relativeSplatPath are the DEFAULT behavior now, so the v6
  // `future` opt-in flags are removed (the app was already running with them enabled).
  // WEBSITE-EMBED-1: under a base path ("/games/race") every route is below it; at "/" BASE_PATH is
  // "" and the router is configured exactly as before (modules/runtimeMarker.js).
  return (
    <BrowserRouter basename={BASE_PATH || undefined}>
      <AuthProvider>
        {/* SERVER-GONE-1: above the router, so the one message about the server does not depend on
            which screen the player happens to be on. It renders nothing unless a request has
            actually failed to get an answer. */}
        <ServerStatusBanner />
        {/* RACE-SAVE-3: sends races that could not go up when they finished. Renders nothing. */}
        <PendingRaceSync />
        {/* OFFLINE-1 F2: while the server is not answering, asks it every ~10 s whether it is back,
            so the banner clears and pending races go up on their own. Renders nothing. */}
        <ServerRecoveryProbe />
        <BrandingSyncOnAuth />
        <RacerSyncOnAuth />
        <TestAidsSyncOnAuth />
        {/* WEBSITE-CONTRACT-2 piece 1 and D7: the way back to the website, website mode only —
            in the free corner of sign-in and results, in a thin strip above every other screen
            (mounted HERE, before the routes, so the screen moves down), nothing on the race screen
            and ceremony (components/WebsiteBackLink). Standalone: nothing. */}
        <WebsiteBackLink />
        <TransitionProvider>
          <Routes>
            <Route path="/" element={<Navigate to="/setup" replace />} />
            <Route
              path="/setup"
              element={
                <ProtectedRoute allowOffline>
                  <RacersReadyGate>
                    <SetupScreen />
                  </RacersReadyGate>
                </ProtectedRoute>
              }
            />
            <Route
              path="/race"
              element={
                <ProtectedRoute allowOffline>
                  <RacersReadyGate>
                    <RaceScreen />
                  </RacersReadyGate>
                </ProtectedRoute>
              }
            />
            <Route
              path="/results"
              element={
                <ProtectedRoute allowOffline>
                  <ResultScreen />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dev"
              element={
                <ProtectedRoute>
                  <DevScreen />
                </ProtectedRoute>
              }
            />
            <Route
              path="/track-editor"
              element={
                <ProtectedRoute>
                  <TrackEditor />
                </ProtectedRoute>
              }
            />
            <Route
              path="/racer-editor"
              element={
                <ProtectedRoute>
                  <RacerEditor />
                </ProtectedRoute>
              }
            />
            {/* INTERNAL: URL-only diagnose route. Not linked in UI — access intentionally only
              via /diagnose-distribution in the address bar. Headless simulator for distribution
              analysis. Do not delete. TEST-AIDS-1: admins only AND only while the test-aids switch
              is ON (item 27 of DEV-DISPLAYS-1). The URL was /diagnose-verteilung until 2026-11-13,
              when the owner had it put into English with no alias for the old path: it is an
              internal admin page (WEBSITE-EXTRAS-1). */}
            <Route
              path="/diagnose-distribution"
              element={
                <ProtectedRoute requiredRole="admin">
                  <TestAidsOnly>
                    <DistributionDiagnostics />
                  </TestAidsOnly>
                </ProtectedRoute>
              }
            />
            {/* WEBSITE-CONTRACT-2 piece 3: while the website's card says "Coming soon", a visitor who
                is not a tester, host or admin sees that here instead (website mode only). */}
            <Route
              path="/login"
              element={
                <TestersOnlyGate>
                  <LoginScreen />
                </TestersOnlyGate>
              }
            />
            {/* WEBSITE-EMBED-1 piece 3a: in website mode the website owns the accounts; there is no
                first admin to set up, so the page sends the visitor to the sign-in button. */}
            <Route
              path="/setup-admin"
              element={
                SITE_MODE === 'website' ? <Navigate to="/login" replace /> : <SetupAdminScreen />
              }
            />
            {/* LEGAL-PAGES-1: PUBLIC — no ProtectedRoute. The operator's legal notice and privacy
                policy are read before anyone signs in (footer: components/LegalFooter). In website
                mode both send the visitor to the website's own legal pages (GOING-ONLINE-PREP-1,
                D3; screens/Legal/LegalPage.jsx). */}
            <Route path="/legal-notice" element={<LegalPage kind="legalNotice" />} />
            <Route path="/privacy" element={<LegalPage kind="privacyPolicy" />} />
            {/* REGISTRATION-1: PUBLIC — no ProtectedRoute. A player registers through the join
                link on a phone, without an account (screens/Join/JoinPage.jsx). */}
            <Route
              path="/join/:code"
              element={
                <TestersOnlyGate>
                  <JoinPage />
                </TestersOnlyGate>
              }
            />
          </Routes>
        </TransitionProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
