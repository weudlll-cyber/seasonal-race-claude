# AUTH.md — authentication as it is BUILT

**Owns:** how RaceArena authenticates, what an operator must supply, and what is protected.

★ **The 13 `RA_*` variables named below are described here for what they do TO AUTHENTICATION.**
The complete variable list — every variable the product reads, and what happens when one is
missing or wrong — is **[ENVIRONMENT.md](ENVIRONMENT.md)’s**, which owns it. Where the two
disagree, that document wins. *(Deferral added 2026-09-27, DELIVERY-CLEAN-2 arc 2: this page
named 13 variables and pointed at the owning document nowhere, which is two homes for one fact.)*
**Every statement here describes what the code does today**, read from `server/src/auth/`,
`client/src/services/authApi.js`, `client/src/components/ProtectedRoute.jsx`, `client/src/App.jsx`
and the server tests. Where this document and the source disagree, **the source is right and this
file is a bug**.

**This is an operator's document.** The design it grew from is
[docs/archive/AUTH.md](archive/AUTH.md) — superseded, kept for its reasoning, and not restated here.

**Values are not stated here.** Environment variables are named, never their contents.

> **If a source comment sent you here, its section number is the OLD document's.** Eight comments in
> `server/src/auth/` and `scripts/recover-admin.mjs` cite `AUTH.md §N` using the archived design's
> numbering, which this document does not share. The map: **§2 role model → §3** · **§4 sessions →
> §4** · **§5 bootstrap → §1** · **§9 user management → §3** · **§9a recovery → §3**. The comments
> are not wrong about the code; they point at a numbering that moved.

---

## 1. First install — creating the very first admin

**Endpoint:** `POST /api/auth/setup`.

**THE BOOTSTRAP TOKEN TRAVELS IN THE `x-bootstrap-token` HEADER, NEVER IN THE BODY.** The server
reads `req.get('x-bootstrap-token')` and nowhere else; the body carries only `username` and
`password`. This is the one sentence in this document that has already cost months: the client sent
the token as a body field until 2026-08-18, so the server saw an empty token and **first-admin setup
could not succeed on any fresh installation** ([SETUP-TOKEN-CHANNEL-1](../reports/evolution/SETUP-TOKEN-CHANNEL-1.md)).

**What the server compares it against:** the value of `RA_BOOTSTRAP_TOKEN` in the server's own
environment, using a constant-time comparison. The token is never stored in `users.json`, never
returned by any endpoint, and never logged.

**The gate, in the order the server applies it:**

1. **Marker check.** If the setup-complete marker already exists → `409 setup already complete`.
2. **Token check.** No `RA_BOOTSTRAP_TOKEN` configured, or a token that does not match →
   `403 setup not available`. **Both cases give the same message** — see §8. **They no longer give
   the same SERVER LOG, and that is the one place they are told apart** (SETUP-TOKEN-LOG-1): the
   unconfigured case logs `RA_BOOTSTRAP_TOKEN not set; setup disabled`, the mismatch logs
   `bootstrap token mismatch; setup refused`. Neither line contains a token, a prefix of one, or a
   length. The RESPONSE stays identical on purpose — an operator reading his own log may know which
   of the two it was; a caller may not.
3. **Body validation.** Missing or blank `username`/`password` → `400 invalid username or password`.
   The message deliberately does not say which field. A password shorter than the new-password
   rule (below) → `400 Password must be at least 10 characters long`, before the marker is taken.
4. **Atomic claim.** The marker file is created with `O_EXCL`, so exactly one request wins even if
   two arrive together. A loser gets `409 setup already complete`.
5. **User creation**, then the session is regenerated and the new admin is **logged in
   automatically** → `201 { username, role: "admin" }`.

**Is setup still open?** `GET /api/auth/setup-needed` answers `{ setupNeeded }`, and it is true only
when the marker is absent **and** the user store is empty. The client's `/setup-admin` screen calls
it on mount and redirects to `/login` when setup is already done.

**Both public:** `GET /api/auth/setup-needed` and `POST /api/auth/setup` are on the no-auth allow
list, because they must work before any account exists.

---

## 2. What must be supplied — every environment variable the auth path reads

