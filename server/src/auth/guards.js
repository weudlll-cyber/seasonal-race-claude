// ============================================================
// File:        guards.js
// Path:        server/src/auth/guards.js
// Project:     RaceArena
// Created:     2026-06-13
// Description: deny-by-default auth guard — requireAuth + PUBLIC_PATHS + requireAdmin/ROUTE_POLICY
// ============================================================

import defaultStore from './usersStore.js';
import { routingPath, isApiPath } from '../../utils/apiPath.js';
import { websiteDirectorSessionOk } from '../website/websiteSession.js';

// ── Allow-list (no auth required) ────────────────────────────────────────────
// Each GET entry admits HEAD as well (`matchesPublicPath` below): `HEAD /api/health` is public.

export const PUBLIC_PATHS = [
  { method: 'GET', path: '/api/health' },
  { method: 'GET', path: '/api/auth/setup-needed' },
  { method: 'POST', path: '/api/auth/setup' },
  { method: 'POST', path: '/api/auth/login' },
  // LEGAL-PAGES-1 (the owner's decision of 2026-10-18): the operator's legal notice and privacy
  // policy, and the source-code link, are shown BEFORE anyone signs in — the start screen's footer
  // and the two public pages read them. GET only; setting them is admin-only (ROUTE_POLICY below).
  { method: 'GET', path: '/api/settings/legal-pages' },
  // REGISTRATION-1 (the owner's decisions of 2026-10-20): the join link. A player at the venue has
  // no account, so reading a registration's public view and registering a name need none. A
  // PATTERN, because the code is part of the path — anchored, on the lower-cased path, admitting
  // exactly `/api/join/` plus 22 URL-safe characters (a 128-bit code) and nothing under or beside
  // it. What the routes reveal and allow is bounded in routes/join.js. GET admits HEAD as every GET
  // entry does; nothing admits PUT or DELETE. The integration seam is NOT here: it is mounted ahead
  // of this guard and checks its own key (routes/integrations.js).
  { method: 'GET', pattern: /^\/api\/join\/[a-z0-9_-]{22}$/ },
  { method: 'POST', pattern: /^\/api\/join\/[a-z0-9_-]{22}$/ },
  // WEBSITE-EXTRAS-1 piece 7a: the website's server reads the open registrations marked for it,
  // with no login (its docs/OPEN-ROUNDS.md:19). Mounted ONLY in website mode (app.js); in
  // standalone nothing answers here but the API's own 404, so being on this list opens nothing.
  { method: 'GET', path: '/api/public/open-rounds' },
  // WEBSITE-CONTRACT-2 piece 3: may this visitor enter while the race is testers-only? Read by the
  // sign-in and join pages BEFORE anyone is signed in (a guest must see "Coming soon"). Mounted ONLY
  // in website mode (app.js); it answers three booleans and nothing about anyone else.
  { method: 'GET', path: '/api/website/access' },
];

// ── Role-elevation policy (operator+ by default; explicit entries raise to admin) ─

