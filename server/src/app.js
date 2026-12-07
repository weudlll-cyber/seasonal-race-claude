// ============================================================
// File:        app.js
// Path:        server/src/app.js
// Project:     RaceArena
// Created:     2026-04-29
// Description: Express app factory — separated from server listen for testability
// ============================================================

import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import tracksRouter from './routes/tracks.js';
import surfaceClassesRouter from './routes/surfaceClasses.js';
import playerGroupsRouter from './routes/playerGroups.js';
import brandsRouter from './routes/brands.js';
import racersRouter from './routes/racers.js';
import seedNoticesRouter from './routes/seedNotices.js';
import racesRouter from './routes/races.js';
import registrationsRouter from './routes/registrations.js';
import joinRouter from './routes/join.js';
import integrationsRouter from './routes/integrations.js';
import settingsRouter from './routes/settings.js';
import adminStatusRouter from './routes/adminStatus.js';
import { createSessionMiddleware } from './auth/session.js';
import authRouter from './auth/authRouter.js';
import usersRouter from './auth/usersRouter.js';
import { requireAuth, requireAdmin } from './auth/guards.js';
import { corsOptions, csrfOriginGuard } from './auth/csrf.js';
import { createHealthHandler } from './health.js';
import { loginLimiter, setupLimiter, changePasswordLimiter } from './auth/rateLimit.js';
import { mountClientAssets, mountSpaFallback, mountApiNotFound } from './staticClient.js';
import { apiErrorHandler } from './apiErrorHandler.js';
import { applyTrustProxy } from './trustProxy.js';
import { cspDirectives } from './csp.js';
import { resolveBasePath } from './runtimeConfig.js';
import usersStore from './auth/usersStore.js';
import { siteMode, websiteConfig } from './website/websiteConfig.js';
import { getDefaultIdentityStore } from './website/identityStore.js';
import { createWebsiteSignIn } from './website/websiteSignIn.js';
import { closedInWebsiteMode } from './website/closedInWebsiteMode.js';
import { createOpenRoundsRouter } from './website/openRounds.js';
import { createWebsiteAccess, getDefaultSeasonWatcher } from './website/testRounds.js';
import { createTestRoundsRouter } from './routes/testRounds.js';

// Created once at module scope so all createApp instances share one store and timer.
const sessionMiddleware = createSessionMiddleware();

/**
 * The app as it is reached: the RaceArena app itself, at "/" — or, with `RA_BASE_PATH` set
 * (WEBSITE-EMBED-1 piece 2), mounted under that path, with everything outside it a plain 404.
 *
 * ★ MOUNTING, NOT REWRITING. The website's proxy forwards the FULL path (`/games/race/…` is not
 * stripped), so the app must answer under it. Mounting the unchanged app as a sub-app does exactly
 * that: inside it `req.path` is relative to the mount, so every route, the public allow-list and the
 * role policy (guards.js), the static files and the SPA fallback (staticClient.js) judge the same
 * paths they always did. Nothing below learns the base path except the places that must WRITE it
 * into what the browser sees: the runtime marker and `<base href>` (runtimeConfig.js), the CSP hash
 * of that marker (csp.js), the cookies' Paths (session.js, routes/join.js) and, in website mode,
 * where a sign-in sends the browser afterwards (website/websiteSignIn.js).
 *
 * Unset — the standalone install — this returns the app itself, so "/" is exactly as before.
 */
export function createApp() {
  const basePath = resolveBasePath();
  const raceApp = createRaceApp(basePath);
  if (!basePath) return raceApp;
  const outer = express();
  outer.disable('x-powered-by'); // helmet removes it inside the race app; this 404 is outside it
  outer.use(basePath, raceApp);
  outer.use((_req, res) => res.status(404).type('text/plain').send('Not found'));
  return outer;
}