**This section says what the AUTH CODE READS and what it does WITHOUT IT.** What to set for a real
deployment — which values, in what shape, and the minimal start command — is
[DEPLOYMENT.md](DEPLOYMENT.md)'s, and is not repeated here.

**Secrets — never commit these, and never put them in a file the repository tracks:**

| variable             | what it is for               | when it is missing                                                                                                                                                                 |
| -------------------- | ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `RA_SESSION_SECRET`  | signs session cookies        | **production: the server refuses to start** (`SESSION_SECRET_MISSING`). Development: an ephemeral secret is generated and a warning is printed — sessions do not survive a restart |
| `RA_BOOTSTRAP_TOKEN` | gates `POST /api/auth/setup` | setup is **disabled**: every attempt gets `403 setup not available`, and the server logs `RA_BOOTSTRAP_TOKEN not set; setup disabled` (a supplied token that does not MATCH gets the same 403 and logs `bootstrap token mismatch; setup refused` — §1)                                              |

**Required for a real deployment:**

| variable           | what it is for                                            | when it is missing                                                                                                                                                  |
| ------------------ | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `RA_CLIENT_ORIGIN` | comma-separated origins the browser may call the API from | CORS is **disabled** (`origin: false`) — same-origin only. A separately-hosted client gets no `Access-Control-Allow-Origin` and every call fails as a network error |
| `RA_PUBLIC_ORIGIN` | the server's own canonical origin, used by the CSRF guard | the guard derives self from the incoming `Host` header — fine locally, wrong behind a proxy                                                                         |

**Optional, with defaults that are correct for most deployments:**

| variable                                   | what it is for                                                       | default                                                                                                                                              |
| ------------------------------------------ | -------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `RA_COOKIE_SECURE`                         | `true` / `false` / `auto` — overrides the environment-derived choice | derived from `NODE_ENV === 'production'`                                                                                                             |
| `RA_COOKIE_NAME_MODE`                      | `auto` / `host` / `legacy` — chooses the cookie name                 | `auto`: the `__Host-` prefixed name when Secure is **guaranteed**, otherwise the plain one. `host` **throws at startup** unless Secure is guaranteed |
| `RA_CSRF_STRICT`                           | `true` / `false` — overrides strict mode                             | derived from `NODE_ENV === 'production'`                                                                                                             |
| `RA_LOGIN_RL_WINDOW_MS`, `RA_LOGIN_RL_MAX` | login rate-limit window and count                                    | see §6                                                                                                                                               |
| `RA_SETUP_RL_WINDOW_MS`, `RA_SETUP_RL_MAX` | setup rate-limit window and count                                    | see §6                                                                                                                                               |
| `RA_USERS_DB`                              | path to the user store                                               | `users.json` under the data root                                                                                                                     |
| `RA_SESSION_DB`                            | path to the session store                                            | `sessions.sqlite` under the data root                                                                                                                |

**`NODE_ENV`** is read by the session, cookie, CSRF and rate-limit code to decide production
defaults. **Set it to `production` in production** — several protections key off it.

---

## 3. Roles and accounts

**There are exactly two roles: `operator` and `admin`.** Anything else is rejected by the store
(`Role must be "operator" or "admin"`). `operator` is the default and covers normal operation;
`admin` additionally manages users and the advanced settings. Only §4's policy distinguishes them on
the server — there is no third tier and no per-user permission set.

**Accounts are managed at `/api/users` (admin only, all methods):** list without password hashes,
create, change role or reset a password, delete. The first admin comes from §1 and nowhere else —
**there is no self-service registration and no password reset by email.**

**Anyone can change their OWN password, whatever their role**, at `POST /api/auth/change-password` —
authenticated but not admin-gated. It takes the current password and the new one and **nothing
else**: the account it acts on is read from the session, never from the request body, so the route
cannot be pointed at somebody else's account. A wrong current password answers exactly what a wrong
login answers, `401 invalid credentials`, and changes nothing. **An admin resetting somebody else's
password still uses `PUT /api/users/:id`** — that is the only way to change an account that is not
your own. In the UI the form is the Dev Screen's **Change Password** section, an `operator`-tier
section, so every signed-in user can reach it.

