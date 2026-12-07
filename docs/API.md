# RaceArena — API Reference

**Owns:** the backend's HTTP surface — the shape of the endpoints it documents, and what they persist. The client's use of them is [ARCHITECTURE.md](ARCHITECTURE.md).

**Complete as of 2026-12-07: all 86 routes the server registers** (63 at TIDY-C-3; TEST-AIDS-1 added
the two settings routes, AUDIT-1 D2 the admin status route, LEGAL-PAGES-1 the two legal-pages routes,
REGISTRATION-1 the ten registration routes, its follow-up 2 the "raced" route, which this page was
missing until WEBSITE-EMBED-1 recounted, and WEBSITE-EMBED-1 the website sign-in, `GET <base>/auth/website`,
the one route outside `/api`, mounted only in website mode, and in piece 6
`GET /api/races/deleted-racers`, which answers only in website mode; WEBSITE-EXTRAS-1 piece 7a the
website-mode toggle `POST /api/registrations/:id/website` and the website's open-rounds list
`GET /api/public/open-rounds`, both answering only in website mode; WEBSITE-CONTRACT-2 piece 3 the
access question `GET /api/website/access` and the admin's two deletes of test rounds,
`DELETE /api/admin/test-rounds` and `DELETE /api/admin/test-rounds/:registrationId`, all three
mounted only in website mode). Counted from source, not from earlier
counts: the `router.<verb>(` calls in the fifteen routers `server/src/app.js` mounts under `/api` (71), the three promote/export sub-routes
`attachPromoteExport`
(`server/src/routes/_defaultPromote.js`) adds to each of tracks, player groups and brands (9), and
`GET /api/health` (1). Every entry says who may call it, what it takes, what it answers and every
error it can give, each with the `file:line` it was read from; the numbered table at the end is the
count to re-check. **Line numbers drift with the code** — a citation names where the rule was on
this date, and the rule is found from there.

*History, kept short: until 2026-09-02 this file claimed every endpoint while describing 13; from
then until 2026-10-06 it said so (13 of 59 at the 2026-09-27 count, before the evaluation and
points-rule routes added four). `/api/auth` is also described, with the session model behind it, in
[AUTH.md](AUTH.md).*

The backend runs on port 4000 (`docker-compose up`). All endpoints are prefixed with `/api/` — with
`<base path>/api/` when `RA_BASE_PATH` is set (WEBSITE-EMBED-1; [ENVIRONMENT.md](ENVIRONMENT.md)), and nothing
outside the base path answers.

---

## Access rules

**Middleware order** (`server/src/app.js` → `createApp`): helmet (`createApp`) → `cors(corsOptions)` (`createApp`) →
a 1 KB JSON parser for `/api/join` (`:55`) → the integration seam with its own 1 KB parser, which
answers every `/api/integrations` request itself (`:56`, REGISTRATION-1) →
`express.json({ limit: '1mb' })` (`:57`) → an absent body read as `{}` (`:65-68`; Express 5 leaves it
undefined, every route here was written to `{}`) → session (`:69`) → `csrfOriginGuard` (`:70`) →
static client + SPA fallback (`:78-79`, both refuse `/api/*`) → `requireAuth` (`:81`) →
`requireAdmin` (`:82`) → `GET /api/health` (`:90`) → the three rate limiters (`:92-96`) → the
routers (`:97-112`) → the API 404 (`:116`) → the error handler (`:120`).

**Public paths** — exact path match, after the path is lower-cased and a trailing slash is stripped,
and exact method with `HEAD` judged as `GET` (`server/src/auth/guards.js`, matched at
`:160-168`, normalisation at `:131-134`, HEAD at `:136-142`):
`GET /api/health`, `GET /api/auth/setup-needed`, `POST /api/auth/setup`, `POST /api/auth/login`, and
— since 2026-10-18, LEGAL-PAGES-1 — `GET /api/settings/legal-pages` (`:23`); so `HEAD` on each of the
three GET paths is public too (since 2026-10-18). Since 2026-10-21 (REGISTRATION-1) an entry may
instead be an anchored **pattern** on the same normalised path: `GET` and `POST` on
`/api/join/<22 URL-safe characters>` (`:31-32`), the join link — so `HEAD` there too, and nothing
under or beside it. Since 2026-11-12 (WEBSITE-EXTRAS-1 piece 7a) also `GET /api/public/open-rounds`,
the website's list of open registrations — mounted only in website mode, so in standalone the entry opens
nothing but the API's own 404. Since 2026-12-07 (WEBSITE-CONTRACT-2 piece 3) also
`GET /api/website/access`, the same way: website mode only. The integration seam is not on the list; it is mounted ahead of the guard.

**Any signed-in user** — every other `/api/*` path (deny by default). `requireAuth` answers
`401 {"error":"not authenticated"}` when there is no session user (`server/src/auth/guards.js` → `createRequireAuth`),
when the session's user no longer exists (`:197-201`), or when the session's `sessionEpoch` differs
from the user record's, i.e. the password was changed since sign-in (`:206-208`). On success it sets
`req.authUser = {id, username, role, team, teamNormalized}` (`:234-240`); a user with no team still
authenticates, with `team: null` (`:227-232`). The two roles are `operator` and `admin`
(`server/src/auth/usersStore.js` → `createUser`); "signed-in" below means operator or admin.

**Admin only** — `requireAdmin` answers `403 {"error":"forbidden"}` when the path matches a
`ROUTE_POLICY` entry with `role: 'admin'` and `req.authUser.role !== 'admin'`
(`server/src/auth/guards.js` → `createRequireAdmin`). HEAD is checked as GET (`policyMethod`). The admin entries:

| Entry | Methods | Path pattern | Line |
|---|---|---|---|
| users | GET POST PUT DELETE PATCH | `/api/users` and everything under it | `server/src/auth/guards.js` → `ROUTE_POLICY` |
| surface-classes mutations | POST PUT DELETE PATCH | `/api/surface-classes` and under | `server/src/auth/guards.js` → `ROUTE_POLICY` |
| player-groups promote/export | GET POST | `/api/player-groups/:id/(set-default\|clear-default\|export-seed)` | `server/src/auth/guards.js` → `ROUTE_POLICY` |
| brands promote/export | GET POST | `/api/brands/:id/(set-default\|clear-default\|export-seed)` | `server/src/auth/guards.js` → `ROUTE_POLICY` |
| tracks promote/export | GET POST | `/api/tracks/:id/(set-default\|clear-default\|export-seed)` | `server/src/auth/guards.js` → `ROUTE_POLICY` |
| race verify | POST | `/api/races/:shortKey/verify` | `server/src/auth/guards.js` → `ROUTE_POLICY` |
| points rule write | PUT | `/api/races/evaluation/points-rule` | `server/src/auth/guards.js` → `ROUTE_POLICY` |
| legal pages write | PUT | `/api/settings/legal-pages` | `server/src/auth/guards.js` → `ROUTE_POLICY` (2026-10-18) |

The policy matches on the path pattern alone, before any route runs, so an operator gets 403 on an
admin path whether or not the record exists.

**CSRF rule.** For every `POST`/`PUT`/`DELETE`/`PATCH` under `/api/`
(`server/src/auth/csrf.js` → `createCsrfOriginGuard`), the `Origin` header, or failing that the origin of `Referer`
(`:90-100`), must equal the server's own origin (`RA_PUBLIC_ORIGIN`, else derived from the `Host`
header) or one of the allowed client origins (`RA_CLIENT_ORIGIN` plus `RA_PUBLIC_ORIGIN`)
(`:123-128`). Otherwise the answer is `403 {"error":"cross-origin request rejected"}` (`:113`, `:118`,
`:127`). A request with neither header is let through, except in strict mode (`RA_CSRF_STRICT`,
default on in production), where it gets `403 {"error":"origin required"}` (`:105-107`, `:68-73`).
This guard runs **before** `requireAuth`, so it applies to the public `POST` paths too, and a
rejected cross-origin request gets 403 rather than 401. Where the routes below say "CSRF 403",
these are the citations.

**Rate limits** (`server/src/auth/rateLimit.js`). The first three answer
`429 {"error":"too many attempts, please try again later"}`; the join limiter (REGISTRATION-1)
answers 429 with a sentence a player can read. All four send standard `RateLimit-*` headers,
and are switched off when `NODE_ENV=test` or `VITEST` is set (`:13`).

| Path (mounted with `app.use`, so every method) | Window | Max | Counts | Key | Lines |
|---|---|---|---|---|---|
| `/api/auth/login` (`server/src/app.js` → `use('/api/auth/login')`) | `RA_LOGIN_RL_WINDOW_MS`, default 15 min | `RA_LOGIN_RL_MAX`, default 10 | failed requests only | IP | `server/src/auth/rateLimit.js` |
| `/api/auth/setup` (`server/src/app.js` → `use('/api/auth/setup')`) | `RA_SETUP_RL_WINDOW_MS`, default 60 min | `RA_SETUP_RL_MAX`, default 10 | every request | IP | `server/src/auth/rateLimit.js` |
| `/api/auth/change-password` (`server/src/app.js` → `use('/api/auth/change-password')`) | `RA_LOGIN_RL_WINDOW_MS`, default 15 min | 5 (fixed) | failed requests only | `req.authUser.id`, else IP | `server/src/auth/rateLimit.js` |
| `POST /api/join/:code` only (in the router, `server/src/routes/join.js`) | 1 min (fixed) | 60 (fixed) — generous, a venue's phones may share one address | every request | IP | `server/src/auth/rateLimit.js` `createJoinLimiter` |

The limiters are mounted after `requireAuth` (`server/src/app.js`). So a signed-out caller of
`change-password` gets 401 and is never counted. "IP" is Express's `req.ip`, so how many proxy hops
are trusted decides whose address it is: `RA_TRUST_PROXY` (`server/src/trustProxy.js`; unset = one
hop when `NODE_ENV=production`, none otherwise — see [ENVIRONMENT.md](ENVIRONMENT.md)).

**Errors common to every route, not repeated below:**

- An unknown path under `/api/` answers `404 {"error":"no such API route: <METHOD> <url>"}`
  (`server/src/staticClient.js` → `mountApiNotFound`), but only after the guards: a signed-out caller gets 401.
- **Every other error is answered as JSON with no stack trace** (AUDIT-1 A5M-08): a malformed JSON
  body (400), a body over 1 MB (413), or an exception thrown synchronously inside a handler (for
  example a failed disk write in `atomicWriteJson`) reaches `apiErrorHandler`
  (`server/src/apiErrorHandler.js`), mounted last in `createApp`. It keeps the status and answers
  `{ "error": "HTTP <status>" }` — the same text the client showed when this was Express's HTML page.
  A 5xx is logged with its stack; a 4xx is logged without its message, which can quote the body.