function createRaceApp(basePath) {
  const app = express();
  applyTrustProxy(app); // AUDIT-1 A5M-07: RA_TRUST_PROXY; unset keeps the NODE_ENV rule
  // AUDIT-1 D1: the Content-Security-Policy is ON; its directives and why each is what it is live in
  // csp.js. CORP stays `cross-origin` for the development split (5173 → 4000).
  app.use(
    helmet({
      contentSecurityPolicy: { useDefaults: false, directives: cspDirectives() },
      crossOriginResourcePolicy: { policy: 'cross-origin' },
    })
  );
  app.use(cors(corsOptions));
  // REGISTRATION-1: the two routes open to callers without a session get a 1 KB body limit, read
  // BEFORE the app's 1 MB parser (a body is parsed once; the first parser wins). The integration
  // seam is mounted here whole, ahead of the session and every guard, because its caller is a
  // server with a key and no session; it answers every request itself (routes/integrations.js).
  app.use('/api/join', express.json({ limit: '1kb' }));
  app.use('/api/integrations', express.json({ limit: '1kb' }), integrationsRouter);
  app.use(express.json({ limit: '1mb' }));
  // ★ EXPRESS 5 LEAVES `req.body` UNDEFINED when no parser read a body (its migration guide,
  // "req.body"); Express 4 gave `{}`. Every route here was written against `{}` — their validators
  // take the object and report what is missing — so under 5 a request with no body reached
  // `undefined.name` and answered 500 instead of 400 (POST /api/tracks, /api/player-groups,
  // /api/brands, /api/racers, /api/surface-classes and PUT /api/surface-classes/:id; A7-03 piece 4,
  // 2026-10-19). One line restores the contract they were written to, for all of them; a parser
  // that DID read a body (JSON above, multer on the upload routes) is left untouched.
  app.use((req, _res, next) => {
    req.body ??= {};
    next();
  });
  app.use(sessionMiddleware);
  app.use(csrfOriginGuard);

  // WEBSITE-EMBED-1 piece 3a: in website mode the website owns the accounts. The race's own account
  // doors answer 404, and <base>/auth/website — the ONE route that reads the identity headers — is
  // mounted ahead of the built client so its GET is never answered with the app's shell. Standalone
  // (the default) mounts neither: GET /auth/website stays what it was, a deep link into the app.
  if (siteMode() === 'website') {
    app.use(closedInWebsiteMode);
    app.get(
      '/auth/website',
      createWebsiteSignIn({
        config: websiteConfig(),
        identities: getDefaultIdentityStore(),
        users: usersStore,
        basePath,
      })
    );
  }

  // SERVE-SPA-1 — THE BUILT CLIENT, AND IT IS MOUNTED ABOVE THE GUARDS ON PURPOSE.
  // A visitor who is not signed in must still be able to load the app that draws the sign-in form,
  // and a deep link must still return the shell so the client's router can redirect. Both mounts
  // refuse anything under /api/, so no API path can ever be answered with the app's HTML. The whole
  // argument, including why serving the shell publicly grants nothing, is in staticClient.js.
  // With no build present these mount nothing and say so; the API is unaffected either way.
  mountClientAssets(app);
  mountSpaFallback(app);

  app.use(requireAuth);
  app.use(requireAdmin);

  // BUILD-FROM-OUTSIDE-1: the health endpoint NAMES THE BUILD, so "which build is live?" can be
  // asked from outside the browser; it never guesses (buildIdentity.js). AUDIT-1 A10-05, the
  // owner's decision of 2026-10-12: it also answers 503 with status 'error' when the account store
  // cannot be read, so a server nobody can sign in to no longer reports itself healthy. The healthy
  // answer is unchanged, key for key. Public by ROUTE_POLICY (guards.js), so it names no file path.
  // Both halves live in health.js.
  app.get('/api/health', createHealthHandler());

  app.use('/api/auth/login', loginLimiter);
  app.use('/api/auth/setup', setupLimiter);
  // Mounted BELOW requireAuth deliberately: this limiter keys on req.authUser, which the guard
  // stack above has already resolved from the session cookie.
  app.use('/api/auth/change-password', changePasswordLimiter);
  app.use('/api/auth', authRouter);
  app.use('/api/users', usersRouter);
  app.use('/api/tracks', tracksRouter);
  app.use('/api/surface-classes', surfaceClassesRouter);
  app.use('/api/player-groups', playerGroupsRouter);
  app.use('/api/brands', brandsRouter);
  app.use('/api/racers', racersRouter);
  app.use('/api/seed-notices', seedNoticesRouter);
  app.use('/api/races', racesRouter);
  // REGISTRATION-1: the director's registrations — signed in, operator+, team-scoped like races.
  app.use('/api/registrations', registrationsRouter);
  // WEBSITE-CONTRACT-2 piece 3 (the website's §4), website mode only: who is asking and whether the
  // race is testers-only, from the session and the season feed (website/testRounds.js) — read by the
  // join routes (they refuse "Coming soon" and hide test rounds) and answered to the page itself at
  // GET /api/website/access, PUBLIC by PUBLIC_PATHS, so the sign-in and join pages show the notice.
  // An admin deletes test rounds at /api/admin/test-rounds (admin-only by ROUTE_POLICY).
  if (siteMode() === 'website') {
    const websiteAccess = createWebsiteAccess({
      watcher: getDefaultSeasonWatcher(websiteConfig()),
    });
    app.use('/api/join', websiteAccess);
    app.get('/api/website/access', websiteAccess, (req, res) => {
      const { mayEnter, testersOnly, seesTestRounds } = req.websiteAccess;
      res.set('Cache-Control', 'no-store');
      res.json({ mayEnter, testersOnly, seesTestRounds });
    });
    app.use('/api/admin/test-rounds', createTestRoundsRouter());
  }
  // REGISTRATION-1: the join link — PUBLIC by an anchored pattern on PUBLIC_PATHS (guards.js).
  app.use('/api/join', joinRouter);
  // WEBSITE-EXTRAS-1 piece 7a: the open registrations marked for the website, in its open-rounds
  // contract — PUBLIC by PUBLIC_PATHS (guards.js), mounted ONLY in website mode, so standalone
  // answers the API's own 404 below (website/openRounds.js).
  if (siteMode() === 'website') app.use('/api/public/open-rounds', createOpenRoundsRouter());
  app.use('/api/settings', settingsRouter);
  // AUDIT-1 D2: the admin status box — read-only, admin-only by ROUTE_POLICY (all of /api/admin).
  app.use('/api/admin', adminStatusRouter);

  // SERVE-SPA-1: LAST, so every real route above wins. An unknown path under /api/ now answers as
  // the API rather than as Express's default HTML error page.
  mountApiNotFound(app);

  // AUDIT-1 A5M-08: LAST of all, so every error from any layer above is answered as JSON with no
  // stack trace, instead of by Express's default HTML page. See apiErrorHandler.js.
  app.use(apiErrorHandler);

  return app;
}