**A password change ends the sessions it should end, and only those.** The rule is one mechanism, not
a cleanup step: `updateUser` bumps the record's `sessionEpoch` in the same serialised write that
stores the new hash, and `requireAuth` rejects any session whose stored epoch differs. So:

- an admin setting **another** user's password ends **every** session of that user, on that session's
  **very next request** — not at its next expiry, and not after a sweep;
- a user changing their **own** password ends every **other** session of theirs, while the session
  making the request survives — it is re-stamped with the new epoch, so nobody is logged out for
  rotating their own password;
- **no other user is affected**, ever.

**Both routes share one invalidation rule and one re-stamp** (`restampSession.js`), so neither can
drift from the other.

**The last admin cannot be removed.** Deleting the sole `admin`, or demoting them to `operator`, is
refused by the store itself rather than by the route (`Cannot delete the last admin` / `Cannot demote
the last admin`), so no future caller can bypass it.

**If every admin is nevertheless lost**, recovery is `scripts/recover-admin.mjs` — a **local CLI**
that needs filesystem access to the data directory. It is deliberately not an endpoint: the threat
model is "whoever owns the box owns the install", and exposing recovery over the network would break
that.

---

## 4. Login and sessions

**Login:** `POST /api/auth/login` with `{ username, password }`. Wrong username and wrong password
both return `401 invalid credentials` — deliberately indistinguishable. On success the session id is
**regenerated** (so a pre-login session cannot be fixated), the user is written into the session, and
the response is `{ username, role }`.