const ROUTE_POLICY = [
  // All /api/users methods are admin-only — operator cannot list or manage users (AUTH.md §2).
  {
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    test: (p) => /^\/api\/users(\/.*)?$/.test(p),
    role: 'admin',
    desc: 'user management — admin only (AUTH.md §2/§9)',
  },
  // Mutating surface-classes routes are ADVANCED → admin only (§7). GET stays operator+.
  {
    methods: ['POST', 'PUT', 'DELETE', 'PATCH'],
    test: (p) => /^\/api\/surface-classes(\/.*)?$/.test(p),
    role: 'admin',
    desc: 'surface-classes mutations (ADVANCED §7)',
  },
  // player-groups promote/demote/export-seed are admin-only (D1 §10b).
  // Regex matches ONLY the three sub-paths — NOT the general CRUD paths (role-leak guard).
  {
    methods: ['GET', 'POST'],
    test: (p) =>
      /^\/api\/player-groups\/[^/]+(\/set-default|\/clear-default|\/export-seed)$/.test(p),
    role: 'admin',
    desc: 'player-groups promote/demote/export-seed — admin only (D1)',
  },
  // brands promote/demote/export-seed are admin-only (D3 §10b).
  // Regex matches ONLY the three admin sub-paths — NOT /logo or CRUD (role-leak guard).
  {
    methods: ['GET', 'POST'],
    test: (p) => /^\/api\/brands\/[^/]+(\/set-default|\/clear-default|\/export-seed)$/.test(p),
    role: 'admin',
    desc: 'brands promote/demote/export-seed — admin only (D3)',
  },
  // tracks promote/demote/export-seed are admin-only (D7 §10b/§9).
  // Regex matches ONLY the three admin sub-paths — NOT /background or CRUD (role-leak guard).
  {
    methods: ['GET', 'POST'],
    test: (p) => /^\/api\/tracks\/[^/]+(\/set-default|\/clear-default|\/export-seed)$/.test(p),
    role: 'admin',
    desc: 'tracks promote/demote/export-seed — admin only (D7)',
  },
  // VERIFY-ON-DEMAND-1 (2026-10-04): re-racing a stored race costs a full race on the server's
  // thread, so it is admin-only. ★ It MUST be listed here: the drift test's operator allowlist
  // admits any POST under `/api/races` by prefix, so without this entry the route would pass as
  // operator+ and nothing would say so. `routePolicyDrift.test.js` pins this path to admin.
  {
    methods: ['POST'],
    test: (p) => /^\/api\/races\/[^/]+\/verify$/.test(p),
    role: 'admin',
    desc: 'verify a stored race on demand — admin only (VERIFY-ON-DEMAND-1)',
  },
  // The period evaluation's points rule is SERVER-WIDE: every signed-in user reads it, only an
  // admin sets it (the owner's decision of 2026-10-04, PERIOD-EVALUATION-1). GET stays operator+.
  {
    methods: ['PUT'],
    test: (p) => /^\/api\/races\/evaluation\/points-rule$/.test(p),
    role: 'admin',
    desc: 'period evaluation points rule — admin sets, everyone reads (PERIOD-EVALUATION-1)',
  },
  // The test-aids switch is INSTALLATION-WIDE: every signed-in user reads it (every gate in the client
  // does), only an admin sets it (the owner's decision of 2026-10-04, TEST-AIDS-1). GET stays operator+.
  {
    methods: ['PUT'],
    test: (p) => /^\/api\/settings\/test-aids$/.test(p),
    role: 'admin',
    desc: 'the test-aids switch — admin sets, everyone reads (TEST-AIDS-1)',
  },
  // LEGAL-PAGES-1 (2026-10-18): the operator's legal texts are PUBLIC to read (PUBLIC_PATHS above)
  // and set by an admin only, beside the test-aids switch.
  {
    methods: ['PUT'],
    test: (p) => /^\/api\/settings\/legal-pages$/.test(p),
    role: 'admin',
    desc: 'the legal pages — admin sets, anyone reads (LEGAL-PAGES-1)',
  },
  // AUDIT-1 D2: the admin status box (`GET /api/admin/status`) reports paths, free disk, backup
  // ages and the build — install facts an operator has no business reading. The WHOLE namespace,
  // every method, so a later route under /api/admin is admin-only before anyone thinks about it.
  {
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    test: (p) => /^\/api\/admin(\/.*)?$/.test(p),
    role: 'admin',
    desc: 'admin status and anything else under /api/admin — admin only (AUDIT-1 D2)',
  },
];

// ── Path / method normalizers (exported for unit tests) ──────────────────────

function normalizeMethod(m) {
  return String(m).toUpperCase();
}

// Lower case first: Express routes paths ignoring case, so the policy must judge them the same way,
// or `/api/Users` reaches the users router while the admin rule for `/api/users` never matches
// (AUDIT-1 A5M-01, server/utils/apiPath.js).
function normalizePath(p) {
  const l = routingPath(p);
  return l.length > 1 && l.endsWith('/') ? l.slice(0, -1) : l;
}

// HEAD → GET: Express routes HEAD requests to the matching GET handler, so HEAD
// must inherit the same policy as GET — the role policy AND the public allow-list
// (`matchesPublicPath`, since 2026-10-18). All other methods pass through as-is.
function policyMethod(m) {
  const upper = normalizeMethod(m);
  return upper === 'HEAD' ? 'GET' : upper;
}

// Single policy lookup used by both requiredRole and createRequireAdmin — ensures
// HEAD normalisation is applied identically in both callers.
function findPolicyEntry(routePolicy, method, path) {
  const m = policyMethod(method);
  const p = normalizePath(path);
  return routePolicy.find((e) => e.methods.map(normalizeMethod).includes(m) && e.test(p));
}

// THE ONE MATCH for the public allow-list, used by `isPublicPath` and by `requireAuth`. HEAD is
// judged as GET here too (`policyMethod`), so every GET entry also admits HEAD — the statement above
// `policyMethod` now holds for the allow-list as it already did for ROUTE_POLICY. Until 2026-10-18
// the allow-list matched the method exactly, and `HEAD /api/health` answered 401 while `GET`
// answered 200, so an uptime checker sending HEAD saw a healthy server as down. POST entries are
// untouched: HEAD maps to GET, never to POST.
// An entry is an exact `path`, or (REGISTRATION-1) an anchored `pattern` tested against the same
// lower-cased, trailing-slash-free path — never a prefix.
function matchesPublicPath(publicPaths, method, path) {
  const m = policyMethod(method);
  const p = normalizePath(path);
  return publicPaths.some(
    (e) =>
      normalizeMethod(e.method) === m &&
      (e.pattern ? e.pattern.test(p) : normalizePath(e.path) === p)
  );
}