- **An `async` handler's unexpected error is answered, not lost** (SERVER-DEFECTS-1): `POST
  /api/races/:shortKey/verify`, `POST /api/auth/login` and `POST /api/auth/change-password` run
  through `asyncRoute` (`server/utils/asyncRoute.js`), which logs the error with its route and
  answers `500 { error: 'internal error' }`; the server keeps running. The other `async` handlers
  (`POST /api/auth/setup`, `POST`/`PUT`/`DELETE /api/users`) already answer every error inside their
  own `try`.
- Uploads (the three image routes) go through `uploadSingleImage` (`server/utils/imageUpload.js`)
  using multer with in-memory storage, a 10 MB limit (`:21`, `:64-82`) and a MIME pre-filter for
  `image/jpeg|png|webp` (`:19`, `:74-80`). It answers **413** for a file over 10 MB (`:115-118`),
  **400** "File type not allowed…" for a disallowed MIME type (`:120-123`), and **400** "File upload
  failed." for any other multer error, such as a wrong field name (`:125`), a second file or any text
  field beside the image (one file part and nothing else is accepted, AUDIT-1 A5M-04). The upload runs **before**
  the handler looks up the record, so these errors come before the record's 404. The handler then
  checks the magic bytes (`server/utils/imageUpload.js` → `detectMagicType`); the client's `Content-Type` is
  ignored.

---

## Health (`/api/health`)

The build-identity probe and, since AUDIT-1 A10-05 (2026-10-12), the account-store check. Mounted in the
app factory (`server/src/app.js` → `GET /api/health`); the handler is `server/src/health.js`.

### `GET /api/health`

- **Who:** public (`server/src/auth/guards.js` → `PUBLIC_PATHS`); `HEAD /api/health` too, with the same status and
  no body (HEAD is judged as GET, `:146-150`).
- **Request:** none.
- **Response:** 200 `{status: "ok", timestamp: <ISO string>, build: {commit, branch, dirty?, reason?}}`
  (`server/src/health.js`). The keys and their order are unchanged by A10-05. The `build` shape is in `server/src/buildIdentity.js` → `buildIdentity`. When nothing
  supplied the commit or branch, those read `'unknown'` and `reason` says why (`server/src/buildIdentity.js`).
- **Errors:** 503 `{status: "error", timestamp, build, problems: [{store: "users", code, message}]}` when
  the account store (`users.json`) cannot be read — nobody could sign in. `code` is the error's code (for
  example `USERS_STORE_CORRUPT`); `message` is a fixed sentence, so no file path reaches this public route
  (`server/src/health.js` → `healthProblems`, `createHealthHandler`). A missing `users.json` is a fresh install and healthy. A damaged race
  store is not a health failure (only the race routes fail).
- **Under a base path** (website mode, `RA_BASE_PATH=/games/race`): the same route at
  **`/games/race/api/health`**, public, no cookie needed — the address the website's
  `game_health_path` names (its `docs/GAME-INTEGRATION.md` §6). Nothing outside the base path
  answers, so `/api/health` there is not this route (`server/src/website/health.integration.test.js`).

---

## Auth (`/api/auth`)

Setup, login, logout, the current user and changing your own password, with an atomic bootstrap for
the first admin (`server/src/auth/authRouter.js` → its header comment).

### `GET /api/auth/setup-needed`

- **Who:** public (`server/src/auth/guards.js` → `PUBLIC_PATHS`).
- **Request:** none.
- **Response:** 200 `{setupNeeded: boolean}`. It is true only when the setup marker file is absent
  **and** the user store is empty (`server/src/auth/authRouter.js` → `GET /setup-needed`).
- **Errors:** none of its own.

### `POST /api/auth/setup`

- **Who:** public (`server/src/auth/guards.js` → `PUBLIC_PATHS`), gated by a bootstrap token. Rate-limited per IP,
  counting every request (`server/src/app.js` → `use('/api/auth/setup')`, `server/src/auth/rateLimit.js` → `createSetupLimiter`).
- **Request:** header `x-bootstrap-token`, compared in constant time with `RA_BOOTSTRAP_TOKEN`. A
  token in the body is not read (header read at `server/src/auth/authRouter.js` → `POST /setup`, constant-time compare at `POST /setup`,
  helper at `:28-32`). Body `{username: string, password: string}`, both required and
  non-blank (`server/src/auth/authRouter.js` → `POST /setup`), and the password must meet the new-password rule — at least `PASSWORD_MIN_LENGTH` (10) characters — checked before the marker is taken (`server/src/auth/authRouter.js` → `POST /setup`, the rule at `server/src/auth/usersStore.js`). The role is always `admin` and the team is the
  founding constant `FOUNDING_TEAM`; neither is read from the body (`server/src/auth/authRouter.js`).
- **Response:** 201 `{username, role, team}`, and the session is regenerated, which signs the caller
  in (`server/src/auth/authRouter.js` → `POST /setup`). It is still 201 if that auto-login fails after the
  commit (`:167-179`).
- **Errors:**
  - 409 `setup already complete`: the marker exists (`server/src/auth/authRouter.js` → `POST /setup`), it was
    created by a concurrent request (`:97`), or users exist without the marker (`:106-116`).
  - 403 `setup not available`: `RA_BOOTSTRAP_TOKEN` is unset (`server/src/auth/authRouter.js`)
    or the token is wrong (`:63-76`). The two answers are deliberately identical.
  - 400 `Password must be at least 10 characters long`: the password is shorter than the rule
    (`server/src/auth/authRouter.js` → `POST /setup`).
  - 400 `invalid username or password`: the body is missing or blank (`server/src/auth/authRouter.js` → `POST /setup`),
    or the store rejects the username, password or role (`:198-200`).
  - 500 `setup failed`: the marker could not be opened (`server/src/auth/authRouter.js` → `POST /setup`), or
    any other failure before the commit (`:201`).
  - 429 from the setup limiter (`server/src/auth/rateLimit.js` → `createSetupLimiter`). CSRF 403.

### `POST /api/auth/login`

- **Who:** public (`server/src/auth/guards.js` → `PUBLIC_PATHS`). Rate-limited per IP, counting failures only
  (`server/src/app.js` → `use('/api/auth/login')`, `server/src/auth/rateLimit.js` → `createLoginLimiter`).
- **Request:** body `{username, password}`. There is no explicit validation; a missing field simply
  fails to match. The username is looked up normalised (NFC, trimmed, lower-cased,
  `server/src/auth/usersStore.js` → `normalizeUsername`) (`server/src/auth/authRouter.js` → `POST /login`).
- **Response:** 200 `{username, role, team}` (`team` may be `null`), after the session is
  regenerated (`server/src/auth/authRouter.js` → `POST /login`).
- **Errors:**
  - 401 `invalid credentials`: unknown user (`server/src/auth/authRouter.js` → `POST /login`, which
    deliberately spends the same time on a dummy hash) or wrong password (`:220-223`).
  - 500 `login failed`: session regenerate or save failed (`server/src/auth/authRouter.js` → `POST /login`).
  - 429 from the login limiter (`server/src/auth/rateLimit.js` → `createLoginLimiter`). CSRF 403.

### `POST /api/auth/logout`

- **Who:** any signed-in user (not public, so `server/src/auth/guards.js` → `createRequireAuth`). The handler repeats
  the check inline (`server/src/auth/authRouter.js` → `POST /logout`), but the guard always answers first.
- **Request:** none.
- **Response:** 200 `{ok: true}`. The session is destroyed and the cookie cleared, as is the legacy
  `ra.sid` cookie (`server/src/auth/authRouter.js` → `POST /logout`).
- **Errors:** 401 from the guard (`server/src/auth/guards.js` → `createRequireAuth`). 500
  `logout failed` when destroying the session fails (`server/src/auth/authRouter.js` → `POST /logout`). CSRF 403.

### `POST /api/auth/change-password`

- **Who:** any signed-in user, and only for **their own** password. The target is
  `req.authUser.id` and never the body (`server/src/auth/authRouter.js` → `POST /change-password`). It is not in
  `ROUTE_POLICY`. Rate-limited to 5 failures per user (`server/src/app.js` → `use('/api/auth/change-password')`,
  `server/src/auth/rateLimit.js` → `createChangePasswordLimiter`).
- **Request:** body `{currentPassword, newPassword}` (`server/src/auth/authRouter.js` → `POST /change-password`).
  `newPassword` must be non-blank and at least `PASSWORD_MIN_LENGTH` (10) characters, by the store's rule
  (`server/src/auth/usersStore.js` → `updateUser`, `PASSWORD_MIN_LENGTH`). Never checked at sign-in, so an older shorter password
  keeps working until it is changed.
- **Response:** 200 `{ok: true}`. The epoch bump ends the user's **other** sessions; this session is
  re-stamped so it survives (`server/src/auth/authRouter.js` → `POST /change-password`).
- **Errors:**
  - 401 from the guard (`server/src/auth/guards.js` → `createRequireAuth`). The inline 401s at
    `server/src/auth/authRouter.js` → `POST /change-password` are defensive.
  - 401 `invalid credentials`: wrong current password (`server/src/auth/authRouter.js` → `POST /change-password`).
  - 400 `Password must not be empty` or `Password must be at least 10 characters long`: `newPassword` is
    missing, blank or too short. The store raises `INVALID_PASSWORD` with that message, or `EMPTY_UPDATE` for a
    missing one (`server/src/auth/authRouter.js` → `POST /change-password`).
  - 500 `internal error` (`server/src/auth/authRouter.js` → `POST /change-password`).
  - 429 from the change-password limiter (`server/src/auth/rateLimit.js` → `createChangePasswordLimiter`). CSRF 403.

### `GET /api/auth/me`

- **Who:** any signed-in user (`server/src/auth/guards.js` → `createRequireAuth`). The handler repeats the check
  inline (`server/src/auth/authRouter.js` → `GET /me`).
- **Request:** none.
- **Response:** 200 `{username, role, team}`, where `team` may be `null`, plus `displayName` for a
  director who signed in through the website (WEBSITE-EMBED-1) — absent for every local user
  (`server/src/auth/authRouter.js`).
- **Errors:** 401 from the guard (`server/src/auth/guards.js` → `createRequireAuth`). The handler's own
  401s (`server/src/auth/authRouter.js` → `GET /me`) are defensive.

### `GET <base>/auth/website` — website mode only (WEBSITE-EMBED-1)

- **Who:** the Seasonal Entertainment website's proxy: the TCP peer must be in
  `RA_WEBSITE_TRUSTED_PROXIES` AND `X-Ra-Proxy-Secret` must match (`server/src/website/websiteSignIn.js`).
  Mounted only when `RA_MODE=website` (`server/src/app.js`).
- **Request:** the identity headers ([AUTH.md](AUTH.md) §10); optional `?returnTo=<path under the base path>`.
- **Response:** 303 to `returnTo` (or the base path), with a new session: a director or admin
  (a user record `website:<id>`), a player identity only, or none for a guest.
- **Errors:** 403 `Forbidden` (wrong peer or secret, no detail); 400 (malformed identity headers);
  403 (a locked or deleted member).
- **In website mode these answer 404** (`server/src/website/closedInWebsiteMode.js`):
  `POST /api/auth/login`, `GET /api/auth/setup-needed`, `POST /api/auth/setup`,
  `POST /api/auth/change-password`, and everything under `/api/users`.

---

## Users (`/api/users`)

Lists, creates, updates and deletes race directors (user accounts). The router itself has no auth
checks; it relies on the guard stack (`server/src/auth/usersRouter.js` → its header comment).

A user object returned below is the stored record minus `passwordHash` and `sessionEpoch`
(`server/src/auth/usersStore.js` → `toSafeUser`): `{id, username, usernameNormalized, role, team,
teamNormalized, createdAt, createdBy}` (the record is built at `server/src/auth/usersStore.js` → `createUser`).

### `GET /api/users`

- **Who:** admin only (`server/src/auth/guards.js` → `ROUTE_POLICY`).
- **Request:** none.
- **Response:** 200 `[user, …]` (`server/src/auth/usersRouter.js` → `GET /`).
- **Errors:** 401 (`server/src/auth/guards.js` → `createRequireAuth`). 403 for an operator
  (`server/src/auth/guards.js` → `createRequireAdmin`). A corrupt `users.json` throws `USERS_STORE_CORRUPT`
  (`server/src/auth/usersStore.js` → `createUsersStore`), which is not caught and so becomes Express's default 500
  HTML page. The same throw would already fail `requireAuth`'s lookup.

### `POST /api/users`

- **Who:** admin only (`server/src/auth/guards.js` → `ROUTE_POLICY`).
- **Request:** body `{username, password, role, team, allowNewTeam?}` (`server/src/auth/usersRouter.js` → `POST /`).
  - `username`: non-blank, and unique after normalisation (`server/src/auth/usersStore.js`).
  - `password`: non-blank and at least `PASSWORD_MIN_LENGTH` (10) characters (`server/src/auth/usersStore.js`, the
    rule at `:39-53`); a refusal names the rule.
  - `role`: `"operator"` or `"admin"` (`server/src/auth/usersStore.js`).
  - `team`: a non-blank string with no default (`server/src/auth/teams.js` → `isWellFormedTeam`,
    `server/src/auth/usersStore.js` → `resolveTeam`). It must match an existing team, compared normalised,
    and the existing spelling is adopted. A new team is accepted only when `allowNewTeam === true`
    (`server/src/auth/usersStore.js` → `resolveTeam`, `server/src/auth/usersRouter.js` → `POST /`).
- **Response:** 201 user object (`server/src/auth/usersRouter.js` → `POST /`).
- **Errors:**
  - 409 `username already taken` (`server/src/auth/usersRouter.js` → `POST /`).
  - 400 `{error, knownTeams: [...]}` for an unknown team (`server/src/auth/usersRouter.js` → `POST /`).
  - 400 `{error}` for `INVALID_USERNAME`, `INVALID_PASSWORD`, `INVALID_ROLE` or `INVALID_TEAM`
    (`server/src/auth/usersRouter.js` → `POST /`).
  - 500 `internal error` (`server/src/auth/usersRouter.js` → `POST /`).
  - 401 and 403 from the guards. CSRF 403.

### `PUT /api/users/:id`

- **Who:** admin only (`server/src/auth/guards.js` → `ROUTE_POLICY`).
- **Request:** path `id` (the user's UUID). Body `{role?, password?, team?, allowNewTeam?}`
  (`server/src/auth/usersRouter.js` → `PUT /:id`), with at least one of role, password or team present. An
  empty-string `password` counts as absent (`server/src/auth/usersStore.js`). The role, team
  and `allowNewTeam` rules are the same as for create (`server/src/auth/usersStore.js`).
  A password must meet the same rule as on create (at least 10 characters,
  `server/src/auth/usersStore.js` → `PASSWORD_MIN_LENGTH`). Setting a password bumps `sessionEpoch`, which signs that user out everywhere
  (`server/src/auth/usersStore.js` → `updateUser`). An admin who changes their own password keeps the
  current session (`server/src/auth/usersRouter.js` → `PUT /:id`).
- **Response:** 200 user object (`server/src/auth/usersRouter.js` → `PUT /:id`).
- **Errors:**
  - 404 `user not found` (`server/src/auth/usersRouter.js` → `PUT /:id`).
  - 409: demoting the last admin (`server/src/auth/usersRouter.js` → `PUT /:id`, `server/src/auth/usersStore.js` → `updateUser`).
  - 400 `{error, knownTeams}` for an unknown team (`server/src/auth/usersRouter.js` → `PUT /:id`).
  - 400 for `INVALID_ROLE`, `INVALID_PASSWORD`, `INVALID_TEAM` or `EMPTY_UPDATE` (`server/src/auth/usersRouter.js`).
  - 500 (`server/src/auth/usersRouter.js` → `PUT /:id`).
  - 401 and 403 from the guards. CSRF 403.

### `DELETE /api/users/:id`

- **Who:** admin only (`server/src/auth/guards.js` → `ROUTE_POLICY`).
- **Request:** path `id`.
- **Response:** 200 with the deleted user object (`server/src/auth/usersRouter.js` → `DELETE /:id`). Note:
  200 with a body, not 204.
- **Errors:**
  - 404 `user not found` (`server/src/auth/usersRouter.js` → `DELETE /:id`).
  - 409: deleting the last admin (`server/src/auth/usersRouter.js` → `DELETE /:id`, `server/src/auth/usersStore.js` → `deleteUser`).
  - 500 (`server/src/auth/usersRouter.js` → `DELETE /:id`).
  - 401 and 403 from the guards. CSRF 403.

---

## Tracks (`/api/tracks`)

Track records with CRUD and a background-image upload (`server/src/routes/tracks.js` → its header comment), held in an
in-memory map that is loaded at boot from `DATA_ROOT/tracks/*.json` (`:44`, `:54-71`). Images live in
`DATA_ROOT/backgrounds` (`:45`). **Not team-scoped:** every signed-in user sees and edits the same
tracks. Every create, update, upload or background removal also writes a timestamped backup
(`:374-387`).

### `GET /api/tracks`

- **Who:** any signed-in user (not in `ROUTE_POLICY`; `server/src/auth/guards.js` → `createRequireAuth`).
- **Request:** none.
- **Response:** 200 `[summary, …]`. Each summary is the track record without `innerPoints`,
  `outerPoints`, `centerPoints` and `backgroundImageFile`, plus `pointCount: {inner, outer}`
  (`server/src/routes/tracks.js` → `toSummary`, `GET /`).
- **Errors:** 401 (`server/src/auth/guards.js` → `createRequireAuth`).

### `GET /api/tracks/:id`

- **Who:** any signed-in user (`server/src/auth/guards.js` → `createRequireAuth`).
- **Request:** path `id`.
- **Response:** 200 with the full track record minus `backgroundImageFile` (`server/src/routes/tracks.js`).
- **Errors:** 404 `Track not found` (`server/src/routes/tracks.js` → `GET /:id`). 401.

### `GET /api/tracks/:id/background`

- **Who:** any signed-in user (`server/src/auth/guards.js` → `createRequireAuth`). The admin regex for tracks covers
  only the three promote/export suffixes (`:68`).
- **Request:** path `id`.
- **Response:** 200 binary image stream. `Content-Type` comes from the stored file's extension
  (`image/jpeg|png|webp`, else `application/octet-stream`), with `X-Content-Type-Options: nosniff`
  (`server/src/routes/tracks.js` → `GET /:id/background`, `server/utils/imageUpload.js` → `IMAGE_MIME`).
- **Errors:**
  - 404 `Track not found` (`server/src/routes/tracks.js` → `GET /:id/background`).
  - 404 `No background` (`:585`).
  - 404 `Background file missing`: the stored name is unsafe (`:586-587`,
    `server/utils/isSafeAssetFilename.js` → `isSafeAssetFilename`) or the file is absent (`server/src/routes/tracks.js` → `GET /:id/background`).
  - 500 `Failed to read background`, if headers have not yet been sent (`:596-598`).
  - 401.

### `POST /api/tracks`

- **Who:** any signed-in user (`server/src/auth/guards.js` → `createRequireAuth`).
- **Request:** JSON body, validated by `validateTrackBodyForCreate` (`server/src/routes/tracks.js`):
  - `name`: non-blank string, at most 100 characters (`:435-439`, `:145`).
  - `closed`: boolean (`:440-442`).
  - `worldWidth`, `worldHeight`: numbers (`:443-445`).
  - Geometry: `centerPoints` with at least 2 points, or `innerPoints` **and** `outerPoints` with at
    least 2 points each (`:446-453`). Each point is `{x,y}` or `[x,y]` with finite coordinates,
    \|coord\| ≤ 10000 (`:257-280`, `:455-464`, `:141`).
  - `surfaceClasses?`: array of strings (`:466-473`).
  - `maxRacers?`: a positive number or `null` (`:474-478`).
  - `trackLights?`: an object with `color?` (`#RRGGBB`), `style?`
    (`steady|sequence|sync_pulse|random_flash`) and `speed?` (number, 0.1–3.0) (`:479-482`, `:107-130`).
  - `effects?`: an array of objects; `config.count`, when present, must be an integer from 0 to
    480000 (`:483-486`, `:283-309`, `:138`).
  - `geometryId?` and `createdAt?` are taken from the body if given (`:610`, `:634`).
  - **Only the fields of the allow-list** `TRACK_FIELDS` (`:161-196`, AUDIT-1 A5M-13, 2026-10-12): what the Track
    Editor and the Track Manager send, every seed key, the server's own fields, `pointCount` and the legacy
    names `defaultDuration`, `racerTypeId`, `racerId`, `trackWidth`. Any other field → 400 `A track has no field
    "<name>" — remove it and save again`. Numbers are bounded (`TRACK_NUMBER_BOUNDS`, `:205-216`):
    `worldWidth`/`worldHeight` 1–10000, `width` 0–10000, `pathLengthPx` 0–10,000,000, `defaultLaps` 0–1000,
    `defaultDurationSec` 0–86400, `maxRacers` 0–100000 or `null`, `defaultWinners` 0–1000; text fields have
    generous lengths; every number inside `effects` is finite and within ±480000 → otherwise 400
    `<field> must be a number from <min> to <max>` (`:234-256`, `server/utils/recordFields.js`). The allowed
    fields are spread over the defaults (`:613-636`), except that `backgroundImage` is dropped and `id`,
    `isDefault: false` and `backgroundImageFile: null` are forced. Stored records are never checked on read.
- **Response:** 201 with the new record minus `backgroundImageFile`. The `id` is 12 hex characters
  (`server/src/routes/tracks.js` → `generateId`). Defaults for unsent fields: `icon`, `description`,
  `defaultRacerTypeId: 'horse'`, `color`, `defaultLaps: 2`, `defaultDurationSec: 60`,
  `surfaceClasses: []`, `trackLights` (`:614-636`, `:643-644`). No `defaultWinners` since 2026-10-12 (AUDIT-1
  A2-14); a stored track that has it keeps it, and it is still accepted in a body.
- **Errors:** 400 `{error: "<messages joined by '; '>"}` (`server/src/routes/tracks.js` → `POST /`). 401.
  CSRF 403.

### `PUT /api/tracks/:id`

- **Who:** any signed-in user (`server/src/auth/guards.js` → `createRequireAuth`). This includes default tracks: there
  is no `isDefault` check on update.
- **Request:** path `id`. A partial JSON body, validated by `validateTrackBodyForUpdate`, which checks
  only the fields present (`server/src/routes/tracks.js` → `validateTrackBodyForUpdate`). The rules are the same as for
  create. If any geometry key is present, the geometry must be complete (`:515-537`). `geometryId`
  must be a string or `null` (`:538-542`). The allow-list and bounds are those of create, with the rule
  for doubt: a key the stored record already has, and a number equal to the stored one, always pass
  (`server/utils/recordFields.js`). Other fields are merged over the existing record. `id`,
  `isDefault`, `backgroundImageFile` and `createdAt` are preserved; `geometryId` is taken from the
  body if the key is present (`:658-668`).
- **Response:** 200 with the updated record minus `backgroundImageFile` (`server/src/routes/tracks.js`).
- **Errors:** 404 `Track not found` (`server/src/routes/tracks.js` → `PUT /:id`). 400 joined messages
  (`:652-656`). 401. CSRF 403.

### `DELETE /api/tracks/:id`

- **Who:** any signed-in user (`server/src/auth/guards.js` → `createRequireAuth`).
- **Request:** path `id`.
- **Response:** 204, empty. The JSON file and the background image are removed; the image is removed
  only if its stored name is safe (`server/src/routes/tracks.js` → `DELETE /:id`, `removeBackgroundFile`).
- **Errors:** 404 `Track not found` (`server/src/routes/tracks.js` → `DELETE /:id`). 403 `Cannot delete default
  track…` when `isDefault` is set (`:682-687`). 401. CSRF 403.

### `DELETE /api/tracks/:id/background`

- **Who:** any signed-in user (`server/src/auth/guards.js` → `createRequireAuth`).
- **Request:** path `id`.
- **Response:** 204. The file is removed only if its name is safe, and `backgroundImageFile` is set
  to `null` (`server/src/routes/tracks.js`). It is still 204 when the track had no background.
- **Errors:** 404 `Track not found` (`server/src/routes/tracks.js` → `DELETE /:id/background`). 401. CSRF 403.

### `POST /api/tracks/:id/background`

- **Who:** any signed-in user (`server/src/auth/guards.js` → `createRequireAuth`).
- **Request:** path `id`. `multipart/form-data` with the file in field **`background`**
  (`server/src/routes/tracks.js` → `POST /:id/background`), at most 10 MB, PNG/JPEG/WebP. It is stored as `<id>.<ext>`;
  an older file under another extension is deleted, only if its stored name is safe (`:735-736`).
- **Response:** 200 `{backgroundImageFile: "<id>.<png|jpg|webp>"}` (`server/src/routes/tracks.js` → `POST /:id/background`).
- **Errors:**
  - Upload-helper 413 or 400 (`server/utils/imageUpload.js` → `uploadSingleImage`), before the record lookup.
  - 404 `Track not found` (`server/src/routes/tracks.js` → `POST /:id/background`).
  - 400 `No file uploaded (field name: background)` (`:717-718`).
  - 400 `File type not allowed…`: the magic bytes are not PNG, JPEG or WebP (`:722-727`).
  - 401. CSRF 403.

### `POST /api/tracks/:id/set-default`

- **Who:** admin only (`server/src/auth/guards.js` → `ROUTE_POLICY`).
- **Request:** path `id`; no body.
- **Response:** 200 with the full stored record, now `isDefault: true` with a new `updatedAt`. This
  is the raw record, so `backgroundImageFile` is included (`server/src/routes/_defaultPromote.js` → `POST /:id/set-default`,
  attached by `server/src/routes/tracks.js`'s `attachPromoteExport` call).
- **Errors:** 404 `Not found` (`server/src/routes/_defaultPromote.js` → `POST /:id/set-default`). 401. 403
  (`server/src/auth/guards.js` → `createRequireAdmin`). CSRF 403.

### `POST /api/tracks/:id/clear-default`

- **Who:** admin only (`server/src/auth/guards.js` → `ROUTE_POLICY`).
- **Request:** path `id`; no body.
- **Response:** 200 with the full record, now `isDefault: false` (`server/src/routes/_defaultPromote.js` → `POST /:id/clear-default`).
- **Errors:** 404 `Not found` (`server/src/routes/_defaultPromote.js` → `POST /:id/clear-default`). 401. 403. CSRF 403.

### `GET /api/tracks/:id/export-seed`

- **Who:** admin only (`server/src/auth/guards.js` → `ROUTE_POLICY`).
- **Request:** path `id`.
- **Response:** 200 with the full record. When there is a background, it also carries
  `_backgroundAssetRelPath: "server/data/backgrounds/<file>"`
  (`server/src/routes/_defaultPromote.js` → `GET /:id/export-seed`, `server/src/routes/tracks.js`, its `exportSeed`).
- **Errors:** 404 `Not found` (`server/src/routes/_defaultPromote.js` → `GET /:id/export-seed`). 401. 403.

---

### Track notes kept from the earlier reference

**Validation (POST/PUT):** `name` (non-empty string, max 100 characters), `closed` (boolean), `worldWidth`/`worldHeight` (numbers), geometry (`centerPoints ≥ 2` OR both `innerPoints ≥ 2` and `outerPoints ≥ 2`). Additionally: `effects[*].config.count` must be a finite integer 0–1000; geometry coordinates must be finite numbers with `|coord| ≤ 10000`.

**Upload validation (POST /:id/background):** Accepted types are PNG, JPEG, and WebP only. Validation is against magic bytes (file content), not the client-supplied `Content-Type` header — non-image types are rejected before buffering. Response includes `X-Content-Type-Options: nosniff`.

**Atomic writes:** all JSON files are written to a `.tmp` file and renamed — no partial-write corruption.

**Storage:** `server/data/tracks/<id>.json` + `server/data/backgrounds/<id>.(jpg|png|webp)`

---

## Surface classes (`/api/surface-classes`)

Custom surface classes and overrides of the default classes, one file each under
`DATA_ROOT/surface-classes`. The code defaults live in the client (`server/src/routes/surfaceClasses.js` → its header comment).
Not team-scoped.

A class object: `{id, label, generatorId, config, isDefault: false, isOverride, createdAt, updatedAt}`
(`server/src/routes/surfaceClasses.js` → `POST /`).

### `GET /api/surface-classes`

- **Who:** any signed-in user. The admin entry covers only mutating methods (`server/src/auth/guards.js` → `ROUTE_POLICY`, `createRequireAuth`).
- **Request:** none.
- **Response:** 200 `[class, …]` (`server/src/routes/surfaceClasses.js` → `GET /`).
- **Errors:** 401.

### `GET /api/surface-classes/:id`

- **Who:** any signed-in user (`server/src/auth/guards.js` → `createRequireAuth`).
- **Request:** path `id`.
- **Response:** 200 with the class (`server/src/routes/surfaceClasses.js` → `GET /:id`).
- **Errors:** 404 `Surface class not found` (`server/src/routes/surfaceClasses.js` → `GET /:id`). 401.

### `POST /api/surface-classes`

- **Who:** admin only (`server/src/auth/guards.js` → `ROUTE_POLICY`).
- **Request:** body validated by `validateBody` (`server/src/routes/surfaceClasses.js`):
  - `id`: matches `^[a-z0-9_-]+$` (`server/utils/isValidId.js`).
  - `label`: non-blank, at most 100 characters after trimming (`:69-73`, `:29`).
  - `generatorId`: one of `particle|cloud|splash|line` (`:74-76`, `:26`).
  - `config`: a non-array object (`:77-79`).
  - `isOverride?`: kept only when it is literally `true` (`:117`).
- **Response:** 201 with the class (`server/src/routes/surfaceClasses.js` → `POST /`).
- **Errors:** 400 joined messages (`server/src/routes/surfaceClasses.js` → `POST /`). 409 `Surface class
  '<id>' already exists` (`:105-107`). 401. 403 (`server/src/auth/guards.js` → `createRequireAdmin`). CSRF 403.

### `PUT /api/surface-classes/:id`

- **Who:** admin only (`server/src/auth/guards.js` → `ROUTE_POLICY`).
- **Request:** path `id`, which must pass `isValidId`. The body follows the same rules as POST; a
  body `id`, if present, must equal the path id (`server/src/routes/surfaceClasses.js`).
  This is an **upsert**: it creates the class if it is missing (`:127-131`). `isOverride` stays true
  once it has been set (`:152`).
- **Response:** 200 with the class (`server/src/routes/surfaceClasses.js` → `PUT /:id`). It is 200 even when
  the class was created.
- **Errors:** 400 `id in body must match URL parameter` (`server/src/routes/surfaceClasses.js` → `PUT /:id`).
  400 joined messages (`:141-142`). 401. 403. CSRF 403.

### `DELETE /api/surface-classes/:id`

- **Who:** admin only (`server/src/auth/guards.js` → `ROUTE_POLICY`).
- **Request:** path `id`.
- **Response:** 204 (`server/src/routes/surfaceClasses.js` → `DELETE /:id`).
- **Errors:** 404 `Surface class not found` (`server/src/routes/surfaceClasses.js` → `DELETE /:id`). 401. 403. CSRF 403.

---

### Surface-class notes kept from the earlier reference

#### Request body — POST / PUT

```json
{
  "id": "lava",
  "label": "Lava",
  "generatorId": "particle",
  "config": {
    "color": "#ff4400",
    "sizeMin": 2,
    "sizeMax": 5,
    "lifetimeFrames": 20,
    "spawnProbability": 0.5,
    "drift": 1,
    "gravity": 0
  },
  "isOverride": false
}
```

**Validation:**

- `id` — required; lowercase alphanumeric + hyphens/underscores only (`[a-z0-9_-]+`)
- `label` — required, non-empty string, max 100 characters
- `generatorId` — required; one of `"particle"`, `"cloud"`, `"splash"`, `"line"`
- `config` — required, non-array object

**Status codes:**

- `201 Created` — successful POST
- `200 OK` — successful PUT (update or upsert)
- `204 No Content` — successful DELETE
- `400 Bad Request` — validation failure
- `404 Not Found` — GET/DELETE on unknown id
- `409 Conflict` — POST with an id that already exists

#### Default overrides

To override a built-in default class, POST with the same `id` as the default and `isOverride: true`. The frontend registry merges the backend override over the code default. Deleting an override reverts to the code default.

#### Storage

`server/data/surface-classes/<id>.json` — one file per stored class. Atomic write (`.tmp` + rename).

---

## Player groups (`/api/player-groups`)

Saved lists of player names. Signed-in users have CRUD; admins promote, demote and export. One file
per group under `DATA_ROOT/player-groups` (`server/src/routes/playerGroups.js` → its header comment). Not team-scoped.

A group object: `{id, name, players: string[], isDefault, createdAt, updatedAt}`
(`server/src/routes/playerGroups.js` → `POST /`).

### `GET /api/player-groups`

- **Who:** any signed-in user. The admin regex covers only the three suffixes (`server/src/auth/guards.js` → `ROUTE_POLICY`, `createRequireAuth`).
- **Request:** none.
- **Response:** 200 `[group, …]` (`server/src/routes/playerGroups.js` → `GET /`).
- **Errors:** 401.

### `GET /api/player-groups/:id`

- **Who:** any signed-in user (`server/src/auth/guards.js` → `createRequireAuth`).
- **Request:** path `id`.
- **Response:** 200 with the group (`server/src/routes/playerGroups.js` → `GET /:id`).
- **Errors:** 404 `Player group not found` (`server/src/routes/playerGroups.js` → `GET /:id`). 401.

### `POST /api/player-groups`

- **Who:** any signed-in user (`server/src/auth/guards.js` → `createRequireAuth`).
- **Request:** body validated by `validateBody` (`server/src/routes/playerGroups.js`):
  - `name`: non-blank, at most 100 characters after trimming (`:71-75`, `:35`).
  - `players`: a non-empty array of at most 200 entries (`:77-82`, `:40`). Every entry is a
    non-blank string (`:83-85`) of at most 32 characters after trimming (`:86-91`,
    `shared/nameLimits.mjs` → `PLAYER_NAME_MAX_LENGTH`, `tooLongNames`). No two entries may be the same name, ignoring case,
    surrounding spaces and repeated spaces (`server/src/routes/playerGroups.js` → `validateBody`, `shared/playerNames.mjs` → `doubledNames`).
  - `id?`: must satisfy `isValidId` if given, otherwise a random UUID is used (`server/src/routes/playerGroups.js`).
  - `isDefault` in the body is ignored (`:161`).
  - **No other field** (AUDIT-1 A5M-13, 2026-10-12): the allow-list `GROUP_FIELDS` is `id`, `name`,
    `players`, `isDefault`, `createdAt`, `updatedAt` (`server/src/routes/playerGroups.js`); any other → 400
    `A player group has no field "<name>" — remove it and save again`. On a PUT a key the stored record
    already has always passes. Extra fields used to be ignored.
- **Response:** 201 with the group, its name and players trimmed (`server/src/routes/playerGroups.js` → `POST /`).
- **Errors:** 400 `{error: "<joined>", errors: [...]}` (`server/src/routes/playerGroups.js` → `POST /`).
  409 `Player group '<id>' already exists` (`:152-154`). 401. CSRF 403.

### `PUT /api/player-groups/:id`

- **Who:** any signed-in user (`server/src/auth/guards.js` → `createRequireAuth`).
- **Request:** path `id`. The body follows the same `name` and `players` rules as POST, and both are
  required (`server/src/routes/playerGroups.js` → `PUT /:id`). `isDefault` is preserved (`isDefault`).
- **Response:** 200 with the group (`server/src/routes/playerGroups.js` → `PUT /:id`).
- **Errors:** 404 `Player group not found` (`server/src/routes/playerGroups.js` → `PUT /:id`). 400
  `{error, errors}` (`:178`). 401. CSRF 403.

### `DELETE /api/player-groups/:id`

- **Who:** any signed-in user (`server/src/auth/guards.js` → `createRequireAuth`).
- **Request:** path `id`.
- **Response:** 204 (`server/src/routes/playerGroups.js` → `DELETE /:id`).
- **Errors:** 404 (`server/src/routes/playerGroups.js` → `DELETE /:id`). 403 `Cannot delete a default player
  group` (`:199-201`). 401. CSRF 403.

### `POST /api/player-groups/:id/set-default`

- **Who:** admin only (`server/src/auth/guards.js` → `ROUTE_POLICY`).
- **Request:** path `id`; no body.
- **Response:** 200 with the group, now `isDefault: true` and with a new `updatedAt`
  (`server/src/routes/_defaultPromote.js` → `POST /:id/set-default`, attached by `server/src/routes/playerGroups.js`'s `attachPromoteExport` call).
- **Errors:** 404 `Not found` (`server/src/routes/_defaultPromote.js` → `POST /:id/set-default`). 401. 403. CSRF 403.

### `POST /api/player-groups/:id/clear-default`

- **Who:** admin only (`server/src/auth/guards.js` → `ROUTE_POLICY`).
- **Request:** path `id`; no body.
- **Response:** 200 with the group, now `isDefault: false` (`server/src/routes/_defaultPromote.js` → `POST /:id/clear-default`).
- **Errors:** 404 (`server/src/routes/_defaultPromote.js` → `POST /:id/clear-default`). 401. 403. CSRF 403.

### `GET /api/player-groups/:id/export-seed`

- **Who:** admin only (`server/src/auth/guards.js` → `ROUTE_POLICY`).
- **Request:** path `id`.
- **Response:** 200 with the record as stored. No `exportSeed` callback is passed, so the default
  JSON handler is used (`server/src/routes/_defaultPromote.js` → `GET /:id/export-seed`, `server/src/routes/playerGroups.js`'s `attachPromoteExport` call).
- **Errors:** 404 (`server/src/routes/_defaultPromote.js` → `GET /:id/export-seed`). 401. 403.

---

## Brands (`/api/brands`)

Event branding records: names, colours, sponsor text and a logo image. Signed-in users have CRUD and
the logo routes; admins promote, demote and export (`server/src/routes/brands.js` → its header comment). Records are
in `DATA_ROOT/brands` and logos in `DATA_ROOT/brand-logos` (`:47-48`). Not team-scoped.

A brand object: `{id, name, eventName, subtitle, primaryColor, secondaryColor, sponsorText,
logoFile, isDefault, logoMaxHeight, logoOpacity, logoCorner, createdAt, updatedAt}`
(`server/src/routes/brands.js` → `POST /`).

Body rules shared by POST and PUT (`validateBody`, `server/src/routes/brands.js`):

- `name`: required, non-blank, at most 100 characters after trimming (`:94-98`).
- `eventName`: required, non-blank, at most 100 characters (`:100-104`).
- `subtitle?`: a string of at most 200 characters, or `null` (`:106-112`).
- `sponsorText?`: a string of at most 200 characters, or `null` (`:114-120`).
- `primaryColor?`, `secondaryColor?`: `#rrggbb` (`:122-132`).
- `logoOpacity?`: a number from 0 to 1, after `Number()` coercion (`:134-139`).
- `logoMaxHeight?`: a number greater than 0 and at most 500 (`:141-146`, `:57`).
- `logoCorner?`: `bottom-right` or `top-right` (`:148-152`, `:61`).
- **No other field** (AUDIT-1 A5M-13, 2026-10-12): the allow-list `BRAND_FIELDS` (`:166-182`) is what the
  branding profiles send, the seed's keys, the server's own fields and the form-only `logo`; any other
  → 400 `A brand has no field "<name>" — remove it and save again` (`:185-188`). On a PUT a key the stored
  record already has always passes. Extra fields used to be ignored.

### `GET /api/brands`

- **Who:** any signed-in user. The admin regex covers only the three suffixes (`server/src/auth/guards.js` → `ROUTE_POLICY`, `createRequireAuth`).
- **Request:** none.
- **Response:** 200 `[brand, …]` (`server/src/routes/brands.js` → `GET /`).
- **Errors:** 401.

### `GET /api/brands/:id`

- **Who:** any signed-in user (`server/src/auth/guards.js` → `createRequireAuth`).
- **Request:** path `id`.
- **Response:** 200 with the brand (`server/src/routes/brands.js` → `GET /:id`).
- **Errors:** 404 `Brand not found` (`server/src/routes/brands.js` → `GET /:id`). 401.

### `POST /api/brands`

- **Who:** any signed-in user (`server/src/auth/guards.js` → `createRequireAuth`).
- **Request:** the body rules above, plus `id?`, which must satisfy `isValidId` and otherwise becomes
  a random UUID (`server/src/routes/brands.js` → `POST /`). `isDefault` in the body is ignored (`isDefault`).
- **Response:** 201 with the brand. Defaults: `primaryColor` `#000000`, `secondaryColor` `#ffffff`,
  `logoMaxHeight` 90, `logoOpacity` 0.9, `logoCorner` `bottom-right`, `logoFile` `null`
  (`server/src/routes/brands.js` → `POST /`).
- **Errors:** 400 `{error, errors}` (`server/src/routes/brands.js` → `POST /`). 409 `Brand '<id>' already
  exists` (`:224-226`). 401. CSRF 403.

### `PUT /api/brands/:id`

- **Who:** any signed-in user (`server/src/auth/guards.js` → `createRequireAuth`).
- **Request:** path `id`. The body rules above apply, so `name` and `eventName` are required on every
  PUT. Omitted optional fields keep their stored values; `isDefault` and `logoFile` are preserved
  (`server/src/routes/brands.js`). Ambiguity: a `subtitle` or `sponsorText` of `null` passes
  validation but is stored as the string `"null"` (`String(null)`, `:265-272`). POST instead turns
  `null` into `''` (`:233`, `:236`).
- **Response:** 200 with the brand (`server/src/routes/brands.js` → `PUT /:id`).
- **Errors:** 404 `Brand not found` (`server/src/routes/brands.js` → `PUT /:id`). 400 `{error, errors}`
  (`:257-258`). 401. CSRF 403.

### `DELETE /api/brands/:id`

- **Who:** any signed-in user (`server/src/auth/guards.js` → `createRequireAuth`).
- **Request:** path `id`.
- **Response:** 204. The logo file and the record are removed (`server/src/routes/brands.js` → `DELETE /:id`).
  The stored `logoFile` is unlinked only if its name is safe (`:298`,
  `server/utils/removeStoredAsset.js`).
- **Errors:** 404 (`server/src/routes/brands.js` → `DELETE /:id`). 403 `Cannot delete a default brand`
  (`:294-296`). 401. CSRF 403.

### `GET /api/brands/:id/logo`

- **Who:** any signed-in user (`server/src/auth/guards.js` → `createRequireAuth`).
- **Request:** path `id`.
- **Response:** 200 binary image stream, with `Content-Type` from the file extension and `nosniff`
  (`server/src/routes/brands.js` → `GET /:id/logo`).
- **Errors:**
  - 404 `Brand not found` (`server/src/routes/brands.js` → `GET /:id/logo`).
  - 404 `No logo` (`:312`).
  - 404 `Logo file missing`: the stored name is unsafe or the file is absent (`:313-317`).
  - 500 `Failed to read logo` (`:323-325`).
  - 401.

### `POST /api/brands/:id/logo`

- **Who:** any signed-in user (`server/src/auth/guards.js` → `createRequireAuth`).
- **Request:** path `id`. `multipart/form-data` with the file in field **`logo`**
  (`server/src/routes/brands.js` → `POST /:id/logo`), at most 10 MB, PNG/JPEG/WebP. It is stored as `<id>.<ext>`;
  an older file under another extension is deleted, only if its stored name is safe (`:347-350`).
- **Response:** 200 `{logoFile: "<id>.<ext>"}` (`server/src/routes/brands.js` → `POST /:id/logo`).
- **Errors:**
  - Upload-helper 413 or 400 (`server/utils/imageUpload.js` → `uploadSingleImage`).
  - 404 `Brand not found` (`server/src/routes/brands.js` → `POST /:id/logo`).
  - 400 `No file uploaded (field name: logo)` (`:333`).
  - 400 `File type not allowed…`: magic-byte check (`:336-341`).
  - 401. CSRF 403.

### `DELETE /api/brands/:id/logo`

- **Who:** any signed-in user (`server/src/auth/guards.js` → `createRequireAuth`).
- **Request:** path `id`.
- **Response:** 204, with `logoFile` set to `null` (`server/src/routes/brands.js`). The stored
  name is unlinked only if it is safe (`:366`).
- **Errors:** 404 `Brand not found` (`server/src/routes/brands.js` → `DELETE /:id/logo`). 401. CSRF 403.

### `POST /api/brands/:id/set-default`

- **Who:** admin only (`server/src/auth/guards.js` → `ROUTE_POLICY`).
- **Request:** path `id`; no body.
- **Response:** 200 with the brand, now `isDefault: true` (`server/src/routes/_defaultPromote.js` → `POST /:id/set-default`,
  attached by `server/src/routes/brands.js`'s `attachPromoteExport` call).
- **Errors:** 404 `Not found` (`server/src/routes/_defaultPromote.js` → `POST /:id/set-default`). 401. 403. CSRF 403.

### `POST /api/brands/:id/clear-default`

- **Who:** admin only (`server/src/auth/guards.js` → `ROUTE_POLICY`).
- **Request:** path `id`; no body.
- **Response:** 200 with the brand, now `isDefault: false` (`server/src/routes/_defaultPromote.js` → `POST /:id/clear-default`).
- **Errors:** 404 (`server/src/routes/_defaultPromote.js` → `POST /:id/clear-default`). 401. 403. CSRF 403.

### `GET /api/brands/:id/export-seed`

- **Who:** admin only (`server/src/auth/guards.js` → `ROUTE_POLICY`).
- **Request:** path `id`.
- **Response:** 200 with the record. When there is a logo, it also carries
  `_logoAssetRelPath: "server/data/brand-logos/<file>"` (`server/src/routes/brands.js`, its `exportSeed`).
- **Errors:** 404 (`server/src/routes/_defaultPromote.js` → `GET /:id/export-seed`). 401. 403.

---

## Racers (`/api/racers`)

User-created racer type configurations, with sprite upload, serving and deletion. The built-in types
stay in the client (`server/src/routes/racers.js` → its header comment). Records are in `DATA_ROOT/racers` and sprites
in `DATA_ROOT/racer-sprites` (`:43-44`). Not team-scoped. **There are no promote or export routes**,
and none of these paths is in `ROUTE_POLICY`.

Body rules shared by POST and PUT (`validateBody`, `server/src/routes/racers.js`). Required:

- `name`: non-blank (`:87-89`).
- `emoji`: non-blank (`:91-93`).
- `frameCount`, `basePeriodMs`, `displaySize`: not null or undefined (`:95-105`); bounded below.
- `trailStyle`: a string (`:107-109`).
- `coats`: a non-empty array (`:111-113`).
- `primaryColor`: a string (`:115-117`).

**Allow-list and bounds** (AUDIT-1 A5M-13, 2026-10-12; `validateRacerFields`, `server/src/routes/racers.js`):
only the fields of `RACER_FIELDS` (`:130-155` — what the Racer Editor sends and the server's own fields;
any other → 400 `A racer has no field "<name>" — remove it and save again`, where it used to be
ignored), and numbers within `RACER_NUMBER_BOUNDS` (`:161-171`): `frameCount` a whole number 1–256,
`basePeriodMs` 1–60000, `displaySize` 1–1000, `speedMultiplier` 0–10, `baseRotationOffset` −7–7,
`bodyFillX`/`bodyFillY` 0–1, `frameWidth`/`frameHeight` 1–10000 → otherwise 400 `<field> must be a number
from <min> to <max>`. On a PUT a key the stored record already has, and a number equal to the stored one,
always pass (`server/utils/recordFields.js`).

Optional fields are copied through only when they are present: `bodyFillX`,
`bodyFillY`, `frameWidth`, `frameHeight`, `tintMode`, `defaultCoatId`, `speedMultiplier`,
`baseRotationOffset`, `surfaceClasses` (`:227-235`, `:273-281`).

### `GET /api/racers`

- **Who:** any signed-in user (`server/src/auth/guards.js` → `createRequireAuth`).
- **Request:** none.
- **Response:** 200 `[racer, …]` (`server/src/routes/racers.js` → `GET /`).
- **Errors:** 401.

### `GET /api/racers/:id`

- **Who:** any signed-in user (`server/src/auth/guards.js` → `createRequireAuth`).
- **Request:** path `id`.
- **Response:** 200 with the racer (`server/src/routes/racers.js` → `GET /:id`).
- **Errors:** 404 `Racer not found` (`server/src/routes/racers.js` → `GET /:id`). 401.

### `POST /api/racers`

- **Who:** any signed-in user (`server/src/auth/guards.js` → `createRequireAuth`).
- **Request:** the body rules above. `id?` must satisfy `isValidId` and must not be a built-in racer
  id from `server/src/constants/builtinRacerIds.js` (`server/src/routes/racers.js` → `validateBody`); if it is
  omitted, a random UUID is used (`:209`).
- **Response:** 201 with the racer: the fields above plus `spriteFile: null`, `createdAt` and
  `updatedAt` (`server/src/routes/racers.js`).
- **Errors:** 400 `{error, errors}`, including the built-in id collision (`server/src/routes/racers.js` → `POST /`).
  409 `Racer '<id>' already exists` (`:211-213`). 401. CSRF 403.

### `PUT /api/racers/:id`

- **Who:** any signed-in user (`server/src/auth/guards.js` → `createRequireAuth`).
- **Request:** path `id`. The full body rules apply, with no id check (`server/src/routes/racers.js` → `PUT /:id`).
- **Response:** 200 with the racer (`server/src/routes/racers.js` → `PUT /:id`).
- **Errors:**
  - 409 `id "<id>" is a built-in racer type…`, checked **before** the 404 (`server/src/routes/racers.js` → `PUT /:id`).
  - 404 `Racer not found` (`:256`).
  - 400 `{error, errors}` (`:258-259`).
  - 401. CSRF 403.

### `DELETE /api/racers/:id`

- **Who:** any signed-in user (`server/src/auth/guards.js` → `createRequireAuth`).
- **Request:** path `id`.
- **Response:** 204 (`server/src/routes/racers.js` → `DELETE /:id`). There is no `isDefault` protection. The
  stored `spriteFile` is unlinked only if its name is safe (`:295`,
  `server/utils/removeStoredAsset.js`).
- **Errors:** 404 `Racer not found` (`server/src/routes/racers.js` → `DELETE /:id`). 401. CSRF 403.

### `GET /api/racers/:id/sprite`

- **Who:** any signed-in user (`server/src/auth/guards.js` → `createRequireAuth`).
- **Request:** path `id`.
- **Response:** 200 binary image stream, with `Content-Type` from the file extension and `nosniff`
  (`server/src/routes/racers.js` → `GET /:id/sprite`).
- **Errors:**
  - 404 `Racer not found` (`server/src/routes/racers.js` → `GET /:id/sprite`).
  - 404 `No sprite` (`:309`).
  - 404 `Sprite file missing`: the stored name is unsafe or the file is absent (`:310-314`).
  - 500 `Failed to read sprite` (`:320-322`).
  - 401.

### `POST /api/racers/:id/sprite`

- **Who:** any signed-in user (`server/src/auth/guards.js` → `createRequireAuth`).
- **Request:** path `id`. `multipart/form-data` with the file in field **`sprite`**
  (`server/src/routes/racers.js` → `POST /:id/sprite`), at most 10 MB, PNG/JPEG/WebP, stored as `<id>.<ext>` (`POST /:id/sprite`).
- **Response:** 200 `{spriteFile: "<id>.<ext>"}` (`server/src/routes/racers.js` → `POST /:id/sprite`).
- **Errors:**
  - Upload-helper 413 or 400 (`server/utils/imageUpload.js` → `uploadSingleImage`).
  - 404 `Racer not found` (`server/src/routes/racers.js` → `POST /:id/sprite`).
  - 400 `No file uploaded (field name: sprite)` (`:330`).
  - 400 `File type not allowed…`: magic-byte check (`:333-338`).
  - 401. CSRF 403.

### `DELETE /api/racers/:id/sprite`

- **Who:** any signed-in user (`server/src/auth/guards.js` → `createRequireAuth`).
- **Request:** path `id`.
- **Response:** 204, with `spriteFile` set to `null`. The file is removed only if its name is safe
  (`server/src/routes/racers.js` → `DELETE /:id/sprite`).
- **Errors:** 404 `Racer not found` (`server/src/routes/racers.js` → `DELETE /:id/sprite`). 401. CSRF 403.

---

## Seed notices (`/api/seed-notices`)

The warning shown after a seed redelivery overwrote records, and its dismissal. Both routes are
deliberately open to every signed-in user, operators included (`server/src/routes/seedNotices.js` → its header comment).

### `GET /api/seed-notices`

- **Who:** any signed-in user (`server/src/auth/guards.js` → `createRequireAuth`; `server/src/routes/seedNotices.js` → its header comment).
- **Request:** none.
- **Response:** 200 `{notices: [{unit, kind, name, from, to, at}, …]}`. An unreadable file reads as
  `[]` (`server/src/routes/seedNotices.js` → `GET /`, `server/src/seedNotices.js` → `readNotices`). The entries are
  written by `server/src/seedDelivery.js` → `deliverSeeds` and stamped with `at` at `server/src/seedNotices.js`.
- **Errors:** 401.

### `POST /api/seed-notices/dismiss`

- **Who:** any signed-in user (`server/src/auth/guards.js` → `createRequireAuth`).
- **Request:** none.
- **Response:** 200 `{cleared: <number cleared>, notices: []}` (`server/src/routes/seedNotices.js` → `POST /dismiss`,
  `server/src/seedNotices.js` → `dismissNotices`).
- **Errors:** 401. CSRF 403.

---

## Races (`/api/races`)

Finished races written to the server and read back by their own team, plus the period evaluation and
its points rule (`server/src/routes/races.js` → its header comment). The router is built by `createRacesRouter`
(`:107-356`). **This is the only team-scoped router.** The team always comes from `req.authUser.team`
and never from the request (`:41-46`).

A stored race (`hydrate`, `server/src/races/raceStore.js`) has these fields: `id, clientRaceId,
shortKey, team, teamNormalized, finishedAt, identifierVersion, buildId, geometryId, racerTypeId,
racePlanSeed, raceActionStage, racePlanEnabled, targetLaps?, targetDurationSec?, worldSchemaVersion,
worldConfigs, elapsedSec?, results, winners, raceSource, rosterId, racerTypesId, names, fieldSize,
racerTypeOverrides, effectiveRacerTypes`.

### `POST /api/races`

- **Who:** any signed-in user (operator+). The prefix is deliberately left out of `ROUTE_POLICY`
  (`server/src/routes/races.js` → its header comment). The race is filed under the caller's team, and a `team` in
  the body is overwritten (`:169`).
- **Request:** a JSON race record. The store requires (`server/src/races/raceStore.js` → `createRaceStore`, `required`):
  - `names`: a non-empty array with no name twice.
  - `results` and `winners`: arrays.
  - Non-empty `clientRaceId`, `finishedAt`, `identifierVersion`, `buildId`, `geometryId`,
    `racerTypeId`, `racePlanSeed`, `raceActionStage`.
  - Every scalar field that is present is a string or a finite number, and `finishedAt` a date
    (`:385-400`); anything else is 400 `INVALID_RACE`.
  - Optional: `racePlanEnabled`, `targetLaps`, `targetDurationSec`, `worldSchemaVersion`,
    `worldConfigs`, `elapsedSec`, `racerTypeOverrides`, `effectiveRacerTypes`, `raceSource`. An
    unrecognised `raceSource` is stored with no marker, which counts as a test race (`:441-450`).
  - **Website mode only** (WEBSITE-EMBED-1 piece 6, the owner's decision of 2026-11-11):
    `websiteRacers`, `[{index, websiteUserId}]` — which racers of the roster were which website
    member. It is taken off the body BEFORE the race is stored, so the stored race and its id are
    the same with or without it, and written to the store's side table `race_website_racers`
    (`server/src/races/raceStore.js` → `recordWebsiteRacers`), on the 201 and the 200 answer alike
    (repeat-safe). An entry is kept only when its index is a racer of this race and its id a
    member the race has met (`server/src/website/websiteRacers.js` → `acceptedWebsiteRacers`);
    anything else is dropped, never a reason to refuse the race. Standalone ignores the field.
  - **Website mode only** (WEBSITE-CONTRACT-2 piece 3): `testRoundId`, the id of the test
    registration the race's players came from. Taken off the body like `websiteRacers`; when it
    names a TEST round of this team, the race is marked in `race_test_rounds` — only on the 201 of a
    newly inserted race, never on a resend, so a real race cannot be marked afterwards. A marked race
    counts in no evaluation. An id naming a REAL registration is ignored. **An id naming no
    registration of this team** — a race whose upload failed, sent again after its test round was
    deleted — **refuses a new race** with 400 `TEST_ROUND_GONE`, so a test race is never stored
    unmarked as a real one; the client marks it failed and it leaves the pending queue (a resend of
    an already stored race is answered 200 as before). Standalone ignores the field.
- **Response:**
  - 201 `{id, shortKey, alreadyStored}`: newly stored, or identical content was already there
    (`server/src/routes/races.js` → `POST /`).
  - 200 `{id, shortKey, alreadyStored: true}`: the same `clientRaceId` was already stored, i.e. a
    retry (`:153-164`). **The check is within the caller's team** (`server/src/races/raceStore.js` → `getRaceByClientId`,
    and the store's own check at `:419`): another team's `clientRaceId` is not recognised, and the
    race is stored as usual (201). The id is unique per team in the table
    (`UNIQUE (team_normalized, client_race_id)`, `:206`); a database from before this was rebuilt
    by the migration `client-id-per-team-1` (`server/src/races/migrateClientIdPerTeam.js`).
    *(Until SERVER-DEFECTS-1, 2026-10-06, the check looked across every team and answered another
    team's id with that team's `id` and `shortKey`.)*
- **Errors:**
  - 503: the caller's account has no team (`server/src/routes/races.js` → `POST /`).
  - 400 `{error, code}` with `code` one of `INVALID_RACE`, `INVALID_ROSTER`, `INVALID_RESULTS` or
    `INVALID_TEAM` (`:178-189`), or, in website mode, `TEST_ROUND_GONE` (above). A 400 means do not
    retry.
  - 500 `internal error` for anything else, which is retryable (`:190-193`).
  - 401. CSRF 403.
  - With `clientRaceId` missing, `getRaceByClientId(undefined)` runs first (`:154`); the store
    binds it as an empty string (`server/src/races/raceStore.js` → `getRaceRowByClientId`), which matches no row, so the
    request falls through to the intended
    400 `INVALID_RACE` (`server/src/races/raceStore.js` → `createRaceStore`). Settled 2026-10-06 against
    better-sqlite3 in an in-memory database.

### `GET /api/races`

- **Who:** any signed-in user; it returns **the caller's team only** (`server/src/routes/races.js` → `GET /`).
- **Request:** query `limit?`, clamped to 1–100 with a default of 20, and `offset?`, at least 0 with
  a default of 0. Non-numeric values fall back to the defaults (`server/src/races/raceStore.js` → `listRacesPage`).
- **Response:** 200 `{races: [race…], hasMore, offset, limit, team}`, newest first
  (`server/src/routes/races.js` → `GET /`, `server/src/races/raceStore.js` → `listRacesByTeam`). A user with no
  team gets `{races: [], hasMore: false, offset: 0, limit: 0, team: null}` (`server/src/routes/races.js` → `GET /`).
- **Errors:** 401.

### `GET /api/races/evaluation`

- **Who:** any signed-in user; it covers the caller's team only (`server/src/routes/races.js` → `GET /evaluation`).
- **Request:** query `from` and `to`, both required, each parsable by `Date.parse`, with
  `from < to` and a span of at most 366 days. The window is half-open: `from <= finishedAt < to`
  (`server/src/routes/races.js` → `GET /evaluation`, `:97`, `server/src/races/raceStore.js` → `raceResultsInPeriod`). The races are read one at a time, two fields each (BOUNDED-EVAL-1, 2026-10-07).
- **Response:** 200 `{from: <ISO>, to: <ISO>, counted, quickTestsExcluded, rows: [{name, races, wins,
  podiums, places: {<place>: count}}]}` (`server/src/routes/races.js` → `GET /evaluation`,
  `server/src/races/periodEvaluation.js` → `evaluatePeriod`). A user with no team gets an evaluation of zero races.
- **Errors:** 400 for a missing, invalid or reversed period (`server/src/routes/races.js` → `valid`).
  400 for a period longer than 366 days (`:233-237`). 401.

### `GET /api/races/evaluation/points-rule`

- **Who:** any signed-in user. The policy entry gates only `PUT` (`server/src/auth/guards.js`, `createRequireAuth`).
- **Request:** none.
- **Response:** 200 `{pointsEnabled: boolean, pointsPerPlace: number[]}`. With no file, or an invalid
  one, the answer is the default `{pointsEnabled: false, pointsPerPlace: []}`
  (`server/src/routes/races.js` → `GET /evaluation/points-rule`, `server/src/races/pointsRule.js` → `DEFAULT_POINTS_RULE`, `createPointsRuleStore`,
  `server/utils/jsonSettingStore.js` → `get`).
- **Errors:** 401.

### `PUT /api/races/evaluation/points-rule`

- **Who:** admin only (`server/src/auth/guards.js` → `ROUTE_POLICY`). The rule applies server-wide, not per team
  (`server/src/races/pointsRule.js` → its header comment).
- **Request:** body `{pointsEnabled: boolean, pointsPerPlace: number[]}`. The list holds at most 100
  values, each a finite number from 0 to 1,000,000 (`server/src/races/pointsRule.js` → `validatePointsRule`, `POINTS_LADDER_MAX`).
  Extra fields are dropped (`:54`).
- **Response:** 200 with the stored rule (`server/src/routes/races.js` → `PUT /evaluation/points-rule`, `server/utils/jsonSettingStore.js` → `set`).
- **Errors:** 400 `{error}` with the validator's sentence (`server/src/routes/races.js` → `PUT /evaluation/points-rule`). 401. 403
  (`server/src/auth/guards.js` → `createRequireAdmin`). CSRF 403.

### `GET /api/races/deleted-racers`

- **Who:** any signed-in user, for the caller's team. **Website mode only**: standalone answers 404
  `no such API route`, as a route that does not exist (`server/src/routes/races.js` →
  `GET /deleted-racers`). WEBSITE-EMBED-1 piece 6 (OWNER-3).
- **Request:** query `clientRaceIds`, the client's own race ids, comma-separated, at most 200.
- **Response:** 200 `{deleted: {<clientRaceId>: [index…]}}` — for each asked race of the caller's
  team, the racer indexes whose website member the account feed marked deleted
  (`server/src/website/websiteRacers.js` → `deletedRacersByRace`, over
  `server/src/races/raceStore.js` → `websiteRacersOf` and the identity store's `deletedIds`); a race
  with none, another team's race and an unknown id are absent. The client shows "Deleted player"
  for those racers (`client/src/modules/deletedRacers.js`); the stored race is untouched.
- **Errors:** 400 for more than 200 ids. 401.

### `GET /api/races/:shortKey`

- **Who:** any signed-in user. It finds only races of the caller's team; another team's key gets the
  same 404 as a key that was never issued (`server/src/routes/races.js` → `GET /:shortKey`,
  `server/src/races/raceStore.js` → `getRaceByShortKey`).
- **Request:** path `shortKey`. It is normalised by trimming, upper-casing and removing spaces and
  hyphens, and must then be 6 characters from `23456789ABCDEFGHJKMNPQRSTUVWXYZ`
  (`shared/raceShortKey.mjs` → `SHORT_KEY_ALPHABET`, `SHORT_KEY_LENGTH`, `normalizeShortKey`).
- **Response:** 200 with the race object (`server/src/routes/races.js` → `GET /:shortKey`).
- **Errors:** 404 `No race with that key.`: no team, a malformed key, another team's race, or no
  such race (`server/src/routes/races.js` → `GET /:shortKey`). 401.

### `POST /api/races/:shortKey/verify`

- **Who:** admin only (`server/src/auth/guards.js` → `ROUTE_POLICY`). The lookup is team-scoped like the GET, so
  an admin can verify only **their own team's** races (`server/src/routes/races.js` → `POST /:shortKey/verify`).
- **Request:** path `shortKey`; no body. It runs a full race replay on a **worker thread**, one at a
  time per server (`server/src/races/verifyOffMainThread.js`, `verifyReplay.worker.js`), so other
  requests are answered while it runs. *(Until VERIFY-OFF-MAIN-1, 2026-10-07, it ran on the server's
  own thread, and every other request waited for it: 1.5–5.4 s, reports/release/SOAK-1.md.)*
- **Response:** 200 `{shortKey, identical: boolean, positions: {match, of}, finishTimes: {match, of},
  firstDiff: string|null, track: <track id>, racers: <number>, ms}` (`server/src/routes/races.js` → `POST /:shortKey/verify`,
  `scripts/lib/storedRaceReplay.mjs` → `replayStoredRace`).
- **Errors:**
  - 404 `No race with that key.` (`server/src/routes/races.js` → `POST /:shortKey/verify`).
  - 429 `{error}`: another verify is running on this server (`:328-332`).
  - 501: the race engine module is not present in this install (`:334-338`; the worker reports it,
    `server/src/races/verifyReplay.worker.js`).
  - 422 `{error}`: `StoredRaceRefusal`, meaning the record cannot be replayed honestly — no matching
    `geometryId`, a lap mismatch, or a missing world block (`:339`,
    `scripts/lib/storedRaceReplay.mjs` → `StoredRaceRefusal`, `need`, `replayStoredRace`).
  - 401. 403 (`server/src/auth/guards.js` → `createRequireAdmin`). CSRF 403.
  - 500 `{ error: 'internal error' }`: any other error, including one thrown by `readInstallTracks`
    on a malformed track file (`server/src/routes/races.js` → `readInstallTracks`), read on the server's thread
    before the worker starts (`:325`). An error inside the worker is rethrown (`:340`) and `asyncRoute`
    answers it (`:317`, `server/utils/asyncRoute.js` → `asyncRoute`): logged server-side
    with the route, and the server keeps running. *(Until SERVER-DEFECTS-1, 2026-10-06, the rethrow
    escaped the async handler: the request got no answer and the process exited.)*

---

## Settings (`/api/settings`)

Installation-wide settings, one JSON file each in the data folder — two: the test-aids switch
(`server/src/settings/testAids.js`) and the operator's legal pages (`server/src/settings/legalPages.js`),
both in `server/src/routes/settings.js`. Mounted at `server/src/app.js` → `use('/api/settings')`. Written by admins only,
the same shape as the points rule above. The test-aids switch is read by every signed-in user
(TEST-AIDS-1, the owner's decision of 2026-10-04); the legal pages are read by ANYONE, signed in or
not (LEGAL-PAGES-1, the owner's decision of 2026-10-18).

### `GET /api/settings/test-aids`

- **Who:** any signed-in user (operator+); not in `ROUTE_POLICY` for GET (`server/src/auth/guards.js`).
  Every gate in the client reads it (`client/src/modules/testAids.js`).
- **Request:** none.
- **Response:** 200 `{ enabled: boolean }` (`server/src/routes/settings.js` → `GET /test-aids`). **No file — a fresh
  installation — answers `{ enabled: false }`** (`server/utils/jsonSettingStore.js` → `get`); so does an
  unreadable or invalid file, logged on every read while the file is invalid (`:33-40`).
- **Errors:** 401.

### `PUT /api/settings/test-aids`

- **Who:** admin only (`server/src/auth/guards.js` → `ROUTE_POLICY`).
- **Request:** JSON `{ enabled: boolean }` — nothing else is accepted (`server/src/settings/testAids.js` → `validateTestAids`).
- **Response:** 200 `{ enabled }`, the value as stored (`server/src/routes/settings.js` → `PUT /test-aids`), written
  atomically (`server/utils/jsonSettingStore.js` → `set`) to `<data folder>/test-aids.json`
  (`server/src/settings/testAids.js` → `createTestAidsStore`).
- **Errors:** 400 `{ error }` when the body is not `{ enabled: <boolean> }`
  (`server/src/routes/settings.js` → `PUT /test-aids`, `server/src/settings/testAids.js` → `validateTestAids`). 401. 403 (operator,
  `server/src/auth/guards.js` → `createRequireAdmin`). CSRF 403.

### `GET /api/settings/legal-pages`

- **Who:** anyone — **public**, on `PUBLIC_PATHS` (`server/src/auth/guards.js`), because the
  sign-in screen's footer and the two public pages `/legal-notice` and `/privacy` read it before
  anyone signs in. LEGAL-PAGES-1, 2026-10-18.
- **Request:** none.
- **Response:** 200 `{ legalNotice: string, privacyPolicy: string, maxChars: number, sourceUrl:
  string|null }` (`server/src/routes/settings.js` → `legalAnswer`). The two texts are plain text, `''` when
  not provided; **no file — a fresh installation — answers two empty texts**, and so does an unreadable
  or invalid file, logged on every read while it is invalid (`server/utils/jsonSettingStore.js` → `get`).
  `maxChars` is the bound below; `sourceUrl` is the operator's `RA_SOURCE_URL` or `null`
  (`server/src/sourceUrl.js`), and the client then links to its own build's commit.
- **Errors:** none of its own.

### `PUT /api/settings/legal-pages`

- **Who:** admin only (`server/src/auth/guards.js` → `ROUTE_POLICY`).
- **Request:** JSON `{ legalNotice?: string, privacyPolicy?: string }` — a text left out keeps its
  stored value; each sent text is a string of at most 20,000 characters; no other key is accepted
  (`server/src/settings/legalPages.js`, the shared checks `checkString` and `unknownFields` of
  `server/utils/recordFields.js`).
- **Response:** 200, the same shape as the GET, as stored (`server/src/routes/settings.js` → `PUT /legal-pages`),
  written atomically to `<data folder>/legal-pages.json` (`server/src/settings/legalPages.js` → `createLegalPagesStore`).
- **Errors:** 400 `{ error }` for a body that is not an object, an unknown key, a text that is not a
  string or is longer than the bound (`server/src/routes/settings.js` → `PUT /legal-pages`). 401. 403 (operator,
  `server/src/auth/guards.js` → `createRequireAdmin`). CSRF 403.

---

## Player registration (`/api/registrations`, `/api/join`, `/api/integrations`)

REGISTRATION-1, the owner's decisions of 2026-10-20. A director opens a registration for a track;
players add their own names through a public link until the deadline; the director then loads the
names into the Players tab. Stored in `<data folder>/registrations.sqlite`
(`server/src/registrations/registrationStore.js`), taken by `npm run backup`. **The server's clock
decides** whether a registration is open (closed early, or now ≥ `closesAt`), on every read and every
attempt; nothing runs at the deadline. A registration as the director sees it:

`{ id, code, team, createdBy, trackId, trackName, capacity, eventName, createdAt, opensAt, closesAt,
closedEarlyAt, state: 'open'|'closed', taken, placesLeft, entries? }` — in website mode also
`websiteAccess` and `showOnWebsite` for a registration opened there, and `testRound: true` for a
test round (never present on a real round) —, each entry
`{ id, name, source: 'public'|'integration', externalId?, createdAt }` in the order it arrived.

### The director's routes — `server/src/routes/registrations.js`

Signed in, operator+ (not in `ROUTE_POLICY`), mounted at `server/src/app.js` → `use('/api/registrations')`. The team is the
session's (`req.authUser.team`); **another team's registration is 404, the same answer as an unknown
id**. A user with no team gets 503. A body with a field not listed is 400 (`unknownFields`).

- **`POST /api/registrations`** `{ trackId, capacity, eventName?, closesAt }` — open one, now. In
  website mode also `websiteAccess?` — `members` (the default) or `anyone`, who may join (piece 4) —
  and `showOnWebsite?` — true or false, **true unless given** (WEBSITE-EXTRAS-1 piece 7a, OWNER-4;
  on by default since the owner's decision of 2026-11-13, the same default as the director's form)
  — and `testRound?` — true or false, **false unless given** (WEBSITE-CONTRACT-2 piece 3): a test
  round, stored once and never changed; in standalone all three fields are unknown and refused like
  any other.
  `trackId` must name an installed track (its name is stored with the registration); `capacity` a
  whole number 1–100 (the client sends the track's Players-tab limit); `eventName` at most 100
  characters or null; `closesAt` an instant at least 1 minute from now and at most 30 days away.
  201 with the registration and `entries: []`. 400 for each rule, with its sentence.
- **`GET /api/registrations`** — the team's registrations, newest first, at most 50, without entries:
  200 `{ registrations: [...] }`.
- **`GET /api/registrations/:id`** — one, with its entries. 404.
- **`POST /api/registrations/:id/close`** — closed now; closing a closed one changes nothing. 200, 404.
- **`POST /api/registrations/:id/extend`** `{ closesAt }` — a later deadline, at most 30 days from
  creation, **only while open**. 200; 400 (not later, too far, under a minute from now); 409 closed; 404.
- **`POST /api/registrations/:id/raced`** — a race was started with its players (the Setup screen
  sends it); the FIRST time is kept, open or closed alike. No body. 200 with the registration; 404.
- **`POST /api/registrations/:id/website`** `{ show }` — **website mode only** (WEBSITE-EXTRAS-1
  piece 7a): "Show on the website" on or off. 200 with the registration; 400 when `show` is not a
  boolean or the registration was not opened in website mode; 409 `CLOSED` once it is closed; 404
  for an unknown id or another team's. In standalone it is not a route: the API's own 404
  (`server/src/routes/registrations.js` → `router.post('/:id/website')`, falling through with `next()`).
- **`DELETE /api/registrations/:id/entries/:entryId`** — remove one name; its place is free again.
  200 with the registration; 404.
- **`DELETE /api/registrations/:id`** — delete it and every name in it. 204; 404. **Website mode**
  (the owner's decision of 2026-12-07, evening, which replaces D8): only a registration created as
  a test round is deleted; a REAL registration is kept, whether or not a race was started from it
  — **409 `{error, code: "REAL_KEPT"}`** ("Only a test round can be deleted here; a real
  registration is kept."), the same shape as the route family's `CLOSED`; the refusal is in the
  store's DELETE statement itself (`registrationStore.js` → `remove`, `testOnly`). Standalone
  deletes as before. *(D8, the same day, kept a real registration only once a race was started
  from it, with 409 `RACED`; superseded, the code is gone.)*

### The join link — `server/src/routes/join.js`

**Public**: on `PUBLIC_PATHS` as an anchored pattern, exactly `/api/join/` plus 22 URL-safe characters
(`server/src/auth/guards.js` → `PUBLIC_PATHS`). Mounted at `server/src/app.js` → `use('/api/join')`, with a 1 KB body limit
(`:55`). The code is 128 random bits.

- **`GET /api/join/:code`** — 200 `{ eventName, trackName, capacity, placesLeft, state, closesAt, you }`.
  **Never another player's name, the director, the team or the registration's id.** `you` is null, or
  — for a device whose cookie names an entry still in the list — `{ name, number, capacity, message }`,
  `message` being "You're in! You are number N of M.". 404 for an unknown code.
- **`POST /api/join/:code`** `{ name }` — register one name from this device. The player-name rules
  (`shared/nameLimits.mjs`), and a name already registered is refused **ignoring case and spaces**
  (`shared/playerNames.mjs`). 201 `{ you }`, and the cookie `ra_join` (httpOnly, SameSite=Lax,
  path `/api/join/<code>` — `<base path>/api/join/<code>` under `RA_BASE_PATH` (WEBSITE-EMBED-1) —, 31 days,
  `Secure` by `RA_COOKIE_SECURE`'s rule) carrying the entry's id.
  Errors `{ error, code }`: 400 `INVALID_NAME`; 404 `NOT_FOUND`; 409 `CLOSED` ("Registration is
  closed."), `FULL` ("This race is full."), `DUPLICATE_NAME`, `ALREADY_REGISTERED` ("You are already
  registered as <name>.", with `you`); 413 over 1 KB; 429 over 60 attempts a minute from one address
  (`joinLimiter`, `server/src/auth/rateLimit.js`). CSRF applies as to every POST.
- **In website mode** (`RA_MODE=website`, WEBSITE-EMBED-1 piece 4) — standalone is everything above,
  unchanged. `GET` also answers `member`: `{ displayName }` for a member signed in through the
  website, else `null`; `websiteAccess` (`members` / `anyone`) when the registration was opened in
  website mode; and `you` is the member's own entry, found by their account. `POST` from a signed-in
  member takes no name: they join as their website display name, source `website`, with their
  website id as the external id — **one entry per account**, a second is 409 `ALREADY_REGISTERED`.
  From a guest, a `members` registration answers **403 `MEMBERS_ONLY`**; an `anyone` registration
  (or one opened before website mode) takes `{ name }` as above. Capacity, the deadline and the
  duplicate-name rule are unchanged.
- **Test rounds, in website mode** (WEBSITE-CONTRACT-2 piece 3; the website's §4). Both routes ask
  `server/src/website/testRounds.js` who is asking (admin, host, tester, member, guest) and whether
  the race is testers-only (the newer of the sign-in's `X-Game-Testers-Only` and the season feed).
  While testers-only, anyone but a tester, host or admin gets **403 `TESTERS_ONLY`** ("Coming soon.
  The race is open to its testers only for now.") on both. A **test round** answers anyone but a
  tester, host or admin exactly as an unknown code: **404** `{ error: "This registration link is not
  valid." }`; for those three `GET` also says `testRound: true`. Only they may join one.

### The website's open-rounds list — `server/src/website/openRounds.js`

**Website mode only** (WEBSITE-EXTRAS-1 piece 7a, OWNER-4): mounted at `server/src/app.js` →
`use('/api/public/open-rounds')` only when `RA_MODE=website`; in standalone the path answers the API's
own 404. **Public**: on `PUBLIC_PATHS` (`server/src/auth/guards.js`), no session — the website's server
reads it once a minute.

- **`GET /api/public/open-rounds`** (`<base>/api/public/open-rounds`, e.g. `/games/race/api/public/open-rounds`)
  — 200 `{ version: 1, rounds: [{ id, title, kind, startsAt, signupClosesAt, players, maxPlayers,
  joinUrl }] }` with `Cache-Control: public, max-age=30`: the website's open-rounds contract
  (seasonal-entertainment `docs/OPEN-ROUNDS.md`). Only registrations that are **open now** (not closed
  early, deadline ahead) **and marked "Show on the website"**, soonest deadline first, at most 20.
  `id` is the registration's public code (already in its join link); `title` the event name and the
  track, or the track, at most 80 characters; `kind` `"Seasonal Race"`; `startsAt` null (the director
  starts the race); `signupClosesAt` the deadline in UTC; `players` / `maxPlayers` the names so far and
  the places; `joinUrl` the join page — `RA_PUBLIC_ORIGIN` (else `https://<request host>`) + the base
  path + `/join/<code>`. **Never a player's name, an entry, an external id, the team, who opened it or
  the registration's id.** 429 over 60 requests a minute from one address (its own `createJoinLimiter`
  instance, `server/src/auth/rateLimit.js`). **Never a test round** (WEBSITE-CONTRACT-2 piece 3), and it
  stays public while the race is testers-only.

### Test rounds — `server/src/website/testRounds.js`, `server/src/routes/testRounds.js`

**Website mode only** (WEBSITE-CONTRACT-2 piece 3; the website's `docs/GAME-INTEGRATION.md` §4, the
kit's K139 semantics in the race's own code). Mounted at `server/src/app.js` only when `RA_MODE=website`;
in standalone each path answers the API's own 404.

- **`GET /api/website/access`** — **public** (`PUBLIC_PATHS`), no session needed: 200
  `{ mayEnter, testersOnly, seesTestRounds }` with `Cache-Control: no-store`. `testersOnly` is the
  newer of the session's sign-in header and the season feed (`GET <site>/api/public/season` at
  `RA_WEBSITE_FEED_URL`'s origin, read at most once a minute; a failed read keeps the last value;
  none yet is false). `mayEnter` is false only while testers-only for anyone but a tester, host or
  admin; the client then shows "Coming soon" in place of the sign-in and join pages.
- **`DELETE /api/admin/test-rounds`** — admin only (`/api/admin` is admin-only). Deletes every test
  round of the admin's team and every race the server marked as started from one (the owner's
  decision of 2026-12-07: in production only test runs may be deleted). 200
  `{ registrations, races }`, the counts. Every statement carries `test_round = 1` or requires the
  race's row in `race_test_rounds`; a real registration or a real race is never touched.
- **`DELETE /api/admin/test-rounds/:registrationId`** — the same for one test round. 200
  `{ registrations: 1, races }`; 404 `{ error: "No test round with that id." }` for an unknown id,
  another team's, or a real registration.
- Errors of both deletes: 401, 403 (operator). The browser's own copy of a deleted race stays in its
  race history (the sync uploads; it never deletes).

### The integration seam — `server/src/routes/integrations.js`

`POST /api/integrations/registrations/:code/entries` with `Authorization: Bearer <RA_INTEGRATION_KEY>`,
body `{ name, externalId }`. Mounted **before the session and the guards** (`server/src/app.js` → `use('/api/integrations')`),
answering every request itself: **404 as an unknown route while `RA_INTEGRATION_KEY` is unset**, 401
for a missing or wrong key (constant-time compare), then the same rules as the join link plus a
required `externalId` that registers once (409 `DUPLICATE_EXTERNAL_ID`). 201
`{ entry: { id, name, externalId }, number, capacity, placesLeft }`. The contract for an external site:
[INTEGRATIONS.md](INTEGRATIONS.md).

---

## Admin (`/api/admin`)

Read-only facts about the installation for the status box at the top of the Dev Screen's
"Accounts and system" chapter (`server/src/routes/adminStatus.js`). AUDIT-1 D2, 2026-10-09.

### `GET /api/admin/status`

- **Who:** admin only — the whole `/api/admin` namespace, every method, is in `ROUTE_POLICY`
  (`server/src/auth/guards.js`).
- **Request:** none.
- **Response:** 200 `{ build, backup: { newest, visible }, status: { ok, checks }, release: { newest,
  current, newer, checkedAt, state } }`. `build` is what `GET /api/health` reports. `backup.visible`
  is false when `RA_BACKUP_DIR` is unset or unreadable from the server. `status.checks` are the
  checks of `npm run status` (`shared/statusChecks.mjs`) without the API check: disk and writable
  always, backup only when visible. `release` comes from GitHub, asked at most once a day per
  process (`server/src/releaseCheck.js`); any failure is `state: 'unknown'`, never an error.
  `newer` is null when this build's version cannot be determined (it is a version only when
  `RA_BUILD_BRANCH` is a release tag).
- **Errors:** 401. 403 (operator).

---

## All routes

| # | Method | Path | Who |
|---|---|---|---|
| 1 | GET | `/api/health` | public |
| 2 | GET | `/api/auth/setup-needed` | public |
| 3 | POST | `/api/auth/setup` | public (bootstrap token) |
| 4 | POST | `/api/auth/login` | public |
| 5 | POST | `/api/auth/logout` | signed-in |
| 6 | POST | `/api/auth/change-password` | signed-in (own account) |
| 7 | GET | `/api/auth/me` | signed-in |
| 8 | GET | `/api/users` | admin |
| 9 | POST | `/api/users` | admin |
| 10 | PUT | `/api/users/:id` | admin |
| 11 | DELETE | `/api/users/:id` | admin |
| 12 | GET | `/api/tracks` | signed-in |
| 13 | GET | `/api/tracks/:id` | signed-in |
| 14 | GET | `/api/tracks/:id/background` | signed-in |
| 15 | POST | `/api/tracks` | signed-in |
| 16 | PUT | `/api/tracks/:id` | signed-in |
| 17 | DELETE | `/api/tracks/:id` | signed-in (not default tracks) |
| 18 | DELETE | `/api/tracks/:id/background` | signed-in |
| 19 | POST | `/api/tracks/:id/background` | signed-in |
| 20 | POST | `/api/tracks/:id/set-default` | admin |
| 21 | POST | `/api/tracks/:id/clear-default` | admin |
| 22 | GET | `/api/tracks/:id/export-seed` | admin |
| 23 | GET | `/api/surface-classes` | signed-in |
| 24 | GET | `/api/surface-classes/:id` | signed-in |
| 25 | POST | `/api/surface-classes` | admin |
| 26 | PUT | `/api/surface-classes/:id` | admin |
| 27 | DELETE | `/api/surface-classes/:id` | admin |
| 28 | GET | `/api/player-groups` | signed-in |
| 29 | GET | `/api/player-groups/:id` | signed-in |
| 30 | POST | `/api/player-groups` | signed-in |
| 31 | PUT | `/api/player-groups/:id` | signed-in |
| 32 | DELETE | `/api/player-groups/:id` | signed-in (not default groups) |
| 33 | POST | `/api/player-groups/:id/set-default` | admin |
| 34 | POST | `/api/player-groups/:id/clear-default` | admin |
| 35 | GET | `/api/player-groups/:id/export-seed` | admin |
| 36 | GET | `/api/brands` | signed-in |
| 37 | GET | `/api/brands/:id` | signed-in |
| 38 | POST | `/api/brands` | signed-in |
| 39 | PUT | `/api/brands/:id` | signed-in |
| 40 | DELETE | `/api/brands/:id` | signed-in (not default brands) |
| 41 | GET | `/api/brands/:id/logo` | signed-in |
| 42 | POST | `/api/brands/:id/logo` | signed-in |
| 43 | DELETE | `/api/brands/:id/logo` | signed-in |
| 44 | POST | `/api/brands/:id/set-default` | admin |
| 45 | POST | `/api/brands/:id/clear-default` | admin |
| 46 | GET | `/api/brands/:id/export-seed` | admin |
| 47 | GET | `/api/racers` | signed-in |
| 48 | GET | `/api/racers/:id` | signed-in |
| 49 | POST | `/api/racers` | signed-in |
| 50 | PUT | `/api/racers/:id` | signed-in |
| 51 | DELETE | `/api/racers/:id` | signed-in |
| 52 | GET | `/api/racers/:id/sprite` | signed-in |
| 53 | POST | `/api/racers/:id/sprite` | signed-in |
| 54 | DELETE | `/api/racers/:id/sprite` | signed-in |
| 55 | GET | `/api/seed-notices` | signed-in |
| 56 | POST | `/api/seed-notices/dismiss` | signed-in |
| 57 | POST | `/api/races` | signed-in (filed under own team) |
| 58 | GET | `/api/races` | signed-in (own team) |
| 59 | GET | `/api/races/evaluation` | signed-in (own team) |
| 60 | GET | `/api/races/evaluation/points-rule` | signed-in |
| 61 | PUT | `/api/races/evaluation/points-rule` | admin |
| 62 | GET | `/api/races/deleted-racers` | signed-in (own team); 404 unless `RA_MODE=website` |
| 63 | GET | `/api/races/:shortKey` | signed-in (own team) |
| 64 | POST | `/api/races/:shortKey/verify` | admin (own team) |
| 65 | GET | `/api/settings/test-aids` | signed-in |
| 66 | PUT | `/api/settings/test-aids` | admin |
| 67 | GET | `/api/settings/legal-pages` | **public** |
| 68 | PUT | `/api/settings/legal-pages` | admin |
| 69 | GET | `/api/admin/status` | admin |
| 70 | POST | `/api/registrations` | signed-in (own team) |
| 71 | GET | `/api/registrations` | signed-in (own team) |
| 72 | GET | `/api/registrations/:id` | signed-in (own team) |
| 73 | POST | `/api/registrations/:id/close` | signed-in (own team) |
| 74 | POST | `/api/registrations/:id/extend` | signed-in (own team) |
| 75 | POST | `/api/registrations/:id/raced` | signed-in (own team) |
| 76 | POST | `/api/registrations/:id/website` | signed-in (own team); website mode only |
| 77 | DELETE | `/api/registrations/:id/entries/:entryId` | signed-in (own team) |
| 78 | DELETE | `/api/registrations/:id` | signed-in (own team) |
| 79 | GET | `/api/join/:code` | **public** (the join link) |
| 80 | POST | `/api/join/:code` | **public** (the join link, rate-limited) |
| 81 | GET | `/api/public/open-rounds` | **public** (the website's list); website mode only |
| 82 | POST | `/api/integrations/registrations/:code/entries` | `RA_INTEGRATION_KEY` holder; 404 while unset |
| 83 | GET | `<base>/auth/website` | the website proxy only (trusted peer AND secret); mounted only when `RA_MODE=website` |
| 84 | GET | `/api/website/access` | **public**; website mode only |
| 85 | DELETE | `/api/admin/test-rounds` | admin; website mode only |
| 86 | DELETE | `/api/admin/test-rounds/:registrationId` | admin; website mode only |
---

## Planned (Phase 5)

A full race-integrity backend with Socket.IO, leaderboard, and JWT auth is planned for Phase 5.
See [ARCHITECTURE.md — Future: Phase 5 Server](ARCHITECTURE.md#future-phase-5-server).