**Passwords** are hashed with **bcrypt at cost 12** (only the server tests hash at bcrypt's minimum, 4, and a real server never can — `docs/VERIFY-RULES.md`). **A new password must be at least 10 characters**
(AUDIT-1 A5M-15, decided 2026-10-12) — at setup, when an admin creates a user or resets a password,
when you change your own, and in the recovery CLI; the refusal names the rule. One constant,
`PASSWORD_MIN_LENGTH` in `server/src/auth/usersStore.js`; the VPS installer asks for the same 10 in
`deploy/install.sh`. **Sign-in never checks it**, so a shorter password
set before the rule keeps working until it is changed. Usernames are normalised before comparison. The
store is a JSON file written atomically and `chmod`ed to owner-only (`0o600`).

**Where the session lives:** server-side, in a SQLite store (`sessions.sqlite` under the data root,
in memory under test). The browser holds only the session cookie. **A damaged session file does not
stop the server** (AUDIT-1 A10-07, decided 2026-10-12): it is renamed to
`sessions.sqlite.damaged-<UTC time>`, a fresh one is started, one log line says so, and everyone signs
in again (`openSessionDatabase`, `server/src/auth/session.js`). Only damage does this; a lock or a
permission error still stops the start.

**The cookie:** `httpOnly`, `sameSite: 'lax'`, `path: '/'`, `secure` per §2, and **`maxAge` 30 days**.
Its name is `__Host-ra.sid` when Secure is guaranteed, otherwise `ra.sid`. **Under a base path**
(`RA_BASE_PATH`, e.g. `/games/race`, WEBSITE-EMBED-1) the path is the base path, so the cookie never
travels to the rest of the site the game is embedded in, and its name is `__Secure-ra.sid` when Secure
is guaranteed (a `__Host-` cookie must have `Path=/`), otherwise `ra.sid`; `RA_COOKIE_NAME_MODE=host`
is refused there (`resolveCookieName`, `sessionCookiePath` in `server/src/auth/session.js`).

**How it ends:** `POST /api/auth/logout` destroys the server-side session and clears the cookie —
including the legacy name, so a rename cannot strand an old cookie. Logging out without a session
returns `401 not authenticated`. Otherwise a session simply expires after its 30 days.

**Who am I:** `GET /api/auth/me` returns the user, or `401 not authenticated`. The client's
`AuthContext` calls it on mount, which is why a reload does not flash the login screen.

---

## 5. What is protected

**Server — deny by default.** `requireAuth` is applied to the whole `/api` router, and only an
explicit allow-list is public:

```
GET  /api/health
GET  /api/auth/setup-needed
POST /api/auth/setup
POST /api/auth/login
GET  /api/settings/legal-pages
GET  /api/join/<code>          (a pattern: exactly 22 URL-safe characters after /api/join/)
POST /api/join/<code>
```

`GET /api/settings/legal-pages` joined the list on 2026-10-18 (LEGAL-PAGES-1): the operator's legal
notice and privacy policy are read before anyone signs in. Setting them is admin-only.

**The join link joined it on 2026-10-21 (REGISTRATION-1, the owner's decisions of 2026-10-20).** A
player at the venue registers a name for a race without an account, so reading a registration's
public view and registering one name need none. Why this is narrow enough to be public:

- **The entry is an anchored pattern, not a prefix** — `/api/join/` plus exactly 22 characters of
  `[a-z0-9_-]`, tested on the same lower-cased, slash-trimmed path as the exact entries. Anything
  under it (`/api/join/<code>/x`), beside it, shorter, longer or encoded is not public. `GET` admits
  `HEAD` like every GET entry; `PUT`, `DELETE` and `PATCH` are not admitted.
- **The code is the permission**: 128 random bits per registration, so it cannot be guessed.
- **What it can do is bounded in the route and the store** (`server/src/routes/join.js`): read the
  event, track, places left, state and deadline — **never another player's name, the director, the
  team or the registration's id** — and add one name, under the player-name rules, while the
  registration is open and has a place.
- **One registration per device** by an httpOnly, SameSite=Lax cookie scoped to that code's path —
  a courtesy against double sign-ups, not a boundary; the director sees every name and can remove it.
- **Limits**: 60 POSTs a minute per address (generous, because a venue's phones may share one), a
  1 KB body. No per-address cap on entries; the registration's capacity is the cap.
- The CSRF origin check applies to the POST as to every other.

The director's routes (`/api/registrations`) are NOT public: signed in, operator+, team-scoped like
races. **The integration seam** (`POST /api/integrations/registrations/<code>/entries`) is not on
the list either: it takes no session, so it is mounted ahead of the session and the guards and checks
its own key, `RA_INTEGRATION_KEY` — off (404) while unset ([INTEGRATIONS.md](INTEGRATIONS.md)).

Everything else needs a session; an unauthenticated request gets **`401`**. A second layer,
`requireAdmin`, raises specific routes to admin via one central policy: all of `/api/users`, the
mutating `/api/surface-classes` routes, the `set-default` / `clear-default` / `export-seed`
sub-paths of player-groups, brands and tracks, re-checking a stored race (`POST
/api/races/:shortKey/verify`), setting the period evaluation's points rule and the test-aids switch
(`PUT`; reading both stays operator+), and all of `/api/admin` (the admin status box). An
authenticated operator hitting one of those gets **`403`**. The list is `ROUTE_POLICY` in
`server/src/auth/guards.js`.

**On the public allow-list, as in `ROUTE_POLICY`, `HEAD` is judged as `GET`**, so every `GET` entry
admits `HEAD` too: `HEAD /api/health` answers `200`. Until 2026-10-18 the allow-list matched the
method exactly and `HEAD /api/health` answered `401` (closed that day; BACKLOG PART TWO). `POST`
entries admit nothing else.

**Client — every screen except the two gates and the two legal pages.** `/login`, `/setup-admin`,
`/legal-notice` and `/privacy` are open. Everything else
is wrapped in `ProtectedRoute`: `/setup`, **`/race`**, `/results`, `/dev`, `/track-editor`,
`/racer-editor`, and `/diagnose-distribution` (admin only).

> **`/race` IS BEHIND `ProtectedRoute`, and this has bitten tooling twice.** Any harness, screenshot
> script or e2e spec that navigates straight to `/race` without a session lands on `/login` and
> reports something unrelated — a blank canvas, a timeout, a missing element. If a tool sees the
> login screen where it expected a race, that is this, and the fix is to authenticate rather than to
> change the tool's selectors.

`allowOffline` lets `/setup`, `/race` and `/results` render when the API is unreachable but a session
was previously established. **It never grants privileged access** — a route with `requiredRole` is
always online-only.

**Inside the Dev Screen, sections are gated by `tier`, and the default is DENY** — only an explicit
`tier: 'operator'` is operator-visible, so a new section with no tier, or an unrecognised one, is
admin-only until somebody classifies it (`isOperatorTier` in `DevScreen.jsx`).

**A new route cannot join quietly.** `server/src/auth/routePolicyDrift.test.js` walks the real router
stack and requires every mutating `/api` route to be either admin-classified in `ROUTE_POLICY` or
named in an explicit operator-plus allow-list. **Adding a route without deciding its role turns the
suite red**, which is what makes "deny by default" a fact rather than an intention.

---

## 6. Rate limiting and CORS

**Rate limits are per IP**, and both return `429 too many attempts, please try again later`.

|                                  | window     | limit | keyed on               | counts                                                                      |
| -------------------------------- | ---------- | ----- | ---------------------- | --------------------------------------------------------------------------- |
| `POST /api/auth/login`           | 15 minutes | 10    | the IP                 | **failed logins only** — a successful login does not consume the budget     |
| `POST /api/auth/setup`           | 1 hour     | 10    | the IP                 | every attempt, successful or not                                            |
| `POST /api/auth/change-password` | 15 minutes | **5** | **the session's user** | **failed attempts only** — changing your password successfully never counts |

**The change-password limiter keys on the USER, and that is the one way it differs.** Login and setup
are anonymous, so the IP is the only bucket available. This route is authenticated, so the subject is
known — and keying it on the IP would let one operator exhaust the budget of every colleague at the
same address, which on a per-install tool is the normal case. Its window is the login window, read
from the same variable; **only the count is its own.**

Both are **disabled under test** (`NODE_ENV=test` or `VITEST`), because the suite shares one IP and
would otherwise lock itself out.

**CORS** is built **once at module load** from `RA_CLIENT_ORIGIN`, with `credentials: true` and never
a wildcard. No `allowedHeaders` is set, so the package reflects the request's — which is what lets
`x-bootstrap-token` through the preflight without any list naming it.

> **The consequence of "once at module load" is a named incident, and it is
> [VERIFY-RULES.md](VERIFY-RULES.md)'s** — a port missing from the list when the API starts cannot be
> added while it runs, and the client reports a dead backend that is answering perfectly. That rule
> owns the symptom, the start command and the curl that settles it. **It is not repeated here.**

**CSRF** is an Origin/Referer check on mutating methods (`POST`/`PUT`/`DELETE`/`PATCH`) under `/api`.
In **strict** mode a request with no `Origin` and no `Referer` is rejected (`403 origin required`);
outside strict mode it is allowed, so `curl` and server-to-server calls work in development.

---

## 7. Automated tests

**The e2e suite creates its own account, every run.** `playwright.config.js` generates a bootstrap
token, a session secret, a username and a password for that run; `client/e2e/auth.setup.js` then
POSTs to the **real** `/api/auth/setup` with the token in the `x-bootstrap-token` header, and logs in
through the **real** login form rather than injecting a cookie. Playwright saves the resulting
`storageState`, and every other spec reuses it.

**It must never point at a live instance, and this is not hypothetical.** Two suites reached a
running server before — one attached to whatever dev server was already up, and one wrote into real
data ([LESSONS L210](LESSONS.md)). The suite therefore runs against an isolated API with its own
empty data directory, which is also what makes `setupNeeded` true exactly once per run. If
`setup-needed` answers "not needed", the run is deliberately reusing an instance and only the login
step matters.

**Unit tests must not reach a server at all.** Screen tests that mount a component inherit every
address that component's loaders can reach; `forbidNetwork()` in `client/src/test/mockServerTracks.js`
makes any `fetch` from those files fail the file.

**The seam is tested.** `server/src/auth/setupContract.test.js` drives the real client function
against the real server handler and asserts the **channel**, because the client's own test mocks
`fetch` and the server's own test asserts the server's side — and both were green while setup could
not work.

---

## 8. Known traps, stated as facts

- **A failed setup does not tell you why.** `403 setup not available` is returned both when the token
  is wrong and when **no `RA_BOOTSTRAP_TOKEN` is configured at all**. An operator seeing it cannot
  tell "I typed it wrong" from "the server was never given one". Deliberate — it reveals nothing to a
  stranger — but it is the first thing to check on a failed install. See PROPOSALS in
  [AUTH-DOC-LIVE-1](../reports/evolution/AUTH-DOC-LIVE-1.md).
- **A missing session secret is silent in development.** The server generates an ephemeral one and
  warns; every restart invalidates every session. In production it refuses to start instead.
- **`RA_COOKIE_NAME_MODE=host` throws at startup** unless Secure is guaranteed — deliberately, since
  the `__Host-` prefix is meaningless without it.
- **Recovery exists.** `server/src/auth/recoverAdmin.js` backs a local CLI for the locked-out-admin
  case. It is local-only by design.

---

## 9. Where the code is

| concern                                | file                                       |
| -------------------------------------- | ------------------------------------------ |
| routes: setup, login, logout, me       | `server/src/auth/authRouter.js`            |
| deny-by-default + role policy          | `server/src/auth/guards.js`                |
| session middleware, cookie name/secure | `server/src/auth/session.js`               |
| CORS options + CSRF origin guard       | `server/src/auth/csrf.js`                  |
| rate limiters                          | `server/src/auth/rateLimit.js`             |
| user store, bcrypt, atomic write       | `server/src/auth/usersStore.js`            |
| admin recovery                         | `server/src/auth/recoverAdmin.js`          |
| client API calls                       | `client/src/services/authApi.js`           |
| client session state                   | `client/src/contexts/AuthContext.jsx`      |
| client route guard                     | `client/src/components/ProtectedRoute.jsx` |
| website mode (§10)                     | `server/src/website/`                      |

---

## 10. Website mode — the Seasonal Entertainment website owns the accounts (WEBSITE-EMBED-1)

**Off unless `RA_MODE=website`** ([ENVIRONMENT.md](ENVIRONMENT.md), *Website mode*); standalone is
everything above, unchanged. In website mode the race runs under the website's path (`RA_BASE_PATH`)
behind the website's proxy, and the website decides who is who.

**The one door: `GET <base>/auth/website`** (`server/src/website/websiteSignIn.js`). The website's
proxy sets the identity headers on this route only — `X-Acting-User-Id`, `X-Acting-User` (the
display name), `X-Acting-User-Roles` (`member` / `organiser` / `admin`), `X-Acting-User-Can-Host`,
or `X-Acting-Guest: true` alone — plus the race's secret, `X-Ra-Proxy-Secret`. **They are believed
only when the TCP peer (`req.socket.remoteAddress`, not `req.ip`) is inside
`RA_WEBSITE_TRUSTED_PROXIES` AND the secret matches** (compared timing-safe); otherwise `403` with no
detail. No other route reads them. `X-Acting-User-Email-Verified` and `X-Acting-User-Steps` are
accepted and not used.

**The mapping, recomputed at every sign-in.** Website `admin` → race **admin**; `Can-Host: true` →
race **operator** (a director); any other member → a **player** identity only; a guest → no identity
(and whatever the browser was signed in as ends). Nothing maps above admin. Directors and admins get
an ordinary user record `website:<id>` with no password, the website's display name and the team
`RA_WEBSITE_TEAM` (`upsertWebsiteUser`, `server/src/auth/usersStore.js`), so every guard above treats
them like a local director. Players get **no** user record, only the identity in their session. A
locked or deleted member is refused. The browser is then sent to `returnTo` if that is a path under
the base path, else to the base path.

**How a website session ends.** What the race knows of each member — display name, mapped role, an
**epoch**, locked, deleted — is kept in `registrations.sqlite` (`server/src/website/identityStore.js`).
A session carries the epoch it was made under and is good only while it equals the member's
(`server/src/website/websiteSession.js`). For directors `requireAuth` checks it beside
`sessionEpoch`, and also that the last sign-in still made them a director, so **a host whose hosting
right is revoked loses the director role on their next request** once they sign in again anywhere. A
sign-in that maps a member to a different role bumps the epoch.

**The website's account changes** (piece 3b, `server/src/website/accountFeed.js`). In website mode
the race follows the website's feed (`RA_WEBSITE_FEED_URL`, `RA_WEBSITE_SYNC_TOKEN_FILE`): **locked**
ends the member's sessions and refuses sign-in, **unlocked** allows it again, **rights** ends their
sessions so the role is recomputed at the next sign-in, **deleted** removes their entries from open
registrations at once and marks the identity deleted. The cursor is kept in the same SQLite file, and
a page's changes and its cursor are written together, so every event is safe to apply twice. **The
answer is read exactly as the website sends it** (piece 5c; the website's
`server/src/accounts/accountChanges.js`): `{"changes":[{"id":42,"kind":"locked"}],"next":"118"}` —
`kind` one of the four above, `id` a JSON number kept as `String(id)` (the same string the sign-in
route records from `X-Acting-User-Id`), `next` a digit string, at most 500 changes a page (a full page
is followed at once). The first request asks `since=0`. Any other shape is an error: nothing is
applied, the cursor stays, and the poller backs off.

**Joining a race** (piece 4, `server/src/routes/join.js`). A member signed in through the website
joins a registration through the race's own join page as themselves — their display name, keyed by
their website id, one entry per account. A director chooses, when opening a registration, between
*Website members only* (the default; a guest sees it read-only with a sign-in button that comes back
to the page) and *Anyone with the link* (a guest types a name, as today).

**A deleted member in past races** (piece 6, the owner's decision of 2026-11-11, OWNER-3) is shown
as *Deleted player* on the result screen and in the race history. A race whose players came from a
registration carries, BESIDE the race, which racer was which website member
(`websiteRacers`); the server keeps it in its own table and never in the stored race, which stays
byte-identical, and answers `GET /api/races/deleted-racers` from the account feed's deleted list.

**Open registrations on the website** (WEBSITE-EXTRAS-1 piece 7a, the owner's decision of 2026-11-11,
OWNER-4; `server/src/website/openRounds.js`). A director may tick **Show on the website** when opening
a registration (on by default, the owner's decision of 2026-11-13) or on an open one; while it is open the race lists it at
`GET <base>/api/public/open-rounds` in the website's open-rounds contract (the website's
`docs/OPEN-ROUNDS.md`), and the website shows it on its home page and games page. That route is
**public and reads no identity at all** — the website's server asks it once a minute, through its
own proxy, and an admin enters its address once, Admin → Games → "Sign-up status URL"
(`https://<site>/games/race/api/public/open-rounds`). It names a registration only by its public
code, the event and track, the counts, the deadline and the join link: never a player, an entry,
the team or who opened it ([API.md](API.md), *The website's open-rounds list*).

**The website chat** (WEBSITE-EXTRAS-1 piece 7b, the owner's decision of 2026-11-11, OWNER-5;
`client/src/components/WebsiteChat/WebsiteChat.jsx`). In website mode the join page and the director's
registrations (the list and one registration's detail) carry a **Chat** button (the owner's decision
of 2026-11-13, a trial) that frames, only once clicked, the website's own chat page,
`/embed/chat?room=race&theme=auto` (the website's `docs/EMBED.md`), in a side panel fixed to the
window's right edge (the owner's decision of 2026-11-13; the whole window on a phone) that closes with
its × button, Escape or the Chat button again. It signs in
with the **website's** session cookie, not the race's, so it shows a member the room and a guest what the
website shows a guest; the race reads nothing from it and sends it nothing. It is **never** on the race
screen, the start ceremony, the result screen or the full-screen QR stage — nothing an audience sees.
The race's Content-Security-Policy gains `frame-src 'self'` in website mode only (`server/src/csp.js`;
the race is on the website's origin, so that is exactly the chat); `frame-ancestors 'none'` stays, and
standalone's policy is unchanged byte for byte. The frame is sandboxed with exactly
`allow-scripts allow-same-origin allow-forms allow-popups` and keeps `referrerPolicy="strict-origin"`
(the website's `docs/GAME-INTEGRATION.md` §5, WEBSITE-CONTRACT-2 piece 2); the race uses no
`postMessage` with it — one added later must check the origin, the source and `data.source`, and never
post to `"*"`.
The stored name, the coat, the colours and a replay are unchanged; the race screen of a repeat
still draws the stored names (the sheet says why). Details: API.md, *Races*.

**The way back to the website** (WEBSITE-CONTRACT-2 piece 1, the website's §8;
`client/src/components/WebsiteBackLink/`). In website mode a small **← Seasonal Entertainment** link
at the top left leads to the website's `/games` (root-relative, same tab, a plain link, a 44 px
target). Where it is drawn (`backLinkRoom.js`, the owner's decision D7 of 2026-12-07): on the
sign-in and result screens, whose top left was measured free, fixed in that corner; on the race
screen and the start ceremony (both `/race`) not at all — an audience sees them; on every other
screen in a thin strip at the very top, in the page's flow, so the screen moves down by the strip's
height and nothing is covered. Standalone never shows it, nor the strip.

**Test rounds** (WEBSITE-CONTRACT-2 piece 3, the owner's decisions of 2026-12-07; the website's §4,
the kit's K139 semantics in the race's own code; `server/src/website/testRounds.js`). The sign-in
reads two more headers on both answers, member and guest: `X-Acting-User-Can-Test` (a tester of this
game, and every admin; hosting is not testing) and `X-Game-Testers-Only` (the race's card on the
website says "Coming soon"), each only as exactly `true`, kept in the session with the sign-in time.
The race also reads the website's season feed, `GET <site>/api/public/season` at
`RA_WEBSITE_FEED_URL`'s origin, at most once a minute; a failed read keeps the last value, and with
none the flag is false. **The newer of the two wins.** While testers-only, everyone but a tester, a
host and an admin sees **Coming soon** in place of the sign-in and join pages, and the join routes
refuse them (`403 TESTERS_ONLY`); the open-rounds list stays public. A director may open a
registration as a **Test round** (off by default, never changed afterwards): only testers, hosts and
admins see it or join it — for anyone else its join link answers as an unknown link, and the
open-rounds list never shows it. Its screens carry a **TEST** badge, and a race started from it is
marked in the server's side table `race_test_rounds` (never in the stored race) and counts in no
evaluation. **In production only test runs may be deleted** (the owner's decision of 2026-12-07): an
admin may delete one test round, or every test round of the team, each with the races started from
it; a real registration or a real race is never touched. The browser's own copy of such a race stays
in its race history. A director's own "Delete registration" follows the same rule (the owner's
decision of 2026-12-07, evening, which replaces D8 — "a real registration only while no race was
started from it"): in website mode only a registration created as a test round can be deleted; a real
one is refused with 409 `REAL_KEPT`, raced or not, and the panel does not offer the button.
Standalone deletes as it always did. Details: [API.md](API.md), *Test rounds*.

**The health address** (WEBSITE-CONTRACT-2 piece 4, the website's §6): `GET <base>/api/health` —
`/games/race/api/health` — public, no cookie; the website's `game_health_path`.

**Closed in website mode** (`server/src/website/closedInWebsiteMode.js`): local sign-in
(`POST /api/auth/login`), first-admin setup (`GET /api/auth/setup-needed`, `POST /api/auth/setup`),
`POST /api/auth/change-password` and everything under `/api/users` answer `404`. The sign-in screen
shows one button, *Sign in through Seasonal Entertainment*, to `<base>/auth/website`. The Dev
Screen leaves out *Your password* and *Race directors* there (the owner's decision of 2026-11-11;
the parts marked `standaloneOnly` in `client/src/screens/DevScreen/devScreenChapters.js`).
`scripts/recover-admin.mjs` is a command on the server and keeps working.

**For tests and a look, never for an install:** `scripts/website-standin.mjs`, a local stand-in for
the website's proxy on 127.0.0.1. It forwards the full path, sets the headers and the secret for a
fake member picked on its page (member, host, admin, guest, and since WEBSITE-CONTRACT-2 a
"Preview Tester" who may test) on `<base>/auth/website` only, and strips such headers from everything
else. Its page has a **testers-only switch** that changes both deliveries at once — the sign-in's
`X-Game-Testers-Only` and `testersOnly.race` in its `GET /api/public/season`, which answers in the
website's exact shape.