export function isPublicPath(method, path) {
  return matchesPublicPath(PUBLIC_PATHS, method, path);
}

export function requiredRole(method, path) {
  const entry = findPolicyEntry(ROUTE_POLICY, method, path);
  return entry?.role ?? null;
}

// ── Guard factories ───────────────────────────────────────────────────────────

export function createRequireAuth({
  publicPaths = PUBLIC_PATHS,
  store = defaultStore,
  websiteDirectorOk = websiteDirectorSessionOk,
} = {}) {
  return function requireAuth(req, res, next) {
    const path = normalizePath(req.path);

    // Scope: this guard only governs /api/*. Non-/api requests pass through.
    // This is scoping, NOT an auth wildcard — the allowlist is exact-match on the path, or an
    // anchored pattern for the join link (PUBLIC_PATHS above).
    // In ANY letter case: `/API/users` is routed to the users router too (AUDIT-1 A5M-01).
    if (!isApiPath(path)) return next();

    if (matchesPublicPath(publicPaths, req.method, req.path)) return next();

    if (!req.session?.userId) {
      return res.status(401).json({ error: 'not authenticated' });
    }

    const user = store.findAuthRecordById(req.session.userId);
    if (!user) {
      // User deleted while session was alive — fail closed.
      return req.session.destroy(() => res.status(401).json({ error: 'not authenticated' }));
    }

    // Session-epoch check: password reset bumps the epoch on the record; sessions that
    // predate the reset carry the old epoch and are rejected. Missing epoch on either side
    // defaults to 0 so existing sessions/records are never invalidated on deploy.
    if ((req.session.sessionEpoch ?? 0) !== (user.sessionEpoch ?? 0)) {
      return req.session.destroy(() => res.status(401).json({ error: 'not authenticated' }));
    }

    // WEBSITE-EMBED-1 piece 3a: a website director's record is only as good as the website says.
    // Its session must still match the member's identity epoch (bumped when the member is locked,
    // when their rights change, or when a sign-in maps them to a different role) and the last
    // sign-in must still have made them a director. Only records made through the website carry
    // `websiteUserId`, so a local user never reaches this check (website/websiteSession.js).
    if (user.websiteUserId && !websiteDirectorOk(req.session, user)) {
      return req.session.destroy(() => res.status(401).json({ error: 'not authenticated' }));
    }

    // ── THE TEAM RIDES ON THE REQUEST, THE SAME WAY THE ROLE DOES ──────────────────────────────
    // A later piece filters stored races by team; it reads `req.authUser.team` and needs no second
    // lookup, which is what "the session carries the team" has to mean to be useful.
    //
    // IT IS DERIVED HERE, NOT FROZEN INTO THE SESSION AT LOGIN, and that is a decision rather than
    // an omission. `role` is already done exactly this way and `sessionEpoch` is the only user fact
    // stamped into the session — because the epoch's whole job is to be the OLD value, compared
    // against the record to detect staleness. A team stamped at login would be stale in the same
    // way with nothing to detect it: an admin moves a user to another team, and until that user
    // happens to log out and back in, the server keeps filing and showing their races under the
    // team they left. Reading it from the record per request costs nothing extra — requireAuth
    // already has the record in hand for the epoch check — and cannot go stale.
    //
    // A MISSING TEAM IS REPORTED, NEVER A REFUSAL. A user who predates the backfill has no team;
    // they still authenticate, and `team` is null. Turning a missing team into a 401 would lock
    // the owner out of his own only admin account if the migration had not been run, which is the
    // one outcome this piece must not be able to produce.
    if (!user.team) {
      console.warn(
        `[auth] user ${user.username} has no team — see scripts/migrate-teams.mjs. ` +
          'Sign-in is unaffected; anything filtered by team will not find this user.'
      );
    }

    req.authUser = {
      id: user.id,
      username: user.username,
      role: user.role,
      team: user.team ?? null,
      teamNormalized: user.teamNormalized ?? null,
    }; // no hash
    next();
  };
}

export function createRequireAdmin({ routePolicy = ROUTE_POLICY } = {}) {
  return function requireAdmin(req, res, next) {
    const entry = findPolicyEntry(routePolicy, req.method, req.path);
    if (entry?.role === 'admin' && req.authUser?.role !== 'admin') {
      return res.status(403).json({ error: 'forbidden' });
    }
    next();
  };
}

// ── Default singleton instances ───────────────────────────────────────────────

export const requireAuth = createRequireAuth();
export const requireAdmin = createRequireAdmin();
